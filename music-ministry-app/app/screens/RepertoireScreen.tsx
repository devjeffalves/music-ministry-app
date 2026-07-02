import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  createRepertoire,
  deleteRepertoire,
  getRepertoire,
  updateRepertoire,
} from '../api/repertoireApi';
import RepertoireFormModal from '../components/forms/RepertoireFormModal';
import { Button, Card } from '../components';
import type { Repertoire } from '../types';

export const RepertoireScreen: React.FC = () => {
  const [songs, setSongs] = useState<Repertoire[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingSong, setEditingSong] = useState<Repertoire | null>(null);

  useEffect(() => {
    const loadSongs = async () => {
      try {
        const data = await getRepertoire();
        setSongs(data);
      } catch (error) {
        console.error('Erro ao carregar repertório:', error);
      } finally {
        setLoading(false);
      }
    };

    void loadSongs();
  }, []);

  const openCreate = () => {
    setEditingSong(null);
    setModalVisible(true);
  };

  const openEdit = (song: Repertoire) => {
    setEditingSong(song);
    setModalVisible(true);
  };

  const handleSubmit = async (payload: Repertoire) => {
    try {
      if (editingSong?.id) {
        await updateRepertoire({ ...payload, id: editingSong.id });
        setSongs((prev) =>
          prev.map((item) =>
            item.id === editingSong.id ? { ...item, ...payload, id: editingSong.id } : item,
          ),
        );
        Alert.alert('Sucesso', 'Música atualizada.');
      } else {
        const created = await createRepertoire(payload);
        setSongs((prev) => [...prev, created]);
        Alert.alert('Sucesso', 'Música adicionada.');
      }

      setModalVisible(false);
      setEditingSong(null);
    } catch (error) {
      console.error('Erro ao salvar música:', error);
      Alert.alert('Erro', 'Não foi possível salvar a música.');
    }
  };

  const handleDelete = (song: Repertoire) => {
    if (!song.id) {
      return;
    }

    Alert.alert('Excluir música', `Remover "${song.title}" do repertório?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          void (async () => {
            try {
              await deleteRepertoire(song.id!);
              setSongs((prev) => prev.filter((item) => item.id !== song.id));
              Alert.alert('Sucesso', 'Música removida.');
            } catch (error) {
              console.error('Erro ao excluir música:', error);
              Alert.alert('Erro', 'Não foi possível excluir a música.');
            }
          })();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Repertório</Text>
          <Text style={styles.subtitle}>Organize as músicas base da equipe.</Text>
        </View>
        <Button title="Nova" onPress={openCreate} variant="purple" style={styles.headerButton} />
      </View>

      {loading ? (
        <View style={styles.loadingState}>
          <ActivityIndicator size="large" color="#7C3AED" />
        </View>
      ) : songs.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>Nenhuma música cadastrada ainda.</Text>
        </Card>
      ) : (
        songs.map((song, index) => (
          <Card key={`${song.id ?? song.title ?? 'song'}-${index}`}>
            <View style={styles.cardHeader}>
              <View style={styles.identity}>
                <Text style={styles.cardTitle}>{song.title}</Text>
                <Text style={styles.artist}>{song.artist || 'Artista não informado'}</Text>
              </View>

              <View style={styles.iconActions}>
                <Pressable onPress={() => openEdit(song)} style={styles.iconButton}>
                  <Ionicons name="create-outline" size={18} color="#4F46E5" />
                </Pressable>
                <Pressable onPress={() => handleDelete(song)} style={styles.iconButton}>
                  <Ionicons name="trash-outline" size={18} color="#DC2626" />
                </Pressable>
              </View>
            </View>

            <View style={styles.statsRow}>
              <Text style={styles.meta}>Tom: {song.key || '-'}</Text>
              <Text style={styles.meta}>BPM: {song.bpm || '-'}</Text>
            </View>

            {song.url ? (
              <Pressable onPress={() => void Linking.openURL(song.url!)} style={styles.linkWrap}>
                <Text style={styles.linkText}>Abrir referência</Text>
              </Pressable>
            ) : null}
          </Card>
        ))
      )}

      <RepertoireFormModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingSong(null);
        }}
        onSubmit={handleSubmit}
        initialData={editingSong}
      />
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FAF5FF',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#FAF5FF',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
    columnGap: 12,
  },
  headerContent: {
    flex: 1,
    minWidth: 0,
  },
  headerButton: {
    flexShrink: 0,
    marginTop: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    color: '#475569',
    marginTop: 2,
  },
  loadingState: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptyText: {
    color: '#64748B',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    columnGap: 12,
    marginBottom: 8,
  },
  identity: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  artist: {
    color: '#7C3AED',
    fontWeight: '700',
  },
  iconActions: {
    flexDirection: 'row',
    columnGap: 6,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    columnGap: 16,
  },
  meta: {
    color: '#475569',
    marginTop: 4,
  },
  linkWrap: {
    marginTop: 10,
  },
  linkText: {
    color: '#0F766E',
    fontWeight: '700',
  },
});

export default RepertoireScreen;
