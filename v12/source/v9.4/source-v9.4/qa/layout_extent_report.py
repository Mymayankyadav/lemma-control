"""Classify explicit control-boundary signals and annotate the frame ledger."""
import argparse, csv, gzip, hashlib, json
from collections import Counter
from pathlib import Path


def main():
    parser=argparse.ArgumentParser()
    for key in ('source','frames','qa'):
        parser.add_argument(key,type=Path)
    args=parser.parse_args()
    rows=[json.loads(line) for line in args.source.read_text().splitlines()]
    frameIndex=json.loads((args.frames/'frame-index.json').read_text())
    assert len(rows)==2*len(frameIndex['frames'])
    sums=Counter()
    overhangs=[]; offscreen=[]; conflicts=[]
    byrow={}
    for row in rows:
        for key in ('verticalControls','absInteractive','negativeMargins','negativeMarginKnownOrigin'):
            sums[key]+=row[key]
        notes=[]
        for issue in row['overhangs']:
            evidence={'frame':row['id'],'mode':row['mode'],**issue}
            if issue['node']=='div.v7-focus-emblem' and row['id'] in ('focus-running-phone','focus-paused-phone'):
                overhangs.append(evidence)
                notes.append('Noninteractive 520px focus emblem, 65px intentional crop at both edges')
            else:
                conflicts.append(evidence)
        for issue in row['risks']:
            evidence={'frame':row['id'],'mode':row['mode'],**issue}
            if issue['node']=='a.v92-skip' and issue['controlEnd'] is not None and issue['controlEnd']<=0:
                offscreen.append(evidence)
                notes.append('Skip link moves into view on keyboard focus')
            else:
                conflicts.append(evidence)
        byrow[row['id'],row['mode']]={
            'vertical_controls_examined':row['verticalControls'],
            'positioned_interactive_controls':row['absInteractive'],
            'signed_margin_nodes':row['negativeMargins'],
            'signed_margin_nodes_with_determinate_origin':row['negativeMarginKnownOrigin'],
            'signed_margin_or_vertical_extent_disposition':' | '.join(notes)}
    with (args.qa/'layout_space.csv').open(newline='') as inp:
        reader=csv.DictReader(inp);ledger=list(reader);fields=list(reader.fieldnames)
    for row in ledger:row.update(byrow[row['id'],row['mode']])
    with (args.qa/'layout_space.csv').open('w',newline='') as out:
        writer=csv.DictWriter(out,fieldnames=list(dict.fromkeys([*fields,*next(iter(byrow.values())).keys()])))
        writer.writeheader();writer.writerows(ledger)
    with (args.qa/'layout_extent_records.ndjson.gz').open('wb') as out:
        with gzip.GzipFile(filename='',mode='wb',fileobj=out,mtime=0) as packed:
            packed.write(args.source.read_bytes())
    obj={'sourceSHA256':frameIndex['deckSha256'],'states':len(rows),'counts':dict(sums),
        'reviewedNoninteractiveBackgroundCrops':overhangs,'reviewedRestingSkipLinks':offscreen,
        'unresolvedPhysicalBoundarySignals':conflicts,
        'method':'Compare explicit child block size or minimum against its actual owner border box; resolve flex center alignment, margins, insets and common Y translations. A negative margin becomes a viewport concern only when its containing block origin is determinate. Normal-flow positions not derivable from declarations remain unknown.'}
    (args.qa/'layout_extent_summary.json').write_text(json.dumps(obj,ensure_ascii=False,indent=1)+'\n')
    summary_path=args.qa/'layout_summary.json'
    summary=json.loads(summary_path.read_text())
    for name in ('layout_space.csv','layout_extent_records.ndjson.gz','layout_extent_summary.json'):
        summary['fileSHA256'][name]=hashlib.sha256((args.qa/name).read_bytes()).hexdigest()
    summary_path.write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
    print('Resting skip links',len(offscreen),'decorative crops',len(overhangs),'pending signals',len(conflicts))
    if conflicts:raise SystemExit(1)


if __name__=='__main__':
    main()
