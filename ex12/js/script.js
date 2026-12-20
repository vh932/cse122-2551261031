// Lấy các phần tử cần dùng
const elNam = document.getElementById('nam');
const elThang = document.getElementById('thang');
const elNgay = document.getElementById('ngay');
const elThu = document.getElementById('thu');
const elChao = document.getElementById('loi-chao');
const formLich = document.getElementById('form-lich');
const inNgay = document.getElementById('in-ngay');
const inThang = document.getElementById('in-thang');
const inNam = document.getElementById('in-nam');

// Hiển thị lời chào theo giờ hệ thống
function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao;
  if (gio < 12) {
    loiChao = 'Chào buổi sáng!';
  } else if (gio >= 12 && gio <= 17) {
    loiChao = 'Chào buổi chiều!';
  } else {
    loiChao = 'Chào buổi tối!';
  }
  elChao.textContent = loiChao;
}

// Viết hoa chữ cái đầu mỗi từ (ví dụ "thứ năm" -> "Thứ Năm")
function vietHoaChuDau(chuoi) {
  return chuoi
    .split(' ')
    .map(function (tu) {
      return tu.charAt(0).toUpperCase() + tu.slice(1);
    })
    .join(' ');
}

// Tính và hiển thị tờ lịch
function hienThiLich(day, month, year) {
  const date = new Date(year, month - 1, day);

  // Kiểm tra ngày hợp lệ (tránh JS tự nhảy sang tháng khác, ví dụ 31/02)
  const hopLe =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  if (!hopLe) {
    alert('Ngày không hợp lệ. Vui lòng kiểm tra lại ngày/tháng/năm.');
    return false;
  }

  const thu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);

  elNam.textContent = year;
  elThang.textContent = 'Tháng ' + month;
  elNgay.textContent = day;
  elThu.textContent = vietHoaChuDau(thu);

  return true;
}

// Đọc giá trị từ form và cập nhật tờ lịch
function capNhatTuForm() {
  const day = parseInt(inNgay.value, 10);
  const month = parseInt(inThang.value, 10);
  const year = parseInt(inNam.value, 10);

  if (isNaN(day) || isNaN(month) || isNaN(year)) {
    alert('Vui lòng nhập đầy đủ Ngày, Tháng và Năm.');
    return;
  }

  hienThiLich(day, month, year);
}

// Chặn tải lại trang và cập nhật tức thì khi gửi form
formLich.addEventListener('submit', function (event) {
  event.preventDefault();
  capNhatTuForm();
});

// Khởi tạo khi trang tải xong: lời chào + tờ lịch theo giá trị mặc định
document.addEventListener('DOMContentLoaded', function () {
  capNhatLoiChao();
  capNhatTuForm();
});
