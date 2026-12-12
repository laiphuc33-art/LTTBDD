import { View, Text, StyleSheet } from 'react-native';

import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';

export default function ProfileScreen() {
  const { likedIds } = useFavorites();

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>P</Text>
        </View>

        <Text style={styles.name}>Lại Hữu Phúc</Text>

        <Text style={styles.sub}>
          Sinh viên - IN4203
        </Text>

        <Text style={styles.sub}>
          Lập trình thiết bị di động
        </Text>

        <View style={styles.stats}>
          <Text style={styles.number}>
            {likedIds.length}
          </Text>

          <Text style={styles.sub}>
            Quán cà phê đã yêu thích
          </Text>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.xl,
    backgroundColor: colors.bg,
  },

  card: {
    padding: 24,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    alignItems: 'center',

    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: colors.white,
    fontSize: 36,
    fontWeight: '700',
  },

  name: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
  },

  sub: {
    color: colors.muted,
    marginTop: 8,
    textAlign: 'center',
  },

  stats: {
    backgroundColor: colors.bg,
    padding: 20,
    borderRadius: radius.md,
    marginTop: 24,
    alignItems: 'center',
    width: '100%',
  },

  number: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.primary,
  },
});