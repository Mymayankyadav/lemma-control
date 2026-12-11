"""Regressions tied to component boundaries, actual SVG paths and reading anchors."""
import argparse
import hashlib
import json
import re
import zipfile
from pathlib import Path

from lxml import html


def read_rows(file):
    if file.suffix == '.zip':
        with zipfile.ZipFile(file) as archive, archive.open('rows.ndjson') as stream:
            return {(r['id'],r['mode']):r for r in map(json.loads,stream)}
    return {(r['id'],r['mode']):r for r in map(json.loads,file.open())}


def element(doc, cls):
    return doc.xpath(f'//*[contains(concat(" ",normalize-space(@class)," ")," {cls} ")]')


def parse(base, record):
    key,mode=record
    if base.suffix == '.zip':
        with zipfile.ZipFile(base) as archive:
            return html.fromstring(archive.read(mode+'/'+key+'.html').decode('utf-8'))
    return html.fromstring((base/mode/(key+'.html')).read_text())


def action_identity(node):
    attrs=('aria-label','title','href','data-deck-target','data-v8-target','data-v7-search-opener')
    return [node.tag,*[node.get(a) for a in attrs]]


def main():
    cli=argparse.ArgumentParser()
    for k in ('base_rows','new_rows','base_frames','new_frames','screenshot_evidence','output'):
        cli.add_argument(k,type=Path)
    x=cli.parse_args()
    base,updated=read_rows(x.base_rows),read_rows(x.new_rows)
    screens=json.loads(x.screenshot_evidence.read_text())
    calibrated=screens['images']['21242.jpg']['boxes']['plusPaintedInk']
    checks=[]

    def record(case,frame,mode,result,data):
        checks.append(dict(case=case,frame=frame,mode=mode,passed=bool(result),measurement=data))

    for key,row in updated.items():
        fid,mode=key
        prior=base[key]
        if 'today' in row['specific']:
            old,new=prior['specific']['today'],row['specific']['today']
            doc=parse(x.new_frames,key)
            card=element(doc,'v93-empty-home')[0]
            targets=card.xpath('.//a[.//svg] | .//button[.//svg]')
            # A label can change without weakening this assertion. The control
            # is selected by ancestry within the exact empty-state card.
            assert len(targets)==1
            svg=targets[0].xpath('.//svg')[0]
            assert svg.get('viewbox')=='0 0 24 24'
            assert svg.xpath('./path/@d')==['M12 4v16M4 12h16']
            assert svg.get('stroke-linecap')=='round'
            stroke=float(svg.get('stroke-width'))
            def paint(s):
                return (16+stroke)*min(s['actionW'],s['actionH'])/24
            evidence=dict(oldSVG=[old['actionW'],old['actionH']],newSVG=[new['actionW'],new['actionH']],
                art=[new['artW'],new['artH']],targetMinH=new['actionTargetHMin'],
                predictedBeforeInk=round(paint(old),3),predictedAfterInk=round(paint(new),3),
                beforeObservedInk=[calibrated['sourceCSSWidth'],calibrated['sourceCSSHeight']] if fid.endswith('-phone') else None,
                independentSVGSelector=new['actionSelector']!=new['artSelector'])
            record('Empty card assigns independent geometry to its action glyph and illustration',fid,mode,
                old['actionW']>32 and new['actionW']==new['actionH']==18 and new['actionTargetHMin']>=44
                and new['artW']==100 and new['artH']==90 and evidence['independentSVGSelector'],evidence)
            if fid.endswith('-phone'):
                record('Before-image plus ink agrees with the SVG path under meet scaling',fid,mode,
                       abs(calibrated['sourceCSSWidth']-paint(old))<1 and abs(calibrated['sourceCSSHeight']-paint(old))<1,evidence)
        if 'tutor' in row['specific']:
            old,new=prior['specific']['tutor'],row['specific']['tutor']
            doc=parse(x.new_frames,key)
            edit=element(doc,'tutor-answer-editor')[0]
            preserved=edit.get('role')=='textbox' and edit.get('contenteditable')=='true' and bool(edit.get('aria-label') or edit.get('aria-labelledby'))
            data=dict(before=old,after=new,editableNamePreserved=preserved)
            record('Tutor editor fits between symmetric card insets with a single visible surface',fid,mode,
                new['endClearance']>0 and abs(new['endClearance']-new['innerStart'])<.01
                and new['editorBorder']==0 and new['cardBorder']==1 and preserved and old['editorBorder']==1,data)
            if fid=='tutor-reading-phone':
                result=abs(-old['endClearance']-screens['tutorRightOverrunCSS'])<1
                record('Before source reproduces the supplied Tutor edge overrun',fid,mode,result,
                    {'observedCSS':screens['tutorRightOverrunCSS'],'sourceCSS':-old['endClearance']})
        if row['family'] in ('pad','pad-library'):
            original,doc=parse(x.base_frames,key),parse(x.new_frames,key)
            old=element(original,'local-pad-page-header')[0].xpath('.//h1')[0]
            header=element(doc,'v7-detail-header')[0]
            heads=header.xpath('.//h1[@data-reading-anchor]')
            initial_actions=element(original,'v7-detail-header')[0].xpath('.//button|.//a[@href]')
            current_actions=header.xpath('.//button|.//a[@href]')
            data={'sourceAnchor':old.get('id'),'targetAnchor':heads[0].get('id') if heads else None,
                  'tabIndex':heads[0].get('tabindex') if heads else None,
                  'actions':[action_identity(v) for v in current_actions]}
            record('Pad keeps its original focusable H1 and all original header actions',fid,mode,
                len(heads)==1 and heads[0].get('id')==old.get('id') and
                heads[0].get('tabindex')==old.get('tabindex') and len(doc.xpath('//h1'))==1 and
                not element(doc,'local-pad-page-header') and not heads[0].xpath('ancestor-or-self::*[@aria-hidden="true"]')
                and [action_identity(v) for v in initial_actions]==data['actions'],data)
        if row['family']=='v9-c05-draw-sent':
            stroke=next(n for n in row['artwork'] if n['type']=='stroke')
            record('Draw preview uses the exact annotation-row width and height',fid,mode,
                   stroke['w']==274 and stroke['h']==36 and stroke['w']==stroke['parentW'],stroke)
        for grp in row['headerBudget']:
            if not grp['counted']:continue
            counted=[i for i in grp['icons'] if i[2].startswith('Inbox,')]
            record('Count-bearing native action reserves the glyph, gap and badge',fid,mode,
                   bool(counted) and all(i[1]>=48 for i in counted) and grp['rowWrap']=='nowrap',grp)
    failures=[c for c in checks if not c['passed']]
    output={'sourceSHA256':json.loads((x.new_frames/'frame-index.json').read_text())['deckSha256'],
            'cases':len(checks),'failures':failures,'checks':checks}
    x.output.write_text(json.dumps(output,ensure_ascii=False,indent=1)+'\n')
    print(f"{len(checks)} checks across devices and appearances; {len(failures)} failures")
    if failures:raise SystemExit(1)


if __name__=='__main__':
    main()
