"""Render jobs for transformed frames. Usage: python3 -I mkjobs_render.py <frames dir> <png dir> <jobs.json> <scale> [substr...]"""
import json, os, sys, glob
fr, outd, jobsf, scale = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]), sys.argv[3], float(sys.argv[4])
subs = sys.argv[5:]
SIZES = {'phone': (390, 844), 'ipad': (1180, 820), 'web': (1280, 800)}
jobs = []
for mode in ('day', 'night'):
    for p in sorted(glob.glob(os.path.join(fr, mode, '*.html'))):
        fid = os.path.basename(p)[:-5]
        if subs and not any(s in fid for s in subs): continue
        dev = fid.rsplit('-', 1)[1]
        w, h = SIZES[dev]
        jobs.append({'src': p, 'out': os.path.join(outd, mode, fid + '.png'), 'w': w, 'h': h, 'scale': scale, 'settle': 150})
json.dump(jobs, open(jobsf, 'w'))
print(len(jobs))
