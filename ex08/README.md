# Bài 08 – Ai? Cái gì? Ở đâu?

## 1. Giới thiệu

Bài tập xây dựng trang tin tổng hợp **"Ai? Cái gì? Ở đâu? ..."** gồm thanh điều hướng chuyên mục bên trái (Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc) liên kết neo nội bộ (`#id`) và vùng nội dung bên phải gồm 5 mục với các bài viết kèm ảnh thu nhỏ, liên kết "Về đầu trang".

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** thẻ ngữ nghĩa `<header>`, `<nav>`, `<main>`, `<section>` với `id`, `<article class="bai-viet">`, `<a href="#top">` cuộn về đầu trang.
- **CSS3:**
  - `scroll-behavior: smooth` cho hiệu ứng cuộn mượt khi bấm liên kết neo.
  - Bố cục Grid 2 cột `grid-template-columns: 210px 1fr` cho menu + nội dung.
  - Mỗi bài viết là Grid 2 cột `1fr 140px` (chữ bên trái, ảnh `140px` bên phải).
  - Thanh tiêu đề mục `h2` nền xanh `#1668C1`, chữ trắng, bo góc; link menu có `:hover` gạch chân.
  - Đường kẻ phân cách giữa các bài bằng `border-bottom`.

## 2. Cấu trúc thư mục

```
ex08/
├── index.html          # Trang tin tổng hợp với menu neo và 5 chuyên mục
├── css/
│   └── style.css       # Grid 2 cột, bài viết ảnh phải, cuộn mượt
├── images/
│   ├── traucau.jpg          # Ảnh minh họa bài Trầu cau
│   ├── comtrua.jpg          # Ảnh bữa cơm gia đình
│   ├── Suc_khoe_03.jpg      # Ảnh chuyên mục Sức khỏe
│   ├── nosmoke.jpg          # Ảnh bài bỏ thuốc lá
│   ├── Am_thuc.jpg          # Ảnh món ăn dân dã
│   ├── nhac_thieu_nhi.jpg   # Ảnh nhạc thiếu nhi
│   └── Nhac_dan_ca.jpg      # Ảnh dân ca
└── README.md           # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex08/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex08` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Bấm thử các mục trong menu để kiểm tra cuộn mượt tới từng chuyên mục.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex08/screenshots/`.
