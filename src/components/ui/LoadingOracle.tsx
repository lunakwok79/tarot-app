import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { getLoadingQuotes, SpiritualQuote } from '../../data/spiritualQuotes';
import { Colors } from '../../constants/theme';

export function LoadingOracle() {
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);
  const [quotes] = useState<SpiritualQuote[]>(() => getLoadingQuotes());
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );
    scale.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 1200 }),
        withTiming(1, { duration: 1200 })
      ),
      -1,
      false
    );

    // Cycle through spiritual quotes
    const interval = setInterval(() => {
      setQuoteIdx((i) => (i + 1) % quotes.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.orb, orbStyle]}>🔮</Animated.Text>
      <Text style={styles.status}>神諭正在降臨...</Text>
      <Text style={styles.quote}>「{quotes[quoteIdx]?.text}」</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 20, paddingHorizontal: 24 },
  orb: { fontSize: 64 },
  status: { color: Colors.gold, fontSize: 14, letterSpacing: 2 },
  quote: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 20,
  },
});
