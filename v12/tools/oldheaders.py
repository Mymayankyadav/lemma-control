"""Extract the v9.4 top header of each frame: title text, leading control, actions."""
import csv, json, re, sys
from lxml import html as LH

SRC = '/tmp/work/dl/repo/v12/source/v9.4'
def has_cls(el, c):
    return c in (el.get('class') or '').split()
def xp_cls(c):
    return f"contains(concat(' ', normalize-space(@class), ' '), ' {c} ')"
def text(el):
    return re.sub(r'\s+', ' ', ''.join(el.itertext())).strip()

ledger = {}
for r in csv.DictReader(open(f'{SRC}/verification/layout_space.csv', encoding='utf-8')):
    if r['mode'] == 'day':
        ledger[r['id']] = r['header_bounds'].split(' w')[0] if r['header_bounds'] else ''

out = {}
for fid, sel in ledger.items():
    if not sel:
        out[fid] = None; continue
    tag, *classes = sel.split('[')[0].split('.')
    doc = LH.parse(f'{SRC}/frames/day/{fid}.html').getroot()
    cond = ' and '.join(xp_cls(c) for c in classes[:3]) or 'true()'
    els = doc.xpath(f'//{tag}[{cond}]')
    if not els:
        out[fid] = {'sel': sel, 'missing': True}; continue
    h = els[0]
    t = h.xpath('.//h1') or h.xpath(f".//*[contains(@class,'title')]")
    title = text(t[0]) if t else ''
    ctrls = []
    for c in h.xpath('.//a|.//button|.//summary'):
        lab = c.get('aria-label') or text(c)
        ctrls.append(lab[:40])
    sub = h.xpath(f".//*[contains(@class,'sub') or contains(@class,'meta') or contains(@class,'context') or contains(@class,'step')]")
    out[fid] = {'sel': sel, 'title': title[:80], 'controls': ctrls[:8], 'sub': text(sub[0])[:80] if sub else '', 'all': text(h)[:120]}
json.dump(out, open('/tmp/work/data/oldheaders.json', 'w'), indent=0, ensure_ascii=False)
print(len(out))
