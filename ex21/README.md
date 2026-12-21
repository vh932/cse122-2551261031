# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## 1. Giới thiệu dự án

Bài tập xây dựng bố cục **Cổng thông tin 4 vùng** sử dụng **CSS Grid Areas** (`grid-template-areas`) hiển thị hệ thống bài tập Lập trình Web.

## 2. Tính năng chính

- Bố cục 4 vùng chuẩn bằng CSS Grid Areas (header, sidebar, content, banner/quảng cáo).
- Tích hợp logo, banner và ảnh quảng cáo từ thư mục `images/`.
- Hiệu ứng tương tác mượt (`transition` đặt ở base selector `.menu a`).
- Responsive hai mốc: `@media (max-width: 768px)` gộp 4 vùng về 1 cột; `@media (max-width: 480px)` giảm `padding`, cỡ chữ banner, menu và ảnh quảng cáo chiếm `width: 100%`.

## 3. Cấu trúc thư mục

```text
ex21/
├── index.html            # Trang cổng thông tin chính
├── css/
│   └── style.css         # CSS Grid Areas và responsive
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
└── README.md             # Tài liệu hướng dẫn sử dụng
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex21/index.html`.

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex21` trong VS Code.
2. Nhấp chuột phải vào `index.html` → **Open with Live Server**.

## 5. Thông tin sinh viên & Ảnh chụp màn hình

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

![Banner cổng thông tin](./images/Nen_banner.jpg)

![Giao diện bài tập trên desktop](./screenshots/preview.png)

![Giao diện bài tập trên màn hình 390px](./screenshots/preview-mobile.png)

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex21/screenshots/`.
