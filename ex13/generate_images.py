"""
Sinh bộ ảnh LED 7 thanh cho đồng hồ số (Bài 13).
Chạy:  python generate_images.py
Yêu cầu: Pillow (pip install Pillow)

Kết quả trong images/:
- 00.gif ... 09.gif  (chữ số LED 7 thanh màu đỏ)
- haicham.gif        (hai chấm ngăn cách)
"""

import os
from PIL import Image, ImageDraw, ImageFilter

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "images")

# Kích thước chữ số
W, H = 60, 100
PAD = 6      # lề ngoài
T = 10       # độ dày nét
R = 3        # bo góc nét

# Màu sắc
LED = (255, 23, 68)          # #FF1744
OFF = (40, 10, 14)           # nét tắt (mờ)
BG = (0, 0, 0)               # nền đen

# Bố cục 7 thanh (a..g)
_hx = PAD
_hw = W - 2 * PAD
_vh = 27
_segs = {
    "a": (_hx, PAD, _hw, T),                              # trên
    "g": (_hx, (H - T) // 2, _hw, T),                     # giữa
    "d": (_hx, H - PAD - T, _hw, T),                      # dưới
    "f": (PAD, PAD + T + 2, T, _vh),                      # trên-trái
    "b": (W - PAD - T, PAD + T + 2, T, _vh),              # trên-phải
    "e": (PAD, (H - T) // 2 + T + 2, T, _vh),            # dưới-trái
    "c": (W - PAD - T, (H - T) // 2 + T + 2, T, _vh),    # dưới-phải
}

# Thanh nào sáng cho từng chữ số
DIGITS = {
    0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc",
    5: "afgcd", 6: "afgecd", 7: "abc", 8: "abcdefg", 9: "abcdfg",
}


def rounded(draw, box, radius, fill):
    x, y, w, h = box
    draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=fill)


def make_digit(n):
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    # Vẽ toàn bộ thanh ở trạng thái tắt
    for box in _segs.values():
        rounded(draw, box, R, OFF)

    on = set(DIGITS[n])

    # Lớp phát sáng
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    for name in on:
        x, y, w, h = _segs[name]
        gd.rounded_rectangle([x - 3, y - 3, x + w + 3, y + h + 3],
                             radius=R + 2, fill=LED + (160,))
    glow = glow.filter(ImageFilter.GaussianBlur(3))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")

    # Lớp nét sáng
    draw = ImageDraw.Draw(img)
    for name in on:
        rounded(draw, _segs[name], R, LED)

    return img


def make_colon():
    w, h = 25, 100
    img = Image.new("RGBA", (w, h), BG + (255,))
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    cx = w // 2
    r = 6
    for cy in (30, 70):
        gd.ellipse([cx - r - 3, cy - r - 3, cx + r + 3, cy + r + 3], fill=LED + (160,))
    glow = glow.filter(ImageFilter.GaussianBlur(3))
    img = Image.alpha_composite(img, glow)
    draw = ImageDraw.Draw(img)
    for cy in (30, 70):
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=LED)
    return img.convert("RGB")


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for n in range(10):
        path = os.path.join(OUT_DIR, "0%d.gif" % n)
        make_digit(n).save(path, "GIF")
        print("Đã tạo", path)
    colon_path = os.path.join(OUT_DIR, "haicham.gif")
    make_colon().save(colon_path, "GIF")
    print("Đã tạo", colon_path)


if __name__ == "__main__":
    main()
