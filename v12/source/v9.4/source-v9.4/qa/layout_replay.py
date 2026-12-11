"""Replay the independent layout audit from an unpacked V9.4 archive."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

HERE=Path(__file__).resolve().parent
REPORTS=('layout_space.csv','layout_risk_review.csv','layout_selector_inventory.csv',
         'layout_screenshots.json','layout_regressions.json','layout_calendar_bounds.json',
         'layout_header_fit.json','layout_date_widths.json','layout_atlas.json',
         'layout_extent_summary.json','layout_records.ndjson.gz','layout_extent_records.ndjson.gz')


def bind(out):
    p=out/'layout_summary.json'
    s=json.loads(p.read_text())
    load=lambda name: json.loads((out/name).read_text())
    atlas=load('layout_atlas.json')
    calendar=load('layout_calendar_bounds.json')
    header=load('layout_header_fit.json')
    corners=load('layout_extent_summary.json')
    assert (s['deviceFrames'],s['frameFamilies'],s['sourceStates'])==(943,343,1886)
    assert not s['remainingReviewRequired'] and not corners['unresolvedPhysicalBoundarySignals']
    assert len(calendar)==48 and not any(r['errors'] for r in calendar)
    assert all(r['summaryIsFirst'] for r in calendar if r['records'])
    assert len(header)==96 and min(r['remaining'] for r in header)>=-.05
    assert all(r['passed'] for r in atlas['fitCases'])
    assert atlas['sourceReleaseSHA256']==s['releaseSHA256']==corners['sourceSHA256']
    assert load('layout_regressions.json')['sourceSHA256']==s['releaseSHA256']
    for f in REPORTS:
        s['fileSHA256'][f]=hashlib.sha256((out/f).read_bytes()).hexdigest()
    p.write_text(json.dumps(s,ensure_ascii=False,indent=2)+'\n')


def main():
    cli=argparse.ArgumentParser()
    cli.add_argument('package',type=Path,help='Unpacked archive root containing frames and references')
    cli.add_argument('output',type=Path)
    cli.add_argument('--frames',type=Path)
    cli.add_argument('--deck',type=Path)
    cli.add_argument('--reference',type=Path,default=HERE/'layout_v93_reference.zip')
    cli.add_argument('--screenshots',type=Path)
    a=cli.parse_args()
    frames=a.frames or a.package/'frames'
    deck=a.deck or a.package/'lemma-design-review-v9.4.html'
    screenshots=a.screenshots or a.package/'references'
    out=a.output.resolve()
    out.mkdir(exist_ok=True,parents=True)
    index=json.loads((frames/'frame-index.json').read_text())
    ids=[v['id'] for v in index['frames'] if v['family'].startswith('calendar')]
    def run(tool,*args):
        cmd=['node','--max-old-space-size=1800'] if tool.endswith('.cjs') else [sys.executable]
        subprocess.run([*cmd,HERE/tool,*args],check=True)
    def scan(tool,file,extra=(),env=None):
        with subprocess.Popen([sys.executable,HERE/'layout_collect.py',frames,*extra],stdout=subprocess.PIPE) as producer:
            try:
                subprocess.run(['node','--max-old-space-size=1800',HERE/tool,frames,file],
                               stdin=producer.stdout,check=True,env={**os.environ,**(env or {})})
            finally:
                producer.stdout.close()
            if producer.wait():
                raise RuntimeError('Frame tree extraction failed')
    with tempfile.TemporaryDirectory(prefix='layout-replay-',dir=out) as directory:
        temp=Path(directory)
        rows=temp/'rows.ndjson'; ext=temp/'extents.ndjson'
        with ThreadPoolExecutor(max_workers=2) as pool:
            tasks=[pool.submit(scan,'layout_frames.cjs',rows),pool.submit(scan,'layout_extents.cjs',ext)]
            for task in tasks:task.result()
        scan('layout_calendar.cjs',out/'layout_calendar_bounds.json',('--ids',*ids))
        scan('layout_header_measure.cjs',temp/'header.json',('--modes','day'))
        run('layout_header_shape.py',frames,temp/'header.json',out/'layout_header_fit.json')
        scan('layout_header_measure.cjs',temp/'dates.json',('--modes','day','--ids','calendar-phone','calendar-month-phone'),
             {'LAYOUT_HEADER_WIDTHS':'320,349,350,359,360,370,371,380,381,383,384,390'})
        run('layout_header_shape.py',frames,temp/'dates.json',temp/'shaped.json')
        run('layout_date_widths.py',frames,temp/'shaped.json',out/'layout_date_widths.json')
        run('layout_screenshots.py',screenshots,out/'layout_screenshots.json')
        run('layout_reports.py',a.reference,rows,frames,deck,out)
        run('layout_extent_report.py',ext,frames,out)
        run('layout_regression.py',a.reference,rows,a.reference,frames,out/'layout_screenshots.json',out/'layout_regressions.json')
        run('layout_selectors.cjs',frames,rows,out/'layout_selector_inventory.csv')
        run('layout_atlas.py',frames,out/'layout_atlas.json')
        bind(out)
        run('layout_write_review.py',out,out/'layout-review.md')


if __name__=='__main__':
    main()
