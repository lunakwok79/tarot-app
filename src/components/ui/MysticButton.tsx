import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, GoldShadow } from '../../constants/theme';

interface Props {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'gold' | 'crystal' | 'ghost';
  style?: ViewStyle;
}

export function MysticButton({ label, onPress, disabled, variant = 'gold', style }: Props) {
  const gradients: Record<string, [string, string]> = {
    gold: ['#8A7020', '#D4AF37'],
    crystal: ['#4C1D95', '#7C3AED'],
    ghost: ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.08)'],
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[styles.wrapper, disabled && styles.disabled, style]}
    >
      <LinearGradient
        colors={disabled ? ['#333', '#444'] : gradients[variant]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={[styles.label, variant === 'ghost' && styles.ghostLabel]}>
          {label}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 30,
    overflow: 'hidden',
    ...GoldShadow,
  },
  gradient: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    alignItems: 'center',
  },
  label: {
    color: Colors.bgDeep,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  ghostLabel: {
    color: Colors.textSecondary,
  },
  disabled: {
    opacity: 0.4,
    shadowOpacity: 0,
    elevation: 0,
  },
});
