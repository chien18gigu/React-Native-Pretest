--ỨNG DỤNG GHI NHỚ NHANH--

MỤC ĐÍCH
--------
Component React Native cơ bản cho phép người dùng nhập nội dung ghi
nhớ, lưu lại để hiển thị và xóa nội dung khi cần.


CÁC Ý CHÍNH
-----------
- Quản lý 2 state bằng useState: text (nội dung đang nhập) và saved
  (nội dung đã lưu).
- Có 3 hành động chính: nhập liệu, lưu, xóa.
- Nội dung khi lưu được chuẩn hoá bằng .trim() để loại bỏ khoảng trắng
  thừa ở đầu và cuối.
- Khung kết quả hiển thị theo biểu thức: saved || "Chưa lưu nội dung".


LUỒNG XỬ LÝ
-----------
1. Nhập liệu
  - Người dùng gõ vào ô TextInput.
  - Sự kiện onChangeText gọi setText.
  - text cập nhật, component re-render, ô nhập hiển thị đúng ký tự
    vừa gõ.
  - saved chưa thay đổi - nội dung đang gõ chỉ là bản nháp.

2. Bấm nút "Lưu"
  - Gọi setSaved(text.trim()).
  - Lấy text hiện tại, cắt khoảng trắng hai đầu bằng .trim() và gán cho
    saved -> vùng hiển thị cập nhật nội dung đã lưu.
  - Nếu nội dung sau trim là rỗng (""), vùng hiển thị quay về
    "Chưa lưu nội dung".

3. Bấm nút "Xóa"
  - Gọi hàm clear để đặt lại cả hai state:
    - setText("") -> ô nhập trống.
    - setSaved("") -> vùng hiển thị hiện "Chưa lưu nội dung".

4. Hiển thị kết quả
  - Dùng biểu thức saved || "Chưa lưu nội dung".
    - saved khác rỗng -> hiển thị nội dung đã lưu.
    - saved rỗng -> hiển thị "Chưa lưu nội dung".
