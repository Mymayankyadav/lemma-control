#!/usr/bin/env python3
"""Builds the readable HTML version of the v9 plan package (no dependencies).

  python3 tools/build_site.py

Writes site/<doc>.html for every Markdown file (top level, specs/, reviews/, board/README),
mockups/index.html (gallery from mockups/png/manifest.json) and index.html (start page).
The Markdown subset covers what the plan uses: headings, paragraphs, lists (nested by indent),
tables, fenced code, block quotes, rules, inline code, bold, italic and links.
"""
import html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'site')

CSS = """
@import url("../mockups/assets/fonts/fonts.css");
:root{--page:#f5f3ef;--card:#fff;--ink:#181716;--ink2:#5e5d59;--hair:#e4e1da;--border:#d4d1c9;--rose:#a8476d;--link:#a14469;--sunk:#ece9e2;--code:#efece6}
@media (prefers-color-scheme:dark){:root{--page:#262624;--card:#343432;--ink:#f9f9f5;--ink2:#cac9c1;--hair:#444441;--border:#50504d;--rose:#e993b2;--link:#f2b8cb;--sunk:#2e2e2c;--code:#2e2e2c}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--page);color:var(--ink);font:400 16.5px/1.6 "Lemma v7 Instrument Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
main{max-width:860px;margin:0 auto;padding:12px 18px 80px}
nav.top{position:sticky;top:0;z-index:2;background:var(--page);border-bottom:1px solid var(--hair);padding:10px 18px;font-size:14.5px;display:flex;gap:14px;flex-wrap:wrap}
nav.top a{color:var(--link);text-decoration:none;font-weight:600}
h1{font:500 30px/1.15 "Lemma v7 Newsreader",Georgia,serif;margin:22px 0 10px}
h2{font:600 21px/1.25 inherit;margin:30px 0 8px;padding-top:8px;border-top:1px solid var(--hair)}
h3{font:600 17.5px/1.3 inherit;margin:22px 0 6px}h4{font:600 16px/1.3 inherit;margin:18px 0 4px;color:var(--ink2)}
p{margin:8px 0 12px}a{color:var(--link)}strong{font-weight:700}
ul,ol{padding-left:24px;margin:6px 0 12px}li{margin:3px 0}
code{font:400 .9em/1.4 "Lemma v7 IBM Plex Mono",ui-monospace,monospace;background:var(--code);padding:1px 5px;border-radius:5px;overflow-wrap:anywhere}
pre{background:var(--code);border:1px solid var(--hair);border-radius:10px;padding:12px 14px;overflow-x:auto;font-size:13px;line-height:1.45}
pre code{background:none;padding:0;overflow-wrap:normal}
blockquote{margin:10px 0;padding:4px 14px;border-left:3px solid var(--rose);color:var(--ink2)}
.tw{overflow-x:auto;margin:10px 0 16px;border:1px solid var(--hair);border-radius:10px;background:var(--card)}
table{border-collapse:collapse;width:100%;font-size:14.5px;line-height:1.45}
th,td{border-bottom:1px solid var(--hair);padding:8px 10px;text-align:left;vertical-align:top;min-width:90px}
th{background:var(--sunk);font-weight:600;position:sticky;top:0}
tr:last-child td{border-bottom:0}
table.w4{min-width:600px}table.w5{min-width:720px}table.w6{min-width:860px}
hr{border:0;border-top:1px solid var(--hair);margin:24px 0}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;margin:12px 0 20px}
.cards a{display:block;background:var(--card);border:1px solid var(--hair);border-radius:14px;padding:12px 14px;text-decoration:none;color:var(--ink)}
.cards a b{display:block;color:var(--link);margin-bottom:2px}.cards a span{font-size:14px;color:var(--ink2)}
.shots{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}
.shot{background:var(--card);border:1px solid var(--hair);border-radius:14px;padding:12px}
.shot .pair{display:flex;gap:8px}.shot .pair a{flex:1}.shot img{width:100%;border-radius:8px;border:1px solid var(--hair);display:block}
.shot.wide .pair{flex-direction:column}
.shot h3{margin:4px 0 2px;font-size:15.5px}.shot p{font-size:13.5px;color:var(--ink2);margin:4px 0 8px}
.small{font-size:13.5px;color:var(--ink2)}
"""

def esc(s):
    return html.escape(s, quote=False)

def inline(s, link_fix):
    out, i = [], 0
    parts = re.split(r'(`[^`]+`)', s)
    for part in parts:
        if part.startswith('`') and part.endswith('`') and len(part) > 1:
            out.append('<code>' + esc(part[1:-1]) + '</code>')
            continue
        t = esc(part)
        t = re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', lambda m: '<a href="%s">%s</a>' % (link_fix(html.unescape(m.group(2))), m.group(1)), t)
        t = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', t)
        t = re.sub(r'(?<![\w*])\*([^*\n]+)\*(?![\w*])', r'<em>\1</em>', t)
        t = re.sub(r'(?<![\w])_([^_\n]+)_(?![\w])', r'<em>\1</em>', t)
        out.append(t)
    return ''.join(out)

def slug(t):
    t = re.sub(r'<[^>]+>', '', t).lower()
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')[:60]

def md_to_html(md, link_fix):
    lines = md.replace('\r\n', '\n').split('\n')
    out, i, n = [], 0, len(lines)
    para = []
    def flush():
        if para:
            out.append('<p>' + inline(' '.join(x.strip() for x in para), link_fix) + '</p>')
            para.clear()
    while i < n:
        line = lines[i]
        if line.startswith('```'):
            flush(); i += 1; buf = []
            while i < n and not lines[i].startswith('```'):
                buf.append(lines[i]); i += 1
            i += 1
            out.append('<pre><code>' + esc('\n'.join(buf)) + '</code></pre>')
            continue
        m = re.match(r'^(#{1,4})\s+(.*)$', line)
        if m:
            flush(); lvl = len(m.group(1)); txt = inline(m.group(2), link_fix)
            out.append('<h%d id="%s">%s</h%d>' % (lvl, slug(txt), txt, lvl)); i += 1; continue
        if re.match(r'^\s*---+\s*$', line) and not para:
            out.append('<hr>'); i += 1; continue
        if line.lstrip().startswith('|') and i + 1 < n and re.match(r'^\s*\|?\s*:?-{3,}', lines[i + 1]):
            flush()
            def cells(l):
                l = l.strip()
                if l.startswith('|'): l = l[1:]
                if l.endswith('|'): l = l[:-1]
                return [c.strip() for c in re.split(r'(?<!\\)\|', l)]
            head = cells(line); i += 2; rows = []
            while i < n and lines[i].lstrip().startswith('|'):
                rows.append(cells(lines[i])); i += 1
            wide = ' class="w%d"' % min(len(head), 6) if len(head) >= 4 else ''
            t = ['<div class="tw"><table%s><thead><tr>' % wide + ''.join('<th>%s</th>' % inline(c, link_fix) for c in head) + '</tr></thead><tbody>']
            for r in rows:
                t.append('<tr>' + ''.join('<td>%s</td>' % inline(c, link_fix) for c in r) + '</tr>')
            t.append('</tbody></table></div>')
            out.append(''.join(t)); continue
        if line.startswith('>'):
            flush(); buf = []
            while i < n and lines[i].startswith('>'):
                buf.append(lines[i][1:].strip()); i += 1
            out.append('<blockquote>' + inline(' '.join(buf), link_fix) + '</blockquote>'); continue
        lm = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)$', line)
        if lm:
            flush()
            # collect list block (items and their continuation lines)
            stack = []  # (indent, tag)
            html_parts = []
            while i < n:
                l = lines[i]
                mm = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)$', l)
                if not mm:
                    if l.strip() and (l.startswith('  ') or l.startswith('\t')) and html_parts:
                        html_parts[-1] = html_parts[-1][:-5] + ' ' + inline(l.strip(), link_fix) + '</li>' if html_parts[-1].endswith('</li>') else html_parts[-1]
                        i += 1; continue
                    break
                ind = len(mm.group(1).replace('\t', '    ')); tag = 'ol' if mm.group(2)[0].isdigit() else 'ul'
                while stack and ind < stack[-1][0]:
                    html_parts.append('</%s></li>' % stack.pop()[1]) if len(stack) > 1 else html_parts.append('</%s>' % stack.pop()[1])
                if not stack or ind > stack[-1][0]:
                    if stack and html_parts and html_parts[-1].endswith('</li>'):
                        html_parts[-1] = html_parts[-1][:-5]
                    stack.append((ind, tag)); html_parts.append('<%s>' % tag)
                html_parts.append('<li>' + inline(mm.group(3), link_fix) + '</li>')
                i += 1
            while stack:
                html_parts.append(('</%s></li>' if len(stack) > 1 else '</%s>') % stack.pop()[1])
            out.append(''.join(html_parts)); continue
        if not line.strip():
            flush(); i += 1; continue
        para.append(line); i += 1
    flush()
    return '\n'.join(out)

def page(title, body, depth=1, nav=True):
    up = '../' * depth
    navhtml = ('<nav class="top"><a href="%sindex.html">Lemma v9 plan</a><a href="%sindex.html#docs">Documents</a>'
               '<a href="%smockups/index.html">Mockups</a><a href="%ssite/specs-README.html">Specs</a></nav>' % (up, up, up, up)) if nav else ''
    return ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>%s</title><style>%s</style></head><body>%s<main>%s</main></body></html>') % (esc(title), CSS.replace('../mockups', up + 'mockups'), navhtml, body)

def link_fix_for(src_rel):
    base = os.path.dirname(src_rel)
    def fix(u):
        if re.match(r'^[a-z]+:', u) or u.startswith('#'):
            return u
        path, _, frag = u.partition('#')
        if path.endswith('.md'):
            target = os.path.normpath(os.path.join(base, path))
            name = target.replace('/', '-')[:-3] + '.html'
            return name + ('#' + frag if frag else '')
        return '../' + os.path.normpath(os.path.join(base, path))
    return fix

def main():
    os.makedirs(SITE, exist_ok=True)
    docs = []
    for rel in sorted(os.listdir(ROOT)):
        if rel.endswith('.md'): docs.append(rel)
    for sub in ('specs', 'reviews', 'board'):
        d = os.path.join(ROOT, sub)
        if os.path.isdir(d):
            docs += [sub + '/' + f for f in sorted(os.listdir(d)) if f.endswith('.md')]
    titles = {}
    for rel in docs:
        md = open(os.path.join(ROOT, rel), encoding='utf-8').read()
        m = re.search(r'^#\s+(.+)$', md, re.M)
        title = re.sub(r'[`*]', '', m.group(1)) if m else rel
        titles[rel] = title
        body = md_to_html(md, link_fix_for(rel))
        src = '<p class="small">Source: <code>%s</code></p>' % rel
        name = rel.replace('/', '-')[:-3] + '.html'
        open(os.path.join(SITE, name), 'w', encoding='utf-8').write(page(title, body + src))
    # board yaml as a page
    y = os.path.join(ROOT, 'board', 'tasks-v9.yaml')
    if os.path.exists(y):
        open(os.path.join(SITE, 'board-tasks-v9.html'), 'w', encoding='utf-8').write(
            page('board/tasks-v9.yaml', '<h1>board/tasks-v9.yaml</h1><pre><code>%s</code></pre>' % esc(open(y, encoding='utf-8').read())))
    # mockup gallery
    man_path = os.path.join(ROOT, 'mockups', 'png', 'manifest.json')
    shots = json.load(open(man_path, encoding='utf-8')) if os.path.exists(man_path) else []
    groups = [('B', 'Browser at Chrome parity (03)'), ('C', 'Browsing with Claude (04)'), ('M', 'Mini browser and pop-out (05)'), ('S', 'The Lemma bar (06)')]
    g = ['<h1>Mockups</h1><p>Concept renders of the v9 screens in Warm Paper (day) and Warm Graphite (night). Tap an image to open it full size. '
         'The HTML sources are in <code>mockups/screens/</code>; <code>node mockups/render.mjs</code> re-renders them.</p>']
    for prefix, label in groups:
        items = [s for s in shots if s['name'].startswith(prefix)]
        if not items: continue
        g.append('<h2 id="%s">%s</h2><div class="shots">' % (prefix, label))
        for s in items:
            wide = ' wide' if s['width'] > 500 else ''
            g.append('<div class="shot%s"><h3>%s</h3><p>%s</p><div class="pair"><a href="png/%s-day.png"><img loading="lazy" src="png/%s-day.png" alt="%s, day"></a>'
                     '<a href="png/%s-night.png"><img loading="lazy" src="png/%s-night.png" alt="%s, night"></a></div>'
                     '<p class="small"><a href="screens/%s.html">HTML source</a></p></div>' % (
                         wide, esc(s['title']), esc(s.get('caption', '')), s['name'], s['name'], esc(s['title']), s['name'], s['name'], esc(s['title']), s['name']))
        g.append('</div>')
    open(os.path.join(ROOT, 'mockups', 'index.html'), 'w', encoding='utf-8').write(page('Lemma v9 mockups', ''.join(g), depth=1))
    # start page
    order = [d for d in docs if '/' not in d and d != 'README.md']
    cards = ''.join('<a href="site/%s"><b>%s</b><span>%s</span></a>' % (d[:-3] + '.html', esc(titles[d].split('·', 1)[0].strip() if '·' in titles[d] else d[:-3]), esc(titles[d].split('·', 1)[-1].strip())) for d in order)
    readme = md_to_html(open(os.path.join(ROOT, 'README.md'), encoding='utf-8').read(), link_fix_for('README.md').__call__) if os.path.exists(os.path.join(ROOT, 'README.md')) else ''
    readme = readme.replace('href="', 'href="site/').replace('href="site/http', 'href="http').replace('href="site/#', 'href="#').replace('href="site/../', 'href="')
    spec_links = ''.join('<a href="site/%s"><b>%s</b><span>%s</span></a>' % (d.replace('/', '-')[:-3] + '.html', esc(d.split('/')[1][:-3]), esc(titles[d].split('·', 1)[-1].strip())) for d in docs if d.startswith('specs/') and not d.split('/')[1].startswith('README'))
    review_links = ''.join('<a href="site/%s"><b>%s</b><span>%s</span></a>' % (d.replace('/', '-')[:-3] + '.html', esc(d.split('/')[1][:-3]), esc(titles[d][:80])) for d in docs if d.startswith('reviews/'))
    body = (readme + '<h2 id="docs">Documents</h2><div class="cards">%s</div>'
            '<h2>Mockups</h2><div class="cards"><a href="mockups/index.html"><b>Gallery</b><span>%d screens, day and night</span></a></div>'
            '<h2>Specs (planner drafts)</h2><div class="cards">%s<a href="site/board-tasks-v9.html"><b>board/tasks-v9.yaml</b><span>Draft board fragment</span></a></div>'
            '<h2>Area reviews</h2><div class="cards">%s</div>') % (cards, len(shots), spec_links, review_links)
    if os.path.exists(os.path.join(ROOT, 'specs', 'README.md')):
        pass
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(page('Lemma v9 plan', body, depth=0))
    print('docs', len(docs), 'shots', len(shots))

if __name__ == '__main__':
    main()
