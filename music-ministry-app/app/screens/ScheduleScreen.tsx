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

import { getMusicians } from '../api/musiciansApi';
import { getRepertoire } from '../api/repertoireApi';
import {
  createSchedule,
  deleteSchedule,
  getSchedules,
  updateSchedule,
} from '../api/schedulesApi';
import ScheduleFormModal from '../components/forms/ScheduleFormModal';
import { Button, Card } from '../components';
import type { Musician, Repertoire, Schedule } from '../types';

function sortSchedules(data: Schedule[]) {
  return [...data].sort(
    (a, b) =>
      new Date(`${a.date}T${a.time || '00:00:00'}`).getTime() -
      new Date(`${b.date}T${b.time || '00:00:00'}`).getTime(),
  );
}

export const ScheduleScreen: React.FC = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [repertoire, setRepertoire] = useState<Repertoire[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [scheduleData, musiciansData, repertoireData] = await Promise.all([
          getSchedules(),
          getMusicians(),
          getRepertoire(),
        ]);

        setSchedules(sortSchedules(scheduleData));
        setMusicians(musiciansData);
        setRepertoire(repertoireData);
      } catch (error) {
        console.error('Erro ao carregar escalas:', error);
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, []);

  const openCreate = () => {
    setEditingSchedule(null);
    setModalVisible(true);
  };

  const openEdit = (schedule: Schedule) => {
    setEditingSchedule(schedule);
    setModalVisible(true);
  };

  const handleSubmit = async (payload: Schedule) => {
    try {
      if (editingSchedule?.id) {
        const updated = { ...payload, id: editingSchedule.id };
        await updateSchedule(updated);
        setSchedules((prev) =>
          sortSchedules(
            prev.map((item) => (item.id === editingSchedule.id ? updated : item)),
          ),
        );
        Alert.alert('Sucesso', 'Escala atualizada.');
      } else {
        const created = await createSchedule(payload);
        setSchedules((prev) => sortSchedules([...prev, created]));
        Alert.alert('Sucesso', 'Escala criada.');
      }

      setModalVisible(false);
      setEditingSchedule(null);
    } catch (error) {
      console.error('Erro ao salvar escala:', error);
      Alert.alert('Erro', 'Não foi possível salvar a escala.');
    }
  };

  const handleDelete = (schedule: Schedule) => {
    if (!schedule.id) {
      return;
    }

    Alert.alert('Excluir escala', `Remover "${schedule.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          void (async () => {
            try {
              await deleteSchedule(schedule.id!);
              setSchedules((prev) => prev.filter((item) => item.id !== schedule.id));
              Alert.alert('Sucesso', 'Escala removida.');
            } catch (error) {
              console.error('Erro ao excluir escala:', error);
              Alert.alert('Erro', 'Não foi possível excluir a escala.');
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
          <Text style={styles.title}>Escalas</Text>
          <Text style={styles.subtitle}>Monte equipes e repertórios para cada culto.</Text>
        </View>
        <Button title="Nova" onPress={openCreate} variant="primary" style={styles.headerButton} />
      </View>

      {loading ? (
        <View style={styles.loadingState}>
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      ) : schedules.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>Nenhuma escala cadastrada ainda.</Text>
        </Card>
      ) : (
        schedules.map((schedule, index) => (
          <Card
            key={`${schedule.id ?? `${schedule.date}-${schedule.title}` ?? 'schedule'}-${index}`}
          >
            <View style={styles.cardHeader}>
              <View style={styles.identity}>
                <Text style={styles.cardTitle}>{schedule.title || 'Escala sem título'}</Text>
                <Text style={styles.when}>
                  {schedule.date || 'Sem data'} às {schedule.time || 'sem horário'}
                </Text>
              </View>

              <View style={styles.iconActions}>
                <Pressable onPress={() => openEdit(schedule)} style={styles.iconButton}>
                  <Ionicons name="create-outline" size={18} color="#4F46E5" />
                </Pressable>
                <Pressable onPress={() => handleDelete(schedule)} style={styles.iconButton}>
                  <Ionicons name="trash-outline" size={18} color="#DC2626" />
                </Pressable>
              </View>
            </View>

            {schedule.ministry ? (
              <Text style={styles.meta}>Ministério: {schedule.ministry}</Text>
            ) : null}
            {schedule.location ? <Text style={styles.meta}>Local: {schedule.location}</Text> : null}
            {schedule.musicians?.length ? (
              <Text style={styles.meta}>
                Músicos: {schedule.musicians.map((item) => item.name).join(', ')}
              </Text>
            ) : null}
            {schedule.repertoire?.length ? (
              <Text style={styles.success}>
                Repertório: {schedule.repertoire.map((item) => item.title).join(', ')}
              </Text>
            ) : null}
            {schedule.notes ? <Text style={styles.notes}>Obs.: {schedule.notes}</Text> : null}
          </Card>
        ))
      )}

      <ScheduleFormModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingSchedule(null);
        }}
        onSubmit={handleSubmit}
        initialData={editingSchedule}
        availableMusicians={musicians}
        availableRepertoire={repertoire}
      />
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EFF6FF',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#EFF6FF',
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
  when: {
    color: '#4F46E5',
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
  success: {
    color: '#0F766E',
    marginTop: 8,
    fontWeight: '700',
  },
  notes: {
    color: '#334155',
    marginTop: 8,
  },
});

export default ScheduleScreen;
