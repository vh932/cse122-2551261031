# Bài 18 – Bông điên điển - Món ngon mùa nước nổi

## 1. Giới thiệu dự án

Bài tập thiết kế trang giới thiệu ẩm thực **Bông điên điển - Món ngon mùa nước nổi** bằng HTML5 và CSS3.

## 2. Tính năng chính

- Trình bày nội dung bài viết kết hợp hình ảnh minh họa (`Diendien.jpg`).
- Sử dụng `box-sizing: border-box` để kiểm soát kích thước bố cục chính xác.
- Hỗ trợ giao diện Responsive hai mốc: `@media (max-width: 600px)` xếp lại cột bài viết và `@media (max-width: 480px)` thu `padding`, giảm cỡ chữ tiêu đề, ảnh chiếm `width: 100%`.

## 3. Cấu trúc thư mục

```text
ex18/
├── index.html           # Trang nội dung chính
├── css/
│   └── style.css        # Stylesheet và responsive
├── images/
│   └── Diendien.jpg     # Ảnh minh họa bông điên điển
└── README.md            # Tài liệu hướng dẫn sử dụng
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex18/index.html`.

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex18` trong VS Code.
2. Nhấp chuột phải vào `index.html` → **Open with Live Server**.

## 5. Thông tin sinh viên & Ảnh chụp màn hình

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

![Bông điên điển](./images/Diendien.jpg)

![Giao diện bài tập trên desktop](./screenshots/preview.png)

![Giao diện bài tập trên màn hình 390px](./screenshots/preview-mobile.png)

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex18/screenshots/`.
