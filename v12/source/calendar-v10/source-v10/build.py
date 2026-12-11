#!/usr/bin/env python3
"""Deterministic extension of the user-supplied V9.3 HTML deck."""
from pathlib import Path
import argparse,base64,csv,gzip,hashlib,json,re,subprocess

ROOT=Path(__file__).resolve().parent
WORK=ROOT.parent.parent
SOURCE=ROOT/'input/lemma-design-review-v9.3.html' if (ROOT/'input/lemma-design-review-v9.3.html').exists() else WORK/'source/Lemma-V9.3/lemma-design-review-v9.3.html'
OUT=ROOT.parent if ROOT.name=='source-v10' else WORK/'output/Lemma-Calendar-V10'
SOURCE_SHA256='fff06e07ad959cefad8089a6c396445edef86dbbc583abb5f54729968610eb1c'
PAYLOAD=re.compile(r'<script id="deck__board__payload__([^\"]+)"([^>]*)>([\s\S]*?)</script>')
def packed(key,text):
 return '<script id="deck__board__payload__'+key+'" type="application/octet-stream" data-encoding="gzip">'+base64.b64encode(gzip.compress(text.encode(),compresslevel=9,mtime=0)).decode()+'</script>'
def once(s,old,new):
 if s.count(old)!=1: raise ValueError(f'Expected one integration point, found {s.count(old)}: {old[:100]}')
 return s.replace(old,new,1)
def atomic(path,text):
 temp=path.with_name(path.name+'.building');temp.write_text(text);temp.replace(path)
def build(partial=False,source=SOURCE,out_dir=OUT):
 global SOURCE,OUT
 SOURCE=Path(source).resolve();OUT=Path(out_dir).resolve()
 if hashlib.sha256(SOURCE.read_bytes()).hexdigest()!=SOURCE_SHA256:raise ValueError('Input deck differs from the verified V9.3 source. Restore the supplied immutable input before rebuilding.')
 OUT.mkdir(parents=True,exist_ok=True)
 specs=json.loads(subprocess.check_output(['node',str(ROOT/'collect.cjs')],text=True))
 if not partial and (len(specs)!=40 or [s['id'] for s in specs]!=list(range(1,41))):raise ValueError('Exactly concepts 01–40 required')
 all_js='\n'.join((ROOT/(x+'.js')).read_text() for x in ['foundation','core','planning','connections'] if (ROOT/(x+'.js')).exists())
 recs=json.loads((ROOT/'recommendations.json').read_text())
 if [r['id'] for r in recs]!=list(range(1,41)):raise ValueError('Forty recommendation entries required')
 for r in recs:
  spec=next(s for s in specs if s['id']==r['id'])
  if spec['variants']['ABCDE'.index(r['variant'])]['name']!=r['name']:raise ValueError(f'Recommendation name mismatch for {r["id"]}')
 all_js+='\nLemmaCalendar10.recommendations=new Map('+json.dumps([[r['id'],r] for r in recs],ensure_ascii=False,separators=(',',':'))+');'
 all_css='\n'.join((ROOT/(x+'.css')).read_text() for x in ['foundation','core','planning','connections'] if (ROOT/(x+'.css')).exists())
 font_css=(ROOT/'fonts.css').read_text()
 html=SOURCE.read_text();match={m[1]:m for m in PAYLOAD.finditer(html)};m=match['manifest'];manifest=json.loads(gzip.decompress(base64.b64decode(m[3])))
 original_frames=len(manifest['frames']);new_frames=[];template=next(f for f in manifest['frames'] if f['id']=='calendar-web')
 for s in specs:
  for v,variant in enumerate(s['variants']):
   screen=f"cal10-{s['id']:02d}-{s['slug']}-{'abcde'[v]}"
   family={}
   for device,(width,height) in {'phone':(390,844),'ipad':(1180,820),'web':(1280,800)}.items():
    f={**template,'id':screen+'-'+device,'screen':screen,'row':screen,'section':'Calendar concepts','rowTitle':f"{s['id']:02d} · {s['title']} / {'ABCDE'[v]} · {variant['name']}",'title':f"{s['title']} · {'ABCDE'[v]} — {variant['name']}",'device':device,'width':width,'height':height,'route':s.get('route','/calendar'),'canonicalRoute':s.get('route','/calendar'),'fixture':s.get('route','/calendar')+('&' if '?' in s.get('route','') else '?')+f"concept={s['id']}&variant={'abcde'[v]}",'state':variant['name'],'variant':'abcde'[v],'status':'CONCEPT','kind':'concept','base':'calendar10','origin':'calendar10','isNew':True,'edition':'10','evidenceLabel':'Calendar V10 concept','description':variant['idea'],'calendar10':{'concept':s['id'],'variant':v},'cssSources':[],'htmlAttrs':{'lang':'en'},'bodyAttrs':{},'aliases':[],'verificationStatus':'BROWSER_QA_REPORTED_SEPARATELY','provenance':{'body':'Original concept implementation','method':'Authored responsive DOM and original SVG artwork','sourceDeck':'lemma-design-review-v9.3.html','verification':'verification/REVIEW-NOTES.md'},'restorationDecision':'New calendar concept; the 943 supplied frames remain available.'}
    f['finalRoute']=f['fixture'];family[device]=f['id'];new_frames.append(f)
   manifest['familyDestinations'][screen]=family
 manifest['frames']=new_frames+manifest['frames'];manifest['sections']=['Calendar concepts']+[s for s in manifest['sections'] if s!='Calendar concepts']
 manifest['calendar10']={'concepts':len(specs),'variants':len(specs)*5,'deviceFrames':len(new_frames),'sourceFramesPreserved':original_frames,'sourceSha256':hashlib.sha256(SOURCE.read_bytes()).hexdigest(),'fixtureDate':'2026-11-09','defaultTimeZone':'Asia/Kolkata'}
 html=PAYLOAD.sub(lambda x:packed('manifest',json.dumps(manifest,ensure_ascii=False,separators=(',',':'))) if x[1]=='manifest' else x[0],html)
 start=html.rfind('<script>')+8;end=html.rfind('</script>');runtime=html[start:end]
 runtime=once(runtime,' async function install(frame, host, options={}) {',(ROOT/'integration.js').read_text()+'\n async function install(frame, host, options={}) {\n  if(frame.calendar10)return installCalendar10(frame,host,options);')
 runtime=once(runtime,' function writeV9Notes(frame) {',' function writeV9Notes(frame) {\n  if(frame.calendar10){calendar10Notes(frame);return;}')
 runtime=once(runtime,' function updateReview(f) {',' function updateReview(f) {\n  calendar10Controls(f);')
 runtime=once(runtime,"function evidenceLabel(f) { return 'V9.3 design'; }","function evidenceLabel(f) { return f.calendar10?'Calendar V10 concept':'V9.3 source'; }")
 runtime=once(runtime,"function statusText(f) { return 'V9.3'; }","function statusText(f) { return f.calendar10?'Calendar V10 · '+ 'ABCDE'[f.calendar10.variant]:'V9.3 source'; }")
 runtime=once(runtime,"$('review-status').textContent = 'V9.3';","$('review-status').textContent = f.calendar10 ? 'Calendar V10' : 'V9.3 source';")
 runtime=once(runtime,"function sequenceFor(f) { return groups.map(g => preferred(g, f.device)).filter(Boolean); }","function sequenceFor(f) { const L=globalThis.LemmaCalendar10; if(f.calendar10 && L.recommendedRoute)return [...L.recommendations.values()].map(r=>frames.get(L.frameId(r.id,'ABCDE'.indexOf(r.variant),f.device))); return groups.map(g => preferred(g, f.device)).filter(x=>x && (!f.calendar10 || x.calendar10)); }")
 runtime=once(runtime,"$('review-position').textContent = `${position + 1} of ${sequence.length} screens`;","$('review-position').textContent = f.calendar10 ? `Concept ${String(f.calendar10.concept).padStart(2,'0')} / 40 · Variant ${'ABCDE'[f.calendar10.variant]} · ${position + 1} of ${sequence.length}${globalThis.LemmaCalendar10.recommendedRoute?' recommended':''}` : `${position + 1} of ${sequence.length} screens`;")
 runtime=once(runtime,"const sourceFrame=v9SourceFrame(p.frame,p.original);theme(p.iframe.contentDocument,sourceFrame);","if(p.frame.calendar10){globalThis.LemmaCalendar10.theme(p.iframe.contentDocument,{mode:state.mode,palette:state.palette});continue;}const sourceFrame=v9SourceFrame(p.frame,p.original);theme(p.iframe.contentDocument,sourceFrame);")
 if specs:
  first=new_frames[2]['id'];runtime=runtime.replace("if (!id) { open('today-after-phone',",f"if (!id) {{ open('{first}',")
 runtime=once(runtime,' } else routeLocation();',' } else {setAppearance({palette:palettes.has(query.get("palette"))?query.get("palette"):undefined,mode:["day","night"].includes(query.get("mode"))?query.get("mode"):undefined});routeLocation();}')
 runtime=runtime.replace("deck:'Lemma Design Review v9.3'","deck:'Lemma Calendar V10 · 40 concepts / 200 variants'")
 runtime=runtime.replace("localStorage.getItem('lemma-design-review-v9.3')||localStorage.getItem('lemma-design-review-v9.2')","localStorage.getItem('lemma-calendar-review-v10')")
 runtime=runtime.replace("localStorage.setItem('lemma-design-review-v9.3',","localStorage.setItem('lemma-calendar-review-v10',")
 html=html[:start]+runtime+html[end:]
 pos=html.rfind('<script>');html=html[:pos]+packed('lc10-fonts-css',font_css)+'\n'+packed('lc10-css',all_css)+'\n<script>'+all_js.replace('</script','<\\/script')+'</script>\n'+html[pos:]
 html=html.replace('</head>','<style id="calendar10-viewer">'+(ROOT/'viewer.css').read_text()+'</style>\n</head>',1)
 html=html.replace('<title>Lemma Design Review v9.3</title>','<title>Lemma Calendar V10 — 40 concepts × 5 alternatives</title>')
 html=html.replace('<title>Lemma · Design review · v9.3</title>','<title>Lemma Calendar V10 — 40 concepts × 5 alternatives</title>')
 html=html.replace('<span class="current-edition" aria-label="Current design version 9.3">V9.3</span>','<span class="current-edition" aria-label="Calendar design edition 10">V10</span>')
 out=OUT/'lemma-calendar-design-review-v10.html';atomic(out,html)
 # Fast development preview uses the exact same modules and no parent viewer.
 preview='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lemma Calendar — screen preview</title><style>'''+font_css+'\n'+all_css+'</style></head><body><script>'+all_js.replace('</script','<\\/script')+'''\nconst p=new URLSearchParams(location.search);const id=Number(p.get('id')||1),v=Number(p.get('v')||0),device=p.get('device')||'web';globalThis.calendarPreview=LemmaCalendar10.mount(document,id,v,device,{mode:p.get('mode')||'day',palette:p.get('palette')||undefined});globalThis.calendarReady=true;</script></body></html>'''
 atomic(OUT/'screen-preview.html',preview)
 (OUT/'RECOMMENDED-ROUTE.json').write_text(json.dumps(recs,indent=2,ensure_ascii=False)+'\n')
 (OUT/'CONCEPTS.json').write_text(json.dumps(specs,indent=2,ensure_ascii=False)+'\n')
 with (OUT/'SCREEN-COVERAGE.csv').open('w',newline='') as handle:
  fields=['concept','title','variant','variantName','layout','frame','device','width','height','route'];writer=csv.DictWriter(handle,fieldnames=fields);writer.writeheader()
  for f in new_frames:
   spec=next(s for s in specs if s['id']==f['calendar10']['concept']);variant=spec['variants'][f['calendar10']['variant']]
   writer.writerow(dict(concept=spec['id'],title=spec['title'],variant=f['variant'].upper(),variantName=variant['name'],layout=variant.get('layout',''),frame=f['id'],device=f['device'],width=f['width'],height=f['height'],route=f['fixture']))
 report={**manifest['calendar10'],'totalDeviceFrames':len(manifest['frames']),'mainHtmlBytes':out.stat().st_size,'mainHtmlSha256':hashlib.sha256(out.read_bytes()).hexdigest(),'partial':partial,'modules':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(ROOT.glob('*'),key=lambda p:p.name) if p.suffix in ['.js','.css','.py','.cjs','.json']}}
 (OUT/'build-manifest.json').write_text(json.dumps(report,indent=2)+'\n')
 print(json.dumps(report,indent=2))
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--partial',action='store_true');parser.add_argument('--source',type=Path,default=SOURCE);parser.add_argument('--output-dir',type=Path,default=OUT);args=parser.parse_args();build(args.partial,args.source,args.output_dir)
