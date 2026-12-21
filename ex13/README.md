# Bài 13 – Đồng hồ số điện tử thời gian thực

## 1. Giới thiệu

Bài tập xây dựng **đồng hồ số LED** hiển thị giờ:phút:giây theo thời gian thực bằng các ảnh GIF chữ số (`00.gif` → `09.gif`) và dấu hai chấm nhấp nháy (`haicham.gif`), kèm khung lời chào theo buổi (sáng/chiều/tối).

Các kỹ thuật HTML/CSS/JS đã áp dụng:

- **HTML5:** khung `.khung-dong-ho` gồm 8 thẻ `<img>` có `id` cho từng chữ số giờ/phút/giây và 2 ảnh dấu hai chấm; khung `.khung-chao` chứa `<p id="loi-chao">`.
- **CSS3:**
  - Nền trang `#F2F2F2`, căn giữa toàn trang bằng Flexbox theo cột.
  - Khung đồng hồ nền đen bo góc `12px`, `box-shadow`, các ảnh chữ số cao `90px`, `gap: 6px`.
  - Hiệu ứng nhấp nháy dấu hai chấm bằng `@keyframes blink` (đổi `opacity` 1 ↔ 0.2, chu kỳ `1s`, lặp vô hạn).
  - Lời chào màu đỏ `#C62828`, font Georgia, cỡ `32px`, trong thẻ trắng bo góc.
- **JavaScript:**
  - `duongDanAnh(chuSo)` sinh đường dẫn ảnh dạng `images/0X.gif`.
  - `capNhat()` tách hàng chục/hàng đơn vị của giờ, phút, giây bằng `Math.floor(x / 10)` và `x % 10`, gán vào `src` của ảnh; đổi lời chào theo giờ.
  - Chạy ngay khi `DOMContentLoaded` và lặp lại mỗi giây bằng `setInterval(capNhat, 1000)`.

## 2. Cấu trúc thư mục

```
ex13/
├── index.html          # Khung đồng hồ 8 ảnh số + khung lời chào
├── css/
│   └── style.css       # Khung LED đen, @keyframes blink, khung lời chào
├── js/
│   └── script.js       # Cập nhật ảnh chữ số theo thời gian thực mỗi giây
├── images/
│   ├── 00.gif ... 09.gif  # Bộ 10 ảnh GIF chữ số 0–9
│   └── haicham.gif        # Ảnh GIF dấu hai chấm nhấp nháy
├── generate_images.py  # Script Python tạo bộ ảnh GIF chữ số cho bài tập
└── README.md           # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex13/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex13` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Quan sát đồng hồ chạy đúng giờ hệ thống và lời chào đổi theo buổi.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex13/screenshots/`.
