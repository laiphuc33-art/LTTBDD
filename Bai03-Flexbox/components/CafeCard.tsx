import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { Cafe } from '../types';
import { colors, radius, space } from '../theme';

type Props = {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
};

export default function CafeCard({
  cafe,
  liked,
  onToggleLike,
}: Props) {
  return (
    <View style={styles.card}>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {cafe.name.charAt(0)}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{cafe.name}</Text>

        <Text style={styles.address}>{cafe.address}</Text>

        <View style={styles.ratingBadge}>
          <Text style={styles.rating}>★ {cafe.rating}</Text>
        </View>
      </View>

      <Pressable onPress={onToggleLike}>
        <Text style={[
          styles.heart,
          { color: liked ? colors.heart : colors.muted }
        ]}>
          {liked ? '♥' : '♡'}
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: space.lg,
    borderRadius: radius.lg,
    gap: space.lg,

    // Hieu ung do bong
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.white,
  },

  info: {
    flex: 1,
    gap: 4,
  },

  name: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },

  address: {
    fontSize: 14,
    color: colors.muted,
  },

  ratingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.ratingBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },

  rating: {
    fontSize: 13,
    color: colors.rating,
    fontWeight: '600',
  },

  heart: {
    fontSize: 26,
    padding: 4,
  },
});