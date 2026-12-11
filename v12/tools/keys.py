"""Key-screen boards: full-size frames side by side with captions.
Usage: python3 -I keys.py <manifest.json> <out dir>
manifest: [{"file": "01-hubs-phone-day.png", "title": "...", "sub": "...", "scale": 1.0,
            "rows": [[["/abs/a.png", "caption"], ...], ...]}, ...]"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

man, OUT = json.load(open(sys.argv[1], encoding='utf-8')), sys.argv[2]
os.makedirs(OUT, exist_ok=True)
def font(size, bold=False):
    p = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
    return ImageFont.truetype(p, size) if os.path.exists(p) else ImageFont.load_default()
F_T, F_S, F_C = font(30, True), font(15), font(16, True)
BG, INK, MUTED, LINE = (250, 249, 245), (20, 20, 19), (94, 93, 89), (227, 224, 215)
for b in man:
    sc, pad, gap, cap = b.get('scale', 1.0), 32, 28, 30
    rows = [[(Image.open(p).convert('RGB'), c) for p, c in r] for r in b['rows']]
    rows = [[(im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS) if sc != 1 else im, c) for im, c in r] for r in rows]
    W = max(sum(im.width for im, _ in r) + gap * (len(r) - 1) for r in rows) + 2 * pad
    H = 100 + sum(max(im.height for im, _ in r) + cap + gap for r in rows) + pad
    s = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(s)
    d.text((pad, 24), b['title'], font=F_T, fill=INK)
    d.text((pad, 64), b.get('sub', ''), font=F_S, fill=MUTED)
    y = 100
    for r in rows:
        x = pad
        for im, c in r:
            d.text((x, y), c, font=F_C, fill=INK)
            s.paste(im, (x, y + cap))
            d.rectangle([x - 1, y + cap - 1, x + im.width, y + cap + im.height], outline=LINE)
            x += im.width + gap
        y += max(im.height for im, _ in r) + cap + gap
    q = s.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    out = os.path.join(OUT, b['file'])
    q.save(out, optimize=True)
    print(out, s.size, os.path.getsize(out))
