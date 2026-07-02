
import React, { useState, useRef, useEffect, JSX } from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  List,
  ListItem,
  Divider,
  LinearProgress,
  Alert,
} from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import StopIcon from "@mui/icons-material/Stop";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { ToneDetection } from "../types/toneDetection";
import { saveToneDetection, getToneDetections } from "../api/toneDetectionsApi";
import Header from "../components/Header";

/**
 * detectPitch - autocorrelation pitch detector
 * Retorna frequência em Hz ou null.
 */

/** freq -> note name + cents off */
function freqToNoteData(freq: number) {
  const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const noteNumber = 12 * (Math.log(freq / 440) / Math.log(2)) + 69;
  const rounded = Math.round(noteNumber);
  const noteIndex = ((rounded % 12) + 12) % 12;
  const noteOctave = Math.floor(rounded / 12) - 1;
  const noteName = `${NOTE_NAMES[noteIndex]}${noteOctave}`;

  const idealFreq = 440 * Math.pow(2, (rounded - 69) / 12);
  const centsOff = 1200 * Math.log2(freq / idealFreq);

  return { noteName, centsOff };
}

export default function ToneDetectorPage(): JSX.Element {
  const [detectedNote, setDetectedNote] = useState("-");
  const [detectedFreq, setDetectedFreq] = useState("-");
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [localHistory, setLocalHistory] = useState<string[]>([]);
  const [dbHistory, setDbHistory] = useState<ToneDetection[]>([]);
  const [centsOff, setCentsOff] = useState(0);
  const [lowSignal, setLowSignal] = useState(false); // ⚠️ Novo: aviso de sinal baixo
  const [mode, setMode] = useState<"tuner" | "toneDetector">("tuner");


  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Float32Array>(new Float32Array(2048));
  const [timeLeft, setTimeLeft] = useState(15); // tempo em segundos
  const timerRef = useRef<NodeJS.Timeout | null>(null);


  const [isRecording, setIsRecording] = useState(false);
  const [collectedNotes, setCollectedNotes] = useState<string[]>([]);
  const [detectedKey, setDetectedKey] = useState<string | null>(null);

  const handleReset = () => {
    setDetectedNote("-");
    setDetectedFreq("-");
    setCentsOff(0);
    setLocalHistory([]);
    setCollectedNotes([]);
    setDetectedKey(null);
    setTimeLeft(15);
  };
  const recordTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const rafRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);




  const scales: Record<string, string[]> = {
    "C": ["C", "D", "E", "F", "G", "A", "B"],
    "C#": ["C#", "D#", "E#", "F#", "G#", "A#", "B#"],
    "D": ["D", "E", "F#", "G", "A", "B", "C#"],
    "D#": ["D#", "E#", "G", "G#", "A#", "C", "D"],
    "E": ["E", "F#", "G#", "A", "B", "C#", "D#"],
    "F": ["F", "G", "A", "A#", "C", "D", "E"],
    "F#": ["F#", "G#", "A#", "B", "C#", "D#", "E#"],
    "G": ["G", "A", "B", "C", "D", "E", "F#"],
    "G#": ["G#", "A#", "C", "C#", "D#", "F", "G"],
    "A": ["A", "B", "C#", "D", "E", "F#", "G#"],
    "A#": ["A#", "C", "D", "D#", "F", "G", "A"],
    "B": ["B", "C#", "D#", "E", "F#", "G#", "A#"],
  };


  const detectKey = (notes: string[]): string => {
    if (notes.length === 0) return "Indefinido";

    const noteCounts = notes.reduce((acc, n) => {
      const base = n.replace(/\d/g, ""); // remove número da oitava
      acc[base] = (acc[base] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    let bestKey = "";
    let bestScore = 0;

    for (const [key, scale] of Object.entries(scales)) {
      const score = scale.reduce((sum, n) => sum + (noteCounts[n] || 0), 0);
      if (score > bestScore) {
        bestScore = score;
        bestKey = key;
      }
    }

    return bestKey ? `${bestKey} major` : "Indefinido";
  };



  useEffect(() => {
    fetchDbHistory();
    return () => stopListening();
  }, []);

  const fetchDbHistory = async () => {
    try {
      const detections = await getToneDetections();
      const formatted = detections.map((d: ToneDetection) => ({
        ...d,
        timestamp: d.timestamp ?? new Date().toISOString(),
        centsOff: d.centsOff ?? 0,
      }));
      setDbHistory(formatted);
    } catch (error) {
      console.error("Erro ao carregar histórico:", error);
    }
  };



  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log("🎤 Microfone ativo e fluxo de áudio iniciado.");

      const audioContext = new AudioContext();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 4096;

      source.connect(analyser);

      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      dataArrayRef.current = new Float32Array(analyser.fftSize);

      setCollectedNotes([]);
      setDetectedKey(null);
      setIsRecording(true);
      setTimeLeft(15); // reset timer

      updatePitch();
      drawSpectrum();

      // ⏱ inicia contagem regressiva
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            stopListening();
            clearInterval(timerRef.current!);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

    } catch (err) {
      console.error("Erro ao acessar o microfone:", err);
    }
  };

  const stopListening = () => {
    if (recordTimeoutRef.current) {
      clearTimeout(recordTimeoutRef.current);
      recordTimeoutRef.current = null;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch { }
      audioContextRef.current = null;
    }

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    // ⚡️ calcula tom detectado
    const key = detectKey(collectedNotes);
    setDetectedKey(key);
    if (collectedNotes.length > 0) alert(`🎶 Tom detectado: ${key}`);

    setIsRecording(false);
  };



  /**
   * detectPitch - autocorrelation pitch detector (improved sensitivity + logs)
   * Returns frequency in Hz or null.
   */
  function detectPitch(buffer: Float32Array, sampleRate: number) {
    const SIZE = buffer.length;
    const MAX_SAMPLES = Math.floor(SIZE / 2);
    let bestOffset = -1;
    let bestCorrelation = 0;
    let rms = 0;

    for (let i = 0; i < SIZE; i++) {
      const val = buffer[i];
      rms += val * val;
    }
    rms = Math.sqrt(rms / SIZE);
    if (rms < 0.0005) return null; // sem sinal útil

    let lastCorrelation = 1;
    let foundGoodCorrelation = false;

    for (let offset = 1; offset < MAX_SAMPLES; offset++) {
      let correlation = 0;

      for (let i = 0; i < MAX_SAMPLES; i++) {
        correlation += Math.abs(buffer[i] - buffer[i + offset]);
      }

      correlation = 1 - correlation / MAX_SAMPLES;

      if (correlation > 0.9 && correlation > lastCorrelation) {
        foundGoodCorrelation = true;
        bestCorrelation = correlation;
        bestOffset = offset;
      } else if (foundGoodCorrelation && correlation < bestCorrelation) {
        // cálculo refinado
        const shift =
          (correlation - lastCorrelation) /
          (2 * (2 * correlation - lastCorrelation - bestCorrelation));
        return sampleRate / (bestOffset + shift);
      }

      lastCorrelation = correlation;
    }

    if (bestCorrelation > 0.01) {
      return sampleRate / bestOffset;
    }

    return null;
  }

  /* --- trecho do updatePitch corrigido e funcional --- */
  const updatePitch = () => {
    if (!audioContextRef.current || !analyserRef.current || !dataArrayRef.current) return;

    // ✅ Preenche o buffer com dados do microfone (sem recriar o array)
    analyserRef.current.getFloatTimeDomainData(dataArrayRef.current as unknown as Float32Array<ArrayBuffer>);



    // === Calcula volume (RMS)
    let rms = 0;
    for (let i = 0; i < dataArrayRef.current.length; i++) {
      rms += dataArrayRef.current[i] ** 2;
    }
    rms = Math.sqrt(rms / dataArrayRef.current.length);
    setVolumeLevel(Math.min(100, rms * 5000));

    if (rms < 0.0005) {
      setLowSignal(true);
    } else {
      setLowSignal(false);
    }

    // DEBUG: veja o volume e o início dos dados de áudio
    console.log("RMS:", rms.toFixed(4), "Sample[0..5]:", dataArrayRef.current.slice(0, 5));

    // === Detecta frequência e converte para nota
    const freq = detectPitch(dataArrayRef.current, audioContextRef.current.sampleRate);

    // DEBUG: veja o retorno do detector
    console.log("Detected freq:", freq);

    if (freq && freq > 50 && freq < 1500) {
      const { noteName, centsOff } = freqToNoteData(freq);
      setDetectedNote(noteName);
      setDetectedFreq(`${freq.toFixed(2)} Hz`);
      setCentsOff(centsOff);

      setLocalHistory(prev => [`🎵 ${noteName} (${freq.toFixed(2)} Hz)`, ...prev.slice(0, 10)]);

    }

    // ✅ Continua o loop de atualização enquanto estiver ativo
    rafRef.current = requestAnimationFrame(updatePitch);
  };


  const drawSpectrum = () => {


    const canvas = canvasRef.current;
    const analyser = analyserRef.current;

    if (!canvas || !analyser) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const freqArray = new Uint8Array(analyser.frequencyBinCount);

    const draw = () => {
      if (!analyserRef.current || !canvasRef.current) return;
      analyserRef.current.getByteFrequencyData(freqArray);

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const barWidth = (canvas.width / freqArray.length) * 2.5;
      let x = 0;

      for (let i = 0; i < freqArray.length; i++) {
        const barHeight = freqArray[i] * 0.8;
        const hue = (i / freqArray.length) * 360;
        ctx.fillStyle = `hsl(${hue}, 80%, 50%)`;
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
        x += barWidth + 1;
      }

      requestAnimationFrame(draw);
    };

    requestAnimationFrame(draw);
  };


  const needleAngle = Math.max(-50, Math.min(50, (centsOff / 50) * 50));

  return (
    <div className="p-4 md:p-8">
      <Header />

      <Container maxWidth="sm" sx={{ mt: 6, textAlign: "center" }}>
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3, background: "#0f172a", color: "#f1f5f9" }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            🎶 Afinador Inteligente
          </Typography>

          {lowSignal && (
            <Alert severity="warning" sx={{ mb: 2, bgcolor: "#facc15", color: "#000" }}>
              Microfone com sinal muito baixo. Aproxime-se do microfone ou aumente o volume do som.
            </Alert>
          )}

          <Box sx={{ my: 4, position: "relative", height: 150 }}>
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 0,
                height: 0,
                transform: `rotate(${needleAngle}deg) translate(-50%, -100%)`,
                transformOrigin: "bottom center",
                transition: "transform 0.2s ease-out",
              }}
            >
              <Box sx={{ width: 4, height: 80, background: "#38bdf8", borderRadius: 2, ml: "-2px" }} />
            </Box>
            <Box
              sx={{
                position: "absolute",
                bottom: 20,
                left: "50%",
                transform: "translateX(-50%)",
                width: 120,
                height: 60,
                borderTop: "2px solid #64748b",
                borderRadius: "0 0 60px 60px",
              }}
            />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 3 }}>
            <Button variant={mode === "tuner" ? "contained" : "outlined"} onClick={() => setMode("tuner")}>
              Afinador
            </Button>
            <Button variant={mode === "toneDetector" ? "contained" : "outlined"} onClick={() => setMode("toneDetector")}>
              Detector Tonal
            </Button>
          </Box>



          <Typography variant="h6">Nota Detectada:</Typography>
          <Typography variant="h2" sx={{ color: "#38bdf8" }}>
            {detectedNote}
          </Typography>
          <Typography>Frequência: {detectedFreq}</Typography>

          <Box sx={{ my: 3 }}>
            <Typography variant="body2">Nível do som:</Typography>
            <LinearProgress
              variant="determinate"
              value={volumeLevel}
              sx={{
                height: 10,
                borderRadius: 5,
                backgroundColor: "#1e293b",
                "& .MuiLinearProgress-bar": { background: "linear-gradient(90deg, #0ea5e9, #38bdf8)" },
              }}
            />
          </Box>

          <canvas
            ref={canvasRef}
            width={500}
            height={150}
            style={{ width: "100%", borderRadius: "10px", background: "#020617", marginTop: "1rem" }}
          />
          <Typography variant="h6" sx={{ mt: 2 }}>
            Tempo restante: {timeLeft}s
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 3 }}>


            <Button variant="contained" startIcon={<MicIcon />} onClick={startListening}>
              Iniciar
            </Button>
            <Button variant="outlined" color="error" startIcon={<StopIcon />} onClick={stopListening}>
              Parar
            </Button>
            <Button variant="outlined" color="secondary" startIcon={<RestartAltIcon />} onClick={handleReset}>
              Limpar
            </Button>
            <Button variant="contained" component="label" startIcon={<UploadFileIcon />}>
              Upload
              <input type="file" accept="audio/*" hidden />
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          {mode === "tuner" && (
            <>
              <Typography variant="h6">Nota Detectada:</Typography>
              <Typography variant="h2" sx={{ color: "#38bdf8" }}>{detectedNote}</Typography>
              <Typography>Frequência: {detectedFreq}</Typography>

              <Divider sx={{ my: 3 }} />
              <Typography variant="h6">Histórico (Sessão Atual)</Typography>
              <List dense sx={{ maxHeight: 150, overflowY: "auto" }}>
                {localHistory.length === 0 ? (
                  <Typography color="gray">Nenhuma nota detectada ainda.</Typography>
                ) : (
                  localHistory.map((item, i) => <ListItem key={i}>{item}</ListItem>)
                )}
              </List>
            </>
          )}

          {mode === "toneDetector" && detectedKey && (
            <Typography variant="h5" sx={{ mt: 2, color: "#38bdf8" }}>
              🎶 Tom Detectado: {detectedKey}
            </Typography>
          )}


          <Divider sx={{ my: 3 }} />

        </Paper>
      </Container>
    </div>
  );
}

