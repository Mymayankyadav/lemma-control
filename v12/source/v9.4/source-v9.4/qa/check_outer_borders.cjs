const fs=require('node:fs');
const {Document,finish}=require('./structural_dom.cjs');
const {parseCSS,selectInfo,effective,media,unsupported}=require('./declared_css.cjs');
function measureOuterBorders(htmlFile,release){
 const html=fs.readFileSync(htmlFile,'utf8'),styles=[...html.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi)];
 const result=[];
 for(const mode of ['standard','export'])for(const device of ['phone','ipad','web'])for(const browser of [false,true]){
   const d=new Document();d.documentElement.toggleAttribute('data-review-open',true);
   if(mode==='export')d.documentElement.classList.add('export-mode');
   const stage=d.createElement('section');stage.id='review-stage';d.body.append(stage);
   const pane=d.createElement('article');pane.className='frame-pane';stage.append(pane);
   const wrap=d.createElement('div');wrap.className='device-wrap';pane.append(wrap);
   const el=d.createElement('div');el.className='device-shell device-'+device+(browser?' device-browser':'');wrap.append(el);
   const f=release.bundle.frames.find(x=>x.device===device),viewport={device,w:f.width,h:f.height};
   const rules=new Map();let order=0;
   for(const [i,s]of styles.entries()){
    if(/media="not all"/.test(s[1]))continue;
    for(const r of parseCSS(s[2],release.sha256+'-viewer-'+i)){
      if(!r.conds.every(q=>media(q,viewport,'day')))continue;
      const sel=selectInfo(r.s);if(!sel)continue;if(!rules.has(sel.key))rules.set(sel.key,[]);
      rules.get(sel.key).push({rule:r,order:order++,specificity:sel.specificity});
    }
   }
   const applied=effective(el,rules),edge=side=>{
    const style=applied['border-'+side+'-style']?.v,width=applied['border-'+side+'-width']?.v;
    if(style==='none'||style==='hidden')return 0;
    return /^\d+(?:\.\d+)?px$/.test(width||'')?parseFloat(width):width==='0'?0:null;
   };
   const runtime=require('node:vm').createContext({state:{exporting:mode==='export'}});
   require('node:vm').runInContext(release.part(' function dimensions(f){',' function makePane('),runtime);
   const geometry=runtime.dimensions(f),left=edge('left'),right=edge('right');
   result.push({mode,device,browser,cssLeft:left,cssRight:right,dimensionBorder:geometry.border,boxSizing:applied['box-sizing']?.v||null,
    matched:left!==null&&right!==null&&left+right===geometry.border&&applied['box-sizing']?.v==='border-box',
    borderRule:applied['border-left-width']?.s||null});
 }
 finish();return result;
}
module.exports={measureOuterBorders};
