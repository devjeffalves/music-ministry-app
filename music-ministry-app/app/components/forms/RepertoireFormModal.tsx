import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Modal } from '../Modal';
import type { Repertoire } from '../../types';

interface RepertoireFormModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: Repertoire) => Promise<void>;
  initialData?: Repertoire | null;
}

const emptyForm: Repertoire = {
  title: '',
  artist: '',
  key: '',
  bpm: '',
  url: '',
};

export default function RepertoireFormModal({
  visible,
  onClose,
  onSubmit,
  initialData,
}: RepertoireFormModalProps) {
  const [formData, setFormData] = useState<Repertoire>(emptyForm);

  useEffect(() => {
    if (!visible) {
      return;
    }

    setFormData(initialData ?? emptyForm);
  }, [initialData, visible]);

  const handleSubmit = async () => {
    await onSubmit(formData);
  };

  return (
    <Modal visible={visible}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{initialData ? 'Editar música' : 'Nova música'}</Text>
          <Pressable onPress={onClose}>
            <Text style={styles.close}>Fechar</Text>
          </Pressable>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Título</Text>
          <TextInput
            value={formData.title}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, title: value }))}
            style={styles.input}
            placeholder="Nome da música"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Artista</Text>
          <TextInput
            value={formData.artist}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, artist: value }))}
            style={styles.input}
            placeholder="Banda ou cantor"
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.field, styles.half]}>
            <Text style={styles.label}>Tom</Text>
            <TextInput
              value={String(formData.key ?? '')}
              onChangeText={(value) => setFormData((prev) => ({ ...prev, key: value }))}
              style={styles.input}
              placeholder="Ex: G"
            />
          </View>

          <View style={[styles.field, styles.half]}>
            <Text style={styles.label}>BPM</Text>
            <TextInput
              value={String(formData.bpm ?? '')}
              onChangeText={(value) => setFormData((prev) => ({ ...prev, bpm: value }))}
              style={styles.input}
              placeholder="Ex: 72"
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>URL</Text>
          <TextInput
            value={formData.url}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, url: value }))}
            style={styles.input}
            placeholder="Link de referência"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.actions}>
          <Pressable onPress={onClose} style={[styles.button, styles.secondaryButton]}>
            <Text style={styles.secondaryLabel}>Cancelar</Text>
          </Pressable>
          <Pressable onPress={() => void handleSubmit()} style={[styles.button, styles.primaryButton]}>
            <Text style={styles.primaryLabel}>{initialData ? 'Salvar' : 'Adicionar'}</Text>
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
    backgroundColor: '#0F766E',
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
