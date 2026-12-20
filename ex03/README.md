# Bài 03 – Vịnh Hạ Long, kỳ quan thiên nhiên thế giới

## 1. Giới thiệu

Bài tập xây dựng trang bài viết giới thiệu **Vịnh Hạ Long** (Quảng Ninh) dạng thẻ bài viết (article card) đặt giữa nền chuyển sắc xanh biển `linear-gradient(180deg, #7ec8e3, #0a5c8a)`.

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** `<article class="article-card">`, `<h1>` tiêu đề, đoạn sapo `<p class="sapo">`, khối `<div class="content">` chứa ảnh và hai đoạn thân bài.
- **CSS3:**
  - Card nền trắng trong mờ `rgba(255, 255, 255, 0.95)`, rộng `820px` (tối đa `95%`), bo góc `10px`, `box-shadow` nổi khối.
  - Sapo nền xanh đậm `#0b3d5c`, chữ trắng, in nghiêng.
  - Ảnh `float: right` rộng `280px` (tối đa 45%) và kỹ thuật **clearfix** `.content::after` (`display: table; clear: both`).
  - **Drop cap**: `.body-text::first-letter` phóng to chữ cái đầu màu `#0b3d5c`, cỡ `3rem`, in đậm, `float: left`.
  - Căn đều hai bên (`text-align: justify`), giãn dòng `1.7`.

## 2. Cấu trúc thư mục

```
ex03/
├── index.html            # Trang bài viết giới thiệu Vịnh Hạ Long
├── css/
│   └── style.css         # Card trắng, nền gradient biển, ảnh float, drop cap
├── images/
│   └── ha-long-bay.jpg   # Ảnh minh họa Vịnh Hạ Long
└── README.md             # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex03/index.html` hoặc kéo thả vào Chrome/Edge/Firefox để xem trang ngay trên máy.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex03` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Trang tự làm mới mỗi khi lưu tại địa chỉ `http://127.0.0.1:5500/`.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex03/screenshots/`.
