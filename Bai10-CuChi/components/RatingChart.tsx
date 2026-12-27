import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors, radius, space } from '../theme';

// counts[0] là số lượt 1 sao, counts[4] là số lượt 5 sao.
export default function RatingChart({ counts }: { counts: number[] }) {
  const [vertical, setVertical] = useState(false);
  const max = Math.max(1, ...counts);

  return (
    <View style={styles.chart}>
      <View style={styles.header}>
        <Text style={styles.title}>Đánh giá</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setVertical(!vertical)}
          style={styles.switch}
          hitSlop={6}
        >
          <Ionicons name={vertical ? 'list' : 'bar-chart'} color={colors.primary} size={17} />
          <Text style={styles.switchText}>{vertical ? 'Thanh ngang' : 'Cột đứng'}</Text>
        </Pressable>
      </View>
      <View style={vertical ? styles.columns : styles.rows}>
        {(vertical ? [1, 2, 3, 4, 5] : [5, 4, 3, 2, 1]).map((star) => {
          const n = counts[star - 1] ?? 0;
          const length = ((100 * n) / max + '%') as `${number}%`;
          return (
            <View
              key={star}
              accessible
              accessibilityLabel={star + ' sao, ' + n + ' lượt'}
              style={vertical ? styles.column : styles.row}
            >
              <Text style={styles.star}>{star} ★</Text>
              <View style={[styles.track, vertical ? styles.upright : styles.horizontal]}>
                <View
                  style={[
                    styles.bar,
                    vertical ? { width: '100%', height: length } : { width: length, height: '100%' },
                  ]}
                />
              </View>
              <Text style={[styles.count, !vertical && styles.right]}>{n}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chart: { marginTop: space.xl, gap: space.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  switch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    padding: 8,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
  },
  switchText: { fontSize: 13, color: colors.text, fontWeight: '600' },
  rows: { gap: 7 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  columns: { flexDirection: 'row', justifyContent: 'space-around' },
  column: { flexDirection: 'column-reverse', alignItems: 'center', gap: 6 },
  track: { backgroundColor: colors.ratingBg, borderRadius: 6, overflow: 'hidden' },
  horizontal: { height: 10, flex: 1 },
  upright: { width: 23, height: 106, justifyContent: 'flex-end' },
  bar: { backgroundColor: '#BE803B', borderRadius: 5 },
  star: { color: colors.rating, fontWeight: '600' },
  count: { color: colors.text, fontVariant: ['tabular-nums'] },
  right: { textAlign: 'right', width: 32 },
});
