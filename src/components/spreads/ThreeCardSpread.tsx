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

export function ThreeCardSpread({ drawnCards, onFlip, disabled }: Props) {
  return (
    <View style={styles.container}>
      {drawnCards.map((dc) => (
        <View key={dc.positionIndex} style={styles.cardWrapper}>
          <Text style={styles.label}>{dc.positionNameZh}</Text>
          <TarotCard drawnCard={dc} size="medium" onFlip={onFlip} disabled={disabled} />
          <Text style={styles.desc}>{dc.positionDescriptionZh}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  cardWrapper: { alignItems: 'center', gap: 6, flex: 1 },
  label: { color: Colors.gold, fontSize: 12, fontWeight: 'bold' },
  desc: { color: Colors.textMuted, fontSize: 9, textAlign: 'center' },
});
