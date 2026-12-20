// Lấy các thẻ ảnh chữ số và lời chào
const elGioChuc = document.getElementById('gio-chuc');
const elGioDonVi = document.getElementById('gio-don-vi');
const elPhutChuc = document.getElementById('phut-chuc');
const elPhutDonVi = document.getElementById('phut-don-vi');
const elGiayChuc = document.getElementById('giay-chuc');
const elGiayDonVi = document.getElementById('giay-don-vi');
const elLoiChao = document.getElementById('loi-chao');

// Tạo đường dẫn ảnh từ một chữ số (0 -> images/00.gif)
function duongDanAnh(chuSo) {
  return 'images/0' + chuSo + '.gif';
}

// Cập nhật đồng hồ và lời chào theo thời gian thực
function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  // Tách hàng chục và hàng đơn vị rồi gán ảnh
  elGioChuc.src = duongDanAnh(Math.floor(gio / 10));
  elGioDonVi.src = duongDanAnh(gio % 10);

  elPhutChuc.src = duongDanAnh(Math.floor(phut / 10));
  elPhutDonVi.src = duongDanAnh(phut % 10);

  elGiayChuc.src = duongDanAnh(Math.floor(giay / 10));
  elGiayDonVi.src = duongDanAnh(giay % 10);

  // Lời chào theo buổi
  let loiChao;
  if (gio < 12) {
    loiChao = 'Chào buổi sáng';
  } else if (gio >= 12 && gio <= 17) {
    loiChao = 'Chào buổi chiều';
  } else {
    loiChao = 'Chào buổi tối';
  }
  elLoiChao.textContent = loiChao;
}

// Gọi ngay khi DOM sẵn sàng để không trễ giây đầu tiên
document.addEventListener('DOMContentLoaded', function () {
  capNhat();
  setInterval(capNhat, 1000);
});
