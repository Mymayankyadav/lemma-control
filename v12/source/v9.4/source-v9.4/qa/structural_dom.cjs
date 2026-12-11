/* Structural test adapter for the mounted source templates. lxml parses HTML and
   Sizzle 2.3.6 matches selectors. No display, style cascade, or layout engine. */
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const {spawn,spawnSync}=require('node:child_process');
const {bindEvents,StructuralEvent}=require('./event_adapter.cjs');
const bundled=path.join(__dirname,'vendor','jquery.js');
const jquery=fs.readFileSync(fs.existsSync(bundled)?bundled:'/usr/share/javascript/jquery/jquery.js','utf8');
const first=jquery.indexOf('var Sizzle ='),last=jquery.indexOf('jQuery.find = Sizzle;',first);
if(first<0 || last<first)throw Error('Sizzle selector engine absent from the bundled jQuery source');
const selectorEngine=jquery.slice(first,last);
let Sizzle,service,scopeNo=0,cacheBytes=0,singleShot=false;
const fragmentCache=new Map(), foldSpecs=new Map(),foldKeys=new Map();
function selectors(value){
 return value.replace(/\[([\w:-]+)\s*(\*=|\^=|\$=|~=|\|=|=)\s*(["'])(.*?)\3\s+i\s*\]/gi,(whole,attr,op,q,v)=>{
   let key=foldKeys.get(whole);if(!key){key=String(foldKeys.size+1);foldKeys.set(whole,key);foldSpecs.set(key,[attr,op,v.toLowerCase()]);}
   return ':domfold('+key+')';
 });
}
function parseHTML(source){
  if(!source)return [];
  if(fragmentCache.has(source))return fragmentCache.get(source);
  const parser=path.join(__dirname,'dom_tree.py');
  if(!service&&!singleShot){
    service=spawn(process.env.PYTHON||'python',[parser],{stdio:['pipe','pipe','inherit']});
    if(service.stdin?._handle?.setBlocking&&service.stdout?._handle?.setBlocking){
      service.stdin._handle.setBlocking(true);service.stdout._handle.setBlocking(true);
    }else{
      service.kill();service=null;singleShot=true;
    }
  }
  const bytes=Buffer.from(JSON.stringify(source)+'\n');
  const parts=[];
  if(singleShot){
    const result=spawnSync(process.env.PYTHON||'python',[parser],{input:bytes,maxBuffer:48*1024*1024});
    if(result.error||result.status!==0)throw result.error||Error(result.stderr.toString('utf8'));
    parts.push(result.stdout);
  }else{
    for(let n=0;n<bytes.length;){n+=fs.writeSync(service.stdin._handle.fd,bytes,n,bytes.length-n);}
    while(true){
      const buf=Buffer.alloc(65536),n=fs.readSync(service.stdout._handle.fd,buf,0,buf.length);
      if(!n)throw new Error('HTML parser pipe closed');
      parts.push(buf.subarray(0,n));if(buf[n-1]===10)break;
    }
  }
  const answer=JSON.parse(Buffer.concat(parts).toString('utf8'));
  if(answer.error)throw new Error(answer.error);
  // Full-frame grounds and generated views are unique. Caching those large
  // trees slows a corpus pass and cannot benefit later selector operations.
  if(bytes.length<=64*1024){
    while(fragmentCache.size>=2500||cacheBytes+bytes.length>12*1024*1024){
      const oldest=fragmentCache.keys().next().value;
      cacheBytes-=Buffer.byteLength(JSON.stringify(oldest)+'\n');fragmentCache.delete(oldest);
    }
    fragmentCache.set(source,answer.tree);cacheBytes+=bytes.length;
  }
  return answer.tree;
}
const escapeText=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const escapeAttr=s=>escapeText(s).replace(/"/g,'&quot;');
const dash=s=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
const camel=s=>s.replace(/-([a-z])/g,(_,c)=>c.toUpperCase());
const voidTags=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
class Base {
  constructor(doc,type){this.ownerDocument=doc;this.nodeType=type;this.parentNode=null;this.childNodes=[];}
  get parentElement(){return this.parentNode?.nodeType===1?this.parentNode:null;}
  get firstChild(){return this.childNodes[0]||null;}
  get lastChild(){return this.childNodes.at(-1)||null;}
  get nextSibling(){const a=this.parentNode?.childNodes;return a?.[a.indexOf(this)+1]||null;}
  get previousSibling(){const a=this.parentNode?.childNodes;return a?.[a.indexOf(this)-1]||null;}
  get firstElementChild(){return this.children[0]||null;}
  get lastElementChild(){return this.children.at(-1)||null;}
  get nextElementSibling(){let n=this.nextSibling;while(n && n.nodeType!==1)n=n.nextSibling;return n;}
  get previousElementSibling(){let n=this.previousSibling;while(n&&n.nodeType!==1)n=n.previousSibling;return n;}
  get children(){return this.childNodes.filter(n=>n.nodeType===1);}
  get childElementCount(){return this.children.length;}
  get isConnected(){let n=this;while(n.parentNode)n=n.parentNode;return n.nodeType===9;}
  get textContent(){return this.childNodes.map(n=>n.textContent).join('');}
  set textContent(value){this.replaceChildren(...(value? [String(value)] : []));}
  contains(other){for(let n=other;n;n=n.parentNode)if(n===this)return true;return false;}
  remove(){if(this.parentNode)this.parentNode.removeChild(this);}
  removeChild(child){const i=this.childNodes.indexOf(child);if(i<0)throw Error('removeChild target absent');this.childNodes.splice(i,1);child.parentNode=null;return child;}
  appendChild(child){return this.insertBefore(child,null);}
  insertBefore(child,ref){
    if(typeof child==='string')child=(this.ownerDocument||this).createTextNode(child);
    if(child.nodeType===11){for(const c of [...child.childNodes])this.insertBefore(c,ref);return child;}
    if(child===ref)return child;
    child.remove();
    const i=ref===null?this.childNodes.length:this.childNodes.indexOf(ref);
    if(i<0)throw Error('insertBefore target absent');
    if(child.contains(this))throw Error('Insertion cycle');
    const doc=this.ownerDocument||this;
    if(child.ownerDocument!==doc){const adopt=n=>{n.ownerDocument=doc;for(const c of n.childNodes)adopt(c);};adopt(child);}
    child.parentNode=this;this.childNodes.splice(i,0,child);return child;
  }
  append(...children){for(const child of children)this.appendChild(child);}
  prepend(...children){const first=this.firstChild;for(const child of children)this.insertBefore(child,first);}
  before(...nodes){if(this.parentNode)for(const n of nodes)this.parentNode.insertBefore(n,this);}
  after(...nodes){const ref=this.nextSibling;if(this.parentNode)for(const n of nodes)this.parentNode.insertBefore(n,ref);}
  replaceWith(...nodes){if(this.parentNode){this.before(...nodes);this.remove();}}
  replaceChildren(...nodes){for(const n of [...this.childNodes])this.removeChild(n);this.append(...nodes);}
  replaceChild(node,old){this.insertBefore(node,old);this.removeChild(old);return old;}
  getElementsByTagName(name){
    const all=[],k=name.toLowerCase();
    const walk=n=>{for(const c of n.childNodes)if(c.nodeType===1){if(k==='*'||c.localName===k)all.push(c);walk(c);}};walk(this);return all;
  }
  getElementsByClassName(name){const a=name.split(/\s+/);return this.getElementsByTagName('*').filter(n=>a.every(c=>n.classList.contains(c)));}
  querySelectorAll(sel){
    sel=selectors(sel);
    if(!sel.includes(':scope'))return Sizzle(sel,this);
    const scope='data-test-scope-'+ ++scopeNo;
    this.setAttribute(scope,'');
    try{return Sizzle(sel.replace(/:scope/g,'['+scope+']'),null,[],this.getElementsByTagName('*'));}
    finally{this.removeAttribute(scope);}
  }
  querySelector(sel){return this.querySelectorAll(sel)[0]||null;}
  addEventListener(name,fn){(this._listeners||={})[name]||=[];this._listeners[name].push(fn);}
  removeEventListener(name,fn){if(this._listeners?.[name])this._listeners[name]=this._listeners[name].filter(f=>f!==fn);}
  cloneNode(deep){const copy=(this.ownerDocument||this)._from(this.nodeType===3?this.nodeValue:[this.localName,Object.fromEntries(this._attrs),[]]);if(deep)for(const c of this.childNodes)copy.append(c.cloneNode(true));return copy;}
}
class Text extends Base{
  constructor(doc,value,type=3){super(doc,type);this.nodeName=type===8?'#comment':'#text';this.nodeValue=String(value);}
  get textContent(){return this.nodeValue;}set textContent(v){this.nodeValue=String(v);}
  get outerHTML(){return this.nodeType===8?'<!--'+this.nodeValue+'-->':escapeText(this.nodeValue);}
}
class Element extends Base{
  constructor(doc,tag,attrs={}){
    super(doc,1);this.localName=tag.toLowerCase();this.tagName=this.nodeName=tag.toUpperCase();
    this.namespaceURI='http://www.w3.org/1999/xhtml';this._attrs=new Map(Object.entries(attrs));
    this.dataset=new Proxy({},{get:(_,k)=>typeof k==='string'?(this.getAttribute('data-'+dash(k))??undefined):undefined,set:(_,k,v)=>{this.setAttribute('data-'+dash(k),v);return true;},deleteProperty:(_,k)=>{this.removeAttribute('data-'+dash(k));return true;},ownKeys:()=>[...this._attrs.keys()].filter(k=>k.startsWith('data-')).map(k=>camel(k.slice(5))),getOwnPropertyDescriptor:()=>({enumerable:true,configurable:true})});
    const tokens=()=>this.className.split(/\s+/).filter(Boolean),put=a=>{this.className=[...new Set(a)].join(' ');};
    this.classList={contains:v=>tokens().includes(v),add:(...v)=>put([...tokens(),...v]),remove:(...v)=>put(tokens().filter(t=>!v.includes(t))), replace:(a,b)=>{const had=tokens().includes(a);if(had)put(tokens().map(t=>t===a?b:t));return had;}, toggle:(v,b)=>{const add=b??!tokens().includes(v);if(add)this.classList.add(v);else this.classList.remove(v);return add;},[Symbol.iterator]:function*(){yield* tokens();}};
    const decls=()=>new Map((this.getAttribute('style')||'').split(';').filter(s=>s.includes(':')).map(s=>[s.slice(0,s.indexOf(':')).trim(),s.slice(s.indexOf(':')+1).trim()]));
    const style={setProperty:(k,v,priority)=>{const m=decls();m.set(k,String(v)+(priority?' !'+priority:''));this.setAttribute('style',[...m].map(([a,b])=>a+':'+b).join(';'));},getPropertyValue:k=>decls().get(k)||'',removeProperty:k=>{const m=decls(),v=m.get(k);m.delete(k);this.setAttribute('style',[...m].map(([a,b])=>a+':'+b).join(';'));return v||'';}};
    this.style=new Proxy(style,{get:(o,k)=>k==='cssText'?this.getAttribute('style')||'':k in o?o[k]:style.getPropertyValue(dash(k)),set:(o,k,v)=>{if(k==='cssText')this.setAttribute('style',v);else style.setProperty(dash(k),v);return true;}});
  }
  get attributes(){return [...this._attrs].map(([name,value])=>({name,value}));}
  getAttribute(k){return this._attrs.get(k)??null;}setAttribute(k,v){this._attrs.set(k,String(v));}removeAttribute(k){this._attrs.delete(k);}hasAttribute(k){return this._attrs.has(k);}
  getAttributeNode(k){return this.hasAttribute(k)?{value:this.getAttribute(k),specified:true}:null;}
  toggleAttribute(k,force){const val=force??!this.hasAttribute(k);if(val)this.setAttribute(k,'');else this.removeAttribute(k);return val;}
  matches(s){return Sizzle.matchesSelector(this,selectors(s));}
  closest(s){for(let n=this;n?.nodeType===1;n=n.parentElement)if(n.matches(s))return n;return null;}
  getBoundingClientRect(){this.ownerDocument.geometryReads++;return {x:0,y:0,left:0,right:0,top:0,bottom:0,width:0,height:0};}
  get innerText(){return this.textContent;}set innerText(s){this.textContent=s;}
  get innerHTML(){return this.childNodes.map(c=>c.outerHTML).join('');}set innerHTML(s){this.replaceChildren(...parseHTML(String(s)).map(t=>this.ownerDocument._from(t)));}
  get outerHTML(){const t=this.localName,a=[...this._attrs].map(([k,v])=>' '+k+'="'+escapeAttr(v)+'"').join('');return '<'+t+a+'>'+(voidTags.has(t)?'':this.innerHTML+'</'+t+'>');}
  insertAdjacentHTML(where,s){const n=parseHTML(s).map(t=>this.ownerDocument._from(t));({afterbegin:()=>this.prepend(...n),beforeend:()=>this.append(...n),beforebegin:()=>this.before(...n),afterend:()=>this.after(...n)})[where.toLowerCase()]();}
}
for(const [key,attr]of Object.entries({id:'id',className:'class',title:'title',role:'role',type:'type',name:'name',lang:'lang',href:'href',value:'value',placeholder:'placeholder',tabIndex:'tabindex'}))Object.defineProperty(Element.prototype,key,{get(){return this.getAttribute(attr)||'';},set(v){this.setAttribute(attr,v);}});
for(const attr of ['hidden','disabled','inert','checked','open'])Object.defineProperty(Element.prototype,attr,{get(){return this.hasAttribute(attr);},set(v){this.toggleAttribute(attr,!!v);}});
class Document extends Base {
  constructor(tree=['html',{},[['head',{},[]],['body',{},[]]]]){
    super(null,9);this.nodeName='#document';this.geometryReads=0;this.fonts={ready:Promise.resolve()};this.defaultView={top:null,requestAnimationFrame:()=>0,addEventListener:()=>{},setTimeout,clearTimeout};this.defaultView.top=this.defaultView;
    this.documentElement=this._from(tree);this.append(this.documentElement);
    this.scrollingElement=this.documentElement;this.head=this.documentElement.children.find(x=>x.localName==='head');this.body=this.documentElement.children.find(x=>x.localName==='body');this.activeElement=this.body;this.defaultView.Event=StructuralEvent;this.defaultView.KeyboardEvent=StructuralEvent;this.defaultView.MouseEvent=StructuralEvent;
  }
  _from(tree){if(typeof tree==='string')return new Text(this,tree);const [tag,attrs,ch]=tree,el=new Element(this,tag,attrs);for(const c of ch)el.append(this._from(c));return el;}
  getElementById(id){return this.getElementsByTagName('*').find(n=>n.id===id)||null;}
  getElementsByName(name){return this.getElementsByTagName('*').filter(n=>n.name===name);}
  createElement(tag){return new Element(this,tag);}createElementNS(ns,t){const e=this.createElement(t);e.namespaceURI=ns;return e;}
  createTextNode(t){return new Text(this,t);}createComment(t){return new Text(this,t,8);}
  createDocumentFragment(){return new Base(this,11);}
  createTreeWalker(root,show){const nodes=[];const walk=n=>{for(const c of n.childNodes){if(show===-1 || show===0xffffffff || (show & (1 << (c.nodeType-1))))nodes.push(c);walk(c);}};walk(root);let i=0;return{currentNode:root,nextNode(){const c=nodes[i++]||null;if(c)this.currentNode=c;return c;}};}
  importNode(node,deep){const rec=n=>{if(n.nodeType!==1)return this.createTextNode(n.textContent);const e=this.createElement(n.localName);for(const a of n.attributes)e.setAttribute(a.name,a.value);if(deep)for(const c of n.childNodes)e.append(rec(c));return e;};return rec(node);}
}
bindEvents(Base,Element,Document);
const initDoc=new Document();
const sc={window:{document:initDoc,location:{hash:''}}};
vm.runInNewContext(selectorEngine,sc);
Sizzle=sc.Sizzle;
Sizzle.selectors.pseudos.domfold=Sizzle.selectors.createPseudo(key=>el=>{
 const [a,op,v]=foldSpecs.get(key),raw=el.getAttribute(a);if(raw===null)return false;
 const t=raw.toLowerCase();switch(op){case '*=':return t.includes(v);case '^=':return t.startsWith(v);case '$=':return t.endsWith(v);case '~=':return t.split(/\s+/).includes(v);case '|=':return t===v||t.startsWith(v+'-');default:return t===v;}
});
for(const pseudo of ['is','where'])Sizzle.selectors.pseudos[pseudo]=Sizzle.selectors.createPseudo(s=>el=>Sizzle.matchesSelector(el,s));
function finish(){if(service){service.stdin.end();service=null;}}
module.exports={Document,Element,StructuralEvent,parseHTML,finish};
