# Bài 26 – Đăng ký Câu lạc bộ Lập trình Web (Bootstrap 6)

## 1. Giới thiệu dự án

Bài tập xây dựng **form đăng ký Câu lạc bộ Lập trình Web** bằng Bootstrap 6.0.0-alpha.2 và JavaScript thuần, có kiểm tra hợp lệ dữ liệu và hiển thị kết quả ngay trên trang.

## 2. Tính năng chính

- Bootstrap 6 alpha nạp qua jsDelivr CDN (`script type="module"`), không dùng jQuery.
- Form bố cục lưới 12 cột: các trường đôi dùng `md:col-6`, trường toàn rộng dùng `col-12`.
- Đa dạng loại điều khiển: text (Họ tên, Mã SV), email, `<select>` lớp, radio group kỹ năng, `<textarea>` mục tiêu, checkbox cam kết.
- Giá trị mặc định hợp lý: radio "HTML5 / CSS3" và checkbox cam kết được chọn sẵn (`checked`).
- `required` trên các trường bắt buộc → trình duyệt chặn submit khi thiếu dữ liệu.
- JavaScript (`js/script.js`) chặn `submit` mặc định, gọi `frmClb.checkValidity()` rồi render kết quả vào `#ketQua`.
- Sự kiện `reset` ẩn và làm sạch khối kết quả, tránh thông báo cũ tồn tại.
- CSS tùy chỉ giữ phần tùy biến giao diện (nền, khoảng cách, khổ thẻ); không có khai báo `transition` đặt bên trong `:hover`.
- Responsive `@media (max-width: 480px)`: `.club-card` bỏ giới hạn 720px, chiếm `width: 100%`.
- `box-sizing: border-box` toàn cục qua `*, *::before, *::after`.

## 3. Cấu trúc thư mục

```text
ex26/
├── index.html          # Form đăng ký CLB
├── css/
│   └── style.css       # Custom CSS cho Bootstrap 6, responsive
├── js/
│   └── script.js       # Validate + hiển thị kết quả đăng ký
└── README.md           # Tài liệu hướng dẫn
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex26/index.html` (cần kết nối mạng để tải CDN Bootstrap 6).

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex26` trong VS Code.
2. Nhấp chuột phải vào `index.html` → **Open with Live Server**.

**Thử kiểm tra hợp lệ:** bỏ trống "Họ và tên" rồi bấm **Đăng ký ngay** → trình duyệt chặn; điền đủ thông tin → khối xanh "Đăng ký thành công: ..." xuất hiện.

## 5. Thông tin sinh viên & Ảnh chụp màn hình

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

![Giao diện bài tập trên desktop](./screenshots/preview.png)

![Giao diện bài tập trên màn hình 390px](./screenshots/preview-mobile.png)

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex26/screenshots/`.
