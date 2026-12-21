# Bài 12 – In lịch tờ theo Ngày – Tháng – Năm

## 1. Giới thiệu

Bài tập xây dựng ứng dụng web **in lịch tờ** bằng HTML/CSS/JavaScript thuần: hiển thị tờ lịch bloc (Năm, Tháng, Ngày, Thứ) cùng lời chào theo giờ hệ thống; người dùng nhập Ngày/Tháng/Năm vào biểu mẫu và bấm "In lịch" để cập nhật tờ lịch ngay lập tức.

Các kỹ thuật HTML/CSS/JS đã áp dụng:

- **HTML5:** khung `main.khung-bai`, tờ lịch với các phần tử có `id` (`nam`, `thang`, `ngay`, `thu`), dòng lời chào, `<form>` gồm 3 `<input type="number">` có ràng buộc `min/max/required`.
- **CSS3:**
  - Khung chính rộng `420px`, nền trắng trong mờ, bo góc và đổ bóng; nền trang dùng `background-image: url('../images/Nen.gif')` lặp lại (`repeat`).
  - Màu chữ tờ lịch: năm/ngày đỏ `#C62828`, tháng xanh lá `#156500`, thứ xanh dương `#1565C0`.
  - Biểu mẫu Flexbox có viền xanh `#1565C0`; nút "In lịch" có trạng thái `:hover`.
- **JavaScript:**
  - `capNhatLoiChao()`: đổi lời chào sáng/chiều/tối theo `new Date().getHours()`.
  - `hienThiLich()`: tính thứ bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, viết hoa chữ đầu, **kiểm tra ngày hợp lệ** (chặn 31/02,...) bằng cách đối chiếu lại `getFullYear/getMonth/getDate`.
  - Chặn tải lại trang bằng `event.preventDefault()`, khởi tạo khi `DOMContentLoaded`.

## 2. Cấu trúc thư mục

```
ex12/
├── index.html      # Giao diện tờ lịch và biểu mẫu nhập ngày/tháng/năm
├── css/
│   └── style.css   # Khung 420px, màu tờ lịch, form Flexbox (tham chiếu ảnh nền ../images/Nen.gif)
├── js/
│   └── script.js   # Lời chào theo giờ, tính thứ, kiểm tra ngày hợp lệ
└── README.md       # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex12/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex12` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Nhập ngày/tháng/năm và bấm "In lịch"; thử ngày không tồn tại (31/02) để xem cảnh báo. Lưu ý: CSS tham chiếu ảnh nền `images/Nen.gif` — cần bổ sung ảnh này vào `ex12/images/` nếu muốn hiển thị nền trang trí.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex12/screenshots/`.
