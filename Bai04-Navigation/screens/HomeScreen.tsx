import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import CafeCard from '../components/CafeCard';
import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import { colors, space } from '../theme';
import type { Cafe, TabScreenProps } from '../types';

export function CafeList({
  cafes,
  onOpen,
}: {
  cafes: Cafe[];
  onOpen: (id: string) => void;
}) {
  const { likedIds, toggleLike } = useFavorites();
  const { width } = useWindowDimensions();

  const wide = width >= 600;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <View style={styles.list}>
        {cafes.map((cafe) => (
          <CafeCard
            key={cafe.id}
            cafe={cafe}
            liked={likedIds.includes(cafe.id)}
            onToggleLike={() => toggleLike(cafe.id)}
            onPress={() => onOpen(cafe.id)}
            style={{ width: wide ? '48%' : '100%' }}
          />
        ))}
      </View>

      {cafes.length === 0 && (
        <Text style={styles.empty}>
          Chưa có quán cà phê yêu thích.
        </Text>
      )}
    </ScrollView>
  );
}

export default function HomeScreen({
  navigation,
}: TabScreenProps<'Home'>) {
  return (
    <CafeList
      cafes={CAFES}
      onOpen={(id) =>
        navigation.navigate('Detail', { cafeId: id })
      }
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  container: {
    padding: space.lg,
  },

  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: space.lg,
  },

  empty: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: colors.muted,
  },
});