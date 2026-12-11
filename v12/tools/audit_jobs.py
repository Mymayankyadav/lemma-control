"""Build audit jobs (one per output frame and mode) from the transform jobs.
Usage: python3 -I audit_jobs.py <transform jobs.json> <out audit jobs.json> [filter...]"""
import json, sys
jobs = json.load(open(sys.argv[1], encoding='utf-8'))
flt = sys.argv[3:]
out = []
for j in jobs:
    if flt and not any(f in j['id'] for f in flt): continue
    a = j['args']
    out.append({'id': j['id'], 'src': j['out'], 'w': j['w'], 'h': j['h'], 'settle': 120,
                'args': {'spec': {'hub': a.get('hub') if a.get('nav') in ('app', 'browser') else None,
                                  'sheet': a.get('sheet')},
                         'art': bool(a.get('art')), 'lockupOk': bool(a.get('lockupOk'))}})
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'))
print('audit jobs', len(out))
