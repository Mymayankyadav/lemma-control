/** Audit mounted exports in natural catalogue order, with semantic boundaries
 * checked against each frame's linked cascade. Read layout_collect.py NDJSON
 * from stdin. Results are declared source constraints, except in screenshot QA.
 */
const fs=require('node:fs'),path=require('node:path'),readline=require('node:readline');
const {cascade,unknownSelectors,unsupportedRules}=require('./layout_cascade.cjs');
const {lengthResolver}=require('./layout_geometry.cjs');
const [dir,out]=process.argv.slice(2);
if(!dir||!out)throw Error('Usage: python layout_collect.py FRAMES | node layout_frames.cjs FRAMES OUTPUT.ndjson');
const output=fs.createWriteStream(out);
const R=n=>n===null||n===undefined?null:Math.round(n*100)/100;
const tag=n=>n.t+(n.a.class?'.'+n.a.class.trim().split(/\s+/).join('.'):'')+(n.a.role?'[role='+n.a.role+']':'');
const has=(n,re)=>[...n.classes].some(t=>re.test(t));
const closest=(n,fn)=>{for(let x=n;x;x=x.p)if(fn(x))return x;return null;};
const within=(n,x)=>!!closest(n,a=>a===x);
const aRole=n=>['button','summary'].includes(n.t)||n.t==='a'&&'href'in n.a||/^(button|link|tab|menuitem|switch|checkbox|radio|option|combobox)$/.test(n.a.role||'');
const field=n=>['textarea','select'].includes(n.t)||n.t==='input'&&!/^(hidden|radio|checkbox|range|file|button|submit|reset|image|color)$/.test(n.a.type||'text')||n.a.role==='textbox'||n.a.contenteditable==='true';
const primaryHead=n=>n.classes.has('v93-appbar')||has(n,/^(?:v9[1234]-one-row|v91-context-header|v7-hub-bar|v7-detail-header|v7-immersive-header|v7-atlas-bar|v7-welcome-head|local-pad-page-header|apphdr|lbar|br-full-top|br-desktop-chrome|br-mobile-chrome|br-chrome|pr-topbar|mn-topbar|cp-top|v9[14]-browser-pagebar|v94-cal(?:endar)?-header)$/);
const surface=n=>n.t==='form'||has(n,/(?:^|[-_])(?:composer|search|field|input|editor)(?:[-_]|$)/)||n.a['data-v93-form']!==undefined;
function audit(f,mode,raw){
 const c=cascade(f,mode,raw,dir),g=lengthResolver(c,f);
 c.resolveContainers(g);
 const {v,g:px,capacity,hidden,bd,emb}=g;
 const s=n=>c.style(n);
 const props=(n,keys)=>Object.fromEntries(keys.filter(k=>s(n)[k]).map(k=>[k,[s(n)[k].v,s(n)[k].s,s(n)[k].source]]));
 const upper=n=>capacity(n).inner;
 const attrText=n=>n.a['aria-label']||n.a.title||n.a['data-placeholder']||n.text.trim().slice(0,60);
 const key=n=>[n.t,n.a.class||'',n.a.role||''].join('|');
 const risks=[],reserves=[],counts={visibleSVG:0,actionSVG:0,artSVG:0,visibleFields:0,semanticHeaders:0,scrollContainers:0,gridOrFlex:0};
 const artwork=[],SVGs=[],fields=[],headers=[],footers=[],scroll=[],flexIssues=[],main=[];
 const grouped=new Map();
 function risk(kind,n,detail){
   const k=kind+' '+key(n)+' '+JSON.stringify(detail);if(grouped.has(k)){grouped.get(k).count++;return;}
   const item={kind,n:tag(n),...detail,count:1};grouped.set(k,item);risks.push(item);
 }
 function band(n){
   const cap=capacity(n),hv=px(n,'height',f.h),min=px(n,'min-height',f.h);
   return {node:tag(n),w:R(cap.outer),wExact:cap.exact,h:R(hv),hMin:R(min),
     position:v(n,'position')||'static',top:R(px(n,'top',f.h)),bottom:R(px(n,'bottom',f.h)),overflow:v(n,'overflow-y')||'visible'};
 }
 const structural=n=>!['meta','link','script','style','title','head','defs','desc','symbol','g','path','use','ellipse','line','polyline','rect','polygon','mask','circle','clippath','pattern','stop','lineargradient','radialgradient','filter','text','tspan','image','clipPath','marker','fecomponenttransfer','fegaussianblur','feoffset'].includes(n.t);
 const visible=c.nodes.filter(n=>structural(n)&&!hidden(n));
 const topNav=visible.filter(n=>primaryHead(n)&&!closest(n.p,x=>primaryHead(x)));
 for(const n of topNav){headers.push(band(n));counts.semanticHeaders++;}
 const dock=visible.find(n=>n.classes.has('v91-workspace')&&c.root.a['data-v91-workspace']==='dock');
 const rail=visible.find(n=>n.classes.has('v91-workspace-rail')&&c.root.a['data-v91-workspace']==='rail');
 const status=visible.find(n=>n.classes.has('v91-app-status')||'data-v91-status' in n.a||n.classes.has('statusbar'));
 const gesture=visible.find(n=>n.classes.has('v91-app-gesture')||'data-v91-browser-gesture' in n.a||n.classes.has('gesture'));
 for(const n of visible){
   if(n.t==='main'||n.a.role==='main')main.push(band(n));
   const pos=v(n,'position'),overflow=v(n,'overflow-y'),display=v(n,'display')||'';
   if(overflow==='auto'||overflow==='scroll'){counts.scrollContainers++;scroll.push({...band(n),maxH:R(px(n,'max-height',f.h))});}
   if(n.t==='footer'||n===dock||n.a['data-v91-browser-chrome']==='phone'||has(n,/^(?:v7-(?:review-dock|path-bar|learn-bar|sheet-footer|focus-bottom|cd-footer)|v91-context-footer|br-mobile-chrome|pr-footer|keyboard-composer|mn-bottom|cp-footer|v94-[\w-]*composer)$/)){
     footers.push(band(n));
   }
   if(pos==='fixed'&&n!==status&&n!==gesture&&(px(n,'bottom',f.h)!==null||px(n,'top',f.h)!==null)){
      if(n!==dock&&!has(n,/ground|scrim|overlay|underlay|backdrop/)&&!['html','body'].includes(n.t))reserves.push(band(n));
   }
   if(n.t==='svg'){
     counts.visibleSVG++;
     const dims=g.dimensions(n),vb=(n.a.viewBox||n.a.viewbox||'').trim().split(/[ ,]+/).map(Number),owner=closest(n.p,aRole);
     const plate=closest(n,x=>has(x,/underprint|(?:^|[-_])(?:art|plate|illustration)(?:[-_]|$)|brand-mark|workspace-ground|deck-lemma-ground|v7-emblem|v7-path-node/))||n.a['data-v92-art'];
     const micro=vb.length===4&&vb[2]<=40&&vb[3]<=40;
     if(owner&&micro){
       counts.actionSVG++;
       const item={owner:tag(owner),plate:!!plate,w:R(dims.w),h:R(dims.h),sx:s(n).width?.s||'',sy:s(n).height?.s||'',view:vb.slice(2).join('×')};
       if(dims.w===null&&dims.h===null)risk('action-icon-without-declared-dimensions',n,{owner:tag(owner),label:attrText(owner),source:props(n,['width','height','max-width','max-height'])});
       if((dims.w>32||dims.h>32)&&!(s(n).width?.v==='100%'&&!capacity(n).exact))risk('large-action-icon',n,{...item,label:attrText(owner)});
       const ow=g.g(owner,'width',capacity(owner).cap),oh=g.g(owner,'height',f.h);
       if((Number.isFinite(ow)&&Number.isFinite(dims.w)&&dims.w>ow+1)||(Number.isFinite(oh)&&Number.isFinite(dims.h)&&dims.h>oh+1)){
         risk('glyph-larger-than-explicit-control',n,{...item,ownerExplicitW:R(ow),ownerExplicitH:R(oh)});
       }
       SVGs.push(item);
     }else if(plate||(vb.length===4&&(vb[2]>40||vb[3]>40))){
       if(n.classes.has('deck-lemma-ground')||closest(n,x=>x.classes.has('deck-quiet-ground')))continue;
       counts.artSVG++;
       const p=n.p;
       const item={owner:tag(p),w:R(dims.w),h:R(dims.h),source:s(n).width?.s||null,parentW:R(capacity(p).inner),widthExact:capacity(p).exact,
         type:n.a['data-v92-art']||n.a['data-v93-art']||n.a['data-v94-art']||n.a.class||'svg'};
       artwork.push(item);
       if(dims.w===null&&dims.h===null&&g.g(p,'width',capacity(p).cap)===null&&g.g(p,'height',f.h)===null)risk('art-without-axis-size',n,{owner:tag(p),viewbox:vb.join(' ')});
       if(dims.w!==null&&dims.w>capacity(p).inner+1&&!v(n,'float')&&pos!=='absolute'&&!closest(n.p,x=>v(x,'overflow-x')==='auto'||v(x,'overflow-x')==='scroll'))risk('art-exceeds-available-width',n,item);
     }
   }
   if(aRole(n)||field(n)){
     const cap=capacity(n),explicit=px(n,'width',cap.cap),minimum=px(n,'min-width',cap.cap);
     const ext=emb(n,cap.cap),explicitW=explicit===null?null:Math.max(minimum||0,explicit)+(v(n,'box-sizing')==='content-box'?ext.border+ext.pad:0);
     const demand=explicitW===null?minimum:explicitW;
     // Compare only against an independent parent box; for flex rows the
     // deducted sibling minima are already audited as a separate contract.
     if(n.p&&demand!==null&&demand>capacity(n.p).inner+1&&capacity(n.p).exact&&!ext.margin&&!(v(n,'position')==='absolute'||v(n,'position')==='fixed')){
       const scroller=closest(n.p,q=>['scroll','auto'].includes(v(q,'overflow-x')));
       risk('control-wider-than-parent-box',n,{owner:tag(n.p),parentW:R(capacity(n.p).inner),required:R(demand),horizontalScroller:scroller?tag(scroller):null});
     }
   }
   if(field(n)){
     counts.visibleFields++;
     const cp=capacity(n),e=emb(n,cp.cap),mx=px(n,'margin-left',cp.cap)||0,right=px(n,'margin-right',cp.cap)||0;
     const nEdge=bd(n,'left')>0||bd(n,'right')>0;
     const ancestorSurface=closest(n.p,q=>surface(q)&&(bd(q,'left')>0||bd(q,'right')>0));
     const owner=closest(n.p,surface),width=v(n,'width'),ref=owner||n.p;
     const item={kind:n.a.type||n.a.role||n.t,node:tag(n),owner:tag(ref),w:R(cp.outer),cap:R(cp.cap),marginL:R(mx),marginR:R(right),borderL:bd(n,'left'),borderR:bd(n,'right'),outerBorder:ancestorSurface?tag(ancestorSurface):null,
       widthRule:s(n).width?.s||null,withinline:e.pad,nested:!!(ancestorSurface&&nEdge),h:R(px(n,'height',f.h)),hMin:R(px(n,'min-height',f.h))};
     fields.push(item);
     if(width&&/^100(?:\.0+)?%$/.test(width)&&mx+right>.5)risk('full-width-field-plus-inline-margins',n,{owner:tag(ref),width,marginL:R(mx),marginR:R(right),widthSource:s(n).width?.s});
     if(width&&/^100(?:\.0+)?%$/.test(width)&&(v(n,'box-sizing')||'content-box')==='content-box'&&e.pad+e.border>.5)risk('full-width-content-box-field',n,{owner:tag(ref),extra:R(e.pad+e.border),widthSource:s(n).width?.s});
     if(ancestorSurface&&nEdge)risk('field-inside-another-bordered-input-surface',n,{owner:tag(ancestorSurface),edgeRule:s(n)['border-left-width']?.s,outerRule:s(ancestorSurface)['border-left-width']?.s});
   }
   if(display.includes('grid')||display.includes('flex')){
     counts.gridOrFlex++;
     if(display.includes('flex')&&!String(v(n,'flex-direction')||'row').startsWith('column')&&v(n,'flex-wrap')!=='wrap'){
       const ch=n.c.filter(q=>structural(q)&&!hidden(q)&&!['absolute','fixed'].includes(v(q,'position')));
       if(ch.length>1&&ch.some(q=>aRole(q)||field(q)||q.t==='svg')){
         const box=capacity(n),gg=px(n,'column-gap',box.inner)||0;
         const min=ch.reduce((sum,q)=>{
           const width=px(q,'width',box.inner),basis=px(q,'flex-basis',box.inner),mw=px(q,'min-width',box.inner)||0,ext=emb(q,box.inner);
           const val=v(q,'flex-shrink')==='0'?basis??width??mw:mw;
           return sum+Math.max(0,mw,val)+(v(q,'box-sizing')==='content-box'?ext.pad+ext.border:0)+ext.margin;
         },gg*(ch.length-1));
         // A containing block's max width is an upper bound even where other
         // flexible siblings have intrinsic sizes that remain undetermined.
         if(min>box.inner+1&&min>24){
           const item={budget:R(box.inner),required:R(min),exact:box.exact,overflow:v(n,'overflow-x')||'visible',children:ch.map(tag).join(' + ')};
           flexIssues.push(item);risk('nonwrapping-controls-exceed-track-budget',n,item);
         }
       }
     }
   }
 }
 if(topNav.length>1){
   const appHeaders=topNav.filter(x=>!has(x,/v91-browser-pagebar|br-desktop-chrome|br-mobile-chrome|v91-browser-toolbar/));
   if(appHeaders.length>1)risk('multiple-visible-app-header-candidates',appHeaders[0],{heads:appHeaders.map(tag)});
 }
 const statusH=status?px(status,'height',f.h):0,gestureH=gesture?px(gesture,'height',f.h):0;
 const context=visible.find(n=>n.classes.has('v91-context-viewport'));
 const browserChrome=visible.find(n=>n.a['data-v91-browser-chrome']==='phone');
 const browserRail=visible.find(n=>n.classes.has('br-rail'));
 const tabstrip=visible.find(n=>n.classes.has('v91-browser-tabstrip'));
 const keyboard=visible.find(n=>n.classes.has('kbd'));
 const driveBand=visible.find(n=>'data-v91-drive-band' in n.a);
 const overlays=visible.filter(n=>n.t==='dialog'&&'open' in n.a||n.a.role==='dialog'||n.a['aria-modal']==='true'||has(n,/^(pr-overlay|br-overlay)$/));
 const rails=rail||browserRail;
 let bottom=gestureH||0;
 let bottomSource=gesture?'gesture':'none';
 const dockMode=c.root.a['data-v91-workspace']==='dock';
 if(dockMode){bottom=g.len(c.root,'var(--v91-dock-space)',f.h)??bottom;bottomSource='workspace dock allocation';}
 if(context){bottom=px(context,'bottom',f.h)??bottom;bottomSource='context viewport inset';}
 if(browserChrome){bottom=Math.max(bottom,px(browserChrome,'height',f.h)||0);bottomSource='phone browser controls including safe inset';}
 if(keyboard){
   const keyH=px(keyboard,'height',f.h),keyBottom=px(keyboard,'bottom',f.h)||0;
   if(keyH!==null&&keyH+keyBottom>bottom){bottom=keyH+keyBottom;bottomSource='keyboard';}
 }
 const railW=rails?capacity(rails).outer:0;
 const header=topNav[0],headerMin=header?px(header,'min-height',f.h):0;
 let headerH=header?px(header,'height',f.h):0;
 let headerHeightBasis=headerH===null?'intrinsic':header?'declared':'no registered outer header';
 if(header&&headerH===null){
   const children=header.c.filter(x=>!hidden(x)&&!['absolute','fixed'].includes(v(x,'position')));
   if(children.length===1&&px(children[0],'height',f.h)!==null){
     const child=children[0],e=emb(header,capacity(header).cap);
     headerH=px(child,'height',f.h)+e.padY+e.borderY+(px(child,'margin-top',capacity(header).cap)||0)+(px(child,'margin-bottom',capacity(header).cap)||0);
     headerHeightBasis='one definite child + header padding and borders';
   }
 }
 const rootRole=c.root.a['data-v91-app-role']||c.root.a['data-v91-browser-role']||'unclassified';
 let tabH=0;if(tabstrip)tabH=px(tabstrip,'height',f.h)??(v(tabstrip,'flex-shrink')==='0'?px(tabstrip,'flex-basis',f.h):null);
 const driveMin=driveBand?(px(driveBand,'min-height',f.h)||0):0;
 const availableH=Number.isFinite(statusH)&&Number.isFinite(bottom)?f.h-statusH-bottom:null;
 let belowHead=availableH!==null&&headerH!==null&&tabH!==null?availableH-headerH-tabH-driveMin:null;
 if(topNav.length>1)belowHead=null;
 const overlayBounds=overlays.map(n=>({...band(n),maxH:R(px(n,'max-height',f.h)),modal:n.t==='dialog'?'open native dialog':n.a.role||n.a.class}));
 const dockNav=dock&&visible.find(n=>n.classes.has('v91-workspace-nav')&&within(n,dock));
 const dockNavMin=dockNav?px(dockNav,'min-height',f.h):null;
 const dockInset=dock?px(dock,'bottom',f.h):null;
 const reserveGap=dock&&dockNavMin!==null&&dockInset!==null?bottom-dockInset-dockNavMin:null;
 const opticalContent=visible.filter(n=>n.t==='main'||n.a.role==='main'||has(n,/^(?:v91-browser-list-scroll|v91-search-results|web|ntp|v91-context-viewport|br-stage|v94-cal-list)$/));
 const headerBudget=topNav.map(n=>{
   const row=n.c.find(x=>x.classes.has('v7-hub-row'))||n;
   const nav=row.c.find(x=>x.classes.has('v93-toolbar-actions')||x.classes.has('v7-page-actions')||x.classes.has('v93-appbar-actions'));
   if(!nav)return null;
   const controls=nav.c.filter(x=>!hidden(x)&&aRole(x));
   const fixed=controls.map(x=>px(x,'width',upper(nav))??px(x,'min-width',upper(nav)));
   const navGap=px(nav,'column-gap',upper(nav))||0;
   const reserved=fixed.every(Number.isFinite)?fixed.reduce((a,b)=>a+b,0)+navGap*Math.max(0,controls.length-1):null;
   return {row:tag(row),w:R(upper(row)),icons:controls.map(x=>[tag(x),R(px(x,'width',upper(nav))),x.a['aria-label']||x.a.title||'']),actionWidth:R(reserved),rowWrap:v(row,'flex-wrap')||'nowrap',counted:controls.some(x=>x.c.some(q=>q.classes.has('v7-count-badge')))};
 }).filter(Boolean);
 const specific={};
 const card=visible.find(n=>n.classes.has('writing-composer-card')),editor=visible.find(n=>n.classes.has('tutor-answer-editor'));
 if(card&&editor){
   const cb=capacity(card),eb=capacity(editor),field=editor.p,fb=capacity(field);
   const offset=(px(card,'padding-left',cb.cap)||0)+bd(card,'left')+(px(field,'padding-left',fb.cap)||0)+bd(field,'left')+(px(editor,'margin-left',eb.cap)||0);
   const toolbar=visible.find(n=>n.classes.has('tutor-composer-tools'));
   const toolHeights=(toolbar?.desc()||[]).filter(n=>n.t==='button'&&!hidden(n)).map(n=>px(n,'height',f.h)).filter(Number.isFinite);
   const label=field.c.find(n=>n.classes.has('v93-field-label')&&!hidden(n));
   let labelLine=0;
   if(label){const m=v(label,'font')?.match(/([\d.]+)px\s*\/\s*([\d.]+)(px)?/);labelLine=m?(m[3]?Number(m[2]):Number(m[1])*Number(m[2])):null;}
   const editorMin=px(editor,'min-height',f.h), fieldExtras=emb(field,fb.cap), cardExtras=emb(card,cb.cap);
   const toolH=toolHeights.length?Math.max(...toolHeights):null;
   const cardMin=Number.isFinite(labelLine)&&Number.isFinite(editorMin)&&Number.isFinite(toolH)?cardExtras.borderY+cardExtras.padY+fieldExtras.borderY+fieldExtras.padY+labelLine+editorMin+toolH:null;
   const form=closest(card,n=>n.t==='form'),formExtras=form?emb(form,capacity(form).cap):null;
   const formMin=cardMin===null||!formExtras?null:cardMin+formExtras.padY+formExtras.borderY;
   specific.tutor={cardW:R(cb.outer),fieldW:R(fb.inner),editorW:R(eb.outer),innerStart:R(offset),endClearance:R(cb.outer-offset-eb.outer),cardBorder:bd(card,'left'),editorBorder:bd(editor,'left'),labelLine:R(labelLine),editorHMin:R(editorMin),toolbarSingleRowH:R(toolH),cardSingleRowMinH:R(cardMin),formSingleRowMinH:R(formMin),heightDependsOn:'one-line label, empty editor and one tool row; line wrapping and fill can increase the height',widthExact:cb.exact&&eb.exact};
 }
 const empty=visible.find(n=>n.classes.has('v93-empty-home'));
 if(empty){
  const icon=empty.desc().find(n=>n.t==='svg'&&closest(n.p,aRole)),plate=empty.desc().find(n=>n.t==='svg'&&!closest(n.p,aRole));
  if(icon){const dims=g.dimensions(icon),act=closest(icon.p,aRole),plateDim=plate?g.dimensions(plate):{};
   specific.today={cardW:R(capacity(empty).outer),actionW:R(dims.w),actionH:R(dims.h),actionTargetHMin:R(px(act,'min-height',f.h)),artW:R(plateDim.w),artH:R(plateDim.h),actionSelector:s(icon).width?.s||null,artSelector:plate?s(plate).width?.s||null:null};}
 }
 const space = {
   statusH: R(statusH), gestureMarkH: R(gestureH), bottomBand: R(bottom),
   railW: R(railW), usableW: R(f.w-railW), availableH: R(availableH),
   bottomSource, headerHeightBasis, headerH: R(headerH), headerHMin: R(headerMin),
   tabstripH: R(tabH), driveBandHMin: R(driveMin), bodyAfterChromeUpperH: R(belowHead),
   visibleDock: Boolean(dock), dockInset: R(dockInset), dockNavMin: R(dockNavMin),
   dockClearanceAtMin: R(reserveGap)
 };
 space.overlayCount = overlayBounds.length;
 const conditionSummary = {
   applied: [...c.conditionalStats.applicable].sort(),
   unknown: [...c.conditionalStats.unresolved].sort(),
   inapplicable: [...c.conditionalStats.false].sort()
 };
 return {
   id: f.id, section: f.section, family: f.family, mode, device: f.device,
   w: f.w, h: f.h, role: rootRole, sources: c.sources.length, layers: c.layers.length,
   counts, space, main, headers, headerBudget, footers, reserves, scroll, overlayBounds,
   content: opticalContent.map(band), fields, artwork, icons: SVGs, risks, specific,
   containerQueries: conditionSummary
 };
}
(async()=>{
 let count=0;for await(const line of readline.createInterface({input:process.stdin,crlfDelay:Infinity})){
  if(!line)continue;const [f,mode,raw]=JSON.parse(line);
  const row=audit(f,mode,raw);output.write(JSON.stringify(row)+'\n');
  if(++count%150===0)process.stderr.write('Audited '+count+' source states\n');
 }
 output.end();fs.writeFileSync(out+'.conditions.json',JSON.stringify({unknownSelectorPseudos:[...unknownSelectors],unknownAtRules:[...unsupportedRules]},null,2));
 console.log('Wrote '+count+' geometry rows to '+out);
})().catch(e=>{console.error(e);process.exitCode=1;});
