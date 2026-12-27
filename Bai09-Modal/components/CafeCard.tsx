import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { colors, radius, space } from '../theme';
import type { CafeWithDistance } from '../types';

type Props = {
  cafe: CafeWithDistance;
  liked: boolean;
  onToggleLike: () => void;
  onPress: () => void;
  onLongPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function CafeCard({ cafe, liked, onToggleLike, onPress, onLongPress, style }: Props) {
  return (
    <View style={[styles.card, style]}>
      {/* Nhấn vào thông tin để mở chi tiết; nút tim xử lý riêng */}
      <Pressable
        style={styles.main}
        onPress={onPress}
        onLongPress={onLongPress}
        accessibilityRole="button"
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{cafe.name[0]}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {cafe.name}
          </Text>
          <Text style={styles.address} numberOfLines={2}>
            {cafe.address}
            {cafe.km != null && ' · ' + cafe.km.toFixed(2) + ' km'}
          </Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>★ {cafe.rating.toFixed(1)}</Text>
          </View>
        </View>
      </Pressable>
      <View style={styles.controls}>
        {onLongPress && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={'Tùy chọn ' + cafe.name}
            onPress={onLongPress}
            style={styles.control}
          >
            <Text style={styles.more}>•••</Text>
          </Pressable>
        )}
        <Pressable
          onPress={onToggleLike}
          style={styles.control}
          accessibilityRole="button"
          accessibilityLabel={liked ? 'Bỏ yêu thích' : 'Thêm yêu thích'}
          accessibilityState={{ selected: liked }}
        >
          <Text style={[styles.heart, { color: liked ? colors.heart : colors.muted }]}>
            {liked ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: space.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space.md },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: colors.white, fontSize: 24, fontWeight: '700' },
  info: { flex: 1, minWidth: 0, gap: 4 },
  name: { fontSize: 17, fontWeight: '600', color: colors.text },
  address: { fontSize: 14, color: colors.muted },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.ratingBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  badgeText: { color: colors.rating, fontWeight: '600' },
  controls: { alignItems: 'center' },
  control: { minHeight: 38, minWidth: 42, alignItems: 'center', justifyContent: 'center' },
  more: { color: colors.muted, fontWeight: '700', fontSize: 16, letterSpacing: 1 },
  heart: { fontSize: 26 },
});
