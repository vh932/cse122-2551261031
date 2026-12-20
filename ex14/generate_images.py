"""
Sinh 6 ảnh phong cảnh kỳ quan Việt Nam (600x360) cho Bài 14.
Chạy:  python generate_images.py   (yêu cầu: pip install Pillow)
"""

import os
from PIL import Image, ImageDraw, ImageFont

W, H = 600, 360
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "images")
os.makedirs(OUT_DIR, exist_ok=True)


def mix(c1, c2, t):
    return tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))


def vgrad(img, c1, c2):
    d = ImageDraw.Draw(img)
    for y in range(H):
        d.line([(0, y), (W, y)], fill=mix(c1, c2, y / (H - 1)))


def load_font(size):
    for name in ("arialbd.ttf", "arial.ttf", "DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def draw_title(img, text):
    d = ImageDraw.Draw(img, "RGBA")
    font = load_font(30)
    bbox = d.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    bw, bh = tw + 44, th + 18
    bx, by = (W - bw) // 2, (H - bh) // 2
    d.rectangle([bx, by, bx + bw, by + bh], fill=(0, 0, 0, 140))
    d.text((W / 2, H / 2), text, font=font, fill=(255, 255, 255), anchor="mm")


def scene_ha_long(img):
    d = ImageDraw.Draw(img, "RGBA")
    vgrad(img, (168, 230, 224), (30, 154, 166))
    d.ellipse([470, 40, 552, 122], fill=(255, 245, 200, 210))
    for box in ([20, 130, 170, 330], [150, 110, 270, 330], [430, 120, 570, 330]):
        d.ellipse(box, fill=(46, 140, 118))
    for box in ([90, 170, 260, 330], [350, 165, 550, 335]):
        d.ellipse(box, fill=(26, 88, 70))
    d.polygon([(250, 232), (320, 232), (305, 244), (265, 244)], fill=(245, 240, 230))


def scene_son_doong(img):
    d = ImageDraw.Draw(img, "RGBA")
    vgrad(img, (30, 26, 22), (6, 6, 6))
    for i in range(8):
        rad = 210 - i * 24
        d.ellipse([300 - rad, 10 - rad * 0.6, 300 + rad, 10 + rad * 0.7],
                  fill=(255, 250, 210, 18 + i * 8))
    d.polygon([(250, 40), (190, 360), (300, 360), (330, 40)], fill=(255, 250, 200, 40))
    d.polygon([(0, 0), (210, 0), (160, 140), (130, 360), (0, 360)], fill=(14, 12, 10))
    d.polygon([(600, 0), (390, 0), (440, 140), (470, 360), (600, 360)], fill=(14, 12, 10))
    for i in range(9):
        x = 210 + i * 22
        ln = 40 + (i % 3) * 30
        d.polygon([(x, 0), (x + 14, 0), (x + 7, ln)], fill=(40, 36, 30))


def scene_ban_gioc(img):
    d = ImageDraw.Draw(img, "RGBA")
    vgrad(img, (210, 235, 245), (120, 175, 205))
    d.polygon([(0, 110), (150, 95), (175, 220), (165, 360), (0, 360)], fill=(66, 100, 62))
    d.polygon([(600, 110), (450, 95), (425, 220), (435, 360), (600, 360)], fill=(66, 100, 62))
    d.rectangle([150, 300, 450, 360], fill=(175, 220, 235))
    for i in range(10):
        x = 165 + i * 27
        col = (255, 255, 255, 220) if i % 2 == 0 else (225, 243, 250, 255)
        d.rectangle([x, 115, x + 16, 310], fill=col)
    d.ellipse([170, 285, 290, 340], fill=(255, 255, 255, 120))
    d.ellipse([310, 285, 430, 340], fill=(255, 255, 255, 120))


def scene_fansipan(img):
    d = ImageDraw.Draw(img, "RGBA")
    vgrad(img, (100, 165, 220), (224, 240, 250))
    d.ellipse([60, 250, 240, 320], fill=(255, 255, 255, 200))
    d.ellipse([380, 270, 580, 340], fill=(255, 255, 255, 200))
    d.polygon([(60, 320), (210, 120), (360, 320)], fill=(130, 160, 190))
    d.polygon([(180, 340), (360, 70), (540, 340)], fill=(88, 120, 152))
    d.polygon([(360, 70), (405, 148), (360, 138), (318, 150)], fill=(255, 255, 255))


def scene_mekong(img):
    d = ImageDraw.Draw(img, "RGBA")
    vgrad(img, (255, 241, 214), (150, 190, 165))
    d.rectangle([0, 150, W, H], fill=(78, 138, 165, 190))
    d.ellipse([250, 40, 350, 140], fill=(255, 235, 170, 220))
    for i in range(40):
        x = 20 + (i * 53) % 560
        y = 175 + (i * 37) % 170
        d.ellipse([x, y, x + 22, y + 14], fill=(60, 130, 70))
    for i in range(12):
        x = 30 + (i * 97) % 540
        y = 178 + (i * 61) % 160
        d.ellipse([x, y, x + 8, y + 8], fill=(170, 120, 220))
    d.polygon([(400, 235), (500, 235), (485, 255), (415, 255)], fill=(120, 80, 45))


def scene_phong_nha(img):
    d = ImageDraw.Draw(img, "RGBA")
    vgrad(img, (20, 44, 44), (4, 10, 12))
    d.ellipse([120, 60, 480, 320], fill=(80, 200, 190, 55))
    d.polygon([(260, 60), (220, 360), (320, 360), (340, 60)], fill=(200, 255, 245, 35))
    for i in range(8):
        x = 20 + i * 75
        ln = 60 + (i % 3) * 45
        d.polygon([(x, 0), (x + 46, 0), (x + 23, ln)], fill=(34, 52, 52))
    for i in range(8):
        x = 50 + i * 72
        ln = 50 + ((i + 1) % 3) * 40
        d.polygon([(x, 360), (x + 46, 360), (x + 23, 360 - ln)], fill=(34, 52, 52))


JOBS = [
    ("1-vinh-ha-long.jpg", "Vịnh Hạ Long", scene_ha_long),
    ("2-son-doong.jpg", "Hang Sơn Đoòng", scene_son_doong),
    ("3-thac-ban-gioc.jpg", "Thác Bản Giốc", scene_ban_gioc),
    ("4-fansipan.jpg", "Fansipan", scene_fansipan),
    ("5-mekong.jpg", "Đồng bằng sông Cửu Long", scene_mekong),
    ("6-phong-nha.jpg", "Động Phong Nha", scene_phong_nha),
]


def main():
    for filename, name, scene in JOBS:
        img = Image.new("RGB", (W, H))
        scene(img)
        draw_title(img, name)
        path = os.path.join(OUT_DIR, filename)
        img.save(path, "JPEG", quality=88)
        print("Đã tạo", path)


if __name__ == "__main__":
    main()
