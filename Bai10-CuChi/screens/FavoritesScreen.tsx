import { useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../context/ToastContext';
import { colors, space } from '../theme';
import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import CafeList from '../components/CafeList';
import { useLocation } from '../context/LocationContext';
import { distanceKm } from '../utils/distance';
import type { TabScreenProps } from '../types';

export default function FavoritesScreen({ navigation }: TabScreenProps<'Favorites'>) {
  const { likedIds, clearAll, removeLike } = useFavorites();
  const [confirming, setConfirming] = useState(false);
  const show = useToast();
  const title = 'Xóa tất cả yêu thích?';
  const message = 'Bạn muốn bỏ tất cả các quán khỏi danh sách yêu thích?';

  function clear() {
    setConfirming(false);
    clearAll();
    show('Đã xóa danh sách yêu thích.');
  }

  function confirmClear() {
    if (Platform.OS === 'web') setConfirming(true);
    else
      Alert.alert(title, message, [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: clear },
      ]);
  }
  const { coords } = useLocation();
  const favorites = CAFES.filter((cafe) => likedIds.includes(cafe.id)).map((cafe) => ({
    ...cafe,
    km: coords ? distanceKm(coords, cafe) : null,
  }));
  return (
    <>
      <CafeList
        onSwipeDelete={removeLike}
        header={
          favorites.length ? (
            <View>
              <View style={styles.header}>
                <Text style={styles.count}>{favorites.length} quán yêu thích</Text>
                <Pressable accessibilityRole="button" onPress={confirmClear} hitSlop={8}>
                  <Text style={styles.clear}>Xóa tất cả</Text>
                </Pressable>
              </View>
              <Text style={styles.hint}>Vuốt hoặc kéo thẻ sang trái để xóa.</Text>
            </View>
          ) : undefined
        }
        cafes={favorites}
        onOpen={(id) => navigation.navigate('Detail', { cafeId: id })}
      />
      <ConfirmModal
        visible={confirming}
        title={title}
        message={message}
        confirmText="Xóa"
        destructive
        onCancel={() => setConfirming(false)}
        onConfirm={clear}
      />
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  hint: { color: colors.muted, marginBottom: space.lg, fontSize: 14 },
  count: { fontWeight: '700', fontSize: 17, color: colors.text },
  clear: { color: '#AD3548', fontSize: 15, fontWeight: '600', paddingVertical: 8 },
});
