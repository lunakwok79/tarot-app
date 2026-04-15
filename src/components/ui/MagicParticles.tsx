import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  withSequence,
  Easing,
} from 'react-native-reanimated';

const { width: W, height: H } = Dimensions.get('window');

const SYMBOLS = ['✦', '★', '✧', '◈', '·', '⁺', '✦', '✧'];

interface Particle {
  id: number;
  x: number;
  y: number;
  symbol: string;
  size: number;
  delay: number;
  duration: number;
}

const particles: Particle[] = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: Math.random() * W,
  y: Math.random() * H,
  symbol: SYMBOLS[i % SYMBOLS.length],
  size: Math.random() * 8 + 6,
  delay: Math.random() * 4000,
  duration: Math.random() * 3000 + 3000,
}));

function Star({ p }: { p: Particle }) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withDelay(
      p.delay,
      withRepeat(
        withSequence(
          withTiming(0.7, { duration: p.duration / 2, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: p.duration / 2, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      )
    );
    scale.value = withDelay(
      p.delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: p.duration / 2 }),
          withTiming(0.5, { duration: p.duration / 2 })
        ),
        -1,
        false
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.Text
      style={[style, { position: 'absolute', left: p.x, top: p.y, fontSize: p.size, color: '#D4AF37' }]}
    >
      {p.symbol}
    </Animated.Text>
  );
}

export function MagicParticles() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {particles.map((p) => (
        <Star key={p.id} p={p} />
      ))}
    </View>
  );
}
