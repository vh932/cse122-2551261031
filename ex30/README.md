# Bài 30 – Bảng điều khiển quản trị (Bootstrap 6 Admin Dashboard)

## 1. Giới thiệu

Bài tập xây dựng trang **Bảng điều khiển quản trị (CSE.TLU Admin)** bằng **Bootstrap 6.0.0-alpha.2** (nạp qua CDN, JS dạng ES `module`) và CSS tùy chỉnh tận dụng kiến trúc `@layer`:

- Khung toàn màn hình `.container-fluid.px-0` > `.row.g-0.min-vh-100` giúp sidebar dính sát vùng nội dung chính.
- Thanh điều hướng bên trái (`aside.sidebar`) rộng cố định `230px`, dùng `.bg-inverse` và `.fg-white` thay cho `.bg-dark` / `.text-white`.
- Menu dọc dùng `.nav.flex-column.gap-1`, mỗi mục có `.nav-link.w-100.justify-content-start` để căn trái đầy đủ chiều ngang cột; các mục phụ dùng `.fg-white.fg-opacity-50`.
- Hàng 4 thẻ chỉ số thống kê (KPI Cards) dùng lưới responsive `row g-5` với `4 × md:col-3`, thanh tiến độ tùy chỉnh qua biến `--bs-progress-height: 6px;`.
- Nút thao tác dùng `.btn-solid.theme-primary.btn-sm`; khối **Tiến độ theo chương** dùng `.list-group.list-group-flush` kèm huy hiệu `.badge.theme-*`.

## 2. Cấu trúc thư mục

```text
ex30/
├── index.html          # Giao diện Admin Dashboard, KPI Cards & Tiến độ theo chương
├── css/
│   └── style.css       # Độ rộng cố định sidebar (230px) & chiều cao thanh progress (6px)
└── README.md           # Tài liệu hướng dẫn
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:**
Nhấp đúp vào tệp `ex30/index.html` (cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr).

**Cách 2 – Chạy bằng VS Code Live Server:**
1. Mở thư mục `ex30` trong VS Code.
2. Nhấp chuột phải vào `index.html` → chọn **Open with Live Server**.

## 4. Tác giả

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

## 5. Ảnh chụp giao diện

> Ghi chú: Bài tập này không sử dụng ảnh ngoài. Chụp màn hình trình duyệt khi mở `ex30/index.html` và lưu tại `ex30/screenshots/preview.png` để đính kèm báo cáo.

## 5. Ảnh chụp màn hình

> Chỗ giữ chỗ — hãy chụp ảnh thực tế lưu vào `screenshots/desktop.png` (`1280px`) và `screenshots/mobile.png` (`390px`).

- Desktop (1280px): `screenshots/desktop.png`
- Mobile (390px): `screenshots/mobile.png`