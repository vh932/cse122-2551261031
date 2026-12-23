# Bài 29 – Bảng kết quả học tập (Bootstrap 6 Table & Pagination)

## 1. Giới thiệu

Bài tập xây dựng trang **Bảng kết quả học tập** bằng **Bootstrap 6.0.0-alpha.2** (nạp qua CDN, JS dạng ES `module`) kết hợp JavaScript tương tác và CSS tùy chỉnh:

- Bố cục khung thẻ gọn gàng: `.bg-1` > `.container` > `.card.shadow-sm` > `.card-body.p-7`.
- Thanh tiêu đề kèm huy hiệu học kỳ sử dụng `.badge.badge-lg.theme-primary` theo chuẩn Bootstrap 6.
- Bảng dữ liệu đáp ứng (`.table-responsive`) tự cuộn ngang trên màn hình nhỏ (như `375px`), dùng `.table.table-striped.table-hover.align-middle`.
- Phần đầu bảng sử dụng `<thead data-bs-theme="dark">` thay cho `.table-dark` đã bị loại bỏ ở v6.
- Huy hiệu trạng thái dùng `.badge.theme-success` (`Đạt`) và `.badge.theme-warning` (`Thi lại`).
- Thanh phân trang `.pagination` tích hợp đoạn `<script type="module">` chuyển đổi `.active`, `aria-current="page"` và bật/tắt `.disabled` cho nút `Trước` / `Sau`.

## 2. Cấu trúc thư mục

```text
ex29/
├── index.html          # Bảng dữ liệu sinh viên, phân trang & script tương tác
├── css/
│   └── style.css       # Giới hạn max-width container & căn chỉnh ô bảng
└── README.md           # Tài liệu hướng dẫn
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:**
Nhấp đúp vào tệp `ex29/index.html` (cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr).

**Cách 2 – Chạy bằng VS Code Live Server:**
1. Mở thư mục `ex29` trong VS Code.
2. Nhấp chuột phải vào `index.html` → chọn **Open with Live Server**.

## 4. Tác giả

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |

## 5. Ảnh chụp giao diện

> Ghi chú: Bài tập này không sử dụng ảnh ngoài. Chụp màn hình trình duyệt khi mở `ex29/index.html` và lưu tại `ex29/screenshots/preview.png` để đính kèm báo cáo.

## 5. Ảnh chụp màn hình

> Chỗ giữ chỗ — hãy chụp ảnh thực tế lưu vào `screenshots/desktop.png` (`1280px`) và `screenshots/mobile.png` (`390px`).

- Desktop (1280px): `screenshots/desktop.png`
- Mobile (390px): `screenshots/mobile.png`