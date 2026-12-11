"""Contact sheets per section from rendered PNGs.
Usage: python3 -I contact.py <map.json> <png dir (with day/ and night/)> <out dir>
Writes, for every section, <NN>-<section>-phone.png (each phone frame day and night side by side)
and <NN>-<section>-tablet-desktop.png (each family's tablet and desktop frames, day)."""
import json, os, re, sys, collections
from PIL import Image, ImageDraw, ImageFont

MAP, PNG, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
spec = json.load(open(MAP, encoding='utf-8'))

def font(size, bold=False):
    for p in (['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold else []) + ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

F_T, F_L, F_S = font(30, True), font(15, True), font(13)
BG, INK, MUTED, LINE = (250, 249, 245), (20, 20, 19), (94, 93, 89), (227, 224, 215)

def fid_of(fam, dev):
    return f'{fam}-{dev}'

def png(fid, mode):
    p = os.path.join(PNG, mode, fid + '.png')
    return p if os.path.exists(p) else None

def thumb(path, w):
    im = Image.open(path).convert('RGB')
    h = round(im.height * w / im.width)
    return im.resize((w, h), Image.LANCZOS)

def fit(d, text, f, maxw):
    if d.textlength(text, font=f) <= maxw:
        return text
    while text and d.textlength(text + '…', font=f) > maxw:
        text = text[:-1]
    return text + '…'

def sheet(title, sub, cells, cols, cell_w, cell_h, out):
    """cells: list of (label, sublabel, [(img path, caption)])"""
    pad, head, lab = 24, 92, 44
    per = max(len(c[2]) for c in cells) if cells else 1
    gap_in = 10
    block_w = per * cell_w + (per - 1) * gap_in
    rows = (len(cells) + cols - 1) // cols
    W = pad * 2 + cols * block_w + (cols - 1) * 28
    H = head + rows * (lab + cell_h + 22 + 28) + pad
    s = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(s)
    d.text((pad, 22), title, font=F_T, fill=INK)
    d.text((pad, 60), sub, font=F_S, fill=MUTED)
    for i, (label, sublabel, imgs) in enumerate(cells):
        r, c = divmod(i, cols)
        x = pad + c * (block_w + 28)
        y = head + r * (lab + cell_h + 22 + 28)
        d.text((x, y), fit(d, label, F_L, block_w), font=F_L, fill=INK)
        d.text((x, y + 20), fit(d, sublabel, F_S, block_w), font=F_S, fill=MUTED)
        for k, (p, cap) in enumerate(imgs):
            xx = x + k * (cell_w + gap_in)
            if p:
                t = thumb(p, cell_w)
                s.paste(t.crop((0, 0, cell_w, min(t.height, cell_h))), (xx, y + lab))
                d.rectangle([xx - 1, y + lab - 1, xx + cell_w, y + lab + min(t.height, cell_h)], outline=LINE)
            else:
                d.rectangle([xx, y + lab, xx + cell_w, y + lab + cell_h], outline=LINE)
                d.text((xx + 8, y + lab + 8), 'no frame' if cap.startswith('no ') else 'not rendered', font=F_S, fill=MUTED)
            d.text((xx, y + lab + cell_h + 4), cap, font=F_S, fill=MUTED)
    s = s.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    s.save(out, optimize=True)
    return out

# families per section in map order (9.4 order, then the calendar picks)
fams = collections.OrderedDict()
for fid, s in spec.items():
    if 'tier' not in s:
        continue  # superseded calendar views have no frames of their own
    sec = s['section']
    # keep the frame id: a few tablet and desktop frames come from another v9.4 id than the phone frame
    fams.setdefault(sec, collections.OrderedDict()).setdefault(s['family'], {})[s['device']] = (fid, s)
written = []
for n, (sec, fs) in enumerate(fams.items(), 1):
    slug = re.sub(r'[^a-z0-9]+', '-', sec.lower()).strip('-')
    phone = []
    large = []
    for fam, devs in fs.items():
        first = (devs.get('phone') or devs.get('ipad') or devs.get('web'))[1]
        name, tier = first['name'], first['tier']
        if 'phone' in devs:
            fid = devs['phone'][0]
            phone.append((fid, f'{name} · {tier}', [(png(fid, 'day'), 'day'), (png(fid, 'night'), 'night')]))
        if 'ipad' in devs or 'web' in devs:
            ids = [devs[d][0] for d in ('ipad', 'web') if d in devs]
            label = ' / '.join(dict.fromkeys(i.rsplit('-', 1)[0] for i in ids))
            large.append((label, f'{name} · {tier}', [(png(devs['ipad'][0], 'day'), 'tablet, day') if 'ipad' in devs else (None, 'no tablet frame in v9.4'),
                                                      (png(devs['web'][0], 'day'), 'desktop, day') if 'web' in devs else (None, 'no desktop frame in v9.4')]))
    if phone:
        written.append(sheet(f'Lemma v12 · {sec} · phone', f'{len(phone)} screens, day and night. Frame ids under each pair; full-size PNGs in the previews archive.',
                             phone, 5, 195, 422, os.path.join(OUT, f'section-{n:02d}-{slug}-phone.png')))
    if large:
        written.append(sheet(f'Lemma v12 · {sec} · tablet and desktop', f'{len(large)} screens, day. Tablet 1180 x 820, desktop 1280 x 800.',
                             large, 3, 360, 250, os.path.join(OUT, f'section-{n:02d}-{slug}-tablet-desktop.png')))
for w in written:
    print(w, os.path.getsize(w))
