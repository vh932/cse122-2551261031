# Bài 14 – 6 kỳ quan thiên nhiên Việt Nam

## 1. Giới thiệu

Bài tập xây dựng trang giới thiệu **6 kỳ quan thiên nhiên Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha). Toàn bộ danh sách thẻ được **kết xuất từ mảng dữ liệu JavaScript** vào lưới 3 cột (thay vì viết cứng HTML).

Các kỹ thuật HTML/CSS/JS đã áp dụng:

- **HTML5:** khung `.khung-trang`, `<header><h1>`, đoạn dẫn nhập `.dan-nhap`, vùng chứa rỗng `<div id="danh-sach-ky-quan">` để JS đổ nội dung.
- **CSS3:**
  - Khung trang trắng rộng tối đa `1040px`, viền và đổ bóng nhẹ; header nền xanh `#2E7D32`, chữ vàng `#FFEB3B`.
  - **CSS Grid** `repeat(3, 1fr)` với `gap: 22px`; thẻ `.the` bo góc, ảnh cao `150px` + `object-fit: cover`.
  - Hiệu ứng `:hover` nâng thẻ `translateY(-2px)` kèm bóng đổ với `transition`.
  - **Responsive 3 mốc:** dưới `768px` còn 2 cột, dưới `520px` còn 1 cột, dưới `480px` khung `width: 100%` kèm giảm padding trang, cỡ chữ tiêu đề và khối nội dung thẻ.
- **JavaScript:**
  - Mảng đối tượng `kyQuanVietNam` gồm `ten`, `anh`, `moTa` cho 6 kỳ quan.
  - `hienThiKyQuan()` dùng `Array.map()` tạo chuỗi `<article class="the">` kèm số thứ tự và gán vào `innerHTML`; chạy khi `DOMContentLoaded`.

## 2. Cấu trúc thư mục

```
ex14/
├── index.html              # Khung trang và vùng chứa danh sách kỳ quan
├── css/
│   └── style.css           # Khung 1040px, Grid 3 cột, hover, responsive
├── js/
│   └── script.js           # Mảng dữ liệu 6 kỳ quan và hàm kết xuất thẻ
├── images/
│   ├── 1-vinh-ha-long.jpg  # Ảnh Vịnh Hạ Long
│   ├── 2-son-doong.jpg     # Ảnh Hang Sơn Đoòng
│   ├── 3-thac-ban-gioc.jpg # Ảnh Thác Bản Giốc
│   ├── 4-fansipan.jpg      # Ảnh Fansipan
│   ├── 5-mekong.jpg        # Ảnh Đồng bằng sông Cửu Long
│   └── 6-phong-nha.jpg     # Ảnh Động Phong Nha
├── generate_images.py      # Script Python hỗ trợ tạo/chuẩn bị ảnh cho bài tập
└── README.md               # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex14/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex14` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Di chuột lên thẻ để xem hiệu ứng hover và thu hẹp cửa sổ để kiểm tra lưới responsive.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex14/screenshots/`.
