import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type FavoritesType = {
  likedIds: string[];
  clearAll: () => void;
  toggleLike: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesType | undefined>(undefined);

// Provider chia sẻ danh sách yêu thích cho toàn bộ màn hình
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [likedIds, setLikedIds] = useState<string[]>([]);

  function toggleLike(id: string) {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <FavoritesContext.Provider value={{ likedIds, toggleLike, clearAll: () => setLikedIds([]) }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('FavoritesProvider chưa được thiết lập');
  return context;
}
