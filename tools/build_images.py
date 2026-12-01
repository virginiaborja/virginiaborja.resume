"""Regenerate every image the site uses from one source photo.

Usage (from the repo root):
    py tools/build_images.py                   # rebuild from images/myphoto.jpg
    py tools/build_images.py path/to/new.jpg   # replace the photo, then rebuild
    py tools/build_images.py new.jpg --zoom 0.72 --top 0.04
        --zoom: fraction of the photo kept for the round avatars (1 = full photo)
        --top:  where that crop starts, as a fraction of the height from the top

Outputs (all in images/):
    myphoto.jpg              square master copy (max 1000px)
    profile-336.webp/.jpg    hero photo at 2x (displayed at 168px)
    profile-504.webp/.jpg    hero photo at 3x
    og-image.png             1200x630 link-preview card
    favicon-32.png, apple-touch-icon.png
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "images"
FONTS = Path("C:/Windows/Fonts")


def font(name, size):
    for candidate in (FONTS / name, Path(name)):
        try:
            return ImageFont.truetype(str(candidate), size)
        except OSError:
            continue
    return ImageFont.load_default()


def square(im):
    im = ImageOps.exif_transpose(im).convert("RGB")
    side = min(im.size)
    left = (im.width - side) // 2
    top = (im.height - side) // 3  # bias upward so faces stay centred
    return im.crop((left, top, left + side, top + side))


def gradient(w, h):
    stops = [(0.0, (30, 58, 138)), (0.45, (37, 99, 235)), (1.0, (124, 58, 237))]
    base = Image.new("RGB", (w, h))
    px = base.load()
    for x in range(w):
        for y in range(h):
            t = (x / w) * 0.8 + (y / h) * 0.2
            for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
                if p0 <= t <= p1:
                    k = (t - p0) / (p1 - p0)
                    px[x, y] = tuple(int(a + (b - a) * k) for a, b in zip(c0, c1))
                    break
    return base


def circle_photo(photo, size, ring=8):
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    ring_img = Image.new("RGBA", (size, size), (255, 255, 255, 230))
    out.paste(ring_img, (0, 0), mask)
    inner = size - ring * 2
    p = photo.resize((inner, inner), Image.LANCZOS)
    m2 = Image.new("L", (inner, inner), 0)
    ImageDraw.Draw(m2).ellipse((0, 0, inner - 1, inner - 1), fill=255)
    out.paste(p, (ring, ring), m2)
    return out


def build_og(photo):
    w, h = 1200, 630
    card = gradient(w, h).convert("RGBA")
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-160, -200, 420, 380), fill=(96, 165, 250, 110))
    gd.ellipse((850, 330, 1400, 860), fill=(192, 132, 252, 110))
    card = Image.alpha_composite(card, glow.filter(ImageFilter.GaussianBlur(80)))

    avatar = circle_photo(photo, 300)
    card.alpha_composite(avatar, (90, (h - 300) // 2))

    d = ImageDraw.Draw(card)
    x = 450
    d.text((x, 170), "Virginia Borja", font=font("segoeuib.ttf", 76), fill="white")
    d.text((x, 272), "Software Engineering  ·  AI/ML  ·  Data", font=font("seguisb.ttf", 34), fill=(235, 240, 255))
    d.text((x, 330), "M.S. Computer Science (AI)  ·  Palm Beach Atlantic University",
           font=font("segoeui.ttf", 25), fill=(215, 225, 250))
    pill_font = font("seguisb.ttf", 24)
    label = "Open to full-time roles from July 2027"
    tw = d.textlength(label, font=pill_font)
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(layer).rounded_rectangle((x, 400, x + tw + 64, 452), radius=26, fill=(255, 255, 255, 40),
                                            outline=(255, 255, 255, 120), width=2)
    card = Image.alpha_composite(card, layer)
    d = ImageDraw.Draw(card)
    d.ellipse((x + 22, 419, x + 36, 433), fill=(74, 222, 128))
    d.text((x + 46, 411), label, font=pill_font, fill="white")
    card.convert("RGB").save(IMG / "og-image.png", optimize=True)


def build_icons():
    for size, name in ((32, "favicon-32.png"), (180, "apple-touch-icon.png")):
        scale = 4
        big = size * scale
        g = gradient(big, big).convert("RGBA")
        mask = Image.new("L", (big, big), 0)
        radius = big // 2 if size == 32 else int(big * 0.22)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, big - 1, big - 1), radius=radius, fill=255)
        icon = Image.new("RGBA", (big, big), (0, 0, 0, 0))
        icon.paste(g, (0, 0), mask)
        d = ImageDraw.Draw(icon)
        f = font("segoeuib.ttf", int(big * 0.46))
        tw = d.textlength("VB", font=f)
        bbox = d.textbbox((0, 0), "VB", font=f)
        th = bbox[3] - bbox[1]
        d.text(((big - tw) / 2, (big - th) / 2 - bbox[1]), "VB", font=f, fill="white")
        icon.resize((size, size), Image.LANCZOS).save(IMG / name, optimize=True)


def avatar_crop(photo, zoom, top):
    if zoom >= 1:
        return photo
    side = int(photo.width * zoom)
    left = (photo.width - side) // 2
    y = min(int(photo.height * top), photo.height - side)
    return photo.crop((left, y, left + side, y + side))


def option(name, default):
    if name in sys.argv:
        return float(sys.argv[sys.argv.index(name) + 1])
    return default


def main():
    args = [a for i, a in enumerate(sys.argv[1:], 1)
            if not a.startswith("--") and not sys.argv[i - 1].startswith("--")]
    src = Path(args[0]) if args else IMG / "myphoto.jpg"
    zoom, top = option("--zoom", 0.72), option("--top", 0.04)
    photo = square(Image.open(src))
    if photo.width > 1000:
        photo = photo.resize((1000, 1000), Image.LANCZOS)
    if src.resolve() != (IMG / "myphoto.jpg").resolve():
        photo.save(IMG / "myphoto.jpg", quality=90, optimize=True, progressive=True)
    photo = avatar_crop(photo, zoom, top)

    for px in (336, 504):
        p = photo.resize((px, px), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1, percent=40, threshold=2))
        p.save(IMG / f"profile-{px}.webp", quality=86, method=6)
        p.save(IMG / f"profile-{px}.jpg", quality=86, optimize=True, progressive=True)

    build_og(photo)
    build_icons()
    for f in sorted(IMG.iterdir()):
        print(f"{f.name:24s} {f.stat().st_size / 1024:7.1f} KB")


if __name__ == "__main__":
    main()
