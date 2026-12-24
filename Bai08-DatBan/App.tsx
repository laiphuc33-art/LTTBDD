import { BookingsProvider } from './context/BookingsContext';
import { LocationProvider } from './context/LocationContext';
import AppNavigator from './navigation/AppNavigator';
import { FavoritesProvider } from './context/FavoritesContext';

export default function App() {
  return (
    <FavoritesProvider>
      <LocationProvider>
        <BookingsProvider>
          <AppNavigator />
        </BookingsProvider>
      </LocationProvider>
    </FavoritesProvider>
  );
}
