/* Execute the shipped Today composition and event handlers against embedded
   source trees. This tests routes and component identity, not browser pixels. */
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const {releaseAssets, hash} = require('./release_assets.cjs');
const {Document, parseHTML, finish} = require('./structural_dom.cjs');
const {routeResolver} = require('./release_checks.cjs');
const [deckPath, output] = process.argv.slice(2);
const deck = releaseAssets(deckPath), resolver = routeResolver(deck);
const shell = deck.part('/* V9.3 owns one Today composition', '/* Lemma V9.3 forms.');
const brand = deck.part('function v92BrandMarkup()', 'function applyV92Integration(');
const v94 = deck.part('/* V9.4 keeps the existing application shell', '/* Keep the original Tutor');
const frames = new Map(deck.bundle.frames.map(f=>[f.id,f])), shards = new Map();
function source(f) {
  const [key,,refs]=deck.bundle.sources[f.id], prefix=f.restoredFrom==='v4'?'v4-':'';
  return deck.text(key).replaceAll('\x03',f.id).replace(/\x01(\d+)\x02/g,(_,num)=>{
    const ix=+num, shard=Math.floor(ix/128), id=prefix+'inline-styles-'+shard;
    assert.ok(refs.includes(shard));
    if(!shards.has(id))shards.set(id,JSON.parse(deck.text(id)));
    return ' style="'+shards.get(id)[ix%128]+'"';
  });
}
const checks=[];
try {
  for(const device of ['phone','ipad','web']) {
    const routes=[],changes=new Map(),visits=new Map();
    const ctx=vm.createContext({console,Date,Intl,Map,Set,setTimeout,clearTimeout,bundle:deck.bundle,
      V93Forms:{calendarRecords:()=>changes,captured:()=>[]},calendarEditorVisits:visits});
    vm.runInContext(brand+'\n'+shell+'\n'+v94+'\nfunction applyV94Calendar(){}',ctx);
    const mount=family=>{
      const f=frames.get(family+'-'+device); assert.ok(f,'Missing '+family+' '+device);
      const attrs=deck.bundle.refinedAttrs?.[f.id]||f.htmlAttrs;
      const d=new Document(['html',attrs,[['head',{},[]],['body',f.bodyAttrs||{},parseHTML(source(f))]]]);
      const options={interactive:true,navigate:id=>routes.push(id)};
      ctx.applyV93Shell(d,f,options);ctx.applyV93Alignment(d,f,options);ctx.applyV94Shell(d,f,options);
      return {d,f};
    };
    const normal=mount('today-after');
    const composition=normal.d.querySelector('.v93-page-content').innerHTML;
    for(const family of ['today-capture','capture-task','capture-block','capture-card','capture-thought','today-morning-brief']) {
      const {d}=mount(family);
      assert.equal(d.querySelector('.v93-page-content').innerHTML,composition,'Consistent Today background '+family+' '+device);
      assert.equal(d.querySelectorAll('.v93-appbar').length,1);
      if(family.startsWith('capture-'))assert.ok(d.querySelector('dialog[open]'),'Entry form retained');
    }
    const {d:empty,f:emptyFrame}=mount('today-empty');
    assert.equal(emptyFrame.title,'Today · Empty','Empty-state catalogue label');
    assert.equal(empty.querySelectorAll('[data-v94-empty-art]').length,1);
    const add=empty.querySelector('[data-v94-capture-action]');
    assert.ok(add,'Capture affordance tagged');
    assert.equal(add.textContent.trim(),'Add something');
    assert.equal(add.querySelectorAll(':scope > svg').length,1);
    assert.equal(add.querySelector('svg').getAttribute('viewBox')||add.querySelector('svg').getAttribute('viewbox'),'0 0 24 24');
    add.click(); assert.equal(routes.pop(),'today-capture-'+device);
    assert.equal(resolver.source(add,emptyFrame),'today-capture-'+device);
    const art=empty.querySelector('[data-v94-empty-art] > svg');
    assert.equal(art.getAttribute('viewBox')||art.getAttribute('viewbox'),'0 0 160 120');
    assert.equal(art.getAttribute('aria-hidden'),'true');
    const before=empty.body.innerHTML;ctx.applyV94Shell(empty,emptyFrame,{interactive:true});
    assert.equal(empty.body.innerHTML,before,'Idempotent shell restoration');
    const first=mount('today-first-use').d;
    assert.equal(first.querySelector('.v93-focus-copy h2').textContent,'Begin with one question');
    assert.equal(first.querySelectorAll('.v93-empty-home').length,0);
    for(const family of ['today-loading','today-error']) {
      const {d}=mount(family); assert.equal(d.querySelectorAll('.v93-next').length,0);
      assert.equal(d.querySelectorAll('.v93-appbar h1').length,1);
    }
    const today=normal.d;
    const originalId='3355b0a9-8f05-4f91-8256-7360c577584d';
    changes.set(originalId,{id:originalId,date:'2026-11-09',start:'16:00',end:'16:50',title:'Moved proof practice',kind:'study'});
    today.__v93RedrawToday();
    assert.equal(today.querySelector('.v93-next h2').textContent,'Moved proof practice');
    assert.equal(today.querySelector('.v93-next-time strong').textContent,'16:00');
    assert.ok(today.querySelector('.v93-focus-copy p').textContent.includes('16:00'));
    changes.set(originalId,null);today.__v93RedrawToday();assert.equal(today.querySelectorAll('.v93-next').length,0);
    changes.delete(originalId);today.__v93RedrawToday();assert.ok(today.querySelector('.v93-next'));
    today.querySelector('.v93-dateline [data-v93-route]').click();assert.equal(routes.pop(),'calendar-'+device);
    assert.equal(vm.runInContext('V93_CALENDAR.date',ctx),'2026-11-09');
    for(const a of today.querySelectorAll('[data-v93-route]'))assert.ok(resolver.has(a.dataset.v93Route),'Resolved Today route '+a.dataset.v93Route);
    checks.push({device,canonicalBackdropStates:6,emptyStateAction:'correct route and independent artwork',firstUse:'distinct setup state',sharedSchedule:'move, delete and restore reflected in Today',repeatStable:true});
  }
  assert.ok(!deck.text('v93-shell-css').includes('.v93-empty-home svg{'),'Overbroad illustration selector removed at source');
  assert.ok(deck.text('v93-shell-css').includes('.v93-empty-home > div > svg{'));
  assert.ok(deck.text('v94-shell-css').includes('inline-size: 18px;'));
  const report={deckSha256:deck.sha256,compiledShellSha256:hash(shell),checks,failures:[],method:'Actual compiled Today renderer and event handlers on expanded embedded source trees. CSS selectors verified; pixel layout is a separate unresolved browser check.'};
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
} finally { finish(); }
