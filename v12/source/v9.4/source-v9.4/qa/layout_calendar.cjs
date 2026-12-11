/** Cross-check exact week/day ruler coordinates and alternative entries from
 * the release's exported HTML. No scheduler source or fixture API is reused. */
const fs=require('node:fs'),readline=require('node:readline');
const {cascade}=require('./layout_cascade.cjs'),{lengthResolver}=require('./layout_geometry.cjs');
const [dir,out]=process.argv.slice(2),rows=[];
const rnd=x=>Number.isFinite(x)?Math.round(x*100)/100:null;
const text=n=>[n.text,...n.c.map(text)].join(' ').replace(/\s+/g,' ').trim();
function check(f,mode,raw){
 if(!f.family.startsWith('calendar'))return;
 const c=cascade(f,mode,raw,dir),g=lengthResolver(c,f);c.resolveContainers(g);
 const p=c.nodes.find(n=>n.t==='main'&&'data-v94-calendar'in n.a);if(!p)return;
 const view=p.a['data-v94-calendar'],perHour=view==='week'?48:96;
 const desc=p.desc(),slots=desc.filter(n=>'data-v94-slot'in n.a),columns=desc.filter(n=>n.classes.has('v7-wk-col')&&n.a['data-day']);
 const ruler=desc.find(n=>n.classes.has(view==='week'?'v7-wk-scroll':'v7-cal-scroll'));
 const plane=desc.find(n=>n.classes.has(view==='week'?'v7-wk-plane':'v7-cal-plane'));
 const alt=desc.find(n=>n.t==='details'&&n.c.some(x=>x.t==='summary'&&text(x)==='Time blocks as a list'));
 const altButtons=alt?alt.desc().filter(n=>n.t==='button'):[];
 const sectionDates=columns.map(n=>n.a['data-day']);
 const getMinutes=x=>{const [h,m]=x.split(':').map(Number);return 60*h+m;};
 const errors=[],records=[];
 if(view==='week'&&columns.length!==(f.device==='phone'?3:7))errors.push('unexpected week columns');
 for(const n of slots){
   const id=n.a['data-v94-slot'];
   const primary=n.t==='button'?n:n.desc().find(q=>q.t==='button'&&(q.a['data-v94-suggest']===id||q.a['data-v94-open']===id));
   const accessible=primary?.a['aria-label']||n.a['aria-label']||'';
   const match=accessible.match(/(\d{2}:\d{2})\s*[–-]\s*(\d{2}:\d{2})/);
   const cp=g.capacity(n),top=g.g(n,'top'),height=g.g(n,'height'),left=g.g(n,'left',cp.cap);
   const altItem=altButtons.find(q=>q.a['data-v94-suggest']===id||q.a['data-v94-open']===id);
   const line=altItem?text(altItem):'';
   const actualTitle=n.desc().find(q=>q.classes.has('v7-wk-title')||q.t==='strong');
   const visibleTitle=actualTitle&&!g.hidden(actualTitle)?text(actualTitle):null;
   const slotTitle=visibleTitle||(primary?.a.title||'').split(' · ')[0];
   const lb=match?getMinutes(match[1]):null,ub=match?getMinutes(match[2]):null;
   const record={id,kind:n.a['data-kind'],size:n.a['data-size'],start:match?.[1]||null,end:match?.[2]||null,
    sourceTop:rnd(top),expectedTop:rnd(lb===null?null:lb*perHour/60),sourceH:rnd(height),expectedH:rnd(ub===null?null:(ub-lb)*perHour/60),
    w:rnd(cp.outer),parentW:rnd(cp.cap),x:rnd(left),ownerExact:cp.exact,visibleTitle,slotTitle,fullAction:accessible,alternative:line,alternativeIsButton:!!altItem};
   if(lb===null||!Number.isFinite(top)||!Number.isFinite(height)||Math.abs(top-record.expectedTop)>.02||Math.abs(height-record.expectedH)>.02)errors.push(id+' ruler location/duration');
   if(!altItem||!match||!line.includes(match[1]+'–'+match[2]))errors.push(id+' alternative time span');
   if(slotTitle&&!line.includes(slotTitle))errors.push(id+' alternative title');
   if(left!==null&&cp.outer+left>cp.cap+.1)errors.push(id+' lane overrun');
   if(n.a['data-size']==='mark'&&visibleTitle)errors.push(id+' short mark has title fragment');
   records.push(record);
 }
 const weekLine=columns[0]?g.capacity(columns[0]):null, sc=ruler?g.capacity(ruler):null;
 const header=p.desc().find(n=>n.classes.has('v7-hub-row'));
 const summary=alt?.c.find(n=>n.t==='summary');
 rows.push({id:f.id,mode,device:f.device,view,columns:sectionDates,dayLaneWidth:rnd(weekLine?.inner),rulerW:rnd(sc?.inner),rulerMaxH:ruler?rnd(g.g(ruler,'max-height')):null,
  planeH:plane?rnd(g.g(plane,'height')):null,headerRowH:header?rnd(g.g(header,'height')):null,headerWrap:header?g.v(header,'flex-wrap'):null,
  timeScalePxPerHour:ruler?perHour:null,summary:summary?text(summary):null,summaryIsFirst:!!summary&&alt.c[0]===summary,alternateCount:altButtons.length,records,errors});
}
(async()=>{for await(const line of readline.createInterface({input:process.stdin,crlfDelay:Infinity})){
 if(!line)continue;const [f,m,r]=JSON.parse(line);check(f,m,r);
}
fs.writeFileSync(out,JSON.stringify(rows,null,1)+'\n');
console.log(JSON.stringify({rows:rows.length,slotInstances:rows.reduce((a,x)=>a+x.records.length,0),errors:rows.flatMap(x=>x.errors).length}));
})().catch(e=>{console.error(e);process.exitCode=1;});
