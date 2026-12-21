# Bài 17 – Đăng ký tài khoản có kiểm tra dữ liệu bằng JavaScript

## 1. Giới thiệu

Bài tập xây dựng **biểu mẫu đăng ký tài khoản** với phần kiểm tra dữ liệu (validation) thời gian thực bằng JavaScript thuần: Họ và tên, Email, Mật khẩu và Xác nhận mật khẩu. Mỗi trường hiển thị trạng thái hợp lệ/lỗi riêng kèm thông báo chi tiết; biểu mẫu dùng `novalidate` để tắt kiểm tra mặc định của trình duyệt và tự xử lý khi bấm "Đăng ký".

Các kỹ thuật HTML/CSS/JS đã áp dụng:

- **HTML5:** `<form id="form-dang-ky" novalidate>`, `<label for>`, các `<input type="text|email|password">` với `placeholder`, mỗi trường có dòng thông báo `.tb` riêng.
- **CSS3:**
  - Thẻ form rộng `560px`, nền trắng, viền cam nhạt `#fed7aa`, bo góc `12px`, đổ bóng nhẹ.
  - Trạng thái trường nhập: `.loi` (viền đỏ `#dc2626`, nền hồng nhạt) và `.ok` (viền xanh lá `#16a34a`), có `transition`.
  - Dòng thông báo `.tb.loi` màu đỏ / `.tb.ok` màu xanh; nút đăng ký màu cam `#c2410c`, rộng 100%, có `:hover` đổi màu đậm hơn.
- **JavaScript:**
  - Hàm dùng chung `hienThiKetQua(inputEl, tbEl, hopLe, thongBao)` cập nhật class và nội dung thông báo.
  - `kiemTraHoTen` (không trống, ≥ 2 ký tự), `kiemTraEmail` (regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` kèm thông báo chi tiết khi thiếu tên miền), `kiemTraMatKhau` (≥ 6 ký tự), `kiemTraXacNhanMk` (khớp mật khẩu).
  - Kiểm tra **real-time** qua sự kiện `input`; khi đổi mật khẩu và ô xác nhận đã có dữ liệu thì kiểm tra chéo ngay.
  - `submit`: gọi `preventDefault()`, chạy lại cả 4 kiểm tra, chỉ hiện `alert("Đăng ký tài khoản thành công!")` khi tất cả hợp lệ.

## 2. Cấu trúc thư mục

```
ex17/
├── index.html      # Giao diện form đăng ký 4 trường kèm dòng thông báo
├── css/
│   └── style.css   # Thẻ form 560px, trạng thái loi/ok, nút đăng ký
├── js/
│   └── script.js   # Kiểm tra real-time họ tên, email, mật khẩu, xác nhận
└── README.md       # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex17/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex17` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Thử nhập email sai định dạng, mật khẩu dưới 6 ký tự, xác nhận không khớp để xem thông báo lỗi, sau đó nhập đúng để thấy "Đăng ký tài khoản thành công!".

## 4. Tác giả

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

## 5. Ảnh chụp màn hình

![Giao diện bài tập trên desktop](./screenshots/preview.png)

![Giao diện bài tập trên màn hình 390px](./screenshots/preview-mobile.png)

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex17/screenshots/`.
