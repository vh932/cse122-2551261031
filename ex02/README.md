# Bài 02 – Quảng cáo tour du lịch "Hành trình Trung Hoa"

## 1. Giới thiệu

Bài tập dựng trang quảng cáo tour du lịch Trung Hoa dạng một tấm **banner** lớn với tiêu đề trích dẫn "Bất đáo Trường Thành phi hảo hán..." và ba đoạn văn giới thiệu hành trình (Vạn Lý Trường Thành, Thập Tam Lăng, Cung Điện Mùa Hè, Thiên An Môn, Cố Cung, Thượng Hải, Hàng Châu).

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** `<article class="banner">`, `<h1>`, ảnh `<img class="anh-noi">` với thuộc tính `alt`, các đoạn `<p>`.
- **CSS3:**
  - Nền chuyển sắc vàng kim `linear-gradient(160deg, #C9A227, #A8861B)`, chữ trắng, đổ bóng `box-shadow`.
  - Ảnh minh họa **nổi bên phải** văn bản bằng `float: right` (rộng `260px`, viền trắng bo góc).
  - Tiêu đề căn giữa kèm `text-shadow`; đoạn văn `text-align: justify`, `line-height: 1.65`.
  - **Responsive 2 mốc:** `@media (max-width: 600px)` ảnh bỏ `float`, chuyển sang khối căn giữa, giảm padding banner; `@media (max-width: 480px)` banner chiếm `width: 100%`, giảm cỡ chữ `h1` và margin trang.

## 2. Cấu trúc thư mục

```
ex02/
├── index.html            # Trang quảng cáo tour "Hành trình Trung Hoa"
├── css/
│   └── style.css         # Banner gradient vàng, ảnh float phải, responsive
├── images/
│   └── greatwall.jpg     # Ảnh minh họa Vạn Lý Trường Thành
└── README.md             # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex02/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox; nội dung và ảnh trong thư mục `images/` được tải cục bộ.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex02` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Trang mở tại `http://127.0.0.1:5500/`; thu hẹp cửa sổ dưới 600px để xem bố cục ảnh chuyển sang căn giữa.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex02/screenshots/`.
