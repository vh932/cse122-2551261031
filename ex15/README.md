# Bài 15 – Máy tính bỏ túi đơn giản

## 1. Giới thiệu

Bài tập xây dựng **máy tính bỏ túi** bằng HTML/CSS/JavaScript thuần với màn hình LED xanh (hiển thị biểu thức và kết quả), bàn phím 4×5 gồm các nút số, toán tử `+ - × ÷ %`, ngoặc `()`, nút `C` xoá hết và nút `=` tính kết quả. Hỗ trợ cả thao tác chuột và bàn phím vật lý.

Các kỹ thuật HTML/CSS/JS đã áp dụng:

- **HTML5:** khung `.may-tinh`, màn hình `.man-hinh` (hai lớp `phep-tinh` / `ket-qua`), bàn phím `#ban-phim` gồm các `<button>` mang `data-action` / `data-value`.
- **CSS3:**
  - Máy tính rộng `320px`, nền tối `#111827`, bo góc `16px`, `box-shadow` lớn; màn hình nền xanh đen `#022c22`, chữ xanh lá `#4ade80`, font monospace.
  - Bàn phím **CSS Grid 4 cột** `repeat(4, 1fr)`, nút số `0` trải rộng 2 cột (`grid-column: span 2`).
  - Màu nút theo chức năng: số xám, phép tính xanh dương, xoá đỏ, bằng xanh lá; hiệu ứng `:hover` (`filter: brightness`) và `:active` (`scale(0.96)`).
- **JavaScript:**
  - Quản lý trạng thái `bieuThuc`, `vuaBang`, `ketQuaCuoi`; chèn số/dấu thập phân (chống nhập nhiều dấu `.`), thay toán tử liên tiếp, nút `()` tự động mở/đóng ngoặc.
  - `chuanHoa()` đổi `× → *`, `÷ → /`, `% → /100` và thêm phép nhân ẩn; chỉ chấp nhận ký tự hợp lệ trước khi tính bằng `new Function`, làm tròn 10 chữ số thập phân để tránh lỗi số thực.
  - Lắng nghe `click` trên bàn phím ảo và `keydown` trên bàn phím vật lý (0–9, `.`, `+ - * / %`, `( )`, `Enter/=/Escape/Backspace`).

## 2. Cấu trúc thư mục

```
ex15/
├── index.html      # Giao diện máy tính: màn hình + bàn phím nút bấm
├── css/
│   └── style.css   # Máy tính 320px, Grid 4 cột, màu nút, hiệu ứng bấm
├── js/
│   └── script.js   # Xử lý biểu thức, tính toán, sự kiện chuột và bàn phím
└── README.md       # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex15/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex15` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Thử tính `(2+3)×4`, `50%`, nhập liên tiếp toán tử hoặc dùng bàn phím để kiểm tra.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex15/screenshots/`.
