"""Build the v12 chrome (status bar, app bar, tab row, calendar strip, navigation, rail,
browser toolbar, gesture bar) for one frame from its map spec. One component per part:
every frame is assembled from these functions only, so the audit can hold them to one spec."""
import html as H
from v12_icons import icon, mark, STATUS

DEV = {'phone': 'phone', 'ipad': 'tablet', 'web': 'desktop'}
NAV = [('today', 'Today', '23'), ('study', 'Study', None), ('calendar', 'Calendar', None), ('life', 'Life', None), ('progress', 'Progress', None)]
STUDY_TABS = [('Review', '23'), ('Paths', None), ('Cards', None), ('Atlas', None), ('Practice', None), ('Library', None)]
CAL_TABS = [('Schedule', None), ('Tasks', '4')]
STRIP_DATE = {'Day': 'Mon 9 Nov', '3 days': '9–11 Nov', 'Week': '9–15 Nov', 'Month': 'November 2026', 'Agenda': '9–15 Nov'}
e = H.escape

def slot(ic, label, tag='button', extra='', badge=None, cls='v12-slot'):
    b = f'<span class="v12-badge" aria-hidden="true">{e(badge)}</span>' if badge else ''
    attrs = ' type="button"' if tag == 'button' else ' href="#"'
    return f'<{tag} class="{cls}"{attrs} aria-label="{e(label)}" data-v12-action="{ic}"{extra}>{icon(ic)}{b}</{tag}>'

def appbar(s, device):
    tier, lead = s['tier'], s.get('lead')
    big = device != 'phone'
    parts = []
    if tier == 'hub':
        if not big:
            parts.append(f'<a class="v12-slot v12-home" href="#" aria-label="Lemma, go to Today" data-v12-lead="mark">{mark(28)}</a>')
        lead_kind = 'mark' if not big else 'none'
    elif lead == 'back':
        par = s.get('sub') or s.get('back_to')
        parts.append(slot('back', f'Back to {par}' if par else 'Back', tag='a', extra=' data-v12-lead="back"'))
        lead_kind = 'back'
    elif lead == 'close':
        parts.append(slot('close', 'Close', extra=' data-v12-lead="close"'))
        lead_kind = 'close'
    else:
        lead_kind = 'none'
    title = s.get('title') or ''
    sub = s.get('sub')
    if tier == 'focus' and s.get('webview'):
        pass
    t = f'<h1 class="v12-title" data-v12-title>{e(title)}</h1>'
    if sub and tier in ('detail', 'focus'):
        t += f'<p class="v12-sub" data-v12-sub>{e(sub)}</p>'
    parts.append(f'<div class="v12-titles">{t}</div>')
    acts = []
    for a in s.get('actions') or []:
        if a.get('chip'):
            acts.append(f'<button class="v12-action-chip" type="button" aria-label="{e(a["label"])}" data-v12-action="{a["icon"]}">'
                        f'{icon(a["icon"], size=16)}<span>{e(a["chip"])}</span></button>')
        else:
            acts.append(slot(a['icon'], a['label'], tag='a' if a['icon'] == 'inbox' else 'button', badge=a.get('badge')))
    if tier == 'focus' and not acts:
        acts.append('<span class="v12-slot v12-slot-empty" aria-hidden="true"></span>')
    parts.append(f'<div class="v12-actions">{"".join(acts)}</div>')
    return (f'<header class="v12-appbar" data-v12-chrome="appbar" data-tier="{tier}" data-lead="{lead_kind}">'
            + ''.join(parts) + '</header>')

def tabs(kind, active):
    items = STUDY_TABS if kind == 'study' else CAL_TABS
    label = 'Study sections' if kind == 'study' else 'Calendar sections'
    out = []
    for name, count in items:
        cur = ' aria-current="page"' if name == active else ''
        c = f'<span class="v12-tab-count">{e(count)}</span>' if count else ''
        out.append(f'<a href="#"{cur}>{e(name)}{c}</a>')
    return f'<nav class="v12-tabs" data-v12-tabs="" aria-label="{label}">{"".join(out)}</nav>'

def strip(view):
    d = STRIP_DATE.get(view, 'Mon 9 Nov')
    return ('<div class="v12-strip" data-v12-chrome="strip" role="toolbar" aria-label="Calendar controls">'
            f'<button class="v12-strip-date" type="button" aria-label="Choose date, {e(d)}">{e(d)}{icon("chevron-down", size=16)}</button>'
            f'{slot("chevron-left", "Previous")}{slot("chevron-right", "Next")}'
            '<span class="v12-strip-gap"></span>'
            f'<button class="v12-strip-view" type="button" aria-label="Calendar view: {e(view)}">{e(view)}{icon("chevron-down", size=16)}</button>'
            '</div>')

def nav_items(active, cls):
    out = []
    for key, label, count in NAV:
        cur = ' aria-current="page"' if key == active else ''
        c = f'<span class="v12-nav-count" aria-hidden="true">{count}</span>' if count else ''
        aria = f'{label}, {count} due' if count else label
        out.append(f'<a class="{cls}" href="#" aria-label="{aria}" data-v12-nav="{key}"{cur}><span class="v12-nav-pill">{icon(key)}{c}</span>'
                   f'<span class="v12-nav-label">{label}</span></a>')
    return ''.join(out)

def fab():
    return f'<button class="v12-fab" type="button" aria-label="Capture" data-v12-action="plus">{icon("plus")}<span class="v12-fab-label">Capture</span></button>'

def bottom_nav(active):
    return (f'<nav class="v12-nav" data-v12-chrome="nav" data-kind="app" aria-label="Primary">'
            f'<div class="v12-nav-bar">{nav_items(active, "v12-nav-item")}</div>{fab()}</nav>')

def browser_band(title_domain):
    items = [('arrow-left', 'Back', False), ('arrow-right', 'Forward', True), ('tabs', 'Tabs, 3 open', False), ('ask', 'Ask about this page', False), ('menu-v', 'Browser menu', False)]
    out = []
    for ic, label, dis in items:
        extra = ' aria-disabled="true"' if dis else ''
        inner = icon(ic) + ('<span class="v12-tabcount" aria-hidden="true">3</span>' if ic == 'tabs' else '')
        lab = {'arrow-left': 'Back', 'arrow-right': 'Forward', 'tabs': 'Tabs', 'ask': 'Ask', 'menu-v': 'Menu'}[ic]
        out.append(f'<a class="v12-nav-item" href="#" aria-label="{e(label)}" data-v12-nav="{ic}"{extra}><span class="v12-nav-pill">{inner}</span>'
                   f'<span class="v12-nav-label">{lab}</span></a>')
    omni = (f'<div class="v12-omnibox" data-v12-chrome="omnibox" role="search">{icon("lock", size=18)}'
            f'<span data-v12-omni-text>{e(title_domain or "")}</span>{slot("reload", "Reload page")}</div>')
    return omni + (f'<nav class="v12-nav" data-v12-chrome="nav" data-kind="browser" aria-label="Browser toolbar">'
                   f'<div class="v12-nav-bar">{"".join(out)}</div></nav>')

def browser_row(domain):
    """Tablet and desktop: the browser toolbar is a row under the 64 px top bar (52 high, like the calendar strip)."""
    return ('<div class="v12-browser-row" data-v12-chrome="browser-row" role="toolbar" aria-label="Browser toolbar">'
            f'{slot("arrow-left", "Back")}{slot("arrow-right", "Forward", extra=" aria-disabled=\"true\"")}{slot("reload", "Reload page")}'
            f'<div class="v12-omnibox v12-omnibox-row" role="search">{icon("lock", size=18)}<span data-v12-omni-text>{e(domain or "")}</span></div>'
            f'{slot("tabs", "Tabs, 3 open")}{slot("ask", "Ask about this page")}{slot("menu-v", "Browser menu")}</div>')

def lockup():
    return f'<div class="v12-lockup" data-v12-lockup="">{mark(48)}<span aria-hidden="true">Lemma</span></div>'

def rail(active, device):
    lock = f'<a class="v12-rail-lockup" href="#" aria-label="Lemma, go to Today">{mark(40)}<span aria-hidden="true">Lemma</span></a>'
    home = f'<a class="v12-rail-home" href="#" aria-label="Lemma, go to Today" data-v12-lead="mark">{mark(40)}</a>'
    return (f'<nav class="v12-rail" data-v12-chrome="rail" aria-label="Primary">{home if device == "tablet" else lock}{fab()}'
            f'{nav_items(active, "v12-rail-item")}</nav>')

def status():
    return f'<div class="v12-status" data-v12-chrome="status" aria-hidden="true"><span data-v12-time>18:02</span><span class="v12-status-icons">{STATUS}</span></div>'

def gesture():
    return '<div class="v12-gesture" data-v12-chrome="gesture" aria-hidden="true"></div>'

def sheet_head(title):
    return (f'<div class="v12-sheet-head" data-v12-chrome="sheet-head" data-tier="sheet"><span class="v12-grabber" aria-hidden="true"></span>'
            f'<h2 class="v12-title" data-v12-sheet-title>{e(title or "")}</h2><div class="v12-actions">{slot("close", "Close")}</div></div>')

def build(s, device_raw):
    """Return chrome HTML and geometry for one frame."""
    device = DEV[device_raw]
    tier, navk = s['tier'], s.get('nav')
    stack = s.get('stack')
    g = {}
    parts = []
    if device == 'phone':
        parts.append(status())
        top = 36 + 56
        if tier == 'sheet' and s.get('fullsheet'):
            bar = ''  # the sheet tier draws its own head on the sheet
        else:
            bar = appbar(s, device)
        parts.append(bar)
        sub = ''
        if s.get('insert_tabs'):
            sub += tabs(s['insert_tabs'], s.get('active_tab'))
            top += 44
        if s.get('strip'):
            sub += strip(s['strip'])
            top += 52
        if sub:
            parts.append(f'<div class="v12-subbar" data-v12-chrome="subbar">{sub}</div>')
        if navk == 'app':
            parts.append(bottom_nav(s.get('hub')))
            bottom = 92
        elif navk == 'browser':
            parts.append(browser_band(s.get('sub')))
            bottom = 92 + 56
        else:
            bottom = 18
        parts.append(gesture())
        if tier == 'sheet' and s.get('fullsheet'):
            top = 36
        g.update(top=top, bottom=bottom, left=0, rail=0)
    else:
        railw = 80 if device == 'tablet' else 240
        show_rail = navk in ('app', 'browser') or stack == 'settings'
        left = railw if show_rail else 0
        top = 64
        bar = appbar(s, device) if not (tier == 'sheet' and s.get('fullsheet')) else ''
        parts.append(bar)
        sub = ''
        if s.get('insert_tabs'):
            sub += tabs(s['insert_tabs'], s.get('active_tab')); top += 44
        if s.get('strip'):
            sub += strip(s['strip']); top += 52
        if navk == 'browser':
            sub += browser_row(s.get('sub')); top += 52
        if sub:
            parts.append(f'<div class="v12-subbar" data-v12-chrome="subbar">{sub}</div>')
        if show_rail:
            parts.append(rail(s.get('hub'), device))
        if tier == 'sheet' and s.get('fullsheet'):
            top = 0
        g.update(top=top, bottom=0, left=left, rail=left)
    return ''.join(parts), g
