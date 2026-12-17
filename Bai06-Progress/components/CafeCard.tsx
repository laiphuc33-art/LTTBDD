import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { colors, radius, space } from '../theme';
import type { Cafe } from '../types';

type Props = {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function CafeCard({
  cafe,
  liked,
  onToggleLike,
  onPress,
  style,
}: Props) {
  return (
    <View style={[styles.card, style]}>
      <Pressable style={styles.main} onPress={onPress}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {cafe.name[0]}
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {cafe.name}
          </Text>

          <Text style={styles.address} numberOfLines={1}>
            {cafe.address}
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              ★ {cafe.rating}
            </Text>
          </View>
        </View>

      </Pressable>

      <Pressable onPress={onToggleLike} hitSlop={12}>
        <Text style={[
          styles.heart,
          { color: liked ? colors.heart : colors.muted },
        ]}>
          {liked ? '♥' : '♡'}
        </Text>
      </Pressable>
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

  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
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
    color: colors.white,
    fontSize: 24,
    fontWeight: '700',
  },

  info: {
    flex: 1,
    minWidth: 0,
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

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.ratingBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },

  badgeText: {
    color: colors.rating,
    fontWeight: '600',
  },

  heart: {
    fontSize: 26,
  },
});