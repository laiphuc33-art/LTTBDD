import type { CSSProperties } from 'react';
import { colors, radius } from '../theme';
import type { PickerProps } from '../utils/bookingTime';

// Expo dùng file này trên laptop để mở lịch và đồng hồ của trình duyệt.
const input: CSSProperties = {
  flex: 1, minWidth: 120, width: '100%', boxSizing: 'border-box',
  fontFamily: 'system-ui, sans-serif', fontSize: 16, padding: 11, borderRadius: radius.sm,
  border: '1px solid #DAC6B3', backgroundColor: colors.white, color: colors.text,
};

export default function BookingTimePicker({ value, onChange }: PickerProps) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <input aria-label="Ngày đặt" style={{ ...input, flex: 1.5, minWidth: 152 }} type="date"
        value={value.date} onChange={event => onChange({ ...value, date: event.target.value })} />
      <input aria-label="Giờ đặt" style={input} type="time"
        value={value.time} onChange={event => onChange({ ...value, time: event.target.value })} />
    </div>
  );
}
