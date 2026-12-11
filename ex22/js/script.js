// =========================================================
// Bài 22: Chuyển đổi giao diện Sáng / Tối bằng CSS Variables
// =========================================================

const gat = document.getElementById('cong-gat');
const dongTrangThai = document.getElementById('trang-thai');

// Cập nhật dòng trạng thái theo chế độ hiện tại
function capNhatTrangThai() {
    const dangToi = document.body.classList.contains('toi');
    dongTrangThai.textContent = dangToi
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
    gat.setAttribute('aria-pressed', dangToi ? 'true' : 'false');
}

// Bấm nút gạt: thêm/bỏ class .toi trên <body>
gat.addEventListener('click', function () {
    document.body.classList.toggle('toi');
    capNhatTrangThai();
});

// Khởi tạo: mặc định mở trang ở chế độ Tối
capNhatTrangThai();
