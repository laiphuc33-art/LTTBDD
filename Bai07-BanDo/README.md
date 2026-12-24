# Bài 07 – Định vị và bản đồ
**Lại Hữu Phúc · IN4203 · Lập trình thiết bị di động**

Ứng dụng Cà phê gần tôi dùng React Native, TypeScript và Expo SDK 58. Có 10 quán và địa chỉ giả lập phục vụ thực hành.

## Chạy trên laptop hoặc iPhone

Giải nén vào D:\LTTBDD. Mở PowerShell trong VS Code, kiểm tra thư mục chứa package.json rồi chạy với Node.js 24.

```powershell
cd D:\LTTBDD\Bai07-BanDo
npm ci
npx expo start --port 8087
```

- Trên laptop, nhấn **w** để mở web. Dùng địa chỉ localhost để trình duyệt có thể xin quyền định vị.
- Trên iPhone cùng Wi-Fi, mở Camera quét mã QR rồi chọn Expo Go tương thích SDK 58.
- Nếu cổng bận, bấm Y rồi Enter. Lần sau chỉ cần chạy lại lệnh khởi động Expo.
- Kiểm tra TypeScript bằng `npm run typecheck`.
- Tùy chọn trên laptop, mở terminal thứ hai ở cùng thư mục rồi chạy `npm run api` để dùng nút **Tải dữ liệu từ API**. Danh sách mặc định và ghim dùng dữ liệu trong dự án. Bản đồ nền cần Internet.

## Kiểm tra bài 7

1. Cho phép vị trí, chọn **Gần tôi** ở Khám phá. Khoảng cách tăng dần, tính theo km trên mặt cầu, không theo đường xe chạy.
2. Mở **Bản đồ**, chọn **Khu vực quán** nếu đang ở xa. Bấm một ghim rồi bấm tên quán để mở chi tiết. Bấm tim và kiểm tra tab Yêu thích.
3. Chặn quyền vị trí, tải lại trang. Bản đồ hiện thông báo và khu vực mặc định, danh sách ẩn khoảng cách và nút Gần tôi. Cấp lại quyền trong cài đặt rồi bấm **Thử lại định vị**.
4. Thử thách trên Chrome hoặc Edge, nhấn F12, mở More tools → Sensors → Location → Other. Nhập vĩ độ 10.450 và kinh độ 105.635, tải lại trang, chọn Gần tôi. Hẻm Nhỏ sẽ đứng đầu. Đổi sang 10.453 và 105.636, tải lại và thử lại để thấy Mộc Cà Phê đứng đầu.

## Đọc mã nguồn

- hooks/useUserLocation.ts xin quyền khi ứng dụng đang mở. context/LocationContext.tsx chia sẻ tọa độ để tránh hỏi nhiều lần.
- utils/distance.ts tính khoảng cách Haversine. types.ts khai báo CafeWithDistance và tab Map.
- screens/HomeScreen.tsx kết hợp tìm kiếm, lọc, sắp xếp với dữ liệu tải theo trang. components/CafeCard.tsx hiển thị số km.
- screens/MapScreen.tsx dùng MapView, Marker, Callout trên điện thoại. screens/MapScreen.web.tsx dùng Leaflet và nền OpenStreetMap trên laptop. vendor chứa CSS của Leaflet cùng giấy phép.
- navigation/AppNavigator.tsx mở Detail bằng cafeId từ cả danh sách và bản đồ.
- hooks/useCafes.ts và services/api.ts xử lý tải theo trang và API. Mục yêu thích được giữ trong phiên chạy.
