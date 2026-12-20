# Bài 10 – Biểu mẫu liên hệ

## 1. Giới thiệu

Bài tập xây dựng **form liên hệ** hoàn chỉnh trong khung thẻ bo góc: phần đầu thẻ nền xanh teal với tiêu đề và lời nhắn phản hồi trong 24 giờ; phần thân gồm các hàng nhập liệu 2 cột (Họ và tên, Email, Số điện thoại, Chủ đề), vùng nội dung `<textarea>`, hộp kiểm xác nhận và 2 nút "Gửi liên hệ" / "Nhập lại".

Các kỹ thuật HTML/CSS đã áp dụng:

- **HTML5:** `<form action="#" method="post">`, `<label for>`, các loại `<input>` (`text`, `email`, `tel`, `checkbox`), `<select>`/`<option>`, `<textarea>`, `<button type="submit|reset">`, thuộc tính `required` và giá trị mặc định.
- **CSS3:**
  - Thẻ form rộng tối đa `660px`, `box-shadow`, bo góc `12px`, `overflow: hidden`.
  - **Grid 2 cột** `.dong-2-cot { grid-template-columns: 1fr 1fr; gap: 16px; }` cho hai hàng nhập liệu đầu.
  - Trạng thái `:focus` đổi viền màu teal `#0f766e` kèm `box-shadow` quầng sáng.
  - `accent-color` cho checkbox; nút có `transition` và `:hover` đổi màu nền.
  - **Responsive 2 mốc:** `@media (max-width: 576px)` các hàng 2 cột gộp về 1 cột; `@media (max-width: 480px)` form `width: 100%`, `input/select/textarea/button` chiếm toàn bộ chiều rộng, nhóm nút xếp dọc.

## 2. Cấu trúc thư mục

```
ex10/
├── index.html      # Trang biểu mẫu liên hệ
├── css/
│   └── style.css   # Thẻ form, Grid 2 cột, focus teal, nút bấm, responsive
└── README.md       # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex10/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex10` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Thử nhập liệu, bấm "Nhập lại" và thu hẹp cửa sổ dưới 576px để kiểm tra responsive.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex10/screenshots/`.
