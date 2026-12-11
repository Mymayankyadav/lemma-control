"""Fill the v12 coverage checklist: every v9.4 screen -> its v12 frames, plus the calendar v10 picks.
Usage: python3 -I coverage.py <data dir> <out frames dir> <out csv>"""
import csv, json, os, sys, collections
DATA, FR, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
spec = json.load(open(os.path.join(DATA, 'map.json'), encoding='utf-8'))
rows = list(csv.DictReader(open(os.path.join(DATA, 'v12-coverage-checklist.csv'), encoding='utf-8')))
reps = {}
for name in ('rep-final.jsonl',):
    p = os.path.join(DATA, name)
    if os.path.exists(p):
        for l in open(p, encoding='utf-8'):
            r = json.loads(l); reps[r['id']] = r
def have(fid, mode='day'):
    return os.path.exists(os.path.join(FR, mode, fid + '.html'))
def cell(fid):
    if not fid or fid in ('-', '—'): return ''
    s = spec.get(fid)
    if s and 'superseded_by' in s:
        t = s['superseded_by']
        return f'superseded by frames/day/{t}.html' if have(t) else f'superseded by {t} (missing)'
    return f'frames/day/{fid}.html' if have(fid) else ('MISSING' if s else '')
def note(fids):
    out = []
    for fid in fids:
        s = spec.get(fid)
        if not s: continue
        if 'superseded_by' in s:
            out.append(f"Calendar view superseded by the v10 recommended pick {s['superseded_by'].rsplit('-', 1)[0]} (v11 calendar re-pick).")
            break
        bits = [f"{s['tier']} bar", f"title '{s.get('title') or '(page title)'}'"]
        if s.get('sub'): bits.append(f"line '{s['sub']}'")
        nav = s.get('nav') or 'none'
        bits.append({'app': f"bottom nav, {s.get('hub')} current", 'browser': 'browser toolbar in the nav band', 'none': 'no bottom nav'}[nav]
                    + (f" ({s['stack']} stack)" if s.get('stack') else ''))
        if s.get('insert_tabs'): bits.append(f"{s['insert_tabs']} tabs, {s.get('active_tab')} current")
        if s.get('strip'): bits.append(f"calendar strip ({s['strip']})")
        if s.get('sheet') and not s['sheet'].get('optional'): bits.append('sheet with v12 head')
        if s.get('fullsheet'): bits.append('full-height sheet')
        if s.get('art'): bits.append(f"artwork {s['art']['id']} ({s['art']['size']})")
        if s.get('money'): bits.append('Hide moved beside balances')
        out.append('; '.join(bits) + '.')
        break
    return ' '.join(out)
fields = list(rows[0].keys())
out_rows = []
counts = collections.Counter()
for r in rows:
    ph, tb, wb = r['v9.4 phone frame'], r['v9.4 tablet frame'], r['v9.4 web frame']
    r['v12 phone'], r['v12 tablet'], r['v12 web'] = cell(ph), cell(tb), cell(wb)
    ids = [x for x in (ph, tb, wb) if x and x not in ('-', '—')]
    nights = [x for x in ids if spec.get(x) and 'superseded_by' not in spec[x]]
    r['v12 night'] = 'yes, frames/night/ (same ids)' if nights and all(have(x, 'night') for x in nights) else ('superseded' if not nights else 'MISSING')
    r['v12 file or note'] = note(ids)
    for c in ('v12 phone', 'v12 tablet', 'v12 web'):
        v = r[c]
        counts['superseded' if v.startswith('superseded') else ('missing' if 'MISSING' in v else ('ok' if v else 'n/a'))] += 1
    out_rows.append(r)
# calendar v10 picks: new frames in v12
cal = collections.OrderedDict()
for fid, s in spec.items():
    if s.get('source') == 'calendar-v10':
        cal.setdefault(s['family'], {})[s['device']] = fid
for fam, devs in cal.items():
    s = spec[next(iter(devs.values()))]
    r = {k: '' for k in fields}
    r.update({'section': 'Calendar (v10 pick)', 'family': fam, 'screen': s.get('name') or fam, 'kind': 'screen',
              'v9.4 devices': '(new in v12: calendar v10 recommended pick)',
              'v12 phone': cell(devs.get('phone')), 'v12 tablet': cell(devs.get('ipad')), 'v12 web': cell(devs.get('web')),
              'v12 night': 'yes, frames/night/ (same ids)' if all(have(x, 'night') for x in devs.values()) else 'MISSING',
              'v12 file or note': note(list(devs.values()))})
    out_rows.append(r)
with open(OUT, 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=fields); w.writeheader(); w.writerows(out_rows)
print('rows', len(out_rows), dict(counts))
