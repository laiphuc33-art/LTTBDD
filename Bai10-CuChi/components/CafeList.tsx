import type { ReactElement } from 'react';
import { FlatList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import SwipeRow from './SwipeRow';
import CafeCard from './CafeCard';
import { useFavorites } from '../context/FavoritesContext';
import { colors, space } from '../theme';
import type { CafeWithDistance } from '../types';

type Props = {
  cafes: CafeWithDistance[];
  onOpen: (id: string) => void;
  onHold?: (cafe: CafeWithDistance) => void;
  onSwipeDelete?: (id: string) => void;
  header?: ReactElement;
  emptyMessage?: string;
  refreshing?: boolean;
  onRefresh?: () => void;
};

export default function CafeList({
  cafes,
  onOpen,
  onHold,
  onSwipeDelete,
  header,
  refreshing,
  onRefresh,
  emptyMessage = 'Chưa có quán cà phê yêu thích.',
}: Props) {
  const { likedIds, toggleLike } = useFavorites();
  const wide = useWindowDimensions().width >= 600;

  return (
    <FlatList
      key={wide ? 'two' : 'one'}
      style={styles.screen}
      contentContainerStyle={styles.container}
      data={cafes}
      keyExtractor={(item) => item.id}
      extraData={likedIds}
      numColumns={wide ? 2 : 1}
      columnWrapperStyle={wide ? styles.row : undefined}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
      ItemSeparatorComponent={() => <View style={{ height: space.lg }} />}
      keyboardShouldPersistTaps="handled"
      refreshing={refreshing}
      onRefresh={onRefresh}
      renderItem={({ item }) => {
        const card = (
          <CafeCard
            cafe={item}
            liked={likedIds.includes(item.id)}
            onToggleLike={() => toggleLike(item.id)}
            onPress={() => onOpen(item.id)}
            onLongPress={onHold ? () => onHold(item) : undefined}
          />
        );
        return (
          <View style={{ width: wide ? '48.5%' : '100%' }}>
            {onSwipeDelete ? <SwipeRow onDelete={() => onSwipeDelete(item.id)}>{card}</SwipeRow> : card}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  container: { padding: space.lg, width: '100%', maxWidth: 1024, alignSelf: 'center', flexGrow: 1 },
  row: { justifyContent: 'space-between' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16, color: colors.muted },
});
