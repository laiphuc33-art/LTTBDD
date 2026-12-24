import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Booking } from '../types';

type BookingsState = {
  bookings: Booking[];
  add: (booking: Booking) => void;
};

const BookingsContext = createContext<BookingsState | null>(null);

// Bài thực hành lưu lịch trong bộ nhớ, lịch mới nhất xếp trước.
export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  function add(booking: Booking) {
    setBookings(previous => [booking, ...previous]);
  }
  return (
    <BookingsContext.Provider value={{ bookings, add }}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings() {
  const value = useContext(BookingsContext);
  if (!value) throw new Error('Thiếu BookingsProvider');
  return value;
}
