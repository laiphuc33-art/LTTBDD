import { useEffect, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Callout, Marker } from 'react-native-maps';
import MapTools from '../components/MapTools';
import { useLocation } from '../context/LocationContext';
import { CAFES } from '../data/cafes';
import { colors } from '../theme';
import type { TabScreenProps } from '../types';
import { FALLBACK, type Coords } from '../utils/distance';

function region(center: Coords) {
  return { ...center, latitudeDelta: 0.032, longitudeDelta: 0.032 };
}

export default function MapScreen({ navigation }: TabScreenProps<'Map'>) {
  const { coords } = useLocation();
  const map = useRef<MapView>(null);
  const ready = useRef(false);

  function moveTo(point: Coords) {
    if (ready.current) map.current?.animateToRegion(region(point), 450);
  }

  // initialRegion chỉ được đọc lần đầu, còn GPS có thể trả kết quả sau đó.
  useEffect(() => { moveTo(coords ?? FALLBACK); }, [coords]);

  return (
    <View style={styles.page}>
      <MapTools moveTo={moveTo} />
      <MapView
        style={styles.map}
        ref={map}
        initialRegion={region(coords ?? FALLBACK)}
        onMapReady={() => {
          ready.current = true;
          moveTo(coords ?? FALLBACK);
        }}
        showsUserLocation={!!coords}
        showsMyLocationButton={false}
      >
        {CAFES.map(cafe => (
          <Marker
            key={cafe.id}
            coordinate={{ latitude: cafe.lat, longitude: cafe.lng }}
            pinColor={colors.primary}
          >
            <Callout onPress={() => navigation.navigate('Detail', { cafeId: cafe.id })}>
              <View style={styles.popup}>
                <Text style={styles.name}>{cafe.name}</Text>
                <Text style={styles.info}>★ {cafe.rating.toFixed(1)} · Xem chi tiết ›</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  map: { flex: 1 },
  popup: { width: 165, padding: 5 },
  name: { color: colors.text, fontWeight: '700', fontSize: 16 },
  info: { color: colors.primary, marginTop: 4 },
});
