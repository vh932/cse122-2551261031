// Trạng thái: mảng đối tượng công việc
let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

const elDanhSach = document.getElementById("danh-sach-viec");
const elForm = document.getElementById("form-nhap");
const elNhap = document.getElementById("nhap-viec");
const elThongKe = document.getElementById("thong-ke");

// Cập nhật dòng thống kê
function capNhatThongKe() {
  const soChuaXong = danhSachViec.filter(function (viec) {
    return !viec.done;
  }).length;
  elThongKe.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
}

// Kết xuất danh sách từ mảng dữ liệu
function hienThi() {
  elDanhSach.innerHTML = "";

  danhSachViec.forEach(function (viec, index) {
    const li = document.createElement("li");
    li.dataset.index = index;
    if (viec.done) {
      li.classList.add("done");
    }

    const noiDung = document.createElement("div");
    noiDung.className = "noi-dung-viec";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    noiDung.appendChild(oKiem);
    noiDung.appendChild(tenViec);

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.appendChild(noiDung);
    li.appendChild(nutXoa);

    elDanhSach.appendChild(li);
  });

  capNhatThongKe();
}

// Xử lý click trong danh sách: xoá hoặc đánh dấu hoàn thành
elDanhSach.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (!li) return;

  const index = Number(li.dataset.index);

  if (e.target.closest(".nut-xoa")) {
    danhSachViec.splice(index, 1);
    hienThi();
    return;
  }

  danhSachViec[index].done = !danhSachViec[index].done;
  hienThi();
});

// Thêm công việc mới
elForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const ten = elNhap.value.trim();
  if (ten === "") return;

  const idMoi = danhSachViec.length
    ? Math.max.apply(null, danhSachViec.map(function (viec) { return viec.id; })) + 1
    : 1;

  danhSachViec.push({ id: idMoi, ten: ten, done: false });

  elNhap.value = "";
  elNhap.focus();
  hienThi();
});

// Khởi tạo khi trang tải xong
document.addEventListener("DOMContentLoaded", hienThi);
