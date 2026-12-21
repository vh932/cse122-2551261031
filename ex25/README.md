# Bài 25 – CSE.TLU Travel (Bootstrap 5)

## 1. Giới thiệu dự án

Bài tập dựng **trang du lịch "CSE.TLU Travel – Khám phá Việt Nam"** bằng Bootstrap 5.3.9 kết hợp CSS tùy chỉnh. Trang gồm thanh điều hướng, hero banner, lưới 3 thẻ điểm đến và footer.

## 2. Tính năng chính

- Bootstrap 5.3.9 CSS + JS Bundle nạp qua jsDelivr CDN kèm thuộc tính `integrity` (SRI) và `crossorigin`.
- Navbar `navbar-expand-lg navbar-dark bg-primary` có nút hamburger và menu co giãn (`collapse`) trên mobile.
- Hero banner dùng `p-4 p-md-5` (padding tăng theo breakpoint) + `rounded-3 shadow-sm`.
- Lưới 12 cột Bootstrap: 3 thẻ `col-md-4`, tự xếp chồng 1 cột khi dưới 768px.
- Thẻ `card h-100 shadow-sm` với `card-body d-flex flex-column` và nút `mt-auto` để canh đáy đều nhau.
- Footer `bg-dark` luôn dính đáy trang nhờ `body.d-flex.flex-column.min-vh-100` + `footer.mt-auto`.
- Hover mượt 2 chiều: `transition` đặt ở **base selector** `.card`, `:hover` chỉ chứa `transform` và `box-shadow`.
- CSS tùy chỉnh chuẩn hóa `box-sizing: border-box`, ảnh `card-img-top` cao 180px dùng `object-fit: cover`.
- Responsive `@media (max-width: 480px)` giảm chiều cao ảnh thẻ xuống 150px.

## 3. Cấu trúc thư mục

```text
ex25/
├── index.html                          # Navbar, hero, lưới card, footer
├── css/
│   └── style.css                       # Custom CSS + hover + responsive
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
└── README.md                           # Tài liệu hướng dẫn
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex25/index.html` (cần kết nối mạng để tải CDN Bootstrap).

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex25` trong VS Code.
2. Nhấp chuột phải vào `index.html` → **Open with Live Server**.

## 5. Thông tin sinh viên & Ảnh chụp màn hình

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

![Vịnh Hạ Long](./images/1-vinh-ha-long.jpg)

![Giao diện bài tập trên desktop](./screenshots/preview.png)

![Giao diện bài tập trên màn hình 390px](./screenshots/preview-mobile.png)

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex25/screenshots/`.
