# TH01 — Ghi chú đa màn hình (React Native)

Ứng dụng ghi chú tổ chức theo 3 màn hình tối thiểu (**Danh sách**, **Chi tiết**, **Biểu mẫu**), tái sử dụng component và tự điều chỉnh bố trí theo chiều rộng màn hình.

## Tính năng & Yêu cầu đáp ứng
- **3 màn hình tối thiểu:** `NoteListScreen`, `NoteDetailScreen`, `NoteFormScreen`.
- **Nhập & hiển thị danh sách:** Tạo ghi chú mới, chỉnh sửa, xóa, cập nhật danh sách ngay lập tức.
- **Xem chi tiết:** Chọn một ghi chú từ danh sách để xem đầy đủ nội dung, nhãn và thời gian cập nhật.
- **Thành phần tái sử dụng:** `PrimaryButton`, `ScreenHeader`, `NoteCard`, `EmptyState`.
- **Bố trí thích ứng:** `< 768px` điều hướng từng màn hình; `>= 768px` chia đôi danh sách (bên trái) và chi tiết (bên phải).

## Hướng dẫn chạy
1. Tạo dự án Expo hoặc mở [Expo Snack](https://snack.expo.dev/):
   ```bash
   npx create-expo-app TH01-MultiScreenNotes
   cd TH01-MultiScreenNotes
### Link Expo : https://snack.expo.dev/@a-chien/th01
