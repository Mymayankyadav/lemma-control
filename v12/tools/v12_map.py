"""v12 screen map: every v9.4 family and every calendar-v10 pick -> one header tier,
one navigation state and the page fixes the transform applies.

Output: data/map.json  {frame_id: spec}
Usage: python3 -I v12_map.py <repo v12/source> <data dir>
"""
import csv, json, os, re, sys

SRC, DATA = sys.argv[1], sys.argv[2]
fi = json.load(open(os.path.join(SRC, 'v9.4/frames/frame-index.json'), encoding='utf-8'))
oldh = json.load(open(os.path.join(DATA, 'oldheaders.json'), encoding='utf-8'))
inv = {}
for line in open(os.path.join(DATA, 'inv-v94-day.jsonl'), encoding='utf-8'):
    r = json.loads(line); inv[r['id']] = r

HUBS = ['today', 'study', 'calendar', 'life', 'progress']
HUB_TITLE = {h: h.capitalize() for h in HUBS}
HUB_ACTIONS = [{'icon': 'search', 'label': 'Search'}, {'icon': 'inbox', 'label': 'Inbox, 6 waiting', 'badge': '6'},
               {'icon': 'more', 'label': 'More'}]

# Calendar v9.4 views superseded by the v10 recommended picks (v11 calendar re-pick, brief: Day A,
# Three days A, Week A, Month A, Agenda C, Create A).
SUPERSEDED = {
    'calendar': 'cal10-01-day-plan-a',
    'calendar-week': 'cal10-03-week-board-a',
    'calendar-month': 'cal10-04-month-overview-a',
    'calendar-agenda': 'cal10-05-agenda-c',
    'calendar-block-new': 'cal10-07-create-block-a',
    'calendar-block-detail': 'cal10-14-block-details-b',
    'calendar-block-delete': 'cal10-11-delete-undo-a',
    'calendar-planner': 'cal10-16-morning-planning-b',
}

TABS_SEL = ['nav.v8-shell-money-tabs', 'nav.pr-tabs', 'nav.v7-hub-tabs', 'div.v7-tabs[role=tablist]',
            'nav.cp-tabs', 'nav.v7-tabbar']
CHIPS_SEL = ['nav.mn-tabs']

# Art: allowed placements only (welcome and first use, empty states, free days, end of a round
# or session, milestones, app states). Everything else loses decorative art.
ART = {
    'welcome': ('L0001', 'hero'), 'today-first-use': ('L0001', 'hero'), 'today-empty': ('L0321', 'empty'),
    'today-error': ('L0883', 'empty'), 'close-day': ('L0325', 'hero'),
    'review-done': ('L0124', 'hero'), 'review-round-complete': ('L0124', 'hero'),
    'v92-goals-milestones': ('L0975', 'hero'), 'v92-mindful-reflection': ('L0950', 'hero'),
    'money-unavailable': ('L0449', 'empty'), 'reader-empty': ('L0058', 'empty'),
    'native-history-empty': ('L0643', 'empty'), 'native-ask-pins-empty': ('L0643', 'empty'),
    'not-found': ('L0870', 'empty'), 'components-empty': ('L0009', 'empty'),
    'components-error': ('L0883', 'empty'),
    'cal10-40-empty-calendar-a': ('L0348', 'hero'),
    # Sign in opens with a picture (v9.4 drew it behind the page head); v12 puts the scene first in the page, under the bar
    'sign-in': ('L0851', 'hero', 'first'),
}

def back_parent(label):
    """'Back to Library' -> 'Library'; generic Back -> None."""
    if not label: return None
    m = re.match(r'(?:Back to|Return to)\s+(.+)', label)
    if m:
        p = m.group(1).strip()
        return p[0].upper() + p[1:]
    return None

def name_title(name):
    """Frame name 'Spend · Budgets' -> 'Budgets'; 'Phone data' -> 'Phone data'."""
    parts = [p.strip() for p in name.split('·')]
    return parts[-1] if len(parts) > 1 else parts[0]

def base(tier, title, hub=None, sub=None, lead=None, actions=None, nav='app', **kw):
    lead = lead or {'hub': 'mark', 'detail': 'back', 'focus': 'close', 'sheet': None}[tier]
    d = dict(tier=tier, title=title, sub=sub, lead=lead, actions=actions if actions is not None else (HUB_ACTIONS if tier == 'hub' else []),
             nav=nav, hub=hub)
    d.update(kw)
    return d

def hub(h, **kw):
    return base('hub', HUB_TITLE[h], hub=h, **kw)

def detail(title, h, sub=None, actions=None, nav='app', **kw):
    return base('detail', title, hub=h, sub=sub, actions=actions or [], nav=nav, **kw)

def focus(title, sub=None, action=None, h=None, **kw):
    return base('focus', title, hub=h, sub=sub, actions=[action] if action else [], nav='none', **kw)

A = lambda icon, label, **k: dict(icon=icon, label=label, **k)
MORE = lambda label='More': A('more', label)
SEARCH = lambda label='Search': A('search', label)

MONEY_SECTION_PAGES = {'money-overview', 'money-spend', 'money-invest', 'money-decisions', 'money-supplies', 'money-unavailable'}
MONEY_TITLES = {
    'money-account-created': 'Account setup', 'money-ask': 'Ask Lemma', 'money-chat-permissions': 'Chat permissions',
    'money-decision-fixture': 'Decision', 'money-entry-corrected': 'Entry', 'money-entry-created': 'New entry',
    'money-execution': 'Handoff', 'money-holding-created': 'New holding', 'money-invest-import-preview': 'Import investments',
    'money-kite-connected': 'Kite access', 'money-plan-fixture': 'Investment plan', 'money-proposal': 'Proposal',
    'money-proposal-reviewed': 'Proposal', 'money-receipt-verified': 'Receipt', 'money-statement-commit': 'Statement proof',
    'money-statement-fixture': 'Statement proof', 'money-supply-created': 'New supply', 'money-supply-history': 'Supply history',
    'money-v7-cash-check': 'Check a purchase', 'money-v7-supply-check': 'Stock check', 'money-inbox': 'Money Inbox',
}


def spec_9_4(fam, section, name, oh):
    """Header and navigation for one v9.4 family."""
    t_old = (oh or {}).get('title') or ''
    ctl = (oh or {}).get('controls') or []
    lead_label = ctl[0] if ctl else ''
    # --- Today ---
    if fam in ('today-after', 'today-first-use', 'today-capture', 'today-morning-brief', 'today-empty',
               'today-connected', 'today-loading', 'today-error', 'today-exam-countdown', 'v9-s06-today-bar',
               'life-today-hidden') or fam.startswith('capture-'):
        s = hub('today')
        if fam == 'today-morning-brief' or fam.startswith('capture-'):
            s['sheet'] = {'sel': ['dialog.v7-sheet[open]', 'dialog.v7-sheet'], 'title': None}
        return s
    if fam == 'close-day':
        return focus('Close the day', 'Mon 9 Nov', None)
    if fam == 'tasks':
        return hub('calendar', tabs_note='Schedule · Tasks (Tasks)')
    # --- Study hub sections ---
    if fam in ('navigation-after', 'review', 'paths', 'path-new', 'cards', 'practice'):
        s = hub('study')
        if fam == 'path-new':
            s['sheet'] = {'sel': ['dialog.v7-sheet[open]', 'dialog.v7-sheet'], 'title': None}
        return s
    if fam in ('inbox', 'inbox-plans'):
        return detail('Inbox', 'study', None, [A('filter', 'Filters')] if fam == 'inbox' else [])
    if fam.startswith('path') and fam not in ('paths', 'path-new'):
        sub = {'path-exam-countdown': 'Exam', 'path-exam-setup': 'Real Analysis'}.get(fam, 'Paths')
        s = detail(t_old or 'Path', 'study', sub, [MORE('More path actions')])
        if fam == 'path-exam-setup':
            s['sheet'] = {'sel': ['dialog.v7-sheet[open]', 'dialog.v7-sheet'], 'title': None}
        return s
    if fam == 'checkpoint':
        return detail('Compactness', 'study', 'Real Analysis', [])
    if fam == 'session':
        return detail('Session 7', 'study', 'Sessions', [MORE('More session actions')])
    if fam in ('proposal', 'proposal-compare'):
        return detail('Plan proposal' if fam == 'proposal' else 'Compare whole plan', 'study',
                      'Inbox' if fam == 'proposal' else 'Plan proposal', [])
    if fam in ('review-run', 'review-round', 'review-answer', 'review-scratch'):
        return focus('Review round', '1 of 20', A('undo', 'Undo last answer'))
    if fam in ('review-done', 'review-round-complete'):
        return detail('Review results', 'study', 'Study', [])
    if fam == 'card':
        return detail('Card', 'study', 'Cards', [MORE('More card actions')])
    if fam == 'atlas':
        return detail('Atlas', 'study', 'Study', [SEARCH('Search the Atlas'), A('list', 'Show as a list')],
                      rescue_search='.v7-atlas-bar input, .v7-atlas-bar [role=search], .v7-atlas-bar form')
    if fam == 'atlas-list':
        return detail('Atlas', 'study', 'Study', [SEARCH('Search the Atlas'), A('map', 'Show map')],
                      rescue_search='.v7-atlas-bar input, .v7-atlas-bar [role=search], .v7-atlas-bar form')
    if fam == 'week':
        return detail('The week', 'study', 'Study', [])
    if fam in ('time-log', 'progress', 'progress-learning'):
        return hub('progress')
    if fam in ('tutor-checkpoint', 'tutor-reading'):
        return focus('Real Analysis · CP4', 'Compactness · Step 3 of 4', A('timer', 'Study timer, 12:04', chip='12:04'),
                     rescue_status=True)
    if fam == 'tutor-exam':
        return focus('Linear Algebra midterm', 'Exam prep · 3 days to go', A('timer', 'Study timer, 12:04', chip='12:04'),
                     rescue_status=True)
    if fam == 'focus':
        return focus('Focus', 'No session running', None)
    if fam == 'focus-running':
        return focus('Focus', 'Running · Real Analysis', A('more', 'Timer details'))
    if fam == 'focus-paused':
        return focus('Focus', 'Paused · Real Analysis', A('more', 'Timer details'))
    if fam == 'welcome':
        return focus('Connect your tutor', 'Welcome · Step 1 of 3', None, lead='close', stack='pre', lockup_ok=True)
    if fam in ('pad', 'pad-library'):
        return detail('Lemma Pad', 'study', 'Offline' if fam == 'pad' else 'Library', [], nav='none', stack='pad')
    # --- Money (detail; Life stack; one tab row; Hide in the page) ---
    if section == 'Money':
        acts = [SEARCH('Search Money'), MORE('Money menu')]
        nm = PHONE_NAME.get(fam, name)
        head = nm.split('·')[0].strip()
        if fam in MONEY_SECTION_PAGES:
            return detail('Money', 'life', 'Life', acts, money=True)
        if '·' in nm and head in ('Spend', 'Invest', 'Decisions', 'Stock'):
            # a view inside one Money section: the Money bar, that section's tab current
            return detail('Money', 'life', 'Life', acts, money=True, money_tab=head)
        # a page below Money: its own title, Money as the parent, no section tab row
        return detail(MONEY_TITLES.get(fam, name_title(nm)), 'life', 'Money', acts, money=True, money_tabs_off=True)
    # --- Reader (detail; Study stack, Library) ---
    if fam in ('reader-library', 'reader-import', 'reader-empty', 'reader-source-pending'):
        s = hub('study', insert_tabs='study', active_tab='Library')
        if fam == 'reader-import':
            s['sheet'] = {'sel': ['div.pr-overlay'], 'title': 'Add reading'}
        return s
    if fam in ('source-reader', 'source-manager', 'source-edit', 'source-checked'):
        title = {'source-reader': 'Path source', 'source-manager': 'Manage sources', 'source-edit': 'Edit prepared page',
                 'source-checked': 'Page checked'}[fam]
        return detail(title, 'study', 'Library' if fam in ('source-reader', 'source-manager') else 'Manage sources', [])
    if section == 'Reader':
        book = t_old if t_old and t_old != 'Reader' else 'Reader'
        sub = (oh or {}).get('sub') or ''
        sub = sub.replace(book, '', 1).strip() if sub.startswith(book) else ('Library' if 'Library' in lead_label else 'Reading')
        s = detail(book, 'study', sub or 'Library', [SEARCH('Search book'), MORE('Reading tools')], nav='none', stack='reader')
        if fam in ('reader-contents', 'reader-topology-contents'):
            s['sheet'] = {'sel': ['div.pr-overlay'], 'title': 'Contents'}
        # reader-tools and reader-marks show their search and marks panels inline in the page (no overlay in v9.4)
        return s
    # --- Life ---
    if fam in ('life', 'life-web', 'life-memory', 'life-mail', 'life-money', 'life-progress',
               'life-memory-edit', 'life-memory-saved', 'life-memory-dismissed'):
        return hub('life')
    if fam == 'life-weekly':
        return detail('Weekly review', 'life', 'Life', [])
    if fam.startswith('life-mail-'):
        return detail('Mail', 'life', 'Life', [MORE('Mail actions')])
    if fam == 'life-web-collection':
        return detail('Analysis reading list', 'life', 'Web', [MORE('Collection actions')])
    if fam.startswith('native-') and section == 'Life':
        return detail(name_title(name) if '·' not in name else name.split('·')[0].strip(), None,
                      'Settings · Phone data' if fam != 'native-phone-data' else 'Settings', [], nav='none', stack='settings',
                      sub_title=name_title(name) if '·' in name else None)
    # --- Browser (Life › Web) ---
    if fam in ('more',):
        return detail('More', 'today', None, [], nav='app')
    if fam == 'more-notebook':
        return detail('Notebook', 'today', 'More', [MORE('Notebook actions')])
    if section == 'Browser':
        hdr = (oh or {}).get('sel') or ''
        if 'v91-browser-pagebar' in hdr:
            return detail(t_old or name, 'life', 'Browser', [A('menu-v', 'Browser menu')])
        if fam in PAGEBAR_FAMS:
            # a browser library page (history, bookmarks, pins, memories...) is a detail screen on every device
            return detail(PAGEBAR_FAMS[fam] or name, 'life', 'Browser', [A('menu-v', 'Browser menu')])
        if fam in ('v9-b03-tab-switcher',):
            return detail('Tabs', 'life', 'Browser', [SEARCH('Search tabs'), A('plus', 'New tab')], rescue_tabs=True)
        if fam == 'v9-b04-tab-list-search':
            return detail('Search tabs', 'life', 'Browser', [A('plus', 'New tab')], rescue_search='.apphdr input, .apphdr [role=search]')
        if fam == 'v9-b13-downloads':
            return detail('Downloads', 'life', 'Browser', [SEARCH('Search downloads')])
        if fam == 'v9-b14-settings-browser':
            return detail('Browser settings', None, 'Settings', [], nav='none', stack='settings')
        if fam == 'v9-b12-delete-data':
            return detail('History', 'life', 'Browser', [A('menu-v', 'Browser menu')], sheet={'sel': WEB_SHEETS, 'title': None, 'optional': False})
        if fam == 'browser-handoff-sent':
            return webview('Handoff preview', 'Pixel 8 · understory.garden', fam)
        return webview(None, None, fam)
    # --- Security / Connections / Settings ---
    if fam in ('sign-in', 'sign-in-provider', 'oauth-consent', 'oauth-consent-ready', 'oauth-consent-study'):
        title = {'sign-in': 'Sign in', 'sign-in-provider': 'Sign in', 'oauth-consent': 'Review access',
                 'oauth-consent-ready': 'Review access', 'oauth-consent-study': 'Review access'}[fam]
        sub = {'sign-in-provider': 'Example workspace', 'oauth-consent-ready': 'Gmail for Life Mail',
               'oauth-consent-study': 'Study tutor'}.get(fam)
        return detail(title, None, sub, [], nav='none', stack='pre')
    if fam in ('settings-security', 'settings-security-granted'):
        return detail('Security', None, 'Settings', [], nav='none', stack='settings')
    if section == 'Connections':
        return detail('Connections' if fam in ('settings-integrations', 'connections') else name_title(name).replace('Integrations', 'Connected apps'),
                      None, 'Settings' if fam in ('settings-integrations', 'connections') else 'Connections', [], nav='none', stack='settings')
    if section == 'Settings and Appearance':
        if fam == 'settings':
            return detail('Settings', None, None, [SEARCH('Search settings')], nav='none', stack='settings')
        if fam == 'not-found':
            return detail('Page not found', 'today', None, [], nav='app')
        if fam == 'kit':
            return detail('Component kit', None, 'Settings', [], nav='none', stack='settings')
        parents = {'settings-study-advanced': 'Study settings', 'settings-tutor-connect': 'Tutor settings',
                   'settings-capacity': 'Planning', 'settings-study-goal': 'Planning', 'settings-backup': 'Data and account',
                   'settings-capture-token': 'Data and account', 'settings-delete': 'Data and account'}
        if fam.startswith('settings-subject-'):
            parents[fam] = 'Subjects'
        title = name_title(name)
        if fam == 'settings-tutor-connect': title = 'Connector setup'
        return detail(title, None, parents.get(fam, 'Settings'), [SEARCH('Search settings')] if fam == 'settings-appearance' else [],
                      nav='none', stack='settings', show_artwork_switch=(fam == 'settings-appearance'))
    if section == 'Components':
        return detail('Components', None, name_title(name) if fam != 'components-shell' else 'Shell components',
                      [], nav='none', stack='settings')
    if section == 'New suggested features':
        return detail('Study goals' if fam == 'product-planning-goals' else 'Edit study goal', 'study',
                      'Planning' if fam == 'product-planning-goals' else 'Study goals', [])
    # --- Companion (over a browser web view) ---
    if section == 'Companion':
        if fam == 'v9-c14-research-report':
            return detail('Research report', 'life', 'Companion', [A('share', 'Share report')])
        return webview(None, None, fam, companion=True)
    # --- Mini browser hosts ---
    if section == 'Mini browser':
        if fam in ('v9-m01-tutor-docked', 'v9-m04-docked-keyboard'):
            return focus('Linear algebra · Tutor', 'Browser docked', A('more', 'Tutor workspace'))
        if fam == 'v9-m07-desktop-popout':
            return focus('Tutor · Pop-out browser', 'nptel.ac.in', A('more', 'Window options'))
        return detail('Topology notes', 'study', 'Library', [SEARCH('Search book'), MORE('Reading tools')], nav='none', stack='reader')
    # --- Lemma bar (search takeover: sheet tier, full height) ---
    if section == 'Lemma bar':
        return base('sheet', 'Search Lemma', hub=None, lead=None, actions=[], nav='none', fullsheet=True)
    # --- Analytics: Goals and habits ---
    if fam.startswith('v92-goals-'):
        if fam == 'v92-goals-overview':
            return detail('Goals and habits', 'progress', 'Progress', [A('plus', 'Create a goal')])
        return detail(name, 'progress', 'Goals and habits', [])
    if fam.startswith('v92-mindful-'):
        if fam in ('v92-mindful-player', 'v92-mindful-paused'):
            return focus('Mindful practice', 'Breathing · 5 min' + (' · Paused' if fam.endswith('paused') else ''), A('more', 'Practice options'))
        if fam == 'v92-mindful-library':
            return detail('Mindful practice', 'life', 'Life', [])
        return detail(name, 'life', 'Mindful practice', [])
    return None

WEB_SHEETS = ['.phone > .sheet', '.phone > .msheet', '.phone > .osheet', '.phone > .full', '.tablet > .sheet', '.desk > .sheet',
              'div.br-overlay.br-modal', 'div.br-overlay.br-sheet', 'div.br-overlay']

def webview(title, domain, fam, companion=False):
    """Browser web view: focus-tier context bar on phone + the browser toolbar in the navigation band."""
    return dict(tier='focus', title=title, sub=domain, lead='close', actions=[A('site', 'Site information')],
                nav='browser', hub='life', webview=True, companion=companion,
                sheet={'sel': WEB_SHEETS, 'title': 'Claude' if companion else None, 'optional': True})

# families whose phone frame uses the browser page bar (library pages): same detail bar on tablet and desktop
PAGEBAR_FAMS = {}
for f in fi['frames']:
    o = oldh.get(f['id']) or {}
    if 'v91-browser-pagebar' in (o.get('sel') or ''):
        PAGEBAR_FAMS.setdefault(f['family'], o.get('title') or '')
# web views whose v9.4 frame has no address row: the page's site where the frames make it plain
WEB_DOMAINS = {'native-browser-fullscreen': 'understory.garden', 'v9-b11-site-info': 'kredl.karnataka.gov.in',
               # v9 phone browser frames carry the site only as a page heading; domains are the ones v9.4 uses elsewhere
               'v9-b02-omnibox': 'understory.garden', 'v9-b05-menu': 'meridiandaily.example', 'v9-b06-link-menu': 'understory.garden',
               'v9-b07-image-menu': 'kettlecraft.in', 'v9-b10-reader-listen': 'mnre.gov.in', 'v9-c01-companion-live': 'studyhub.in',
               'v9-c02-companion-handoff': 'hearthside.in', 'v9-c03-pick-element': 'fieldnotes.example', 'v9-c04-draw': 'studyhub.in',
               'v9-c05-draw-sent': 'studyhub.in', 'native-payment-app': 'fieldwork.example'}

PHONE_NAME = {f['family']: f['name'] for f in fi['frames'] if f['device'] == 'phone'}
specs = {}
for f in fi['frames']:
    fam, dev = f['family'], f['device']
    fid = f['id']
    if fam in SUPERSEDED:
        specs[fid] = {'superseded_by': f"{SUPERSEDED[fam]}-{dev}", 'family': fam, 'section': f['section'], 'device': dev, 'name': f['name']}
        continue
    s = spec_9_4(fam, f['section'], f['name'], oldh.get(fid))
    if s is None:
        raise SystemExit('no spec for ' + fid)
    if fid == 'v9-s07-desktop-bar-web':
        # desktop Lemma bar: a dialog over Today (sheets are dialogs on tablet and desktop), keeping its own search row
        s = hub('today')
        s['sheet'] = {'sel': ['div.panel.v91-search-surface'], 'title': 'Search Lemma', 'keepHeads': True}
    s.update(family=fam, section=f['section'], device=dev, name=f['name'], source='v9.4')
    if s.get('webview') and not s.get('sub') and fam in WEB_DOMAINS: s['domain'] = WEB_DOMAINS[fam]
    if fam in ART: s['art'] = {'id': ART[fam][0], 'size': ART[fam][1], 'first': len(ART[fam]) > 2 and ART[fam][2] == 'first'}
    specs[fid] = s

# --- calendar v10 picks ---
CORE = {'01': 'Day', '02': '3 days', '03': 'Week', '04': 'Month', '05': 'Agenda', '07': 'Day'}
for line in open(os.path.join(DATA, '..', 'dl', 'cal-picks.txt')):
    p = line.strip()
    if '/day/' not in p: continue
    stem = os.path.basename(p)[:-5]
    m = re.match(r'(cal10-(\d\d)-[\w-]+?)-(phone|ipad|web)$', stem)
    fam, num, dev = m.group(1), m.group(2), m.group(3)
    calinv = None
    if num in CORE:
        s = hub('calendar', insert_tabs='calendar', active_tab='Schedule', strip=CORE[num])
    elif num == '15':
        s = hub('calendar', insert_tabs='calendar', active_tab='Tasks')
    elif num == '24':
        s = focus('Continuity problem sheet', 'Real Analysis · 15:00–15:50', A('timer', 'Focus timer, 25:00', chip='25:00'))
    elif num == '40':
        s = hub('calendar', insert_tabs='calendar', active_tab='Schedule', strip='Day')
    else:
        s = detail(None, 'calendar', 'Calendar', [])  # title filled from the page h1 by the transform
    s.update(family=fam, section='Calendar (v10 picks)', device=dev, name=fam, source='calendar-v10', cal_num=num,
             cal_kind=('cc' if int(num) <= 14 else 'p10' if int(num) <= 27 else 'cx'))
    if fam in ART: s['art'] = {'id': ART[fam][0], 'size': ART[fam][1]}
    specs[stem] = s

json.dump(specs, open(os.path.join(DATA, 'map.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
import collections
print(len(specs), collections.Counter(s.get('tier', 'superseded') for s in specs.values()))
print(collections.Counter((s.get('nav'), s.get('stack')) for s in specs.values() if 'tier' in s))
