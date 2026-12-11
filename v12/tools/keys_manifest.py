"""Write the key-board manifest for keys.py. Usage: python3 -I keys_manifest.py <png dir> <v9.4 png dir> <out json>"""
import json, os, sys
P, O, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def v(fid, mode='day'): return os.path.join(P, mode, fid + '.png')
def row(items, mode='day'): return [[v(f, mode), f'{c}' + ('' if mode == 'day' else ' · night')] for f, c in items]
hubs = [('today-after-phone', 'Today'), ('navigation-after-phone', 'Study'), ('cal10-01-day-plan-a-phone', 'Calendar'), ('life-phone', 'Life'), ('progress-phone', 'Progress')]
man = [
 {'file': 'key-01-hubs-phone.png', 'title': 'Five hubs: one bar, one mark, one bottom navigation (phone)',
  'sub': 'Hub tier: mark, title 18/600, Search, Inbox (badge), More. Navigation order Today, Study, Calendar, Life, Progress; exactly one current. Day above, night below.',
  'rows': [row(hubs), row(hubs, 'night')]},
 {'file': 'key-02-header-tiers-phone.png', 'title': 'The four header tiers (phone)',
  'sub': 'Detail (Back, title, parent line), focus (Close, centred title and step line, one action), web view (focus bar over the browser band), sheet (grabber, title, Close) and the full-height Lemma bar.',
  'rows': [[[v('money-account-phone'), 'Detail · Money account'], [v('tutor-checkpoint-phone'), 'Focus · checkpoint tutor (timer chip)'],
            [v('native-nursery-phone'), 'Focus · browser web view'], [v('capture-task-phone'), 'Sheet · Capture over Today'], [v('v9-s01-lemmabar-empty-phone'), 'Sheet · Lemma bar (full height)']]]},
 {'file': 'key-03-picture-header-fix.png', 'title': 'The picture-header bug: the bar is at the top, the picture inside the page',
  'sub': 'Top row: v9.4 (the picture came first and the heading sat under it). Bottom row: v12. The app bar is drawn first on every screen; pictures live in the page below it.',
  'rows': [[[os.path.join(O, f + '.png'), 'v9.4 · ' + c] for f, c in [('sign-in-phone', 'Sign in'), ('review-done-phone', 'Review results'), ('welcome-phone', 'Welcome'), ('close-day-phone', 'Close the day')]],
           [[v(f), 'v12 · ' + c] for f, c in [('sign-in-phone', 'Sign in'), ('review-done-phone', 'Review results'), ('welcome-phone', 'Welcome'), ('close-day-phone', 'Close the day')]]]},
 {'file': 'key-04-calendar-phone.png', 'title': 'Calendar: the v10 picks under one control strip (phone)',
  'sub': 'Day A, Three days A, Week A, Month A, Agenda C and Create A share the Schedule tab and one strip: date, previous, next, view pill.',
  'rows': [[[v(f), c] for f, c in [('cal10-01-day-plan-a-phone', 'Day A'), ('cal10-02-rolling-three-days-a-phone', 'Three days A'), ('cal10-03-week-board-a-phone', 'Week A'),
            ('cal10-04-month-overview-a-phone', 'Month A'), ('cal10-05-agenda-c-phone', 'Agenda C'), ('cal10-07-create-block-a-phone', 'Create A')]]]},
 {'file': 'key-05-money-phone.png', 'title': "Money's three kinds of screen (phone)",
  'sub': 'A section (Overview current), a view inside a section (Spend > Bills, Spend current), a page below Money (Account: own title, parent Money, no tab row). Day above, night below.',
  'rows': [row([('money-overview-phone', 'Section · Overview'), ('money-bills-phone', 'View · Spend > Bills'), ('money-account-phone', 'Page below Money · Account')]),
           row([('money-overview-phone', 'Section · Overview'), ('money-bills-phone', 'View · Spend > Bills'), ('money-account-phone', 'Page below Money · Account')], 'night')]},
 {'file': 'key-06-browser-phone.png', 'title': 'Browser (phone): web view, new tab, search results, menu, library',
  'sub': 'Web views use the focus bar (Close, page title over the domain, Site information) and the browser band (omnibox over Back, Forward, Tabs, Ask, Menu).',
  'rows': [[[v(f), c] for f, c in [('native-nursery-phone', 'Web view'), ('browser-open-phone-phone', 'Omnibox empty state'), ('native-search-results-phone', 'Search results'),
            ('v9-b05-menu-phone', 'Browser menu sheet'), ('native-history-phone', 'History (detail)')]]]},
 {'file': 'key-07-tablet-desktop-day.png', 'title': 'Tablet (rail 80) and desktop (rail 240 with the lockup), day', 'scale': 0.75,
  'sub': 'The mark lives in the rail; the top bar starts at the rail edge. Money shows the same section tabs as the phone; the browser keeps its own row.',
  'rows': [[[v('today-after-ipad'), 'Tablet · Today'], [v('today-after-web'), 'Desktop · Today']],
           [[v('money-bills-ipad'), 'Tablet · Money > Spend > Bills'], [v('native-nursery-web'), 'Desktop · browser web view']],
           [[v('cal10-03-week-board-a-ipad'), 'Tablet · Calendar Week A'], [v('settings-appearance-web'), 'Desktop · Settings > Appearance']]]},
 {'file': 'key-08-tablet-desktop-night.png', 'title': 'Tablet and desktop, night', 'scale': 0.75,
  'sub': 'Same structure as day; only tokens change.',
  'rows': [[[v('today-after-ipad', 'night'), 'Tablet · Today · night'], [v('money-overview-web', 'night'), 'Desktop · Money overview · night']],
           [[v('review-done-ipad', 'night'), 'Tablet · Review results · night'], [v('native-nursery-web', 'night'), 'Desktop · web view · night']]]},
 {'file': 'key-09-artwork-settings-phone.png', 'title': 'Artwork: welcome, empty states, free days, milestones; and the Show artwork switch',
  'sub': 'Scenes only in the page body, never behind text or maths and never in bars. Settings > Appearance > Grounds has the Show artwork switch.',
  'rows': [[[v(f), c] for f, c in [('settings-appearance-phone', 'Settings > Appearance'), ('today-empty-phone', 'Empty state · Today'), ('reader-empty-phone', 'Empty state · Library'),
            ('cal10-40-empty-calendar-a-phone', 'Free day · Calendar'), ('v92-goals-milestones-phone', 'Milestones')]],
           [[v(f, 'night'), c + ' · night'] for f, c in [('settings-appearance-phone', 'Settings > Appearance'), ('today-empty-phone', 'Empty state · Today'), ('reader-empty-phone', 'Empty state · Library'),
            ('cal10-40-empty-calendar-a-phone', 'Free day · Calendar'), ('v92-goals-milestones-phone', 'Milestones')]]]},
 {'file': 'key-10-settings-sign-in-review-phone.png', 'title': 'Settings stack, sign-in and review (phone)',
  'sub': 'The Settings stack and sign-in are detail screens without bottom navigation; review rounds are focus screens.',
  'rows': [[[v(f), c] for f, c in [('settings-phone', 'Settings'), ('sign-in-phone', 'Sign in'), ('review-phone', 'Review (hub)'), ('review-run-phone', 'Review round (focus)'), ('review-done-phone', 'Review results')]]]},
]
missing = [p for b in man for r in b['rows'] for p, _ in r if not os.path.exists(p)]
json.dump(man, open(OUT, 'w', encoding='utf-8'), indent=1)
print('boards', len(man), 'missing', missing)
