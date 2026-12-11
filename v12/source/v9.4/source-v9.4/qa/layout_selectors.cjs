/** Index positional and sizing rules in every linked cascade. Repeated rules in
 * generated kit files are represented once, with a count and example sheet. */
const fs=require('node:fs'),path=require('node:path');
const {stylesheet}=require('./layout_cascade.cjs');
const [frames,rowsPath,out]=process.argv.slice(2);
const sizes=/^(?:width|height|(?:min|max)-(?:width|height)|margin-left|margin-right|padding-left|padding-right|border-left-width|border-right-width|box-sizing|flex-basis|flex-shrink|overflow-x|overflow-y|position|display)$/;
const roles=new Map(),index=new Map();
function seen(selector,key,frame,n){
 if(!selector)return;
 if(!roles.has(selector))roles.set(selector,{});
 const buckets=roles.get(selector);if(!buckets[key])buckets[key]={count:0,frames:new Set(),sample:n};
 buckets[key].count++;buckets[key].frames.add(frame);
}
for(const line of fs.readFileSync(rowsPath,'utf8').trim().split('\n')){
 const r=JSON.parse(line);
 for(const i of r.icons){seen(i.sx,'action glyph width',r.id,i.owner);if(i.sy!==i.sx)seen(i.sy,'action glyph height',r.id,i.owner);}
 for(const a of r.artwork)seen(a.source,'illustration width',r.id,a.owner);
 for(const f of r.fields)seen(f.widthRule,'editable width',r.id,f.node);
}
const files=fs.readdirSync(path.join(frames,'styles')).filter(k=>k.endsWith('.css')&&k!=='fonts.css');
for(const name of files){
 const sheet=stylesheet(fs.readFileSync(path.join(frames,'styles',name),'utf8'),name);
 for(const r of sheet.result){
   const decl=Object.fromEntries(r.decl.filter(([k])=>sizes.test(k)).map(([k,v,i])=>[k,v+(i?' !important':'')]));
   if(!Object.keys(decl).length)continue;
   for(const sel of r.selectors){
     const text=sel.s;
     if(!/(?:^|\W)(?:svg|input|textarea|select|label)(?=\W|$)|role\s*=\s*["']?textbox|\bfield(?:\b|[-_])|\bcomposer(?:\b|[-_])|\bform-(?:plate|label)\b/.test(text))continue;
     const condition=[...r.media.map(x=>'@media '+x),...r.supports.map(x=>'@supports '+x),...r.container.map(x=>'@container '+x),...r.scope.map(x=>'@scope '+x)].join(' and ');
     const category=name.startsWith('kit-')?'source kit':name;
     const key=[category,text,condition,r.layer,JSON.stringify(decl)].join('\t');
     if(!index.has(key))index.set(key,{category,selector:text,condition,layer:r.layer||'unlayered',decl,sheets:new Set(),example:name});
     index.get(key).sheets.add(name);
   }
 }
}
const escape=s=>'"'+String(s??'').replaceAll('"','""')+'"';
const sink=fs.createWriteStream(out);sink.write('sheet_family,selector,condition,layer,geometry_declarations,distinct_sheets,example_sheet,winning_roles_in_final_snapshot_nodes,paint_roles_share_selector\n');
for(const f of index.values()){
 const obs=roles.get(f.selector)||{};
 const desc=Object.entries(obs).map(([k,v])=>k+' '+v.count+' in '+v.frames.size+' frame IDs, e.g. '+v.sample).join(' | ');
 const mixed=Object.keys(obs).some(k=>k.startsWith('action glyph'))&&'illustration width' in obs;
 sink.write([f.category,f.selector.replace(/\s+/g,' '),f.condition,f.layer,JSON.stringify(f.decl),f.sheets.size,f.example,desc,mixed?'yes':''].map(escape).join(',')+'\n');
}
sink.end();
console.log(JSON.stringify({styles:files.length,rules:index.size,observedWinningSelectors:roles.size}));
