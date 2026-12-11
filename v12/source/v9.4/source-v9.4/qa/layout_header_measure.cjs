/** Extract an unwrapped one-row width expression. Python shapes its text leaves
 * with the font binaries actually shipped in the frame's fonts.css. */
const fs=require('node:fs'),readline=require('node:readline');
const {cascade}=require('./layout_cascade.cjs'),{lengthResolver}=require('./layout_geometry.cjs');
const [root,out]=process.argv.slice(2),rows=[];
const rnd=v=>typeof v==='number'?Math.round(v*1000)/1000:null;
const source=n=>n.t+(n.a.class?'.'+n.a.class.trim().split(/\s+/).join('.'):'');
function rowFor(f,mode,raw,w){
 const frame={...f,w},c=cascade(frame,mode,raw,root),g=lengthResolver(c,frame),{v,g:px,capacity,hidden}=g;
 c.resolveContainers(g);
 function inherit(n,k,fallback){
   for(let x=n;x;x=x.p){const val=v(x,k);if(val&&val!=='inherit'&&val!=='unset')return g.expandCustom(x,val);}
   return fallback;
 }
 function width(n,parentW){
   const own=v(n,'display')||'block';
   if(g.suppressedTree(n)||['absolute','fixed'].includes(v(n,'position'))||n.classes.has('v7-sr-only'))return null;
   const form=source(n),box=g.emb(n,parentW),border=box.border,extra=border+box.pad+box.margin;
   let fixed=px(n,'width',parentW);if(n.t!=='svg'&&/^(100%|auto|fit-content|max-content)$/.test(v(n,'width')||''))fixed=null;
   const min=px(n,'min-width',parentW)||0;
   if(fixed!==null){
     const total=Math.max(fixed,min)+(v(n,'box-sizing')==='content-box'?border+box.pad:0)+box.margin;
     return {form,fixed:rnd(total),text:n.a['aria-label']||n.a.title||null};
   }
   const children=n.c.map(q=>width(q,parentW)).filter(Boolean);
   const txt=n.text.replace(/\s+/g,' ').trim();
   if(txt){
     let font=g.font(n),family=inherit(n,'font-family','system-ui'),weight=inherit(n,'font-weight','400');
     const spacing=g.len(n,inherit(n,'letter-spacing','0'))||0;
     children.unshift({form:'text',text:txt,font:rnd(font),weight,family,spacing});
   }
   const horizontal=(own.includes('flex')&&!String(v(n,'flex-direction')||'row').startsWith('column'))||own.startsWith('inline')||children.length===1;
   const gap=px(n,'column-gap',parentW)||0;
   return {form,op:horizontal?'sum':'max',children,extra:rnd(extra),min:rnd(min+box.margin),gaps:rnd(horizontal?gap*Math.max(0,children.length-1):0),canEllipsize:v(n,'text-overflow')==='ellipsis'};
 }
 let hs=c.nodes.filter(n=>n.classes.has('v7-hub-row')||n.classes.has('v7-detail-header')||n.classes.has('v7-immersive-header'));
 hs=hs.filter(n=>!hidden(n)&&(n.desc().some(q=>q.classes.has('v7-count-badge')&&!hidden(q))||f.family==='pad'||f.family==='pad-library'));
 for(const n of hs){
   const rowWidth=capacity(n).inner;
   const parts=n.c.map(q=>width(q,rowWidth)).filter(Boolean),gap=px(n,'column-gap',rowWidth)||0;
   rows.push({id:f.id,family:f.family,mode,device:f.device,viewport:w,row:source(n),rowWidth:rnd(rowWidth),rowGap:rnd(gap),rowGapTotal:rnd(gap*Math.max(0,parts.length-1)),wrap:v(n,'flex-wrap')||'nowrap',parts});
 }
}
(async()=>{for await(const line of readline.createInterface({input:process.stdin,crlfDelay:Infinity})){
 if(!line)continue;const [f,m,raw]=JSON.parse(line);
 const phoneWidths = (process.env.LAYOUT_HEADER_WIDTHS || '320,360,390').split(',').map(Number);
 for(const w of f.device==='phone'?phoneWidths:[f.w])rowFor(f,m,raw,w);
}
fs.writeFileSync(out,JSON.stringify(rows));console.log('Extracted '+rows.length+' header budgets');
})().catch(e=>{console.error(e);process.exitCode=1});
