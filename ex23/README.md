# Bài 23 – Thư viện ảnh với hiệu ứng Hover Zoom

## 1. Giới thiệu dự án

Bài tập xây dựng **Thư viện ảnh danh thắng Việt Nam** bằng HTML5 và CSS3 thuần (không dùng thư viện ngoài). Ảnh hiển thị dạng lưới, khi rê chuột sẽ phóng to và hiện lớp phủ chú thích tên địa danh.

## 2. Tính năng chính

- Lưới ảnh CSS Grid 3 cột đều nhau (`repeat(3, 1fr)`), tối đa 1000px, căn giữa trang.
- Hiệu ứng **hover zoom** `transform: scale(1.12)` kết hợp `overflow: hidden` để cắt phần ảnh tràn khung.
- `transition: transform 0.4s ease` đặt ở **base selector** `.o-anh img` (không đặt trong `:hover`) nên hiệu ứng chạy mượt cả khi vào lẫn khi rời chuột.
- Lớp phủ chú thích `.lop-phu` dùng `position: absolute` + gradient đen mờ ở đáy ảnh.
- Thẻ `<figure>` / `<figcaption>` đúng ngữ nghĩa HTML5 cho từng địa danh.
- Bộ 6 ảnh danh thắng: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha.
- Responsive 3 mức: ≤ 900px (2 cột), ≤ 600px (1 cột), ≤ 480px (giảm padding, cỡ chữ, chiều cao ảnh).
- `box-sizing: border-box` toàn cục qua reset `*`.

## 3. Cấu trúc thư mục

```text
ex23/
├── index.html                                  # Khung trang + lưới 6 ảnh
├── css/
│   └── style.css                               # Grid, hover zoom, responsive
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-hang-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-dong-bang-song-cuu-long.jpg
│   └── 6-phong-nha.jpg
└── README.md                                   # Tài liệu hướng dẫn
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex23/index.html`.

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex23` trong VS Code.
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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex23/screenshots/`.
