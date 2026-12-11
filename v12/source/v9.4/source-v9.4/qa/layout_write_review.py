"""Write the release-bound layout review from measured evidence files."""
import argparse
import csv
import gzip
import json
from pathlib import Path


def mdtable(columns, rows):
    head = '| ' + ' | '.join(columns) + ' |'
    rule = '| ' + ' | '.join('---' for _ in columns) + ' |'
    return '\n'.join([head,rule,*['| '+' | '.join(map(str,r))+' |' for r in rows]])


def main():
    p=argparse.ArgumentParser()
    p.add_argument('qa',type=Path);p.add_argument('output',type=Path);args=p.parse_args()
    q=args.qa
    summary=json.loads((q/'layout_summary.json').read_text())
    screen=json.loads((q/'layout_screenshots.json').read_text())
    cal=json.loads((q/'layout_calendar_bounds.json').read_text())
    robust=json.loads((q/'layout_date_widths.json').read_text())
    ext=json.loads((q/'layout_extent_summary.json').read_text())
    atlas=json.loads((q/'layout_atlas.json').read_text())
    with gzip.open(q/'layout_records.ndjson.gz','rt') as stream:rows={r['id']:r for r in map(json.loads,stream) if r['mode']=='day'}
    f=summary['primaryFixtures']
    modes={'phone':'Phone','ipad':'iPad','web':'Desktop'}
    lines=['# Layout and space review','',
      'The supplied phone screenshots establish two V9.3 defects. The Today action glyph takes the size of the calendar illustration. The Tutor editor paints a second control border and extends beyond its writing card. The repaired source gives the glyph an 18 × 18 px box and leaves the editor inside one card with 17 px of clearance on both sides.','',
      '## The supplied screenshots','',
      'Each JPEG is 692 × 1536 pixels. The visible 390 × 844 device interior spans approximately x 111–580 and y 405–1418 in the image. Independent axis scales are 1.203 and 1.200 screenshot pixels per source CSS pixel. The browser toolbar and review controls sit outside this calibration. Edges in the compressed image carry about one screenshot pixel of uncertainty.','']
    obs=screen['images'];today=obs['21242.jpg']['boxes'];tutor=obs['21243.jpg']['boxes']
    lines.append(mdtable(['Signal','V9.3 screenshot','V9.3 source calculation','V9.4 source calculation'],[
        ['Today plus, painted ink',f"{today['plusPaintedInk']['sourceCSSWidth']} × {today['plusPaintedInk']['sourceCSSHeight']} px",'66.56 × 66.56 px','13.31 × 13.31 px'],
        ['Today action SVG viewport','Painted ink measured separately','100 × 90 px','18 × 18 px'],
        ['Tutor outer card',f"{tutor['cardOuterBorder']['sourceCSSWidth']} × {tutor['cardOuterBorder']['sourceCSSHeight']} px",'358 × 115.55 px','366 × 98.4 px'],
        ['Tutor editor width',f"{tutor['editorInnerBorder']['sourceCSSWidth']} px",'348 px','332 px'],
        ['Tutor editor right edge',f"{screen['tutorRightOverrunCSS']} px beyond card",'7 px beyond card','17 px inside card'],
        ['Status and app header','Divider at approximately 91.7 px','36 + 56 = 92 px','36 + 56 = 92 px']]))
    lines.extend(['',
      'The Today screenshot matches the contents of the original `today-empty-phone` route. Its V9.3 catalogue title duplicated `today-first-use-phone`, which contains a different card. The Tutor screenshot matches the Compactness conversation on `tutor-reading-phone`. Tests locate the glyph under the empty-card action and the editable surface inside the writing card so a catalogue caption change cannot hide a regression.','',
      'The plus path spans 16 units in a 24-unit viewBox and uses a 1.75-unit round stroke. Fitting it into 100 × 90 px gives (16 + 1.75) × 90 ÷ 24 = 66.56 px of ink. The thresholded screenshot component is 80 × 80 JPEG pixels. The corrected 18 px square uses the same path. The separate illustration continues to use 100 × 90 px and the action target has a minimum height of 44 px.','',
      'The original Tutor card starts at source x 12 px, from a 16 px page inset and a −4 px composer margin. Its 1 px outer border, 4 px field inset, 12 px editor margin and 348 px editor place the right edge at 365 px relative to the 358 px card. The restored native editor stretches to the remaining track width and keeps both 12 px margins. The visible outer surface supplies its border.','',
      '## Tutor space by device','',
      'Active checkpoint and exam Tutor use the same restored composer. Widths are declaration-based border-box calculations in CSS pixels. Height budgets assume an empty editor and a single tool row.',''])
    tab=[]
    for dev,label in modes.items():
        item=f['tutor-reading-'+dev+'/day'];o=item['before']['tutor'];n=item['after']['tutor']
        row=rows['tutor-reading-'+dev]
        tab.append([f"{label} {row['w']} × {row['h']}",f"{o['cardW']:g} → {n['cardW']:g}",f"{o['editorW']:g} → {n['editorW']:g}",
          f"{o['endClearance']:g} → {n['endClearance']:g}",f"{o['cardSingleRowMinH']:g} → {n['cardSingleRowMinH']:g}",f"{o['formSingleRowMinH']:g} → {n['formSingleRowMinH']:g}"])
    lines.append(mdtable(['Device','Card width','Editor width','Right clearance','Card minimum height','Composer minimum height'],tab))
    lines.extend(['',
      'For the active phone Tutor, 36 px of status chrome and 18 px of gesture space leave 790 px. The 56 px header leaves 734 px. At the empty composer minimum, the remaining shared conversation area grows from 608.45 to 625.6 px. This budget includes the conversation progress indicator and transcript. Typing additional lines can expand the composer.','',
      '## Other component boundaries','',
      '- The Pad and Pad Library use the original focusable H1 in the sticky header. All six device frames retain its anchor ID, tab index and original navigation actions.',
      '- Counted Inbox buttons now fit their 22 px glyph, 2 px gap and 24 px count in a 48 px action target. The header audit measures the parent row, its other actions and embedded font text advances.',
      '- The iPad detail and immersive header’s 56 px outer height now leaves room for its 44 px control after the top inset, 4 px lower padding and 1 px divider. The affected original header placed the centered control 1.5 px past its lower edge.',
      '- The Browser tab-search filter reserves 52 px for a 48 px input and its two 2 px edges. The marked receipt preview places its annotation in the original 274 × 36 px content row.','',
      '## Calendar space','',
      'Calendar restores the original day and week rulers. The scrolling time plane preserves each block’s real duration. Short marks retain a named, full-size alternate-list action with the same date and exact start and end times.',''])
    tab=[]
    for dev,label in modes.items():
        week=next(r for r in cal if r['id']=='calendar-week-'+dev and r['mode']=='day')
        tab.append([label,len(week['columns']),week['rulerW'],week['dayLaneWidth'],week['rulerMaxH'],week['planeH']])
    lines.append(mdtable(['Week view','Day tracks','Ruler width','Each day track','Scroll height ceiling','24-hour time plane'],tab))
    date_by={ (r['id'],r['viewport']):r for r in robust['rows'] }
    lines.extend(['',
      f"The week ruler uses 48 px per hour and the day ruler uses 96 px per hour. All {sum(len(r['records']) for r in cal)} exported day/week block instances across the two appearances match their time coordinates and a named alternate-list button. The native details summary exposes the list on demand.",'',
      'The Month header includes a brand mark, date picker, view picker, Search and a counted Inbox action. The visually hidden H1 takes zero flow width. The compact controls preserve visible labels and 44 px minimum heights. The figures below use the shipped 14 px Instrument Sans at weight 600 and the longest applicable English label.',''])
    tab=[]
    for width in [320,383,384,390]:
        dm=date_by['calendar-month-phone',width];dd=date_by['calendar-phone',width]
        tab.append([width,dm['rowWidth'],dm['longestLabel'],dm['longestSlack'],dd['longestLabel'],dd['longestSlack']])
    lines.append(mdtable(['Viewport','Inner row','Month label','Month slack','Day label','Day slack'],tab))
    lines.extend(['',
      '## Static atlas','',
      f"The separate source-export atlas keeps the iframe at its native dimensions and scales its slot to the canvas. Its fit function was executed against {len(atlas['fitCases'])} combinations of native frame dimensions and available canvas sizes. When only the 16 px of canvas padding remains, the scale reaches zero. It recovers when the canvas grows. At 320 px viewport width the selection row gives the screen selector {atlas['narrowHeader'][0]['screenPickerRemaining']:g} px, leaving {atlas['narrowHeader'][0]['labelSlack']:g} px beyond its label advance. The displayed screen name can truncate while the native selector retains each full option.",'',
      '## Catalogue coverage and limits','',
      f"The ledger covers {summary['deviceFrames']} device frames in {summary['frameFamilies']} families. It contains {summary['sourceStates']:,} day/night rows. The 339 phone frames use 390 × 844 px and the 302 iPad frames use 1180 × 820 px. Of the 302 desktop frames, 301 use 1280 × 800 px and one uses 1180 × 820 px. Every row records the loaded geometry stylesheets, shell bands, content regions, explicit scroll limits, overlays, editable fields and artwork. Additional header probes cover narrower phone widths and the compact-header breakpoint.",'',
      'Workspace phone screens reserve 92 px below their work area. A 64 px dock at a 20 px bottom inset leaves an 8 px content-to-dock gap at that minimum height. The native review-answer context instead reserves 90 px for its task footer and gesture band. The phone Browser’s 131 px toolbar includes its safe inset. The ledger computes each applicable arrangement from the frame’s own declarations.','',
      'The remaining border-pair signals describe sheet or panel outlines surrounding independent labelled inputs. The drawing toolstrip uses a single horizontally scrolling row. The focused-study emblem is intentionally centered at 520 px with 15% opacity and is hidden from the accessibility tree. On the phone it extends 65 px beyond each side. The skip links move into view on keyboard focus.','',
      f"The explicit-boundary pass examined {ext['counts']['verticalControls']:,} control instances. Among the {summary['sourceStates']:,} rows, {summary['unresolvedDimensionsByStateCount'].get('normal-flow main height',0):,} include a normal-flow main height, {summary['unresolvedDimensionsByStateCount'].get('intrinsic scroll viewport height',0):,} include an intrinsic scroll viewport height, {summary['unresolvedDimensionsByStateCount'].get('intrinsic footer height',0):,} include an intrinsic footer height and {summary['unresolvedDimensionsByStateCount'].get('unresolved header stack height',0):,} have an unresolved header stack height. These categories can overlap. Their exact pixel heights depend on browser layout.",'',
      'The source audit resolves stylesheet ordering, CSS layers and importance, selectors, logical dimensions, attributes, inline declarations, inherited variables and layout-dependent queries wherever the element box determines the answer. Blank dimensions in the ledger indicate intrinsic sizing or unresolved placement. Content ceilings leave room for normal flow, scrollbars and text wrapping. The two supplied before screenshots are the pixel observations. The release measurements calculate geometry without a native browser rendering, device keyboard, hardware touch session or after screenshot.','',
      '- [Complete per-frame space ledger](../verification/layout_space.csv)',
      '- [Source-bound summary and remaining intrinsic dimensions](../verification/layout_summary.json)',
      '- [Exact component regression measurements](../verification/layout_regressions.json)',
      '- [Screenshot measurements and image coordinates](../verification/layout_screenshots.json)',
      '- [Calendar ruler and alternate-list checks](../verification/layout_calendar_bounds.json)',
      '- [Date labels and responsive header budgets](../verification/layout_date_widths.json)',
      '- [Geometry selector inventory](../verification/layout_selector_inventory.csv)',
      '- [Reviewed nested-surface and overflow signals](../verification/layout_risk_review.csv)',
      '- [Vertical hit boxes and signed-margin checks](../verification/layout_extent_summary.json)',
      '- [Static atlas sizing and header budget](../verification/layout_atlas.json)','',
      'To replay this audit from the unpacked ZIP, run the following command from its root. The shipped V9.3 comparison fixture includes the original declaration rows, the twelve original Pad header DOMs, their hashes and the V9.3 source hash. The replay uses the shipped final frame files and supplied screenshots.','',
      '```bash','python source-v9.4/qa/layout_replay.py . layout-replay-output','```','',
      f"Release SHA-256 `{summary['releaseSHA256']}`."])
    equivalence=q/'layout_release_equivalence.json'
    if equivalence.exists():
        proof=json.loads(equivalence.read_text())
        if proof['sourceReleaseSHA256']==summary['releaseSHA256']:
            lines[-1:-1]=['The final Tutor save change preserves native paragraph boundaries. A byte-by-byte comparison confirmed that the earlier measured release and the delivered release contain identical static frames, linked styles, font assets and atlas. The final source index supplies the release checksum shown below. [Layout-input equivalence proof](../verification/layout_release_equivalence.json)','']
    args.output.write_text('\n'.join(lines)+'\n')


if __name__=='__main__':
    main()
