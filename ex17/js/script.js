const elHoTen = document.getElementById("ho-ten");
const elEmail = document.getElementById("email");
const elMatKhau = document.getElementById("mat-khau");
const elXacNhan = document.getElementById("xac-nhan-mk");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan-mk");

const elForm = document.getElementById("form-dang-ky");

// Cập nhật giao diện cho một trường
function hienThiKetQua(inputEl, tbEl, hopLe, thongBao) {
  if (hopLe === true) {
    inputEl.classList.remove("loi");
    inputEl.classList.add("ok");
    tbEl.className = "tb ok";
    tbEl.textContent = "✓ Hợp lệ";
  } else {
    inputEl.classList.remove("ok");
    inputEl.classList.add("loi");
    tbEl.className = "tb loi";
    tbEl.textContent = "✗ " + thongBao;
  }
}

// Kiểm tra Họ và tên
function kiemTraHoTen() {
  const giaTri = elHoTen.value.trim();
  if (giaTri === "") {
    hienThiKetQua(elHoTen, tbHoTen, false, "Họ và tên không được để trống");
    return false;
  }
  if (giaTri.length < 2) {
    hienThiKetQua(elHoTen, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
    return false;
  }
  hienThiKetQua(elHoTen, tbHoTen, true);
  return true;
}

// Kiểm tra Email
function kiemTraEmail() {
  const giaTri = elEmail.value.trim();
  if (giaTri === "") {
    hienThiKetQua(elEmail, tbEmail, false, "Email không được để trống");
    return false;
  }

  const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (reEmail.test(giaTri)) {
    hienThiKetQua(elEmail, tbEmail, true);
    return true;
  }

  // Thông báo chi tiết
  let thongBao = "Email không đúng định dạng chuẩn";
  const phanSauAt = giaTri.split("@")[1];
  if (giaTri.includes("@") && (phanSauAt === undefined || phanSauAt === "" || !phanSauAt.includes("."))) {
    thongBao = "Email không hợp lệ (thiếu tên miền)";
  }
  hienThiKetQua(elEmail, tbEmail, false, thongBao);
  return false;
}

// Kiểm tra Mật khẩu
function kiemTraMatKhau() {
  const giaTri = elMatKhau.value;
  if (giaTri === "" || giaTri.length < 6) {
    hienThiKetQua(elMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  hienThiKetQua(elMatKhau, tbMatKhau, true);
  return true;
}

// Kiểm tra Xác nhận mật khẩu
function kiemTraXacNhanMk() {
  const giaTri = elXacNhan.value;
  if (giaTri === "") {
    hienThiKetQua(elXacNhan, tbXacNhan, false, "Vui lòng nhập xác nhận mật khẩu");
    return false;
  }
  if (giaTri !== elMatKhau.value) {
    hienThiKetQua(elXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  hienThiKetQua(elXacNhan, tbXacNhan, true);
  return true;
}

// Kiểm tra real-time khi gõ
elHoTen.addEventListener("input", kiemTraHoTen);
elEmail.addEventListener("input", kiemTraEmail);

elMatKhau.addEventListener("input", function () {
  kiemTraMatKhau();
  // Liên kết chéo: nếu ô xác nhận đã có dữ liệu thì kiểm tra lại ngay
  if (elXacNhan.value !== "") {
    kiemTraXacNhanMk();
  }
});

elXacNhan.addEventListener("input", kiemTraXacNhanMk);

// Xử lý gửi biểu mẫu
elForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const ok1 = kiemTraHoTen();
  const ok2 = kiemTraEmail();
  const ok3 = kiemTraMatKhau();
  const ok4 = kiemTraXacNhanMk();

  if (ok1 && ok2 && ok3 && ok4) {
    alert("Đăng ký tài khoản thành công!");
  }
});
