# Bài 05 – Công ty Hoa tươi Nhân Ái

## 1. Giới thiệu

Bài tập xây dựng trang giới thiệu **Công ty Hoa tươi Nhân Ái** với bố cục **2 cột** bằng CSS Grid: cột trái là ảnh minh họa hoa hồng (`images/Rose.gif`), cột phải gồm phần "1. Giới thiệu", "2. Liên hệ" và dòng bản quyền.

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** khung `.page-wrapper`, tiêu đề `<h1 class="page-title">`, danh sách không thứ tự `<ul>` dùng hai kiểu ký hiệu (`list-style-type: square` và `circle`), ký tự `&copy;` cho bản quyền.
- **CSS3:**
  - Reset `box-sizing: border-box`, font chữ `Times New Roman`.
  - Lưới 2 cột `.two-col-layout { display: grid; grid-template-columns: 220px 1fr; gap: 24px; }`.
  - Tiêu đề màu hồng đậm `#C2185B`, căn giữa.
  - Nhãn mục `.section-badge` nền hồng nhạt `#FFC0CB`, in đậm, dạng `inline-block` có padding.
  - Ảnh `max-width: 100%`, `height: auto`; danh sách giãn dòng `1.9`, thụt lề `28px`.
  - Dòng bản quyền màu xanh liên kết `#0000EE`, gạch chân, căn giữa.

## 2. Cấu trúc thư mục

```
ex05/
├── index.html          # Trang giới thiệu Công ty Hoa tươi Nhân Ái
├── css/
│   └── style.css       # Bố cục Grid 2 cột, nhãn mục hồng, danh sách
├── images/
│   └── Rose.gif        # Ảnh minh họa hoa hồng
└── README.md           # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex05/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex05` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Trang mở tại địa chỉ `http://127.0.0.1:5500/` và tự tải lại khi lưu tệp.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex05/screenshots/`.
