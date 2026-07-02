import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

interface AddMusicModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function AddMusicModal({ visible, onClose }: AddMusicModalProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.backdrop}>
        <View style={styles.content}>
          <Text style={styles.title}>Adicionar Música</Text>
          <Pressable onPress={onClose} style={styles.button}>
            <Text style={styles.buttonLabel}>Fechar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    padding: 16,
  },
  content: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  button: {
    marginTop: 16,
    alignSelf: 'flex-start',
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  buttonLabel: {
    color: '#0F172A',
    fontWeight: '700',
  },
});
