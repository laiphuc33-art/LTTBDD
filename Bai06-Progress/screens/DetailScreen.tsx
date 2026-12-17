import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  const { cafeId } = route.params;

  const cafe = CAFES.find((item) => item.id === cafeId);

  const { likedIds, toggleLike } = useFavorites();

  if (!cafe) {
    return (
      <View style={styles.container}>
        <Text>Không tìm thấy quán cà phê.</Text>
      </View>
    );
  }

  const liked = likedIds.includes(cafe.id);

  return (
    <ScrollView style={styles.container}>

      <View style={styles.card}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {cafe.name[0]}
          </Text>
        </View>

        <Text style={styles.title}>{cafe.name}</Text>

        <Text style={styles.address}>
          📍 {cafe.address}
        </Text>

        <Text style={styles.rating}>
          ★ {cafe.rating} ({cafe.ratingCounts} đánh giá)
        </Text>

        <Text style={styles.price}>
          Mức giá: {cafe.price}
        </Text>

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

        <Pressable
          onPress={() => toggleLike(cafe.id)}
          style={[
            styles.button,
            liked && { backgroundColor: colors.heart },
          ]}
        >
          <Text style={styles.buttonText}>
            {liked ? '♥ Bỏ yêu thích' : '♡ Thêm yêu thích'}
          </Text>
        </Pressable>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: space.lg,
  },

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

  avatar: {
    width: 90,
    height: 90,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },

  avatarText: {
    fontSize: 40,
    fontWeight: '700',
    color: colors.white,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginTop: 16,
  },

  address: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 8,
  },

  rating: {
    color: colors.rating,
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '600',
  },

  price: {
    color: colors.text,
    textAlign: 'center',
    marginTop: 8,
  },

  divider: {
    height: 1,
    backgroundColor: colors.bg,
    marginVertical: 20,
  },

  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 10,
  },

  desc: {
    color: colors.muted,
    lineHeight: 23,
    marginBottom: 20,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  tag: {
    backgroundColor: colors.bg,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  tagText: {
    color: colors.text,
  },

  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: radius.md,
    alignItems: 'center',
    marginTop: 24,
  },

  buttonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
});