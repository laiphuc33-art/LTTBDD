const two = (n: number) => String(n).padStart(2, '0');

// Giữ giờ địa phương trên biểu mẫu. Chỉ chuyển sang ISO khi lưu.
export function splitTime(value: Date) {
  const date = [value.getFullYear(), two(value.getMonth() + 1), two(value.getDate())].join('-');
  const time = two(value.getHours()) + ':' + two(value.getMinutes());
  return { date, time };
}

export type TimeFields = ReturnType<typeof splitTime>;
export type PickerProps = { value: TimeFields; onChange: (value: TimeFields) => void };

export function joinTime({ date, time }: TimeFields) {
  if (!date || !time) return new Date(NaN);
  const result = new Date(date + 'T' + time + ':00');
  const actual = splitTime(result);
  return actual.date === date && actual.time === time ? result : new Date(NaN);
}
