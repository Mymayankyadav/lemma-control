"""Summarise the v12 consistency audit.
Usage: python3 -I audit_report.py <audit.jsonl> <transform report jsonl[,more]> <out md> <out csv> [fixes.md]
Reads the per-frame audit results (v12_audit.js) and the transform reports (v12_transform.js)."""
import json, sys, csv, collections, re, os

audit_path, rep_paths, out_md, out_csv = sys.argv[1], sys.argv[2].split(','), sys.argv[3], sys.argv[4]
fixes_md = sys.argv[5] if len(sys.argv) > 5 else None

res = {}
errors = []
for l in open(audit_path, encoding='utf-8'):
    r = json.loads(l)
    if 'error' in r:
        errors.append(r)
        continue
    res[r['id']] = r
reps = {}
for p in rep_paths:
    if not os.path.exists(p):
        continue
    for l in open(p, encoding='utf-8'):
        r = json.loads(l)
        reps[r['id']] = r

GROUPS = [
    ('Header', ['header.one', 'header.geometry', 'header.under-status', 'header.tier', 'header.background', 'header.hairline',
                'title.text', 'title.type', 'title.colour', 'title.h1', 'title.centred', 'title.subline',
                'lead.kind', 'lead.position', 'actions.count', 'actions.hub-set', 'actions.no-hub-actions', 'actions.trailing-edge']),
    ('Picture-header rule', ['picture.content-below-bar', 'picture.viewport-clips', 'picture.nothing-outside-viewport', 'picture.below-bar']),
    ('Logo', ['logo.count', 'logo.position', 'logo.colours', 'logo.lockup']),
    ('Navigation (phone)', ['nav.one', 'nav.geometry', 'nav.order', 'nav.active', 'nav.active-style', 'nav.fab', 'nav.surface',
                            'nav.targets', 'nav.labels', 'nav.hidden', 'nav.tablet']),
    ('Rail (tablet, desktop)', ['rail.geometry', 'rail.order', 'rail.active', 'rail.targets', 'rail.present']),
    ('Icons, targets, type', ['icons.one-set', 'icons.size', 'targets.44', 'type.chrome-min-12']),
    ('Tabs', ['tabs.style', 'tabs.single-row']),
    ('Tokens', ['tokens.page', 'tokens.bar-icons', 'tokens.badge']),
    ('Sheets', ['sheet.head', 'sheet.present', 'sheet.on-top']),
    ('Layers', ['layers.no-overlay']),
    ('Artwork', ['art.placement', 'art.legacy', 'art.not-behind-text', 'art.not-in-bars', 'art.content-kept']),
]
DESC = {
    'header.one': 'exactly one app bar (or one sheet head on a full-height sheet)',
    'header.geometry': 'bar at y 36, 56 high, full width (phone); y 0, 64 high, from the rail edge (tablet, desktop)',
    'header.under-status': 'phone bar sits directly under the 36 status bar',
    'header.tier': 'bar tier matches the screen tier',
    'header.background': 'bar background is the page token',
    'header.hairline': '1 px hairline under the bar in the hairline token',
    'title.text': 'bar has a title',
    'title.type': 'title size and weight for the tier (18/17/15 phone, 21 or 17 large), Instrument Sans 600',
    'title.colour': 'title in the text token',
    'title.h1': 'bar title is the screen h1',
    'title.centred': 'focus titles centred on the bar',
    'title.subline': 'parent or step line is 12 px',
    'lead.kind': 'lead slot is mark (phone hub), Back (detail), Close (focus), none (sheet, large hub)',
    'lead.position': 'lead slot 44 x 44 at the bar inset, vertically centred',
    'actions.count': 'at most 3 (hub), 2 (detail), 1 (focus, sheet) actions',
    'actions.hub-set': 'hub actions are exactly Search, Inbox, More',
    'actions.no-hub-actions': 'detail bars never carry Inbox',
    'actions.trailing-edge': 'last action 8 (phone) or 14 (large) from the right edge',
    'picture.content-below-bar': 'page viewport starts at or below the bottom of the bar and its rows',
    'picture.viewport-clips': 'page viewport clips, so nothing paints above or behind the bar',
    'picture.nothing-outside-viewport': 'every visible element is chrome or inside the page viewport',
    'picture.below-bar': 'the first picture in view starts below the bar',
    'logo.count': 'one mark per screen (phone hubs, tablet and desktop rail), no legacy brand marks',
    'logo.position': 'mark at x 16 in the phone hub bar, or at the top of the rail',
    'logo.colours': 'mark tile and ink tokens',
    'logo.lockup': 'lockup only on entry screens and the desktop rail',
    'nav.one': 'one bottom navigation on app and browser screens',
    'nav.geometry': 'floating bar 12 from the sides, 20 from the bottom, 64 high',
    'nav.order': 'Today, Study, Calendar, Life, Progress (browser: Back, Forward, Tabs, Ask, Menu)',
    'nav.active': 'exactly one current item, the screen\'s hub',
    'nav.active-style': 'current item: accent-soft pill, accent-ink',
    'nav.fab': 'Capture FAB 56 x 56, radius 18',
    'nav.surface': 'bar in the surface token, radius 24',
    'nav.targets': 'items at least 44 x 44',
    'nav.labels': 'labels 12 px',
    'nav.hidden': 'no bottom navigation on focus, settings, sign-in, reader, pad and full-height sheet screens',
    'nav.tablet': 'no phone navigation on tablet or desktop',
    'rail.geometry': 'rail at x 0, full height, 80 (tablet) or 240 (desktop) wide',
    'rail.order': 'rail items Today, Study, Calendar, Life, Progress',
    'rail.active': 'exactly one current rail item (none in the Settings stack)',
    'rail.targets': 'rail items at least 44 x 44',
    'rail.present': 'rail present on app and browser screens, absent on focus, sign-in, reader and pad screens',
    'icons.one-set': 'every chrome icon is from the v12 set',
    'icons.size': 'chrome icons drawn at 22 px',
    'targets.44': 'chrome targets at least 44 (chips 32 visual minimum, tabs 44 high)',
    'type.chrome-min-12': 'no chrome text under 12 px',
    'tabs.style': 'tab rows 44 high, 15 px labels, one current tab with a 2.5 accent underline and 600 weight',
    'tabs.single-row': 'never two tab rows stacked',
    'tokens.page': 'page background is the page token',
    'tokens.bar-icons': 'bar icons in the text token',
    'tokens.badge': 'badge in accent with on-accent text',
    'sheet.head': 'sheet head 56 high, grabber on phone only, title 18/600, Close only',
    'sheet.present': 'screens defined with a sheet show exactly one sheet head',
    'sheet.on-top': 'a sheet is the topmost layer at its head (above the page, the chrome and the scrim)',
    'layers.no-overlay': 'no full-screen overlay left from v9.4 paints over the page, the chrome or a sheet (one v12 scrim, under the sheet)',
    'art.placement': 'catalogue scenes only on allowed placements, and present there',
    'art.legacy': 'no v9.4 decorative picture left in the page',
    'art.not-behind-text': 'no scene overlaps text',
    'art.not-in-bars': 'no picture in a bar, navigation or rail',
    'art.content-kept': 'nothing removed as decoration holds words, a labelled image or maths',
}

checks_seen = collections.OrderedDict()
for g, ks in GROUPS:
    for k in ks:
        checks_seen[k] = g
stat = collections.defaultdict(lambda: collections.Counter())
failing = collections.defaultdict(list)
for fid, r in res.items():
    for k, v in r['checks'].items():
        if k not in checks_seen:
            checks_seen[k] = 'Other'
        if v.startswith('FAIL'):
            stat[k]['fail'] += 1
            failing[k].append((fid, v[6:]))
        else:
            stat[k]['pass'] += 1

# day/night parity
parity_fail = []
by_frame = collections.defaultdict(dict)
for fid, r in res.items():
    f, m = fid.split('@')
    by_frame[f][m] = r
for f, mm in by_frame.items():
    if 'day' in mm and 'night' in mm and mm['day'].get('sig') != mm['night'].get('sig'):
        parity_fail.append(f)

frames_total = len(res)
frames_clean = sum(1 for r in res.values() if not r.get('fails'))
devs = collections.Counter(r['dev'] for r in res.values())
tiers = collections.Counter(r['tier'] for r in res.values())

# transform report: what the generator changed on the way from v9.4
retired = collections.Counter()
hidden_c = collections.Counter()
rescued = collections.Counter()
art = collections.Counter()
notes = collections.Counter()
for fid, r in reps.items():
    for x in r.get('retired', []):
        m = re.search(r'\(([^)]*)\)\s*$', x)
        why = m.group(1) if m else 'other'
        sel = x.split(' (')[0]
        retired[(why, sel.split('.')[0] + ('.' + sel.split('.')[1] if '.' in sel else ''))] += 1
    for x in r.get('hidden', []):
        m = re.search(r'\(([^)]*)\)\s*$', x)
        hidden_c[m.group(1) if m else 'other'] += 1
    for x in r.get('rescued', []):
        rescued[x.split(':')[0]] += 1
    for x in r.get('art', []):
        art[x.split(' ')[0]] += 1
    for x in r.get('notes', []):
        notes[re.sub(r'\d+', 'N', x.split(':')[0])[:70]] += 1
header_variants = sorted({sel for (why, sel) in retired if why == 'v9.4 header'})
shell_variants = sorted({sel for (why, sel) in retired if why in ('v9.4 shell', 'v9.4 dock')})

L = []
L.append('# Lemma v12: consistency audit\n')
L.append(f'Every v12 frame was loaded in Chromium at its device size and measured against one header spec, one navigation spec and the v12 design language (`v12-spec.md`). '
         f'Frames audited: **{frames_total}** ({devs.get("phone", 0)} phone, {devs.get("tablet", 0)} tablet, {devs.get("desktop", 0)} desktop; day and night). '
         f'Frames passing every check: **{frames_clean}**. Frames that failed to load: {len(errors)}.\n')
L.append(f'Tiers: ' + ', '.join(f'{k} {v}' for k, v in tiers.most_common()) + '.\n')
L.append('## 1. What was checked, and the result\n')
L.append('| Group | Check | Rule | Pass | Fail |')
L.append('|---|---|---|---|---|')
for k, g in checks_seen.items():
    s = stat.get(k)
    if not s:
        continue
    L.append(f'| {g} | `{k}` | {DESC.get(k, "")} | {s["pass"]} | {s["fail"]} |')
L.append(f'| Day and night | `parity` | same tier, title, actions, navigation, marks, tab rows, sheet heads and scenes in both modes | {len(by_frame) - len(parity_fail)} | {len(parity_fail)} |')
L.append('')
L.append('## 2. Open failures\n')
if not any(failing.values()) and not parity_fail:
    L.append('None. Every audited frame passes every check.\n')
for k, items in failing.items():
    L.append(f'### `{k}`: {len(items)} frame(s)\n')
    for fid, why in items[:25]:
        L.append(f'- `{fid}`: {why}')
    if len(items) > 25:
        L.append(f'- and {len(items) - 25} more (see the CSV)')
    L.append('')
if parity_fail:
    L.append(f'### Day and night parity: {len(parity_fail)} frame(s)\n')
    for f in parity_fail[:25]:
        L.append(f'- `{f}`')
    L.append('')
L.append('## 3. What v12 changed to make the app consistent\n')
L.append(f'Measured from the generator reports for {len(reps)} frames.\n')
L.append(f'- **Headers.** {len(header_variants)} different v9.4 header components were replaced by the one v12 app bar: ' + ', '.join(f'`{h}`' for h in header_variants) + '.')
L.append(f'- **Navigation and shell.** {len(shell_variants)} different v9.4 shell parts (status bars, docks, rails, browser chrome, decorative grounds) were replaced by the v12 status bar, bottom navigation, rail and browser band: ' + ', '.join(f'`{h}`' for h in shell_variants) + '.')
tot_ret = collections.Counter()
for (why, sel), c in retired.items():
    tot_ret[why] += c
L.append('- **Elements retired** (kept in the DOM, never shown): ' + ', '.join(f'{why} {c}' for why, c in tot_ret.most_common()) + '.')
L.append('- **Elements hidden**: ' + ', '.join(f'{why} {c}' for why, c in hidden_c.most_common(12)) + '.')
if rescued:
    L.append('- **Controls rescued from old headers** (into the row under the bar, or the top band of the full-height Lemma bar; Money\'s Hide goes beside the page heading): ' + ', '.join(f'{why} {c}' for why, c in rescued.most_common()) + '.')
L.append('- **Artwork**: ' + ', '.join(f'{why} {c}' for why, c in art.most_common()) + ' (scenes placed or inserted on allowed placements; every other v9.4 decorative picture removed).')
L.append('- **Layout repairs** recorded by the generator: ' + ', '.join(f'{n} ({c})' for n, c in notes.most_common(14)) + '.')
L.append('')
if fixes_md and os.path.exists(fixes_md):
    L.append(open(fixes_md, encoding='utf-8').read())
L.append('\n## 5. Observations not changed\n')
small = [r for r in res.values() if r.get('info', {}).get('pageSmallText')]
L.append(f'- v9.4 page content uses text under 12 px (meta lines, chart labels) on {len(small)} frames. The v12 chrome never does; page typography is left to the screen builds.')
open(out_md, 'w', encoding='utf-8').write('\n'.join(L) + '\n')

keys = list(checks_seen.keys())
with open(out_csv, 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(['frame', 'mode', 'device', 'tier', 'fails'] + keys + ['parity'])
    for fid in sorted(res):
        r = res[fid]
        fr, m = fid.split('@')
        w.writerow([fr, m, r['dev'], r['tier'], ' '.join(r.get('fails', []))] +
                   [r['checks'].get(k, '') for k in keys] + ['FAIL' if fr in parity_fail else 'ok'])
print('frames', frames_total, 'clean', frames_clean, 'errors', len(errors), 'parity fails', len(parity_fail))
for k, items in sorted(failing.items(), key=lambda x: -len(x[1])):
    print(len(items), k, '|', items[0][0], items[0][1][:120])
