/* Compare expanded source markup and the actual resolved component stylesheet. */
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {releaseAssets,hash}=require('./release_assets.cjs');
const {frameSource,frameDocument}=require('./inputs-source.cjs');
const dom=require('./structural_dom.cjs');
const [output,...input]=process.argv.slice(2);
if(input.length<2) throw Error('Usage: node inputs-reference.cjs OUTPUT V9 [INTERMEDIATE_EDITIONS...] V9.4');
const editions=input.map(releaseAssets);
const familyNames=['tutor-reading','tutor-exam','tutor-checkpoint','cards','paths','focus-running','focus-paused'];
const report={deckSha256:editions.at(-1).sha256,editions:editions.map(x=>({edition:x.bundle.edition,sha256:x.sha256})),frames:[]};
async function run(){
  for(const family of familyNames) for(const device of ['phone','ipad','web']){
    const id=family+'-'+device;
    const entries=[];
    for(const deck of editions){
      const f=deck.bundle.frames.find(x=>x.id===id);
      assert.ok(f);
      const fragment=frameSource(deck,f);
      entries.push({edition:deck.bundle.edition,
        expandedFrameSha256:hash(fragment),
        resolvedKitSha256:hash(await deck.cssFor(f)),
        editorOrSearchId:null});
      const doc=frameDocument(deck,f,dom);
      const field=doc.querySelector('.tutor-answer-editor,main input[type=search],.v7-focus-thought input');
      if(field)entries.at(-1).editorOrSearchId=field.id;
      if(family==='tutor-reading'||family==='tutor-exam'){
        assert.equal(field.getAttribute('aria-label'),'Your answer');
        assert.equal(field.previousElementSibling,null);
        assert.ok(field.parentElement.classList.contains('field'));
        assert.ok(field.parentElement.parentElement.classList.contains('writing-composer-card'));
        assert.equal(doc.querySelectorAll('.tutor-composer-tools button').length,7);
      } else if(family==='cards'||family==='paths'){
        assert.ok(field.parentElement.classList.contains('v7-hub-extra'));
        assert.ok(field.getAttribute('aria-label'));
      } else if(family.startsWith('focus-')){
        const label=doc.querySelector('form.v7-focus-thought label');
        assert.ok(label.classList.contains('v7-sr-only'));
        assert.equal(label.getAttribute('for'),field.id);
      }
    }
    const sameBody=new Set(entries.map(e=>e.expandedFrameSha256)).size===1;
    const sameKit=new Set(entries.map(e=>e.resolvedKitSha256)).size===1;
    assert.ok(sameBody,id+' original fragment changed');
    assert.ok(sameKit,id+' original component kit changed');
    report.frames.push({id,originalFrame:entries[0].expandedFrameSha256,originalResolvedKit:entries[0].resolvedKitSha256,
      originalFieldId:entries[0].editorOrSearchId,identicalExpandedBodyAcrossEditions:sameBody,identicalKitAcrossEditions:sameKit});
  }
  report.method='The checked editions use identical expanded frame fragments and resolved component CSS for these families. Later edition scripts and additional styles are evaluated separately on mounted release snapshots and live handler replay.';
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({frames:report.frames.length,editions:report.editions.map(e=>e.edition)}));
}
run().catch(error=>{console.error(error);process.exitCode=1;}).finally(dom.finish);
