# Bài 06 – Các món ngon Hà Nội

## 1. Giới thiệu

Bài tập xây dựng trang liệt kê **8 món ngon Hà Nội** gồm ảnh minh họa bên trái và bảng danh sách món ăn (STT – Tên món ăn) bên phải, tận dụng bố cục CSS Grid 2 cột.

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** bảng ngữ nghĩa đầy đủ `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`; ảnh `<img src="images/Bat.gif">` có `alt`.
- **CSS3:**
  - Bố cục `.bo-cuc { display: grid; grid-template-columns: 220px 1fr; gap: 24px; }`, giới hạn `max-width: 850px` và canh giữa.
  - Nền trang kem `#FAF3E0`; tiêu đề màu cam đậm `#E65100`, căn giữa.
  - Bảng nền trắng, `border-collapse: collapse`, `box-shadow` nhẹ; hàng tiêu đề nền cam chữ trắng.
  - Cột STT rộng `60px`, căn giữa (`:first-child`); đường kẻ dưới `#E0D6C2`.
  - **Sọc ngựa vằn**: `tbody tr:nth-child(even)` nền `#FDF8EF`; bỏ viền hàng cuối `:last-child`.

## 2. Cấu trúc thư mục

```
ex06/
├── index.html          # Trang "Các món ngon Hà Nội" với bảng 8 món ăn
├── css/
│   └── style.css       # Grid ảnh + bảng, màu cam, sọc ngựa vằn
├── images/
│   └── Bat.gif         # Ảnh minh họa (GIF động)
└── README.md           # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex06/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex06` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Trang mở tại `http://127.0.0.1:5500/` và tự làm mới khi lưu.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex06/screenshots/`.
