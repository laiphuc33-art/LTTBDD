import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import CafeCard from './components/CafeCard';
import type { Cafe } from './types';
import { colors, radius, space } from './theme';

const CAFES: Cafe[] = [
  { id: '1', name: 'Hoa Sen Coffee', address: '12 Đường Sen', rating: 4.6 },
  { id: '2', name: 'Góc Phố', address: '34 Đường Phố', rating: 4.2 },
  { id: '3', name: 'Mộc Cà Phê', address: '5 Hẻm Mộc', rating: 4.8 },
  { id: '4', name: 'Nắng Sớm', address: '78 Đường Nắng', rating: 4.4 },
];

export default function App() {
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const { width } = useWindowDimensions();
  const wide = width >= 600;

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.container}
    >

      <View style={styles.header}>
        <Text style={styles.title}>Cà phê gần tôi</Text>

        <View style={styles.pill}>
          <Text style={styles.pillText}>
            ♥ {likedIds.length}
          </Text>
        </View>
      </View>

      <View style={styles.list}>
        {CAFES.map((cafe) => (
          <View
            key={cafe.id}
            style={{ width: wide ? '48%' : '100%' }}
          >
            <CafeCard
              cafe={cafe}
              liked={likedIds.includes(cafe.id)}
              onToggleLike={() => toggleLike(cafe.id)}
            />
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: space.xl,
    paddingTop: 64,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },

  pill: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  pillText: {
    color: colors.heart,
    fontWeight: '600',
  },

  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: space.lg,
  },
});