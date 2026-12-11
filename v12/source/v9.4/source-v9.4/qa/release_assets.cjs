/* Extract the shipped style resolution code and assets from the standalone HTML. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib'),crypto=require('node:crypto');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const escapeHTML=x=>String(x??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function releaseAssets(filename){
 const html=fs.readFileSync(filename,'utf8');
 const manifest=new Map();
 for(const m of html.matchAll(/(<script\b[^>]*\bid="deck__board__payload__([\w-]+)"[^>]*>)([\s\S]*?)<\/script>/gi)){
  manifest.set(m[2],{packed:m[3],gzip:m[1].includes('data-encoding="gzip"')});
 }
 const text=key=>{
  const data=manifest.get(key);if(!data)throw Error('Missing packed asset '+key);
  if(data.text===undefined)data.text=data.gzip?zlib.gunzipSync(Buffer.from(data.packed,'base64')).toString('utf8'):data.packed;
  return data.text;
 };
 const bundle=JSON.parse(text('manifest'));
 const scriptStart=html.lastIndexOf('<script>')+8;
 const runtime=html.slice(scriptStart,html.indexOf('</script>',scriptStart));
 const part=(a,b)=>{const i=runtime.indexOf(a),j=runtime.indexOf(b,i);if(i<0||j<i)throw Error('Missing runtime boundary '+a+' / '+b);return runtime.slice(i,j);};
 const themeTag=html.match(/<style\b[^>]*id="source-theme"[^>]*>([\s\S]*?)<\/style>/i);
 if(!themeTag)throw Error('Missing source-theme');
 const styleContext=vm.createContext({bundle,packed:async key=>text(key),$:id=>({textContent:id==='source-theme'?themeTag[1]:text(id)})});
 vm.runInContext(part(' async function baseCssFor(f,original){',' function theme(doc,f)'),styleContext);
 return {bundle,runtime,sha256:hash(html),part,text,cssFor:f=>styleContext.cssFor(f,false)};
}
async function styleIndex(release,folder){
 const dir=path.join(folder,'styles');fs.mkdirSync(dir,{recursive:true});
 const fontCSS=JSON.parse(release.text('fonts')).map(f=>{
   const family=JSON.stringify(f.family),fmt=f.base64.startsWith('d09GMg')?'woff2':'woff';
   return '@font-face{font-family:'+family+';font-style:'+f.style+';font-weight:'+f.weight+';'+(f.unicodeRange?'unicode-range:'+f.unicodeRange+';':'')+'src:url("data:font/'+fmt+';base64,'+f.base64+'") format("'+fmt+'")}';
 }).join('\n');
 fs.writeFileSync(path.join(dir,'fonts.css'),fontCSS);
 const write=(key,css)=>{if(/<\/style/i.test(css))throw Error('Unexpected style boundary '+key);fs.writeFileSync(path.join(dir,key+'.css'),css);return key+'.css';};
 const editionCSS=['foundation','content','app-shell','browser-shell'].map(k=>write('v91-'+k,release.text('v91-'+k+'-css'))).concat(['goals','mindfulness','visuals','integration'].map(k=>write('v92-'+k,release.text('v92-'+k+'-css'))));
 editionCSS.push(...['shell','forms','money-goals','browser'].map(k=>write('v93-'+k,release.text('v93-'+k+'-css'))));
 editionCSS.push(...['shell','input-restoration','calendar','layout-fixes'].map(k=>write('v94-'+k,release.text('v94-'+k+'-css'))));
 const money=write('v9-money',release.text('v9-money-css'));
 const cssCache=new Map(),styles={};
 for(const f of release.bundle.frames){
  const css=await release.cssFor(f),digest=hash(css);
  if(!cssCache.has(digest)){const file=write('kit-'+digest.slice(0,16),css);cssCache.set(digest,file);}
  styles[f.id]=['fonts.css',cssCache.get(digest),...(f.v9Money?[money]:[]),...editionCSS];
 }
 return {styles,sheets:cssCache.size+editionCSS.length+2};
}
module.exports={releaseAssets,styleIndex,hash,escapeHTML};
