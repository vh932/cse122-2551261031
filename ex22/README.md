# Bài 22 – Chế độ Tối / Sáng (CSS Variables & JavaScript)

## 1. Giới thiệu dự án

Ứng dụng **Chuyển đổi giao diện Sáng / Tối** sử dụng CSS Variables (`:root`, `body.toi`) kết hợp JavaScript.

## 2. Tính năng chính

- Nút gạt (toggle switch) hình viên thuốc trượt mượt khi chuyển chế độ.
- Đổi toàn bộ bảng màu nền, thẻ, chữ, viền bằng CSS Variables.
- Chuyển màu mượt 2 chiều nhờ `transition` ở các base selector (`body`, `.cong-gat`, `.cham-tron`, `.the`).
- Thiết kế Responsive cho màn hình nhỏ (`@media (max-width: 480px)`).

## 3. Cấu trúc thư mục

```text
ex22/
├── index.html       # Giao diện trang và công tắc đổi theme
├── css/
│   └── style.css    # CSS Variables, toggle switch, responsive
├── js/
│   └── script.js    # Logic bật/tắt class .toi
└── README.md        # Tài liệu hướng dẫn sử dụng
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex22/index.html`.

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex22` trong VS Code.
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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex22/screenshots/`.
