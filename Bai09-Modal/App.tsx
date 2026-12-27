import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BookingsProvider } from './context/BookingsContext';
import { LocationProvider } from './context/LocationContext';
import AppNavigator from './navigation/AppNavigator';
import { FavoritesProvider } from './context/FavoritesContext';
import { ToastProvider } from './context/ToastContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <ToastProvider>
        <FavoritesProvider>
          <LocationProvider>
            <BookingsProvider>
              <AppNavigator />
            </BookingsProvider>
          </LocationProvider>
        </FavoritesProvider>
      </ToastProvider>
    </SafeAreaProvider>
  );
}
