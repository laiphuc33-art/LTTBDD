import { Pressable, View } from 'react-native';
import { colors } from '../theme';

type Props = { count: number; active: number; onSelect: (index: number) => void };

export default function PaginationDots({ count, active, onSelect }: Props) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
      {Array.from({ length: count }, (_, index) => (
        <Pressable key={index} style={{ paddingVertical: 12, paddingHorizontal: 7 }}
          accessibilityRole="button" accessibilityLabel={'Quán nổi bật ' + (index + 1)}
          accessibilityState={{ selected: index === active }} onPress={() => onSelect(index)}>
          <View style={{ height: 8, width: active === index ? 22 : 8, borderRadius: 4,
            backgroundColor: active === index ? colors.primary : '#C7A88B' }} />
        </Pressable>
      ))}
    </View>
  );
}
