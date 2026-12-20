# Bài 01 – Trang thơ "Bốn mùa"

## 1. Giới thiệu

Bài tập thực hành HTML/CSS cơ bản xây dựng một trang thơ tĩnh mang tên **"BỐN MÙA"** với bố cục khung thơ cố định rộng `640px`, căn giữa màn hình bằng Flexbox (`display: flex`, `justify-content: center`, `align-items: center`).

Các kỹ thuật đã áp dụng:

- **HTML5:** thẻ ngữ nghĩa `<article class="khung-tho">`, tiêu đề `<h1>`, các đoạn thơ `<p>` kèm thẻ xuống dòng `<br>` và đường kẻ phân cách `<hr>`.
- **CSS3:**
  - Biến CSS (`:root`) quản lý bảng màu: nền khung `#FFFDE7`, nền tiêu đề `#FFD9E6`, chữ đỏ `#D40000`, chữ xanh `#0033CC`, viền xám `#9E9E9E`.
  - Lớp `.kho-xanh` và `.kho-do` đổi màu từng khổ thơ.
  - Chữ nghiêng, giãn dòng `line-height: 1.7`, căn giữa toàn bộ nội dung; tiêu đề in hoa, in đậm.
  - Đường kẻ `<hr>` rút gọn còn 55% chiều rộng và căn giữa bằng `margin: auto`.

## 2. Cấu trúc thư mục

```
ex01/
├── index.html      # Trang HTML chính chứa khung thơ "Bốn mùa"
├── css/
│   └── style.css   # Định dạng khung thơ 640px, bảng màu và kiểu chữ
└── README.md       # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào tệp `index.html` (hoặc kéo thả tệp vào cửa sổ Chrome, Edge, Firefox). Trang được hiển thị ngay tại địa chỉ `file:///.../ex01/index.html`.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** từ Extension Marketplace trong VS Code.
2. Mở thư mục `ex01` trong VS Code.
3. Nhấp chuột phải vào `index.html` → chọn **Open with Live Server**.
4. Trang tự động mở tại `http://127.0.0.1:5500/` và tự tải lại khi lưu tệp.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex01/screenshots/`.
