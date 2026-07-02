import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { getRandomDevotional, getTodayDevotional } from '../api/devotionalApi';
import type { Devotional } from '../types';

const fallbackDevotional: Devotional = {
  day: 'Hoje',
  title: 'A Harmonia do Serviço',
  verse: 'Colossenses 3:23',
  text: 'Tudo o que fizerem, façam de todo o coração, como para o Senhor.',
  reflection:
    'O ministério floresce quando excelência, humildade e propósito caminham juntos.',
};

export default function DashboardDevotionalSection() {
  const [devotional, setDevotional] = useState<Devotional | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadDevotional = async (mode: 'today' | 'random') => {
    setLoading(true);
    setError('');

    try {
      const data =
        mode === 'today' ? await getTodayDevotional() : await getRandomDevotional();
      setDevotional(data);
    } catch (loadError) {
      console.error('Erro ao carregar devocional:', loadError);
      setError('Não foi possível carregar o devocional agora.');
      setDevotional(fallbackDevotional);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDevotional('today');
  }, []);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Mensagem Devocional</Text>
        <Pressable onPress={() => void loadDevotional('random')}>
          <Text style={styles.action}>Nova</Text>
        </Pressable>
      </View>

      {loading && !devotional ? (
        <View style={styles.loadingState}>
          <ActivityIndicator size="small" color="#D97706" />
          <Text style={styles.loadingText}>Carregando devocional...</Text>
        </View>
      ) : null}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {devotional ? (
        <ScrollView style={styles.scrollArea} nestedScrollEnabled>
          <View style={styles.body}>
            <Text style={styles.devotionalTitle}>{devotional.title}</Text>
            <Text style={styles.devotionalText}>{devotional.text}</Text>
            <Text style={styles.verse}>{devotional.verse}</Text>
            <View style={styles.divider} />
            <Text style={styles.reflection}>{devotional.reflection}</Text>
          </View>
        </ScrollView>
      ) : null}

      <Text style={styles.footer}>Que Deus abençoe nosso ministério musical</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF7ED',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#FCD34D',
    padding: 18,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#B45309',
  },
  action: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D97706',
  },
  loadingState: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
    paddingVertical: 12,
  },
  loadingText: {
    color: '#92400E',
  },
  errorText: {
    color: '#B91C1C',
    marginBottom: 10,
  },
  scrollArea: {
    maxHeight: 220,
  },
  body: {
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    borderRadius: 18,
    padding: 14,
  },
  devotionalTitle: {
    textAlign: 'center',
    color: '#9A3412',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 8,
  },
  devotionalText: {
    textAlign: 'center',
    color: '#451A03',
    lineHeight: 22,
    marginBottom: 10,
  },
  verse: {
    textAlign: 'center',
    color: '#78716C',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#FDE68A',
    marginBottom: 12,
  },
  reflection: {
    color: '#B45309',
    fontWeight: '700',
    lineHeight: 21,
    textAlign: 'center',
  },
  footer: {
    marginTop: 12,
    textAlign: 'center',
    color: '#B45309',
    fontWeight: '600',
  },
});
