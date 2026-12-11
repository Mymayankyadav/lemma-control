/** Length and explicit width-budget evaluation. Flexible siblings and intrinsic
 * block sizes are tracked as constraints, never synthesized as pixel positions. */
const {split}=require('./layout_cascade.cjs');
const syntax=/(\d*\.?\d+(?:d?v[wh]|s?v[wh]|lv[wh]|rem|em|px|%)?)|(--[\w-]+)|([a-z][\w-]*)|([()+*\/,\-])/gy;
function lengthResolver(ctx,f){
  function custom(n,key){
    for(let x=n;x;x=x.p){const m=ctx.style(x)[key]?.v;if(m!==undefined)return m;}
    return null;
  }
  function len(n,raw,basis=null,seen=new Set()){
    if(raw===undefined||raw===null||raw==='')return null;
    const src=String(raw).replace(/\s/g,'');
    const simple=src.match(/^([+-]?(?:\d*\.)?\d+)(px|rem|d?vw|s?vw|lvw|d?vh|s?vh|lvh|%|em)?$/i);
    if(simple){
      const q=Number(simple[1]),unit=simple[2]||'';
      if(unit==='%')return basis===null?null:q*basis/100;
      if(unit.endsWith('vw'))return q*f.w/100;
      if(unit.endsWith('vh'))return q*f.h/100;
      if(unit==='rem')return q*16;
      if(unit==='em')return q*font(n);
      return q;
    }
    const tokens=[];syntax.lastIndex=0;
    while(syntax.lastIndex<src.length){const m=syntax.exec(src);if(!m)return null;tokens.push(m[0]);}
    let i=0,fail=false;
    function expression(min=0){
      let v=value();
      while(['+','-','*','/'].includes(tokens[i])){
        const op=tokens[i],priority=op==='+'||op==='-'?1:2;if(priority<min)break;i++;const b=expression(priority+1);
        if(v===null||b===null)v=null;
        else v=op==='+'?v+b:op==='-'?v-b:op==='*'?v*b:b===0?null:v/b;
      }
      return v;
    }
    function value(){
      const tok=tokens[i++];if(!tok){fail=true;return null;}
      if(tok==='-'){const x=value();return x===null?null:-x;}
      if(tok==='+')return value();
      if(tok==='('){const v=expression();if(tokens[i++]!==')')fail=true;return v;}
      if(/^\d|^\.\d/.test(tok))return len(n,tok,basis,seen);
      if(tokens[i++]!=='('){fail=true;return null;}
      if(tok==='var'||tok==='env'){
        const name=tokens[i++];let fallback=null;
        if(tokens[i]===','){i++;fallback=expression();}
        if(tokens[i++]!==')'){fail=true;return null;}
        if(tok==='env')return /^safe-area-inset-(top|bottom|left|right)$/.test(name)?0:fallback;
        if(seen.has(name))return fallback;
        const raw=custom(n,name);return raw===null?fallback:len(n,raw,basis,new Set([...seen,name]));
      }
      const vals=[expression()];while(tokens[i]===','){i++;vals.push(expression());}
      if(tokens[i++]!==')')fail=true;
      if(vals.includes(null))return null;
      if(tok==='calc')return vals[0];
      if(tok==='min')return Math.min(...vals);
      if(tok==='max')return Math.max(...vals);
      if(tok==='clamp'&&vals.length===3)return Math.max(vals[0],Math.min(vals[1],vals[2]));
      return null;
    }
    const res=expression();return fail||i!==tokens.length||!Number.isFinite(res)?null:res;
  }
  function font(n){
    if(n._font)return n._font;
    let size=ctx.style(n)['font-size']?.v;
    if(!size){
      const full=ctx.style(n).font?.v;
      const m=full?.match(/(?:^|\s)([.\d]+(?:px|r?em))(?=[\s/])/);size=m?.[1];
    }
    if(!size)return n._font=n.p?font(n.p):16;
    const em=size.match(/^([.\d]+)em$/);
    if(em)return n._font=Number(em[1])*(n.p?font(n.p):16);
    if(size==='inherit')return n._font=n.p?font(n.p):16;
    return n._font=len(n,size)||16;
  }
  const v=(n,k)=>ctx.style(n)[k]?.v;
  function blockBasis(n){
    if(n._blockBasis!==undefined)return n._blockBasis;
    return n._blockBasis=computeBlockBasis(n);
  }
  function computeBlockBasis(n){
    if(!n.p||n.t==='html')return f.h;
    const pos=v(n,'position');
    if(pos==='fixed')return f.h;
    let parent=n.p;
    if(pos==='absolute')while(parent.p&&!['relative','absolute','fixed','sticky'].includes(v(parent,'position'))&&(!v(parent,'transform')||v(parent,'transform')==='none'))parent=parent.p;
    if(parent.t==='html')return f.h;
    const ancestorBasis=blockBasis(parent),raw=v(parent,'height');
    let result=len(parent,raw,ancestorBasis);
    if(result===null&&(v(parent,'position')==='fixed'||v(parent,'position')==='absolute')){
      const t=len(parent,v(parent,'top'),ancestorBasis),b=len(parent,v(parent,'bottom'),ancestorBasis);
      if(ancestorBasis!==null&&t!==null&&b!==null)result=ancestorBasis-t-b;
    }
    // Absolute descendants use their positioned containing block's padding
    // box even if its used height is content-driven. Recognize a single normal
    // flow child with a definite height, as in the receipt annotation preview.
    if(result===null&&pos==='absolute'&&parent.text.trim()===''&&!/grid|flex|inline/.test(v(parent,'display')||'block')){
      const children=parent.c.filter(x=>!['absolute','fixed'].includes(v(x,'position'))&&v(x,'display')!=='none'&&!('hidden' in x.a));
      if(children.length===1){
        const only=children[0],childH=len(only,v(only,'height'),null);
        if(childH!==null){
          const padY=(len(parent,v(parent,'padding-top'))||0)+(len(parent,v(parent,'padding-bottom'))||0);
          result=childH+(len(only,v(only,'margin-top'))||0)+(len(only,v(only,'margin-bottom'))||0)+padY;
        }
      }
    }
    if(result===null)return null;
    if(v(parent,'box-sizing')==='border-box'&&pos!=='absolute'){
      const padTop=len(parent,v(parent,'padding-top'))||0,padBottom=len(parent,v(parent,'padding-bottom'))||0;
      result-=padTop+padBottom+bd(parent,'top')+bd(parent,'bottom');
    }
    return Math.max(0,result);
  }
  const g=(n,k,basis)=>len(n,v(n,k),/^(?:(?:min-|max-)?height|top|bottom)$/.test(k)?blockBasis(n):basis);
  const bd=(n,edge)=>{const st=v(n,'border-'+edge+'-style');if(!st||st==='none'||st==='hidden')return 0;
    const str=v(n,'border-'+edge+'-width')||'medium';
    return ({thin:1,medium:3,thick:5})[str]??len(n,str)??0;};
  function emb(n,basis){
    const sum=(keys)=>keys.reduce((a,key)=>a+(g(n,key,basis)||0),0);
    return {pad:sum(['padding-left','padding-right']),border:bd(n,'left')+bd(n,'right'),margin:sum(['margin-left','margin-right']),
      padY:sum(['padding-top','padding-bottom']),borderY:bd(n,'top')+bd(n,'bottom')};
  }
  function suppressedTree(n){
    if(n._suppressed!==undefined)return n._suppressed;
    if(n.p&&suppressedTree(n.p))return n._suppressed=true;
    if(n.t==='input'&&n.a.type==='hidden')return n._suppressed=true;
    const display=v(n,'display');
    if(n.t==='dialog'&&!('open' in n.a)&&!display)return n._suppressed=true;
    if(n.p?.t==='details'&&!('open' in n.p.a)&&n.t!=='summary')return n._suppressed=true;
    return n._suppressed=display==='none'||v(n,'content-visibility')==='hidden'||('hidden' in n.a&&!display);
  }
  function hidden(n){
    if(n._hidden!==undefined)return n._hidden;
    if(suppressedTree(n))return n._hidden=true;
    // Unlike display:none, visibility:hidden can be reset on a descendant.
    for(let q=n;q;q=q.p){
      const state=v(q,'visibility');
      if(state&&state!=='inherit'&&state!=='unset')return n._hidden=state==='hidden'||state==='collapse';
    }
    return n._hidden=false;
  }
  function inheritedHidden(n){return hidden(n);}
  function expandCustom(n,raw,seen=new Set()){
    if(!raw||seen.size>15)return raw;
    let found=false;
    const text=raw.replace(/var\((--[\w-]+)(?:,([^()]+))?\)/g,(m,k,fallback)=>{
      if(seen.has(k))return m;const ref=custom(n,k)??fallback;if(ref===undefined||ref===null)return m;
      found=true;return expandCustom(n,ref,new Set([...seen,k]));
    });return found&&text!==raw&&text.includes('var(')?expandCustom(n,text,new Set([...seen,raw])):text;
  }
  function trackPx(raw,basis,parent){
    raw=expandCustom(parent,raw);
    if(!raw||raw==='none'||raw.includes('subgrid'))return null;
    const expanded=[];
    for(const part of split(raw,' ')){
      const repeat=part.match(/^repeat\(\s*(\d+)\s*,(.*)\)$/);
      if(repeat){const count=Number(repeat[1]);if(count>100)return null;for(let j=0;j<count;j++)expanded.push(...split(repeat[2],' '));}else expanded.push(part);
    }
    const tracks=expanded.map(token=>{
      const independent=token.match(/^([.\d]+)fr$/);
      if(independent)return {fr:Number(independent[1]),min:0};
      const bounds=token.match(/^minmax\(([\s\S]*)\)$/);
      if(bounds){
        const [lower,upper]=split(bounds[1],',');
        const fraction=upper?.match(/^([.\d]+)fr$/),floor=len(parent,lower,basis);
        if(fraction&&floor!==null)return {fr:Number(fraction[1]),min:floor};
      }
      const fixed=len(parent,token,basis);return fixed===null?null:{px:fixed};
    });
    if(tracks.includes(null))return null;
    const gap=g(parent,'column-gap',basis)||0;
    let free=basis-gap*(tracks.length-1)-tracks.reduce((total,x)=>total+(x.px||0),0);
    let flexible=tracks.filter(x=>x.fr);
    // Iteratively freeze tracks whose minimum exceeds their fractional share.
    while(flexible.length){
      const factor=Math.max(1,flexible.reduce((total,x)=>total+x.fr,0));
      const constrained=flexible.filter(x=>x.min>Math.max(0,free)*x.fr/factor);
      if(!constrained.length){
        for(const track of flexible)track.px=Math.max(0,free)*track.fr/factor;
        break;
      }
      for(const track of constrained){track.px=track.min;free-=track.min;}
      flexible=flexible.filter(track=>track.px===undefined);
    }
    return tracks.map(track=>track.px??0);
  }
  function gridLines(child,parent,tracks){
    let col=v(child,'grid-column')||v(child,'grid-column-start')||'';
    const area=v(child,'grid-area');
    if(!col&&area){
      const values=split(area,'/');
      if(values.length>=2)col=values[1]+(values[3]?' / '+values[3]:'');
      else{
        const names=(v(parent,'grid-template-areas')||'').match(/["']([^"']+)["']/g)||[];
        for(const row of names){
          const cells=row.slice(1,-1).trim().split(/\s+/),start=cells.indexOf(area);
          if(start>=0)return [start,cells.lastIndexOf(area)+1];
        }
      }
    }
    if(!col)return null;
    const parts=split(col,'/'),first=Number(parts[0]);
    if(!Number.isInteger(first)||first===0)return null;
    const low=first>0?first-1:tracks.length+1+first;
    let high=low+1;
    if(parts[1]){
      const span=parts[1].match(/^span\s+(\d+)$/);
      const stop=Number(parts[1]);
      if(span)high=low+Number(span[1]);
      else if(Number.isInteger(stop)&&stop!==0)high=stop>0?stop-1:tracks.length+1+stop;
      else return null;
    }
    return low>=0&&high>low&&high<=tracks.length?[low,high]:null;
  }

  function capacity(n){
    if(n._capacity)return n._capacity;
    if(!n.p)return n._capacity={outer:f.w,inner:f.w,cap:f.w,exact:true,flex:false};
    const parent=n.p,pp=capacity(parent),display=v(parent,'display')||'block',pos=v(n,'position');
    let cap=pp.inner,exact=pp.exact,flex=pp.flex;
    if(pos==='fixed'){cap=f.w;exact=true;flex=false;}
    else if(pos==='absolute'){
      let cb=parent;while(cb.p&&!['relative','absolute','fixed','sticky'].includes(v(cb,'position'))&&(!v(cb,'transform')||v(cb,'transform')==='none'))cb=cb.p;
      const c=capacity(cb);cap=c.inner+emb(cb,c.cap).pad;exact=c.exact;
    }else if(display.includes('grid')){
      const tracks=trackPx(v(parent,'grid-template-columns'),cap,parent);
      const visible=parent.c.filter(x=>!suppressedTree(x)&&!['absolute','fixed'].includes(v(x,'position')));
      const placement=tracks?gridLines(n,parent,tracks):null;
      const hasExplicit=visible.some(x=>v(x,'grid-column')||v(x,'grid-row')||v(x,'grid-area'));
      if(tracks?.length===1)cap=tracks[0];
      else if(tracks&&placement){
        const [low,high]=placement;
        cap=tracks.slice(low,high).reduce((a,b)=>a+b,0)+(g(parent,'column-gap',cap)||0)*(high-low-1);
      }
      else if(tracks&&!hasExplicit){cap=tracks[Math.max(0,visible.indexOf(n))%tracks.length];}
      else if(v(parent,'grid-template-columns')&&v(parent,'grid-template-columns')!=='none')exact=false;
    }else if(display.includes('flex')&&!String(v(parent,'flex-direction')||'row').startsWith('column')){
      const siblings=parent.c.filter(x=>x!==n&&!suppressedTree(x)&&!['absolute','fixed'].includes(v(x,'position')));
      if(siblings.length&&v(parent,'flex-wrap')!=='wrap'){
        const gaps=g(parent,'column-gap',cap)||0;
        let reserved=gaps*siblings.length;
        for(const s of siblings){
          const m=emb(s,cap),min=g(s,'min-width',cap)||0,rawWidth=g(s,'width',cap),basis=g(s,'flex-basis',cap);
          const ws=v(s,'flex-shrink')==='0'?basis??rawWidth??min:min;
          reserved+=Math.max(min,ws)+(v(s,'box-sizing')==='content-box'?m.pad+m.border:0)+m.margin;
        }
        cap=Math.max(0,cap-reserved);exact=false;flex=true;
      }
    }
    const extra=emb(n,cap),left=g(n,'left',cap),right=g(n,'right',cap);
    const explicit=g(n,'width',cap),min=g(n,'min-width',cap),max=g(n,'max-width',cap),contentBox=(v(n,'box-sizing')||'content-box')==='content-box';
    let outer=cap-extra.margin;
    if(['absolute','fixed'].includes(pos)&&left!==null&&right!==null)outer-=left+right;
    if(explicit!==null)outer=explicit+(contentBox?extra.pad+extra.border:0);
    if(max!==null)outer=Math.min(outer,max+(contentBox?extra.pad+extra.border:0));
    if(min!==null)outer=Math.max(outer,min+(contentBox?extra.pad+extra.border:0));
    if(explicit===null&&['inline','inline-block','inline-flex','inline-grid'].includes(v(n,'display')))exact=false;
    if(display.includes('flex')&&!String(v(parent,'flex-direction')||'row').startsWith('column')&&v(n,'flex-shrink')!=='0')exact=false;
    outer=Math.max(0,outer);
    return n._capacity={outer,inner:Math.max(0,outer-extra.pad-extra.border),cap,exact,flex};
  }
  function dimensions(n){
    const c=capacity(n),pw=c.cap;let w=g(n,'width',pw),h=g(n,'height',f.h);
    const widthRaw=v(n,'width'),heightRaw=v(n,'height');
    const vb=n.a.viewBox||n.a.viewbox||'',nums=vb.trim().split(/[ ,]+/).map(Number);
    const ratio=nums.length===4&&nums[2]>0&&nums[3]>0?nums[2]/nums[3]:null;
    if((w===null||widthRaw==='auto')&&h!==null&&ratio)w=h*ratio;
    if((h===null||heightRaw==='auto')&&w!==null&&ratio)h=w/ratio;
    const mw=g(n,'max-width',pw);if(w!==null&&mw!==null&&w>mw){if((heightRaw===undefined||heightRaw==='auto')&&ratio)h=mw/ratio;w=mw;}
    return {w,h,ratio};
  }
  return {v,g,bd,emb,len,hidden:inheritedHidden,capacity,dimensions,trackPx,font,custom,expandCustom,blockBasis,suppressedTree};
}
module.exports={lengthResolver};
