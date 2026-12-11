#!/usr/bin/env python3
"""Build V9.4 reproducibly from the exact immutable V9.3 standalone deck."""
from __future__ import annotations
import argparse, base64, gzip, hashlib, importlib.util, json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
INPUT_HASH = 'fff06e07ad959cefad8089a6c396445edef86dbbc583abb5f54729968610eb1c'
V9_HASH = '00d1b29d161b019c8dc223ecfc522c4aea2f3599b16edcbd4e7b902e91bc4de4'
PAYLOAD = re.compile(r'<script id="deck__board__payload__([^\"]+)"([^>]*)>([\s\S]*?)</script>')
MODULES = ('shell', 'input-restoration', 'calendar', 'layout-fixes')
APIS = {'shell':'applyV94Shell','input-restoration':'applyV94Inputs', 'calendar':'applyV94Calendar','layout-fixes':'applyV94Layout'}

def digest(data): return hashlib.sha256(data).hexdigest()
def packed(key, text):
    body = base64.b64encode(gzip.compress(text.encode(), compresslevel=9, mtime=0)).decode()
    return '<script id="deck__board__payload__'+key+'" type="application/octet-stream" data-encoding="gzip">'+body+'</script>'
def once(text, old, new):
    count = text.count(old)
    if count != 1: raise ValueError(f'Expected one integration point, got {count}: {old[:120]}')
    return text.replace(old, new, 1)
def compact(value): return json.dumps(value, ensure_ascii=False, separators=(',', ':'))
def unpack(attrs, body): return gzip.decompress(base64.b64decode(body)).decode() if 'data-encoding="gzip"' in attrs else body

def build(output, partial=False):
    raw = (ROOT/'source/lemma-design-review-v9.3-input.html').read_bytes()
    if digest(raw) != INPUT_HASH: raise ValueError('Immutable V9.3 input changed')
    reference = ROOT/'source/lemma-design-review-v9.html'
    if digest(reference.read_bytes()) != V9_HASH: raise ValueError('Original V9 reference changed')
    html = raw.decode()
    parts = {m[1]:(m[2],m[3]) for m in PAYLOAD.finditer(html)}
    manifest = json.loads(unpack(*parts['manifest']))
    for frame in manifest['frames']:
        frame.update(edition='9.4', v94Refinement=True, evidenceLabel='V9.4 design')
        if frame['screen'] == 'today-empty':
            frame['title'] = 'Today · Empty'
            if 'rowTitle' in frame: frame['rowTitle'] = 'Today · Empty'
    manifest.update(edition='9.4', v94={
        'baseEdition':'9.3','release':'9.4','baseInputSha256':INPUT_HASH,
        'v9ReferenceSha256':V9_HASH,'preservedFrames':len(manifest['frames']),
        'restoredTutorComposer':True,'restoredV9Calendar':True,
        'calendarMoneyDates':False,'localDataOnly':True})
    start = html.rfind('<script>') + 8
    end = html.rfind('</script>')
    runtime = html[start:end]
    # Preserve the exact V9 calendar body before attaching the V9.4 controllers.
    runtime = once(runtime, ' if(isCalendar){', " if(isCalendar && typeof applyV94Calendar !== 'function'){")
    runtime = once(runtime, 'const calendarReviewChanges = new Map();',
        "const calendarSharedRecords = new Map();\nlet calendarReviewSequence = 0;\nconst calendarReviewChanges = new Map(['phone','ipad','web'].map(device => [device, {records:calendarSharedRecords}]));")
    runtime = once(runtime, '++saved.count', '++calendarReviewSequence')
    runtime = once(runtime,
        'if (!calendarReviewChanges.has(frame.device)) calendarReviewChanges.set(frame.device, { records: new Map(), count: 0 });',
        'if (!calendarReviewChanges.has(frame.device)) calendarReviewChanges.set(frame.device, { records: calendarSharedRecords });')
    runtime = once(runtime,
        'saved.notification = { message: `Calendar block ${action}`, id, hadPrevious, previous };',
        'saved.notification = { message: `Calendar block ${action}`, id, hadPrevious, previous, after: saved.records.get(id) };')
    # Native Calendar binders are outside start(bundle), while the refinement
    # modules are inside it. Pass the controller explicitly across that scope.
    runtime = once(runtime,
        'function bindCalendarFrame(doc, frame, { openTarget })',
        'function bindCalendarFrame(doc, frame, { openTarget, calendarVisit })')
    runtime = once(runtime,
        'bindCalendarFrame(doc,f,{openTarget})',
        "bindCalendarFrame(doc,f,{openTarget,calendarVisit:typeof v94CalendarEditorVisit==='function'?v94CalendarEditorVisit:null})")
    runtime = once(runtime,
        'const visit = calendarEditorVisits.get(frame.device);',
        "const visit = typeof calendarVisit === 'function' ? calendarVisit(frame, editor, calendarEditorVisits.get(frame.device)) : calendarEditorVisits.get(frame.device);")
    runtime = once(runtime, "  if (frame.id === frameId('day')) {",
        "  if (frame.id === frameId('day') && !calendarVisit) {")
    # 24:00 denotes only the exclusive end of this civil day. The existing
    # positive-duration check still rejects a midnight start or reversed range.
    runtime = once(runtime, '  const toMinutes = calendarMinutes;',
        "  const toMinutes = raw => /^24[:.]?00$/.test(raw.trim()) ? 1440 : calendarMinutes(raw);")
    runtime = once(runtime, '    const minute = value % 1440;',
        "    if (value === 1440) return '24:00';\n    const minute = value % 1440;")
    runtime = once(runtime, '!(minutes(end) > minutes(start))',
        "!((end === '24:00' ? 1440 : minutes(end)) > minutes(start))")
    # Native contenteditable paragraphs have rendered line breaks that
    # textContent omits. Keep the written answer intact when saving a draft.
    runtime = once(runtime,
        'const answer=editor.textContent.trim();\n      if(!answer) return;',
        'const answer=v94TutorText(editor);\n      if(!answer.trim()) return;')
    runtime = once(runtime,
        "if(value.trim()) records.set(savedKey,{id:savedKey,type:'tutor-draft',title:value.trim()});",
        "if(value.trim()) records.set(savedKey,{id:savedKey,type:'tutor-draft',title:family==='tutor-checkpoint'?value.trim():value});")
    runtime = ''.join(line if line.lstrip().startswith(('/*','//','*')) else line.replace('V9.3','V9.4') for line in runtime.splitlines(keepends=True))
    runtime = runtime.replace("deck:'Lemma Design Review v9.3'", "deck:'Lemma Design Review v9.4'")
    runtime = runtime.replace("localStorage.getItem('lemma-design-review-v9.3')", "localStorage.getItem('lemma-design-review-v9.4')||localStorage.getItem('lemma-design-review-v9.3')")
    runtime = runtime.replace("localStorage.setItem('lemma-design-review-v9.3',", "localStorage.setItem('lemma-design-review-v9.4',")
    runtime = runtime.replace('const isChange = f => Boolean(f.v93Refinement);','const isChange = f => Boolean(f.v94Refinement);')
    runtime = runtime.replace('V9.4 consolidates Today and Calendar, redesigns entry flows and private browsing, and develops goal journeys within the shared app shell.', 'V9.4 restores the original Tutor input and V9 Calendar, corrects control sizing, and adds direct scheduling with accessible move and resize alternatives.')
    scripts, styles, hashes, missing = [], {}, {}, []
    for name in MODULES:
        js, css = ROOT/(name+'.js'), ROOT/(name+'.css')
        if not js.exists() or not css.exists():
            if not partial: raise ValueError('Unfinished module '+name)
            missing.append(name); scripts.append('function '+APIS[name]+'(){}'); styles[name] = ''
        else:
            code, sheet = js.read_text(), css.read_text()
            scripts.append(code); styles[name] = sheet
            hashes[js.name] = digest(code.encode()); hashes[css.name] = digest(sheet.encode())
    runtime = once(runtime,' function v9SourceFrame(frame) { return frame; }', '\n'+'\n'.join(scripts)+'\n function v9SourceFrame(frame) { return frame; }')
    anchor = '  applyV93Alignment(doc,frame,v92Options);'
    hook = anchor+'''
  const v94Styles = await Promise.all(['shell','input-restoration','calendar','layout-fixes'].map(name=>packed('v94-'+name+'-css')));
  if(options.signal?.aborted)return null;
  for(const [index,text] of v94Styles.entries()){
   const sheet=doc.createElement('style');sheet.dataset.v94Sheet=String(index);sheet.textContent=text;doc.head.append(sheet);
  }
  applyV94Shell(doc,frame,v92Options);
  applyV94Inputs(doc,frame,v92Options);
  applyV94Calendar(doc,frame,v92Options);
  applyV94Layout(doc,frame,v92Options);'''
    runtime = once(runtime, anchor, hook)
    html = html[:start] + runtime + html[end:]
    shell_css = unpack(*parts['v93-shell-css'])
    shell_css = once(shell_css,
        'html[data-v93] .v93-empty-home svg{inline-size:100px;block-size:90px}',
        'html[data-v93] .v93-empty-home > div > svg{inline-size:100px;block-size:90px}')
    repair_path = ROOT/'inputs-repair-css.py'
    spec = importlib.util.spec_from_file_location('inputs_repair_css',repair_path)
    repair = importlib.util.module_from_spec(spec); spec.loader.exec_module(repair)
    forms_css = repair.repair_forms_css(unpack(*parts['v93-forms-css']))
    hashes[repair_path.name] = digest(repair_path.read_bytes())
    replacements = {'manifest':compact(manifest),'v93-shell-css':shell_css,'v93-forms-css':forms_css}
    html = PAYLOAD.sub(lambda m:packed(m[1],replacements[m[1]]) if m[1] in replacements else m[0],html)
    new_payloads = '\n'.join(packed('v94-'+name+'-css',styles[name]) for name in MODULES)
    pos = html.rfind('<script>'); html = html[:pos]+new_payloads+'\n'+html[pos:]
    html = html.replace('>V9.3<','>V9.4<').replace('>V9.3 review<','>V9.4 review<').replace('version 9.3','version 9.4').replace('v9.3</title>','v9.4</title>').replace('V9.3 design review</title>','V9.4 design review</title>')
    html = html.replace('<div class="review-edition"><span>9.3</span>', '<div class="review-edition"><span>9.4</span>')
    for copy in ['One current V9.3 collection','Review V9.3 refinements','The complete V9.3 design.','Browse the current V9.3 screens','Current V9.3 screens,','All V9.3 screens','Current V9.3 refinements.','One current V9.3 design.','current V9.3 deck.']:
        html = html.replace(copy, copy.replace('V9.3','V9.4'))
    output.parent.mkdir(parents=True, exist_ok=True); output.write_text(html)
    result = {'edition':'9.4','partial':partial,'missingModules':missing,'output':output.name,
        'bytes':output.stat().st_size,'sha256':digest(output.read_bytes()),
        'baseInputSha256':INPUT_HASH,'v9ReferenceSha256':V9_HASH,
        'frames':len(manifest['frames']),
        'families':len({f['section']+'/'+(f.get('row') or f['screen']) for f in manifest['frames']}),
        'moduleHashes':hashes,
        'basePatches':['Preserve V9 calendar DOM before V9.3 replacement', 'Share Calendar mutations and deletion tombstones across device views with unique created IDs', 'Normalize direct Calendar editor routes across original device fixture IDs', 'Delegate Day projection and receipts to the restored Calendar controller', 'Scope empty Today art rule to the illustration', 'Preserve single field border in existing composite controls', 'Accept 24:00 exclusively as a same-day Calendar block end', 'Preserve native contenteditable paragraph boundaries and whitespace in saved Tutor answers', 'V9.4 UI labels and review preference storage', 'Distinct Today empty-state catalogue title']}
    (output.parent/'build-manifest.json').write_text(json.dumps(result, indent=2)+'\n')
    print(json.dumps(result, indent=2))

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output',type=Path,default=ROOT/'release/lemma-design-review-v9.4.html')
    parser.add_argument('--partial',action='store_true')
    args = parser.parse_args(); build(args.output.resolve(), args.partial)
