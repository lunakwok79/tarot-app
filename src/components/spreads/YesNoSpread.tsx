import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TarotCard } from '../cards/TarotCard';
import { DrawnCard } from '../../types/tarot';
import { Colors, GoldShadow } from '../../constants/theme';

interface Props {
  drawnCards: DrawnCard[];
  yesNoAnswer?: '是' | '否' | '也許';
  onFlip: (idx: number) => void;
  disabled?: boolean;
}

const answerColors: Record<string, string> = {
  '是': '#86EFAC',
  '否': '#FCA5A5',
  '也許': '#FCD34D',
};

export function YesNoSpread({ drawnCards, yesNoAnswer, onFlip, disabled }: Props) {
  const card = drawnCards[0];
  if (!card) return null;

  return (
    <View style={styles.container}>
      {yesNoAnswer && (
        <View style={[styles.answerBadge, { borderColor: answerColors[yesNoAnswer] }]}>
          <Text style={[styles.answerText, { color: answerColors[yesNoAnswer] }]}>
            {yesNoAnswer}
          </Text>
        </View>
      )}
      <TarotCard drawnCard={card} size="large" onFlip={onFlip} disabled={disabled} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 20 },
  answerBadge: {
    borderWidth: 2,
    borderRadius: 40,
    paddingHorizontal: 32,
    paddingVertical: 8,
    ...GoldShadow,
  },
  answerText: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
});
