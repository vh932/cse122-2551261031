# Bài 24 – Bảng giá khoá học (Pricing Table)

## 1. Giới thiệu dự án

Bài tập xây dựng **Bảng giá 3 gói dịch vụ** (Starter / Pro / Team) bằng HTML5 và CSS3 thuần, không sử dụng framework. Bố cục lưới 3 cột với gói "Phổ biến nhất" được làm nổi bật.

## 2. Tính năng chính

- Lưới CSS Grid 3 cột (`repeat(3, 1fr)`), `align-items: stretch` để 3 thẻ cao bằng nhau.
- Mỗi thẻ `.plan` dùng `display: flex; flex-direction: column`, danh sách quyền lợi `flex: 1` giúp nút luôn thẳng hàng đáy thẻ.
- Gói nổi bật `.plan.hot` viền đậm, nhấc cao hơn 10px và bóng mạnh hơn.
- Icon dấu tích `✓` cho mỗi quyền lợi tạo bằng pseudo-element `li::before` (không dùng ảnh).
- Hiệu ứng hover mượt 2 chiều: `transition` đặt ở **base selector** `.plan` và `.nut`, phần `:hover` chỉ khai báo `transform` / `box-shadow` / `background`.
- Badge trạng thái bo tròn `border-radius: 999px`, giá tiền nhấn màu tím chàm `#4f46e5`.
- Responsive: ≤ 768px về 1 cột và bỏ hiệu ứng nhấc thẻ, ≤ 480px giảm padding và cỡ chữ.
- `box-sizing: border-box` toàn cục qua reset `*`.

## 3. Cấu trúc thư mục

```text
ex24/
├── index.html          # Khung trang + 3 gói dịch vụ
├── css/
│   └── style.css       # Grid pricing, hover, responsive
└── README.md           # Tài liệu hướng dẫn
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex24/index.html`.

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex24` trong VS Code.
2. Nhấp chuột phải vào `index.html` → **Open with Live Server**.

## 5. Thông tin sinh viên & Ảnh chụp màn hình

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

![Giao diện bài tập trên desktop](./screenshots/preview.png)

![Giao diện bài tập trên màn hình 390px](./screenshots/preview-mobile.png)

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex24/screenshots/`.
