import React, { useCallback } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { CardBack } from './CardBack';
import { CardFront } from './CardFront';
import { DrawnCard } from '../../types/tarot';
import { CardSizes, GoldShadow } from '../../constants/theme';
import { useSettingsStore } from '../../stores/settingsStore';

type Size = 'small' | 'medium' | 'large';

interface Props {
  drawnCard: DrawnCard;
  size?: Size;
  onFlip?: (positionIndex: number) => void;
  disabled?: boolean;
}

export function TarotCard({ drawnCard, size = 'medium', onFlip, disabled }: Props) {
  const hapticEnabled = useSettingsStore((s) => s.hapticFeedbackEnabled);
  const flipProgress = useSharedValue(drawnCard.flipped ? 1 : 0);
  const dims = CardSizes[size];

  const handlePress = useCallback(() => {
    if (disabled || drawnCard.flipped) return;
    if (hapticEnabled) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    flipProgress.value = withTiming(1, {
      duration: 700,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    onFlip?.(drawnCard.positionIndex);
  }, [disabled, drawnCard.flipped, drawnCard.positionIndex]);

  const backStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(flipProgress.value, [0, 0.5, 1], [0, -90, -180])}deg` },
    ],
    opacity: flipProgress.value < 0.5 ? 1 : 0,
    position: 'absolute',
    backfaceVisibility: 'hidden',
  }));

  const frontStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(flipProgress.value, [0, 0.5, 1], [180, 90, 0])}deg` },
    ],
    opacity: flipProgress.value >= 0.5 ? 1 : 0,
    backfaceVisibility: 'hidden',
  }));

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || drawnCard.flipped}
      activeOpacity={0.85}
      style={[styles.container, dims, drawnCard.flipped && GoldShadow]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, backStyle]}>
        <CardBack size={size} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, frontStyle]}>
        <CardFront card={drawnCard.card} isReversed={drawnCard.isReversed} size={size} />
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    overflow: 'visible',
  },
});
