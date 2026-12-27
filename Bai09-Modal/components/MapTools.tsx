import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocation } from '../context/LocationContext';
import { colors, radius, space } from '../theme';
import { FALLBACK, type Coords } from '../utils/distance';

type Props = { moveTo: (point: Coords) => void };

export default function MapTools({ moveTo }: Props) {
  const { coords, status, retry } = useLocation();
  const messages = {
    loading: 'Đang xác định vị trí…',
    denied: 'Chưa có quyền vị trí. Bản đồ đang hiển thị khu vực mặc định.',
    error: 'Chưa lấy được vị trí. Bản đồ đang hiển thị khu vực mặc định.',
    granted: 'Chọn ghim rồi nhấn vào tên quán để xem chi tiết.',
  };

  return (
    <View style={styles.bar}>
      <Text style={styles.message}>{messages[status]}</Text>
      <View style={styles.row}>
        <Pressable style={styles.button} onPress={() => moveTo(FALLBACK)} accessibilityRole="button">
          <Text style={styles.label}>Khu vực quán</Text>
        </Pressable>
        {status !== 'loading' && (
          <Pressable style={styles.button} onPress={() => coords ? moveTo(coords) : retry()} accessibilityRole="button">
            <Text style={styles.label}>{coords ? 'Vị trí của tôi' : 'Thử lại định vị'}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { padding: space.md, backgroundColor: colors.bg, gap: space.sm },
  message: { color: colors.text, textAlign: 'center', lineHeight: 20 },
  row: { flexDirection: 'row', gap: space.sm, justifyContent: 'center', flexWrap: 'wrap' },
  button: { backgroundColor: colors.primary, paddingHorizontal: 15, paddingVertical: 10, borderRadius: radius.lg },
  label: { color: colors.white, fontWeight: '600' },
});
