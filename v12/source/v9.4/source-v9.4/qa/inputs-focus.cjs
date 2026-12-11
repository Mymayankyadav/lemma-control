/* Select one focus target in the actual exported tree and run the declaration
   cascade. Marker attributes have the same specificity as the focus pseudos. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const {cascade}=require('./layout_cascade.cjs');
const {releaseAssets}=require('./release_assets.cjs');
const [filename,snapshots,output]=process.argv.slice(2);
if(!output)throw Error('Usage: node inputs-focus.cjs DECK SNAPSHOTS OUTPUT');
const release=releaseAssets(filename),sha=release.sha256;
assert.equal(JSON.parse(fs.readFileSync(path.join(snapshots,'frame-index.json'))).deckSha256,sha);
const ids=['tutor-reading-phone','tutor-exam-web','calendar-block-new-phone','path-exam-setup-ipad',
  'capture-card-phone','reader-library-phone','reader-tools-web','life-mail-ipad'];
const docs=execFileSync(process.env.PYTHON||'python',[path.join(__dirname,'layout_collect.py'),snapshots,'--ids',...ids],
  {encoding:'utf8',maxBuffer:64*1024*1024}).trim().split('\n').map(JSON.parse);
const cssCache=new Map();
function sheet(filename,forced){
  const key=filename+'|'+forced;
  if(cssCache.has(key))return cssCache.get(key);
  let css=fs.readFileSync(filename,'utf8')
    .replace(/(?<!\\):focus-visible\b/g,'[data-qa-focus-visible]')
    .replace(/(?<!\\):focus-within\b/g,'[data-qa-focus-within]')
    .replace(/(?<!\\):focus\b/g,'[data-qa-focus]')
    .replace(/(?<=[{;])(\s*)(outline(?:-(?:offset|color|width|style))?|box-shadow)\s*:/gi,'$1--qa-$2:');
  css=css.replace(/\(forced-colors:\s*(active|none)\)/gi,(_,v)=>(v.toLowerCase()==='active')===forced?'(min-width:0px)':'(max-width:0px)');
  cssCache.set(key,css);
  return css;
}
const has=(n,cls)=>(n?.[1].class||'').split(/\s+/).includes(cls);
function walks(raw,parents=[],out=[]){out.push([raw,parents]);for(const child of raw[2])walks(child,[...parents,raw],out);return out;}
const report={deckSha256:sha,rows:[],issues:[]};
const palettes=vm.runInNewContext(release.part('const V91_PALETTES =','\n});')+'\n}); V91_PALETTES;');
function luminance(hex){
  const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
    .map(n=>n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4);
  return 0.2126*r+0.7152*g+0.0722*b;
}
function contrast(a,b){
  const [hi,lo]=[luminance(a),luminance(b)].sort((x,y)=>y-x);
  return Math.round((hi+0.05)/(lo+0.05)*100)/100;
}
report.tutorColors=Object.entries(palettes).map(([name,p])=>({
  name,editorTextOnCard:contrast(p.text,p.surface),placeholderOnCard:contrast(p.tertiary,p.surface),
  focusOnCard:contrast(p.focus,p.surface),focusOnPage:contrast(p.focus,p.page)
}));
for(const palette of report.tutorColors){
  if(palette.editorTextOnCard<4.5||palette.placeholderOnCard<4.5||
      palette.focusOnCard<3||palette.focusOnPage<3)report.issues.push({palette});
}
for(const [frame,mode,source] of docs)for(const forced of [false,true]){
  const raw=structuredClone(source);
  const nodes=walks(raw),targets=nodes.filter(([n,parents])=>{
    const p=parents.at(-1);return has(n,'tutor-answer-editor')||n[0]==='input'&&(has(p,'v7-time-input')||has(p,'pr-search'))||
      n[0]==='textarea'&&(has(p,'v93-card-front')||has(p,'v93-card-back'));
  });
  assert.ok(targets.length);
  for(const [field,parents] of targets){
    const host=parents.findLast(n=>has(n,'writing-composer-card')||has(n,'v7-time-input')||has(n,'pr-search')||has(n,'v93-card-front')||has(n,'v93-card-back'));
    assert.ok(host);
    field[1]['data-qa-focus-visible']='';field[1]['data-qa-focus']='';field[1]['data-qa-inspected-field']='';
    for(const ancestor of [...parents,field])ancestor[1]['data-qa-focus-within']='';
    host[1]['data-qa-inspected-host']='';
    const model=structuredClone(raw),head=model[2].find(n=>n[0]==='head');
    head[2]=head[2].flatMap(n=>{
      if(n[0]!=='link'||n[1].rel!=='stylesheet')return [n];
      const name=path.basename(n[1].href);if(name==='fonts.css')return [];
      return [['style',{},[],sheet(path.join(snapshots,'styles',name),forced)]];
    });
    const c=cascade(frame,mode,model,snapshots);
    const child=c.nodes.find(n=>'data-qa-inspected-field' in n.a),parent=c.nodes.find(n=>'data-qa-inspected-host' in n.a);
    const s=c.style(child),p=c.style(parent);
    const row={frame:frame.id,mode,forcedColors:forced,field:field[1].id||field[1].placeholder,host:host[1].class,
      fieldOutline:s['--qa-outline']?.v||null,fieldShadow:s['--qa-box-shadow']?.v||null,
      hostOutline:p['--qa-outline']?.v||null,hostColor:p['--qa-outline-color']?.v||null};
    report.rows.push(row);
    if(row.fieldOutline!=='none'||row.fieldShadow!=='none'||!/^2px solid/.test(row.hostOutline||'')||
        forced&&row.hostColor!=='Highlight')report.issues.push(row);
    delete field[1]['data-qa-focus'];delete field[1]['data-qa-focus-visible'];delete field[1]['data-qa-inspected-field'];
    for(const ancestor of [...parents,field])delete ancestor[1]['data-qa-focus-within'];
    delete host[1]['data-qa-inspected-host'];
  }
}
report.method='Focus-visible and focus-within states are represented with test attributes of the same specificity. The original stylesheet order, layers, active selectors, importance and ordinary/forced-colors conditional states determine the declaration winners. Relative luminance checks use the six shipped palette token sets. No OS focus, system color or screen-reader output is simulated.';
fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({samples:report.rows.length,issues:report.issues.slice(0,2)}));
if(report.issues.length)process.exitCode=1;
