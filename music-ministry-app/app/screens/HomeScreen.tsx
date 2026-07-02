import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getAnnouncements } from '../api/announcementsApi';
import { getMusicians } from '../api/musiciansApi';
import { getRepertoire } from '../api/repertoireApi';
import { getSchedules } from '../api/schedulesApi';
import DashboardDevotionalSection from '../components/DashboardDevotionalSection';
import type { Announcement, Schedule } from '../types';

interface HomeScreenProps {
  navigation: {
    navigate: (screen: string) => void;
  };
}

interface DashboardItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
  accent: string;
}

interface QuickActionProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
  onPress: () => void;
}

function formatScheduleDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });
}

function DashboardItem({ icon, value, label, accent }: DashboardItemProps) {
  return (
    <View style={styles.metricCard}>
      <Ionicons name={icon} size={22} color={accent} />
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function QuickAction({ icon, label, color, onPress }: QuickActionProps) {
  return (
    <Pressable onPress={onPress} style={[styles.quickAction, { backgroundColor: color }]}>
      <Ionicons name={icon} size={20} color="#FFFFFF" />
      <Text style={styles.quickActionLabel}>{label}</Text>
    </Pressable>
  );
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [musiciansCount, setMusiciansCount] = useState(0);
  const [repertoireCount, setRepertoireCount] = useState(0);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [schedulesData, musiciansData, repertoireData, announcementsData] =
          await Promise.all([
            getSchedules(),
            getMusicians(),
            getRepertoire(),
            getAnnouncements(),
          ]);

        setSchedules(schedulesData);
        setAnnouncements(announcementsData);
        setMusiciansCount(musiciansData.length);
        setRepertoireCount(repertoireData.length);
      } catch (error) {
        console.error('Erro ao carregar dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    void loadDashboard();
  }, []);

  const upcomingSchedules = useMemo(() => {
    const now = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(now.getDate() + 7);

    return schedules
      .filter((item) => {
        const date = new Date(`${item.date}T00:00:00`);
        return date >= now && date <= nextWeek;
      })
      .sort(
        (a, b) =>
          new Date(`${a.date}T00:00:00`).getTime() -
          new Date(`${b.date}T00:00:00`).getTime(),
      )
      .slice(0, 3);
  }, [schedules]);

  const nextScheduleLabel = useMemo(() => {
    if (upcomingSchedules.length === 0) {
      return '--';
    }

    const nextDate = new Date(`${upcomingSchedules[0].date}T00:00:00`);
    const today = new Date();
    const diff = Math.ceil(
      (nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );

    return diff <= 0 ? 'Hoje' : `${diff} d`;
  }, [upcomingSchedules]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <Ionicons name="musical-notes" size={28} color="#F8FAFC" />
        </View>
        <View style={styles.heroTextWrap}>
          <Text style={styles.heroTitle}>Ministério Musical</Text>
          <Text style={styles.heroSubtitle}>
            Louvor, organização e visão semanal no celular.
          </Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingBlock}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={styles.loadingLabel}>Carregando painel...</Text>
        </View>
      ) : (
        <>
          <View style={styles.metricsGrid}>
            <DashboardItem
              icon="calendar-outline"
              value={nextScheduleLabel}
              label="Próxima escala"
              accent="#10B981"
            />
            <DashboardItem
              icon="people-outline"
              value={String(musiciansCount)}
              label="Integrantes"
              accent="#8B5CF6"
            />
            <DashboardItem
              icon="musical-notes-outline"
              value={String(repertoireCount)}
              label="Repertório"
              accent="#06B6D4"
            />
            <DashboardItem
              icon="megaphone-outline"
              value={String(announcements.length)}
              label="Avisos"
              accent="#F59E0B"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ações rápidas</Text>
            <View style={styles.quickActionsGrid}>
              <QuickAction
                icon="calendar-outline"
                label="Escalas"
                color="#6D28D9"
                onPress={() => navigation.navigate('Escalas')}
              />
              <QuickAction
                icon="people-outline"
                label="Equipe"
                color="#DB2777"
                onPress={() => navigation.navigate('Equipe')}
              />
              <QuickAction
                icon="musical-notes-outline"
                label="Repertório"
                color="#0F766E"
                onPress={() => navigation.navigate('Repertório')}
              />
              <QuickAction
                icon="mic-outline"
                label="Detector"
                color="#D97706"
                onPress={() => navigation.navigate('Detector')}
              />
            </View>
          </View>

          <DashboardDevotionalSection />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Escala semanal</Text>
            {upcomingSchedules.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>Nenhuma escala para os próximos 7 dias.</Text>
              </View>
            ) : (
              upcomingSchedules.map((schedule, index) => (
                <View
                  key={`${schedule.id ?? `${schedule.date}-${schedule.title}`}-${index}`}
                  style={styles.listCard}
                >
                  <View style={styles.listHeader}>
                    <Text style={styles.listTitle}>{schedule.title || 'Escala sem título'}</Text>
                    <Text style={styles.listDate}>{formatScheduleDate(schedule.date)}</Text>
                  </View>
                  <Text style={styles.listMeta}>
                    {schedule.time || 'Horário não definido'} • {schedule.location || 'Local não informado'}
                  </Text>
                  {schedule.ministry ? (
                    <Text style={styles.listNote}>Ministério: {schedule.ministry}</Text>
                  ) : null}
                  {schedule.musicians?.length ? (
                    <Text style={styles.listPeople}>
                      Músicos: {schedule.musicians.map((item) => item.name).join(', ')}
                    </Text>
                  ) : null}
                </View>
              ))
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Avisos</Text>
            {announcements.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>Nenhum aviso publicado.</Text>
              </View>
            ) : (
              announcements.slice(0, 3).map((announcement, index) => (
                <View
                  key={`${announcement.id ?? `${announcement.title}-${announcement.date}`}-${index}`}
                  style={styles.listCard}
                >
                  <Text style={styles.listTitle}>{announcement.title}</Text>
                  <Text style={styles.listMeta}>
                    {announcement.date} • {announcement.time}
                  </Text>
                  <Text style={styles.listNote}>{announcement.address}</Text>
                  {announcement.notes ? (
                    <Text style={styles.listNote}>{announcement.notes}</Text>
                  ) : null}
                </View>
              ))
            )}
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  hero: {
    backgroundColor: '#0F172A',
    borderRadius: 28,
    padding: 20,
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 14,
  },
  heroIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTextWrap: {
    flex: 1,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  heroSubtitle: {
    color: '#CBD5E1',
    lineHeight: 20,
  },
  loadingBlock: {
    paddingVertical: 48,
    alignItems: 'center',
    rowGap: 12,
  },
  loadingLabel: {
    color: '#475569',
    fontWeight: '600',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  metricCard: {
    width: '48.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 10,
    marginBottom: 4,
  },
  metricLabel: {
    color: '#475569',
    fontSize: 14,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAction: {
    width: '48.5%',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  quickActionLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
    marginTop: 12,
  },
  emptyCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  emptyTitle: {
    color: '#64748B',
  },
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 12,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    columnGap: 12,
    marginBottom: 8,
  },
  listTitle: {
    flex: 1,
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
  },
  listDate: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  listMeta: {
    color: '#475569',
    marginBottom: 6,
  },
  listNote: {
    color: '#334155',
    marginBottom: 4,
  },
  listPeople: {
    color: '#0F766E',
    fontWeight: '600',
  },
});

export default HomeScreen;
