/* Evaluate the shipped viewer's sizing algebra for every manifest frame.
   Stage rectangles and caption heights are explicit fixtures. */
const fs=require('node:fs'),vm=require('node:vm');
const {releaseAssets}=require('./release_assets.cjs');
const [html,out]=process.argv.slice(2);
const release=releaseAssets(html),{part}=release;
const script=part(' function dimensions(f){',' function makePane(')+part(' function captionHeight(pane)',' let scaleRequest');
const scenarios=[
 ['phone',390,844,390,708],['phone-short',393,700,393,564],['small-phone',320,480,320,344],
 ['phone-keyboard',390,410,390,274],['short-landscape',844,390,844,294],['folded',280,653,280,510],
 ['tablet-portrait',768,1024,768,882],['tablet-landscape',1180,820,1180,678],
 ['desktop',1440,900,1440,758],['desktop-with-panel',1440,900,1040,728],['wide',1920,1080,1710,920]
];
const rect=(left,top,width,height)=>({left,top,width,height,right:left+width,bottom:top+height});
const px=n=>parseFloat(n)||0,failures=[],sample=[];
let assertions=0,cases=0;
for(const [name,windowW,windowH,stageW,stageH] of scenarios){
 for(const caption of [0,21,42]){
  const compact=windowW<700,panes=new Map(),state={view:'review',zoom:'fit',exporting:false};
  const style={paddingLeft:compact?'5px':'10px',paddingRight:compact?'5px':'10px',paddingTop:compact?'5px':'8px',paddingBottom:compact?'5px':'8px',columnGap:compact?'6px':'12px',rowGap:compact?'6px':'12px'};
  const stage={dataset:{},style,classList:{toggle(){}}};
  const viewport={dataset:{},clientWidth:stageW,clientHeight:stageH,scrollLeft:0,scrollTop:0,scrollTo(x,y){this.scrollLeft=x;this.scrollTop=y;},scrollBy(x,y){this.scrollLeft+=x;this.scrollTop+=y;},getBoundingClientRect(){return rect(0,0,this.clientWidth,this.clientHeight);}};
  const controls={'stage-scroll':viewport,'review-stage':stage,'zoom-readout':{},zoom:{querySelector:()=>({})}};
  const ctx=vm.createContext({state,panes,$:k=>controls[k],viewportHeight:()=>windowH,document:{documentElement:{style:{setProperty(){}}}},getComputedStyle:n=>n.style,cssPixels:(el,k)=>px(el[k])});
  vm.runInContext(script,ctx);
  for(const frame of release.bundle.frames){
   viewport.clientWidth=stageW;viewport.clientHeight=stageH;state.zoom='fit';state.exporting=false;panes.clear();
   const dims=ctx.dimensions(frame);
   const cap=caption?{offsetHeight:caption,style:{marginTop:'0px',marginBottom:'0px'}}:null;
   const p={frame,dimensions:dims,pane:{classList:{toggle(){}},querySelector:()=>cap,style:{}},wrap:{style:{},getBoundingClientRect(){return rect(0,caption,px(this.style.width),px(this.style.height));}},shell:{style:{}}};
   panes.set(frame.id,p);
   const check=(condition,kind)=>{assertions++;if(!condition)failures.push({frame:frame.id,scenario:name,caption,kind});};
   const fit=()=>[px(p.wrap.style.width)+px(style.paddingLeft)+px(style.paddingRight),px(p.wrap.style.height)+caption+px(style.paddingTop)+px(style.paddingBottom)];
   ctx.scalePanes();cases++;
   const start=fit();check(start[0]<=stageW && start[1]<=stageH && Number(stage.dataset.scale)>0,'fitExtent');
   check(dims.chrome===0&&dims.w===frame.width+dims.border&&dims.h===frame.height+dims.border,'outerDecoration');
   if(caption===21 && ['today-after-phone','today-after-ipad','today-after-web','v9-s07-desktop-bar-web'].includes(frame.id))sample.push({frame:frame.id,scenario:name,scale:Number(stage.dataset.scale),extent:start});
   for(const z of ['0.25','0.5','0.75','1','1.5','2']){
    ctx.changeZoom(z);check(Number(stage.dataset.scale)===Number(z),'inspectionScale');
    viewport.scrollLeft=19;viewport.scrollTop=38;ctx.changeZoom('fit');
    check(viewport.scrollLeft===0&&viewport.scrollTop===0&&fit().join(',')===start.join(','),'returnToFit');
   }
   ctx.changeZoom('width');check(fit()[0]<=stageW,'fitWidth');
   viewport.clientHeight=Math.max(95,Math.floor(stageH*.68));viewport.clientWidth=Math.max(155,Math.floor(stageW*.72));ctx.changeZoom('fit');
   const small=fit();check(small[0]<=viewport.clientWidth&&small[1]<=viewport.clientHeight,'resizedFit');
   state.exporting=true;ctx.scalePanes();check(p.shell.style.transform==='none'&&px(p.wrap.style.width)===frame.width&&px(p.wrap.style.height)===frame.height,'nativeExport');
  }
 }
}
const outerBorderCases=require('./check_outer_borders.cjs').measureOuterBorders(html,release);
for(const c of outerBorderCases)if(!c.matched)failures.push({kind:'CSS border disagrees with dimensions',...c});
const result={outerBorderCases,deckSha256:release.sha256,frames:release.bundle.frames.length,scenarios:scenarios.length,captionHeights:[0,21,42],cases,assertions,failures,samples:sample,
 method:'Actual dimensions(), previewLayout(), scalePanes() and zoom functions from the integrated HTML. Synthetic stage sizes and captions are named fixtures. This is sizing arithmetic, not browser rendering.'};
fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({frames:result.frames,cases,assertions,failed:failures.length}));
process.exitCode=failures.length?1:0;
