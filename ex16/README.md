# Bài 16 – Danh sách việc cần làm (To-Do List)

## 1. Giới thiệu

Bài tập xây dựng ứng dụng **danh sách việc cần làm** bằng JavaScript: người dùng nhập tên công việc mới, đánh dấu hoàn thành bằng cách bấm vào dòng, xoá việc bằng nút "Xoá" và theo dõi số việc chưa hoàn thành ở chân danh sách.

Các kỹ thuật HTML/CSS/JS đã áp dụng:

- **HTML5:** `<article class="ung-dung">`, `<header>` tiêu đề, form nhập `.thanh-nhap` (`input` + nút `submit`), `<ul id="danh-sach-viec">` rỗng và dòng thống kê `<div id="thong-ke">`.
- **CSS3:**
  - Ứng dụng rộng `600px`, bo góc `12px`, `box-shadow`; header tím `#6d28d9`, chữ trắng.
  - Thanh nhập Flexbox; input căn giãn (`flex: 1`), trạng thái `:focus` đổi viền tím.
  - Mỗi việc là Flexbox `space-between`; ô kiểm vuông `.o-kiem` bo góc `5px`; trạng thái hoàn thành `li.done`: ô kiểm tô tím, chữ gạch ngang màu xám.
  - Nút xoá nền hồng nhạt `#fde2e2`, chữ đỏ `#b91c1c`, có `:hover`.
- **JavaScript:**
  - Mảng trạng thái `danhSachViec` (mỗi việc gồm `id`, `ten`, `done`) khởi tạo 3 việc mẫu.
  - `hienThi()` kết xuất danh sách bằng `document.createElement` (tránh chèn HTML thô), gắn `data-index`; `capNhatThongKe()` đếm việc chưa xong bằng `filter().length`.
  - **Uỷ quyền sự kiện** trên `<ul>`: xác định `li` gần nhất, xử lý nút xoá (`splice`) hoặc đảo trạng thái `done`.
  - `submit` của form thêm việc mới với `id` tự tăng, xoá trống ô nhập và giữ focus.

## 2. Cấu trúc thư mục

```
ex16/
├── index.html      # Giao diện ứng dụng to-do: header, form nhập, danh sách, thống kê
├── css/
│   └── style.css   # Thẻ 600px, chủ đề tím, trạng thái done, nút xoá
├── js/
│   └── script.js   # Quản lý mảng công việc, kết xuất DOM, thêm/xoá/hoàn thành
└── README.md       # Tài liệu mô tả bài tập (tệp này)
```

## 3. Cách chạy

**Cách 1 – Mở trực tiếp trên trình duyệt:** nhấp đúp vào `ex16/index.html` hoặc kéo thả tệp vào Chrome/Edge/Firefox.

**Cách 2 – Chạy qua VS Code Live Server:**

1. Cài tiện ích **Live Server** trong VS Code.
2. Mở thư mục `ex16` trong VS Code.
3. Nhấp chuột phải vào `index.html` → **Open with Live Server**.
4. Thử thêm việc mới, bấm vào dòng để đánh dấu hoàn thành, bấm "Xoá" và quan sát dòng thống kê cuối trang.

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

> Ảnh chụp bằng Chrome ở hai độ rộng 1280px (desktop) và 390px (mobile); file gốc nằm trong `ex16/screenshots/`.
