import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Modal } from '../Modal';
import type { Musician, Repertoire, Schedule } from '../../types';

interface ScheduleFormModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: Schedule) => Promise<void>;
  initialData?: Schedule | null;
  availableMusicians: Musician[];
  availableRepertoire: Repertoire[];
}

interface ChipListProps<T extends { id?: string; name?: string; title?: string }> {
  items: T[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

const emptyForm: Schedule = {
  title: '',
  date: '',
  time: '',
  ministry: '',
  location: '',
  notes: '',
  musicians: [],
  repertoire: [],
  song: '',
};

function ChipList<T extends { id?: string; name?: string; title?: string }>({
  items,
  selectedIds,
  onToggle,
}: ChipListProps<T>) {
  return (
    <View style={styles.chipsWrap}>
      {items.map((item, index) => {
        const itemId = item.id ?? '';
        const selected = itemId ? selectedIds.includes(itemId) : false;
        const label = item.name ?? item.title ?? 'Sem nome';

        return (
          <Pressable
            key={`${itemId || label || 'item'}-${index}`}
            onPress={() => itemId && onToggle(itemId)}
            style={[styles.chip, selected ? styles.chipSelected : styles.chipIdle]}
          >
            <Text style={selected ? styles.chipSelectedLabel : styles.chipIdleLabel}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function ScheduleFormModal({
  visible,
  onClose,
  onSubmit,
  initialData,
  availableMusicians,
  availableRepertoire,
}: ScheduleFormModalProps) {
  const [formData, setFormData] = useState<Schedule>(emptyForm);

  useEffect(() => {
    if (!visible) {
      return;
    }

    setFormData(
      initialData
        ? {
            ...initialData,
            musicians: initialData.musicians ?? [],
            repertoire: initialData.repertoire ?? [],
          }
        : emptyForm,
    );
  }, [initialData, visible]);

  const selectedMusicianIds = (formData.musicians ?? [])
    .map((item) => item.id)
    .filter((item): item is string => Boolean(item));

  const selectedRepertoireIds = (formData.repertoire ?? [])
    .map((item) => item.id)
    .filter((item): item is string => Boolean(item));

  const toggleMusician = (id: string) => {
    setFormData((prev) => {
      const selected = prev.musicians ?? [];
      const exists = selected.some((item) => item.id === id);

      return {
        ...prev,
        musicians: exists
          ? selected.filter((item) => item.id !== id)
          : [...selected, availableMusicians.find((item) => item.id === id)!],
      };
    });
  };

  const toggleRepertoire = (id: string) => {
    setFormData((prev) => {
      const selected = prev.repertoire ?? [];
      const exists = selected.some((item) => item.id === id);

      return {
        ...prev,
        repertoire: exists
          ? selected.filter((item) => item.id !== id)
          : [...selected, availableRepertoire.find((item) => item.id === id)!],
      };
    });
  };

  const handleSubmit = async () => {
    await onSubmit(formData);
  };

  return (
    <Modal visible={visible}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{initialData ? 'Editar escala' : 'Nova escala'}</Text>
          <Pressable onPress={onClose}>
            <Text style={styles.close}>Fechar</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <View style={[styles.field, styles.half]}>
            <Text style={styles.label}>Data</Text>
            <TextInput
              value={formData.date}
              onChangeText={(value) => setFormData((prev) => ({ ...prev, date: value }))}
              style={styles.input}
              placeholder="AAAA-MM-DD"
            />
          </View>

          <View style={[styles.field, styles.half]}>
            <Text style={styles.label}>Horário</Text>
            <TextInput
              value={formData.time}
              onChangeText={(value) => setFormData((prev) => ({ ...prev, time: value }))}
              style={styles.input}
              placeholder="19:30"
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Título do culto</Text>
          <TextInput
            value={formData.title}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, title: value }))}
            style={styles.input}
            placeholder="Culto de jovens, domingo à noite..."
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Ministério</Text>
          <TextInput
            value={formData.ministry}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, ministry: value }))}
            style={styles.input}
            placeholder="Nome da igreja ou ministério"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Local</Text>
          <TextInput
            value={formData.location}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, location: value }))}
            style={styles.input}
            placeholder="Endereço"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Músicos</Text>
          <ChipList
            items={availableMusicians}
            selectedIds={selectedMusicianIds}
            onToggle={toggleMusician}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Repertório</Text>
          <ChipList
            items={availableRepertoire}
            selectedIds={selectedRepertoireIds}
            onToggle={toggleRepertoire}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Observações</Text>
          <TextInput
            value={formData.notes}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, notes: value }))}
            style={[styles.input, styles.multiline]}
            placeholder="Ensaio, detalhes técnicos, avisos..."
            multiline
          />
        </View>

        <View style={styles.actions}>
          <Pressable onPress={onClose} style={[styles.button, styles.secondaryButton]}>
            <Text style={styles.secondaryLabel}>Cancelar</Text>
          </Pressable>
          <Pressable
            onPress={() => void handleSubmit()}
            style={[styles.button, styles.primaryButton]}
          >
            <Text style={styles.primaryLabel}>{initialData ? 'Salvar' : 'Criar'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  close: {
    color: '#6B7280',
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    columnGap: 10,
  },
  half: {
    flex: 1,
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#F8FAFC',
  },
  multiline: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
  },
  chipIdle: {
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  chipSelected: {
    borderColor: '#5B21B6',
    backgroundColor: '#7C3AED',
  },
  chipIdleLabel: {
    color: '#334155',
    fontWeight: '600',
  },
  chipSelectedLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    columnGap: 10,
    marginTop: 8,
  },
  button: {
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  secondaryButton: {
    backgroundColor: '#E2E8F0',
  },
  primaryButton: {
    backgroundColor: '#4F46E5',
  },
  secondaryLabel: {
    color: '#0F172A',
    fontWeight: '700',
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
