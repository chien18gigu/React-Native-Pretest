# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18B04
- Mã lớp: CDCNTT18B
- Ngày thực hiện: 2026-12-10
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

- Dữ liệu đầu vào: Chuỗi văn bản người dùng nhập vào ô `TextInput`.
- Kết quả hiển thị:
  + Ô nhập nội dung ghi nhớ (`TextInput`).
  + Nút **Lưu** để lưu nội dung.
  + Nút **Xóa** để xóa nội dung đang nhập và nội dung đã lưu.
  + Khung hiển thị nội dung đã lưu; khi chưa có nội dung thì hiển thị `"Chưa lưu nội dung"`.

### 1.2. Các state và vai trò

- `text`: Lưu nội dung người dùng đang nhập trong ô `TextInput`.
- `saved`: Lưu nội dung ghi nhớ sau khi bấm **Lưu** để hiển thị ra khung kết quả.

### 1.3. Luồng nhập / Lưu / Xóa

- Nhập liệu: Khi gõ vào `TextInput`, `onChangeText` gọi `setText` để cập nhật `text`.
- Lưu: Khi bấm **Lưu**, gọi `setSaved(text.trim())` để cắt khoảng trắng đầu/cuối và cập nhật `saved`.
- Xóa: Khi bấm **Xóa**, gọi hàm `clear` để đặt `text` về `""` và `saved` về `""`, đưa vùng hiển thị về `"Chưa lưu nội dung"`.

### 1.4. Đầu vào không hợp lệ và cách xử lý

- Tình huống: Người dùng để trống hoặc chỉ nhập khoảng trắng rồi bấm **Lưu**.
- Cách xử lý: Dùng `.trim()` để loại bỏ khoảng trắng thừa hai đầu; kết quả sau `.trim()` là chuỗi rỗng `""` nên vùng hiển thị sẽ hiển thị `"Chưa lưu nội dung"`.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có):  https://snack.expo.dev/@ducanh-cdcntt18b/mature-green-banana

### Ghi chú triển khai

Triển khai giao diện và logic ghi nhớ nhanh cơ bản bằng `useState`, `View`, `Text`, `TextInput` và `Button` trong `App.js`.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

- Lỗi nằm ở biểu thức: `onPress={increase()}`

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

- Việc thêm cặp dấu ngoặc tròn `()` khiến hàm `increase()` bị gọi thực thi ngay lập tức mỗi khi component render thay vì truyền tham chiếu hàm cho sự kiện `onPress`, dễ gây lỗi cập nhật state liên tục hoặc không thực thi đúng khi người dùng chạm vào nút.

### 3.3. Cách sửa

- Bỏ cặp dấu ngoặc tròn `()`, sửa lại thành: `onPress={increase}` (hoặc viết dạng hàm mũi tên `onPress={() => increase()}`).
- Kết quả: Hàm `increase` chỉ chạy khi người dùng nhấn vào nút, giá trị biến đếm tăng lên đúng 1 đơn vị mỗi lần bấm.

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

- Trạng thái trước thao tác: Chưa lưu nội dung
- Dữ liệu: Nhập một đoạn ghi nhớ hợp lệ
- Hành động: Nhấn nút **Lưu**
- Kết quả mong đợi: Vùng hiển thị hiện nội dung đã nhập (đã `.trim()`)
- Kết quả quan sát: Đã kiểm chứng
- Kết luận: Đạt

### T2 — Chuỗi rỗng

- Trạng thái trước thao tác: Chưa lưu nội dung
- Dữ liệu: Chuỗi rỗng `""`
- Hành động: Nhấn nút **Lưu**
- Kết quả mong đợi: Vùng hiển thị vẫn hiển thị `"Chưa lưu nội dung"`
- Kết quả quan sát: Đã được kiểm chứng
- Kết luận: Đạt

### T3 — Chỉ có khoảng trắng

- Trạng thái trước thao tác: Chưa lưu nội dung
- Dữ liệu: Chỉ chứa khoảng trắng (ví dụ `"   "`)
- Hành động: Nhấn nút **Lưu**
- Kết quả mong đợi: Sau `.trim()` là chuỗi rỗng, vùng hiển thị hiện `"Chưa lưu nội dung"`
- Kết quả quan sát: Đã kiểm chứng
- Kết luận: Đạt

### T4 — Xóa

- Trạng thái trước thao tác: Đã có nội dung lưu
- Dữ liệu: Nội dung đang nhập và nội dung đã lưu
- Hành động: Nhấn nút **Xóa**
- Kết quả mong đợi: Ô nhập trống và vùng hiển thị trở về `"Chưa lưu nội dung"`
- Kết quả quan sát: Đã kiểm chứng
- Kết luận: Đạt - Đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/chien18gigu/React-Native-Pretest
- Commit khi hết giờ:"Chưa trả lời"
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có
