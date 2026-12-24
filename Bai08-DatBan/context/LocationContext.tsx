import { createContext, useContext, type ReactNode } from 'react';
import useUserLocation from '../hooks/useUserLocation';

// Dùng chung một lần xin quyền và một tọa độ cho tất cả các tab.
const LocationContext = createContext<ReturnType<typeof useUserLocation> | null>(null);

export function LocationProvider({ children }: { children: ReactNode }) {
  const value = useUserLocation();
  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocation() {
  const location = useContext(LocationContext);
  if (!location) throw new Error('Thiếu LocationProvider');
  return location;
}
