/* Calendar uses the original V9 shells and the shared Today/Calendar review store. */
const V94Calendar = (() => {
  const today = '2026-11-09';
  const historyMinutes = {'2026-11-04':30, '2026-11-06':40, '2026-11-08':25};
  const due = {
    '2026-11-10':['Proof techniques','Practice due'],
    '2026-11-12':['Topology concepts','Practice due'],
    '2026-11-15':['Submit topology assignment','Deadline · Topology · about 1 h of work'],
    '2026-11-19':['Proof checkpoint target','Checkpoint due · Real Analysis'],
    '2026-11-23':['Due item',''], '2026-11-28':['Due item','']
  };
  const suggestions = [
    {id:'v94-suggestion-continuity', title:'Prove continuity', start:'13:45', end:'14:10'},
    {id:'v94-suggestion-topology', title:'Read topology notes', start:'14:20', end:'14:45'},
    {id:'v94-suggestion-proof', title:'Sketch a proof', start:'16:00', end:'16:25'},
    {id:'v94-suggestion-study-18', title:'Study time', date:'2026-11-12', start:'18:00', end:'19:00'},
    {id:'v94-suggestion-study-19', title:'Study time', date:'2026-11-12', start:'19:00', end:'20:00'}
  ].map(r => ({date:today,...r,kind:'suggested'}));
  const decisions = new Map();
  const undoByDevice = new Map();
  // Device views share the same schedule. A later mutation of the same
  // record supersedes any earlier reversible change still displayed elsewhere.
  function remember(device,ticket) {
    const affected=new Set(ticket.records.map(r=>r.id));
    for(const [owner,old] of undoByDevice){
      if(old.records.some(r=>affected.has(r.id)))undoByDevice.delete(owner);
    }
    undoByDevice.set(device,ticket);
  }
  const civil = s => new Date(s + 'T12:00:00Z');
  const iso = d => d.toISOString().slice(0,10);
  const plus = (s,n) => { const d=civil(s); d.setUTCDate(d.getUTCDate()+n); return iso(d); };
  const monday = s => plus(s,-((civil(s).getUTCDay()+6)%7));
  const monthStart = s => s.slice(0,7)+'-01';
  function shiftMonth(s,n) {
    const d=civil(monthStart(s)); d.setUTCMonth(d.getUTCMonth()+n);
    const last=new Date(d); last.setUTCMonth(last.getUTCMonth()+1,0);
    d.setUTCDate(Math.min(civil(s).getUTCDate(),last.getUTCDate())); return iso(d);
  }
  const label = (s,opts={weekday:'short',day:'numeric',month:'short'}) =>
    new Intl.DateTimeFormat('en-GB',{...opts,timeZone:'UTC'}).format(civil(s));
  const longDay = s => label(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const time = s => { const [h,m]=s.split(':').map(Number); return h*60+m; };
  const clock = n => [Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':');
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
  const snap = n => Math.round(n/15)*15;
  const status = r => v93BlockStatus(r);
  const typeName = r => r.kind==='logged'?'Logged study':r.kind==='suggested'?'Suggested study':r.kind==='busy'?'Busy':'Planned study';
  const desc = r => [r.title,r.start+'–'+r.end,typeName(r),r.path,r.status].filter(Boolean).join(', ');
  const dateValid = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !Number.isNaN(+civil(s)) && iso(civil(s))===s;
  function layout(items) {
    const result=[], activeEnds=[];
    let cluster=[], columns=0, end=-1;
    function finish() {
      for (const item of cluster) result.push({...item,columns});
      cluster=[]; activeEnds.length=0; columns=0;
    }
    const sorted=[...items].sort((a,b)=>time(a.start)-time(b.start) || time(b.end)-time(a.end) || a.id.localeCompare(b.id));
    for (const record of sorted) {
      const from=time(record.start),to=time(record.end);
      if (!(from>=0 && from<to && to<=1440)) continue;
      if(from>=end) {finish();end=to;}
      let lane=activeEnds.findIndex(t=>t<=from);
      if(lane<0)lane=activeEnds.length;
      activeEnds[lane]=to; columns=Math.max(columns,lane+1); end=Math.max(end,to);
      cluster.push({record,lane});
    }
    finish(); return result;
  }

  function apply(doc, frame, options={}) {
    const main=doc.querySelector('main.v7-cal[data-calendar-view]');
    if(!main || !/^calendar(?:-|$)/.test(frame.screen) || main.hasAttribute('data-v94-calendar')) return;
    const view=main.dataset.calendarView, interactive=options.interactive!==false;
    main.dataset.v94Calendar=view;
    const get=s=>main.querySelector(s), all=s=>[...main.querySelectorAll(s)];
    const node=(tag,cls,text)=>{const e=doc.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
    const btn=(cls,text)=>{const b=node('button',cls,text);b.type='button';return b;};
    const go=family=>options.navigate?.(family+'-'+frame.device);
    const dayStart=interactive && dateValid(V93_CALENDAR.date)?V93_CALENDAR.date:today;
    let date=dayStart;
    const sheet=get('dialog[data-calendar-editor],dialog[open][data-frozen-dialog]');
    const activeShelf=get('.v7-cal-grid-actions');
    const nowN=13*60+43;
    const slots=get('.v7-cal-slots'), week=get('.v7-wk'), month=get('.v7-mo'), agenda=get('.v7-ag');
    const columns=all('.v7-wk-col');
    const plane=get('.v7-cal-plane,.v7-wk-plane');
    const scroller=get('.v7-cal-scroll,.v7-wk-scroll');
    const stepHeight=view==='week'?48:96;
    let keyMinute=date===today?12*60+45:9*60;
    let initialScroll=true, freshRecords=[], feedback=null, gesture=null, suppressClickUntil=0;
    const selectDate = s => {
      if(!dateValid(s))return;
      date=s; if(interactive) V93_CALENDAR.date=s;
    };
    if(interactive)V93_CALENDAR.view=view;
    // The independent Money workspace and the global Money destination stay in the shell.
    all('section[aria-label="Money calendar"],[data-money-date],[data-calendar-money-date],[data-kind="money"]').forEach(n=>n.remove());
    const originalHeader=get(':scope > header .v7-hub-row');
    if(originalHeader && !originalHeader.querySelector('.v92-brand,.v7-hub-mark,[data-v92-brand]')) {
      const brand=node('span','v92-brand v94-cal-brand');brand.setAttribute('aria-hidden','true');
      brand.innerHTML=v92BrandMarkup();originalHeader.prepend(brand);
    }
    const focusRecord = id => all('[data-v94-open]').find(b=>b.dataset.v94Open===id)?.focus({preventScroll:true});
    const live=node('div','v7-sr-only');live.setAttribute('role','status'); live.setAttribute('aria-live','polite');
    main.append(live);
    const say = text => {live.textContent=text;};
    const read = () => v93CalendarRecords(frame.device);
    const record = id => freshRecords.find(r=>r.id===id);
    const store = () => {
      if(!calendarReviewChanges.has(frame.device))calendarReviewChanges.set(frame.device,{records:calendarSharedRecords});
      return calendarReviewChanges.get(frame.device);
    };
    const pendingSuggestions = () => {
      const changes=typeof calendarReviewChanges==='undefined'?null:calendarReviewChanges.get(frame.device)?.records;
      return suggestions.filter(s=>!changes?.has(s.id) && !freshRecords.some(r=>r.id===s.id ||
        (r.date===s.date && r.start===s.start && (r.title===s.title || s.title==='Study time'&&r.title==='Study block'))));
    };
    const firstWeekDay=()=>columns.length===3?plus(date,-1):monday(date);
    const shownSuggestions=()=>{
      const first=week?firstWeekDay():date,last=week?plus(first,columns.length-1):date;
      return pendingSuggestions().filter(s=>s.date>=first && s.date<=last);
    };
    const dayRecords = s => freshRecords.filter(r=>r.date===s);
    const slotRecords = s => [...dayRecords(s),...pendingSuggestions().filter(r=>r.date===s)];
    const logged = s => historyMinutes[s] || 0;
    const originalTop = scroller ? Number(scroller.dataset.frozenScrollTop || 0) : 0;
    const navigateDay = s => {selectDate(s);if(view==='day')render(true);else go('calendar');};
    const openRecord = r => {
      if(!r)return;
      if(r.kind==='logged'){go('time-log');return;}
      selectDate(r.date); V93_CALENDAR.editing=r;
      calendarEditorVisits.set(frame.device,{record:r}); go('calendar-block-detail');
    };
    const addBlock = (s,minute=9*60) => {
      selectDate(s); V93_CALENDAR.editing=null;
      calendarEditorVisits.set(frame.device,{initialTime:clock(clamp(minute,0,1438))});
      go('calendar-block-new');
    };
    function receipt(message, undo, ticket=null) {
      feedback?.remove();
      for(const host of doc.querySelectorAll('.v7-toast-host')){
        if(host.textContent.trim().startsWith('Calendar block'))host.remove();
      }
      for(const host of main.querySelectorAll('.v93-form-receipt'))host.remove();
      const box=node('div','v94-cal-receipt'),copy=node('span','',message);
      copy.setAttribute('role','status');box.append(copy);
      if(undo) {
        const reverse=btn(ticket?.native?'v7-app-toast-action':'','Undo');
        reverse.addEventListener('click',()=>{
          const current=!ticket || (undoByDevice.get(frame.device)===ticket && ticketValid(ticket));
          if(current)undo();
          if(ticket && undoByDevice.get(frame.device)===ticket)undoByDevice.delete(frame.device);
          feedback=null;box.remove();render();
          if(current && ticket?.focusId)focusRecord(ticket.focusId);
          say(current?'Change undone.':'A newer change is already on the calendar.');
        });
        box.append(reverse);
      }
      const close=btn('v94-cal-dismiss','×');close.setAttribute('aria-label','Dismiss');
      close.addEventListener('click',()=>{
        if(ticket && undoByDevice.get(frame.device)===ticket)undoByDevice.delete(frame.device);
        box.remove();feedback=null;
      });box.append(close);
      (activeShelf || get('.v7-cal-content-slot') || main).before(box); feedback=box;
    }
    function ticketValid(ticket){
      const changes=store().records;
      return ticket.records.every(r=>changes.has(r.id) && changes.get(r.id)===r.after);
    }
    function showTicket() {
      const ticket=undoByDevice.get(frame.device);
      if(!ticket)return;
      if(!ticketValid(ticket)){undoByDevice.delete(frame.device);return;}
      receipt(ticket.message,()=>{
        const changes=store().records;
        for(const r of ticket.records){
          if(r.had)changes.set(r.id,r.before);else changes.delete(r.id);
        }
        if(view==='day' && ticket.originDate && date===ticket.destinationDate)selectDate(ticket.originDate);
      },ticket);
    }
    function acceptNativeReceipt(){
      const saved=store(),note=saved.notification;
      if(note){
        saved.notification=undefined;
        const latest=saved.records.get(note.id);
        if(saved.records.has(note.id) && (!Object.hasOwn(note,'after') || note.after===latest)){
          const entry={id:note.id,had:note.hadPrevious,before:note.previous,after:latest};
          remember(frame.device,{message:note.message,records:[entry],focusId:note.id,native:true});
        }
      }else if(doc.querySelector('.v93-form-receipt')){
        // A newly captured/planned block already has its own native receipt.
        undoByDevice.delete(frame.device);
      }
      showTicket();
    }
    function saveRecord(r,message) {
      const changes=store().records,origin=record(r.id);
      const entry={id:r.id,before:changes.get(r.id),had:changes.has(r.id),after:r};
      changes.set(r.id,r);
      remember(frame.device,{message,records:[entry],focusId:r.id,originDate:origin?.date,destinationDate:r.date});
      render();focusRecord(r.id);showTicket();
    }
    function addSuggestion(id) {
      const r=pendingSuggestions().find(item=>item.id===id);
      if(r)saveRecord({...r,kind:'study'},r.title+' added · '+r.start+'–'+r.end);
    }
    function addAllSuggestions() {
      const pending=shownSuggestions();if(!pending.length)return;
      const changes=store().records;
      const entries=pending.map(r=>({id:r.id,before:changes.get(r.id),had:changes.has(r.id),after:{...r,kind:'study'}}));
      for(const r of entries)changes.set(r.id,r.after);
      remember(frame.device,{message:pending.length===1?'Study block added.':pending.length+' study blocks added.',records:entries});
      render();showTicket();
    }
    if(sheet && frame.screen.startsWith('calendar-block-')) {
      const form=sheet.querySelector('form');
      if(sheet.hasAttribute('data-v94-missing-record')){
        const note=node('p','v7-meta','This block was deleted in this review.');note.tabIndex=-1;
        form?.before(note);
        if(form){form.hidden=true;form.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();},true);}
        for(const b of sheet.querySelectorAll('button')){
          if(b.dataset.calendarEditorAction!=='close' && b.getAttribute('aria-label')!=='Close'){b.disabled=true;b.hidden=true;}
        }
        note.focus({preventScroll:true});
      }
      if(interactive) form?.addEventListener('submit',()=>{
        const recent=store().notification;
        const edited=recent && store().records.get(recent.id);
        if(edited?.date)selectDate(edited.date);
      });
      // A late empty slot must produce a valid same-day draft in the native editor.
      if(interactive && sheet.dataset.calendarEditor==='new') {
        const start=form?.querySelector('[data-calendar-editor-time="start"]');
        const end=form?.querySelector('[data-calendar-editor-time="end"]');
        if(start?.value && end?.value && time(end.value)<=time(start.value)){
          end.value='24:00';end.dispatchEvent(new doc.defaultView.Event('input',{bubbles:true}));
          const draft=get('.v7-cal-block[data-kind="draft"]');
          if(draft)draft.style.height=(1440-time(start.value))*stepHeight/60+'px';
        }
      }
    }
    const dayTemplate=slots?.querySelector('.v7-cal-block [data-calendar-block]')?.parentElement.cloneNode(true);
    const weekTemplate=week?.querySelector('[data-calendar-block]')?.cloneNode(true);
    const suggestionTemplates=new Map();
    for(const entry of all('[data-kind="suggested"]')){
      const text=(entry.getAttribute('aria-label')||entry.textContent)+' '+(entry.getAttribute('title')||'');
      const r=suggestions.find(s=>text.includes(s.title) && text.includes(s.start));
      if(r)suggestionTemplates.set(r.id,entry.cloneNode(true));
    }
    const glyph=month?.querySelector('.v7-subject-mark')?.cloneNode(true);
    const stripGlyph=get('.v7-cal-strip .v7-subject-mark')?.cloneNode(true);
    const stripHasDue=Boolean(get('.v7-cal-strip [data-due="true"]'));
    const agendaGlyph=agenda?.querySelector('.v7-ag-row .v7-subject-mark')?.cloneNode(true);
    const nativeDues=new Map();
    for(const row of all('.v7-ag-row[data-kind="due"]')){
      const match=Object.keys(due).find(s=>row.querySelector('strong')?.textContent.trim()===due[s][0]);
      if(match)nativeDues.set(match,row.cloneNode(true));
    }
    const flag=month?.querySelector('.v7-mo-flag')?.cloneNode(true);
    const dayIcon=n=>{if(!n)return null;const c=n.cloneNode(true);stripIds(c);return c;};
    function stripIds(root) {
      for(const n of [root,...root.querySelectorAll('[id],[data-name]')]){n.removeAttribute('id');n.removeAttribute('data-name');}
    }
    function renderStrip() {
      const first=monday(date);
      all('.v7-cal-strip [data-strip-day]').forEach((b,i)=>{
        const s=plus(first,i); const records=dayRecords(s),selected=s===date;
        b.dataset.stripDay=s;b.dataset.today=String(s===today);b.setAttribute('aria-pressed',String(selected));
        b.querySelector('small').textContent=label(s,{weekday:'narrow'});b.querySelector(':scope > span').textContent=String(civil(s).getUTCDate());
        const marks=b.querySelector('i');
        if(marks){marks.replaceChildren();
          if(records.some(r=>r.kind==='study'))marks.append(dayIcon(stripGlyph)||node('span','v7-cal-day-dot v7-subject-1'));
          if(stripHasDue && due[s]){const f=node('span','v7-cal-day-dot');f.dataset.due='true';marks.append(f);}
        }
        b.setAttribute('aria-label',longDay(s)+(s===today?', today':'')+(due[s]?', due items':'')+(records.length?', '+records.length+' blocks':''));
      });
    }
    function datesGrid(buttons) {
      const first=monday(monthStart(date));
      buttons.forEach((b,i)=>{
        const d=plus(first,i),n=civil(d).getUTCDate(),sel=d===date,loggedMinutes=logged(d);
        const planned=dayRecords(d).filter(r=>r.kind!=='logged'), outside=d.slice(0,7)!==date.slice(0,7);
        const monthCell=b.hasAttribute('data-month-day');
        if(monthCell)b.dataset.monthDay=d; else b.dataset.v94MiniDate=d;
        b.dataset.selected=String(sel);b.dataset.today=String(d===today);
        b.toggleAttribute('data-outside',outside);if(outside)b.dataset.outside='true';
        if(d===today)b.setAttribute('aria-current','date');else b.removeAttribute('aria-current');
        b.setAttribute('aria-pressed',String(sel));
        b.setAttribute('aria-label',longDay(d)+(d===today?', today':'')+(planned.length?', '+planned.length+(planned.length===1?' block':' blocks'):'')+(loggedMinutes?', '+loggedMinutes+' min logged':'')+(due[d]?', 1 due':''));
        if(!monthCell){b.textContent=String(n);return;}
        b.dataset.tint=String(loggedMinutes>60?4:loggedMinutes>30?3:loggedMinutes>15?2:loggedMinutes>0?1:0);
        b.querySelector(':scope > span').textContent=String(n);
        const marks=b.querySelector('i');marks.replaceChildren();
        b.querySelector(':scope > .v7-mo-flag')?.remove();
        if(planned.some(r=>r.kind==='study')&&glyph)marks.append(dayIcon(glyph));
        if(due[d]&&flag)b.append(dayIcon(flag));
      });
    }
    function desktopPanel(){
      const panel=get('.v7-cal-desktop-panel');if(!panel)return;
      panel.querySelector('h2').textContent=label(date,{month:'long',year:'numeric'});
      datesGrid([...panel.querySelectorAll('.v7-mini-month button')]);
      panel.querySelector('h3').textContent=label(date);
      const meta=panel.querySelector('.v7-meta');
      if(meta)meta.textContent=due[date]?due[date].join(' · ').replace(/ · $/,''):'Nothing due on this day.';
    }
    function dayLine(r) {
      const li=node('li','v7-ag-row'+(r.kind==='study'?' v7-subject-1':''));li.dataset.kind=r.kind;
      const b=btn('');b.dataset.v94Open=r.id;b.setAttribute('aria-label',desc(r));
      const t=node('span','v7-ag-time',r.start+'–'+r.end), body=node('span','v7-ag-body');
      const title=node('strong','',r.title);
      if(agendaGlyph && r.kind==='study' && r.path==='Real Analysis')title.prepend(dayIcon(agendaGlyph));
      body.append(title,node('small','',[typeName(r),r.path,r.status].filter(Boolean).join(' · ')));
      b.append(t,body);li.append(b);return li;
    }
    function dueRow(s) {
      if(nativeDues.has(s))return dayIcon(nativeDues.get(s));
      const li=node('li','v7-ag-row');li.dataset.kind='due';const meta=node('span','v7-ag-body');
      meta.append(node('strong','',due[s][0]),node('small','',due[s][1]));li.append(node('span','v7-ag-time','Due '+label(s,{day:'numeric',month:'short'})),meta);return li;
    }
    function emptyLine(s) {
      const p=node('p','v7-ag-empty','Nothing planned · ');const add=btn('','Add');add.dataset.v94Add=s;
      add.setAttribute('aria-label','Add a block on '+longDay(s));p.append(add);return p;
    }
    function conflictPanel(items,s) {
      const region=node('section','v94-cal-conflicts');region.setAttribute('aria-label','Calendar overlap conflicts');
      const planned=items.filter(r=>r.kind!=='logged'&&status(r)==='planned');
      for(let i=0;i<planned.length;i++)for(let j=i+1;j<planned.length;j++){
        const a=planned[i],b=planned[j],start=a.start>b.start?a.start:b.start,end=a.end<b.end?a.end:b.end;
        if(start>=end)continue;
        const key=[frame.device,s,[a.id,b.id].sort().join('|'),start,end].join('/');
        const article=node('article','v7-overlap-marker');article.dataset.overlap=key;
        article.append(node('p','font-semibold','Overlap conflict · '+start+'–'+end),node('p','break-words',a.title+' and '+b.title));
        const choice=decisions.get(key);
        if(choice)article.append(node('p','v7-meta',choice));
        article.append(node('p','v7-meta','Count overlapping time toward'));
        const actions=node('div','v94-cal-conflict-actions');
        for(const [name,answer] of [['Keep both','Both blocks kept'],[a.title,'Counted toward '+a.title],[b.title,'Counted toward '+b.title]]){
          const button=btn('v7-button v7-secondary',name);button.setAttribute('aria-label',name==='Keep both'?'Keep both blocks':'Count this time toward '+name);
          button.setAttribute('aria-pressed',String(choice===answer));
          if(interactive)button.addEventListener('click',()=>{decisions.set(key,answer);render();receipt(answer,()=>{if(choice)decisions.set(key,choice);else decisions.delete(key);});});
          actions.append(button);
        }
        article.append(actions);region.append(article);
      }
      return region.children.length?region:null;
    }
    function historyLink(s) {
      const log=btn('v7-button v7-ghost',logged(s)+' min logged · View log');log.dataset.v94Log='';
      return log;
    }
    function renderAgenda() {
      if(!agenda)return;
      agenda.replaceChildren();
      for(let i=0;i<14;){
        const s=plus(date,i),items=dayRecords(s);
        const section=node('section','v7-ag-day'), heading=node('h2','v7-ag-heading');
        heading.id=frame.id+'-agenda-'+s;section.setAttribute('aria-labelledby',heading.id);
        let stop=i;
        if(!items.length&&!due[s]&&!logged(s)){
          while(stop+1<14 && !dayRecords(plus(date,stop+1)).length&&!due[plus(date,stop+1)]&&!logged(plus(date,stop+1)))stop++;
        }
        heading.textContent=(s===today?'Today · ':'')+label(s)+(stop>i?' – '+label(plus(date,stop)):'');
        section.append(heading);
        const conflict=conflictPanel(items,s);if(conflict)section.append(conflict);
        if(items.length||due[s]){const list=node('ul');items.forEach(r=>list.append(dayLine(r)));if(due[s])list.append(dueRow(s));section.append(list);}
        else if(!logged(s))section.append(emptyLine(s));
        if(logged(s)&&!items.some(r=>r.kind==='logged'))section.append(historyLink(s));
        agenda.append(section);i=stop+1;
      }
    }
    function renderMonth() {
      if(!month)return;datesGrid(all('[data-month-day]'));
      const pane=get('.v7-mo-day'),head=pane?.querySelector('.v7-mo-day-head');
      if(!head)return;
      head.querySelector('h2').textContent=date===today?'Today':label(date);
      head.querySelector('button').dataset.v94Day=date;
      [...pane.children].forEach(n=>{if(n!==head)n.remove();});
      const records=dayRecords(date),list=node('ul','v7-ag-list');
      const conflict=conflictPanel(records,date);if(conflict)pane.append(conflict);
      records.forEach(r=>list.append(dayLine(r)));if(due[date])list.append(dueRow(date));
      if(list.children.length)pane.append(list);else pane.append(emptyLine(date));
      if(logged(date)&&!records.some(r=>r.kind==='logged'))pane.append(historyLink(date));
    }
    function makeBlock(r,isWeek) {
      const suggested=r.kind==='suggested';
      const source=suggested?suggestionTemplates.get(r.id):(isWeek?weekTemplate:dayTemplate);
      const wrap=source?source.cloneNode(true):(isWeek?btn('v7-wk-block'):node('div','v7-cal-block'));
      stripIds(wrap);wrap.style.removeProperty('display');
      wrap.className=isWeek?'v7-wk-block':'v7-cal-block';
      if(r.kind==='study'||r.kind==='logged')wrap.classList.add('v7-subject-1');
      if(suggested)wrap.classList.add('v7-cal-suggested');
      wrap.dataset.kind=r.kind;wrap.dataset.v94Slot=r.id;wrap.dataset.status=status(r);
      wrap.dataset.past=String(r.date<today || (r.date===today&&time(r.end)<nowN));
      wrap.removeAttribute('data-block-id');wrap.removeAttribute('data-calendar-local-block');wrap.removeAttribute('data-calendar-block');
      const b=isWeek?wrap:wrap.querySelector(':scope > button') || btn('');
      if(b!==wrap&&!b.parentElement)wrap.append(b);
      if(suggested){
        b.dataset.v94Suggest=r.id;
        b.setAttribute('aria-label','Add suggested block '+desc(r));b.title=r.title+' · '+r.start+'–'+r.end;
        if(!b.textContent.trim()&&!b.querySelector('svg'))b.textContent=isWeek?'+':r.title;
      } else {
        b.dataset.v94Open=r.id;b.dataset.kind=r.kind;
        b.setAttribute('aria-label',desc(r)+(r.kind==='logged'?'. Open time log.':'. Open to edit. Alt+arrow keys to move. Alt+Shift+Up or Down to resize.'));
        b.title=r.title+' · '+r.start+'–'+r.end;b.replaceChildren();
        if(isWeek){b.append(node('span','v7-wk-title',r.title),node('small','v94-cal-week-time',r.start+'–'+r.end));}
        else {
          b.append(node('strong','',r.title),node('small','',r.start+'–'+r.end));
          if(r.path||r.status)b.append(node('small','',[r.path,r.status].filter(Boolean).join(' · ')));
        }
        if(r.kind!=='logged'){
          b.dataset.calendarBlock=r.id;
          const resize=node('span','');resize.dataset.gridResize='';resize.setAttribute('aria-hidden','true');b.append(resize);
          const move=wrap.querySelector('[data-grid-move]');
          if(move){
            move.removeAttribute('aria-pressed');move.setAttribute('aria-haspopup','dialog');
            move.setAttribute('aria-label','Move '+r.title);move.dataset.v94Move=r.id;
          }
        } else {b.removeAttribute('data-calendar-block');b.dataset.loggedEntry=r.id;wrap.querySelector('[data-grid-move]')?.remove();}
      }
      return wrap;
    }
    function place(item, col, isWeek) {
      const {record:r,lane,columns:count}=item;
      const wrap=makeBlock(r,isWeek),height=(time(r.end)-time(r.start))*stepHeight/60;
      wrap.dataset.size=height>=58?'full':height>=34?'compact':height>=17?'title':'mark';
      if(height<48)wrap.querySelector('[data-grid-move]')?.remove();
      wrap.style.top=time(r.start)*stepHeight/60+'px';wrap.style.height=height+'px';
      wrap.style.minHeight='0';
      wrap.style.removeProperty('left');wrap.style.insetInlineStart='calc('+100*lane/count+'% + 1px)';
      wrap.style.width='calc('+100/count+'% - 2px)';
      col.append(wrap);
    }
    function renderDay(){
      if(!slots)return;
      slots.dataset.v94Drop=date;
      for(const child of [...slots.children]){
        // Preserve the draft painted behind an open native sheet.
        if(child.classList.contains('v7-cal-block') && child.dataset.kind!=='draft')child.remove();
      }
      for(const v of layout(slotRecords(date)))place(v,slots,false);
      const key=slots.querySelector('.v7-cal-key-slot');
      if(key){key.dataset.v94Add=date;key.querySelector('span').textContent=clock(keyMinute);key.setAttribute('aria-label','Add a block at '+clock(keyMinute));key.style.top=keyMinute*stepHeight/60+'px';}
      for(const n of all('.v7-cal-now,.v7-cal-now-pill'))n.hidden=date!==today;
    }
    function prepareWeek() {
      if(!week)return;
      // V9 begins the week ruler at 06:00. Extend its own ruler upward so a
      // block saved earlier than 06:00 stays reachable and can be dragged.
      const gutter=get('.v7-wk-gutter'), lines=get('.v7-wk-cols');
      gutter.replaceChildren();[...lines.children].filter(n=>n.localName==='i').forEach(n=>n.remove());
      for(let h=0;h<24;h++){
        const t=node('time','',clock(h*60)),ln=node('i');
        t.style.top=(h*stepHeight-7)+'px';ln.style.top=h*stepHeight+'px';ln.setAttribute('aria-hidden','true');
        gutter.append(t);lines.insertBefore(ln,columns[0]||null);
      }
      plane.style.height=(24*stepHeight)+'px';
    }
    function renderWeek() {
      if(!week)return;
      const first=firstWeekDay(), heads=all('.v7-wk-head .v7-wk-day');
      columns.forEach((col,i)=>{
        const d=plus(first,i),head=heads[i],mins=logged(d),isToday=d===today;
        col.dataset.day=d;col.dataset.v94Drop=d;col.dataset.today=String(isToday);col.replaceChildren();
        for(const entry of layout(slotRecords(d)))place(entry,col,true);
        if(head){
          head.dataset.stripDay=d;head.dataset.today=String(isToday);head.dataset.selected=String(d===date);
          if(isToday)head.setAttribute('aria-current','date');else head.removeAttribute('aria-current');
          head.setAttribute('aria-label',longDay(d)+(mins?', '+mins+' min logged':'')+'. Open day');
          head.querySelector('small').textContent=label(d,{weekday:'short'});head.querySelector(':scope > span').textContent=String(civil(d).getUTCDate());
          const em=head.querySelector('em');if(em)em.textContent=mins?mins+' min':'';
        }
      });
      const period=get('.v7-cal-period-label');if(period)period.textContent=label(first,{month:'short',day:'numeric'})+' – '+label(plus(first,columns.length-1),{month:'short',day:'numeric'});
    }
    function timeList(){
      if(!week&&!slots)return;
      let details=get('.v91-data-list');
      if(!details){
        details=node('details','v91-data-list');
        details.append(node('summary','','Time blocks as a list'),node('div','v91-data-list-items'));
        (week || get('.v7-cal-day-stack')).append(details);
      }else if(week && details.nextElementSibling===scroller)week.append(details);
      const rows=details.querySelector('.v91-data-list-items');rows.replaceChildren();
      const days=week?columns.map(col=>col.dataset.day):[date];
      for(const d of days){
        for(const r of slotRecords(d).sort((a,b)=>a.start.localeCompare(b.start))){
          const b=btn('',label(d)+' · '+r.start+'–'+r.end+' · '+r.title+(r.kind==='suggested'?' · Suggested':''));
          if(r.kind==='suggested')b.dataset.v94Suggest=r.id;else b.dataset.v94Open=r.id;
          rows.append(b);
        }
      }
      for(const d of days)if(logged(d)&&!dayRecords(d).some(r=>r.kind==='logged'))rows.append(historyLink(d));
      if(!rows.children.length)rows.append(emptyLine(date));
    }
    function render(align=false) {
      freshRecords=read();
      if(activeShelf){
        const add=activeShelf.querySelector('.v7-cal-add-suggestions');
        if(add){
          const count=shownSuggestions().length;add.hidden=!count;
          const label=add.querySelector('.v7-button-label');
          if(label)label.textContent=count+(count===1?' good time':' good times')+' · '+(count===1?'Add':'Add all');
          add.setAttribute('aria-label','Add '+count+' suggested '+(count===1?'block':'blocks')+' to the calendar');
        }
      }
      renderStrip();desktopPanel();renderDay();renderWeek();renderMonth();renderAgenda();timeList();
      const dateButton=get('.v7-cal-date-picker');
      if(dateButton){const text=view==='month'?label(date,{month:'short',year:'numeric'}):label(date);
        const caption=dateButton.querySelector('span:not(.v92-brand)');if(caption)caption.textContent=text;
        dateButton.setAttribute('aria-label','Choose date · '+longDay(date));}
      if(scroller && (initialScroll||align)){
        const first=dayRecords(date).find(r=>r.kind!=='logged');
        const baseline=view==='week'?originalTop+6*stepHeight:originalTop;
        const offset=date===today&&!align?baseline:(first?Math.max(0,time(first.start)-90):8*60)*stepHeight/60;
        scroller.dataset.frozenScrollTop=String(offset);scroller.scrollTop=offset;
      }
      initialScroll=false;
    }
    const newButton=btn('v94-cal-add','');newButton.dataset.v94New='';newButton.setAttribute('aria-label','New calendar block');
    newButton.title='New block';newButton.innerHTML=v93Icon('plus')+'<span>New block</span>';
    const tabs=get('.v7-hub-tabs');if(tabs)tabs.append(newButton);
    prepareWeek();render();
    if(!interactive)return;
    doc.__v93RedrawCalendar=()=>render();
    if(sheet)return;
    acceptNativeReceipt();
    const requestDate = trigger => {
      const dialog=node('dialog','v94-cal-date-dialog');dialog.setAttribute('aria-label','Choose calendar date');
      dialog.id=frame.id+'-choose-calendar-date';
      // Menu openers own a separate menu. Only the date button describes this dialog.
      const controlsDialog=trigger && !trigger.matches('[aria-haspopup="menu"]');
      if(controlsDialog){trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-controls',dialog.id);}
      const form=node('form'), field=node('label','','Choose date'), input=node('input');input.type='date';input.required=true;input.value=date;field.append(input);
      const actions=node('div','v94-cal-date-actions'), now=btn('','Today'),cancel=btn('','Cancel'),ok=btn('','Go to date');ok.type='submit';
      actions.append(now,cancel,ok);form.append(field,actions);dialog.append(form);main.append(dialog);
      const close=()=>{
        if(dialog.open)dialog.close?.();dialog.remove();
        if(controlsDialog){trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-controls');}
        trigger?.focus({preventScroll:true});
      };
      cancel.addEventListener('click',close);
      dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
      dialog.addEventListener('keydown',e=>{
        if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();}
      });
      now.addEventListener('click',()=>{selectDate(today);close();render(true);});
      form.addEventListener('submit',e=>{e.preventDefault();if(!dateValid(input.value))return;selectDate(input.value);close();render(true);});
      if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
      input.focus();
    };
    const shift = (amount,unit) => {
      selectDate(unit==='month'?shiftMonth(date,amount):plus(date,amount*(unit==='week'?7:1)));
      render(true);
    };
    function setupMenu() {
      for(const b of doc.querySelectorAll('[role="menuitem"]')){
        if(!b.closest('.v7-cal-viewmenu-list,.v7-action-list'))continue;
        const text=(b.getAttribute('aria-label')||b.textContent).trim();
        if(/^(Previous|Next) (week|month)$|^(Browse day|Choose date|Go to today)$/.test(text)){
          b.removeAttribute('aria-disabled');b.dataset.v94Menu=text;
        }
      }
    }
    function monthCellAction(b,s) {
      const grid=b.parentElement;
      selectDate(s);render();
      [...grid.querySelectorAll('button')].find(n=>(n.dataset.monthDay||n.dataset.v94MiniDate)===s)?.focus({preventScroll:true});
    }
    function keySlotFocus(next){
      keyMinute=clamp(next,0,1425);const key=slots?.querySelector('.v7-cal-key-slot');
      if(key){
        key.style.top=keyMinute*stepHeight/60+'px';key.querySelector('span').textContent=clock(keyMinute);
        key.setAttribute('aria-label','Add a block at '+clock(keyMinute));key.scrollIntoView?.({block:'nearest',inline:'nearest'});
      }
    }
    function changeByKey(r,key,resizing){
      const previous=time(r.start),length=time(r.end)-previous,delta=key==='ArrowUp'?-15:15;
      if(key==='ArrowLeft'||key==='ArrowRight'){
        if(resizing)return;
        const d=plus(r.date,key==='ArrowLeft'?-1:1);
        selectDate(d);saveRecord({...r,date:d},r.title+' moved to '+label(d)+' · '+r.start);return;
      }
      const start=resizing?previous:clamp(previous+delta,0,1440-length);
      const end=resizing?clamp(time(r.end)+delta,Math.min(1440,previous+Math.min(15,length)),1440):start+length;
      if(start===previous&&end===time(r.end)){say('The block has reached the day boundary.');return;}
      saveRecord({...r,start:clock(start),end:clock(end)},r.title+' · '+clock(start)+'–'+clock(end));
    }
    main.addEventListener('keydown',e=>{
      const b=e.target.closest?.('button');
      if(gesture && e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();cancelDrag();return;}
      if(!b)return;
      const r=record(b.dataset.v94Open||b.dataset.v94Move);
      if(r && r.kind!=='logged' && e.altKey && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
        e.preventDefault();e.stopImmediatePropagation();changeByKey(r,e.key,e.shiftKey);return;
      }
      if(b.matches('.v7-cal-key-slot') && ['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
        e.preventDefault();e.stopImmediatePropagation();keySlotFocus(e.key==='Home'?0:e.key==='End'?1425:keyMinute+(e.key==='ArrowDown'?15:-15));return;
      }
      const selected=b.dataset.monthDay || b.dataset.v94MiniDate || b.dataset.stripDay;
      if(selected && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)){
        e.preventDefault(); e.stopImmediatePropagation();
        const target=e.key==='Home'?monday(selected):e.key==='End'?plus(monday(selected),6):plus(selected,({ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7})[e.key]);
        const group=b.closest('.v7-mini-month,.v7-cal-strip,.v7-mo-grid,.v7-wk-head');
        selectDate(target);render();[...group.querySelectorAll('button')].find(x=>[x.dataset.v94MiniDate,x.dataset.monthDay,x.dataset.stripDay].includes(target))?.focus({preventScroll:true});
      }
    },true);
    const stop=e=>{e.preventDefault();e.stopImmediatePropagation();};
    function menuChoice(b) {
      const text=b.dataset.v94Menu;
      const opener=get('button[aria-expanded="true"][aria-haspopup="menu"]')||get('.v7-cal-date-picker');
      b.dispatchEvent(new doc.defaultView.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
      const navigation=/^(Previous|Next) (week|month)$/.exec(text);
      if(navigation)shift(navigation[1]==='Next'?1:-1,navigation[2]);
      else if(text==='Go to today'){selectDate(today);render(true);}
      else requestDate(opener);
    }
    doc.addEventListener('click',e=>{
      const b=e.target.closest?.('button');
      if(b?.dataset.v94Menu){stop(e);menuChoice(b);return;}
      if(!main.contains(e.target))return;
      if(Date.now()<suppressClickUntil && (e.detail!==0 || Boolean(e.pointerType)) && (e.target.closest('[data-v94-slot],[data-v94-drop]')||e.target===main)){stop(e);return;}
      if(!b){
        const col=e.target.closest?.('[data-v94-drop]');
        if(col && !e.target.closest('[data-v94-slot]')){
          const minute=hitMinute(col,e.clientY);
          if(minute!=null){stop(e);addBlock(col.dataset.v94Drop,clamp(snap(minute),0,1425));}
        }
        return;
      }
      const id=b.dataset.v94Open,sug=b.dataset.v94Suggest;
      if(id){stop(e);openRecord(record(id));}
      else if(sug){stop(e);addSuggestion(sug);}
      else if(b.hasAttribute('data-v94-new')){stop(e);addBlock(date);}
      else if(b.hasAttribute('data-v94-log')){stop(e);go('time-log');}
      else if(b.dataset.v94Day){stop(e);navigateDay(b.dataset.v94Day);}
      else if(b.dataset.v94Add){stop(e);addBlock(b.dataset.v94Add,b.matches('.v7-cal-key-slot')?keyMinute:9*60);}
      else if(b.dataset.v94Move){
        stop(e);const r=record(b.dataset.v94Move);if(!r)return;
        // A single tap on the handle opens the same native date/time editor.
        openRecord(r);
      }
      else if(b.dataset.monthDay||b.dataset.v94MiniDate){stop(e);monthCellAction(b,b.dataset.monthDay||b.dataset.v94MiniDate);}
      else if(b.dataset.stripDay){stop(e);if(view==='week')navigateDay(b.dataset.stripDay);else{selectDate(b.dataset.stripDay);render(true);}}
      else if(b.matches('.v7-cal-date-picker,button[aria-label="Browse day"]')){stop(e);requestDate(b);}
      else if(b.matches('.v7-cal-add-suggestions')){stop(e);addAllSuggestions();}
      else if(b.matches('[aria-label*="overdue" i]')){stop(e);go('tasks');}
      else if(b.closest('.v7-cal-toolbar') && /^(Previous|Next) (day|week|month)$/.test(b.getAttribute('aria-label')||'')){
        stop(e);const [dir,unit]=b.getAttribute('aria-label').split(' ');shift(dir==='Next'?1:-1,unit);
      }
    },true);
    doc.addEventListener('click',e=>{
      if(e.target.closest?.('.v7-cal-viewmenu-button,button[aria-label="Calendar actions"]'))setupMenu();
    });
    function hitMinute(column,y) {
      const rect=column.getBoundingClientRect();
      return rect.height>0?(y-rect.top)/rect.height*1440:null;
    }
    function hitColumn(x,y) {
      if(!scroller)return null;
      const clip=scroller.getBoundingClientRect();
      if(x<clip.left||x>=clip.right||y<clip.top||y>=clip.bottom)return null;
      return all('[data-v94-drop]').find(col=>{
        const r=col.getBoundingClientRect();return x>=r.left&&x<r.right&&y>=r.top&&y<r.bottom;
      }) || null;
    }
    function proposed(r,d,m,resizing) {
      const original=time(r.start),length=time(r.end)-original;
      if(resizing){
        if(d!==r.date)return null;
        return {...r,end:clock(clamp(snap(m),Math.min(1440,original+Math.min(15,length)),1440))};
      }
      const from=clamp(snap(m),0,Math.max(0,1440-length));
      return {...r,date:d,start:clock(from),end:clock(from+length)};
    }
    function updateGhost(g) {
      const col=hitColumn(g.x,g.y);
      const minute=col?hitMinute(col,g.y):null;
      g.proposed=minute==null?null:proposed(g.record,col.dataset.v94Drop,minute-g.offset,g.resize);
      if(!g.proposed){g.ghost.hidden=true;g.float.textContent='Release to cancel';return;}
      const next=g.proposed;
      if(g.ghost.parentElement!==col)col.append(g.ghost);
      g.ghost.hidden=false;g.ghost.style.top=time(next.start)*stepHeight/60+'px';
      g.ghost.style.height=(time(next.end)-time(next.start))*stepHeight/60+'px';
      g.ghost.textContent=next.start+' · '+next.title;
      g.float.textContent=label(next.date)+' · '+next.start+'–'+next.end;
      const sr=scroller.getBoundingClientRect();
      // The floating label stays in the scroller's visible rectangle when the
      // original event is scrolled away or a page previews this frame scaled.
      g.float.style.left=clamp(g.x+12,sr.left+4,Math.max(sr.left+4,sr.right-178))+'px';
      g.float.style.top=clamp(g.y-42,sr.top+3,Math.max(sr.top+3,sr.bottom-38))+'px';
    }
    const win=doc.defaultView;
    function scrollEdges(g) {
      if(gesture!==g || !g.active)return;
      const clip=scroller.getBoundingClientRect();
      const threshold=Math.min(42,clip.height/6);
      const edge=g.y<clip.top+threshold?-(clip.top+threshold-g.y):g.y>clip.bottom-threshold?g.y-(clip.bottom-threshold):0;
      if(edge && g.x>=clip.left && g.x<clip.right && g.y>=clip.top && g.y<clip.bottom){
        const before=scroller.scrollTop;
        scroller.scrollTop+=Math.sign(edge)*Math.max(1,Math.ceil(Math.abs(edge)/4));
        if(scroller.scrollTop!==before)updateGhost(g);
      }
      g.frame=win.requestAnimationFrame(()=>scrollEdges(g));
    }
    function beginDrag(g) {
      if(gesture!==g||g.scrolling||g.active)return;
      g.active=true;g.wrap.dataset.lifted='true';main.classList.add('v94-is-dragging');
      g.ghost=node('div','v94-cal-ghost');g.ghost.setAttribute('aria-hidden','true');
      g.float=node('div','v94-cal-float');g.float.setAttribute('aria-hidden','true');doc.body.append(g.float);
      updateGhost(g);say((g.resize?'Resizing ':'Moving ')+desc(g.record));
      if(win.requestAnimationFrame)g.frame=win.requestAnimationFrame(()=>scrollEdges(g));
    }
    function finishDrag() {
      const g=gesture;if(!g)return;
      gesture=null;win.clearTimeout(g.hold);
      if(g.frame!=null)win.cancelAnimationFrame?.(g.frame);
      g.ghost?.remove();g.float?.remove();g.wrap.dataset.lifted='false';
      main.classList.remove('v94-is-dragging');
      if(g.capture.hasPointerCapture?.(g.pointerId))g.capture.releasePointerCapture(g.pointerId);
      if(g.active||g.scrolling)suppressClickUntil=Date.now()+450;
    }
    function cancelDrag() {
      if(!gesture)return;
      const started=gesture.active;finishDrag();if(started)say('Move cancelled.');
    }
    if(scroller){
      doc.addEventListener('pointerdown',e=>{if(gesture && e.pointerId!==gesture.pointerId)cancelDrag();},true);
      scroller.addEventListener('pointerdown',e=>{
        suppressClickUntil=0;
        if(gesture) {
          const otherPointer=e.pointerId!==gesture.pointerId;cancelDrag();
          if(otherPointer)return;
        }
        if(e.isPrimary===false || e.button!=null && e.button!==0)return;
        const wrap=e.target.closest?.('[data-v94-slot]'),r=wrap && record(wrap.dataset.v94Slot);
        if(!r||r.kind==='logged')return;
        const col=wrap.closest('[data-v94-drop]'),pointerMinute=col&&hitMinute(col,e.clientY);
        if(pointerMinute==null)return;
        const resize=Boolean(e.target.closest('[data-grid-resize]')),touch=e.pointerType==='touch';
        const capture=e.target.closest('button')||wrap;
        const g={record:r,wrap,capture,pointerId:e.pointerId,x:e.clientX,y:e.clientY,
          originX:e.clientX,originY:e.clientY,scrollStart:scroller.scrollTop,touch,resize,
          offset:pointerMinute-time(resize?r.end:r.start),active:false,scrolling:false};
        gesture=g;
        // Capture on the actual button. A stationary tap still dispatches to
        // its editor, and release outside the iframe can safely abort a drag.
        try {capture.setPointerCapture?.(e.pointerId);} catch {finishDrag();return;}
        if(touch)g.hold=win.setTimeout(()=>beginDrag(g),320);
      });
      doc.addEventListener('pointermove',e=>{
        const g=gesture;if(!g||e.pointerId!==g.pointerId)return;
        g.x=e.clientX;g.y=e.clientY;
        const distance=Math.hypot(g.x-g.originX,g.y-g.originY);
        if(!g.active&&!g.scrolling&&distance>5){
          win.clearTimeout(g.hold);
          if(g.touch)g.scrolling=true;else beginDrag(g);
        }
        if(g.scrolling){
          const scale=scroller.getBoundingClientRect().height/(scroller.clientHeight||1);
          scroller.scrollTop=g.scrollStart-(g.y-g.originY)/(scale||1);
          e.preventDefault();return;
        }
        if(g.active){e.preventDefault();updateGhost(g);}
      },{passive:false});
      function endPointer(e) {
        const g=gesture;if(!g||g.pointerId!==e.pointerId)return;
        if(g.active){g.x=e.clientX;g.y=e.clientY;updateGhost(g);e.preventDefault();}
        const next=g.proposed, changed=g.active && next && (g.record.date!==next.date||g.record.start!==next.start||g.record.end!==next.end);
        finishDrag();
        if(changed)saveRecord(next,(g.resize?'Resized ':'Moved ')+next.title+' · '+label(next.date)+' · '+next.start+'–'+next.end);
        else if(g.active)say(next?'Time unchanged.':'Move cancelled.');
      }
      doc.addEventListener('pointerup',endPointer);
      doc.addEventListener('pointercancel',e=>{if(gesture?.pointerId===e.pointerId)cancelDrag();});
      doc.addEventListener('lostpointercapture',e=>{
        // Moving implicit capture from a touched child (e.g. the resize
        // grip) to its button emits a loss on that child before the next move.
        if(gesture?.pointerId===e.pointerId && e.target===gesture.capture)cancelDrag();
      });
      doc.addEventListener('keydown',e=>{if(gesture&&e.key==='Escape'){stop(e);cancelDrag();}},true);
      doc.addEventListener('visibilitychange',()=>{if(doc.hidden)cancelDrag();});
      win.addEventListener?.('blur',cancelDrag);options.signal?.addEventListener('abort',cancelDrag,{once:true});
      scroller.addEventListener('contextmenu',e=>{if(gesture?.touch && e.target.closest('[data-v94-slot]'))e.preventDefault();});
    }
  }
  return {apply};
})();
function applyV94Calendar(doc,frame,options={}) { return V94Calendar.apply(doc,frame,options); }

// The original capture used different generated UUIDs for the same demonstration
// event on each device. Direct review-index routes must resolve its live ID,
// just as a click from the schedule resolves the record under the pointer.
function v94CalendarEditorVisit(frame,editor,visit) {
  if(editor.dataset.calendarEditor==='new'){
    V93_CALENDAR.editing=null;
    return visit?.initialTime?{initialTime:visit.initialTime}:undefined;
  }
  const id=visit?.record?.id || '3355b0a9-8f05-4f91-8256-7360c577584d';
  const saved=v93CalendarRecords(frame.device).find(record=>record.id===id);
  V93_CALENDAR.editing=saved || null;
  if(!saved){editor.dataset.v94MissingRecord='';return undefined;}
  V93_CALENDAR.date=saved.date;
  return {record:saved};
}
