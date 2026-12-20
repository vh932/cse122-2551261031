# Bài 04 – Đà Nẵng, thành phố đáng sống

## 1. Giới thiệu

Bài tập trình bày bài viết giới thiệu thành phố **Đà Nẵng** với ảnh banner toàn chiều rộng, tiêu đề chính và phụ đề "Thành phố đáng sống", nội dung về Cầu Rồng, Bà Nà Hills, bán đảo Sơn Trà và ẩm thực miền Trung.

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** `<article class="post-container">`, `<h1>` chứa `<span>` phụ đề, `<h2 class="sub-header">`, ảnh `<img class="banner-image">`, các thẻ `<strong>` nhấn mạnh.
- **CSS3:**
  - Khung bài viết rộng `800px` (tối đa `95%`), canh giữa bằng `margin: 24px auto`, nền trắng trên nền trang `#f5f5f5`.
  - Banner ảnh `width: 100%`, cao cố định `280px`, **`object-fit: cover`** giúp ảnh không biến dạng, bo góc `8px`.
  - Tiêu đề màu xanh `#1565C0`, in hoa; phụ đề trong `<span>` hiển thị khối, cỡ `0.7em`.
  - Thanh phụ đề `h2.sub-header` nền xanh, chữ trắng, căn phải.
  - **Drop cap** `p::first-letter` màu đỏ `#C62828`, cỡ `3rem`, in đậm, `float: left`.
  - Đoạn văn căn đều, `line-height: 1.6`.

## 2. Cấu trúc thư mục

```
ex04/
├── index.html          # Trang bài viết giới thiệu thành phố Đà Nẵng
├── css/
│   └── style.css       # Khung bài viết 800px, banner cover, drop cap
├── images/
│   └── da-nang.jpg     # Ảnh banner thành phố Đà Nẵng
└── README.md           # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex04/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex04` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Trang được phục vụ tại `http://127.0.0.1:5500/` và tự làm mới khi lưu.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex04/screenshots/`.
