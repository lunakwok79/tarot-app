import React, { useEffect, useRef } from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Colors } from '../../constants/theme';

interface Props {
  text: string;
  isStreaming: boolean;
}

export function StreamingText({ text, isStreaming }: Props) {
  const scrollRef = useRef<ScrollView>(null);
  const cursorOpacity = useSharedValue(1);

  useEffect(() => {
    if (isStreaming) {
      cursorOpacity.value = withRepeat(
        withSequence(withTiming(0, { duration: 500 }), withTiming(1, { duration: 500 })),
        -1,
        false
      );
    } else {
      cursorOpacity.value = 0;
    }
  }, [isStreaming]);

  useEffect(() => {
    if (text) {
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
    }
  }, [text]);

  const cursorStyle = useAnimatedStyle(() => ({ opacity: cursorOpacity.value }));

  return (
    <ScrollView ref={scrollRef} style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.textRow}>
        <Text style={styles.text}>{text}</Text>
        {isStreaming && (
          <Animated.Text style={[styles.cursor, cursorStyle]}>｜</Animated.Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  textRow: { flexDirection: 'row', flexWrap: 'wrap' },
  text: {
    color: Colors.textPrimary,
    fontSize: 15,
    lineHeight: 26,
    letterSpacing: 0.3,
  },
  cursor: {
    color: Colors.gold,
    fontSize: 16,
  },
});
