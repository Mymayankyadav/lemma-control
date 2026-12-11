import sys, re
from lxml import html as LH
path, depth = sys.argv[1], int(sys.argv[2])
skip = set(sys.argv[3].split(',')) if len(sys.argv) > 3 else {'deck-quiet-ground','v91-app-status'}
doc = LH.parse(path).getroot()
body = doc.find('body')
def lab(el):
    s = el.tag
    if el.get('class'): s += '.' + '.'.join(el.get('class').split()[:3])
    for a in ('role','aria-label','hidden','aria-current','aria-selected'):
        if el.get(a) is not None: s += f'[{a}={el.get(a)[:30]}]'
    t = (el.text or '').strip()
    if t: s += f' "{t[:40]}"'
    return s
def walk(el, d):
    if not isinstance(el.tag, str): return
    cls = (el.get('class') or '').split()
    if any(c in skip for c in cls): print('  '*d + lab(el) + ' (skipped)'); return
    print('  '*d + lab(el))
    if d < depth:
        kids = [k for k in el if isinstance(k.tag, str)]
        for k in kids[:14]: walk(k, d+1)
        if len(kids) > 14: print('  '*(d+1) + f'... (+{len(kids)-14})')
for k in body: walk(k, 0)
