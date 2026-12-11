/* Exercise existing search, flashcard and companion controls adjoining the
   scoped field restoration, using each release's actual listeners. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const dom=require('./structural_dom.cjs');
const {releaseAssets}=require('./release_assets.cjs');
const {frameDocument}=require('./inputs-source.cjs');
const [filename,output]=process.argv.slice(2),deck=releaseAssets(filename);
const part=deck.part;
const v4=part('function bindV4(doc','\n}')+'\n}';
const forms=part('/* Lemma V9.3 forms.','function applyV93Forms(')+part('function applyV93Forms(','\n}')+'\n}';
const markup=part('function v93BrowserElement(', 'function v93BrowserLink(');
const glyphs=part('const v91BrowserGlyphs =', '\n};')+'\n};';
const mail=part('function v93BrowserMail(', 'function v93BrowserTabPreviews(');
const companion=part('const V93_BROWSER_PERSONAL_DRAFTS =', 'const V93_BROWSER_SHORTCUTS =');
const money=part(' function refineV9Money(doc, frame)', '/* V9.1 shared presentation roles.');
const frames=new Map(deck.bundle.frames.map(f=>[f.id,f]));
const q=(n,s)=>{const hit=n.querySelector(s);assert.ok(hit,'Expected '+s);return hit;};
const report={deckSha256:deck.sha256,search:[],cards:[],browserComposers:[],money:[]};
// The source find-in-page handler uses native Node.normalize() when replacing
// highlights. Supply that DOM operation in the detached test document.
dom.Element.prototype.normalize ||= function(){
  let previous=null;
  for(const child of [...this.childNodes]){
    if(child.nodeType===3){
      if(!child.textContent){child.remove();continue;}
      if(previous){previous.textContent+=child.textContent;child.remove();continue;}
      previous=child;
    }else{
      previous=null;child.normalize?.();
    }
  }
};
dom.Element.prototype.scrollIntoView ||= function(){};
try {
  const ctx=vm.createContext({console,Date,Intl,Map,Set,setTimeout,clearTimeout});
  vm.runInContext([v4,forms,glyphs,markup,mail,companion,money].join('\n'),ctx);
  for(const frame of frames.values()){
    const family=frame.screen;
    if(family==='money-overview'||family==='money-forecast'){
      const doc=frameDocument(deck,frame,dom);ctx.refineV9Money(doc,frame);
      const group=q(doc,'.v9-money-question'),field=q(group,'input'),action=q(group,'button'),reply=q(doc,'.v9-money-reply');
      field.value='food spending';action.click();assert.ok(reply.textContent.includes('23 entries'));
      field.value='account balance';field.dispatchEvent(new dom.StructuralEvent('keydown',{key:'Enter'}));
      assert.ok(reply.textContent.includes('17,200'));
      field.value='question without a prepared answer';action.click();
      assert.ok(q(reply,'a').textContent.includes('Open Ask Lemma'));
      report.money.push({frame:frame.id,clicked:true,keyboardSubmitted:true,unknownQuestionHasHandoff:true});
    }
    if(['reader-library','reader-tools','reader-topology-tools','life-mail'].includes(family)){
      const doc=frameDocument(deck,frame,dom),field=q(doc,'label.pr-search input');
      const selector=field.dataset.filterFor||field.dataset.findIn;
      ctx.bindV4(doc,frame,()=>{},()=>{});
      ctx.applyV93Forms(doc,frame,{interactive:true});
      if(family==='life-mail')ctx.v93BrowserMail(doc,true);
      assert.equal(field,q(doc,'label.pr-search input'));
      const edit=value=>{field.value=value;field.dispatchEvent(new dom.StructuralEvent('input'));};
      if(field.dataset.findIn){
        const region=q(doc,selector);
        edit(family==='reader-tools'?'winding number':'compact');
        assert.ok(region.querySelectorAll('mark[data-v4-match]').length);
        assert.ok(q(doc,'[data-find-count]').textContent.includes(' of '));
        edit('nonmatching-needle-91a07');assert.equal(region.querySelectorAll('mark[data-v4-match]').length,0);
        assert.equal(q(doc,'[data-find-count]').textContent,'No matches');
        edit('');
        report.search.push({frame:frame.id,findIn:selector,matchingAndEmptyResults:true,cleared:true});
        continue;
      }
      const matches=doc.querySelectorAll(selector).flatMap(node=>node.hasAttribute('data-filter-text')?[node]:node.querySelectorAll('[data-filter-text]'));
      assert.ok(matches.length);
      const text=matches[0].getAttribute('data-filter-text');
      const query=text.split(/\s+/)[0];
      edit(query);assert.ok(matches.some(x=>!x.hidden));
      edit('nonmatching-needle-91a07');assert.ok(matches.every(x=>x.hidden));
      if(family==='life-mail')assert.equal(q(doc,'.v93-b-mail-count').textContent,'0 matching messages');
      edit('');assert.ok(matches.every(x=>!x.hidden));
      if(family==='life-mail')assert.equal(q(doc,'.v93-b-mail-count').hidden,true);
      report.search.push({frame:frame.id,filterTarget:selector,rows:matches.length,matchingAndEmptyResults:true,cleared:true});
    }
    if(family==='capture-card'){
      const doc=frameDocument(deck,frame,dom),routes=[];
      const original=[...doc.querySelectorAll('textarea')];
      ctx.applyV93Forms(doc,frame,{interactive:true,navigate:id=>routes.push(id)});
      const front=q(doc,'.v93-card-front textarea'),back=q(doc,'.v93-card-back textarea');
      assert.equal(front,original[0]);assert.equal(back,original[1]);
      const save=q(doc,'[data-v93-form="capture-card"] .v7-primary');
      assert.equal(save.disabled,true);
      front.value='What is compactness?';front.dispatchEvent(new dom.StructuralEvent('input'));
      assert.equal(save.disabled,true);
      back.value='Every open cover admits a finite subcover.';back.dispatchEvent(new dom.StructuralEvent('input'));
      assert.equal(save.disabled,false);
      const preview=q(doc,'.v93-card-preview');
      assert.ok(preview.textContent.includes(front.value));assert.ok(preview.textContent.includes(back.value));
      save.click();assert.equal(routes.at(-1),'today-after-'+frame.device);
      const record=vm.runInContext("V93Forms.captured('card').at(-1)",ctx);
      assert.equal(record.front,front.value);assert.equal(record.back,back.value);
      report.cards.push({frame:frame.id,unchangedTextareaIds:[front.id,back.id],previewAndSave:true});
    }
    const match=family.match(/^v9-(c01|c02|c05|c06|m01|m04)-/i);
    if(match){
      const mount=()=>{
        const doc=frameDocument(deck,frame,dom);
        // This data attribute is the V9.1 concept classification consumed by
        // the V9.3 companion composer; the original sample supplies its body.
        doc.documentElement.dataset.v91BrowserConcept=match[1].toUpperCase();
        ctx.v93BrowserComposers(doc,frame,true);
        return doc;
      };
      const doc=mount(), field=q(doc,'.v93-b-companion-draft'),composer=field.parentElement;
      const action=q(doc,'.v93-b-draft-save,.v93-b-handoff-save');
      const text='Can you explain the next step?';
      field.value=text;field.dispatchEvent(new dom.StructuralEvent('input'));
      assert.equal(action.disabled,false);
      action.click();assert.ok(q(composer,'[role=status]').textContent);
      assert.equal(q(mount(),'.v93-b-companion-draft').value,text);
      field.value='';field.dispatchEvent(new dom.StructuralEvent('input'));
      assert.equal(action.disabled,true);
      report.browserComposers.push({frame:frame.id,fieldName:field.getAttribute('aria-label'),savedAndReopened:true,
        emptyDraftDisabled:true});
    }
  }
  report.method='Existing V4 filtering, V9 Money questions and V9.3 form and companion handlers on their embedded source fragments. No requests to external services.';
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({readerAndMail:report.search.length,cards:report.cards.length,companion:report.browserComposers.length,money:report.money.length}));
} finally {dom.finish();}
