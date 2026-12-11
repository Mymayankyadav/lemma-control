/* Runs the shipped route binder, resolver, forms and restoration on the
   embedded source fragments. No browser default actions or pixel geometry. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const [deckPath, inheritedQA, moduleRoot, reportPath, mode = 'release'] = process.argv.slice(2);
if (!reportPath) throw Error('Usage: node inputs-runtime.cjs DECK INHERITED_QA MODULE_DIR OUTPUT [development]');
const inherited = path.resolve(inheritedQA);
const {Document, StructuralEvent, parseHTML, finish} = require(path.join(inherited, 'structural_dom.cjs'));
const {releaseAssets, hash} = require(path.join(inherited, 'release_assets.cjs'));
const {routeResolver} = require(path.join(inherited, 'release_checks.cjs'));
const {frameDocument} = require('./inputs-source.cjs');
const deck = releaseAssets(deckPath);
const resolver = routeResolver(deck);
const inputModule = fs.readFileSync(path.join(moduleRoot,'input-restoration.js'),'utf8');
const inputCSS = fs.readFileSync(path.join(moduleRoot,'input-restoration.css'),'utf8');
const forms = deck.part('/* Lemma V9.3 forms.', 'function applyV93Forms(') +
  deck.part('function applyV93Forms(', '\n}') + '\n}';
const method = (start, next) => deck.part(start, next);
const originalBinder = method('function bindOriginalFrame(doc', '\nasync function start(bundle)');
const v4Binder = method('function bindV4(doc', '\n}') + '\n}';
const frameBinder = method(' function bindFrame(doc', ' const navSources =');
if (mode !== 'development') {
  assert.ok(deck.runtime.includes(inputModule), 'Tested input module must be present verbatim in the standalone');
  assert.equal(deck.text('v94-input-restoration-css'),inputCSS,'Tested styles must match the embedded standalone payload');
  assert.ok(deck.runtime.includes('applyV94Inputs(doc,frame,'), 'Restoration must be invoked by the standalone');
}
const frames = new Map(deck.bundle.frames.map(f => [f.id, f]));
const report = {deckSha256:deck.sha256, moduleSha256:hash(inputModule), cssSha256:hash(inputCSS), mode, runs:[]};
try {
  for (const device of ['phone','ipad','web']) {
    const routes = [];
    const ctx = vm.createContext({
      console, Date, Intl, Map, Set, URLSearchParams, setTimeout, clearTimeout,
      // The viewer's open() creates an iframe. Record the target at that boundary.
      open:async (id, options) => {routes.push({id,history:options.history});},
      resolveTarget:(node, frame) => frames.get(resolver.source(node, frame)),
      showError:error => {throw error;}, shortcut:()=>{}, setAppearance:()=>{},
    });
    vm.runInContext(originalBinder+'\n'+v4Binder+'\n'+frameBinder+'\n'+forms+'\n'+inputModule,ctx);
    function mount(family, interactive = true) {
      const frame = frames.get(family+'-'+device);
      assert.ok(frame,family+' '+device);
      const doc = frameDocument(deck,frame,{Document,parseHTML});
      const entry = doc.querySelector('.tutor-answer-editor,main input[type=search],form.v7-focus-thought>input');
      const sourceParent = entry?.parentElement;
      if (interactive) ctx.bindFrame(doc,frame,false);
      ctx.applyV93Forms(doc,frame,{interactive});
      const v93Caption = doc.querySelector('.field>.v93-field-label');
      const v93Search = doc.querySelector('label.v93-search-field');
      ctx.applyV94Inputs(doc,frame,{interactive});
      return {doc,frame,entry,sourceParent,v93Caption,v93Search};
    }
    const start = mount('tutor-checkpoint');
    const begin = start.doc.querySelector('.tutor-start-actions button.v7-primary');
    assert.equal(begin.textContent.trim(), 'Begin session');
    begin.click();
    assert.deepEqual(routes,[{id:'tutor-reading-'+device,history:true}]);
    for (const family of ['tutor-reading','tutor-exam']) {
      const active = mount(family);
      const {doc,frame,entry,sourceParent,v93Caption} = active;
      const field = doc.querySelector('.tutor-answer-editor');
      const save = doc.querySelector('[data-tutor-send]');
      const form = doc.querySelector('form.composer');
      assert.ok(v93Caption,'The original V9.3 regression must be reproduced before restoration');
      assert.equal(field,entry);
      assert.equal(field.parentElement, sourceParent);
      assert.equal(field.closest('[data-v93-form]'),null);
      assert.equal(field.getAttribute('aria-labelledby'),null);
      assert.equal(field.getAttribute('aria-label'),'Your answer');
      assert.equal(field.getAttribute('aria-multiline'),'true');
      assert.equal(field.getAttribute('inputmode'),'text');
      assert.equal(doc.querySelector('.field>.v93-field-label'),null);
      assert.deepEqual([...form.querySelectorAll('.tutor-composer-tools button')].map(el=>el.getAttribute('aria-label')),
        ['Use device keyboard','Keep keyboard open','Upload image','Take photo','Attach context','Hide header','Save answer']);
      const empty = family === 'tutor-reading';
      assert.equal(save.disabled, empty);
      assert.equal(field.hasAttribute('data-empty'),empty);
      form.querySelector('[aria-label="Use device keyboard"]').click();
      assert.equal(doc.activeElement,field);
      const answer = 'Every open cover admits a finite subcover.\n'+'x'.repeat(350);
      field.textContent=answer;
      field.dispatchEvent(new StructuralEvent('input'));
      assert.equal(save.disabled,false);
      assert.equal(field.hasAttribute('data-empty'),false);
      let inputEvents=0;
      field.addEventListener('input',()=>inputEvents++);
      save.click();
      const status=form.querySelector('[role=status]');
      assert.equal(status.hidden,false);
      assert.equal(status.textContent,'Answer saved in this review.');
      const snapshot=doc.body.innerHTML;
      ctx.applyV94Inputs(doc,frame,{interactive:true});
      assert.equal(snapshot,doc.body.innerHTML,'Repeated restoration must preserve live text, markup and receipt');
      assert.equal(doc.activeElement,field);
      assert.equal(inputEvents,0,'Reapplication must not emit an input event');
      field.textContent='Unsaved edit after the first answer';
      field.dispatchEvent(new StructuralEvent('input'));
      assert.equal(status.hidden,true,'Changing a saved answer clears its stale receipt');
      assert.equal(status.textContent,'');
      const restored=mount(family);
      assert.equal(restored.entry.textContent,answer,'Unsaved editing must not overwrite the saved answer');
      assert.equal(restored.entry.hasAttribute('data-empty'),false,'Reopened saved answer must not display the placeholder');
      field.textContent='';
      field.dispatchEvent(new StructuralEvent('input'));
      assert.equal(inputEvents,2);
      assert.equal(save.disabled,true);
      assert.equal(field.hasAttribute('data-empty'),true);
      field.textContent='Second draft';
      field.dispatchEvent(new StructuralEvent('input'));
      form.dispatchEvent(new StructuralEvent('submit'));
      assert.equal(mount(family).entry.textContent,'Second draft');
      // This adapter's generic innerText getter aliases textContent and cannot
      // calculate rendered text. Exercise the actual DOM-aware fallback.
      Object.defineProperty(field,'innerText',{value:undefined,configurable:true});
      const paragraphs = [
        ['<div>First paragraph.</div><div>Second paragraph.<br>Next line.</div>',
          'First paragraph.\nSecond paragraph.\nNext line.'],
        ['<p>One <strong>proof</strong>.</p><p>Another paragraph.</p>',
          'One proof.\n\nAnother paragraph.'],
        ['<div><br></div><div>\u00a0edge</div><div><br></div><div>space\u00a0</div><div><br></div>',
          '\n\u00a0edge\n\nspace\u00a0\n'],
        ['line one<br>line two', 'line one\nline two']
      ];
      for (const [html,expected] of paragraphs) {
        field.innerHTML=html;
        const originalMarkup=field.innerHTML;
        field.dispatchEvent(new StructuralEvent('input'));
        assert.equal(status.hidden,true);
        save.click();
        assert.equal(field.innerHTML,originalMarkup,'Save must leave the live editor content intact');
        assert.equal(mount(family).entry.textContent,expected,'Draft retains line and paragraph boundaries');
      }
      field.textContent='\u00a0Literal\n\nnewlines\u00a0';
      field.dispatchEvent(new StructuralEvent('input'));
      form.dispatchEvent(new StructuralEvent('submit'));
      assert.equal(mount(family).entry.textContent,'\u00a0Literal\n\nnewlines\u00a0');
      // Confirm that a host with rendered text takes that branch once at Save.
      // Native browser layout/text extraction itself is outside the adapter.
      let renderedReads=0;
      field.innerHTML='<div>Rendered text.</div><div>Next line.</div>';
      Object.defineProperty(field,'innerText',{configurable:true,get(){renderedReads++;return 'Rendered text.\nNext line.';}});
      field.dispatchEvent(new StructuralEvent('input'));
      assert.equal(renderedReads,0);
      save.click();
      assert.equal(renderedReads,1);
      assert.equal(mount(family).entry.textContent,'Rendered text.\nNext line.');
      field.innerHTML='<div><br></div><div>\u00a0</div>';
      delete field.innerText;
      field.dispatchEvent(new StructuralEvent('input'));
      assert.equal(save.disabled,true);
      form.dispatchEvent(new StructuralEvent('submit'));
      assert.equal(mount(family).entry.textContent,'Rendered text.\nNext line.');
      const snapshotOnly=mount(family,false);
      assert.equal(snapshotOnly.entry.getAttribute('aria-label'),'Your answer');
      assert.equal(snapshotOnly.doc.querySelector('.field>.v93-field-label'),null);
      report.runs.push({device,family,originalComponentPreserved:true,actions:7,
        interactions:['native-keyboard focus','multiline and long input','click save','repeat mount','post-save edit clears only the receipt','reopen saved draft','clear','form submit'],
        draftText:{richFixtures:paragraphs.length,literalNewlines:true,blankBlocksAndEdgeNbsp:true,inlineFormatting:true,renderedGetterReadsAtSave:renderedReads,liveMarkupPreserved:true}});
    }
    for (const family of ['cards','paths']) {
      const {doc,frame,entry,sourceParent,v93Search}=mount(family);
      assert.ok(v93Search,'V9.3 search wrapper must exist before restoration');
      assert.equal(doc.querySelector('main input[type=search]'),entry);
      assert.equal(entry.parentElement,sourceParent);
      assert.equal(doc.querySelector('.v93-search-field'),null);
      assert.equal(entry.getAttribute('aria-label'),family==='cards'?'Search cards':'Search paths and checkpoints');
      entry.value='topology';
      entry.focus();
      ctx.applyV94Inputs(doc,frame,{interactive:true});
      assert.equal(entry.value,'topology');
      assert.equal(doc.activeElement,entry);
      report.runs.push({device,family,originalFieldParent:true,name:entry.getAttribute('aria-label'),querySurvives:true});
    }
    for (const family of ['focus-running','focus-paused']) {
      const {doc,entry}=mount(family);
      const form=doc.querySelector('form.v7-focus-thought');
      const label=form.querySelector('label.v7-sr-only');
      assert.equal(label.getAttribute('for'),entry.id);
      assert.equal(label.textContent.trim(),'Park a thought');
      entry.value='Check the proof of Lemma 2';
      entry.dispatchEvent(new StructuralEvent('input'));
      form.querySelector('[data-v93-form-action="park-focus-thought"]').click();
      assert.equal(entry.value,'');
      assert.equal(form.querySelector('[role=status]').textContent,'Parked for Close the day.');
      assert.equal(doc.activeElement,entry);
      report.runs.push({device,family,hiddenLabelAssociated:true,parkAndRefocus:true});
    }
    assert.equal(routes.length,1);
    report.runs.push({device,family:'tutor-checkpoint',clickTarget:routes[0].id});
  }
  report.method='Original source fragments, capture and bubble listeners, shipped target resolver and form handlers. Native keyboard appearance and actual viewport geometry require on-device review.';
  fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({runs:report.runs.length,deckSha256:report.deckSha256,mode}));
} finally {
  finish();
}
