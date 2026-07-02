import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
  useAudioRecorder,
  useAudioRecorderState,
  useAudioSampleListener,
} from 'expo-audio';

import { getToneDetections, saveToneDetection } from '../api/toneDetectionsApi';
import { Card } from '../components';
import type { ToneDetection } from '../types';

const ANALYSIS_DURATION_MS = 10000;
const SAMPLE_RATE = 44100;
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const scales: Record<string, string[]> = {
  C: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
  'C#': ['C#', 'D#', 'F', 'F#', 'G#', 'A#', 'C'],
  D: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'],
  'D#': ['D#', 'F', 'G', 'G#', 'A#', 'C', 'D'],
  E: ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'],
  F: ['F', 'G', 'A', 'A#', 'C', 'D', 'E'],
  'F#': ['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'F'],
  G: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
  'G#': ['G#', 'A#', 'C', 'C#', 'D#', 'F', 'G'],
  A: ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#'],
  'A#': ['A#', 'C', 'D', 'D#', 'F', 'G', 'A'],
  B: ['B', 'C#', 'D#', 'E', 'F#', 'G#', 'A#'],
};

interface DetectionSnapshot {
  note: string;
  noteBase: string;
  frequency: number;
  centsOff: number;
}

function detectPitch(buffer: Float32Array, sampleRate: number) {
  const size = buffer.length;
  const maxSamples = Math.floor(size / 2);
  let bestOffset = -1;
  let bestCorrelation = 0;
  let rms = 0;

  for (let i = 0; i < size; i += 1) {
    rms += buffer[i] * buffer[i];
  }

  rms = Math.sqrt(rms / size);
  if (rms < 0.01) {
    return null;
  }

  let lastCorrelation = 1;
  let foundGoodCorrelation = false;

  for (let offset = 1; offset < maxSamples; offset += 1) {
    let correlation = 0;

    for (let i = 0; i < maxSamples; i += 1) {
      correlation += Math.abs(buffer[i] - buffer[i + offset]);
    }

    correlation = 1 - correlation / maxSamples;

    if (correlation > 0.9 && correlation > lastCorrelation) {
      foundGoodCorrelation = true;
      bestCorrelation = correlation;
      bestOffset = offset;
    } else if (foundGoodCorrelation && correlation < bestCorrelation) {
      const shift =
        (correlation - lastCorrelation) /
        (2 * (2 * correlation - lastCorrelation - bestCorrelation));
      return sampleRate / (bestOffset + shift);
    }

    lastCorrelation = correlation;
  }

  if (bestCorrelation > 0.01 && bestOffset !== -1) {
    return sampleRate / bestOffset;
  }

  return null;
}

function freqToNoteData(freq: number) {
  const noteNumber = 12 * (Math.log(freq / 440) / Math.log(2)) + 69;
  const rounded = Math.round(noteNumber);
  const noteIndex = ((rounded % 12) + 12) % 12;
  const noteOctave = Math.floor(rounded / 12) - 1;
  const noteName = `${NOTE_NAMES[noteIndex]}${noteOctave}`;
  const noteBase = NOTE_NAMES[noteIndex];
  const idealFreq = 440 * Math.pow(2, (rounded - 69) / 12);
  const centsOff = 1200 * Math.log2(freq / idealFreq);

  return { noteName, noteBase, centsOff };
}

function detectKey(notes: string[]) {
  if (notes.length === 0) {
    return 'Indefinido';
  }

  const noteCounts = notes.reduce<Record<string, number>>((acc, note) => {
    acc[note] = (acc[note] || 0) + 1;
    return acc;
  }, {});

  let bestKey = 'Indefinido';
  let bestScore = 0;

  Object.entries(scales).forEach(([key, scale]) => {
    const score = scale.reduce((sum, note) => sum + (noteCounts[note] || 0), 0);
    if (score > bestScore) {
      bestScore = score;
      bestKey = `${key} maior`;
    }
  });

  return bestKey;
}

function getDominantDetection(detections: DetectionSnapshot[]) {
  if (detections.length === 0) {
    return null;
  }

  const grouped = detections.reduce<Record<string, DetectionSnapshot[]>>((acc, item) => {
    acc[item.noteBase] = [...(acc[item.noteBase] || []), item];
    return acc;
  }, {});

  const dominantGroup = Object.values(grouped).sort((a, b) => b.length - a.length)[0];
  const representative = dominantGroup[Math.floor(dominantGroup.length / 2)];

  return representative;
}

export const ToneDetectorScreen: React.FC = () => {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(recorder, 250);
  const player = useAudioPlayer(null);
  const playerStatus = useAudioPlayerStatus(player);

  const [history, setHistory] = useState<ToneDetection[]>([]);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisKey, setAnalysisKey] = useState('Indefinido');
  const [detectedNote, setDetectedNote] = useState('-');
  const [detectedFrequency, setDetectedFrequency] = useState('-');
  const [detectedCents, setDetectedCents] = useState('0');
  const [statusText, setStatusText] = useState('Pronto para analisar');

  const detectionBufferRef = useRef<DetectionSnapshot[]>([]);
  const recordingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const durationLabel = useMemo(
    () => `${Math.round((recorderState.durationMillis ?? 0) / 1000)}s`,
    [recorderState.durationMillis],
  );

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const items = await getToneDetections();
        setHistory(items.slice(0, 10));
      } catch (error) {
        console.error('Erro ao carregar histórico tonal:', error);
      }
    };

    void loadHistory();

    return () => {
      if (recordingTimeoutRef.current) {
        clearTimeout(recordingTimeoutRef.current);
      }
      player.pause();
    };
  }, [player]);

  useAudioSampleListener(player, (sample) => {
    if (!isAnalyzing || sample.channels.length === 0) {
      return;
    }

    const frames = sample.channels[0].frames;
    const frequency = detectPitch(Float32Array.from(frames), SAMPLE_RATE);

    if (!frequency || frequency < 50 || frequency > 1500) {
      return;
    }

    const { noteName, noteBase, centsOff } = freqToNoteData(frequency);
    detectionBufferRef.current.push({
      note: noteName,
      noteBase,
      frequency,
      centsOff,
    });

    setDetectedNote(noteName);
    setDetectedFrequency(`${frequency.toFixed(2)} Hz`);
    setDetectedCents(centsOff.toFixed(1));
  });

  useEffect(() => {
    if (!isAnalyzing || !playerStatus.didJustFinish) {
      return;
    }

    const finalizeAnalysis = async () => {
      const dominant = getDominantDetection(detectionBufferRef.current);
      const key = detectKey(detectionBufferRef.current.map((item) => item.noteBase));

      setAnalysisKey(key);
      setIsAnalyzing(false);
      setStatusText(dominant ? 'Análise concluída' : 'Nenhuma nota válida detectada');

      if (!dominant) {
        return;
      }

      try {
        await saveToneDetection({
          note: dominant.note,
          frequency: Number(dominant.frequency.toFixed(2)),
          centsOff: Number(dominant.centsOff.toFixed(1)),
          timestamp: new Date().toISOString(),
        });

        const items = await getToneDetections();
        setHistory(items.slice(0, 10));
      } catch (error) {
        console.error('Erro ao salvar detecção tonal:', error);
      }
    };

    void finalizeAnalysis();
  }, [isAnalyzing, playerStatus.didJustFinish]);

  const startRecording = async () => {
    try {
      const permission = await requestRecordingPermissionsAsync();
      setPermissionGranted(permission.granted);

      if (!permission.granted) {
        Alert.alert('Permissão necessária', 'Autorize o uso do microfone para gravar o áudio.');
        return;
      }

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
        interruptionMode: 'duckOthers',
        shouldPlayInBackground: false,
        shouldRouteThroughEarpiece: false,
      });

      detectionBufferRef.current = [];
      setAnalysisKey('Indefinido');
      setDetectedNote('-');
      setDetectedFrequency('-');
      setDetectedCents('0');
      setStatusText('Gravando amostra...');

      await recorder.prepareToRecordAsync();
      recorder.record();

      if (recordingTimeoutRef.current) {
        clearTimeout(recordingTimeoutRef.current);
      }

      recordingTimeoutRef.current = setTimeout(() => {
        void stopRecording();
      }, ANALYSIS_DURATION_MS);
    } catch (error) {
      console.error('Erro ao iniciar gravação:', error);
      Alert.alert('Erro', 'Não foi possível iniciar a gravação.');
    }
  };

  const stopRecording = async () => {
    try {
      if (recordingTimeoutRef.current) {
        clearTimeout(recordingTimeoutRef.current);
        recordingTimeoutRef.current = null;
      }

      await recorder.stop();
      const uri = recorder.uri;

      if (!uri) {
        setStatusText('Nenhum áudio gravado');
        return;
      }

      setStatusText('Analisando áudio gravado...');
      setIsAnalyzing(true);
      player.pause();
      player.replace({ uri });
      player.volume = 0;
      await player.seekTo(0);
      player.play();
    } catch (error) {
      console.error('Erro ao parar gravação:', error);
      Alert.alert('Erro', 'Não foi possível concluir a gravação.');
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.title}>Detector de Tom</Text>
        <Text style={styles.subtitle}>
          Grave até 10 segundos do instrumento ou voz e o app estima a nota dominante e a
          tonalidade.
        </Text>
      </View>

      <Card>
        <Text style={styles.sectionTitle}>Estado</Text>
        <Text style={styles.statusText}>{statusText}</Text>
        <Text style={styles.meta}>
          Permissão de microfone:{' '}
          {permissionGranted === null ? 'pendente' : permissionGranted ? 'ok' : 'negada'}
        </Text>
        <Text style={styles.meta}>Tempo gravado: {durationLabel}</Text>

        <View style={styles.actions}>
          <Pressable
            onPress={() => void startRecording()}
            style={[styles.button, styles.primaryButton]}
          >
            <Ionicons name="mic-outline" size={18} color="#FFFFFF" />
            <Text style={styles.primaryLabel}>Gravar</Text>
          </Pressable>
          <Pressable
            onPress={() => void stopRecording()}
            style={[styles.button, styles.secondaryButton]}
          >
            <Ionicons name="stop-outline" size={18} color="#0F172A" />
            <Text style={styles.secondaryLabel}>Parar</Text>
          </Pressable>
        </View>
      </Card>

      <View style={styles.metricsRow}>
        <Card style={styles.metricCard}>
          <Text style={styles.metricLabel}>Nota</Text>
          <Text style={styles.metricValue}>{detectedNote}</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={styles.metricLabel}>Frequência</Text>
          <Text style={styles.metricValueSmall}>{detectedFrequency}</Text>
        </Card>
      </View>

      <View style={styles.metricsRow}>
        <Card style={styles.metricCard}>
          <Text style={styles.metricLabel}>Desvio</Text>
          <Text style={styles.metricValueSmall}>{detectedCents} cents</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={styles.metricLabel}>Tonalidade</Text>
          <Text style={styles.metricValueSmall}>{analysisKey}</Text>
        </Card>
      </View>

      {isAnalyzing ? (
        <Card>
          <View style={styles.loadingRow}>
            <ActivityIndicator size="small" color="#D97706" />
            <Text style={styles.loadingText}>Processando a amostra gravada...</Text>
          </View>
        </Card>
      ) : null}

      <Card>
        <Text style={styles.sectionTitle}>Histórico salvo</Text>
        {history.length === 0 ? (
          <Text style={styles.emptyText}>Nenhuma detecção salva ainda.</Text>
        ) : (
          history.map((item, index) => (
            <View
              key={`${item.id ?? `${item.note}-${item.timestamp}`}-${index}`}
              style={styles.historyItem}
            >
              <Text style={styles.historyTitle}>{item.note}</Text>
              <Text style={styles.historyMeta}>{item.frequency.toFixed(2)} Hz</Text>
              <Text style={styles.historyMeta}>
                {item.timestamp
                  ? new Date(item.timestamp).toLocaleString('pt-BR')
                  : 'Sem data'}
              </Text>
            </View>
          ))
        )}
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF7ED',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  hero: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    color: '#475569',
    marginTop: 4,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  statusText: {
    color: '#B45309',
    fontWeight: '700',
    marginBottom: 6,
  },
  meta: {
    color: '#475569',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    columnGap: 10,
    marginTop: 14,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  primaryButton: {
    backgroundColor: '#D97706',
  },
  secondaryButton: {
    backgroundColor: '#FDE68A',
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  secondaryLabel: {
    color: '#0F172A',
    fontWeight: '700',
  },
  metricsRow: {
    flexDirection: 'row',
    columnGap: 12,
  },
  metricCard: {
    flex: 1,
  },
  metricLabel: {
    color: '#64748B',
    fontWeight: '700',
    marginBottom: 6,
  },
  metricValue: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '800',
  },
  metricValueSmall: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '800',
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
  },
  loadingText: {
    color: '#92400E',
    fontWeight: '600',
  },
  emptyText: {
    color: '#64748B',
  },
  historyItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  historyTitle: {
    color: '#0F172A',
    fontWeight: '800',
  },
  historyMeta: {
    color: '#475569',
    marginTop: 2,
  },
});

export default ToneDetectorScreen;
