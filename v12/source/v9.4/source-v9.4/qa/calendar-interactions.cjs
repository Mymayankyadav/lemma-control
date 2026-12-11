/* Real Calendar module, original native editor and V93 shared-record handlers.
   The structural DOM dispatches events. Only the synthetic grid rectangles
   below model a viewport; no browser rasterization or pointer hardware is used. */
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { Document, Element, StructuralEvent, finish } = require('./structural_dom.cjs');
const { releaseAssets, hash } = require('./release_assets.cjs');
const { routeResolver } = require('./release_checks.cjs');
const root=path.resolve(__dirname,'..');
const development=process.argv.includes('--development');
const file=process.argv.slice(2).find(arg=>!arg.startsWith('--'))||path.join(root,'release/lemma-design-review-v9.4.html');
const deck=releaseAssets(file);
const handoff=[];
const ctx=vm.createContext({Date,Intl,URLSearchParams,setTimeout,clearTimeout,Map,Set,console,bundle:deck.bundle});
const localModule=fs.readFileSync(path.join(root,'calendar.js'),'utf8');
const localCss=fs.readFileSync(path.join(root,'calendar.css'),'utf8');
const startAt=deck.runtime.indexOf(localModule);
if(!development){
  assert(startAt>=0,'The requested release does not contain the exact Calendar JavaScript source');
  assert.equal(deck.text('v94-calendar-css'),localCss,'Packaged Calendar stylesheet differs from the source');
  assert(deck.runtime.includes('after: saved.records.get(id)') && deck.runtime.includes('const calendarSharedRecords = new Map();') && deck.runtime.includes('calendarVisit(frame, editor, calendarEditorVisits.get(frame.device))'),
    'Missing native editor receipt/shared-record integration');
}
const moduleSource=development?localModule:deck.runtime.slice(startAt,startAt+localModule.length);
const extract=(a,b)=>deck.part(a,b);
const resolver=routeResolver(deck);
ctx.resolveTarget=(el,f)=>{const id=resolver.source(el,f);return id && deck.bundle.frames.find(x=>x.id===id);};
ctx.open=async id=>{handoff.push(id);};
ctx.showError=e=>{throw e;};ctx.setAppearance=()=>{};
ctx.document=new Document();ctx.state={view:'review',notes:false,focus:false};ctx.navigate=id=>handoff.push('viewer:'+id);
const originalFrame=deck.runtime.slice(deck.runtime.indexOf('function bindOriginalFrame('));
vm.runInContext(originalFrame.slice(0,originalFrame.indexOf('\n}')+2),ctx);
vm.runInContext(extract('function bindV4(doc,', '\nconst $=id=>'),ctx);
vm.runInContext(extract('const calendarEditorVisits = new Map();','// Only shared navigation'),ctx);
// Preserve the real native binder's outer scope. No Calendar refinement is
// exposed as a global, so undeclared access to start(bundle)'s locals fails.
const app=vm.runInContext([
  '(function start(bundle){',
  extract(' function bindFrame(doc,f,',' const navSources ='),
  extract(' function shortcut(e)', ' function stepReviewZoom('),
  extract('function v92BrandMarkup()', 'function applyV92Integration('),
  extract('/* V9.3 owns one Today composition','/* Lemma V9.3 forms.'),
  extract('/* Lemma V9.3 forms.','function applyV93Forms(')+extract('function applyV93Forms(', '\n}').concat('\n}'),
  moduleSource,
  'return {bindFrame,applyV93Shell,applyV93Forms,applyV93Alignment,applyV94Calendar,readState:code=>eval(code)};',
  '})(bundle)'
].join('\n'),ctx);
assert.equal(vm.runInContext('typeof v94CalendarEditorVisit',ctx),'undefined');
assert.equal(vm.runInContext('typeof applyV94Calendar',ctx),'undefined');
Element.prototype.scrollIntoView ||= function(){};
Element.prototype.select ||= function(){};
const evaluate=code=>app.readState(code);
const setRecord=r=>{ctx.inRecord=r;evaluate("if(!calendarReviewChanges.has('phone'))calendarReviewChanges.set('phone',{records:new Map(),count:0});calendarReviewChanges.get('phone').records.set(inRecord.id,inRecord)");};
const record=(id,dev='phone')=>{ctx.lookupId=id;ctx.lookupDevice=dev;return evaluate('v93CalendarRecords(lookupDevice).find(r=>r.id===lookupId)');};
const reset=()=>evaluate("V93_CALENDAR.date='2026-11-09';V93_CALENDAR.editing=null;for(const local of calendarReviewChanges.values()){local.records.clear();delete local.notification;for(const captured of V93Forms.captured('block'))local.records.set(captured.id,null);}calendarEditorVisits.clear();");
const p='3355b0a9-8f05-4f91-8256-7360c577584d', other='00000000-0000-4000-8000-00000000b001';
const frameBody=f=>{
  const [key,template,ids]=deck.bundle.sources[f.id];
  const shards=new Map(ids.map(i=>[i,JSON.parse(deck.text('inline-styles-'+i))]));
  return deck.text(key).replaceAll('\x03',f.id).replace(/\x01(\d+)\x02/g,(_,v)=>' style="'+shards.get(Math.floor(v/128))[v%128]+'"');
};
const opts=interactive=>({interactive,navigate:id=>handoff.push(id)});
function mount(screen='calendar',device='phone',interactive=true) {
  const f=deck.bundle.frames.find(f=>f.id===screen+'-'+device);assert(f);
  const d=new Document();d.body.innerHTML=frameBody(f);
  for(const [k,v] of Object.entries(f.htmlAttrs))d.documentElement.setAttribute(k,v);
  const options=opts(interactive);
  if(interactive && f.route==='/calendar')app.bindFrame(d,f);
  app.applyV93Shell(d,f,options);app.applyV93Forms(d,f,options);app.applyV93Alignment(d,f,options);
  app.applyV94Calendar(d,f,options);
  return d;
}
const q=(d,s)=>{const elem=d.querySelector(s);assert(elem,s);return elem;};
const fire=(el,type,props={})=>el.dispatchEvent(new StructuralEvent(type,{bubbles:true,cancelable:true,...props}));
const byId=(d,id)=>q(d,'[data-v94-slot="'+id+'"]');
const openBtn=(d,id)=>q(d,'[data-v94-open="'+id+'"]');
function geometry(d) {
  const scroll=q(d,'.v7-wk-scroll,.v7-cal-scroll'), cols=[...d.querySelectorAll('[data-v94-drop]')];
  const height=cols.length>1?1152:2304, hour=height/24;
  let known=12*hour, captured=null;
  Object.defineProperty(scroll,'scrollTop',{get:()=>known,set:v=>{known=Math.max(0,Math.min(height-400,v));},configurable:true});
  Object.defineProperty(scroll,'clientHeight',{get:()=>400,configurable:true});
  const rect=(l,t,w,h)=>({x:l,y:t,left:l,top:t,width:w,height:h,right:l+w,bottom:t+h});
  scroll.getBoundingClientRect=()=>rect(10,50,30+100*cols.length,400);
  cols.forEach((c,i)=>{c.getBoundingClientRect=()=>rect(40+i*100,50-known,100,height);});
  for(const target of [scroll,...d.querySelectorAll('[data-v94-slot],[data-v94-slot] button')]){
    target.setPointerCapture=n=>{captured=n;};target.hasPointerCapture=n=>captured===n;target.releasePointerCapture=()=>{captured=null;};
  }
  return {scroll,cols,xy:(col,min)=>({clientX:85+100*col,clientY:50-known+min*hour/60}),captured:()=>captured};
}
const pointer=(el,type,xy,extra={})=>fire(el,type,{pointerId:7,button:0,isPrimary:true,pointerType:'mouse',...xy,...extra});
const results=[];
async function test(name,fn){reset();handoff.length=0;await fn();results.push(name);}
(async()=>{
 try{
 await test('24 native route mounts, clean markers, compact week and complete nonmoney views',()=>{
  for(const device of ['phone','ipad','web'])for(const name of ['calendar','calendar-week','calendar-month','calendar-agenda','calendar-planner','calendar-block-new','calendar-block-detail','calendar-block-delete']){
   const d=mount(name,device,false);assert(q(d,'main[data-v94-calendar]'));assert(!d.querySelector('[data-v93-calendar-body],section[aria-label="Money calendar"]'));
   if(name==='calendar')assert.equal(d.querySelectorAll('.v7-cal-gutter time').length,24);
   if(name==='calendar-week')assert.equal(d.querySelectorAll('.v7-wk-col').length,device==='phone'?3:7);
   if(name==='calendar-month'){assert.equal(d.querySelectorAll('[data-month-day]').length,42);assert.equal(d.querySelectorAll('[data-month-day] > .v7-mo-flag').length,6);assert.equal(d.querySelectorAll('.v7-mo-flag').length,6);assert(q(d,'.v7-mo-legend').textContent.includes('Logged study'));}
   if(name==='calendar-agenda'){assert(q(d,'.v7-overlap-marker'));assert(q(d,'.v7-ag').textContent.includes('Proof techniques'));}
   if(name.includes('block-'))assert(q(d,'[aria-label="Calendar block title"]'));
  }
 });
 await test('All restored device fixtures retain original block identities by title, kind and times, suggestion titles/times, subject marks and academic due captions',()=>{
  for(const device of ['phone','ipad','web'])for(const name of ['calendar','calendar-week','calendar-month','calendar-agenda','calendar-block-new','calendar-block-detail','calendar-block-delete','calendar-planner']){
    const f=deck.bundle.frames.find(f=>f.id===name+'-'+device),base=new Document();base.body.innerHTML=frameBody(f);
    const mounted=mount(name,device,false);
    const label=e=>(e.getAttribute('aria-label')||e.title||e.textContent).trim();
    // The archived capture regenerated fixture UUIDs for some device and sheet
    // variants. Compare the actual record's title, kind, start and end.
    function semanticRecords(doc){
      return [...doc.querySelectorAll('main [data-calendar-block],main [data-logged-entry]')].map(e=>{
        const text=label(e),kind=e.closest('[data-kind]')?.dataset.kind;
        return [text.split(',')[0],kind,(text.match(/\d{2}:\d{2}–\d{2}:\d{2}/)||[])[0]].join(' | ');
      }).sort();
    }
    assert.deepEqual(semanticRecords(mounted),semanticRecords(base),f.id+' timed records');
    const sourceOffers=base.querySelectorAll('main [data-kind="suggested"]'),newOffers=mounted.querySelectorAll('main [data-kind="suggested"]');
    assert.equal(newOffers.length,sourceOffers.length,f.id+' suggestions');
    for(const el of sourceOffers){
      const range=(el.title+' '+label(el)).match(/(\d{2}:\d{2})[–-](\d{2}:\d{2})/);assert(range);
      const title=label(el).replace(/^(Add suggested block |Suggested block: )/,'').split(',')[0];
      assert(newOffers.some(e=>{const b=e.matches('button')?e:e.querySelector('button');return b && label(b).includes(title)&&label(b).includes(range[0]);}),f.id+' '+title+' '+range[0]);
    }
    for(const selector of ['.v7-cal-strip .v7-subject-mark','.v7-cal-strip [data-due]','.v7-ag-row .v7-subject-mark','.v7-ag-row[data-kind="due"] svg','.v7-mo-grid .v7-mo-flag']){
      assert.equal(mounted.querySelectorAll(selector).length,base.querySelectorAll(selector).length,f.id+' '+selector);
    }
    const sourceDues=[...base.querySelectorAll('.v7-ag-row[data-kind="due"]')].map(e=>e.textContent.trim());
    assert.deepEqual([...mounted.querySelectorAll('.v7-ag-row[data-kind="due"]')].map(e=>e.textContent.trim()),sourceDues);
    if(name==='calendar-week'){
      const add=q(mounted,'.v7-cal-add-suggestions');assert(add.textContent.includes(sourceOffers.length+' good times'));
    }
  }
  evaluate("V93_CALENDAR.date='2026-11-12'");const thu=mount();
  assert.equal(thu.querySelectorAll('[data-kind="suggested"]').length,2);q(thu,'.v7-cal-add-suggestions').click();
  assert(openBtn(thu,'v94-suggestion-study-18'));assert(openBtn(thu,'v94-suggestion-study-19'));assert(!record('v94-suggestion-proof'));
 });
 await test('Week move across a civil date, duration and metadata preserved, one shared update and Undo',()=>{
  const original={...record(p),note:'Practice',url:'https://example.test/note',location:'Desk',checkpoint:'CP4',status:'Planned'};setRecord(original);
  const d=mount('calendar-week'),g=geometry(d),b=byId(d,p);
  pointer(b,'pointerdown',g.xy(1,15*60+10));
  pointer(d,'pointermove',g.xy(2,16*60+10));assert.equal(g.captured(),7);
  assert(q(d,'.v94-cal-ghost').style.top==='768px');
  assert.equal(record(p).date,'2026-11-09');
  pointer(d,'pointerup',g.xy(2,16*60+10));
  assert.deepEqual({...record(p)},{...original,start:'16:00',end:'16:50',date:'2026-11-10'});
  assert.equal(record(other).start,'15:00');assert(!d.querySelector('.v94-cal-ghost'));assert.equal(g.captured(),null);
  fire(byId(d,p),'click',{detail:1});assert.deepEqual(handoff,[]);
  q(d,'.v94-cal-receipt button').click();assert.deepEqual({...record(p)},original);
 });
 await test('Drop outside, wrong pointer, Escape and pointer cancellation never commit',()=>{
  const d=mount('calendar-week'),g=geometry(d),before={...record(p)};
  for(const reason of ['pointercancel','escape','outside','lostpointercapture']){
   const b=byId(d,p);pointer(b,'pointerdown',g.xy(1,910));pointer(d,'pointermove',g.xy(2,955),{pointerId:8});assert(!d.querySelector('.v94-cal-ghost'));
   pointer(d,'pointermove',g.xy(2,955));
   if(reason==='escape')fire(d,'keydown',{key:'Escape'});
   else if(reason==='outside')pointer(d,'pointerup',{clientX:0,clientY:200});
   else pointer(reason==='lostpointercapture'?b:d,reason,g.xy(2,955));
   assert.deepEqual({...record(p)},before);assert(!d.querySelector('.v94-cal-ghost'));
  }
 });
 await test('Resize, boundary clamps, adjacent blocks and overlap lane placement',()=>{
  const d=mount(),g=geometry(d),b=byId(d,p),handle=q(b,'[data-grid-resize]');
  g.scroll.scrollTop=14*96;
  pointer(handle,'pointerdown',g.xy(0,949));fire(handle,'lostpointercapture',{pointerId:7});
  pointer(d,'pointermove',g.xy(0,909));assert(q(d,'.v94-cal-ghost'));
  pointer(d,'pointercancel',g.xy(0,909));
  pointer(handle,'pointerdown',g.xy(0,949));pointer(d,'pointermove',g.xy(0,909));pointer(d,'pointerup',g.xy(0,909));
  assert.equal(record(p).end,'15:15');
  q(d,'.v94-cal-receipt button').click();
  const a={id:'a',title:'Earlier',date:'2026-11-09',kind:'study',start:'09:00',end:'09:05'},bb={...a,id:'b',start:'09:05',end:'09:20'};
  setRecord(a);setRecord(bb);setRecord({...a,id:'c',start:'09:10',end:'10:15'});
  d.__v93RedrawCalendar();
  assert.equal(byId(d,'a').style.width,'calc(100% - 2px)');
  assert.equal(byId(d,'b').style.width,'calc(50% - 2px)');assert.equal(byId(d,'c').style.width,'calc(50% - 2px)');
  assert.equal(byId(d,'a').dataset.size,'mark');assert(q(d,'.v91-data-list-items').textContent.includes('09:00–09:05'));
 });
 await test('Real native editor opens one route, uses selected record, and carries save/delete/Undo across views',()=>{
  const d=mount();openBtn(d,p).click();
  assert.deepEqual(handoff,['calendar-block-detail-phone']);
  const ed=mount('calendar-block-detail'),form=q(ed,'form.v7-bs');
  const title=q(form,'[aria-label="Calendar block title"]');title.value='Revise continuity';
  fire(form,'submit');assert.equal(record(p).title,'Revise continuity');assert.equal(record(p).path,'Real Analysis');
  const after=mount();q(after,'.v7-app-toast-action').click();assert.equal(record(p).title,'Solve analysis problems');
  openBtn(after,p).click();const ed2=mount('calendar-block-detail');
  q(ed2,'[data-calendar-editor-action="delete"]').click();
  const del=mount('calendar-block-delete');q(del,'[data-calendar-editor-action="confirm-delete"]').click();
  assert(!record(p));const none=mount();assert(!none.querySelector('[data-v94-open="'+p+'"]'));
  q(none,'.v7-app-toast-action').click();assert(record(p));
 });
 await test('Direct screen-index record editors use the canonical record despite per-capture fixture UUIDs',()=>{
  for(const [device,mirror] of [['phone','ipad'],['ipad','web'],['web','phone']]){
   reset();
   const editor=mount('calendar-block-detail',device),form=q(editor,'form.v7-bs');
   q(form,'[aria-label="Calendar block title"]').value='Direct sheet revision';fire(form,'submit');
   assert.equal(record(p,mirror).title,'Direct sheet revision');assert.equal(evaluate("v93CalendarRecords('web').filter(r=>r.kind==='study').length"),1);
   const again=mount('calendar-block-detail',mirror);assert.equal(q(again,'[aria-label="Calendar block title"]').value,'Direct sheet revision');
   const create=mount('calendar-block-new',mirror);assert.equal(q(create,'[aria-label="Calendar block title"]').value,'');
   const del=mount('calendar-block-delete',mirror);q(del,'[data-calendar-editor-action="confirm-delete"]').click();assert(!record(p,device));
   const missing=mount('calendar-block-detail',device);assert(q(missing,'[data-v94-missing-record]'));fire(q(missing,'form.v7-bs'),'submit');assert(!record(p,device));
   q(mount('calendar',mirror),'.v94-cal-receipt button').click();assert.equal(record(p,device).title,'Direct sheet revision');
  }
 });
 await test('Native Civil Calendar day selection, weekday paging, original study legend and overlap choices',()=>{
  const month=mount('calendar-month');
  q(month,'[data-month-day="2026-11-10"]').click();assert(q(month,'.v7-mo-day').textContent.includes('Proof techniques'));
  assert(q(month,'.v7-mo-day').textContent.includes('Other commitment'));
  q(month,'.v94-cal-conflict-actions button').click();assert(q(month,'.v7-overlap-marker').textContent.includes('Both blocks kept'));
  q(month,'[data-v94-day]').click();assert.equal(handoff.at(-1),'calendar-phone');const day=mount();
  assert.equal(q(day,'.v7-cal-slots').dataset.v94Drop,'2026-11-10');assert.equal(day.querySelectorAll('.v7-cal-block[data-kind="busy"]').length,2);
  fire(q(month,'[data-month-day="2026-11-30"]'),'keydown',{key:'ArrowRight'});assert.equal(evaluate('V93_CALENDAR.date'),'2026-12-01');
  const week=mount('calendar-week');q(week,'button[aria-label="Next day"]').click();assert.equal(evaluate('V93_CALENDAR.date'),'2026-12-02');
 });
 await test('Long-press touch moves, ordinary touch scrolls, and a tap opens editable date/time controls',async()=>{
  const d=mount('calendar-week'),g=geometry(d);const touch={pointerType:'touch'};
  pointer(byId(d,p),'pointerdown',g.xy(1,910),touch);pointer(d,'pointermove',g.xy(1,850),touch);pointer(d,'pointerup',g.xy(1,850),touch);
  assert.equal(record(p).start,'15:00');assert(!d.querySelector('.v94-cal-ghost'));
  g.scroll.scrollTop=12*48;
  pointer(byId(d,p),'pointerdown',g.xy(1,910),touch);await new Promise(r=>setTimeout(r,355));
  pointer(d,'pointermove',g.xy(2,955),touch);pointer(d,'pointerup',g.xy(2,955),touch);
  assert.equal(record(p).start,'15:45');assert.equal(record(p).date,'2026-11-10');
  q(d,'.v94-cal-receipt button').click();
  fire(openBtn(d,p),'click',{detail:0});assert.equal(handoff.at(-1),'calendar-block-detail-phone');
 });
 await test('Edge autoscroll recalculates the drop minute and stops scrolling on release or exit',()=>{
  const day=mount(),g=geometry(day),frames=new Map();let seq=0;
  day.defaultView.requestAnimationFrame=cb=>{frames.set(++seq,cb);return seq;};
  day.defaultView.cancelAnimationFrame=id=>frames.delete(id);
  const tick=()=>{const entry=frames.entries().next().value;if(!entry)return;const [id,cb]=entry;frames.delete(id);cb();};
  const b=openBtn(day,p);const grab=g.xy(0,910),edge={clientX:85,clientY:447};
  pointer(b,'pointerdown',grab);pointer(day,'pointermove',edge);const startScroll=g.scroll.scrollTop;
  const oldLabel=q(day,'.v94-cal-float').textContent;
  for(let i=0;i<8;i++)tick();
  assert(g.scroll.scrollTop>startScroll);const current=q(day,'.v94-cal-float').textContent;assert.notEqual(current,oldLabel);
  pointer(day,'pointerup',edge);assert.equal(frames.size,0);assert(current.includes(record(p).start+'–'+record(p).end));
  assert.equal((Number(record(p).end.slice(0,2))*60+Number(record(p).end.slice(3)))-(Number(record(p).start.slice(0,2))*60+Number(record(p).start.slice(3))),50);
  q(day,'.v94-cal-receipt button').click();g.scroll.scrollTop=12*96;
  pointer(openBtn(day,p),'pointerdown',grab);pointer(day,'pointermove',{clientX:3,clientY:447});
  const before=g.scroll.scrollTop;for(let i=0;i<4;i++)tick();assert.equal(g.scroll.scrollTop,before);
  pointer(day,'pointerup',{clientX:3,clientY:447});assert.equal(record(p).start,'15:00');
 });
 await test('Quarter-hour keyboard move and resize across midnight limits; native form persists exactly 24:00',()=>{
  const late={id:'late',date:'2026-11-09',title:'Archive notes',start:'23:30',end:'23:55',kind:'study',note:'Preserved original note'};
  setRecord(late);let d=mount();fire(openBtn(d,'late'),'keydown',{key:'ArrowDown',altKey:true});
  assert.equal(record('late').start,'23:35');assert.equal(record('late').end,'24:00');
  openBtn(d,'late').click();
  const editor=mount('calendar-block-detail'),form=q(editor,'form.v7-bs'),end=q(form,'[data-calendar-editor-time="end"]');
  assert.equal(end.value,'24:00');fire(end,'input');fire(end,'blur');
  q(form,'[aria-label="Calendar block title"]').value='Midnight reading';fire(form,'submit');
  assert.equal(record('late').title,'Midnight reading');assert.equal(record('late').end,'24:00');assert.equal(record('late').note,late.note);
  d=mount();q(d,'.v7-app-toast-action').click();assert.equal(record('late').title,late.title);
  for(let i=0;i<3;i++)fire(openBtn(d,'late'),'keydown',{key:'ArrowUp',altKey:true,shiftKey:true});
  assert.equal(record('late').end,'23:50');assert.equal(record('late').start,'23:35');
  const early={...late,id:'early',start:'00:05',end:'00:30'};setRecord(early);d.__v93RedrawCalendar();
  fire(openBtn(d,'early'),'keydown',{key:'ArrowUp',altKey:true});assert.equal(record('early').start,'00:00');assert.equal(record('early').end,'00:25');
 });
 await test('Pointer edges support midnight and out-of-viewport scroll; time-grid/date picker opens a valid late draft',()=>{
  let d=mount(),g=geometry(d);g.scroll.scrollTop=2304-400;
  const col=g.cols[0];fire(col,'click',{...g.xy(0,1438),detail:1});
  assert.equal(handoff.at(-1),'calendar-block-new-phone');
  let editor=mount('calendar-block-new'),f=q(editor,'form.v7-bs');assert.equal(q(f,'[data-calendar-editor-time="start"]').value,'23:45');
  assert.equal(q(f,'[data-calendar-editor-time="end"]').value,'24:00');q(f,'[aria-label="Calendar block title"]').value='Last review';
  fire(f,'submit');const late=evaluate("v93CalendarRecords('phone').find(r=>r.title==='Last review')");assert.equal(late.end,'24:00');
  d=mount();const opener=q(d,'.v7-cal-date-picker');opener.click();let dialog=q(d,'.v94-cal-date-dialog');
  assert.equal(opener.getAttribute('aria-expanded'),'true');assert.equal(opener.getAttribute('aria-controls'),dialog.id);
  fire(q(dialog,'input'),'keydown',{key:'Escape'});assert(!handoff.includes('viewer:catalog'));assert.equal(opener.getAttribute('aria-expanded'),'false');assert.equal(opener.getAttribute('aria-controls'),null);assert.equal(d.activeElement,opener);
  opener.click();dialog=q(d,'.v94-cal-date-dialog');q(dialog,'input').value='2028-02-29';
  fire(q(dialog,'form'),'submit');assert.equal(evaluate('V93_CALENDAR.date'),'2028-02-29');assert.equal(opener.getAttribute('aria-expanded'),'false');assert.equal(d.activeElement,opener);assert.equal(q(d,'.v7-cal-slots').dataset.v94Drop,'2028-02-29');
 });
 await test('Out-of-month pointer selection retains focus on the requested date in Month and the desktop mini-month',()=>{
  for(const [device,sel,attr] of [['phone','[data-month-day="2026-10-26"]','data-month-day'],['web','[data-v94-mini-date="2026-10-26"]','data-v94-mini-date']]){
    reset();const d=mount('calendar-month',device);q(d,sel).click();
    assert.equal(evaluate('V93_CALENDAR.date'),'2026-10-26');assert.equal(d.activeElement.getAttribute(attr),'2026-10-26');
    assert.equal(d.activeElement.getAttribute('aria-pressed'),'true');
    for(const flag of d.querySelectorAll('.v7-mo-flag'))assert(['2026-11-10','2026-11-12','2026-11-15','2026-11-19','2026-11-23','2026-11-28'].includes(flag.parentElement.dataset.monthDay));
  }
 });
 await test('Original native actions, accessible view menu paging, reviewed suggestions and tombstones',()=>{
  const d=mount(), planner=q(d,'.v7-cal-add-suggestions');planner.click();assert.equal(d.querySelectorAll('.v7-cal-block[data-kind="study"]').length,4);
  q(d,'.v94-cal-receipt button').click();assert.equal(d.querySelectorAll('.v7-cal-block[data-kind="suggested"]').length,3);
  q(d,'[data-v94-suggest]').click();const first=evaluate("v93CalendarRecords('phone').find(r=>r.id.includes('suggestion'))");assert(first);
  ctx.first=first;evaluate("calendarReviewChanges.get('phone').records.set(first.id,null)");d.__v93RedrawCalendar();
  assert(!d.querySelector('[data-v94-suggest="'+first.id+'"]'));assert(!d.querySelector('[data-v94-open="'+first.id+'"]'));
  q(d,'.v7-cal-viewmenu-button').click();q(d,'[data-v94-menu="Next week"]').click();assert(!d.querySelector('.v7-cal-viewmenu-list'));
  assert.equal(evaluate('V93_CALENDAR.date'),'2026-11-16');
  q(d,'.v7-cal-viewmenu-button').click();q(d,'[role="menuitemradio"]:contains("Week")').click();assert.equal(handoff.at(-1),'calendar-week-phone');
 });
 await test('Today, Capture, Calendar and original Planner consume the same record changes on all three devices',()=>{
  const input=(el,selector,value,type='input')=>{const n=q(el,selector);n.value=value;fire(n,type);};
  for(const device of ['phone','ipad','web']){
   evaluate("V93_CALENDAR.date='2026-11-09'");const capture=mount('capture-block',device),form=q(capture,'[data-v93-form="capture-block"]');
   const title='Calendar cross-check · '+device;
   input(form,'.v7-capture-field',title);input(form,'[name=date]','2026-11-09','change');input(form,'[name=time]','13:53','change');input(form,'[name=estimate]','15','change');
   q(form,'[data-v93-form-action=save-capture]').click();
   const now=mount('today-after',device);assert.equal(q(now,'.v93-next h2').textContent,title);
   const recordId=evaluate("V93Forms.captured('block')").find(r=>r.title===title).id;
   const day=mount('calendar',device);assert(openBtn(day,recordId));fire(openBtn(day,recordId),'keydown',{key:'ArrowRight',altKey:true});
   let newDay=mount('today-after',device);assert.equal(q(newDay,'.v93-next h2').textContent,'Solve analysis problems');
   q(day,'.v94-cal-receipt button').click();newDay=mount('today-after',device);assert.equal(q(newDay,'.v93-next h2').textContent,title);
   openBtn(day,recordId).click();
   let editor=mount('calendar-block-detail',device);q(editor,'[data-calendar-editor-action="delete"]').click();
   editor=mount('calendar-block-delete',device);q(editor,'[data-calendar-editor-action="confirm-delete"]').click();
   assert(!record(recordId,device));assert(!mount('calendar-week',device).querySelector('[data-v94-open="'+recordId+'"]'));
   const plan=mount('calendar-planner',device);q(plan,'[data-v93-form-action=save-planned-blocks]').click();
   const planned=evaluate("V93Forms.captured('block')").filter(r=>r.id.startsWith('v93-planned-'));
   assert(planned.length>=1);const after=mount('calendar',device);
   for(const r of planned)if(r.date==='2026-11-09')assert(openBtn(after,r.id));
   const originalCount=planned.length;q(after,'[data-v93-form-action=undo-save]').click();
   const remaining=evaluate("V93Forms.captured('block')").filter(r=>r.id.startsWith('v93-planned-'));
   assert(remaining.length<originalCount);
   for(const peer of ['phone','ipad','web']){assert(!record(recordId,peer));assert(!mount('calendar-agenda',peer).querySelector('[data-v94-open="'+recordId+'"]'));}
  }
 });
 await test('Shared mutation ledger, independent device Undo receipts and protection against stale undo',()=>{
  function setNew(device,title,start,end){
    const ed=mount('calendar-block-new',device),form=q(ed,'form.v7-bs');
    q(form,'[aria-label="Calendar block title"]').value=title;
    q(form,'[data-calendar-editor-time="start"]').value=start;q(form,'[data-calendar-editor-time="end"]').value=end;
    fire(form,'submit');const id=evaluate("calendarReviewChanges.get('"+device+"').notification.id");
    return {id,day:mount('calendar',device)};
  }
  const a=setNew('phone','Shared phone rehearsal','13:44','14:15');
  assert.equal(q(mount('today-after','ipad'),'.v93-next h2').textContent,'Shared phone rehearsal');
  assert(!mount('calendar-week','web').querySelector('.v94-cal-receipt'));
  const b=setNew('ipad','Tablet review','16:00','16:25');assert.notEqual(a.id,b.id);
  assert(record(a.id,'web'));assert(record(b.id,'phone'));
  // The phone can remount on a different Calendar view, undo its own create,
  // and leave the independent iPad create intact.
  q(mount('calendar-agenda','phone'),'.v94-cal-receipt button').click();
  assert(!record(a.id,'ipad'));assert(record(b.id,'web'));
  for(const peer of ['ipad','web'])assert.equal(q(mount('today-after',peer),'.v93-next h2').textContent,'Solve analysis problems');
  const phone=mount('calendar','phone');fire(openBtn(phone,p),'keydown',{key:'ArrowDown',altKey:true});
  assert.equal(record(p,'web').start,'15:15');
  const stale=q(phone,'.v94-cal-receipt button');
  const tablet=mount('calendar','ipad');fire(openBtn(tablet,p),'keydown',{key:'ArrowDown',altKey:true});
  stale.click();assert.equal(record(p,'phone').start,'15:30');assert.equal(record(p,'ipad').start,'15:30');
  q(mount('calendar-week','ipad'),'.v94-cal-receipt button').click();assert.equal(record(p,'web').start,'15:15');
 });
 const report={mode:development?'development':'release',calendarModuleSha256:hash(moduleSource),calendarCssSha256:hash(deck.text('v94-calendar-css')),deckSha256:deck.sha256,shippedModuleMatches:deck.runtime.includes(moduleSource),
  method:'Isolated native outer and start(bundle) closure scopes, actual explicit Calendar callback bridge, original route bodies, bindFrame, route resolver, viewer key handler, native bindCalendarFrame/bindCalendarEditor plus V93Shell, V93Forms and V94Calendar. Structural events and declared synthetic rectangles; no pixel or hardware verification.',checks:results};
 fs.writeFileSync(path.join(__dirname,'calendar-interactions.json'),JSON.stringify(report,null,2)+'\n');console.log(report);
 }finally{finish();}
})().catch(e=>{console.error(e.stack);process.exitCode=1;});
