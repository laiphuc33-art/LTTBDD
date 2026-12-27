import { useEffect, useRef } from 'react';
import { Animated, Platform, View } from 'react-native';
import { colors, radius, space } from '../theme';

export default function SkeletonCard() {
  const opacity = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    const fade = (toValue: number) => Animated.timing(opacity, {
      toValue, duration: 700, useNativeDriver: Platform.OS !== 'web',
    });
    const animation = Animated.loop(Animated.sequence([fade(1), fade(0.4)]));
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View style={{ opacity, backgroundColor: colors.card, borderRadius: radius.lg,
      padding: space.lg, flexDirection: 'row', gap: space.md, marginBottom: space.lg }}>
      <View style={{ width: 56, height: 56, borderRadius: radius.md, backgroundColor: colors.bg }} />
      <View style={{ flex: 1, justifyContent: 'space-evenly' }}>
        <View style={{ width: '55%', height: 15, backgroundColor: colors.bg, borderRadius: 7 }} />
        <View style={{ width: '80%', height: 12, backgroundColor: colors.bg, borderRadius: 6 }} />
      </View>
    </Animated.View>
  );
}
