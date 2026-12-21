# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh (CSS3 & SVG Filter)

## 1. Giới thiệu dự án

Ứng dụng **Phòng thí nghiệm hiệu ứng ảnh** cho phép áp dụng trực tiếp 13 hiệu ứng CSS3 Filter, Transform, Mask và SVG Filter lên hình ảnh.

## 2. Tính năng chính

- Giao diện Dark Mode hiện đại với dòng chữ nghệ thuật gradient vàng ánh kim.
- Thanh điều khiển 13 hiệu ứng ảnh: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave (SVG Filter), Mask, Alpha.
- Hiệu ứng chuyển mượt 2 chiều (`transition` đặt ở base selector `.khung-anh img` và `.thanh-nut button`).
- Thiết kế Responsive cho màn hình nhỏ (`@media (max-width: 480px)`).

## 3. Cấu trúc thư mục

```text
ex20/
├── index.html          # Giao diện và xử lý chọn hiệu ứng
├── css/
│   └── style.css       # Dark mode, 13 hiệu ứng CSS3/SVG, responsive
├── images/
│   └── hoahong.gif     # Ảnh mẫu áp dụng hiệu ứng
└── README.md           # Tài liệu hướng dẫn sử dụng
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex20/index.html`.

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex20` trong VS Code.
2. Nhấp chuột phải vào `index.html` → **Open with Live Server**.

## 5. Thông tin sinh viên & Ảnh chụp màn hình

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

![Phòng thí nghiệm hiệu ứng ảnh](./images/hoahong.gif)

![Giao diện bài tập trên desktop](./screenshots/preview.png)

![Giao diện bài tập trên màn hình 390px](./screenshots/preview-mobile.png)

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex20/screenshots/`.
