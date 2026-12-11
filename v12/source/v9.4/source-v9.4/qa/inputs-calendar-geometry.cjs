/* Model the actual DOM and cascade for short events, including the primary
   clickable element, separately positioned move handle, and resize strip. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const dom=require('./structural_dom.cjs');
const {releaseAssets,hash}=require('./release_assets.cjs');
const {frameDocument}=require('./inputs-source.cjs');
const {calendarScope}=require('./inputs-calendar-scope.cjs');
const {cascade}=require('./layout_cascade.cjs');
const {lengthResolver}=require('./layout_geometry.cjs');
const [file,snapshots,out,localCalendar]=process.argv.slice(2);
if(!out)throw Error('Usage: node inputs-calendar-geometry.cjs DECK SNAPSHOTS OUTPUT [development-calendar.js]');
const deck=releaseAssets(file),part=deck.part;
assert.equal(JSON.parse(fs.readFileSync(path.join(snapshots,'frame-index.json'))).deckSha256,deck.sha256);
const ids=['phone','ipad','web'].flatMap(d=>['calendar-'+d,'calendar-week-'+d]);
const mounted=execFileSync(process.env.PYTHON||'python',[path.join(__dirname,'layout_collect.py'),snapshots,'--ids',...ids],{encoding:'utf8',maxBuffer:48*1024*1024}).trim().split('\n').map(JSON.parse);
const developmentModule=localCalendar?fs.readFileSync(localCalendar,'utf8'):undefined;
const durations=[1,15,25,30,60];
const clock=n=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':');
const records=durations.map((duration,i)=>({id:'qa-duration-'+duration,title:'Proof '+duration,date:'2026-11-09',kind:'study',start:clock((8+i)*60),end:clock((8+i)*60+duration)}));
const report={deckSha256:deck.sha256,developmentModule:!!localCalendar,rows:[],issues:[]};
const rawNode=node=>[node.localName,Object.fromEntries(node.attributes.map(a=>[a.name,a.value])),node.children.map(rawNode),
  node.childNodes.filter(n=>n.nodeType===3).map(n=>n.textContent).join('')];
const seek=(raw,cls)=>{if((raw[1].class||'').split(/\s+/).includes(cls))return raw;for(const child of raw[2]){const hit=seek(child,cls);if(hit)return hit;}};
const near=(a,b)=>Math.abs(a-b)<.02;
try {
  for(const [frame,appearance,raw] of mounted){
    const f=deck.bundle.frames.find(x=>x.id===frame.id);
    const ctx=vm.createContext({Map,Set,Date,Intl,URL,URLSearchParams,console,setTimeout,clearTimeout,requestAnimationFrame:()=>0});
    const app=calendarScope(deck,ctx,()=>{},developmentModule);
    report.calendarModuleSha256=hash(app.source);
    vm.runInContext('calendarReviewChanges',ctx).set(f.device,{records:new Map(records.map(r=>[r.id,r])),count:0});
    const doc=frameDocument(deck,f,dom);
    app.mount(doc,f);
    const isWeek=f.screen==='calendar-week',cls=isWeek?'v7-wk-plane':'v7-cal-slots';
    const ruler=seek(raw,cls),dynamic=doc.querySelector('.'+cls);
    assert.ok(ruler&&dynamic,cls);
    // Keep the actual exported root, ancestors, stylesheets, palette and
    // surrounding layout. Only replace the ruler's records with the fixture.
    ruler[2]=dynamic.children.map(rawNode);
    const c=cascade(frame,appearance,raw,snapshots),g=lengthResolver(c,frame);
    for(const duration of durations){
      const id='qa-duration-'+duration;
      const box=c.nodes.find(n=>n.a['data-v94-slot']===id);assert.ok(box,id);
      const slot=g.g(box,'height',frame.h), expected=duration*(isWeek ? 0.8 : 1.6);
      const loc={frame:frame.id,appearance,duration,mark:box.a['data-size'],slot:slot};
      const check=(yes,issue)=>{if(!yes)report.issues.push({...loc,issue});};
      check(near(slot,expected),'Exact duration height');
      const primary=box.t==='button'?box:box.c.find(n=>n.t==='button'&&!n.classes.has('v7-cal-move'));
      const move=box.desc().find(n=>n.classes.has('v7-cal-move'));
      const resize=box.desc().find(n=>n.a['data-grid-resize']!==undefined);
      assert.ok(primary);
      const slotEdges=g.emb(box,frame.w),inner=slot-slotEdges.padY-slotEdges.borderY;
      const fieldMin=g.g(primary,'min-height',inner)||0;
      const authored=g.g(primary,'height',primary===box?frame.h:inner);
      const primaryMax=g.g(primary,'max-height',inner);
      const outer=Math.max(fieldMin,Math.min(authored??inner,primaryMax??Infinity));
      const limit=primary===box?slot:inner;
      check(outer<=limit+.02,'Primary button exceeds slot');
      check(c.style(primary)['overflow-y']?.v==='hidden','Primary contents must be clipped');
      let moveHeight=0;
      if(move && !g.hidden(move)){
        const floor=g.g(move,'min-height',inner)||0;
        moveHeight=Math.max(floor,Math.min(g.g(move,'height',inner)||0,g.g(move,'max-height',inner)??Infinity));
        check(moveHeight<=inner+.02,'Centered move button exceeds event');
      }
      if(box.a['data-size']==='mark') {
        check(!move||g.hidden(move),'Short mark exposes move button');
        check(!resize||g.hidden(resize),'Short mark exposes resize strip');
      }
      if(resize && !g.hidden(resize))check((g.g(resize,'height',inner)||0)<=inner+.02,'Resize strip exceeds event');
      loc.primaryOuter=outer;loc.primaryMinimum=fieldMin;loc.moveHeight=moveHeight;loc.resizePresent=!!resize&&!g.hidden(resize);
      loc.minSource=c.style(primary)['min-height']?.s||'auto';loc.clipSource=c.style(primary)['overflow-y']?.s;
      report.rows.push(loc);
    }
  }
  report.method='New 1, 15, 25, 30 and 60 minute study records are mounted by the Calendar runtime. Their actual generated ruler elements replace the corresponding contents of each exported day or week ruler. The declared box model is evaluated on the primary button and separate handles. No native hit testing or browser pixels are included.';
  fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({cases:report.rows.length,issues:report.issues.slice(0,5)}));if(report.issues.length)process.exitCode=1;
}finally{dom.finish();}
