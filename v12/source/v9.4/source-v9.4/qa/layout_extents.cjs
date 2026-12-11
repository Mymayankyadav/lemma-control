/** Independent vertical-hitbox and signed-margin extent checks. Local extension
 * is only promoted to a viewport incident with a determinate horizontal origin. */
const fs = require('node:fs');
const readline = require('node:readline');
const {cascade} = require('./layout_cascade.cjs');
const {lengthResolver} = require('./layout_geometry.cjs');
const [directory, target] = process.argv.slice(2);
const output = fs.createWriteStream(target);
const round = n => Number.isFinite(n) ? Math.round(n*100)/100 : null;
const elementName = n => n.t + (n.a.class ? '.' + n.a.class.trim().split(/\s+/).join('.') : '');
const interactive = n => ['button','input','textarea','select','summary'].includes(n.t)
  || (n.t==='a' && n.a.href!==undefined)
  || /^(?:button|tab|link|textbox|menuitem|checkbox|radio|switch)$/.test(n.a.role||'');
function scan(f, mode, raw) {
  const c = cascade(f,mode,raw,directory);
  const g = lengthResolver(c,f);
  c.resolveContainers(g);
  const counted = {verticalControls:0,negativeMargins:0,negativeMarginKnownOrigin:0,absInteractive:0};
  const risks = [], overhangs = [];
  const css = (n,k) => g.v(n,k);
  const px = (n,k,basis) => g.g(n,k,basis);
  function isPositioned(n) {
    return ['relative','absolute','fixed','sticky'].includes(css(n,'position')) || (css(n,'transform') && css(n,'transform')!=='none');
  }
  function containingBlock(n) {
    if (css(n,'position')==='fixed') return c.root;
    let p=n.p;
    while(p && p.p && !isPositioned(p)) p=p.p;
    return p || c.root;
  }
  function xOrigin(n) {
    if (n._xOrigin!==undefined) return n._xOrigin;
    return n._xOrigin=readOrigin(n);
  }
  function readOrigin(n) {
    if (!n.p || n.t==='html') return 0;
    const position=css(n,'position'), transform=css(n,'transform');
    if (transform && transform!=='none') return null;
    if (!g.capacity(n).exact) return null;
    let p=n.p;
    if (position==='absolute'||position==='fixed') p=containingBlock(n);
    const outer=xOrigin(p);
    if (outer===null) return null;
    const box=g.capacity(n), parent=g.capacity(p);
    const padding=px(p,'padding-left',parent.cap)||0;
    const parentX=outer+g.bd(p,'left')+padding;
    const margin=px(n,'margin-left',box.cap)||0;
    if (position==='absolute'||position==='fixed') {
      const left=px(n,'left',box.cap), right=px(n,'right',box.cap);
      if (left!==null) return outer+g.bd(p,'left')+left+margin;
      if (right!==null) return outer+parent.outer-g.bd(p,'right')-right-box.outer;
      return null;
    }
    const display=css(p,'display')||'block';
    if (display.includes('grid')) {
      const tracks=g.trackPx(css(p,'grid-template-columns'),parent.inner,p);
      if (!tracks || tracks.length!==1) return null;
    }
    if (display.includes('flex') && !String(css(p,'flex-direction')||'row').startsWith('column')) return null;
    if (css(n,'float') && css(n,'float')!=='none') return null;
    if (css(n,'margin-left')==='auto' && css(n,'margin-right')==='auto') return parentX+(parent.inner-box.outer)/2;
    if (css(n,'margin-left')==='auto') return parentX+parent.inner-box.outer-(px(n,'margin-right',box.cap)||0);
    return parentX+margin+(position==='relative'?(px(n,'left',box.cap)||0)-(px(n,'right',box.cap)||0):0);
  }
  for (const n of c.nodes) {
    if (!n.p || ['g','path','rect','circle','line','polyline','stop','ellipse','clippath','mask','defs','script','style'].includes(n.t) || g.hidden(n)) continue;
    const position=css(n,'position');
    if (interactive(n)) {
      counted.verticalControls++;
      const abs=position==='absolute'||position==='fixed';
      if(abs) counted.absInteractive++;
      const owner=abs?containingBlock(n):n.p;
      const rawOwner=abs?g.blockBasis(n):px(owner,'height',f.h);
      const ownerMin=px(owner,'min-height',f.h);
      const ownerMax=px(owner,'max-height',f.h);
      const parentH=rawOwner===null?null:Math.max(ownerMin||0,Math.min(rawOwner,ownerMax??Infinity));
      const childMin=px(n,'min-height',parentH),declaredH=px(n,'height',parentH);
      const isFlexColumn=(css(owner,'display')||'').includes('flex')&&String(css(owner,'flex-direction')||'row').startsWith('column');
      const fixedChild=isFlexColumn&&css(n,'flex-shrink')!=='0'?null:declaredH;
      if (parentH!==null && (childMin!==null||fixedChild!==null)) {
        const e=g.emb(owner,g.capacity(owner).cap);
        const borderBox=css(owner,'box-sizing')==='border-box';
        const contentH=abs?parentH:Math.max(0,parentH-(borderBox?e.padY+e.borderY:0));
        const borderH=abs?parentH:parentH+(borderBox?0:e.padY+e.borderY);
        const h=Math.max(childMin||0,fixedChild||0);
        let y=null;
        const top=abs?px(n,'top',parentH):null,bottom=abs?px(n,'bottom',parentH):null;
        const mTop=px(n,'margin-top',g.capacity(n).cap)||0;
        const mBottom=px(n,'margin-bottom',g.capacity(n).cap)||0;
        if(abs){
          if(top!==null)y=top+mTop;
          else if(bottom!==null)y=parentH-bottom-h-mBottom;
          const transform=css(n,'transform');
          if(transform&&transform!=='none'){
            const ty=transform.match(/^translateY\(([-.\d]+%|[-.\d]+px)\)$/i);
            if(ty&&y!==null)y+=g.len(n,ty[1],h);
            else y=null;
          }
        }else{
          const align=css(n,'align-self')||css(owner,'align-items');
          const layout=css(owner,'display')||'block';
          const singleRow=(layout.includes('flex')&&!isFlexColumn&&css(owner,'flex-wrap')!=='wrap')
            ||(layout.includes('grid')&&owner.c.every(q=>q===n||!interactive(q)));
          if(singleRow && align==='center'){
            const leading=(px(owner,'padding-top',g.capacity(owner).cap)||0)+g.bd(owner,'top');
            y=leading+(contentH-h+mTop-mBottom)/2;
          }else if(singleRow&&['start','flex-start'].includes(align)){
            y=(px(owner,'padding-top',g.capacity(owner).cap)||0)+g.bd(owner,'top')+mTop;
          }
        }
        const actualCross=y!==null&&(y<-.75||y+h>borderH+.75);
        if(actualCross||h>borderH+.75){
          risks.push({type:'control-height-crosses-owner',node:elementName(n),owner:elementName(owner),
            name:n.a['aria-label']||n.a.title||n.text.trim(),h:round(h),ownerH:round(borderH),ownerContentH:round(contentH),
            controlY:round(y),controlEnd:round(y===null?null:y+h),top:round(top),bottom:round(bottom),
            pos:position||'static',overflow:css(owner,'overflow-y')||'visible',source:c.style(n)['min-height']?.s||c.style(n).height?.s});
        }
      }
    }
    const box=g.capacity(n),mL=px(n,'margin-left',box.cap)||0,mR=px(n,'margin-right',box.cap)||0;
    if (mL<-.5||mR<-.5) {
      counted.negativeMargins++;
      const x=xOrigin(n);if(x===null) continue;
      counted.negativeMarginKnownOrigin++;
      if (x<-.75||x+box.outer>f.w+.75) overhangs.push({node:elementName(n),x:round(x),right:round(x+box.outer),
          leftMargin:round(mL),rightMargin:round(mR),width:round(box.outer),owner:elementName(n.p),position:position||'static'});
    }
  }
  return {id:f.id,mode,device:f.device,...counted,risks,overhangs};
}
(async()=>{
  for await (const line of readline.createInterface({input:process.stdin,crlfDelay:Infinity})) {
    if(!line) continue;
    const [f,m,raw]=JSON.parse(line);
    output.write(JSON.stringify(scan(f,m,raw))+'\n');
  }
  output.end();
})().catch(err=>{console.error(err);process.exitCode=1;});
