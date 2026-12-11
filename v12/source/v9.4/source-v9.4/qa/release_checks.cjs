const vm=require('node:vm');
const {hash}=require('./release_assets.cjs');
function routeResolver(release){
 const ctx=vm.createContext({bundle:release.bundle,URLSearchParams});
 const {part}=release;
 const js='const frames=new Map(bundle.frames.map(x=>[x.id,x]));const aliases=new Map(Object.entries(bundle.aliases));'+
   part(' function resolveFrameId(id',' const palettes =')+part(' const routePatterns=[];',' const state=')+
   part(' function resolveCurrentTarget(node,f){',' function bindFrame(doc,f,');
 vm.runInContext(js,ctx);
 const index=new Set(release.bundle.frames.map(f=>f.id));
 return {id:(key,dev)=>ctx.resolveFrameId(key,dev),has:id=>index.has(id),source:(el,f)=>ctx.resolveTarget(el,f)?.id,
   visual:(key,dev)=>ctx.frameForFamily(key,dev)?.id||ctx.resolveFrameId(key,dev)};
}
function inspectMounted(doc,f,resolver){
 const get=(el,k)=>el.getAttribute(k),norm=s=>(s||'').replace(/\s+/g,' ').trim();
 const label=el=>get(el,'aria-label')||get(el,'title')||norm(el.textContent);
 const sig=el=>{const svg=el.querySelector('svg');return svg?hash(svg.innerHTML).slice(0,16):null;};
 const nav=doc.querySelector('.v91-workspace-nav');
 const items=nav?[...nav.querySelectorAll('a,button')].map(e=>({n:label(e),icon:sig(e),target:e.dataset.deckTarget||e.dataset.v8Target||e.getAttribute('href'),active:e.getAttribute('aria-current')})):[];
 const actionBars=[...doc.querySelectorAll('.v91-browser-actions')].map(bar=>({label:label(bar),controls:[...bar.children].map(e=>({role:e.dataset.v91Action||'',name:label(e),glyph:sig(e),target:e.dataset.v91Destination||e.dataset.deckTarget,disabled:e.disabled||e.getAttribute('aria-disabled')==='true'}))}));
 const results={workspaceNavigation:items,captureInsideMainNav:!!nav?.querySelector('[data-deck-target*="capture"],[href*="capture"]'),browserActionBars:actionBars};
 if(resolver){
  const totals={},unresolved=[],wrongDevice=[];
  const ref=(el,key,type,resolved)=>{
   totals[type]=(totals[type]||0)+1;
   if(!resolved || !resolver.has(resolved))unresolved.push({type,target:key,element:el.localName,cls:el.className,label:label(el).slice(0,100)});
  };
  for(const el of doc.querySelectorAll('[data-v91-destination],[data-v8-target],[data-deck-target],a[href],[data-frozen-href]')){
   const dest=el.dataset.v91Destination,visual=el.dataset.v8Target,legacy=el.dataset.deckTarget;
   const href=el.getAttribute('data-frozen-href')||el.getAttribute('href')||'';
   if(!dest&&!visual&&!legacy&&href.startsWith('#')&&doc.getElementById(href.slice(1))){totals.localAnchor=(totals.localAnchor||0)+1;continue;}
   if(dest)ref(el,dest,'v91',resolver.id(dest,f.device));
   if(visual)ref(el,visual,'visual',resolver.visual(visual,f.device));
   if(legacy || (!dest&&!visual&&href.length>1&&/^[#/]/.test(href)))ref(el,legacy||href,'source',resolver.source(el,f));
  }
  Object.assign(results,{linkTotals:totals,unresolved});
 }
 return results;
}
module.exports={routeResolver,inspectMounted};
