import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { TarotCard } from '../cards/TarotCard';
import { DrawnCard } from '../../types/tarot';
import { Colors, CardSizes } from '../../constants/theme';

interface Props {
  drawnCards: DrawnCard[];
  onFlip: (idx: number) => void;
  disabled?: boolean;
}

// Celtic Cross layout constants
const CARD = CardSizes.small;
const GAP = 6;
const UNIT = CARD.width + GAP;

export function CelticCrossSpread({ drawnCards, onFlip, disabled }: Props) {
  if (drawnCards.length < 10) return null;

  const cardAt = (idx: number) => drawnCards[idx];

  // Left cross cluster: 3 cols × 3 rows
  // Right staff: 4 cards vertically
  const crossW = UNIT * 3;
  const crossH = UNIT * 3;
  const staffW = UNIT;
  const staffH = UNIT * 4;

  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.layout}>
        {/* ── Left cross cluster ── */}
        <View style={[styles.crossCluster, { width: crossW, height: crossH }]}>
          {/* Position 4 — top */}
          <CardSlot dc={cardAt(4)} style={{ top: 0, left: UNIT }} onFlip={onFlip} disabled={disabled} />
          {/* Position 3 — left */}
          <CardSlot dc={cardAt(3)} style={{ top: UNIT, left: 0 }} onFlip={onFlip} disabled={disabled} />
          {/* Position 0 — center */}
          <CardSlot dc={cardAt(0)} style={{ top: UNIT, left: UNIT }} onFlip={onFlip} disabled={disabled} />
          {/* Position 1 — cross (rotated 90°) */}
          <CardSlot dc={cardAt(1)} style={{ top: UNIT + (CARD.height - CARD.width) / 2, left: UNIT + (CARD.width - CARD.height) / 2 }} rotate onFlip={onFlip} disabled={disabled} />
          {/* Position 5 — right */}
          <CardSlot dc={cardAt(5)} style={{ top: UNIT, left: UNIT * 2 }} onFlip={onFlip} disabled={disabled} />
          {/* Position 2 — bottom */}
          <CardSlot dc={cardAt(2)} style={{ top: UNIT * 2, left: UNIT }} onFlip={onFlip} disabled={disabled} />
        </View>

        {/* ── Right staff ── */}
        <View style={[styles.staffCluster, { width: staffW, height: staffH }]}>
          {[9, 8, 7, 6].map((idx, row) => (
            <CardSlot key={idx} dc={cardAt(idx)} style={{ top: UNIT * row, left: 0 }} onFlip={onFlip} disabled={disabled} />
          ))}
        </View>
      </View>

      {/* Position labels row */}
      <View style={styles.labelsRow}>
        {drawnCards.map((dc) => (
          <View key={dc.positionIndex} style={styles.labelChip}>
            <Text style={styles.labelIdx}>{dc.positionIndex + 1}</Text>
            <Text style={styles.labelName}>{dc.positionNameZh}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function CardSlot({
  dc, style, rotate, onFlip, disabled,
}: {
  dc: DrawnCard;
  style: object;
  rotate?: boolean;
  onFlip: (idx: number) => void;
  disabled?: boolean;
}) {
  return (
    <View style={[StyleSheet.absoluteFillObject as object, style, rotate && styles.rotated]}>
      <TarotCard drawnCard={dc} size="small" onFlip={onFlip} disabled={disabled} />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { alignItems: 'center', paddingBottom: 16 },
  layout: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  crossCluster: { position: 'relative' },
  staffCluster: { position: 'relative' },
  rotated: { transform: [{ rotate: '90deg' }] },
  labelsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 16, justifyContent: 'center' },
  labelChip: { flexDirection: 'row', gap: 4, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  labelIdx: { color: Colors.gold, fontSize: 10, fontWeight: 'bold' },
  labelName: { color: Colors.textSecondary, fontSize: 10 },
});
