/* Exercise the actual legacy preparation and current module code against each
   parsed source tree. This adapter is structural only. A browser performs the
   remaining style, geometry, reference-pixel and interactive verification. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {Document,finish}=require('./structural_dom.cjs');
const [trees,out,foundationFile,appFile,browserFile,runtimeFile,filter]=process.argv.slice(2);
const contentFile=process.env.STRUCTURAL_CONTENT || path.join(path.dirname(foundationFile),'content.js');
const read=f=>fs.readFileSync(f,'utf8');
const {releaseAssets,escapeHTML,hash}=require('./release_assets.cjs');
const {routeResolver,inspectMounted}=require('./release_checks.cjs');
const release=process.env.STRUCTURAL_DECK?releaseAssets(process.env.STRUCTURAL_DECK):null;
const source=release?release.runtime:read(runtimeFile);
const routeAPI=release?routeResolver(release):null;
const cssIndex=process.env.STRUCTURAL_CSS_INDEX?JSON.parse(read(process.env.STRUCTURAL_CSS_INDEX)):null;
const mode=process.env.STRUCTURAL_MODE||'day';
const appearance={mode,palette:process.env.STRUCTURAL_PALETTE||(mode==='night'?'warm-graphite':'warm-paper'),muted:process.env.STRUCTURAL_MUTED===undefined?Boolean(release?.bundle.defaults.muted):process.env.STRUCTURAL_MUTED==='1'};
function slice(a,b){const i=source.indexOf(a),j=source.indexOf(b,i);if(i<0||j<i)throw Error('Cannot locate upstream mount functions');return source.slice(i,j);}
const legacy=slice('function quietGroundMarkup(', '\n(() => {')+'\n'+slice('function alignLemmaBrowser(', 'function bindV4(')+'\n'+slice('function applyAuthorizedNavigation(', 'function bindOriginalFrame(');
const moneySource=slice(' function refineV9Money(', release?'const V91_PALETTES =':' function v9SourceFrame(');
const moduleSource=release?slice('const V91_PALETTES =',' function v9SourceFrame('):[foundationFile,contentFile,appFile,browserFile].map(read).join('\n');
const themeSource=release?slice(' function theme(doc,f)',' function resolveCurrentTarget(node,f)'):'';
const ctx=vm.createContext({console,URL,URLSearchParams,Map,Set,setTimeout,clearTimeout,requestAnimationFrame:()=>0,Node:{TEXT_NODE:3,ELEMENT_NODE:1},CSS:{escape:s=>String(s).replace(/[^a-zA-Z0-9_-]/g,c=>'\\'+c)}});
ctx.state=appearance;
if(release){ctx.bundle=release.bundle;ctx.$=id=>({textContent:release.text(id.replace('deck__board__payload__',''))});}
vm.runInContext(legacy+'\n'+moneySource+'\n'+moduleSource+'\n'+themeSource,ctx);
const bodies=read(trees).trimEnd().split('\n');
const navs={},baselineNav={};
for(const line of bodies){if(line.startsWith('[{"id":"navigation-after-') || line.includes('"id":"navigation-after-')){
 const [f,t]=JSON.parse(line);if(f.screen==='navigation-after'){navs[f.device]=new Document(t);if(f._templateBody)baselineNav[f.device]=new Document(['html',{},[['head',{},[]],['body',{},f._templateBody]]]);}
}}
const results=[];
const token=el=>el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent.replace(/\s+/g,' ').trim();
for(const line of bodies){
 const [f,t]=JSON.parse(line);if(filter&&!new RegExp(filter).test(f.id))continue;
 const doc=new Document(t),options={interactive:false};
 const errors=[];
 function run(name,...args){try{return ctx[name](...args);}catch(e){errors.push({step:name,error:e.toString(),at:e.stack.split('\n').slice(1,3)});}}
 const row={id:f.id,screen:f.screen,device:f.device,section:f.section,errors};
 if(release){run('theme',doc,f);run('paintGround',doc,f);}
 const canNav=!f.redesignArea && !f.reviewOnly && !f.screen.startsWith('navigation-') && Object.hasOwn(f.htmlAttrs||{},'data-v7');
 if(!f.v9Authored && !f.redesignArea)run('prepareOriginalFrame',doc,f,canNav ? (f.uxRefined?navs:baselineNav)[f.device] : null,appearance);
 if(f.visualAligned){
  run('alignLemmaShell',doc,f,navs[f.device]);
  run('alignLemmaBrowser',doc,f);
  if(typeof ctx.alignLemmaSurfaces==='function')run('alignLemmaSurfaces',doc,f);
  run('alignLemmaReader',doc,f,navs[f.device]);run('alignLemmaReadability',doc,f);
 }
 if(f.v9Money){doc.documentElement.dataset.v9Refinement='money';run('refineV9Money',doc,f);}
 row.priorErrors=errors.length;
 run('applyV91Foundation',doc,f,appearance);run('refineV91Content',doc,f,options);run('applyV91AppShell',doc,f,options);run('refineV91Browser',doc,f,options);
 run('applyV92Goals',doc,f,options);run('applyV92Mindfulness',doc,f,options);run('applyV92Visuals',doc,f);run('applyV92Integration',doc,f,options);
 run('applyV93Shell',doc,f,options);run('applyV93Forms',doc,f,options);run('applyV93MoneyGoals',doc,f,options);run('applyV93Browser',doc,f,options);run('applyV93Alignment',doc,f,options);
 run('applyV94Shell',doc,f,options);run('applyV94Inputs',doc,f,options);run('applyV94Calendar',doc,f,options);run('applyV94Layout',doc,f,options);
 const root=doc.documentElement;
 Object.assign(row,{appRole:root.dataset.v91AppRole||null,appKit:root.dataset.v91AppKit||null,browserRole:root.dataset.v91BrowserRole||null,
   browserKit:root.dataset.v91BrowserConcept||null,palette:root.dataset.v91Palette,actionGroups:doc.querySelectorAll('.v91-action-group').length,
   wrapperCount:doc.querySelectorAll('.v91-table-scroll').length,geometryReadCount:doc.geometryReads});
 const nodes=doc.querySelectorAll('[class*="v91"],[data-v91]');
 row.addedNodeClasses=[...new Set(nodes.flatMap(n=>[...n.classList].filter(c=>c.startsWith('v91-'))))];
 const ids=new Set(),duplicates=[],broken=[];
 for(const e of doc.querySelectorAll('[id]')){if(ids.has(e.id))duplicates.push(e.id);ids.add(e.id);}
 for(const e of doc.querySelectorAll('[aria-controls],[aria-labelledby],[aria-describedby],label[for]'))for(const attr of ['aria-controls','aria-labelledby','aria-describedby','for']){
   for(const id of(e.getAttribute(attr)||'').split(/\s+/).filter(Boolean))if(!ids.has(id))broken.push({attr,id,node:e.localName,cls:e.className});
 }
 row.duplicateIds=duplicates;row.brokenRefs=broken;row.v92BrandRule=root.dataset.v92BrandRule;row.brandMarks=doc.querySelectorAll('[data-v92-brand]').length;row.artAssets=[...new Set(doc.querySelectorAll('[data-v92-art]').map(e=>e.getAttribute('data-v92-art')))];row.newFeature=Boolean(f.v92New);
 row.nav=doc.querySelectorAll('nav[class*="v91"],[role="navigation"][class*="v91"]').map(n=>({cls:n.className,label:token(n),items:n.querySelectorAll('a,button').map(x=>({label:token(x),target:x.getAttribute('data-deck-target')||x.getAttribute('data-v8-target')||x.getAttribute('href'),current:x.getAttribute('aria-current')}))}));
 Object.assign(row,inspectMounted(doc,f,routeAPI));
 if(process.env.STRUCTURAL_REPEAT){
  const before=hash(doc.body.innerHTML);
  for(const [k,m] of [['warm-paper','day'],['catppuccin-latte','day'],['warm-graphite','night'],['warm-graphite-oled','night'],['catppuccin-latte-dark','night'],['catppuccin-latte-dark-oled','night'],[appearance.palette,appearance.mode]]){
    run('applyV91Foundation',doc,f,{mode:m,palette:k});
    if(root.dataset.v91Palette!==k||root.dataset.v91Mode!==m)errors.push({step:'palette',error:k+' did not apply'});
  }
  run('refineV91Content',doc,f,options);run('applyV91AppShell',doc,f,options);run('refineV91Browser',doc,f,options);
  run('applyV92Goals',doc,f,options);run('applyV92Mindfulness',doc,f,options);run('applyV92Visuals',doc,f);run('applyV92Integration',doc,f,options);
 run('applyV93Shell',doc,f,options);run('applyV93Forms',doc,f,options);run('applyV93MoneyGoals',doc,f,options);run('applyV93Browser',doc,f,options);run('applyV93Alignment',doc,f,options);
 run('applyV94Shell',doc,f,options);run('applyV94Inputs',doc,f,options);run('applyV94Calendar',doc,f,options);run('applyV94Layout',doc,f,options);
  row.stableRepeatedMount=before===hash(doc.body.innerHTML);
 }
 if(cssIndex){
  const meta=doc.createElement('meta');meta.setAttribute('charset','utf-8');doc.head.prepend(meta);
  const vp=doc.createElement('meta');vp.name='viewport';vp.setAttribute('content','width=device-width,initial-scale=1');doc.head.append(vp);
  const title=doc.createElement('title');title.textContent=f.title+' · '+f.device+' · '+mode;doc.head.append(title);
  for(const sheet of cssIndex[f.id]){const link=doc.createElement('link');link.setAttribute('rel','stylesheet');link.setAttribute('href','../styles/'+sheet);doc.head.append(link);}
  // Detached geometry is zero. Omit these transient measurement properties so
  // the bundled responsive stylesheet retains its authored fallback values.
  for(const node of doc.querySelectorAll('[style*="--v8-"]')){
    for(const key of ['--v8-shell-clearance','--v8-reader-header-height','--v8-shell-title-height'])if(node.style.getPropertyValue(key)==='0px')node.style.removeProperty(key);
  }
 }
 // Root theme metadata can exceed the 1024-byte encoding sniff window. A
 // UTF-8 BOM keeps standalone local frame files unambiguous before that root.
 if(process.env.STRUCTURAL_HTML_DIR){const htmlDir=process.env.STRUCTURAL_HTML_DIR;fs.mkdirSync(htmlDir,{recursive:true});fs.writeFileSync(path.join(htmlDir,f.id+'.html'),'\uFEFF<!doctype html>\n'+doc.documentElement.outerHTML);}
 results.push(row);
}
finish();
fs.writeFileSync(out,JSON.stringify({source:'lxml parsed source with Sizzle selector adapter',layout:false,mode,palette:appearance.palette,muted:appearance.muted,integratedDeckSha256:release?.sha256||null,cases:results},null,1));
const kinds={};for(const r of results)for(const e of r.errors){const k=e.step+': '+e.error;kinds[k]=(kinds[k]||0)+1;}
console.log(JSON.stringify({frames:results.length,failed:results.filter(r=>r.errors.length).length,errors:kinds},null,1));
