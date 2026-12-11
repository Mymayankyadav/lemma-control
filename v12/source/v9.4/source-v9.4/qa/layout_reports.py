"""Build byte-bound, frame-level findings and the human-readable space ledger."""
import argparse
import csv
import gzip
import hashlib
import json
import zipfile
from collections import Counter
from pathlib import Path


def load(path):
    if path.suffix == '.zip':
        with zipfile.ZipFile(path) as archive, archive.open('rows.ndjson') as stream:
            return [json.loads(line) for line in stream if line.strip()]
    return [json.loads(line) for line in path.read_text().splitlines() if line]


def digest(path):
    stat = hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1 << 20), b''):
            stat.update(chunk)
    return stat.hexdigest()


def cssnum(value):
    return 'intrinsic' if value is None else f'{value:g}'


def rects(boxes):
    return ' | '.join(f"{b['node']} w≤{cssnum(b['w'])} "
                     f"h={cssnum(b['h'])} minH={cssnum(b.get('hMin'))} "
                     f"maxH={cssnum(b.get('maxH'))} {b.get('position','')} "
                     f"top={cssnum(b.get('top'))} bottom={cssnum(b.get('bottom'))} {b.get('overflow','')}"
                     for b in boxes)


def disposition(risk):
    kind = risk['kind']; owner = risk.get('owner', '')
    if kind == 'field-inside-another-bordered-input-surface':
        if owner.startswith('dialog.') or owner.startswith('section.pr-sheet') or owner.startswith('form.br-panel'):
            return 'Reviewed. Dialog or content panel boundary surrounds a separate labelled form field.'
    if kind == 'nonwrapping-controls-exceed-track-budget' and risk.get('overflow') in ('auto','scroll') and 'drawbar' in risk.get('n',''):
        return 'Reviewed. Drawing toolstrip scrolls horizontally within its declared viewport.'
    return 'Review required.'


def main():
    p=argparse.ArgumentParser()
    for name in ('before','after','snapshots','deck','qa'):
        p.add_argument(name,type=Path)
    args=p.parse_args();args.qa.mkdir(exist_ok=True,parents=True)
    baseline,rows=load(args.before),load(args.after)
    manifest=json.loads((args.snapshots/'frame-index.json').read_text())
    deck_hash=digest(args.deck)
    if manifest['deckSha256']!=deck_hash:
        raise ValueError('Deck hash differs from exported-state index')
    want={(f['id'],m) for f in manifest['frames'] for m in ['day','night']}
    assert want=={(r['id'],r['mode']) for r in rows}=={(r['id'],r['mode']) for r in baseline}
    assert len(want)==len(baseline)==len(rows)
    byid={(r['id'],r['mode']):r for r in rows}
    oldbyid={(r['id'],r['mode']):r for r in baseline}
    generated = {}
    before_risks=Counter()
    after_risks=Counter()
    unresolved=Counter()
    for r in baseline:
        for rr in r['risks']:before_risks[rr['kind']]+=rr['count']
    for r in rows:
        for rr in r['risks']:after_risks[rr['kind']]+=rr['count']
    listed_risks=[]
    individual=[]
    for r in rows:
        intrinsic=[]
        if r['space']['bodyAfterChromeUpperH'] is None:intrinsic.append('unresolved header stack height')
        if any(x['h'] is None for x in r['main']):intrinsic.append('normal-flow main height')
        if any(x['h'] is None for x in r['footers']):intrinsic.append('intrinsic footer height')
        if any(x['h'] is None for x in r['scroll']):intrinsic.append('intrinsic scroll viewport height')
        if any(not x['wExact'] for x in r['main']):intrinsic.append('main inline size is an upper bound')
        if r['containerQueries']['unknown']:intrinsic.append('unresolved container-query axis')
        unresolved.update(intrinsic)
        spec=r['specific'].get('tutor',{})
        counts=r['counts'];s=r['space']
        iconW=[a['w'] for a in r['icons'] if a['w'] is not None];iconH=[a['h'] for a in r['icons'] if a['h'] is not None]
        detailed = dict(id=r['id'],family=r['family'],section=r['section'],mode=r['mode'],device=r['device'],
            viewport_w=r['w'],viewport_h=r['h'],main_landmarks=len(r['main']),linked_geometry_stylesheets=r['sources'],
            status_band_h=s['statusH'],side_rail_w=s['railW'],shell_usable_w=s['usableW'],
            bottom_reserved_h=s['bottomBand'],bottom_reservation_basis=s['bottomSource'],system_adjusted_h=s['availableH'],
            header_h=s['headerH'],header_height_basis=s['headerHeightBasis'],browser_tabstrip_h=s['tabstripH'],
            drive_band_min_h=s['driveBandHMin'],body_below_registered_chrome_h_ceiling=s['bodyAfterChromeUpperH'],
            workspace_dock_visible=s['visibleDock'],workspace_dock_min_h=s['dockNavMin'],workspace_dock_bottom=s['dockInset'],
            workspace_dock_clearance_at_min_h=s['dockClearanceAtMin'],
            main_bounds=rects(r['main']),body_regions=rects(r['content']),header_bounds=rects(r['headers']),
            footer_and_composer_bounds=rects(r['footers']),open_overlay_bounds=rects(r['overlayBounds']),
            registered_scroll_bounds=rects(r['scroll']),visible_action_glyphs=counts['actionSVG'],
            largest_action_glyph_w=max(iconW, default=None),largest_action_glyph_h=max(iconH, default=None),
            illustration_count=counts['artSVG'],illustration_bounds=' | '.join(
                f"{x['owner']}: {cssnum(x['w'])} × {cssnum(x['h'])}" for x in r['artwork']),
            editable_fields=counts['visibleFields'],tutor_outer_card_w=spec.get('cardW'),
            tutor_editor_w=spec.get('editorW'),tutor_editor_right_clearance=spec.get('endClearance'),
            tutor_empty_card_min_h=spec.get('cardSingleRowMinH'),tutor_empty_composer_min_h=spec.get('formSingleRowMinH'),
            conditional_layout_rules_applied=len(r['containerQueries']['applied']),conditional_layout_rules_unresolved=len(r['containerQueries']['unknown']),
            review_signals=' | '.join(sorted(set(x['kind'] for x in r['risks']))),
            intrinsic_geometry_or_limits=' | '.join(intrinsic))
        individual.append(detailed)
        for rr in r['risks']:
            listed_risks.append(dict(id=r['id'],family=r['family'],mode=r['mode'],device=r['device'],signal=rr['kind'],node=rr['n'],owner=rr.get('owner',''),occurrences=rr['count'],
                disposition=disposition(rr),declaration_details=json.dumps({k:v for k,v in rr.items() if k not in {'n','owner','count','kind'}},ensure_ascii=False,separators=(',',':'))))
    for fn,data in [('layout_space.csv',individual),('layout_risk_review.csv',listed_risks)]:
        dest=args.qa/fn
        with dest.open('w',newline='') as stream:
            w=csv.DictWriter(stream,fieldnames=list(data[0]));w.writeheader();w.writerows(data)
        generated[fn]=digest(dest)
    corpus_hash=hashlib.sha256()
    for mode in ['day','night']:
        for frame in manifest['frames']:
            rel=f"{mode}/{frame['id']}.html";corpus_hash.update(rel.encode()+b'\0'+bytes.fromhex(digest(args.snapshots/rel)))
    styledigest=hashlib.sha256()
    for file in sorted((args.snapshots/'styles').glob('*.css')):
        styledigest.update(file.name.encode()+b'\0'+bytes.fromhex(digest(file)))
    audit=args.qa/'layout_records.ndjson.gz'
    with audit.open('wb') as out:
        with gzip.GzipFile(filename='',mode='wb',fileobj=out,mtime=0,compresslevel=9) as stream:stream.write(args.after.read_bytes())
    generated[audit.name]=digest(audit)
    dayrows=[r for r in rows if r['mode']=='day']
    focus={}
    for r in rows:
        if not r['specific']:continue
        focus[r['id']+'/'+r['mode']]={'before':oldbyid[(r['id'],r['mode'])]['specific'],'after':r['specific']}
    parity={}
    for category in ['space','main','headers','footers','specific','risks','fields','artwork','icons','containerQueries']:
        delta=[r['id'] for r in dayrows if r[category]!=byid[(r['id'],'night')][category]]
        parity[category]=delta
    summary=dict(releaseSHA256=deck_hash,frameIndexSHA256=digest(args.snapshots/'frame-index.json'),snapshotCorpusSHA256=corpus_hash.hexdigest(),stylesSHA256=styledigest.hexdigest(),
        edition='9.4',frameFamilies=len(set(r['family'] for r in dayrows)),deviceFrames=len(dayrows),sourceStates=len(rows),
        devices=dict(Counter(r['device'] for r in dayrows)),linkedStylesheetCountAcrossStates=sum(r['sources'] for r in rows),
        geometryBeforeBySignal=dict(before_risks),geometryAfterBySignal=dict(after_risks),
        dispositions=dict(Counter(x['disposition'] for x in listed_risks)),unresolvedDimensionsByStateCount=dict(unresolved),
        unresolvedContainerQueries=sorted({x for r in rows for x in r['containerQueries']['unknown']}),
        computedContainerSelectors=sorted({x for r in rows for x in r['containerQueries']['applied']}),
        dayNightDifferencesByKind=parity,primaryFixtures=focus,
        remainingReviewRequired=[x for x in listed_risks if x['disposition'].startswith('Review required')],
        declarationMethod='All linked geometry stylesheets and inline declarations. CSS layer and important order, selector specificity, horizontal logical properties and percentage bases resolved in resting source trees. Container queries are evaluated when supported box dimensions determine the outcome.',
        limits='Depth, scrolling, font fallback, clipping under large text, compositing, native keyboards, OS safe area and touch/pointer handling still require native-browser/device observation. Normal-flow measurements are labelled as intrinsic or upper bounds. Geometry is not a raster screenshot.',
        fileSHA256=generated)
    (args.qa/'layout_summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'frames':len(dayrows),'states':len(rows),'signals':dict(after_risks),'stillNeedsReview':len(summary['remainingReviewRequired']),'geometryDayNightDifferences':{k:len(v) for k,v in parity.items()}}))


if __name__=='__main__':
    main()
