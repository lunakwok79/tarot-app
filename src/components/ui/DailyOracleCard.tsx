import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { getTodaysOracle, getMoonPhase } from '../../data/dailyOracle';
import { Colors, GoldShadow } from '../../constants/theme';

export function DailyOracleCard() {
  const oracle = getTodaysOracle();
  const moon = getMoonPhase();
  const [expanded, setExpanded] = useState(false);

  const elementColors: Record<string, [string, string]> = {
    '火': ['#7C2D12', '#F97316'],
    '水': ['#1E3A5F', '#38BDF8'],
    '風': ['#1E293B', '#A5B4FC'],
    '土': ['#14532D', '#86EFAC'],
    '以太': ['#2D1B69', '#A78BFA'],
  };
  const [c1, c2] = elementColors[oracle.element];

  return (
    <TouchableOpacity onPress={() => setExpanded(!expanded)} activeOpacity={0.9}>
      <LinearGradient colors={[c1, c2 + '88', c1]} style={[styles.card, GoldShadow]}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.moonRow}>
            <Text style={styles.moonEmoji}>{moon.emoji}</Text>
            <Text style={styles.moonText}>{moon.phase} · {moon.description}</Text>
          </View>
          <Text style={styles.title}>今日靈性指引</Text>
          <View style={styles.divider} />
        </View>

        {/* Message */}
        <Text style={styles.message}>「{oracle.message}」</Text>

        {/* Affirmation — shown when expanded */}
        {expanded && (
          <View style={styles.affirmationBox}>
            <Text style={styles.affirmationLabel}>✦ 今日肯定句</Text>
            <Text style={styles.affirmation}>{oracle.affirmation}</Text>
          </View>
        )}

        <Text style={styles.expandHint}>{expanded ? '收起 ▲' : '點擊查看肯定句 ▼'}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.goldDim,
  },
  header: { alignItems: 'center', gap: 6, marginBottom: 12 },
  moonRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  moonEmoji: { fontSize: 18 },
  moonText: { color: Colors.textSecondary, fontSize: 12 },
  title: { color: Colors.gold, fontSize: 16, fontWeight: 'bold', letterSpacing: 2 },
  divider: { height: 1, width: 60, backgroundColor: Colors.goldDim, marginTop: 4 },
  message: {
    color: Colors.textPrimary,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  affirmationBox: {
    marginTop: 16,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 10,
    borderLeftWidth: 2,
    borderLeftColor: Colors.gold,
    gap: 6,
  },
  affirmationLabel: { color: Colors.goldDim, fontSize: 11, letterSpacing: 1 },
  affirmation: { color: Colors.crystalLight, fontSize: 14, fontStyle: 'italic', textAlign: 'center' },
  expandHint: { color: Colors.textMuted, fontSize: 10, textAlign: 'center', marginTop: 12 },
});
