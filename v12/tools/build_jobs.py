"""Turn data/map.json into transform jobs (one per frame and mode).
Usage: python3 -I build_jobs.py <repo v12/source> <data dir> <out frames dir> [filter-substring ...]"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from v12_chrome import build, sheet_head, lockup, DEV

SRC, DATA, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
filters = sys.argv[4:]
specs = json.load(open(os.path.join(DATA, 'map.json'), encoding='utf-8'))
SIZES = {'phone': (390, 844), 'ipad': (1180, 820), 'web': (1280, 800)}
# Money pages whose phone frame shows the Money section tabs get the same row on tablet and desktop
money_tab_fams = set()
for fid, s in specs.items():
    if s.get('source') == 'v9.4' and s.get('device') == 'phone' and s.get('money'):
        p = os.path.join(SRC, 'v9.4/frames/day', fid + '.html')
        if os.path.exists(p) and 'v8-shell-money-tabs' in open(p, encoding='utf-8', errors='replace').read():
            money_tab_fams.add(s['family'])
# the catalogue scenes the map places, copied next to the frames (assets/art/<id>.svg)
import glob, shutil
art_dir = os.path.join(OUT, 'assets', 'art'); os.makedirs(art_dir, exist_ok=True)
for aid in sorted({s['art']['id'] for s in specs.values() if s.get('art')}):
    hit = glob.glob(os.path.join(SRC, 'artwork', 'artwork', '*', aid + '-*.svg'))
    if not hit: raise SystemExit('artwork not in the catalogue: ' + aid)
    shutil.copyfile(hit[0], os.path.join(art_dir, aid + '.svg'))
jobs = []
for fid, s in specs.items():
    if 'superseded_by' in s: continue
    if filters and not any(f in fid for f in filters): continue
    dev = s['device']
    for mode in ('day', 'night'):
        if s['source'] == 'v9.4':
            src = os.path.join(SRC, 'v9.4/frames', mode, fid + '.html')
        else:
            src = os.path.join(SRC, 'calendar-v10/frames', mode, fid + '.html')
        chrome, g = build(s, dev)
        w, h = SIZES[dev]
        sheet = s.get('sheet')
        jobs.append({
            'id': f'{fid}@{mode}', 'frame': fid, 'mode': mode, 'src': src, 'out': os.path.join(OUT, mode, fid + '.html'),
            'w': w, 'h': h, 'settle': 450 if s['source'] != 'v9.4' else 120,
            'args': {
                'frame': fid, 'family': s['family'], 'source': s['source'], 'device': DEV[dev], 'mode': mode,
                'tier': s['tier'], 'nav': s.get('nav'), 'stack': s.get('stack'), 'hub': s.get('hub'),
                'chrome': chrome, 'geom': g, 'title': s.get('title'), 'sub': s.get('sub'),
                'sheet': sheet, 'sheetHead': sheet_head(sheet.get('title') if sheet else '') if sheet else None,
                'fullsheet': bool(s.get('fullsheet')), 'fullsheetHead': sheet_head(s.get('title')) if s.get('fullsheet') else None,
                'webview': bool(s.get('webview')), 'companion': bool(s.get('companion')),
                'money': bool(s.get('money')), 'art': s.get('art'), 'calKind': s.get('cal_kind'), 'calNum': s.get('cal_num'),
                'insertTabs': s.get('insert_tabs'), 'strip': s.get('strip'), 'lockupOk': bool(s.get('lockup_ok')),
                'rescueSearch': s.get('rescue_search'), 'rescueTabs': bool(s.get('rescue_tabs')), 'rescueStatus': bool(s.get('rescue_status')),
                'showArtworkSwitch': bool(s.get('show_artwork_switch')), 'lockupHtml': lockup(),
                'moneyTabs': s['family'] in money_tab_fams and dev != 'phone', 'domain': s.get('domain'), 'moneyTab': s.get('money_tab'), 'moneyTabsOff': bool(s.get('money_tabs_off')),
            }})
json.dump(jobs, open(os.path.join(DATA, 'jobs-transform.json'), 'w', encoding='utf-8'))
print('jobs', len(jobs))
