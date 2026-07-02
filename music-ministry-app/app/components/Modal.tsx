import { type FC, type ReactNode } from 'react';
import { Modal as RNModal, StyleSheet, View } from 'react-native';

interface ModalProps {
  visible: boolean;
  children: ReactNode;
}

export const Modal: FC<ModalProps> = ({ visible, children }) => (
  <RNModal visible={visible} transparent animationType="fade">
    <View style={styles.backdrop}>
      <View style={styles.content}>{children}</View>
    </View>
  </RNModal>
);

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
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
});
