type BookingForm = {
  name: string;
  phone: string;
  guests: string;
  when: Date;
};

export type BookingErrors = Partial<Record<keyof BookingForm, string>>;

export function validateBooking({ name, phone, guests, when }: BookingForm): BookingErrors {
  const errors: BookingErrors = {};
  if (!name.trim()) errors.name = 'Vui lòng nhập họ tên.';
  else if (name.trim().length < 2) errors.name = 'Họ tên phải có ít nhất 2 ký tự.';

  if (!/^0\d{9}$/.test(phone)) {
    errors.phone = 'Số điện thoại phải có 10 chữ số, bắt đầu bằng 0.';
  }

  // Thử thách bài 8. Chỉ nhận một chữ số từ 1 đến 6.
  if (!/^[1-6]$/.test(guests)) errors.guests = 'Số người phải là số nguyên từ 1 đến 6.';

  if (!Number.isFinite(when.getTime())) errors.when = 'Vui lòng chọn đủ ngày và giờ.';
  else if (when.getTime() < Date.now() - 60_000) {
    // Bộ chọn chỉ hiện giờ và phút, cho phép chọn phút hiện tại.
    errors.when = 'Thời gian đặt bàn đã qua.';
  }
  return errors;
}
