/** Detached declaration cascade for measured space audits. No renderer, viewport,
 *  pixel floor, or getBoundingClientRect stub supplies any data in this module.
 *  CSS is parsed in stylesheet order. Matching is independent of the prior QA.
 */
const fs = require('node:fs');
const path = require('node:path');
let selectorParser;
for (const candidate of ['postcss-selector-parser', process.env.LAYOUT_SELECTOR_PARSER,
    path.join(path.dirname(process.execPath),'../lib/node_modules/npm/node_modules/postcss-selector-parser')].filter(Boolean)) {
  try { selectorParser = require(candidate); break; } catch {}
}
if (!selectorParser) throw Error('Install postcss-selector-parser or set LAYOUT_SELECTOR_PARSER to its package directory.');
const property = /^(--|all$|display$|visibility$|position$|float$|clear$|box-sizing$|overflow|clip|inset|top$|bottom$|left$|right$|width$|height$|(?:max-|min-)?(?:block-size|inline-size|width|height)$|padding|margin|border|gap$|row-gap$|column-gap$|flex|grid|align-|justify-|font|letter-spacing|white-space|text-wrap|line-height|aspect-ratio|contain|transform|writing-mode|direction|content-visibility|opacity)/;
const selectorCache = new Map(), sheetCache = new Map(), declarationCache = new Map();
const unknownSelectors = new Set(), unsupportedRules = new Set();
function split(s, delimiter) {
  const out=[]; let start=0, bracket=0, paren=0, quote='';
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(c==='\\'){i++;continue;}
    if(quote){if(c===quote)quote='';continue;}
    if(c==='"'||c==="'"){quote=c;continue;}
    if(c==='(')paren++;
    else if(c===')')paren--;
    else if(c==='[')bracket++;
    else if(c===']')bracket--;
    else if(!paren&&!bracket&&(delimiter===' '?/\s/.test(c):c===delimiter)){
      out.push(s.slice(start,i).trim());start=i+1;
    }
  }
  out.push(s.slice(start).trim());return out.filter(Boolean);
}
const dim = /^(-?\d*(?:\.\d+)?)(?:px|rem|em|d?v[wh]|s?v[wh]|%)?$/;
function declarations(str) {
  if(declarationCache.has(str))return declarationCache.get(str);
  const rules=[];
  const emit=(name,v,i)=>rules.push([name,v,i]);
  for(const text of split(str,';')){
    const j=text.indexOf(':');if(j<1)continue;
    const name=text.slice(0,j).trim(),value=text.slice(j+1).trim();
    if(!property.test(name))continue;
    const important=/!important\s*$/i.test(value),v=value.replace(/\s*!important\s*$/i,'');
    emit(name,v,important);
    if(/^(?:padding|margin|inset|border-width|border-style)$/.test(name)){
      const [a,b=a,c=a,d=b]=split(v,' '), vals=[a,b,c,d];
      ['top','right','bottom','left'].forEach((edge,k)=>{
        const key=name==='inset'?edge:name.startsWith('border-')?'border-'+edge+'-'+name.slice(7):name+'-'+edge;
        emit(key,vals[k],important);
      });
    }else if(/^(padding|margin|inset)-(inline|block)(?:-(start|end))?$/.test(name)){
      const [box,axis,side]=name.split('-'),edges=axis==='inline'?['left','right']:['top','bottom'];
      const args=split(v,' ');if(!side||side==='start')emit(box==='inset'?edges[0]:box+'-'+edges[0],args[0],important);
      if(!side||side==='end')emit(box==='inset'?edges[1]:box+'-'+edges[1],args[1]||args[0],important);
    }else if(/^(min-|max-)?(?:inline-size|block-size)$/.test(name)){
      emit(name.replace('inline-size','width').replace('block-size','height'),v,important);
    }else if(name==='gap'||name==='overflow'){
      const [a,b=a]=split(v,' '),keys=name==='gap'?['row-gap','column-gap']:['overflow-x','overflow-y'];
      emit(keys[0],a,important);emit(keys[1],b,important);
    }else if(/^border(?:-(?:top|bottom|left|right|block|inline)(?:-start|-end)?)?$/.test(name)){
      const edges={border:['top','right','bottom','left'],'border-inline':['left','right'],'border-block':['top','bottom'],'border-block-start':['top'],'border-block-end':['bottom'],'border-inline-start':['left'],'border-inline-end':['right']};
      const parts=split(v,' '),style=parts.find(x=>/^(none|hidden|solid|dotted|dashed|double|inset|outset|ridge|groove)$/.test(x));
      const width=parts.find(x=>dim.test(x)||/^(?:thin|medium|thick)$/.test(x)||/^var\(--[^),]*(?:hairline|border-width|stroke-width)[^),]*(?:,.*)?\)$/.test(x));
      for(const edge of edges[name]||[name.slice(7)]){
        emit('border-'+edge+'-width',width||'medium',important);emit('border-'+edge+'-style',style||'none',important);
      }
    }else if(name==='font'){
      if(v==='inherit'){
        for(const key of ['font-size','font-weight','font-family','line-height'])emit(key,v,important);
      }else{
        const words=split(v,' ');
        const at=words.findIndex(t=>/^(?:[.\d]+(?:px|pt|%|r?em)|(?:var|clamp|calc|min|max)\()/.test(t)&&!/^\d+$/.test(t));
        if(at>=0){
          const [size,lh]=words[at].split('/');
          emit('font-size',size,important);
          if(lh)emit('line-height',lh,important);
          const weight=words.slice(0,at).find(x=>/^[1-9][0-9]{1,2}$|^(normal|bold)$/.test(x));
          emit('font-weight',weight||'400',important);
          if(words[at+1])emit('font-family',words.slice(at+1).join(' '),important);
        }
      }
    }else if(name==='flex'){
      const [a,b,c]=split(v,' ');const none=a==='none',auto=a==='auto';
      emit('flex-shrink',none?'0':(/^[.\d]+$/.test(b)?b:'1'),important);
      emit('flex-grow',none?'0':auto?'1':a,important);
      emit('flex-basis',c||(!none&&!auto&&/^[.\d]+$/.test(a)?'0%':'auto'),important);
    }
  }
  if(str.length<16000)declarationCache.set(str,rules);
  return rules;
}
function attrs(atom, n){
  let v=n.a[atom.attribute];if(v===undefined)return false;
  if(!atom.operator)return true;
  let b=atom.value;if(atom.insensitive){v=v.toLowerCase();b=b.toLowerCase();}
  return atom.operator==='='?v===b:atom.operator==='~='?v.split(/\s+/).includes(b):atom.operator==='|='?v===b||v.startsWith(b+'-'):atom.operator==='^='?v.startsWith(b):atom.operator==='$='?v.endsWith(b):atom.operator==='*='?v.includes(b):false;
}
function nth(expr,index){
  expr=expr.toLowerCase().replace(/\s/g,'');
  if(expr==='odd'||expr==='even')return index%2===(expr==='odd'?1:0);
  if(/^[+-]?\d+$/.test(expr))return index===Number(expr);
  const m=expr.match(/^([+-]?\d*)n([+-]\d+)?$/);if(!m)return false;
  const a=m[1]==='-'?-1:Number((m[1]==='+'?'1':m[1])||1),b=Number(m[2]||0);
  return a===0?index===b:Number.isInteger((index-b)/a)&&(index-b)/a>=0;
}
function compile(part){
  let specs=0,atoms=[],groups=[],combs=[],required=[],lastKeys=[],rightHint=[];
  function pushGroup(){
    groups.push(atoms.slice());atoms=[];lastKeys=rightHint;rightHint=[];
  }
  for(const token of part.nodes){
    const v=token.value,type=token.type;let fn=null, hint=null;
    if(type==='combinator'){pushGroup();combs.push(v.trim()||' ');continue;}
    if(type==='comment'||type==='universal')continue;
    if(type==='class'){specs+=1000;hint='.'+v;fn=n=>n.classes.has(v);}
    else if(type==='tag'){specs++;hint=v.toLowerCase();fn=n=>n.t===hint;}
    else if(type==='id'){specs+=1e6;hint='#'+v;fn=n=>n.a.id===v;}
    else if(type==='attribute'){specs+=1000;hint='['+token.attribute;fn=n=>attrs(token,n);}
    else if(type==='pseudo'){
      if(/^:(?:where|is|not|has)$/.test(v)){
        const nested=(token.nodes||[]).map(compile);
        if(v!==':where')specs+=Math.max(0,...nested.map(x=>x.spec));
        if(v===':has')fn=n=>nested.some(s=>{
          const candidates=s.leading==='+'?[n.p?.c[n.i+1]]:s.leading==='~'?(n.p?.c.slice(n.i+1)||[]):n.desc();
          return candidates.some(c=>c&&s.test(c,n));
        });
        else if(v===':not')fn=n=>!nested.some(s=>s.test(n));
        else {
          fn=n=>nested.some(s=>s.test(n));
          if(nested.every(s=>s.keys.length&&s.keys[0]!=='*'))rightHint.push([...new Set(nested.flatMap(s=>s.keys))]);
        }
      }else{
        specs+=1000;
        if(v===':root')fn=n=>n.t==='html';
        else if(v===':lang'){const arg=token.nodes?.[0]?.toString().replace(/^['"]|['"]$/g,'').toLowerCase();fn=n=>{for(let a=n;a;a=a.p){if(a.a.lang){const lang=a.a.lang.toLowerCase();return lang===arg||lang.startsWith(arg+'-');}}return false;};}
        else if(v===':scope')fn=(n,scope)=>n===scope;
        else if(v===':empty')fn=n=>!n.c.length&&!n.text.length;
        else if(/^:(?:first|last|only)-(?:child|of-type)$|^:nth-(?:last-)?(?:child|of-type)$/.test(v)){
          const arg=token.nodes?.[0]?.toString()||'';
          fn=n=>{
            if(!n.p)return false;
            const sibs=v.endsWith('of-type')?n.p.c.filter(x=>x.t===n.t):n.p.c;
            if(v.startsWith(':only'))return sibs.length===1;
            const pos=sibs.indexOf(n)+1;
            if(v.startsWith(':first'))return pos===1;
            if(v.startsWith(':last'))return pos===sibs.length;
            return nth(arg,v.includes('last')?sibs.length-pos+1:pos);
          };
        }else if(v===':checked')fn=n=>'checked' in n.a||'selected' in n.a;
        else if(v===':disabled')fn=n=>'disabled' in n.a;
        else if(v===':enabled')fn=n=>['input','button','select','textarea','option','fieldset'].includes(n.t)&&!('disabled'in n.a);
        else if(v===':link'||v===':any-link')fn=n=>n.t==='a'&&'href'in n.a;
        else if(v===':read-only')fn=n=>['input','textarea'].includes(n.t)?'readonly'in n.a:n.a.contenteditable!=='true';
        else if(v===':read-write')fn=n=>['input','textarea'].includes(n.t)?!('readonly'in n.a):n.a.contenteditable==='true';
        else if(v===':required'||v===':optional')fn=n=>['input','textarea','select'].includes(n.t)&&('required'in n.a)===(v===':required');
        else if(v===':placeholder-shown')fn=n=>!!n.a.placeholder&&!n.a.value;
        else if(/^::|^:(before|after|selection|first-line|first-letter|hover|focus|focus-visible|focus-within|active|visited|target|host|host-context|fullscreen|modal|popover-open|user-invalid|user-valid|autofill|indeterminate)$/.test(v))fn=()=>false;
        else {unknownSelectors.add(v);fn=()=>false;}
      }
    }else {unknownSelectors.add(type);fn=()=>false;}
    if(hint){rightHint.push([hint]);required.push(hint);}
    if(fn)atoms.push(fn);
  }
  pushGroup();
  const leading=part.nodes[0]?.type==='combinator'?combs[0]:null;
  function test(n,scope,idx=groups.length-1){
    if(!n||!groups[idx].every(fn=>fn(n,scope)))return false;
    if(idx===0)return !leading||n===scope;
    const comb=combs[idx-1];if(comb==='>')return test(n.p,scope,idx-1);
    if(comb==='+')return test(n.p?.c[n.i-1],scope,idx-1);
    if(comb==='~')return n.p?.c.slice(0,n.i).some(x=>test(x,scope,idx-1))||false;
    for(let a=n.p;a;a=a.p){if(test(a,scope,idx-1))return true;}
    return false;
  }
  const priority=a=>a.length===1&&/^[.#]/.test(a[0])?0:a.length===1&&a[0].startsWith('[')?1:a.length===1?2:3;
  lastKeys.sort((a,b)=>priority(a)-priority(b));
  return {spec:specs,test,leading,required,keys:lastKeys[0]||['*']};
}
function selectors(text){
  if(selectorCache.has(text))return selectorCache.get(text);
  let list=[];
  try{list=selectorParser().astSync(text).nodes.map(s=>({...compile(s),s:s.toString().trim()}));}
  catch(err){unknownSelectors.add(text+' '+err.message);}
  selectorCache.set(text,list);return list;
}
function stylesheet(css, key){
  if(sheetCache.has(key))return sheetCache.get(key);
  const result=[], layers=[];
  function scan(s,ctx){
    let start=0,open=-1,depth=0,bracket=0,paren=0,quote='';
    for(let k=0;k<s.length;k++){
      const c=s[k];if(c==='\\'){k++;continue;}
      if(quote){if(c===quote)quote='';continue;}
      if(c==='"'||c==="'"){quote=c;continue;}
      if(c==='(')paren++;else if(c===')')paren--;
      else if(c==='[')bracket++;else if(c===']')bracket--;
      if(paren||bracket)continue;
      if(c===';'&&depth===0){
        const h=s.slice(start,k).trim();if(h.startsWith('@layer '))layers.push(...split(h.slice(7),','));
        start=k+1;continue;
      }
      if(c==='{'){if(depth===0)open=k;depth++;continue;}
      if(c!=='}'||--depth!==0)continue;
      const h=s.slice(start,open).trim(),body=s.slice(open+1,k);start=k+1;
      if(h.startsWith('@')){
        const m=h.match(/^@([\w-]+)\s*([\s\S]*)$/);if(!m)continue;
        const [,type,cond]=m;
        if(type==='layer'){layers.push(cond);scan(body,{...ctx,layer:cond});}
        else if(['media','container','supports','scope'].includes(type))scan(body,{...ctx,[type]:[...ctx[type],cond]});
        else if(!['property','font-face','keyframes','-webkit-keyframes','starting-style','page'].includes(type))unsupportedRules.add(h);
        continue;
      }
      const decl=declarations(body);if(decl.length)result.push({selectors:selectors(h),decl,...ctx});
    }
  }
  scan(css.replace(/\/\*[\s\S]*?\*\//g,''),{layer:'',media:[],container:[],supports:[],scope:[]});
  const sheet={result,layers:[...new Set(layers)]};sheetCache.set(key,sheet);return sheet;
}
function mediaMatches(q,frame,mode){
  return split(q,',').some(part=>{
    let yes=true;
    if(/\bprint\b|forced-colors:\s*active|(?:horizontal|vertical)-viewport-segments:\s*2|prefers-reduced-transparency:\s*reduce|prefers-reduced-motion:\s*reduce\b/.test(part))return false;
    if(/prefers-color-scheme:\s*dark/.test(part)&&mode!=='night')return false;
    if(/prefers-color-scheme:\s*light/.test(part)&&mode==='night')return false;
    if(/(?:hover:\s*hover|pointer:\s*fine)/.test(part)&&frame.device!=='web')return false;
    if(/(?:hover:\s*none|pointer:\s*coarse)/.test(part)&&frame.device==='web')return false;
    for(const x of part.matchAll(/\((min|max)-(width|height)\s*:\s*([\d.]+)(px|rem|em)\s*\)/g)){
      const n=Number(x[3])*(x[4]==='px'?1:16),sz=x[2]==='width'?frame.w:frame.h;yes&&=x[1]==='min'?sz>=n:sz<=n;
    }
    for(const x of part.matchAll(/\((width|height)\s*(>=|<=|>|<)\s*([\d.]+)(px|rem|em)\s*\)/g)){
      const sz=x[1]==='width'?frame.w:frame.h,n=Number(x[3])*(x[4]==='px'?1:16);yes&&=x[2]==='>='?sz>=n:x[2]==='<='?sz<=n:x[2]==='>'?sz>n:sz<n;
    }
    if(/orientation:\s*portrait/.test(part))yes&&=frame.h>=frame.w;
    if(/orientation:\s*landscape/.test(part))yes&&=frame.w>=frame.h;
    return yes;
  });
}
function supports(s){
  // Standard modern CSS baseline. Keep vendor-initialization blocks separate
  // and report the container-query declarations that need real box geometry.
  if(s.startsWith('not (width:1cqw)')||s.startsWith('(((-webkit-hyphens:'))return false;
  return true;
}
function makeDOM(raw){
  const nodes=[],tokens=new Set();
  function walk([t,a,c,text],p=null,i=0){
    const arr=(a.class||'').split(/\s+/).filter(Boolean);
    const keys=['*',t,...arr.map(x=>'.'+x),...Object.keys(a).map(x=>'['+x)];if(a.id)keys.push('#'+a.id);
    for(const k of keys)tokens.add(k);
    const n={t,a,p,i,text,classes:new Set(arr),keys,c:[],_desc:null,desc(){
      return this._desc||(this._desc=this.c.flatMap(el=>[el,...el.desc()]));
    }};
    nodes.push(n);n.c=c.map((item,j)=>walk(item,n,j));return n;
  }
  const root=walk(raw);
  return {nodes,root,tokens};
}
const sheetHash = str=>require('node:crypto').createHash('sha256').update(str).digest('hex').slice(0,16);
function cascade(frame,mode,raw,dir){
  const dom=makeDOM(raw);const sources=[];
  for(const e of dom.nodes){
    if(e.t==='link'&&e.a.rel==='stylesheet'){
      const key=path.basename(e.a.href);if(key==='fonts.css')continue;
      sources.push([key,sheetCache.get(key)||stylesheet(fs.readFileSync(path.join(dir,'styles',key),'utf8'),key)]);
    }else if(e.t==='style'){
      const key='inline-head-'+sheetHash(e.text);sources.push([key,stylesheet(e.text,key)]);
    }
  }
  const layers=[...new Set(sources.flatMap(([_,s])=>s.layers))],byKey=new Map();let order=0;
  const pending=new Set(),conditionalTargets=new Map();
  let conditionalDecision=new Map();
  const conditionalStats={applicable:new Set(),unresolved:new Set(),false:new Set(),iterations:0};
  for(const [source,sheet] of sources){
    for(const r of sheet.result){
      order++;
      if(!r.media.every(q=>mediaMatches(q,frame,mode))||!r.supports.every(supports))continue;
      if(r.scope.length&&r.scope.some(x=>!selectors(x.replace(/^\(|\)$/g,''))[0]?.test(dom.root)))continue;
      const l=r.layer?layers.indexOf(r.layer):layers.length;
      for(const s of r.selectors){
        if(s.required.some(key=>!dom.tokens.has(key)))continue;
        const record={s,decl:r.decl,source,cond:r.container,normal:l*1e11+s.spec*1e4+order,important:1e15+((layers.length-l)*1e11)+s.spec*1e4+order};
        for(const key of s.keys){if(!byKey.has(key))byKey.set(key,[]);byKey.get(key).push(record);}
      }
    }
  }
  function style(n){
    if(n._style)return n._style;
    const result={};
    function assign(name,value,weight,selector,source){
      if(!result[name]||weight>=result[name].weight)result[name]={v:value,weight,s:selector,source};
    }
    // SVG presentation attributes have specificity zero and precede author CSS.
    if(n.t==='svg'||n.t==='img')for(const key of ['width','height'])if(n.a[key])assign(key,n.a[key],-1,'['+key+']','attribute');
    for(const key of n.keys)for(const r of byKey.get(key)||[]){
      if(!r.s.test(n))continue;
      if(r.cond.length){
        if(!conditionalTargets.has(n))conditionalTargets.set(n,new Set());
        conditionalTargets.get(n).add(r);
        const decision=conditionalDecision.get(n)?.get(r);
        if(decision!==true){if(decision===undefined)for(const q of r.cond)pending.add(q+' :: '+r.s.s);continue;}
      }
      for(const [name,val,imp] of r.decl)assign(name,val,imp?r.important:r.normal,r.s.s,r.source);
    }
    for(const [name,value,important]of declarations(n.a.style||''))assign(name,value,important?2e15:9e14,'[style]','inline style');
    n._style=result;return result;
  }
  function resolveContainers(geom){
    // Discover all present selectors once, including inherited custom props.
    // Then use the ancestor's independent content-box dimensions. Size query
    // containment prevents the target child from driving the queried dimension.
    for(const n of dom.nodes)if(!/^(g|path|rect|circle|line|stop|polyline|polygon|text|script|link|meta)$/.test(n.t))style(n);
    if(!conditionalTargets.size)return;
    function decision(n,q){
      const m=q.match(/^(?:([\w-]+)\s*)?\(\s*(?:(min|max)-(width|height|inline-size)\s*:\s*|(width|height|inline-size)\s*(<=|>=|<|>)\s*)([.\d]+)(px|rem|em)\s*\)$/);
      if(!m)return undefined;
      const [,name,old,oldAxis,newAxis,sign,value,unit]=m,axis=oldAxis||newAxis,op=old?(old==='max'?'<=':'>='):sign;
      let parent=n.p;
      for(;parent;parent=parent.p){
        const st=style(parent),sh=(st.container?.v||'').split('/').map(x=>x.trim());
        const type=st['container-type']?.v||(sh[1]||'normal');
        const names=(st['container-name']?.v||sh[0]||'').split(/\s+/);
        if((!name||names.includes(name))&&(type==='size'||type==='inline-size'&&axis!=='height'))break;
      }
      if(!parent)return false;
      const limit=Number(value)*(unit==='rem'?16:unit==='em'?geom.font(parent):1);
      let size,exact;
      if(axis==='height'){
        size=geom.g(parent,'height');if(size===null)return undefined;
        const e=geom.emb(parent,geom.capacity(parent).cap);
        if(geom.v(parent,'box-sizing')==='border-box')size-=e.padY+e.borderY;
        exact=true;
      }else{const box=geom.capacity(parent);size=box.inner;exact=box.exact;}
      const yes=op==='<'?size<limit:op==='<='?size<=limit:op==='>'?size>limit:size>=limit;
      if(exact)return yes;
      if(op.startsWith('<')&&yes)return true;
      if(op.startsWith('>')&&!yes)return false;
      return undefined;
    }
    for(let pass=0;pass<3;pass++){
      let changes=0;const next=new Map();
      conditionalStats.applicable.clear();conditionalStats.unresolved.clear();conditionalStats.false.clear();
      for(const [n,rows] of conditionalTargets){
        const results=new Map();next.set(n,results);
        for(const r of rows){
          const choices=r.cond.map(q=>decision(n,q));
          const verdict=choices.includes(false)?false:choices.includes(undefined)?undefined:true;
          results.set(r,verdict);if(conditionalDecision.get(n)?.get(r)!==verdict)changes++;
          for(const q of r.cond)(verdict===true?conditionalStats.applicable:verdict===false?conditionalStats.false:conditionalStats.unresolved).add(q+' :: '+r.s.s);
        }
      }
      conditionalDecision=next;conditionalStats.iterations=pass+1;
      if(!changes)break;
      pending.clear();
      for(const n of dom.nodes){delete n._style;delete n._capacity;delete n._hidden;delete n._suppressed;delete n._font;delete n._blockBasis;}
    }
  }
  return {...dom,style,pending,resolveContainers,conditionalStats,sources:sources.map(x=>x[0]),layers,selectorsByKey:byKey};
}
module.exports={cascade,split,selectors,declarations,stylesheet,unknownSelectors,unsupportedRules,mediaMatches};
