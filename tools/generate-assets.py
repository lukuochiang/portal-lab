"""Generate the PNG site icons and Open Graph image for Dots (requires Pillow)."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

PUBLIC = Path(__file__).resolve().parent.parent / "public"
INK = (20, 21, 23)
PAPER = (247, 247, 245)
ACCENT = (232, 73, 43)
MUTED = (103, 106, 110)
LINE = (229, 229, 224)


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    names = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for name in names:
        if Path(name).exists():
            return ImageFont.truetype(name, size)
    return ImageFont.load_default()


def make_icon(size: int, filename: str) -> None:
    scale = 4
    canvas = size * scale
    image = Image.new("RGBA", (canvas, canvas), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    pad = int(canvas * 0.02)
    draw.rounded_rectangle((pad, pad, canvas - pad, canvas - pad), radius=int(canvas * 0.23), fill=INK)
    s = canvas / 64
    draw.ellipse((23 * s, 23 * s, 41 * s, 41 * s), fill=ACCENT)
    for cx, cy, r, alpha in [(17, 18, 3, 190), (48, 17, 2.5, 130), (48, 46, 3.5, 190), (18, 47, 2, 115)]:
        draw.ellipse(((cx - r) * s, (cy - r) * s, (cx + r) * s, (cy + r) * s), fill=PAPER + (alpha,))
    image.resize((size, size), Image.Resampling.LANCZOS).save(PUBLIC / filename)


def make_og() -> None:
    image = Image.new("RGB", (1200, 630), PAPER)
    draw = ImageDraw.Draw(image)

    for x in range(0, 1200, 40):
        for y in range(0, 630, 40):
            draw.ellipse((x - 1, y - 1, x + 1, y + 1), fill=LINE)

    draw.ellipse((810, 105, 1170, 465), outline=LINE, width=2)
    draw.ellipse((870, 165, 1110, 405), outline=LINE, width=2)
    points = [(860, 200), (965, 150), (1060, 220), (1100, 380), (950, 350), (845, 405)]
    for a, b in [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 0), (1, 4)]:
        draw.line((points[a], points[b]), fill=LINE, width=2)
    for x, y in points:
        draw.ellipse((x - 5, y - 5, x + 5, y + 5), fill=INK)
    draw.ellipse((940, 330, 970, 360), fill=ACCENT)

    title_font = load_font(136, True)
    draw.text((88, 152), "Dots", font=title_font, fill=INK)
    title_width = draw.textbbox((88, 152), "Dots", font=title_font)[2]
    draw.ellipse((title_width + 8, 250, title_width + 42, 284), fill=ACCENT)
    draw.text((92, 334), "Discover the AI universe.", font=load_font(38), fill=MUTED)
    draw.text((92, 540), "dots.nastu.net", font=load_font(20), fill=MUTED)

    image.save(PUBLIC / "og.png", optimize=True)


if __name__ == "__main__":
    PUBLIC.mkdir(parents=True, exist_ok=True)
    make_icon(32, "favicon-32.png")
    make_icon(180, "apple-touch-icon.png")
    make_og()
    print("Generated favicon-32.png, apple-touch-icon.png and og.png")
