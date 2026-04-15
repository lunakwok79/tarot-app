import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, CardSizes } from '../../constants/theme';
import { TarotCard } from '../../types/tarot';

type Size = 'small' | 'medium' | 'large';

const gradientMap: Record<string, [string, string]> = {
  major: ['#2D1B69', '#D4AF37'],
  wands: ['#7C2D12', '#F59E0B'],
  cups: ['#1E3A5F', '#67E8F9'],
  swords: ['#1E293B', '#94A3B8'],
  pentacles: ['#14532D', '#86EFAC'],
};

interface Props {
  card: TarotCard;
  isReversed: boolean;
  size?: Size;
}

export function CardFront({ card, isReversed, size = 'medium' }: Props) {
  const dims = CardSizes[size];
  const [colorA, colorB] = gradientMap[card.gradientKey] ?? gradientMap.major;
  const symbolSize = size === 'small' ? 20 : size === 'large' ? 46 : 32;
  const nameSize = size === 'small' ? 8 : size === 'large' ? 14 : 11;
  const numberSize = size === 'small' ? 8 : size === 'large' ? 12 : 10;

  return (
    <LinearGradient
      colors={[colorA, colorB]}
      style={[styles.card, dims, isReversed && styles.reversed]}
    >
      <View style={styles.inner}>
        <Text style={[styles.number, { fontSize: numberSize, color: colorB }]}>
          {card.arcana === 'major'
            ? ['0','Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ','Ⅶ','Ⅷ','Ⅸ','Ⅹ','Ⅺ','Ⅻ','ⅩⅢ','ⅩⅣ','ⅩⅤ','ⅩⅥ','ⅩⅦ','ⅩⅧ','ⅩⅨ','ⅩⅩ','ⅩⅩⅠ'][card.number]
            : card.number <= 10 ? String(card.number) : ['','侍','騎','後','王'][card.number - 10]}
        </Text>

        <Text style={{ fontSize: symbolSize }}>{card.symbolUnicode}</Text>

        <Text style={[styles.name, { fontSize: nameSize }]}>{card.nameZh}</Text>

        {isReversed && (
          <View style={styles.reversedBadge}>
            <Text style={styles.reversedText}>逆</Text>
          </View>
        )}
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
  reversed: {
    transform: [{ rotate: '180deg' }],
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingVertical: 6,
  },
  number: {
    fontWeight: 'bold',
    opacity: 0.8,
  },
  name: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 2,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  reversedBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  reversedText: {
    color: Colors.gold,
    fontSize: 8,
    fontWeight: 'bold',
  },
});
