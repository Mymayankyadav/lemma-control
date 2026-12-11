#!/usr/bin/env python3
"""Assemble the verified standalone, editable source and complete frame atlas."""
from __future__ import annotations
import argparse,hashlib,json,shutil,zipfile
from pathlib import Path

ROOT=Path(__file__).resolve().parent
def digest(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def copy(source,destination):
    destination.parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(source,destination)

def package(export, output):
    build=json.loads((ROOT/'release/build-manifest.json').read_text())
    deck=ROOT/'release/lemma-design-review-v9.4.html'
    if build['partial'] or build['missingModules']:raise ValueError('Refuse to package unfinished modules')
    if digest(deck)!=build['sha256']:raise ValueError('HTML differs from build manifest')
    summary=json.loads((export/'audit/summary.json').read_text())
    if summary['deckSha256']!=build['sha256'] or summary['snapshots']!=1886:raise ValueError('Wrong final exports')
    for mode,report in summary['modes'].items():
        for key in ['mountErrors','workspaceOrderFailures','browserActionOrderFailures','duplicateIds','danglingAriaOrLabelReferences','unresolvedInternalTargets','unstableRepeatedMount']:
            if report[key]:raise ValueError('Unresolved structural check '+mode+' '+key)
    stage=output/'Lemma-V9.4'
    if stage.exists():shutil.rmtree(stage)
    stage.mkdir(parents=True)
    copy(deck,stage/deck.name)
    copy(ROOT/'release/build-manifest.json',stage/'build-manifest.json')
    for p in (ROOT/'release').glob('*.md'):copy(p,stage/p.name)
    shutil.copytree(export/'snapshots',stage/'frames')
    shutil.copytree(export/'audit',stage/'verification/structural')
    src=stage/'source-v9.4'
    for name in ['build.py','package.py','inputs-repair-css.py']:
        copy(ROOT/name,src/name)
    for kind in ['shell','input-restoration','calendar','layout-fixes']:
        for suffix in ['.js','.css']:copy(ROOT/(kind+suffix),src/(kind+suffix))
    for name in ['lemma-design-review-v9.3-input.html','lemma-design-review-v9.html']:
        copy(ROOT/'source'/name,src/'source'/name)
    shared=['extract_deck.py','dom_tree.py','export_release.py','mount_structural.cjs','release_assets.cjs','release_checks.cjs','structural_dom.cjs','event_adapter.cjs','snapshot_dom_trees.py','audit_snapshot_sources.py','viewer_controls.cjs','audit_viewer_fit.cjs','check_outer_borders.cjs','declared_css.cjs','shell-restoration.cjs','source-retention.py','encoding-check.py','markup-contracts.py','runtime-boundaries.py','release-gate.py','verify_package.py']
    for name in shared:copy(ROOT/'qa'/name,src/'qa'/name)
    for pattern in ['inputs-*','calendar-*','layout_*']:
        for p in (ROOT/'qa').glob(pattern):
            if p.suffix in ['.py','.cjs','.js']:copy(p,src/'qa'/p.name)
    copy(ROOT/'qa/layout_v93_reference.zip', src/'qa/layout_v93_reference.zip')
    shutil.copytree(ROOT/'qa/vendor',src/'qa/vendor')
    # Evidence is selected by explicit manifest, never from development output.
    evidence=json.loads((ROOT/'release/evidence-index.json').read_text())
    if evidence['deckSha256']!=build['sha256']:raise ValueError('Evidence manifest is stale')
    for entry in evidence['files']:
        p=ROOT/entry['source']
        if digest(p)!=entry['sha256']:raise ValueError('Evidence changed: '+str(p))
        copy(p,stage/'verification'/entry['name'])
    copy(ROOT/'release/evidence-index.json',stage/'verification/evidence-index.json')
    for p in (ROOT/'design').glob('*.md'):copy(p,stage/'design'/p.name)
    recovered=ROOT.parent/'recovered/Lemma-V9.3'
    for p in (recovered/'assets').rglob('*.svg'):copy(p,stage/'assets'/p.relative_to(recovered/'assets'))
    for p in (recovered/'narration/audio').rglob('*.mp3'):copy(p,stage/'narration/audio'/p.relative_to(recovered/'narration/audio'))
    for name in ['practices.json','FLITE-NOTICES.txt']:copy(recovered/'narration'/name,stage/'narration'/name)
    for name in ['21242.jpg','21243.jpg']:copy(ROOT.parent/'upload'/name,stage/'references'/name)
    (src/'qa/requirements.txt').write_text('lxml\nPillow\nfonttools\n')
    (src/'qa/package.json').write_text(json.dumps({'private':True,'description':'Independent CSS and JavaScript audit parsers','dependencies':{'postcss-selector-parser':'7.1.6','acorn':'8.18.0'}},indent=2)+'\n')
    checksum_paths=sorted(p for p in stage.rglob('*') if p.is_file())
    (stage/'SHA256SUMS.txt').write_text(''.join(digest(p)+'  '+p.relative_to(stage).as_posix()+'\n' for p in checksum_paths))
    archive=output/'lemma-v9.4-complete-2026-12-10.zip'
    with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=8) as z:
        for p in sorted(stage.rglob('*')):
            if p.is_file():z.write(p,Path(stage.name)/p.relative_to(stage))
    copy(deck,output/deck.name)
    for p in (ROOT/'release').glob('*.md'):copy(p,output/p.name)
    ledger=output/'lemma-v9.4-space-usage.csv'
    copy(ROOT/'qa/layout_space.csv',ledger)
    result={'edition':'9.4','html':{'file':deck.name,'sha256':build['sha256'],'bytes':deck.stat().st_size},'zip':{'file':archive.name,'sha256':digest(archive),'bytes':archive.stat().st_size},'frames':1886,'editableSource':True,'svgAssets':102,'narrationFiles':8,'members':len(checksum_paths)+1}
    result['spaceLedger']={'file':ledger.name,'sha256':digest(ledger),'bytes':ledger.stat().st_size}
    (output/'package-manifest.json').write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps(result,indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('export',type=Path);p.add_argument('output',type=Path);a=p.parse_args();package(a.export.resolve(),a.output.resolve())
