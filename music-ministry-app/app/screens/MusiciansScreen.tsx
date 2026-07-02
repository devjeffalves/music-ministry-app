import React, { useEffect, useState } from 'react';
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
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  createMusician,
  deleteMusician,
  getMusicians,
  updateMusician,
} from '../api/musiciansApi';
import MusicianFormModal from '../components/forms/MusicianFormModal';
import { Button, Card } from '../components';
import type { Musician } from '../types';

export const MusiciansScreen: React.FC = () => {
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingMusician, setEditingMusician] = useState<Musician | null>(null);

  useEffect(() => {
    const loadMusicians = async () => {
      try {
        const data = await getMusicians();
        setMusicians(data);
      } catch (error) {
        console.error('Erro ao carregar músicos:', error);
      } finally {
        setLoading(false);
      }
    };

    void loadMusicians();
  }, []);

  const openCreate = () => {
    setEditingMusician(null);
    setModalVisible(true);
  };

  const openEdit = (musician: Musician) => {
    setEditingMusician(musician);
    setModalVisible(true);
  };

  const handleSubmit = async (payload: Musician) => {
    try {
      if (editingMusician?.id) {
        await updateMusician(editingMusician.id, payload);
        setMusicians((prev) =>
          prev.map((item) =>
            item.id === editingMusician.id ? { ...item, ...payload, id: editingMusician.id } : item,
          ),
        );
        Alert.alert('Sucesso', 'Integrante atualizado.');
      } else {
        const created = await createMusician(payload);
        setMusicians((prev) => [...prev, { ...payload, ...created }]);
        Alert.alert('Sucesso', 'Integrante adicionado.');
      }

      setModalVisible(false);
      setEditingMusician(null);
    } catch (error) {
      console.error('Erro ao salvar músico:', error);
      Alert.alert('Erro', 'Não foi possível salvar o integrante.');
    }
  };

  const handleDelete = (musician: Musician) => {
    if (!musician.id) {
      return;
    }

    Alert.alert('Excluir integrante', `Remover ${musician.name}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          void (async () => {
            try {
              await deleteMusician(musician.id!);
              setMusicians((prev) => prev.filter((item) => item.id !== musician.id));
              Alert.alert('Sucesso', 'Integrante removido.');
            } catch (error) {
              console.error('Erro ao excluir músico:', error);
              Alert.alert('Erro', 'Não foi possível excluir o integrante.');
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
          <Text style={styles.title}>Equipe</Text>
          <Text style={styles.subtitle}>Cadastre e organize os músicos do ministério.</Text>
        </View>
        <Button title="Novo" onPress={openCreate} variant="secondary" style={styles.headerButton} />
      </View>

      {loading ? (
        <View style={styles.loadingState}>
          <ActivityIndicator size="large" color="#059669" />
        </View>
      ) : musicians.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>Nenhum integrante cadastrado ainda.</Text>
        </Card>
      ) : (
        musicians.map((musician, index) => (
          <Card key={`${musician.id ?? musician.name ?? 'musician'}-${index}`}>
            <View style={styles.cardHeader}>
              <View style={styles.identity}>
                <Text style={styles.cardTitle}>{musician.name}</Text>
                <Text style={styles.instrument}>{musician.instrument}</Text>
              </View>

              <View style={styles.iconActions}>
                <Pressable onPress={() => openEdit(musician)} style={styles.iconButton}>
                  <Ionicons name="create-outline" size={18} color="#4F46E5" />
                </Pressable>
                <Pressable onPress={() => handleDelete(musician)} style={styles.iconButton}>
                  <Ionicons name="trash-outline" size={18} color="#DC2626" />
                </Pressable>
              </View>
            </View>

            {musician.contact ? <Text style={styles.meta}>Telefone: {musician.contact}</Text> : null}
            {musician.email ? <Text style={styles.meta}>E-mail: {musician.email}</Text> : null}
            {musician.birthDate ? (
              <Text style={styles.meta}>Nascimento: {musician.birthDate}</Text>
            ) : null}
            {musician.unavailableDates?.length ? (
              <Text style={styles.warning}>
                Indisponível em: {musician.unavailableDates.join(', ')}
              </Text>
            ) : null}
          </Card>
        ))
      )}

      <MusicianFormModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingMusician(null);
        }}
        onSubmit={handleSubmit}
        initialData={editingMusician}
      />
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#F0FDF4',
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
  instrument: {
    color: '#059669',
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
  meta: {
    color: '#475569',
    marginTop: 4,
  },
  warning: {
    color: '#B45309',
    marginTop: 8,
    fontWeight: '600',
  },
});

export default MusiciansScreen;
