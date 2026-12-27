import type { Cafe } from '../types';

export type Coords = { latitude: number; longitude: number };
export const FALLBACK: Coords = { latitude: 10.4602, longitude: 105.6331 };

const toRad = (degrees: number) => degrees * Math.PI / 180;

// Công thức Haversine tính khoảng cách trên mặt cầu, không phải quãng đường lái xe.
export function distanceKm(from: Coords, to: Pick<Cafe, 'lat' | 'lng'>) {
  const radius = 6371;
  const dLat = toRad(to.lat - from.latitude);
  const dLng = toRad(to.lng - from.longitude);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.latitude)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * radius * Math.asin(Math.sqrt(Math.min(1, a)));
}
