/* Limited static CSS declaration matcher; no box tree or computed layout. */
const fs=require('node:fs'),path=require('node:path');
const cache=new Map(),unsupported=new Map(),selectorCache=new Map(),styleCache=new WeakMap();
const want=new Set('visibility opacity font font-family font-weight font-style flex-direction border border-width border-style border-left border-right border-left-style border-right-style border-left-width border-right-width block-size min-block-size max-block-size inline-size min-inline-size max-inline-size padding-inline-start padding-inline-end height max-height min-height width max-width min-width overflow overflow-x overflow-y white-space text-overflow display position inset bottom top align-self align-items grid-template-columns flex-wrap font-size line-height padding padding-block padding-inline padding-top padding-bottom padding-left padding-right gap column-gap row-gap box-sizing'.split(' '));
function splitOutside(s,token){
 const parts=[];let start=0,quote='',paren=0,square=0;
 for(let i=0;i<s.length;i++){const c=s[i];if(quote){if(c==='\\')i++;else if(c===quote)quote='';continue;}if(c==='"'||c==="'"){quote=c;continue;}
  if(c==='(')paren++;else if(c===')')paren--;else if(c==='[')square++;else if(c===']')square--;else if(!paren&&!square&&c===token){parts.push(s.slice(start,i));start=i+1;}}
 parts.push(s.slice(start));return parts;
}
function parseCSS(text,source){
 if(cache.has(source))return cache.get(source);
 const rules=[];
 function scan(input,conds){
  let start=0,opened=-1,quote='',depth=0,paren=0;
  for(let i=0;i<input.length;i++){
   const c=input[i];if(quote){if(c==='\\')i++;else if(c===quote)quote='';continue;}
   if(c==='"'||c==="'"){quote=c;continue;}if(c==='('){paren++;continue;}if(c===')'){paren--;continue;}if(paren)continue;
   if(c===';'&&depth===0){start=i+1;continue;}
   if(c==='{'){if(depth===0)opened=i;depth++;continue;}
   if(c!=='}'||--depth!==0)continue;
   const head=input.slice(start,opened).trim(),body=input.slice(opened+1,i);start=i+1;
   if(head.startsWith('@')){
    if(head.startsWith('@media'))scan(body,[...conds,head.slice(6).trim()]);
    else if(/^@(layer|supports)\b/.test(head))scan(body,conds);
    continue;
   }
   const props={};
   for(const decl of splitOutside(body,';')){const j=decl.indexOf(':');if(j===-1)continue;const k=decl.slice(0,j).trim().toLowerCase();
    if(!want.has(k)&&!k.startsWith('--'))continue;const value=decl.slice(j+1).trim(),important=/!important\s*$/i.test(value);props[k]={value:value.replace(/!important\s*$/i,'').trim(),important};}
   if(!Object.keys(props).length)continue;
   for(const selector of splitOutside(head,',')){if(selector.trim())rules.push({s:selector.trim(),props,conds,source});}
  }
 }
 scan(text.replace(/\/\*[\s\S]*?\*\//g,''),[]);cache.set(source,rules);return rules;
}
function media(q,f,mode){
 const width=f.w,height=f.h;
 const one=part=>{
  let yes=true;
  if(/\bprint\b|forced-colors:\s*active|prefers-reduced-motion:\s*reduce|prefers-reduced-transparency:\s*reduce|horizontal-viewport-segments:\s*2/.test(part))return false;
  if(/prefers-color-scheme:\s*dark/.test(part)&&mode!=='night')return false;
  if(/prefers-color-scheme:\s*light/.test(part)&&mode!=='day')return false;
  if(/\b(?:hover:\s*hover|pointer:\s*fine)\b/.test(part)&&f.device!=='web')return false;
  if(/\b(?:hover:\s*none|pointer:\s*coarse)\b/.test(part)&&f.device==='web')return false;
  for(const m of part.matchAll(/\((min|max)-(width|height)\s*:\s*([\d.]+)(px|rem|em)\s*\)/g)){const n=Number(m[3])*(m[4]==='px'?1:16),size=m[2]==='width'?width:height;yes&&=m[1]==='min'?size>=n:size<=n;}
  for(const m of part.matchAll(/\((width|height)\s*(>=|<=|>|<)\s*([\d.]+)(px|rem|em)\s*\)/g)){const size=m[1]==='width'?width:height,n=Number(m[3])*(m[4]==='px'?1:16);yes&&=m[2]==='>='?size>=n:m[2]==='<='?size<=n:m[2]==='>'?size>n:size<n;}
  if(/orientation:\s*portrait/.test(part))yes&&=height>=width;
  if(/orientation:\s*landscape/.test(part))yes&&=width>=height;
  return yes;
 };return splitOutside(q,',').some(one);
}
function selectInfo(s){
 if(selectorCache.has(s))return selectorCache.get(s);
 if(/::|:(hover|active|focus(?:-within|-visible)?|visited|target)\b/.test(s)){selectorCache.set(s,null);return null;}
 // Specificity handles :is, :not, :has and zero-specificity :where. The
 // remaining weight is ID, class/attribute/pseudo-class, and tag order.
 function weight(input){
  let t=input,p;
  while((p=t.match(/:(is|not|where|has)\(([^()]*)\)/))){
   const v=p[1]==='where'?0:Math.max(0,...splitOutside(p[2],',').map(weight));
   t=t.slice(0,p.index)+' '.repeat(1)+(v?'~'+v+'~':'')+t.slice(p.index+p[0].length);
  }
  let n=0;t=t.replace(/~(\d+)~/g,(_,x)=>{n+=Number(x);return'';});
  t=t.replace(/\[[^\]]*\]/g,()=>{n+=1000;return '';});
  t=t.replace(/#[\w-]+/g,()=>{n+=1000000;return '';});
  t=t.replace(/\.[\w-]+|:(?!:)[\w-]+(?:\([^)]*\))?/g,()=>{n+=1000;return '';});
  n+=(t.match(/(?:^|[\s>+~])(?:[A-Za-z][\w-]*)/g)||[]).length;return n;
 }
 let depth=0,bracket=0,start=0;
 for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;if(s[i]===')')depth--;if(s[i]==='[')bracket++;if(s[i]===']')bracket--;if(!depth&&!bracket&&/[\s>+~]/.test(s[i]))start=i+1;}
 const last=s.slice(start).replace(/:(?:is|where|not|has|nth-child)\([\s\S]*\)/g,'').replace(/\[[^\]]+\]/g,'');
 const key=last.match(/#[\w-]+/)?.[0]||last.match(/\.[\w-]+/)?.[0]||last.match(/^[a-z][\w-]*/i)?.[0]?.toLowerCase()||'*';
 const info={key,specificity:weight(s)};selectorCache.set(s,info);return info;
}
function sheetRules(f,head,mode,root){
 const keys=[...head.querySelectorAll('link[rel=stylesheet]')].map(x=>path.basename(x.href)).filter(k=>k!=='fonts.css');
 const out=new Map();let order=0;
 for(const key of keys){
  const data=cache.get(key)||parseCSS(fs.readFileSync(path.join(root,'styles',key),'utf8'),key);
  for(const rule of data){
   if(!rule.conds.every(q=>media(q,f,mode)))continue;
   const info=selectInfo(rule.s);if(!info)continue;
   if(!out.has(info.key))out.set(info.key,[]);out.get(info.key).push({rule,order:order++,specificity:info.specificity});
  }
 }
 return out;
}
function effective(node,rules){
 if(styleCache.has(node))return styleCache.get(node);
 const keys=['*',node.localName,...[...node.classList].map(c=>'.'+c)];if(node.id)keys.push('#'+node.id);
 const record={};
 const add=(k,p,w,s)=>{
  if(!record[k]||w>=record[k].w)record[k]={v:p.value,w,s};
  const side=(key,value)=>{if(!record[key]||w>=record[key].w)record[key]={v:value,w,s};};
  if(k==='font'){
   const size=p.value.match(/(?:^|\s)([.\d]+(?:px|r?em|%)|(?:var|clamp|calc|min|max)\((?:[^()]|\([^()]*\))*\))(?:\s*\/\s*([^\s]+))?\s+.+$/);
   if(size){
    side('font-size',size[1]);if(size[2])side('line-height',size[2]);
    const prefix=p.value.slice(0,size.index).trim();
    const weight=prefix.match(/(?:^|\s)([1-9][0-9]{1,2}|bold|normal)(?:\s|$)/);
    side('font-weight',weight?weight[1]:'400');
   }
  }
  if(k==='padding'){const v=splitOutside(p.value,' ').filter(Boolean);if(v.length>0&&v.length<=4){side('padding-top',v[0]);side('padding-bottom',v[2]||v[0]);side('padding-left',v[3]||v[1]||v[0]);side('padding-right',v[1]||v[0]);}}
  if(k==='padding-block'){const v=splitOutside(p.value,' ').filter(Boolean);if(v.length===1||v.length===2){side('padding-top',v[0]);side('padding-bottom',v[1]||v[0]);}}
  if(k==='padding-inline'){const v=splitOutside(p.value,' ').filter(Boolean);if(v.length>=1&&v.length<=2){side('padding-left',v[0]);side('padding-right',v[1]||v[0]);}}
  if(k==='padding-inline-start')side('padding-left',p.value);if(k==='padding-inline-end')side('padding-right',p.value);
  if(k==='inline-size')side('width',p.value);if(k==='min-inline-size')side('min-width',p.value);if(k==='max-inline-size')side('max-width',p.value);
  if(k==='block-size')side('height',p.value);if(k==='max-block-size')side('max-height',p.value);if(k==='min-block-size')side('min-height',p.value);
  if(k==='border' || k==='border-left' || k==='border-right'){
   const v=splitOutside(p.value,' ').filter(Boolean),width=v.find(x=>/^(?:[.\d]+px|0|thin|medium|thick)$/.test(x)),bs=v.find(x=>/^(solid|dashed|dotted|double|none|hidden|inset|outset|groove|ridge)$/.test(x));
   for(const edge of (k==='border'?['left','right']:[k.slice(7)])){side('border-'+edge+'-width',width||'medium');side('border-'+edge+'-style',bs||'none');}
  }
  if(k==='border-width'||k==='border-style'){const v=splitOutside(p.value,' ').filter(Boolean),suffix=k.slice(7);side('border-left-'+suffix,v[3]||v[1]||v[0]);side('border-right-'+suffix,v[1]||v[0]);}
  if(k==='overflow'){const [x,y=x]=p.value.split(/\s+/);for(const [a,v]of [['overflow-x',x],['overflow-y',y]])if(!record[a]||w>=record[a].w)record[a]={v,w,s};}
 };
 for(const key of keys)for(const {rule,order,specificity} of rules.get(key)||[]){
  if(unsupported.has(rule.s))continue;
  let yes=false;try{yes=node.matches(rule.s);}catch(e){unsupported.set(rule.s,e.message);continue;}if(!yes)continue;
  for(const [k,p] of Object.entries(rule.props)){const weight=(p.important?1e14:0)+specificity*1e4+order;add(k,p,weight,rule.s);}
 }
 for(const declaration of splitOutside(node.getAttribute('style')||'',';')){const j=declaration.indexOf(':');if(j<1)continue;const k=declaration.slice(0,j).trim(),v=declaration.slice(j+1).trim();if(!want.has(k)&&!k.startsWith('--'))continue;const imp=/!important\s*$/i.test(v);add(k,{value:v.replace(/!important\s*$/i,'').trim()},(imp?1e14:0)+9e13,'inline style');}
 styleCache.set(node,record);return record;
}
const pixels=v=>/^[\d.]+px$/.test(v||'')?parseFloat(v):null;
const describe=e=>e.localName+(e.className?' '+e.className:'');
const cssSummary=(map,keys)=>Object.fromEntries(keys.filter(k=>map[k]).map(k=>[k,[map[k].v,map[k].s]]));
function numeric(value,el,rules,depth=0){
 if(depth>4||!value)return null;
 const clamp=value.trim().match(/^clamp\(\s*([.\d]+)px\s*,\s*([.\d]+)vw\s*,\s*([.\d]+)px\s*\)$/);
 if(clamp&&el.ownerDocument?.frameWidth)return Math.min(Number(clamp[3]),Math.max(Number(clamp[1]),Number(clamp[2])*el.ownerDocument.frameWidth/100));
 const m=value.trim().match(/^(-?[.\d]+)(px|rem)?$/);if(m)return Number(m[1])*(m[2]==='rem'?16:1);
 const v=value.trim().match(/^var\((--[\w-]+)(?:,\s*(.+))?\)$/);
 if(!v)return null;
 for(let n=el;n&&n.nodeType===1;n=n.parentElement){const item=effective(n,rules)[v[1]];if(item)return numeric(item.v,n,rules,depth+1);}
 return v[2]?numeric(v[2],el,rules,depth+1):null;
}
function fontSize(el,rules){
 for(let n=el;n&&n.nodeType===1;n=n.parentElement){const s=effective(n,rules),p=s['font-size'];if(p){const v=numeric(p.v,n,rules);if(v)return {px:v,value:p.v,selector:p.s};}}
 return {px:16,value:'default',selector:'browser default'};
}
function inlineExtras(el,rules){
 const s=effective(el,rules);return (numeric(s['padding-left']?.v,el,rules)||0)+(numeric(s['padding-right']?.v,el,rules)||0);
}
function maxContent(el,rules,f){
 let width=f.w;const parents=[];for(let n=el;n&&n.nodeType===1;n=n.parentElement)parents.unshift(n);
 for(const n of parents){
  const p=effective(n,rules);
  if(p.position?.v==='fixed')width=f.w;
  const explicit=numeric(p.width?.v,n,rules),maximum=numeric(p['max-width']?.v,n,rules);
  if(explicit!==null && explicit>0)width=Math.min(width,explicit);
  if(maximum!==null && maximum>0)width=Math.min(width,maximum);
  width-=inlineExtras(n,rules);
 }
 return Math.max(0,width);
}
function fontWeight(el,rules){
 for(let n=el;n&&n.nodeType===1;n=n.parentElement){const p=effective(n,rules)['font-weight'];if(p){const t=p.v.trim();if(/^\d+(?:\.\d+)?$/.test(t))return {requested:Number(t),selector:p.s};if(t==='bold'||t==='normal')return {requested:t==='bold'?700:400,selector:p.s};}}
 return {requested:400,selector:'default'};
}

module.exports={parseCSS,media,selectInfo,effective,splitOutside,numeric,fontSize,fontWeight,inlineExtras,maxContent,pixels,describe,cssSummary,sheetRules,unsupported};
