import { CAFES } from '../data/cafes';
import type { Cafe } from '../types';

// Giả lập thời gian chờ tải dữ liệu
function wait(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

// Tải toàn bộ danh sách
export async function fetchCafes(): Promise<Cafe[]> {
  await wait(700);
  return CAFES;
}

// Kiểu dữ liệu của một trang
interface CafePage {
  items: Cafe[];
  totalPages: number;
}

// Mỗi trang có tối đa 4 quán
export const PAGE_SIZE = 4;

// Tải dữ liệu theo từng trang
export async function fetchCafesPage(
  page: number
): Promise<CafePage> {
  await wait(700);

  const start = (page - 1) * PAGE_SIZE;

  return {
    items: CAFES.slice(start, start + PAGE_SIZE),
    totalPages: Math.ceil(CAFES.length / PAGE_SIZE),
  };
}