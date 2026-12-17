import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import PaginationDots from './PaginationDots';
import { colors } from '../theme';
import type { Cafe } from '../types';

interface FeaturedCarouselProps {
  items: Cafe[];
}

export default function FeaturedCarousel({
  items,
}: FeaturedCarouselProps) {
  const [page, setPage] = useState(0);
  const [itemWidth, setItemWidth] = useState(0);

  if (items.length === 0) return null;

  return (
    <View
      onLayout={(e) =>
        setItemWidth(e.nativeEvent.layout.width)
      }
    >
      {itemWidth > 0 && (
        <FlatList
          data={items}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          onScroll={(e) =>
            setPage(
              Math.round(
                e.nativeEvent.contentOffset.x / itemWidth
              )
            )
          }
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <View style={{ width: itemWidth, padding: 4 }}>
              <View style={styles.slide}>
                <Text style={styles.kicker}>
                  QUÁN NỔI BẬT
                </Text>

                <Text style={styles.name}>
                  {item.name}
                </Text>

                <Text style={styles.meta}>
                  ★ {item.rating} · {item.address}
                </Text>
              </View>
            </View>
          )}
        />
      )}

      <PaginationDots
        count={items.length}
        active={Math.min(page, items.length - 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    backgroundColor: colors.primary,
    borderRadius: 18,
    padding: 22,
    minHeight: 125,
    justifyContent: 'center',

    shadowColor: '#54382A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  kicker: {
    color: '#F3D7B8',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  meta: {
    color: '#F8E9D9',
    fontSize: 14,
    marginTop: 8,
  },
});