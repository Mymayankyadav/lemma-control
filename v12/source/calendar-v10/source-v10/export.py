#!/usr/bin/env python3
"""Export portable calendar frame pages, preview thumbnails and editable sources."""
from pathlib import Path
import argparse,html,json,shutil,hashlib
from build import ROOT,OUT,SOURCE

DEVICES={'phone':(390,844),'ipad':(1180,820),'web':(1280,800)}
def write(path,text):
 path.parent.mkdir(parents=True,exist_ok=True);path.write_text(text,encoding='utf-8')
def export(out=OUT,screenshots=None,partial=False):
 out=Path(out).resolve();specs=json.loads((out/'CONCEPTS.json').read_text());manifest=json.loads((out/'build-manifest.json').read_text())
 modules=['foundation','core','planning','connections']
 for module in modules:
  for ext in ['js','css']:
   file=ROOT/(module+'.'+ext)
   if not partial and manifest['modules'][file.name]!=hashlib.sha256(file.read_bytes()).hexdigest():raise ValueError(f'{file.name} changed since build; rebuild before exporting.')
 for filename in ['recommendations.json','atlas.js','atlas.css']:
  if not partial and manifest['modules'].get(filename)!=hashlib.sha256((ROOT/filename).read_bytes()).hexdigest():raise ValueError(f'{filename} changed since build; rebuild before exporting.')
 common_js='\n'.join((ROOT/(module+'.js')).read_text() for module in modules)
 recs=json.loads((ROOT/'recommendations.json').read_text())
 common_js+='\nLemmaCalendar10.recommendations=new Map('+json.dumps([[r['id'],r] for r in recs],ensure_ascii=False,separators=(',',':'))+');'
 for spec in specs:spec['recommendation']=next(r for r in recs if r['id']==spec['id'])
 common_css='\n'.join((ROOT/(module+'.css')).read_text() for module in modules)
 frames=out/'frames';write(frames/'scripts/calendar.js',common_js);write(frames/'styles/calendar.css',common_css);write(frames/'styles/fonts.css',(ROOT/'fonts.css').read_text())
 count=0;missing=[];thumbnail_count=0
 if screenshots:
  from PIL import Image
  screenshots=Path(screenshots)
 for spec in specs:
  for v,variant in enumerate(spec['variants']):
   for device,(width,height) in DEVICES.items():
    frame=f"cal10-{spec['id']:02d}-{spec['slug']}-{'abcde'[v]}-{device}"
    for mode in ['day','night']:
     palette='warm-paper' if mode=='day' else 'warm-graphite'
     title=html.escape(f"Lemma · {spec['title']} / {'ABCDE'[v]} · {variant['name']}")
     page='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><link rel="stylesheet" href="../styles/fonts.css"><link rel="stylesheet" href="../styles/calendar.css"></head><body><script src="../scripts/calendar.js"></script><script>globalThis.calendarPreview=LemmaCalendar10.mount(document,'+str(spec['id'])+','+str(v)+','+json.dumps(device)+',{mode:'+json.dumps(mode)+',palette:'+json.dumps(palette)+',navigate:(id,intent)=>location.assign(id+".html"+(intent?.focus==="search"?"?focus=search":""))});globalThis.calendarReady=true;if(new URLSearchParams(location.search).get("focus")==="search"){const input=document.querySelector("#cx-cal-q");input?.focus();input?.select();}</script></body></html>'
     write(frames/mode/(frame+'.html'),page);count+=1
     thumbnail=f"{spec['id']:02d}-{'abcde'[v]}-{device}-{mode}.webp";target=frames/'thumbnails'/thumbnail
     if screenshots:
      source=screenshots/(thumbnail.removesuffix('.webp')+'.png')
      if source.exists():
       target.parent.mkdir(parents=True,exist_ok=True)
       with Image.open(source) as image:
        image=image.convert('RGB');image.thumbnail((720,900),Image.Resampling.LANCZOS);image.save(target,format='WEBP',quality=89,method=4)
     if target.exists():thumbnail_count+=1
     else:missing.append(thumbnail)
 if missing and not partial:raise ValueError(f'{len(missing)} thumbnails missing. Render all day/night frames and provide --screenshots.')
 data=json.dumps(specs,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
 atlas='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lemma Calendar — 200 alternatives</title><link rel="stylesheet" href="atlas.css"></head><body>
<header class="atlas-header"><div class="atlas-topline"><a class="atlas-brand" href="../lemma-calendar-design-review-v10.html"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M10.2 23.6C14.5 19.1 21.8 10.4 20 6.9c-1.1-2.2-5.2-.8-7.1 2.1-3.4 5.4-4.8 16.2.1 17.7 3.3 1 7.2-2 9.8-5.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.3 19.7c3.7.9 8.5.1 12.1-2.4" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/><circle cx="25.3" cy="10.4" r="1.6" fill="currentColor"/></svg>Lemma / Calendar</a><a class="atlas-back" href="../lemma-calendar-design-review-v10.html">Open interactive deck<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></a></div>
<p class="atlas-kicker">Design exploration · December 2026</p><h1>A considered place<br>for every hour.</h1><p class="atlas-intro">Forty calendar decisions, explored through five distinct implementations. Browse the complete set, compare each idea, and open any screen in the interactive review.</p><div class="atlas-counts"><span><b>40</b> concepts</span><span><b>200</b> alternatives</span><span><b>3</b> device sizes</span><span><b>2</b> appearance modes</span></div></header>
<nav class="atlas-controls" aria-label="Filter calendar alternatives"><label class="atlas-search"><input id="atlas-search" type="search" aria-label="Search concepts and variants" placeholder="Search a concept, feature or interaction…"></label><label><span>Device</span><select id="atlas-device" aria-label="Preview device"><option value="web">Desktop</option><option value="ipad">Tablet</option><option value="phone">Phone</option></select></label><label><span>Appearance</span><select id="atlas-mode" aria-label="Preview appearance"><option value="day">Warm Paper</option><option value="night">Warm Graphite</option></select></label><label><span>Collection</span><select id="atlas-group" aria-label="Concept collection"><option value="all">All concepts</option><option value="core">Calendar essentials</option><option value="planning">Study planning</option><option value="connections">Connections</option></select></label><label><span>Variant</span><select id="atlas-variant" aria-label="Variant letter"><option value="all">All five</option><option value="recommended">Recommended</option><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option><option value="4">E</option></select></label><span class="atlas-status" id="atlas-status" role="status"></span></nav>
<main id="atlas-concepts" class="atlas-main"></main><footer class="atlas-footer"><span>Original Lemma Calendar V10 concepts · Source fixture: 9–15 November 2026, Asia/Kolkata.</span><span><a href="../START-HERE.md">Review guide</a> · <a href="../research/source-paths-and-scope.md">Source paths and scope</a> · <a href="../verification/REVIEW-NOTES.md">Verification notes</a></span></footer>
<script id="atlas-data" type="application/json">'''+data+'''</script><script src="atlas.js"></script></body></html>'''
 write(frames/'index.html',atlas);write(frames/'atlas.css',(ROOT/'atlas.css').read_text());write(frames/'atlas.js',(ROOT/'atlas.js').read_text())
 # Preserve source-level editability and the exact immutable input needed to rebuild.
 source_dir=out/'source-v10';source_dir.mkdir(exist_ok=True)
 for p in ROOT.iterdir():
  if p.is_file() and p.suffix in {'.js','.css','.py','.cjs','.md','.json'}:
   dest=source_dir/p.name
   if p.resolve()!=dest.resolve():shutil.copy2(p,dest)
 input_dir=source_dir/'input';input_dir.mkdir(exist_ok=True)
 if SOURCE.resolve()!=(input_dir/SOURCE.name).resolve():shutil.copy2(SOURCE,input_dir/SOURCE.name)
 report={'framePages':count,'concepts':len(specs),'alternatives':sum(len(s['variants']) for s in specs),'thumbnails':thumbnail_count,'missingThumbnails':missing,'selfContainedMain':'lemma-calendar-design-review-v10.html','atlas':'frames/index.html'}
 write(out/'export-manifest.json',json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items() if k!='missingThumbnails'},indent=2))
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--output-dir',type=Path,default=OUT);p.add_argument('--screenshots',type=Path);p.add_argument('--partial',action='store_true');a=p.parse_args();export(a.output_dir,a.screenshots,a.partial)
