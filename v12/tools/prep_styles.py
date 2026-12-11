"""Copy the v9.4 and calendar-v10 styles into the v12 frame tree.

Viewport units are rewritten to the v12 content viewport: in v12 every page renders
inside .v12-viewport (between the app bar and the navigation), so 1vh must mean 1% of
that box, not of the window. Each unit becomes calc(N * var(--v12-vh1, 1vh)) and the
transform sets --v12-vh1 / --v12-vw1 on the viewport. Strings, url() and at-rule
preludes (@media, @supports, @container) are left untouched.
Usage: python3 -I prep_styles.py <repo v12/source dir> <out styles dir> <v12.css>
"""
import os, re, shutil, sys

src, out, v12css = sys.argv[1], sys.argv[2], sys.argv[3]
TOKEN = re.compile(r'''("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|url\([^)]*\)|@(?:media|supports|container|import)[^{;]*|/\*.*?\*/)''', re.S)
UNIT = re.compile(r'(?<![\w.#-])(-?(?:\d+\.?\d*|\.\d+))(dvh|svh|lvh|vh|dvw|svw|lvw|vw|vmin|vmax)\b')
VAR = {'dvh': 'vh1', 'svh': 'vh1', 'lvh': 'vh1', 'vh': 'vh1', 'dvw': 'vw1', 'svw': 'vw1', 'lvw': 'vw1', 'vw': 'vw1'}

def unit(m):
    n, u = m.group(1), m.group(2)
    if u == 'vmin':
        return f'calc({n} * min(var(--v12-vw1, 1vw), var(--v12-vh1, 1vh)))'
    if u == 'vmax':
        return f'calc({n} * max(var(--v12-vw1, 1vw), var(--v12-vh1, 1vh)))'
    fb = '1vh' if VAR[u] == 'vh1' else '1vw'
    return f'calc({n} * var(--v12-{VAR[u]}, {fb}))'

def rewrite(css):
    parts = TOKEN.split(css)
    count = 0
    for i in range(0, len(parts), 2):
        new, n = UNIT.subn(unit, parts[i])
        parts[i] = new; count += n
    return ''.join(parts), count

os.makedirs(out, exist_ok=True)
total = 0
for d in (os.path.join(src, 'v9.4/frames/styles'), os.path.join(src, 'calendar-v10/frames/styles')):
    for name in sorted(os.listdir(d)):
        p = os.path.join(d, name)
        if name.endswith('.css'):
            css = open(p, encoding='utf-8').read()
            new, n = rewrite(css)
            total += n
            with open(os.path.join(out, name), 'w', encoding='utf-8') as f:
                f.write(new)
        elif name.endswith('.txt'):
            shutil.copyfile(p, os.path.join(out, name))
shutil.copyfile(v12css, os.path.join(out, 'v12.css'))
print('styles written', len(os.listdir(out)), 'units rewritten', total)
