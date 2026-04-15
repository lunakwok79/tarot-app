import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MagicParticles } from '../../src/components/ui/MagicParticles';
import { DailyOracleCard } from '../../src/components/ui/DailyOracleCard';
import { spreadConfigs } from '../../src/data/spreadConfigs';
import { Colors, GoldShadow } from '../../src/constants/theme';
import { SpreadType } from '../../src/types/tarot';
import { useSettingsStore } from '../../src/stores/settingsStore';

const spreadOrder: SpreadType[] = ['single', 'three', 'celtic', 'yesno'];

const spreadEmojis: Record<SpreadType, string> = {
  single: '✦',
  three: '⟁',
  celtic: '✙',
  yesno: '◉',
};

const spreadGradients: Record<SpreadType, [string, string]> = {
  single: ['#1C0F3F', '#2D1B69'],
  three: ['#1A2040', '#1E3A5F'],
  celtic: ['#1C1205', '#3B2800'],
  yesno: ['#1A0A2E', '#3B0764'],
};

export default function HomeScreen() {
  const router = useRouter();
  const showDailyOracle = useSettingsStore((s) => s.showDailyOracle);

  const handleSpread = (type: SpreadType) => {
    router.push(`/spread/${type}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <MagicParticles />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>神秘塔羅</Text>
          <Text style={styles.subtitle}>✦ 星辰指引 · 靈魂對話 ✦</Text>
        </View>

        {/* Daily oracle */}
        {showDailyOracle && (
          <View style={styles.section}>
            <DailyOracleCard />
          </View>
        )}

        {/* Spread selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>選擇牌陣</Text>
          <View style={styles.grid}>
            {spreadOrder.map((type) => {
              const config = spreadConfigs[type];
              return (
                <TouchableOpacity
                  key={type}
                  onPress={() => handleSpread(type)}
                  activeOpacity={0.8}
                  style={styles.cardWrapper}
                >
                  <LinearGradient
                    colors={spreadGradients[type]}
                    style={[styles.spreadCard, GoldShadow]}
                  >
                    <Text style={styles.spreadIcon}>{spreadEmojis[type]}</Text>
                    <Text style={styles.spreadName}>{config.labelZh}</Text>
                    <Text style={styles.spreadDesc}>{config.descriptionZh}</Text>
                    <View style={styles.cardCountBadge}>
                      <Text style={styles.cardCountText}>{config.cardCount} 張牌</Text>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>占卜是指南針，命運由你書寫 ✦</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgDeep },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  header: { alignItems: 'center', paddingVertical: 32 },
  title: { fontSize: 32, fontWeight: 'bold', color: Colors.gold, letterSpacing: 3 },
  subtitle: { color: Colors.textMuted, fontSize: 13, marginTop: 6, letterSpacing: 1 },
  section: { marginBottom: 28 },
  sectionTitle: {
    color: Colors.textSecondary, fontSize: 12, letterSpacing: 2,
    marginBottom: 14, textAlign: 'center',
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  cardWrapper: { width: '47%' },
  spreadCard: {
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.positionBorder,
    minHeight: 140,
    justifyContent: 'center',
  },
  spreadIcon: { fontSize: 28 },
  spreadName: { color: Colors.gold, fontSize: 15, fontWeight: 'bold', textAlign: 'center' },
  spreadDesc: { color: Colors.textMuted, fontSize: 10, textAlign: 'center', lineHeight: 14 },
  cardCountBadge: {
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 2,
    backgroundColor: 'rgba(212,175,55,0.15)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.goldDim,
  },
  cardCountText: { color: Colors.goldDim, fontSize: 10 },
  footer: { color: Colors.textMuted, fontSize: 11, textAlign: 'center', marginTop: 8 },
});
