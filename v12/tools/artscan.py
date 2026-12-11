"""Find art-marked elements that hold text (content that may have been removed by mistake).
Usage: python3 -I artscan.py <frames day dir> [out json]"""
import sys, os, glob, json, collections
from html.parser import HTMLParser
VOID = {'br','img','input','meta','link','hr','source','wbr','col','area','base','embed','param','track'}
class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.stack=[]; s.hits=[]
    def handle_starttag(s, t, a):
        if t in VOID: return
        a = dict(a)
        s.stack.append([t, a.get('class') or '', a.get('data-v12-art'), [], 0])
    def handle_startendtag(s, t, a): pass
    def handle_endtag(s, t):
        while s.stack:
            tt, cls, art, txt, svgdepth = s.stack.pop()
            text = ' '.join(''.join(txt).split())
            if art in ('removed', 'blanked', 'slot') and text:
                s.hits.append((tt, cls, art, text[:80]))
            if s.stack: s.stack[-1][3].append(''.join(txt) if tt not in ('svg', 'style', 'script') else '')
            if tt == t: break
    def handle_data(s, d):
        if s.stack: s.stack[-1][3].append(d)
res = collections.defaultdict(list)
for p in sorted(glob.glob(os.path.join(sys.argv[1], '*.html'))):
    x = P(); x.feed(open(p, encoding='utf-8').read())
    for h in x.hits: res[os.path.basename(p)[:-5]].append(h)
c = collections.Counter()
for fid, hs in res.items():
    for tt, cls, art, text in hs: c[(tt, cls.split(' v12-')[0][:50], art)] += 1
for k, n in c.most_common(60): print(n, k)
print('frames with text inside art-marked elements:', len(res))
if len(sys.argv) > 2: json.dump(res, open(sys.argv[2], 'w'), indent=1)
