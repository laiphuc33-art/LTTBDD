# Bài 09 – Màn hình Modal

**Lại Hữu Phúc · IN4203 · Lập trình thiết bị di động**

Cà phê gần tôi · React Native, TypeScript, Expo SDK 58. Mỗi thư mục là một dự án độc lập.

## Chạy trên laptop hoặc iPhone

Giải nén vào `D:\LTTBDD`. Mở PowerShell trong VS Code. Dùng Node.js 24 và chạy lần lượt các lệnh sau.

```powershell
cd D:\LTTBDD\Bai09-Modal
npm ci
npx expo start --port 8089
```

Đảm bảo thư mục hiện tại chứa `package.json` và `package-lock.json`. Những lần sau có thể bỏ qua `npm ci` khi thư viện không đổi. Nhấn **w** để mở trên web hoặc dùng Camera iPhone quét mã QR với Expo Go tương thích trên cùng Wi-Fi. Nhấn **Ctrl + C** để dừng.

## Thử các chức năng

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
