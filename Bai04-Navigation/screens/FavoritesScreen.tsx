import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import { CafeList } from './HomeScreen';
import type { TabScreenProps } from '../types';

export default function FavoritesScreen({
  navigation,
}: TabScreenProps<'Favorites'>) {
  const { likedIds } = useFavorites();

  const favorites = CAFES.filter((cafe) =>
    likedIds.includes(cafe.id)
  );

  return (
    <CafeList
      cafes={favorites}
      onOpen={(id) =>
        navigation.navigate('Detail', { cafeId: id })
      }
    />
  );
}