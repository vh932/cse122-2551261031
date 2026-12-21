# Lập trình ứng dụng Web (CSE122) – Tổng hợp bài tập

Repository tập hợp **27 bài tập lập trình web phía client** (HTML5 – CSS3 – JavaScript thuần – Bootstrap) thực hiện trong học phần *Lập trình ứng dụng Web*, Trường Đại học Thủy lợi. Mỗi bài nằm trong một thư mục riêng (`ex01` … `ex27`), có `README.md` mô tả chi tiết, mã nguồn chạy trực tiếp trên trình duyệt và ảnh chụp màn hình đính kèm.

## 1. Giới thiệu dự án

- **Học phần:** CSE122 – Lập trình ứng dụng Web
- **Giảng viên phụ trách:** Bộ môn CNTT, Trường Đại học Thủy lợi (TLU)
- **Phạm vi:** 27 bài thực hành tăng dần độ khó, từ bố cục HTML/CSS tĩnh, biểu mẫu, thư viện ảnh, đến ứng dụng JavaScript (máy tính, to-do, đồng hồ, lịch) và các trang dựng bằng Bootstrap 5 / Bootstrap 6.
- **Định hướng kỹ thuật:** HTML ngữ nghĩa (semantic), CSS Grid/Flexbox, CSS Variables, media query responsive, JavaScript thuần (không framework), tối ưu trải nghiệm chuyển động bằng `transition` khai báo ở selector gốc.

## 2. Tính năng chính (áp dụng cho toàn bộ repository)

| Nhóm | Nội dung |
| --- | --- |
| Bố cục | CSS Grid, Flexbox, `grid-template-areas`, thẻ ngữ nghĩa HTML5 (`header`, `nav`, `main`, `aside`, `figure`) |
| Responsive | Mỗi bài có ≥ 1 media query; tất cả đều có mốc `@media (max-width: 480px)` xử lý màn hình rất nhỏ |
| Tương tác | `transition` đặt ở selector gốc để hiệu ứng chạy mượt cả khi hover lẫn khi rời hover |
| JavaScript | Render danh sách từ mảng dữ liệu, validation biểu mẫu, DOM API, `setInterval`, `dialog` |
| Framework | Bootstrap 5.3.9 (có SRI) và Bootstrap 6.0.0-alpha.2 cho các bài ex25 – ex27 |
| Tài liệu | `README.md` riêng cho từng bài (5 mục chuẩn) và file này làm mục lục tổng hợp |
| Ảnh minh họa | `exNN/screenshots/preview.png` (desktop 1280×900) và `preview-mobile.png` (390×844) |

## 3. Cấu trúc thư mục & danh sách bài tập

```
ptudweb/
├── README.md          # file bạn đang đọc – mục lục tổng hợp
├── .gitignore
└── ex01 … ex27/       # mỗi bài: index.html, css/, js/, images/, screenshots/, README.md
```

| Thư mục | Tên bài | Công nghệ chính |
| --- | --- | --- |
| [ex01](ex01/README.md) | Trang thơ "Bốn mùa" | HTML, CSS, Flexbox |
| [ex02](ex02/README.md) | Quảng cáo tour "Hành trình Trung Hoa" | HTML, CSS |
| [ex03](ex03/README.md) | Vịnh Hạ Long – kỳ quan thiên nhiên | HTML, CSS, gradient |
| [ex04](ex04/README.md) | Đà Nẵng – thành phố đáng sống | HTML, CSS |
| [ex05](ex05/README.md) | Công ty Hoa tươi Nhân Ái | HTML, CSS Grid |
| [ex06](ex06/README.md) | Các món ngon Hà Nội | HTML, CSS Grid, table |
| [ex07](ex07/README.md) | Trang khuyến mãi Double Rich | HTML, CSS |
| [ex08](ex08/README.md) | Ai? Cái gì? Ở đâu? | HTML, CSS, neo nội bộ |
| [ex09](ex09/README.md) | CV Online | HTML, CSS, SVG icon |
| [ex10](ex10/README.md) | Biểu mẫu liên hệ | HTML, CSS form |
| [ex11](ex11/README.md) | Thư viện ảnh Việt Nam | HTML, CSS Grid, `figure` |
| [ex12](ex12/README.md) | In lịch tờ Ngày – Tháng – Năm | HTML, CSS, JavaScript |
| [ex13](ex13/README.md) | Đồng hồ số điện tử thời gian thực | HTML, CSS, JavaScript |
| [ex14](ex14/README.md) | 6 kỳ quan thiên nhiên Việt Nam | JavaScript render từ mảng |
| [ex15](ex15/README.md) | Máy tính bỏ túi | HTML, CSS, JavaScript |
| [ex16](ex16/README.md) | Danh sách việc cần làm | HTML, CSS, JavaScript |
| [ex17](ex17/README.md) | Đăng ký tài khoản có validation | HTML, CSS, JavaScript |
| [ex18](ex18/README.md) | Bông điên điển – món ngon mùa nước nổi | HTML5, CSS3 |
| [ex19](ex19/README.md) | Mũi Né – Huyền bí và quyến rũ | HTML5, CSS3 |
| [ex20](ex20/README.md) | Phòng thí nghiệm hiệu ứng ảnh | CSS3 Filter, SVG Filter, JS |
| [ex21](ex21/README.md) | Cổng thông tin 4 vùng | CSS Grid `grid-template-areas` |
| [ex22](ex22/README.md) | Chế độ Tối / Sáng | CSS Variables, JavaScript |
| [ex23](ex23/README.md) | Thư viện ảnh hover zoom | HTML5, CSS3 |
| [ex24](ex24/README.md) | Bảng giá khoá học (Pricing Table) | HTML5, CSS3 Grid |
| [ex25](ex25/README.md) | CSE.TLU Travel | Bootstrap 5.3.9 + CSS |
| [ex26](ex26/README.md) | Đăng ký Câu lạc bộ Lập trình Web | Bootstrap 6 + JavaScript |
| [ex27](ex27/README.md) | Danh lam thắng cảnh Việt Nam | Bootstrap 6 `dialog` + accordion |

## 4. Hướng dẫn chạy

Repository là mã nguồn tĩnh, **không cần cài đặt hay build**.

```bash
# 1. Nhân bản mã nguồn
git clone https://github.com/vh932/cse122-22551261031.git
cd cse122-22551261031

# 2. Mở trực tiếp một bài bất kỳ bằng trình duyệt
start ex01/index.html                     # Windows
open -a "Google Chrome" ex25/index.html   # macOS

# 3. (Tuỳ chọn) chạy local server để tải đầy đủ tài nguyên
python -m http.server 8080                # rồi truy cập http://localhost:8080/ex01/
```

Lưu ý: các bài `ex25` – `ex27` nạp Bootstrap qua CDN nên cần kết nối Internet; những bài còn lại chạy hoàn toàn ngoại tuyến.

## 5. Thông tin sinh viên & Ảnh chụp màn hình

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Nguyễn Việt Hoàng |
| Mã sinh viên | 2551261031 |
| Lớp | 67TTNT1 - Ngành Trí tuệ Nhân tạo và Khoa học Dữ liệu |
| Trường | Trường Đại học Thủy lợi (TLU) |
| Học kỳ | 2025 – 2026 |

Ảnh chụp màn hình minh hoạ (chụp bằng Chrome ở hai độ rộng 1280px và 390px):

| Desktop | Mobile (390px) |
| --- | --- |
| ![Thư viện ảnh Việt Nam – desktop](ex11/screenshots/preview.png) | ![Thư viện ảnh Việt Nam – mobile](ex11/screenshots/preview-mobile.png) |
| ![Bảng giá khoá học – desktop](ex24/screenshots/preview.png) | ![Bảng giá khoá học – mobile](ex24/screenshots/preview-mobile.png) |

Ảnh chụp đầy đủ của từng bài nằm tại `exNN/screenshots/preview.png` và `exNN/screenshots/preview-mobile.png`.
