import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useBookings } from '../context/BookingsContext';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';

export default function ProfileScreen() {
  const { bookings } = useBookings();
  const { likedIds } = useFavorites();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={[styles.card, styles.intro]}>
        <View style={styles.avatar}><Text style={styles.letter}>P</Text></View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={styles.name}>Lại Hữu Phúc</Text>
          <Text style={styles.sub}>IN4203 · Lập trình thiết bị di động</Text>
          <Text style={styles.sub}>{likedIds.length} quán yêu thích</Text>
        </View>
      </View>

      <Text style={styles.heading}>Lịch đặt bàn ({bookings.length})</Text>
      {!bookings.length && <Text style={styles.sub}>Chưa có lịch đặt nào.</Text>}
      {bookings.map(item => {
        const when = new Date(item.when);
        return (
          <View key={item.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.cafe}>{item.cafe.name}</Text>
              <Text style={styles.badge}>{item.guests} người</Text>
            </View>
            <Text style={styles.time}>
              {when.toLocaleDateString('vi-VN')} · {when.toLocaleTimeString('vi-VN', {
                hour: '2-digit', minute: '2-digit', hour12: false,
              })}
            </Text>
            <Text style={styles.sub}>{item.name} · {item.phone}</Text>
            {!!item.note && <Text style={styles.sub}>Ghi chú: {item.note}</Text>}
            <Text style={styles.sub}>{item.remind ? 'Đã chọn nhắc trước 30 phút' : 'Không nhắc lịch'}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  container: { padding: space.lg, gap: space.md, width: '100%', maxWidth: 660, alignSelf: 'center' },
  card: { backgroundColor: colors.card, padding: space.lg, borderRadius: radius.lg, gap: 7,
    shadowColor: colors.shadow, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  intro: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  avatar: { width: 60, height: 60, backgroundColor: colors.primary, borderRadius: 30,
    alignItems: 'center', justifyContent: 'center' },
  letter: { fontSize: 26, fontWeight: '700', color: colors.white },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  heading: { marginTop: space.sm, fontSize: 22, fontWeight: '700', color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  cafe: { flex: 1, fontSize: 18, fontWeight: '700', color: colors.text },
  badge: { backgroundColor: colors.ratingBg, color: colors.text, borderRadius: radius.sm,
    paddingHorizontal: 10, paddingVertical: 5, fontWeight: '600' },
  time: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  sub: { fontSize: 14, color: colors.muted, lineHeight: 21 },
});
