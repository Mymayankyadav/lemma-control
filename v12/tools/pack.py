"""Pack a staged tree into independent .tar.xz parts of at most LIMIT bytes each.
Usage: python3 -I pack.py <stage dir> <top folder in stage> <out dir> <name prefix> [limit bytes]
Every part is a complete archive (extract them all into one folder to get the whole tree).
Files are grouped in path order; a group that compresses above the limit is halved until it fits."""
import os, subprocess, sys, tempfile

STAGE, TOP, OUT, PREFIX = sys.argv[1:5]
LIMIT = int(sys.argv[5]) if len(sys.argv) > 5 else 7_000_000
os.makedirs(OUT, exist_ok=True)
files = []
for root, dirs, fs in os.walk(os.path.join(STAGE, TOP), followlinks=True):
    dirs.sort()
    for f in sorted(fs):
        files.append(os.path.relpath(os.path.join(root, f), STAGE))

def compress(group, dest):
    with tempfile.NamedTemporaryFile('w', delete=False, suffix='.lst') as lst:
        lst.write('\n'.join(group) + '\n')
    try:
        with open(dest, 'wb') as fo:
            tar = subprocess.Popen(['tar', '-C', STAGE, '-chf', '-', '--owner=0', '--group=0', '-T', lst.name], stdout=subprocess.PIPE)
            xz = subprocess.run(['xz', '-9', '-T4', '-c'], stdin=tar.stdout, stdout=fo, check=True)
            tar.stdout.close()
            if tar.wait() != 0:
                raise SystemExit('tar failed')
    finally:
        os.unlink(lst.name)
    return os.path.getsize(dest)

# first pass: groups by top-level area under TOP (tools, data, docs, frames/styles..., frames/day, frames/night)
def area(p):
    parts = p.split(os.sep)
    return os.sep.join(parts[:3]) if len(parts) > 3 and parts[1] == 'frames' else os.sep.join(parts[:2])
groups, cur, cur_area = [], [], None
small = [f for f in files if area(f).split(os.sep)[-1] not in ('day', 'night')]
big = [f for f in files if area(f).split(os.sep)[-1] in ('day', 'night')]
pending = [small] if small else []
for a in sorted({area(f) for f in big}):
    pending.append([f for f in big if area(f) == a])
done = []
tmpdir = tempfile.mkdtemp(dir=OUT)
k = 0
while pending:
    g = pending.pop(0)
    k += 1
    dest = os.path.join(tmpdir, f'g{k}.tar.xz')
    size = compress(g, dest)
    if size > LIMIT and len(g) > 1:
        os.unlink(dest)
        h = len(g) // 2
        pending[0:0] = [g[:h], g[h:]]
        continue
    done.append((g[0], dest, size, len(g)))
done.sort(key=lambda x: files.index(x[0]))
n = len(done)
for i, (first, dest, size, cnt) in enumerate(done, 1):
    final = os.path.join(OUT, f'{PREFIX}-part-{i:02d}-of-{n:02d}.tar.xz')
    os.replace(dest, final)
    print(final, size, cnt, 'files, from', first)
os.rmdir(tmpdir)
