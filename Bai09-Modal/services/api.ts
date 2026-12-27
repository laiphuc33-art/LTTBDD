import { CAFES } from '../data/cafes';
import type { Cafe } from '../types';

const PAGE_SIZE = 4;

// Giả lập mạng để quan sát tiến độ 4 → 8 → 10 quán ở bài 6.
export async function fetchCafesPage(page: number) {
  await new Promise(resolve => setTimeout(resolve, 700));
  const start = (page - 1) * PAGE_SIZE;
  return {
    items: CAFES.slice(start, start + PAGE_SIZE),
    totalPages: Math.ceil(CAFES.length / PAGE_SIZE),
  };
}

// Nút thử API trên laptop chỉ dùng máy chủ đi kèm bài.
export async function fetchLocalCafes(): Promise<Cafe[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch('http://localhost:3001/cafes', { signal: controller.signal });
    if (!response.ok) throw new Error('Không thể tải dữ liệu');
    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(item =>
      item && CAFES.some(cafe => cafe.id === item.id) &&
      typeof item.name === 'string' && typeof item.address === 'string' &&
      Array.isArray(item.tags) && Number.isFinite(item.rating) &&
      Number.isFinite(item.lat) && Number.isFinite(item.lng)
    )) throw new Error('Dữ liệu không hợp lệ');
    return data;
  } finally {
    clearTimeout(timer);
  }
}
