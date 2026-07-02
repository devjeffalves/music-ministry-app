import { type FC } from 'react';
import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'gray' | 'purple';
  style?: ViewStyle;
}

const variantStyles = {
  primary: '#4F46E5',
  secondary: '#059669',
  gray: '#475569',
  purple: '#7C3AED',
};

export const Button: FC<ButtonProps> = ({ title, onPress, variant = 'primary', style }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.button,
      { backgroundColor: variantStyles[variant], opacity: pressed ? 0.86 : 1 },
      style,
    ]}
  >
    <Text style={styles.label}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    minWidth: 72,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
