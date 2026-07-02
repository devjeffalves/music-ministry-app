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
import type { Musician } from '../../types';

interface MusicianFormModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: Musician) => Promise<void>;
  initialData?: Musician | null;
}

const emptyForm: Musician = {
  name: '',
  instrument: '',
  contact: '',
  email: '',
  birthDate: '',
  unavailableDates: [],
};

export default function MusicianFormModal({
  visible,
  onClose,
  onSubmit,
  initialData,
}: MusicianFormModalProps) {
  const [formData, setFormData] = useState<Musician>(emptyForm);

  useEffect(() => {
    if (!visible) {
      return;
    }

    if (initialData) {
      setFormData({
        ...initialData,
        unavailableDates: initialData.unavailableDates ?? [],
      });
      return;
    }

    setFormData(emptyForm);
  }, [initialData, visible]);

  const handleSubmit = async () => {
    await onSubmit({
      ...formData,
      unavailableDates: (formData.unavailableDates ?? []).filter(Boolean),
    });
  };

  return (
    <Modal visible={visible}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {initialData ? 'Editar integrante' : 'Novo integrante'}
          </Text>
          <Pressable onPress={onClose}>
            <Text style={styles.close}>Fechar</Text>
          </Pressable>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            value={formData.name}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, name: value }))}
            style={styles.input}
            placeholder="Nome completo"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Instrumento</Text>
          <TextInput
            value={formData.instrument}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, instrument: value }))}
            style={styles.input}
            placeholder="Vocal, teclado, bateria..."
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Telefone</Text>
          <TextInput
            value={formData.contact}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, contact: value }))}
            style={styles.input}
            placeholder="(00) 00000-0000"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            value={formData.email}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, email: value }))}
            style={styles.input}
            placeholder="email@igreja.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Nascimento</Text>
          <TextInput
            value={formData.birthDate}
            onChangeText={(value) => setFormData((prev) => ({ ...prev, birthDate: value }))}
            style={styles.input}
            placeholder="AAAA-MM-DD"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Indisponibilidades</Text>
          <TextInput
            value={(formData.unavailableDates ?? []).join(', ')}
            onChangeText={(value) =>
              setFormData((prev) => ({
                ...prev,
                unavailableDates: value
                  .split(',')
                  .map((item) => item.trim())
                  .filter(Boolean),
              }))
            }
            style={[styles.input, styles.multiline]}
            placeholder="AAAA-MM-DD, AAAA-MM-DD"
            multiline
          />
          <Text style={styles.help}>Separe as datas por vírgula.</Text>
        </View>

        <View style={styles.actions}>
          <Pressable onPress={onClose} style={[styles.button, styles.secondaryButton]}>
            <Text style={styles.secondaryLabel}>Cancelar</Text>
          </Pressable>
          <Pressable onPress={() => void handleSubmit()} style={[styles.button, styles.primaryButton]}>
            <Text style={styles.primaryLabel}>
              {initialData ? 'Salvar' : 'Adicionar'}
            </Text>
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
  help: {
    marginTop: 4,
    color: '#64748B',
    fontSize: 12,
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
    backgroundColor: '#7C3AED',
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
