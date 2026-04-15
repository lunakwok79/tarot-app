import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TarotCard } from '../cards/TarotCard';
import { DrawnCard } from '../../types/tarot';
import { Colors } from '../../constants/theme';

interface Props {
  drawnCards: DrawnCard[];
  onFlip: (idx: number) => void;
  disabled?: boolean;
}

export function SingleSpread({ drawnCards, onFlip, disabled }: Props) {
  const card = drawnCards[0];
  if (!card) return null;
  return (
    <View style={styles.container}>
      <Text style={styles.positionLabel}>{card.positionNameZh}</Text>
      <TarotCard drawnCard={card} size="large" onFlip={onFlip} disabled={disabled} />
      <Text style={styles.positionDesc}>{card.positionDescriptionZh}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 12 },
  positionLabel: { color: Colors.gold, fontSize: 14, fontWeight: 'bold', letterSpacing: 2 },
  positionDesc: { color: Colors.textSecondary, fontSize: 12, textAlign: 'center' },
});
