import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, CardSizes } from '../../constants/theme';

type Size = 'small' | 'medium' | 'large';

interface Props {
  size?: Size;
}

export function CardBack({ size = 'medium' }: Props) {
  const dims = CardSizes[size];

  return (
    <LinearGradient
      colors={['#1A0A3A', '#0D0520', '#1A0A3A']}
      style={[styles.card, dims]}
    >
      <View style={styles.border}>
        <Text style={[styles.symbol, { fontSize: size === 'small' ? 20 : size === 'large' ? 40 : 30 }]}>
          ✦
        </Text>
        <Text style={[styles.outerRune, { fontSize: size === 'small' ? 6 : 9 }]}>
          ✦  ◈  ✦  ◈  ✦  ◈  ✦
        </Text>
        <Text style={[styles.centerSymbol, { fontSize: size === 'small' ? 22 : size === 'large' ? 44 : 32 }]}>
          🔮
        </Text>
        <Text style={[styles.outerRune, { fontSize: size === 'small' ? 6 : 9 }]}>
          ✦  ◈  ✦  ◈  ✦  ◈  ✦
        </Text>
        <Text style={[styles.symbol, { fontSize: size === 'small' ? 20 : size === 'large' ? 40 : 30 }]}>
          ✦
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  border: {
    flex: 1,
    margin: 4,
    borderWidth: 1,
    borderColor: Colors.goldDim,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '85%',
  },
  symbol: {
    color: Colors.goldDim,
  },
  centerSymbol: {
    opacity: 0.85,
  },
  outerRune: {
    color: Colors.goldDim,
    letterSpacing: 1,
  },
});
