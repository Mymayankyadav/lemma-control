const fs=require('node:fs'), vm=require('node:vm'), A=require('node:assert/strict');
const file=fs.readFileSync(process.argv[2]||'lemma-design-review-v9.1.html','utf8');
const source=file.slice(file.lastIndexOf('<script>')+8);
function fn(name) {
  const match=source.match(new RegExp('^ function '+name+'\\([^\\n]*?\\)\\s*\\{(?:[^\\n]*(?:\\}\\s*$)|[^\\n]*\\n[\\s\\S]*?^ \\})','m'));
  if(!match)throw new Error(name);return match[0];
}
function events(first,last) {
  const start=source.indexOf(first), end=source.indexOf(last,start);
  A.ok(start>=0&&end>start);return source.slice(start,end);
}
const nodes=new Map(), cls=()=>{const used=new Set();return{contains:x=>used.has(x),toggle(k,v){if(v)used.add(k);else used.delete(k)}}};
const document={body:{classList:cls()},documentElement:{classList:cls()},querySelector(sel){if(sel==='.main-shell')return $('main-shell');if(sel==='dialog[open]')return [...nodes.values()].find(n=>n.open);}};
function $(id){
 if(!nodes.has(id)){
   const attrs=new Map(),events=new Map();
   nodes.set(id,{id,attrs,data:{},dataset:{},classList:cls(),open:false,setAttribute(k,v){attrs.set(k,v)},removeAttribute(k){attrs.delete(k)},getAttribute(k){return attrs.get(k)},focus(){document.activeElement=this},getClientRects(){return [{}]},addEventListener(k,v){events.set(k,v)},click(){return events.get('click')?.()},showModal(){this.open=true;this.opener=document.activeElement;this.focus();},close(){this.open=false;this.opener?.focus();},querySelectorAll(){if(id==='sidebar')return [$('close-nav'),$('last-sidebar-link')];return[];}});
 }return nodes.get(id);
}
const state={view:'review',active:'money-overview-phone',version:'after',compare:false,zoom:'1.5'}, activePairs=new Map([['money-overview-phone','money-overview-phone']]);
const ctx={$, document,state,pairs:activePairs,innerWidth:1440,scalePanes(){},updateNotes(){},showError(e){throw e},open(id,opts){ctx.opened={id,opts};state.compare=opts.compare;return Promise.resolve();},searchResults(){},changeZoom(s){state.zoom=s;}};
vm.createContext(ctx);
const js=['dialogOpen','setMenu','toggleFocus','toggleNotes','openSearch','shortcut','stepReviewZoom'].map(fn);
js.push(events("$('review-menu').addEventListener", "$('browser-fullscreen').addEventListener"));
js.push(events("$('toggle-notes').addEventListener", "$('close-notes').addEventListener"));
vm.runInContext(js.join('\n'),ctx);
function key(k,shift=false,ctrl=false){
 const event={key:k,shiftKey:shift,ctrlKey:ctrl,target:{closest:()=>null},preventDefault(){this.defaultPrevented=true}};
 ctx.shortcut(event);
}
for(const width of [320,393,561,844,1440]){
 ctx.innerWidth=width;state.focus=false;state.notes=false;
 $('review-menu').click();A.equal(document.activeElement.id,'close-nav');A.equal($('sidebar').getAttribute('aria-modal'),'true');A.equal($('main-shell').inert,true);
 key('Tab',true);A.equal(document.activeElement.id,'last-sidebar-link');key('Tab');A.equal(document.activeElement.id,'close-nav');key('Escape');A.equal(document.activeElement.id,'review-menu');A.equal($('sidebar').inert,true);A.equal($('main-shell').inert,false);
 $('display-options').focus();$('display-options').click();A.equal($('display-dialog').open,true);key('Escape');A.equal($('display-dialog').open,false);A.equal(document.activeElement.id,'display-options');
 $('display-options').click();$('toggle-notes').click();A.equal($('display-dialog').open,false);A.equal(state.notes,true);A.equal(document.activeElement.id,'notes-title');key('Escape');A.equal(document.activeElement.id,'display-options');
 ctx.toggleFocus();A.equal(document.activeElement.id,'exit-focus');$('exit-focus').click();A.equal(document.activeElement.id,'focus-review');
 $('review-search').click();A.equal(document.activeElement.id,'global-query');key('Escape');A.equal($('search-dialog').open,false);
 for(const keyName of ['a','b','c']){ctx.opened=null;key(keyName);A.equal(ctx.opened,null);}
 ctx.navigate = name=>{ctx.destination=name;}; ctx.turn=x=>{ctx.step=x;};key('[');A.equal(ctx.step,-1);key(']');A.equal(ctx.step,1);key('f');A.equal(state.focus,true);key('Escape');A.equal(state.focus,false);key('Escape');A.equal(ctx.destination,'catalog');
 $('review-stage').dataset.scale='0.71';key('+');A.equal(state.zoom,'0.75');key('-');A.equal(state.zoom,'0.67');key('0');A.equal(state.zoom,'fit');
}
console.log('Passed production event-handler and focus-state fixtures at 320, 393, 561, 844 and 1440 px widths.');
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify({deckSha256:require('node:crypto').createHash('sha256').update(file).digest('hex'),widths:[320,393,561,844,1440],checks:['Menu focus trap','Modal open and close','Escape return focus','Notes focus','Focus view','Previous and next shortcuts','Zoom shortcuts'],method:'Extracted production event handlers and focus-state fixtures; no browser geometry',failures:[]},null,2)+'\n');
