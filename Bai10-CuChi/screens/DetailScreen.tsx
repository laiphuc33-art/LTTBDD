import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import RatingChart from '../components/RatingChart';
import { Image, View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CAFES } from '../data/cafes';
import { useBookings } from '../context/BookingsContext';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  // Nhận ID từ màn hình trước và tìm quán tương ứng
  const [imageFailed, setImageFailed] = useState(false);
  const { cafeId } = route.params;
  const cafe = CAFES.find((item) => item.id === cafeId);
  const { likedIds, toggleLike } = useFavorites();

  const { bookings } = useBookings();
  const latest = bookings.find((item) => item.cafe.id === cafeId);

  if (!cafe) {
    return (
      <View style={styles.container}>
        <Text>Không tìm thấy quán cà phê.</Text>
      </View>
    );
  }

  const liked = likedIds.includes(cafe.id);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: space.xl,
        maxWidth: 660,
        width: '100%',
        alignSelf: 'center',
      }}
    >
      <View style={styles.card}>
        <View style={styles.photo}>
          <Ionicons name="cafe-outline" size={58} color={colors.primary} accessibilityLabel="Cà phê" />
          {!imageFailed && (
            <Image
              source={{ uri: 'https://picsum.photos/seed/cafe' + cafe.id + '/800/400' }}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
              accessibilityLabel="Ảnh minh họa"
              onError={() => setImageFailed(true)}
            />
          )}
        </View>
        <Text style={styles.title}>{cafe.name}</Text>
        <Text style={styles.address}>📍 {cafe.address}</Text>
        <Text style={styles.rating}>
          ★ {cafe.rating.toFixed(1)} ({cafe.ratingCounts.reduce((total, count) => total + count, 0)} đánh
          giá)
        </Text>
        <Text style={styles.price}>Mức giá: {cafe.price}</Text>
        <View style={styles.divider} />
        <Text style={styles.heading}>Giới thiệu</Text>
        <Text style={styles.desc}>{cafe.desc}</Text>
        <Text style={styles.heading}>Tiện ích</Text>
        <View style={styles.tags}>
          {cafe.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
        <RatingChart counts={cafe.ratingCounts} />
        {latest && (
          <Text style={styles.address} accessibilityLiveRegion="polite">
            Đã lưu lịch gần nhất ·{' '}
            {new Date(latest.when).toLocaleString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit',
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })}{' '}
            · {latest.guests} người
          </Text>
        )}
        <Pressable
          style={styles.button}
          accessibilityRole="button"
          onPress={() => navigation.navigate('Booking', { cafeId })}
        >
          <Text style={styles.buttonText}>Đặt bàn</Text>
        </Pressable>
        <Pressable
          onPress={() => toggleLike(cafe.id)}
          style={[
            styles.button,
            { marginTop: 10, backgroundColor: colors.bg },
            liked && { backgroundColor: colors.heart },
          ]}
          accessibilityRole="button"
          accessibilityState={{ selected: liked }}
        >
          <View style={styles.heartRow}>
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              color={liked ? colors.white : colors.text}
              size={21}
            />
            <Text style={[styles.buttonText, !liked && { color: colors.text }]}>
              {liked ? 'Bỏ yêu thích' : 'Thêm yêu thích'}
            </Text>
          </View>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: space.lg },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: space.xl,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  photo: {
    width: '100%',
    aspectRatio: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  heartRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text, textAlign: 'center', marginTop: 16 },
  address: { color: colors.muted, textAlign: 'center', marginTop: 8 },
  rating: { color: colors.rating, textAlign: 'center', marginTop: 8, fontWeight: '600' },
  price: { color: colors.text, textAlign: 'center', marginTop: 8 },
  divider: { height: 1, backgroundColor: colors.bg, marginVertical: 20 },
  heading: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 10 },
  desc: { color: colors.muted, lineHeight: 23, marginBottom: 20 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    backgroundColor: colors.bg,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tagText: { color: colors.text },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: radius.md,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: { color: colors.white, fontWeight: '600', fontSize: 16 },
});
