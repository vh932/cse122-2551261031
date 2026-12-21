# Bài 11 – Thư viện ảnh Việt Nam

## 1. Giới thiệu

Bài tập xây dựng **thư viện ảnh tối màu** trưng bày 6 danh thắng tiêu biểu của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) dưới dạng lưới 3 cột × 2 hàng, minh họa cặp thẻ `<figure>` / `<figcaption>`.

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** `<main class="thu-vien">`, `<header>`, 6 thẻ `<figure>` chứa `<img alt>` và `<figcaption>` đánh số "Hình 1..6".
- **CSS3:**
  - Nền tối `#0f172a`, chữ sáng `#e2e8f0`, font hệ thống.
  - **CSS Grid** `.luoi-anh { grid-template-columns: repeat(3, 1fr); gap: 18px; }`.
  - Ảnh đồng nhất kích thước `height: 170px` + `object-fit: cover`, bo góc khung `10px`.
  - Hiệu ứng `:hover`: nâng thẻ `translateY(-2px)` và tăng `box-shadow` với `transition`.
  - **Responsive 2 mốc:** `@media (max-width: 768px)` còn 2 cột; `@media (max-width: 480px)` còn 1 cột.

## 2. Cấu trúc thư mục

```
ex11/
├── index.html              # Trang thư viện ảnh 6 danh thắng
├── css/
│   └── style.css           # Nền tối, Grid 3 cột, hover nâng thẻ, responsive
├── images/
│   ├── 1-vinh-ha-long.jpg  # Ảnh Vịnh Hạ Long
│   ├── 2-son-doong.jpg     # Ảnh Hang Sơn Đoòng
│   ├── 3-thac-ban-gioc.jpg # Ảnh Thác Bản Giốc
│   ├── 4-fansipan.jpg      # Ảnh Fansipan
│   ├── 5-mekong.jpg        # Ảnh Đồng bằng sông Cửu Long
│   └── 6-phong-nha.jpg     # Ảnh Động Phong Nha
└── README.md               # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex11/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex11` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Di chuột lên ảnh để xem hiệu ứng hover và thu hẹp cửa sổ để kiểm tra lưới responsive.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex11/screenshots/`.
