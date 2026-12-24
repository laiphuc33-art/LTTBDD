import { CAFES } from '../data/cafes';
import { useFavorites } from '../context/FavoritesContext';
import CafeList from '../components/CafeList';
import { useLocation } from '../context/LocationContext';
import { distanceKm } from '../utils/distance';
import type { TabScreenProps } from '../types';

export default function FavoritesScreen({ navigation }: TabScreenProps<'Favorites'>) {
  const { likedIds } = useFavorites();
  const { coords } = useLocation();
  const favorites = CAFES.filter(cafe => likedIds.includes(cafe.id))
    .map(cafe => ({ ...cafe, km: coords ? distanceKm(coords, cafe) : null }));
  return (
    <CafeList
      cafes={favorites}
      onOpen={(id) => navigation.navigate('Detail', { cafeId: id })}
    />
  );
}
