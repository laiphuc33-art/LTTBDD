import { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { colors } from '../theme';

export default function ProgressBar({ value }: { value: number }) {
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: value, duration: 300, useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [progress, value]);

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  return (
    <View style={{ backgroundColor: colors.card, borderRadius: 5, marginVertical: 10 }}>
      <Animated.View style={{ width, height: 6, backgroundColor: colors.primary, borderRadius: 5 }} />
    </View>
  );
}
