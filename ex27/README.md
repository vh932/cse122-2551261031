# Bài 27 – Danh lam thắng cảnh Việt Nam (Bootstrap 6 Dialog & Accordion)

## 1. Giới thiệu dự án

Bài tập dựng **trang danh lam thắng cảnh** bằng Bootstrap 6.0.0-alpha.2, sử dụng lưới thẻ responsive, hộp thoại `<dialog>` và accordion dựng trên thẻ `<details>` để hiển thị thông tin tour.

## 2. Tính năng chính

- Bootstrap 6 alpha nạp qua jsDelivr CDN với `script type="module"`.
- Lưới thẻ responsive: `sm:col-6 lg:col-4` → 1 cột trên mobile, 2 cột từ `sm`, 3 cột từ `lg`.
- Mỗi thẻ `card h-100 shadow-sm` gồm ảnh `card-img-top`, tiêu đề, mô tả và nút "Chi tiết" `w-100`.
- **Dialog Bootstrap 6**: nút mang `data-bs-toggle="dialog"` + `data-bs-target="#md"`, đóng bằng `data-bs-dismiss="dialog"`.
- JavaScript thuần lắng nghe sự kiện `show.bs.dialog`, đọc `data-title` / `data-info` từ nút vừa bấm để nạp nội dung vào `#mdTitle` / `#mdBody`.
- **Accordion** dựng trên `<details name="ac">` (accordion đơn, chỉ mở 1 mục), icon mũi tên SVG inline.
- Bộ 3 ảnh: Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha kèm lịch trình và giá vé tham khảo.
- Responsive `@media (max-width: 480px)` giảm chiều cao ảnh thẻ xuống 150px; `box-sizing: border-box` toàn cục.
- Không có khai báo `transition` đặt bên trong `:hover`.

## 3. Cấu trúc thư mục

```text
ex27/
├── index.html          # Lưới thẻ, accordion, dialog + script nạp nội dung
├── css/
│   └── style.css       # Custom CSS cho Bootstrap 6, responsive
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md           # Tài liệu hướng dẫn
```

## 4. Hướng dẫn chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex27/index.html` (cần kết nối mạng để tải CDN Bootstrap 6).

**Cách 2 – Chạy qua VS Code Live Server:**
1. Mở thư mục `ex27` trong VS Code.
2. Nhấp chuột phải vào `index.html` → **Open with Live Server**.

**Thử hộp thoại:** bấm "Chi tiết" trên bất kỳ thẻ nào → dialog hiện tên địa danh, lịch trình và giá vé; bấm "Đóng" hoặc phím Esc để đóng.

## 5. Thông tin sinh viên & Ảnh chụp màn hình

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

![Hang Sơn Đoòng](./images/2-son-doong.jpg)

![Giao diện bài tập trên desktop](./screenshots/preview.png)

![Giao diện bài tập trên màn hình 390px](./screenshots/preview-mobile.png)

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex27/screenshots/`.
