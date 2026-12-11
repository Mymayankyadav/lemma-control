"""Write frames/index.html: every v12 frame by section, with day and night links per device.
Usage: python3 -I index_page.py <data dir> <out frames dir> [previews rel dir]"""
import json, os, sys, html, collections
DATA, FR = sys.argv[1], sys.argv[2]
PREV = sys.argv[3] if len(sys.argv) > 3 else None
spec = json.load(open(os.path.join(DATA, 'map.json'), encoding='utf-8'))
sec = collections.OrderedDict()
for fid, s in spec.items():
    if 'superseded_by' in s: continue
    key = s['section'] if s.get('source') == 'v9.4' else 'Calendar (v10 picks)'
    sec.setdefault(key, collections.OrderedDict()).setdefault(s['family'], {})[s['device']] = (fid, s)
e = html.escape
DEVN = {'phone': 'Phone', 'ipad': 'Tablet', 'web': 'Desktop'}
parts = ['<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
         '<title>Lemma v12 frames</title><style>',
         'body{margin:0;font:15px/1.45 system-ui,sans-serif;background:#FAF9F5;color:#141413}main{max-width:1100px;margin:0 auto;padding:32px 24px 64px}',
         'h1{font:600 28px/1.2 Georgia,serif;margin:0 0 8px}h2{font:600 19px/1.3 system-ui;margin:36px 0 8px;padding-top:12px;border-top:1px solid #E3E0D7}',
         'table{border-collapse:collapse;width:100%}td,th{padding:6px 8px;border-bottom:1px solid #E3E0D7;text-align:left;vertical-align:top;font-size:14px}',
         'th{color:#5E5D59;font-weight:600}a{color:#7E3150}small{color:#5E5D59}.tier{display:inline-block;padding:0 8px;border-radius:999px;background:#F3E4E8;color:#7E3150;font-size:12px}',
         '</style></head><body><main>',
         '<h1>Lemma v12 frames</h1>',
         f'<p>{sum(len(f) for f in sec.values())} screens; every screen in day and night, phone first with tablet and desktop where v9.4 had them. '
         'Shell spec: <code>v12-spec.md</code>. Audit: <code>v12-consistency-audit.md</code>. Coverage: <code>v12-coverage.csv</code>.</p>']
for name, fams in sec.items():
    parts.append(f'<h2>{e(name)} <small>({len(fams)} screens)</small></h2><table><tr><th>Screen</th><th>Bar</th><th>Phone</th><th>Tablet</th><th>Desktop</th></tr>')
    for fam, devs in fams.items():
        any_s = next(iter(devs.values()))[1]
        cells = []
        for d in ('phone', 'ipad', 'web'):
            if d in devs:
                fid = devs[d][0]
                links = []
                for m in ('day', 'night'):
                    if os.path.exists(os.path.join(FR, m, fid + '.html')):
                        links.append(f'<a href="{m}/{e(fid)}.html">{m}</a>')
                cells.append(' / '.join(links) or '<small>missing</small>')
            else:
                cells.append('<small>none in v9.4</small>')
        title = any_s.get('title') or '(page title)'
        parts.append(f'<tr><td>{e(any_s.get("name") or fam)}<br><small>{e(fam)}</small></td>'
                     f'<td><span class="tier">{e(any_s["tier"])}</span> {e(title)}</td>' + ''.join(f'<td>{c}</td>' for c in cells) + '</tr>')
    parts.append('</table>')
parts.append('</main></body></html>')
open(os.path.join(FR, 'index.html'), 'w', encoding='utf-8').write('\n'.join(parts))
print('index written', sum(len(f) for f in sec.values()))
