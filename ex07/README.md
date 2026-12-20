# Bài 07 – Trang thông tin chương trình khuyến mãi Double Rich

## 1. Giới thiệu

Bài tập tái hiện trang thông tin chương trình khuyến mãi dầu gội **Double Rich** với tiêu đề "Công nghệ dầu gội dưỡng tóc mới" và khẩu hiệu "TỎA SÁNG CÙNG DOUBLE RICH", bao gồm: sản phẩm khuyến mãi, đối tượng tham gia và cách thức nhận giải.

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** cấu trúc ngữ nghĩa `<main>`, `<article>`, `<header>`, danh sách lồng nhau `<ul>`/`<li>` kết hợp tiêu đề mục `<h2>`, ảnh sản phẩm kèm `width`/`height`, thẻ `<meta name="description">` cho SEO.
- **CSS3:**
  - **CSS Variables (`:root`)** quản lý bảng màu: đỏ chủ đạo `#C8102E`, hồng nhạt `#FBE3E8`, nền trang `#F2F2F2`.
  - **CSS Grid với `grid-template-areas`**: 3 cột `1fr 1px 1fr` gồm cột trái, vạch ngăn dọc và cột phải; vạch ngăn kéo dài toàn chiều cao.
  - Ảnh sản phẩm `float: right`; danh sách đánh dấu vuông/disc với `::marker` màu đỏ.
  - **Responsive 2 mốc:** `@media (max-width: 768px)` gộp về 1 cột, vạch ngăn chuyển thành đường kẻ ngang; `@media (max-width: 480px)` khung chiếm `width: 100%`, ảnh sản phẩm full-width, giảm padding và cỡ chữ tiêu đề.

## 2. Cấu trúc thư mục

```
ex07/
├── index.html            # Trang khuyến mãi Double Rich (2 cột nội dung)
├── css/
│   └── style.css         # Biến CSS, Grid 3 cột, vạch ngăn, responsive
├── images/
│   └── DoubleRich.jpg    # Ảnh chai dầu gội Double Rich
└── README.md             # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex07/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex07` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Thu hẹp cửa sổ dưới 768px để kiểm tra bố cục dạng một cột.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex07/screenshots/`.
