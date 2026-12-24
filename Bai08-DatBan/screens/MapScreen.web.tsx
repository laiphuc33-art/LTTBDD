import { useEffect, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import L from 'leaflet';
import '../vendor/leaflet.css';
import './map.css';
import MapTools from '../components/MapTools';
import { useLocation } from '../context/LocationContext';
import { CAFES } from '../data/cafes';
import { colors } from '../theme';
import type { TabScreenProps } from '../types';
import { FALLBACK, type Coords } from '../utils/distance';

function latLng(point: Coords): L.LatLngTuple {
  return [point.latitude, point.longitude];
}

// Expo tự chọn file .web.tsx khi chạy trên trình duyệt.
export default function MapScreen({ navigation }: TabScreenProps<'Map'>) {
  const { coords } = useLocation();
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [noTiles, setNoTiles] = useState(false);

  function moveTo(point: Coords) {
    mapRef.current?.setView(latLng(point), 15);
  }

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    const map = L.map(node).setView(latLng(FALLBACK), 15);
    mapRef.current = map;
    let loaded = false;
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).on('tileerror', () => { if (!loaded) setNoTiles(true); })
      .on('tileload', () => { loaded = true; setNoTiles(false); })
      .addTo(map);

    for (const cafe of CAFES) {
      const popup = document.createElement('button');
      popup.className = 'cafe-popup';
      popup.innerText = cafe.name + '\n★ ' + cafe.rating.toFixed(1) + ' · Xem chi tiết ›';
      popup.onclick = () => navigation.navigate('Detail', { cafeId: cafe.id });
      L.marker([cafe.lat, cafe.lng], {
        title: cafe.name, alt: cafe.name,
        icon: L.divIcon({ className: 'cafe-pin', iconSize: [24, 24], iconAnchor: [12, 24], popupAnchor: [0, -25] }),
      }).addTo(map).bindPopup(popup);
    }
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(node);
    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, [navigation]);

  useEffect(() => {
    const map = mapRef.current;
    moveTo(coords ?? FALLBACK);
    if (!map || !coords) return;
    const dot = L.circleMarker(latLng(coords), {
      radius: 8, color: '#fff', weight: 3, fillColor: '#236CD7', fillOpacity: 1, interactive: false,
    }).addTo(map);
    return () => { dot.remove(); };
  }, [coords, navigation]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <MapTools moveTo={moveTo} />
      {noTiles && <Text style={{ color: colors.text, textAlign: 'center', padding: 8 }}>
        Không tải được nền bản đồ. Bạn vẫn có thể chọn ghim để xem quán.
      </Text>}
      <div ref={container} style={{ flex: 1, minHeight: 180 }} aria-label="Bản đồ quán cà phê" />
    </View>
  );
}
