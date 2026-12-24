import { useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Cafe } from '../types';
import { colors, radius, space } from '../theme';
import PaginationDots from './PaginationDots';

type Props = { items: Cafe[]; onOpen: (id: string) => void };

export default function FeaturedCarousel({ items, onOpen }: Props) {
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(0);
  const list = useRef<FlatList<Cafe>>(null);

  function goTo(index: number) {
    list.current?.scrollToOffset({ offset: index * width, animated: true });
    setActive(index);
  }
  if (!items.length) return null;
  return (
    <View onLayout={event => setWidth(event.nativeEvent.layout.width)}>
      {width > 0 && (
        <FlatList
          horizontal pagingEnabled showsHorizontalScrollIndicator={false}
          key={width} ref={list} data={items} keyExtractor={item => item.id}
          initialScrollIndex={Math.min(active, items.length - 1)}
          getItemLayout={(_, index) => ({ index, length: width, offset: width * index })}
          onScroll={event => {
            const index = Math.round(event.nativeEvent.contentOffset.x / width);
            if (index >= 0 && index < items.length) setActive(index);
          }}
          scrollEventThrottle={32}
          renderItem={({ item }) => (
            <Pressable style={[styles.slide, { width }]} onPress={() => onOpen(item.id)} accessibilityRole="button">
              <Text style={styles.label}>QUÁN NỔI BẬT</Text>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.detail}>★ {item.rating.toFixed(1)}  ·  {item.address}</Text>
            </Pressable>
          )}
        />
      )}
      <PaginationDots count={items.length} active={active} onSelect={goTo} />
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { minHeight: 125, backgroundColor: colors.primary, borderRadius: radius.lg,
    justifyContent: 'center', padding: space.xl, gap: 5 },
  label: { fontSize: 11, fontWeight: '700', letterSpacing: 2, color: colors.ratingBg },
  name: { fontSize: 24, color: colors.white, fontWeight: '700' },
  detail: { color: colors.card, fontSize: 14 },
});
