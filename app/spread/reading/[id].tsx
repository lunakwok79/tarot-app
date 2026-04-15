import React, { useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useReadingStore } from '../../../src/stores/readingStore';
import { useClaudeReading } from '../../../src/hooks/useClaudeReading';
import { SingleSpread } from '../../../src/components/spreads/SingleSpread';
import { ThreeCardSpread } from '../../../src/components/spreads/ThreeCardSpread';
import { CelticCrossSpread } from '../../../src/components/spreads/CelticCrossSpread';
import { YesNoSpread } from '../../../src/components/spreads/YesNoSpread';
import { LoadingOracle } from '../../../src/components/ui/LoadingOracle';
import { MysticButton } from '../../../src/components/ui/MysticButton';
import { StreamingText } from '../../../src/components/reading/StreamingText';
import { MagicParticles } from '../../../src/components/ui/MagicParticles';
import { Colors } from '../../../src/constants/theme';
import { spreadConfigs } from '../../../src/data/spreadConfigs';

export default function ReadingScreen() {
  useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const reading = useReadingStore((s) => s.currentReading);
  const flipCard = useReadingStore((s) => s.flipCard);
  const streamedText = useReadingStore((s) => s.streamedText);
  const resetReading = useReadingStore((s) => s.resetReading);
  const { startReading, isStreaming, error, clearError } = useClaudeReading();
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (!reading) {
      router.replace('/');
    }
  }, []);

  useEffect(() => {
    if (error) {
      Alert.alert('占卜連結中斷', error, [
        { text: '重試', onPress: () => { clearError(); startReading(); } },
        { text: '返回', style: 'cancel', onPress: () => router.back() },
      ]);
    }
  }, [error]);

  useEffect(() => {
    if (reading?.status === 'complete') {
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 300);
    }
  }, [reading?.status]);

  if (!reading) return null;

  const config = spreadConfigs[reading.spreadType];
  const allFlipped = reading.drawnCards.every((dc) => dc.flipped);
  const isInterpreting = reading.status === 'interpreting' || isStreaming;
  const isComplete = reading.status === 'complete';

  const handleFlip = (positionIndex: number) => {
    flipCard(positionIndex);
  };

  const handleFlipAll = () => {
    reading.drawnCards.forEach((dc) => {
      if (!dc.flipped) flipCard(dc.positionIndex);
    });
  };

  const handleSeekReading = () => {
    startReading();
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 500);
  };

  const handleNewReading = () => {
    resetReading();
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <MagicParticles />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => { resetReading(); router.back(); }} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{config.labelZh}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView ref={scrollRef} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Question display */}
        {reading.question ? (
          <View style={styles.questionBox}>
            <Text style={styles.questionLabel}>你的問題</Text>
            <Text style={styles.questionText}>「{reading.question}」</Text>
          </View>
        ) : null}

        {/* Cards area */}
        <View style={styles.cardsSection}>
          {reading.spreadType === 'single' && (
            <SingleSpread drawnCards={reading.drawnCards} onFlip={handleFlip} disabled={isInterpreting} />
          )}
          {reading.spreadType === 'three' && (
            <ThreeCardSpread drawnCards={reading.drawnCards} onFlip={handleFlip} disabled={isInterpreting} />
          )}
          {reading.spreadType === 'celtic' && (
            <CelticCrossSpread drawnCards={reading.drawnCards} onFlip={handleFlip} disabled={isInterpreting} />
          )}
          {reading.spreadType === 'yesno' && (
            <YesNoSpread
              drawnCards={reading.drawnCards}
              yesNoAnswer={reading.yesNoAnswer}
              onFlip={handleFlip}
              disabled={isInterpreting}
            />
          )}
        </View>

        {/* Flip instruction / flip all button */}
        {!allFlipped && !isInterpreting && (
          <View style={styles.flipHintRow}>
            <Text style={styles.flipHint}>點擊牌面翻牌，揭示命運</Text>
            {reading.spreadType === 'celtic' && (
              <TouchableOpacity onPress={handleFlipAll} style={styles.flipAllBtn}>
                <Text style={styles.flipAllText}>全部翻開</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Divider */}
        <View style={styles.divider} />

        {/* Reading section */}
        {!isInterpreting && !isComplete && allFlipped && (
          <View style={styles.seekSection}>
            <Text style={styles.seekPrompt}>牌面已揭曉，神諭等待聆聽你的問詢</Text>
            <MysticButton label="✦ 請求神諭解讀" onPress={handleSeekReading} />
          </View>
        )}

        {isInterpreting && (
          <View style={styles.loadingSection}>
            <LoadingOracle />
            {streamedText.length > 0 && (
              <View style={styles.interpretationBox}>
                <StreamingText text={streamedText} isStreaming={isStreaming} />
              </View>
            )}
          </View>
        )}

        {isComplete && (
          <View style={styles.completeSection}>
            <View style={styles.interpretationHeader}>
              <Text style={styles.interpretationTitle}>✦ 神諭解讀</Text>
            </View>
            <View style={styles.interpretationBox}>
              <StreamingText text={reading.interpretation} isStreaming={false} />
            </View>
            <View style={styles.completeActions}>
              <MysticButton label="再次占卜" onPress={handleNewReading} variant="ghost" />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgDeep },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 12,
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  backText: { color: Colors.textSecondary, fontSize: 22 },
  headerTitle: { color: Colors.gold, fontSize: 16, fontWeight: 'bold', letterSpacing: 2 },
  scroll: { paddingHorizontal: 20, paddingBottom: 60 },
  questionBox: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
    borderLeftWidth: 2,
    borderLeftColor: Colors.gold,
    gap: 4,
  },
  questionLabel: { color: Colors.goldDim, fontSize: 11, letterSpacing: 1 },
  questionText: { color: Colors.textPrimary, fontSize: 14, fontStyle: 'italic' },
  cardsSection: { alignItems: 'center', marginBottom: 24 },
  flipHintRow: { alignItems: 'center', gap: 8, marginBottom: 12 },
  flipHint: { color: Colors.textMuted, fontSize: 12 },
  flipAllBtn: {
    paddingHorizontal: 16, paddingVertical: 6,
    borderRadius: 16, borderWidth: 1, borderColor: Colors.goldDim,
  },
  flipAllText: { color: Colors.goldDim, fontSize: 12 },
  divider: { height: 1, backgroundColor: Colors.positionBorder, marginVertical: 24 },
  seekSection: { alignItems: 'center', gap: 20 },
  seekPrompt: {
    color: Colors.textSecondary, fontSize: 14,
    textAlign: 'center', fontStyle: 'italic',
  },
  loadingSection: { alignItems: 'center', gap: 24 },
  interpretationBox: {
    backgroundColor: Colors.bgCard,
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.positionBorder,
    width: '100%',
    minHeight: 100,
  },
  completeSection: { gap: 16 },
  interpretationHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  interpretationTitle: { color: Colors.gold, fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  completeActions: { alignItems: 'center', marginTop: 12 },
});
