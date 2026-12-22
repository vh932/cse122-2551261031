# Bài 28 – Khám phá điểm đến (Bootstrap 6 Carousel & Tabs)

## 1. Giới thiệu

Bài tập xây dựng trang **Khám phá điểm đến** sử dụng **Bootstrap 6.0.0-alpha.2** (nạp qua CDN, JS dạng ES `module`) kết hợp CSS tùy chỉnh riêng:

- Trình chiếu ảnh **Carousel** (`carousel-overlay`, `data-bs-autoplay="true"`) gồm 3 địa danh nổi tiếng Việt Nam: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc.
- Hộp chú thích tự dựng bằng tiện ích vị trí (`position-relative` trên `.carousel-item`, `position-absolute`, `bottom-0`, `start-50`, `translate-middle-x`) vì Bootstrap 6 đã bỏ `.carousel-caption`.
- Hàng điều khiển phủ trên ảnh (`.carousel-overlay-controls`) gồm nút Trước/Tiếp (`btn-icon btn-subtle theme-secondary`) và thanh chỉ mục (`.carousel-indicators`).
- **Nav Pills & Tabs** căn giữa (`d-flex justify-content-center`), dùng chung `data-bs-toggle="tab"` và bỏ `.fade` trên `.tab-pane` theo chuẩn Bootstrap 6.
- Sử dụng thang khoảng cách `0–12` (`mt-9`, `p-7`, `mb-12`) và biến màu mới (`.bg-1`, `.fg-primary`, `.fg-white`).

## 2. Cấu trúc thư mục

```text
ex28/
├── index.html                  # Giao diện Carousel & Nav Pills/Tabs
├── css/
│   └── style.css               # Giới hạn max-width container & chiều cao ảnh carousel
├── images/
│   ├── 1-vinh-ha-long.jpg      # Ảnh Vịnh Hạ Long
│   ├── 2-son-doong.jpg         # Ảnh Hang Sơn Đoòng
│   └── 3-thac-ban-gioc.jpg     # Ảnh Thác Bản Giốc
└── README.md                   # Tài liệu hướng dẫn
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:**
Nhấp đúp vào tệp `ex28/index.html` (cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr).

**Cách 2 – Chạy bằng VS Code Live Server:**
1. Mở thư mục `ex28` trong VS Code.
2. Nhấp chuột phải vào `index.html` → chọn **Open with Live Server**.

## 4. Tác giả

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

## 5. Ảnh chụp giao diện

![Vịnh Hạ Long](./images/1-vinh-ha-long.jpg)
![Hang Sơn Đoòng](./images/2-son-doong.jpg)
![Thác Bản Giốc](./images/3-thac-ban-gioc.jpg)

> Ghi chú: có thể bổ sung ảnh chụp toàn trang (Carousel + Tabs) tại `ex28/screenshots/preview.png`.

## 5. Ảnh chụp màn hình

> Chỗ giữ chỗ — hãy chụp ảnh thực tế lưu vào `screenshots/desktop.png` (`1280px`) và `screenshots/mobile.png` (`390px`).

- Desktop (1280px): `screenshots/desktop.png`
- Mobile (390px): `screenshots/mobile.png`