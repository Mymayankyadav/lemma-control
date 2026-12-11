"""Independent coverage check of a v12 package against the v12 sources on assets-v12.

Usage: python3 -I coverage_check.py <v12 source dir> <v12 package dir> <out dir>

<v12 source dir> is v12/source on assets-v12 (organisation.json of v9.4, calendar v10
RECOMMENDED-ROUTE.json and frames). <v12 package dir> is the helper's unpacked v12 package.

Checks
 1. Every v9.4 frame (343 families, 943 frames) has a v12 frame in day and night, or the
    package's coverage sheet gives a note for it (for example "superseded by cal10-..").
 2. The 40 calendar v10 picks: phone, tablet and web frames in day and night.
 3. Renders: an image (png/webp/jpg) for each frame and mode, matched by name.
 4. Links: every relative src/href in a frame and every url() in a stylesheet it loads
    resolves to a file in the package; no http(s) references (frames must work offline).
 5. Documents: spec, plan, audit, fixes, coverage sheet, frame index, readme.
 6. Files over 50 MB.

Writes <out dir>/coverage-check.md and <out dir>/coverage-check.csv.
"""
import csv
import json
import os
import re
import sys
from collections import Counter, defaultdict

SRC, PKG, OUT = (os.path.abspath(p) for p in sys.argv[1:4])
os.makedirs(OUT, exist_ok=True)
DEVICES = ('phone', 'ipad', 'web')
IMG = ('.png', '.webp', '.jpg', '.jpeg')
MB50 = 50 * 1024 * 1024

# ---- sources -------------------------------------------------------------------------
org = json.load(open(os.path.join(SRC, 'v9.4', 'organisation.json'), encoding='utf-8'))
expected = []  # (frame id, source, section, family, screen, device)
for sec in org['sections']:
    for fam in sec['families']:
        for dev, fr in fam.get('frames', {}).items():
            expected.append((fr['id'], 'v9.4', sec['section'], fam['family'], fam.get('name', ''), dev))

route = json.load(open(os.path.join(SRC, 'calendar-v10', 'RECOMMENDED-ROUTE.json'), encoding='utf-8'))
cal_names = sorted(os.listdir(os.path.join(SRC, 'calendar-v10', 'frames', 'day')))
for pick in route:
    pre = 'cal10-%02d-' % pick['id']
    suf = '-%s-' % pick['variant'].lower()
    for dev in DEVICES:
        hits = [n[:-5] for n in cal_names if n.startswith(pre) and n.endswith(suf + dev + '.html')]
        fid = hits[0] if hits else '%s?%s%s' % (pre, suf, dev)
        expected.append((fid, 'calendar v10', 'Calendar', '%s%s' % (pre.rstrip('-'), pick['variant']), pick['name'], dev))

# ---- package -------------------------------------------------------------------------
files = []
for root, dirs, names in os.walk(PKG):
    dirs[:] = [d for d in dirs if not d.startswith('.')]
    for n in names:
        p = os.path.join(root, n)
        files.append(os.path.relpath(p, PKG))
fileset = set(files)

def mode_of(rel):
    parts = rel.replace('\\', '/').split('/')
    for m in ('day', 'night'):
        if m in parts[:-1]:
            return m
    stem = os.path.splitext(parts[-1])[0]
    for m in ('day', 'night'):
        if stem.endswith('-' + m) or stem.endswith('@' + m) or stem.endswith('_' + m):
            return m
    return None

def stem_of(rel):
    stem = os.path.splitext(os.path.basename(rel))[0]
    return re.sub(r'([-_@](day|night))$', '', stem)

html = defaultdict(list)
imgs = defaultdict(list)
for rel in files:
    low = rel.lower()
    m = mode_of(rel)
    if low.endswith('.html') and m:
        html[(stem_of(rel), m)].append(rel)
    elif low.endswith(IMG) and m:
        imgs[(stem_of(rel), m)].append(rel)

# the package's own coverage sheet (notes for superseded frames)
notes = {}
sheet = [f for f in files if f.lower().endswith('.csv') and 'coverage' in f.lower()]
for f in sheet:
    with open(os.path.join(PKG, f), encoding='utf-8', newline='') as fh:
        for row in csv.DictReader(fh):
            note = (row.get('v12 file or note') or row.get('note') or row.get('notes') or '').strip()
            for key in ('v9.4 phone frame', 'v9.4 tablet frame', 'v9.4 web frame', 'frame', 'id'):
                fid = (row.get(key) or '').strip()
                if fid and note:
                    notes.setdefault(fid, note)
            fam = (row.get('family') or '').strip()
            if fam and note:
                notes.setdefault('family:' + fam, note)

# ---- 1-3: frames and renders -----------------------------------------------------------
rows = []
gaps = []
for fid, source, section, family, screen, dev in expected:
    r = {'frame': fid, 'source': source, 'section': section, 'family': family, 'screen': screen,
         'device': dev}
    for m in ('day', 'night'):
        r[m + ' frame'] = (html.get((fid, m)) or [''])[0]
        r[m + ' render'] = (imgs.get((fid, m)) or [''])[0]
    r['note'] = notes.get(fid) or notes.get('family:' + family, '')
    missing = [k for k in ('day frame', 'night frame') if not r[k]]
    if missing and not r['note']:
        gaps.append((fid, source, section, ', '.join(missing)))
    rows.append(r)

expected_ids = {e[0] for e in expected}
extra = sorted({k[0] for k in html} - expected_ids)

with open(os.path.join(OUT, 'coverage-check.csv'), 'w', encoding='utf-8', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
    w.writeheader()
    w.writerows(rows)

# ---- 4: links ------------------------------------------------------------------------
ATTR = re.compile(r'''(?:src|href)\s*=\s*["']([^"'#][^"']*)["']''', re.I)
URL = re.compile(r'''url\(\s*["']?([^"')]+)["']?\s*\)''', re.I)
broken = Counter()
external = Counter()
approutes = Counter()
css_seen = {}

def check_ref(base_rel, ref, kind):
    ref = ref.strip()
    if not ref or ref.startswith(('data:', '#', 'mailto:', 'javascript:', 'about:')):
        return None
    if re.match(r'^[a-z][a-z0-9+.-]*://', ref, re.I) or ref.startswith('//'):
        external[ref.split('?')[0][:120]] += 1
        return None
    path = ref.split('#')[0].split('?')[0]
    if not path:
        return None
    if path.startswith('/'):
        approutes[path] += 1  # an in-app route in a mock link, not a file
        return None
    target = os.path.normpath(os.path.join(os.path.dirname(base_rel), path))
    if target not in fileset:
        broken[(kind, target)] += 1
        return None
    return target

def scan_css(rel):
    if rel in css_seen:
        return
    css_seen[rel] = True
    try:
        text = open(os.path.join(PKG, rel), encoding='utf-8', errors='replace').read()
    except OSError:
        return
    for ref in URL.findall(text):
        t = check_ref(rel, ref, 'css url')
    for ref in re.findall(r'''@import\s+["']([^"']+)["']''', text):
        t = check_ref(rel, ref, 'css import')
        if t and t.endswith('.css'):
            scan_css(t)

frame_files = sorted({p for v in html.values() for p in v})
for rel in frame_files:
    text = open(os.path.join(PKG, rel), encoding='utf-8', errors='replace').read()
    for ref in ATTR.findall(text):
        t = check_ref(rel, ref, 'frame link')
        if t and t.endswith('.css'):
            scan_css(t)
    for ref in URL.findall(text):
        check_ref(rel, ref, 'inline url')

# ---- 5-6: documents and sizes -------------------------------------------------------------
def find(*words):
    out = []
    for f in files:
        low = f.lower()
        if mode_of(f) or not low.endswith(('.md', '.csv', '.txt', '.json', '.pdf', '.html')):
            continue
        if all(w in os.path.basename(low) for w in words):
            out.append(f)
    return sorted(out)[:6]

docs = {
    'spec (header, navigation, design language)': find('spec'),
    'plan for coding agents': find('plan'),
    'consistency audit': find('audit'),
    'fixes log': find('fix'),
    'coverage sheet': sheet[:6],
    'frame index page': [f for f in files if os.path.basename(f).lower() == 'index.html'][:6],
    'readme': [f for f in files if os.path.basename(f).lower().startswith('readme')][:6],
}
big = [(f, os.path.getsize(os.path.join(PKG, f))) for f in files if os.path.getsize(os.path.join(PKG, f)) > MB50]

# ---- report ----------------------------------------------------------------------------
n = len(rows)
by_src = Counter(r['source'] for r in rows)
have = lambda key: sum(1 for r in rows if r[key])
noted = sum(1 for r in rows if r['note'] and not (r['day frame'] and r['night frame']))
lines = []
lines.append('# v12 coverage check (Control)\n')
lines.append('Package: `%s` (%d files). Sources: `v12/source` on assets-v12.\n' % (os.path.basename(PKG), len(files)))
lines.append('| Expected frames | v9.4 | calendar v10 picks | day frame | night frame | day render | night render | covered by a note | gaps |')
lines.append('|---|---|---|---|---|---|---|---|---|')
lines.append('| %d | %d | %d | %d | %d | %d | %d | %d | %d |' % (
    n, by_src['v9.4'], by_src['calendar v10'], have('day frame'), have('night frame'),
    have('day render'), have('night render'), noted, len(gaps)))
lines.append('')
lines.append('## Gaps (no v12 frame and no note)\n')
if gaps:
    sec_gap = Counter(g[2] for g in gaps)
    lines.append('By section: ' + ', '.join('%s %d' % kv for kv in sec_gap.most_common()) + '\n')
    for fid, source, section, miss in gaps[:400]:
        lines.append('- `%s` (%s, %s): missing %s' % (fid, source, section, miss))
    if len(gaps) > 400:
        lines.append('- ... and %d more (see coverage-check.csv)' % (len(gaps) - 400))
else:
    lines.append('None.')
lines.append('')
lines.append('## Frames covered by a note instead of a frame\n')
nn = [(r['frame'], r['note']) for r in rows if r['note'] and not (r['day frame'] and r['night frame'])]
lines += ['- `%s`: %s' % x for x in nn[:200]] or ['None.']
lines.append('')
lines.append('## Renders\n')
lines.append('%d of %d expected frames have a day render, %d a night render.\n' % (have('day render'), n, have('night render')))
lines.append('## Links\n')
if broken:
    lines.append('%d broken relative references (kind, target, count):\n' % len(broken))
    lines += ['- %s `%s` x%d' % (k[0], k[1], c) for k, c in broken.most_common(60)]
else:
    lines.append('Every relative reference in the frames and their stylesheets resolves.')
lines.append('')
if approutes:
    lines.append('In-app route links (not files, fine in mockups): %d distinct, for example %s.' % (
        len(approutes), ', '.join('`%s`' % k for k, _ in approutes.most_common(6))))
    lines.append('')
if external:
    lines.append('%d external (network) references; frames should work offline:\n' % len(external))
    lines += ['- `%s` x%d' % kv for kv in external.most_common(30)]
else:
    lines.append('No external (network) references.')
lines.append('')
lines.append('## Documents\n')
for k, v in docs.items():
    lines.append('- %s: %s' % (k, ', '.join('`%s`' % x for x in v) if v else '**missing**'))
lines.append('')
lines.append('## Other frames in the package (not in the expected list)\n')
lines.append('%d: %s' % (len(extra), ', '.join('`%s`' % x for x in extra[:80]) + (' ...' if len(extra) > 80 else '')))
lines.append('')
lines.append('## Files over 50 MB\n')
lines += ['- `%s` %.1f MB' % (f, s / 1048576) for f, s in big] or ['None.']
open(os.path.join(OUT, 'coverage-check.md'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
print('expected', n, 'gaps', len(gaps), 'noted', noted, 'day', have('day frame'), 'night', have('night frame'),
      'renders', have('day render'), have('night render'), 'broken', len(broken), 'external', len(external),
      'extra', len(extra), 'big', len(big))
