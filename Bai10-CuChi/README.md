# Bài 10 – Cử chỉ người dùng

**Lại Hữu Phúc · IN4203 · Lập trình thiết bị di động**

Cà phê gần tôi · React Native, TypeScript, Expo SDK 58. Mỗi thư mục là một dự án độc lập.

## Chạy trên laptop hoặc iPhone

Giải nén vào `D:\LTTBDD`. Mở PowerShell trong VS Code. Dùng Node.js 24 và chạy lần lượt các lệnh sau.

```powershell
cd D:\LTTBDD\Bai10-CuChi
npm ci
npx expo start --port 8090
```

Đảm bảo thư mục hiện tại chứa `package.json` và `package-lock.json`. Những lần sau có thể bỏ qua `npm ci` khi thư viện không đổi. Nhấn **w** để mở trên web hoặc dùng Camera iPhone quét mã QR với Expo Go tương thích trên cùng Wi-Fi. Nhấn **Ctrl + C** để dừng.

## Thử các chức năng

1. Mở **Khám phá**, nhấn vào thẻ Hoa Sen Coffee. Thẻ co nhẹ khi nhấn. Trang chi tiết hiển thị ảnh minh họa từ Picsum và dùng biểu tượng ly cà phê khi ảnh lỗi.
2. Ở mục **Đánh giá**, xem số lượt từ 5 sao đến 1 sao. Bấm **Cột đứng** để xem phần thử thách rồi bấm **Thanh ngang** để trở về biểu đồ mẫu.
3. Bấm tim ở hai quán, mở tab **Yêu thích**. Kéo nhẹ thẻ sang trái rồi thả để thẻ trở lại. Vuốt xa hơn 90 điểm hoặc kéo chuột sang trái khoảng 1/3 thẻ để xóa riêng quán đó. Thử cuộn dọc, chạm để xem chi tiết và bấm nút tim.
4. Thử lại các thao tác bài 9 bên dưới. Bài 10 đã tích hợp cả hai bài.

## Phần mã mới của bài 10

- `components/SwipeRow.tsx` dùng PanResponder phân biệt vuốt ngang với cuộn dọc. Animated đưa thẻ về chỗ cũ hoặc trượt ra ngoài. Trên web có thêm bước chặn click sau khi kéo chuột.
- `screens/FavoritesScreen.tsx` truyền hàm gỡ yêu thích cho `components/CafeList.tsx`. Chỉ các thẻ ở tab này mới được bọc bằng SwipeRow.
- `screens/DetailScreen.tsx` xử lý ảnh lỗi và hiển thị `components/RatingChart.tsx`. Chiều dài thanh hoặc chiều cao cột tỉ lệ với số lượt so với mức nhiều lượt nhất.
- `data/cafes.ts` dùng năm số nguyên cho mỗi quán theo thứ tự từ 1 đến 5 sao. Đây là phân bố minh họa, giữ tổng lượt và điểm làm tròn của bài 8.
- `components/CafeCard.tsx` tạo hiệu ứng khi nhấn. Nút tim và các tab trong `navigation/AppNavigator.tsx` dùng Ionicons. Thư viện đã khai báo trong package.json.

## Chức năng kế thừa từ bài 9

1. Nhấn giữ thẻ trong danh sách **Khám phá** hoặc bấm **•••**. Thử **Xem chi tiết**, **Thêm vào yêu thích**, **Bỏ yêu thích** và **Đặt bàn**.
2. Thử **Chia sẻ** để gửi tên, địa chỉ và liên kết bản đồ bằng bảng chia sẻ của máy. Trên trình duyệt thiếu chức năng chia sẻ, ứng dụng sao chép nội dung hoặc cho phép sao chép thủ công.
3. Bấm **Đặt bàn** khi biểu mẫu còn trống để kiểm tra báo lỗi. Nhập Nguyễn Văn A, 0900000000, 2 người, chọn thời gian tương lai, rồi bấm **Đặt bàn**. Chọn **Hủy** để sửa, kiểm tra dữ liệu vẫn còn. Mở lại hộp thoại và xác nhận. Thông báo hiện phía trên trong 3 giây. Mở tab **Tôi** để xem lịch.
4. Trong tab **Yêu thích**, bấm **Xóa tất cả**, thử **Hủy** trước rồi mới xác nhận **Xóa**. Các quán vẫn còn trong tab Khám phá.

## Phần mã của bài 9

- `components/ActionSheet.tsx` hiện menu trượt lên. `screens/HomeScreen.tsx` chọn quán và khai báo bốn hành động, gồm thử thách chia sẻ.
- `screens/BookingScreen.tsx` kiểm tra biểu mẫu, mở `components/ConfirmModal.tsx` và chỉ lưu khi xác nhận. `context/ToastContext.tsx` hiện thông báo sau khi chuyển màn hình.
- `screens/FavoritesScreen.tsx` dùng Alert trên điện thoại và ConfirmModal trên web. `context/FavoritesContext.tsx` quản lý danh sách dùng chung.

## Phạm vi thực hành

Các quán và lịch đặt là dữ liệu mẫu. Yêu thích và lịch hẹn chỉ lưu trong phiên hiện tại. Công tắc nhắc lịch lưu lựa chọn. Ứng dụng chưa gửi thông báo hệ thống hay liên hệ quán. Bản đồ nền cần mạng. Có thể bỏ qua quyền vị trí để thử các chức năng trên.

Chạy `npm run typecheck` để kiểm tra kiểu dữ liệu. Máy chủ API chỉ cần khi thử nút tải API cũ trên web. Khi đó mở terminal thứ hai trong thư mục bài và chạy `npm run api`.
