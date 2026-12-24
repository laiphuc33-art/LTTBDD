# Bài 08 – Thu thập đầu vào từ người dùng

**Lại Hữu Phúc · IN4203 · Lập trình thiết bị di động**

Ứng dụng Cà phê gần tôi kế thừa bài 7 và bổ sung biểu mẫu đặt bàn. Các quán đều là dữ liệu mẫu. Lịch đặt lưu trong bộ nhớ của ứng dụng, mất khi tải lại hoặc khởi động lại. Công tắc nhắc lịch lưu lựa chọn, chưa gửi thông báo. Ứng dụng không chuyển thông tin đặt bàn cho quán.

## Chạy thử

Giải nén vào `D:\LTTBDD`. Dùng Node.js 24, mở Terminal PowerShell trong VS Code và chạy từng dòng.

```powershell
cd D:\LTTBDD\Bai08-DatBan
npm ci
npx expo start --port 8088
```

Nhấn **w** để chạy trên laptop hoặc dùng Camera iPhone quét QR với Expo Go tương thích SDK 58 trên cùng Wi-Fi. Nếu cổng đang bận, nhấn **Y** rồi Enter. Những lần sau chỉ cần vào thư mục và chạy lại lệnh Expo.

Phần đặt bàn hoạt động khi từ chối quyền vị trí. Không cần chạy máy chủ API cho bài 8. Để thử riêng nút tải dữ liệu API từ bài 5, mở terminal thứ hai trong thư mục bài và chạy `npm run api`.

## Demo với dữ liệu giả

1. Vào **Khám phá**, chọn **Hoa Sen Coffee** rồi bấm **Đặt bàn**.
2. Giữ trống tên và số điện thoại, bấm **Đặt bàn** để thấy lỗi màu đỏ.
3. Nhập tên dài ít nhất 2 ký tự và số điện thoại gồm 10 chữ số bắt đầu bằng 0. Ví dụ dùng Nguyễn Văn A và 0900000000.
4. Thử nhập 0, 7 hoặc 2.5 người để kiểm tra lỗi. Sau đó nhập 3 hoặc 5 người bằng tay. Nút chọn nhanh có các mức 1, 2, 4 và 6 như bài mẫu.
5. Chọn ngày hôm qua để thử lỗi thời gian. Sau đó chọn ngày mai, lúc 18 giờ 30, nhập ghi chú “Bàn gần cửa sổ” và chọn chế độ nhắc.
6. Bấm **Đặt bàn**. Ứng dụng quay về chi tiết quán. Bấm mũi tên quay lại, chọn **Tôi** để xem lịch vừa tạo. Có thể tạo thêm một lịch để kiểm tra thứ tự mới nhất trước.

## Luồng xử lý

- `screens/DetailScreen.tsx` mở màn hình Booking bằng cafeId của quán. `types.ts` và `navigation/AppNavigator.tsx` khai báo kiểu dữ liệu và màn hình.
- `screens/BookingScreen.tsx` dùng useState quản lý các ô nhập và Switch. Field ghép nhãn, ô nhập và thông báo lỗi.
- `components/BookingTimePicker.tsx` dùng bộ chọn ngày giờ gốc trên điện thoại. Expo tự chọn `BookingTimePicker.web.tsx` cho laptop.
- `utils/validate.ts` kiểm tra dữ liệu trước khi lưu. Thời gian được kiểm tra theo phút, cho phép chênh tối đa 60 giây như ví dụ của thầy. `utils/bookingTime.ts` xử lý giờ địa phương.
- `context/BookingsContext.tsx` giữ danh sách đặt bàn cho các màn hình qua BookingsProvider đặt trong `App.tsx`. Hàm add thêm lịch mới vào đầu danh sách. `screens/ProfileScreen.tsx` đọc danh sách và hiện trong tab Tôi.

Chạy `npm run typecheck` để kiểm tra TypeScript.
