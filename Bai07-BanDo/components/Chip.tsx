import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

type Props = { label: string; active: boolean; onPress: () => void };

export default function Chip({ label, active, onPress }: Props) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: active }}
      style={[styles.chip, active && { backgroundColor: colors.primary }]}>
      <Text style={{ fontWeight: '600', color: active ? colors.white : colors.text }}>{label}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  chip: { backgroundColor: colors.card, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 22 },
});
