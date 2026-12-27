import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import type { Coords } from '../utils/distance';

type State = {
  status: 'loading' | 'granted' | 'denied' | 'error';
  coords: Coords | null;
};

export default function useUserLocation() {
  const [state, setState] = useState<State>({ status: 'loading', coords: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    function finish(result: State) {
      if (!active) return;
      active = false;
      clearTimeout(timeout);
      setState(result);
    }

    const timeout = setTimeout(() => finish({ status: 'error', coords: null }), 25000);
    async function locate() {
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (!active) return;
        if (!permission.granted) {
          finish({ status: 'denied', coords: null });
          return;
        }
        const { coords } = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        finish({ status: 'granted', coords: {
          latitude: coords.latitude, longitude: coords.longitude,
        } });
      } catch {
        finish({ status: 'error', coords: null });
      }
    }
    void locate();
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [attempt]);

  function retry() {
    setState({ status: 'loading', coords: null });
    setAttempt(count => count + 1);
  }
  return { ...state, retry };
}
