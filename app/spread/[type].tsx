import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MagicParticles } from '../../src/components/ui/MagicParticles';
import { MysticButton } from '../../src/components/ui/MysticButton';
import { useCardDraw } from '../../src/hooks/useCardDraw';
import { spreadConfigs } from '../../src/data/spreadConfigs';
import { getRandomQuote } from '../../src/data/spiritualQuotes';
import { Colors } from '../../src/constants/theme';
import { SpreadType } from '../../src/types/tarot';
import { useSettingsStore } from '../../src/stores/settingsStore';

export default function SpreadSetupScreen() {
  const { type } = useLocalSearchParams<{ type: SpreadType }>();
  const router = useRouter();
  const { startDraw } = useCardDraw();
  const hasApiKey = useSettingsStore((s) => s.hasApiKey);
  const [question, setQuestion] = useState('');
  const [quote] = useState(() => getRandomQuote());

  const config = spreadConfigs[type as SpreadType];

  if (!config) return null;

  const handleStart = () => {
    const id = startDraw(type as SpreadType, question.trim());
    router.push(`/spread/reading/${id}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <MagicParticles />

      {/* Back button */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← 返回</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.spreadIcon}>{config.icon}</Text>
          <Text style={styles.spreadName}>{config.labelZh}</Text>
          <Text style={styles.spreadDesc}>{config.descriptionZh}</Text>
          <View style={styles.cardCountRow}>
            {Array.from({ length: config.cardCount }).map((_, i) => (
              <Text key={i} style={styles.miniCard}>⬛</Text>
            ))}
          </View>
        </View>

        {/* Spiritual quote */}
        <LinearGradient
          colors={['rgba(42,20,90,0.6)', 'rgba(20,10,45,0.6)']}
          style={styles.quoteBox}
        >
          <Text style={styles.quoteText}>「{quote.text}」</Text>
        </LinearGradient>

        {/* Question input */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>✦ 你的問題（選填）</Text>
          <TextInput
            style={styles.input}
            value={question}
            onChangeText={setQuestion}
            placeholder="將你心中的疑惑化為文字..."
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={200}
            numberOfLines={3}
          />
          <Text style={styles.charCount}>{question.length}/200</Text>

          <TouchableOpacity onPress={() => setQuestion('')} style={styles.skipBtn}>
            <Text style={styles.skipText}>✧ 無特定問題，隨緣指引</Text>
          </TouchableOpacity>
        </View>

        {/* Warning if no API key */}
        {!hasApiKey && (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              ⚠ 尚未設定 API 金鑰，AI 解讀功能將無法使用。{'\n'}
              請前往「設定」頁輸入 Claude API Key。
            </Text>
          </View>
        )}

        {/* CTA */}
        <MysticButton
          label="✦ 開始占卜"
          onPress={handleStart}
          style={styles.cta}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgDeep },
  backBtn: { paddingHorizontal: 20, paddingTop: 12 },
  backText: { color: Colors.textSecondary, fontSize: 14 },
  scroll: { paddingHorizontal: 24, paddingBottom: 40 },
  header: { alignItems: 'center', paddingVertical: 32, gap: 8 },
  spreadIcon: { fontSize: 48 },
  spreadName: { color: Colors.gold, fontSize: 26, fontWeight: 'bold', letterSpacing: 2 },
  spreadDesc: { color: Colors.textSecondary, fontSize: 14, textAlign: 'center' },
  cardCountRow: { flexDirection: 'row', gap: 4, marginTop: 4 },
  miniCard: { fontSize: 10, opacity: 0.4 },
  quoteBox: {
    borderRadius: 14,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.positionBorder,
  },
  quoteText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 22,
  },
  inputSection: { gap: 10, marginBottom: 24 },
  inputLabel: { color: Colors.gold, fontSize: 13, letterSpacing: 1 },
  input: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 14,
    color: Colors.textPrimary,
    fontSize: 14,
    lineHeight: 22,
    minHeight: 90,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: Colors.positionBorder,
  },
  charCount: { color: Colors.textMuted, fontSize: 11, textAlign: 'right' },
  skipBtn: { alignSelf: 'center', paddingVertical: 6 },
  skipText: { color: Colors.textMuted, fontSize: 13 },
  warningBox: {
    backgroundColor: 'rgba(229,115,115,0.1)',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(229,115,115,0.3)',
    marginBottom: 16,
  },
  warningText: { color: Colors.error, fontSize: 13, lineHeight: 20 },
  cta: { marginTop: 8 },
});
