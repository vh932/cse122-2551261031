# Bài 09 – CV Online (Nguyễn Văn An)

## 1. Giới thiệu

Bài tập thiết kế trang **CV Online** dạng thẻ 2 cột đặt giữa màn hình: cột trái nền xanh gradient gồm avatar chữ cái đầu ("NA"), họ tên, chức danh và thông tin liên hệ (email, điện thoại, địa chỉ, GitHub kèm icon SVG); cột phải nền trắng gồm Giới thiệu, Kỹ năng (dạng chip), Học vấn và Liên kết.

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** `<main>`, `<article class="the-cv">`, `<aside>` cột trái, `<section>` cột phải; liên kết `mailto:`, `tel:`, icon SVG nhúng nội tuyến có `aria-label`.
- **CSS3:**
  - Reset `box-sizing`, căn giữa bằng Flexbox, nền trang `#f0f4f8`.
  - **CSS Grid 2 cột** `grid-template-columns: 280px 1fr`, bo góc `12px`, `overflow: hidden`, đổ bóng.
  - Avatar hình tròn `border-radius: 50%` căn giữa bằng Flexbox.
  - Danh sách kỹ năng dạng **chip**: `flex-wrap: wrap`, `border-radius: 999px`, nền `#e8f1fb`.
  - Tiêu đề mục `h3` màu `#1565C0` có `border-bottom`; link có trạng thái `:hover`.
  - **Responsive 2 mốc:** `@media (max-width: 680px)` chuyển về 1 cột; `@media (max-width: 480px)` thẻ CV `width: 100%`, thu nhỏ padding, avatar 96px, khối liên hệ xếp dọc `flex-direction: column`.

## 2. Cấu trúc thư mục

```
ex09/
├── index.html      # Trang CV Online 2 cột
├── css/
│   └── style.css   # Grid 280px/1fr, avatar tròn, chip kỹ năng, responsive
└── README.md       # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex09/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex09` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Thu hẹp cửa sổ dưới 680px để xem bố cục chuyển thành một cột.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex09/screenshots/`.
