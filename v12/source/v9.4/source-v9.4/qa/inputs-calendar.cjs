/* Independent form review. Drive the inherited Calendar binder, V9.3 picker
   and persistence layer, and the new Calendar mount in their shipped order. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dom=require('./structural_dom.cjs');
const {releaseAssets}=require('./release_assets.cjs');
const {frameDocument}=require('./inputs-source.cjs');
const {calendarScope}=require('./inputs-calendar-scope.cjs');
const [filename,output]=process.argv.slice(2);
if(!output)throw Error('Usage: node inputs-calendar.cjs DECK OUTPUT');
const deck=releaseAssets(filename);
const frames=new Map(deck.bundle.frames.map(f=>[f.id,f]));
const E=dom.StructuralEvent;
dom.Element.prototype.scrollIntoView ||= function(){};
dom.Element.prototype.getClientRects ||= function(){return [];};
const report={deckSha256:deck.sha256,devices:[]};
const q=(scope,selector)=>{const target=scope.querySelector(selector);assert.ok(target,'Expected '+selector);return target;};
const key=(n,value)=>n.dispatchEvent(new E('keydown',{key:value}));
const readRecord=(ctx,device,id)=>vm.runInContext('calendarReviewChanges',ctx).get(device).records.get(id);
const toPlain=x=>JSON.parse(JSON.stringify(x));
try {
  for(const device of ['phone','ipad','web']){
    const routes=[];
    const env=vm.createContext({Map,Set,Date,Intl,URL,URLSearchParams,console,setTimeout,clearTimeout,
      requestAnimationFrame:()=>0,Node:{ELEMENT_NODE:1,TEXT_NODE:3},CSS:{escape:s=>String(s)}});
    const navigate=id=>{routes.push(id);return true;};
    const app=calendarScope(deck,env,navigate);
    function mount(family){
      const frame=frames.get(family+'-'+device),doc=frameDocument(deck,frame,dom);
      app.mount(doc,frame);
      return doc;
    }
    const setText=(n,value,event='input')=>{n.value=value;n.dispatchEvent(new E(event));};
    function pick(form,k,val,checkEscape=false){
      const btn=q(form,'[data-calendar-editor-picker="'+k+'"]');
      const group=form.ownerDocument.getElementById(btn.getAttribute('aria-controls'));
      const control=q(group,'input,select');
      assert.equal(group.hidden,true);
      btn.click();assert.equal(group.hidden,false);assert.equal(btn.getAttribute('aria-expanded'),'true');
      assert.equal(form.ownerDocument.activeElement,control);
      if(checkEscape){
        key(control,'Escape');assert.equal(group.hidden,true);assert.equal(form.ownerDocument.activeElement,btn);
        btn.click();
      }
      setText(control,val,'change');assert.equal(btn.dataset.v93Value,val);
      assert.equal(group.hidden,true);assert.equal(form.ownerDocument.activeElement,btn);
      return btn;
    }
    const detail=mount('calendar-block-detail');
    const canonical='3355b0a9-8f05-4f91-8256-7360c577584d';
    assert.equal(app.selectedRecord()?.id,canonical,'Direct editor resolves its live record through the native/inner callback');
    assert.equal(q(detail,'[aria-label="Calendar block title"]').value,app.selectedRecord().title);
    let doc=mount('calendar-block-new'),form=q(doc,'form.v7-bs');
    assert.equal(app.selectedRecord(),null,'New route resets prior editing identity');
    const title=q(form,'[aria-label="Calendar block title"]');
    const start=q(form,'[data-calendar-editor-time=start]'),end=q(form,'[data-calendar-editor-time=end]');
    setText(title,'Read the compactness proof');
    const info=q(form,'.v7-disclosure-trigger');
    if(info.getAttribute('aria-expanded')!=='true')info.click();
    pick(form,'date','2026-11-14',true);
    pick(form,'path','Topology');
    pick(form,'task','Read topology notes');
    const study=q(form,'[data-calendar-editor-kind=study]'),busy=q(form,'[data-calendar-editor-kind=busy]');
    key(study,'ArrowRight');assert.equal(busy.getAttribute('aria-checked'),'true');assert.equal(doc.activeElement,busy);
    setText(start,'09:00');setText(end,'08:55');
    const beforeInvalid=routes.length;
    form.dispatchEvent(new E('submit'));assert.equal(routes.length,beforeInvalid);
    assert.ok(form.querySelector('[role=alert],.v7-alert'));
    setText(end,'09:50');
    q(form,'[data-calendar-editor-length="25"]').click();assert.equal(end.value,'09:25');
    form.dispatchEvent(new E('submit'));assert.equal(routes.at(-1),'calendar-'+device);
    const store=vm.runInContext('calendarReviewChanges',env).get(device);
    const id=store.notification.id;
    const original=readRecord(env,device,id);
    const expected={title:'Read the compactness proof',date:'2026-11-14',kind:'busy',start:'09:00',end:'09:25',
      path:'Topology',task:'Read topology notes'};
    for(const [k,value] of Object.entries(expected))assert.equal(original[k],value,k);
    // The source dialog has no note field. Use an existing record carrying
    // metadata to ensure a title edit does not discard other caller data.
    Object.assign(original,{notes:'Bring the annotated proof.',place:'Room 116',link:'https://example.test/notes'});
    const old=toPlain(original);
    function openSaved(){
      const calendarDoc=mount('calendar');
      const opener=calendarDoc.querySelector('[data-v94-open="'+id+'"]')||calendarDoc.querySelector('[data-calendar-block="'+id+'"]');
      assert.ok(opener,'Saved entry available on its selected day');
      opener.click();assert.equal(routes.at(-1),'calendar-block-detail-'+device);
      return mount('calendar-block-detail');
    }
    doc=openSaved();form=q(doc,'form.v7-bs');
    assert.equal(q(form,'[data-calendar-editor-kind=busy]').getAttribute('aria-checked'),'true');
    for(const k of ['date','path','task'])assert.equal(q(form,'[data-calendar-editor-picker="'+k+'"]').dataset.v93Value,expected[k],k);
    const details=q(form,'.v7-disclosure-trigger');
    if(details.getAttribute('aria-expanded')!=='true')details.click();
    assert.equal(q(form,'[data-calendar-editor-picker=checkpoint]').dataset.v93Value,'No checkpoint');
    assert.equal(q(form,'[data-calendar-editor-picker=status]').dataset.v93Value,'Planned');
    pick(form,'checkpoint','CP4 · Compactness');pick(form,'status','Completed');
    setText(q(form,'[aria-label="Calendar block title"]'),'Read the revised proof');
    form.dispatchEvent(new E('submit'));
    assert.deepEqual(toPlain(readRecord(env,device,id)),{...old,title:'Read the revised proof',checkpoint:'CP4 · Compactness',status:'Completed'});
    doc=mount('calendar');q(doc,'.v7-app-toast-action').click();
    assert.deepEqual(toPlain(readRecord(env,device,id)),old);
    doc=openSaved();q(doc,'[data-calendar-editor-action=delete]').click();
    assert.equal(routes.at(-1),'calendar-block-delete-'+device);
    doc=mount('calendar-block-delete');const keep=q(doc,'[data-calendar-editor-action=keep]');
    keep.click();assert.equal(routes.at(-1),'calendar-block-detail-'+device);
    assert.deepEqual(toPlain(readRecord(env,device,id)),old);
    doc=openSaved();q(doc,'[data-calendar-editor-action=delete]').click();
    doc=mount('calendar-block-delete');q(doc,'[data-calendar-editor-action=confirm-delete]').click();
    assert.equal(readRecord(env,device,id),null);
    doc=mount('calendar');q(doc,'.v7-app-toast-action').click();
    assert.deepEqual(toPlain(readRecord(env,device,id)),old);
    const planner=mount('calendar-planner');
    const plan=q(planner,'[data-v93-form=planner]');
    const days=q(plan,'[name=v93-days-to-plan]');setText(days,'2 days','change');
    const first=q(plan,'.v7-plan-row');
    q(first,'[data-v93-form-action=change-planned-time]').click();
    const date=q(first,'[name=date]'),from=q(first,'[name=start]'),to=q(first,'[name=end]');
    const current=app.selectedDate();
    setText(date,current);setText(from,'11:00');setText(to,'10:55');
    const commit=q(plan,'[data-v93-form-action=save-planned-blocks]');
    assert.equal(commit.disabled,true);
    setText(to,'11:25');assert.equal(commit.disabled,false);
    const beforePlan=routes.length;commit.click();assert.equal(routes.length,beforePlan+1);
    assert.equal(routes.at(-1),'calendar-'+device);
    report.devices.push({device,directEditorCanonicalId:canonical,newRouteClearedPriorEdit:true,createdAndReopened:expected,editedPickerValues:{checkpoint:'CP4 · Compactness',status:'Completed'},retainedMetadata:['notes','place','link'],
      pickerEscapeAndFocusReturn:true,invalidRangeRejected:true,editUndo:true,keep:true,deleteUndo:true,plannerValidationAndSave:true});
  }
  report.method='Actual compiled bindFrame in the inner viewer scope calls the separately scoped native bindCalendarFrame with its Calendar editor callback. V9.3 form/metadata and V9.4 Calendar handlers execute on the embedded source DOM. Input, change, key, click and submit events are replayed. Native picker UI and pixels are outside this check.';
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({devices:report.devices.length,deckSha256:deck.sha256}));
} finally {dom.finish();}
