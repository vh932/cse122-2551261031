// Trạng thái
let bieuThuc = "";
let vuaBang = false;       // vừa bấm "=" chưa
let ketQuaCuoi = "";       // kết quả gần nhất (dạng chuỗi) để tính tiếp

const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");
const elBanPhim = document.getElementById("ban-phim");

function capNhatPhepTinh() {
  elPhepTinh.textContent = bieuThuc;
}

function datKetQua(text) {
  elKetQua.textContent = text;
}

// Tính số hiện tại đang nhập (đoạn sau toán tử/ngoặc cuối cùng)
function soHienTai() {
  const phan = bieuThuc.split(/[+\-×÷()%]/);
  return phan[phan.length - 1];
}

function xoaHet() {
  bieuThuc = "";
  vuaBang = false;
  ketQuaCuoi = "";
  capNhatPhepTinh();
  datKetQua("0");
}

function xoaLui() {
  if (vuaBang) {
    vuaBang = false;
  }
  bieuThuc = bieuThuc.slice(0, -1);
  capNhatPhepTinh();
}

// Nhập chữ số và dấu thập phân
function themChuSo(chu) {
  if (vuaBang) {
    bieuThuc = "";
    vuaBang = false;
    datKetQua("0");
  }

  if (chu === ".") {
    const so = soHienTai();
    if (so.includes(".")) return;      // tránh nhiều dấu . trong một số
    if (so === "") {
      bieuThuc += "0.";
    } else {
      bieuThuc += ".";
    }
  } else {
    bieuThuc += chu;
  }
  capNhatPhepTinh();
}

// Nhập phép tính (+ - × ÷ %) và ngoặc
function themPhep(op) {
  if (vuaBang) {
    bieuThuc = ketQuaCuoi;
    vuaBang = false;
  }

  if (op === "%") {
    const last = bieuThuc.slice(-1);
    if (/[0-9)]/.test(last)) {
      bieuThuc += "%";
      capNhatPhepTinh();
    }
    return;
  }

  if (bieuThuc === "") {
    if (op === "-") {
      bieuThuc = "-";
      capNhatPhepTinh();
    }
    return;
  }

  const last = bieuThuc.slice(-1);
  if ("+-×÷".includes(last)) {
    bieuThuc = bieuThuc.slice(0, -1) + op;   // thay toán tử vừa nhập
  } else if (last === "(") {
    if (op === "-") bieuThuc += "-";
  } else {
    bieuThuc += op;
  }
  capNhatPhepTinh();
}

// Nút "()" thông minh: tự chọn mở/đóng ngoặc
function themNgoacTuDong() {
  if (vuaBang) {
    bieuThuc = ketQuaCuoi;
    vuaBang = false;
  }
  const mo = (bieuThuc.match(/\(/g) || []).length;
  const dong = (bieuThuc.match(/\)/g) || []).length;
  const last = bieuThuc.slice(-1);

  if (mo > dong && (last === ")" || /[0-9%]/.test(last))) {
    bieuThuc += ")";
  } else {
    bieuThuc += "(";
  }
  capNhatPhepTinh();
}

// Nhập ngoặc cụ thể (dùng cho bàn phím vật lý)
function themNgoacCuThe(chu) {
  if (vuaBang) {
    bieuThuc = "";
    vuaBang = false;
    datKetQua("0");
  }
  bieuThuc += chu;
  capNhatPhepTinh();
}

function hienLoi() {
  datKetQua("Lỗi");
  vuaBang = false;
}

// Chuẩn hóa ký hiệu hiển thị sang biểu thức toán học chuẩn
function chuanHoa(s) {
  s = s.replace(/×/g, "*").replace(/÷/g, "/").replace(/%/g, "/100");
  s = s.replace(/\)\s*\(/g, ")*(");   // )( -> )*(
  s = s.replace(/(\d)\(/g, "$1*(");   // 2( -> 2*(
  s = s.replace(/\)(\d)/g, ")*$1");   // )2 -> )*2
  return s;
}

// Tính kết quả an toàn (không eval chuỗi thô)
function tinhKetQua() {
  if (bieuThuc === "") {
    datKetQua("0");
    return;
  }

  const chuanHoaStr = chuanHoa(bieuThuc);

  // Chỉ cho phép ký tự toán học hợp lệ
  if (!/^[0-9+\-*/().\s]+$/.test(chuanHoaStr)) {
    hienLoi();
    return;
  }

  let ketQua;
  try {
    ketQua = new Function("return (" + chuanHoaStr + ");")();
  } catch (err) {
    hienLoi();
    return;
  }

  if (typeof ketQua !== "number" || !isFinite(ketQua) || isNaN(ketQua)) {
    hienLoi();
    return;
  }

  // Làm tròn để tránh lỗi dấu phẩy động
  ketQua = Math.round(ketQua * 1e10) / 1e10;
  ketQuaCuoi = String(ketQua);
  datKetQua(ketQuaCuoi);
  vuaBang = true;
}

// Điều phối giá trị từ nút bấm
function xuLyGiaTri(value) {
  if (/^[0-9.]$/.test(value)) {
    themChuSo(value);
  } else {
    themPhep(value);
  }
}

// Sự kiện click trên bàn phím
elBanPhim.addEventListener("click", function (e) {
  const nut = e.target.closest("button");
  if (!nut) return;

  const action = nut.dataset.action;
  const value = nut.dataset.value;

  if (action === "clear") {
    xoaHet();
  } else if (action === "paren") {
    themNgoacTuDong();
  } else if (action === "equals") {
    tinhKetQua();
  } else if (value !== undefined) {
    xuLyGiaTri(value);
  }
});

// Hỗ trợ bàn phím vật lý
document.addEventListener("keydown", function (e) {
  const k = e.key;

  if (/^[0-9]$/.test(k)) {
    themChuSo(k);
  } else if (k === ".") {
    themChuSo(".");
  } else if (k === "+" || k === "-") {
    themPhep(k);
  } else if (k === "*") {
    themPhep("×");
  } else if (k === "/") {
    themPhep("÷");
  } else if (k === "%") {
    themPhep("%");
  } else if (k === "(" || k === ")") {
    themNgoacCuThe(k);
  } else if (k === "Enter" || k === "=") {
    tinhKetQua();
  } else if (k === "Escape") {
    xoaHet();
  } else if (k === "Backspace") {
    xoaLui();
  } else {
    return;
  }
  e.preventDefault();
});
