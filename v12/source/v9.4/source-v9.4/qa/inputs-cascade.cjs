/* Report the actual loaded declaration winners for compound fields. Run each
   edition in a fresh process so same-named stylesheet caches cannot cross. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {createInterface} = require('node:readline');
const {releaseAssets} = require('./release_assets.cjs');
const {cascade} = require('./layout_cascade.cjs');
const {lengthResolver} = require('./layout_geometry.cjs');
const [deckPath, framesDir, output, referenceFlag] = process.argv.slice(2);
if (!output) throw Error('Usage: node inputs-cascade.cjs DECK SNAPSHOTS OUTPUT [reference-v93]');
const reference = referenceFlag === 'reference-v93';
const release = releaseAssets(deckPath), checksum=release.sha256;
const index = JSON.parse(fs.readFileSync(path.join(framesDir,'frame-index.json'),'utf8'));
assert.equal(index.deckSha256,checksum);
for(const name of reference ? ['v93-forms'] : ['v93-forms','v94-input-restoration']) {
  assert.equal(fs.readFileSync(path.join(framesDir,'styles',name+'.css'),'utf8'),release.text(name+'-css'),
    'Exported styles and embedded payload must match for '+name);
}
const families = new Set([
  'tutor-reading','tutor-exam','capture-card','reader-library','reader-tools','reader-topology-tools','life-mail',
  'calendar-block-new','calendar-block-detail','calendar-block-delete','path-exam-setup','cards','paths',
  'focus-running','focus-paused','v9-c01-companion-live','v9-c02-companion-handoff','v9-c05-draw-sent',
  'v9-c06-claude-marks','v9-m01-tutor-docked','v9-m04-docked-keyboard','money-overview','money-ask',
]);
const ids = index.frames.filter(frame=>families.has(frame.family)).map(frame=>frame.id);
const report = {deckSha256:checksum, reference, snapshots:0, tutor:[], composite:{}, searches:[], otherComposers:[], responsive:[], issues:[]};
const round = x => Math.round(x*100)/100;
const has = (node, cls) => node?.classes.has(cls);
const selector = rule => rule ? {declaration:rule.v, selector:rule.s, sheet:rule.source} : null;
const expect = (yes, what, extra) => { if(!yes) report.issues.push({what,...extra}); };
function audit(f, mode, raw, extraWidth) {
  if (extraWidth) f = {...f,w:extraWidth};
  const ctx = cascade(f,mode,raw,framesDir), sizes = lengthResolver(ctx,f);
  const {style,nodes} = ctx;
  const {capacity,emb,dimensions,bd,font,hidden} = sizes;
  const family = f.family, loc = {frame:f.id, mode, viewport:f.w};
  if (!extraWidth) report.snapshots++;
  const editor = nodes.find(n=>has(n,'tutor-answer-editor'));
  if (editor) {
    const field = editor.p, card = field.p;
    const toolbar = field.c.find(n=>has(n,'tutor-composer-tools'));
    const actions = toolbar.desc().filter(n=>n.t==='button');
    const cardBox=capacity(card), bodyBox=capacity(field), entryBox=capacity(editor);
    const extra=emb(editor,bodyBox.inner), fieldExtra=emb(field,cardBox.inner);
    const start = bd(card,'left') + (sizes.g(field,'padding-left',cardBox.inner)||0) + (sizes.g(editor,'margin-left',bodyBox.inner)||0);
    const clearance = round(cardBox.outer - start - entryBox.outer);
    const widths = actions.map(n=>dimensions(n).w), heights = actions.map(n=>dimensions(n).h);
    const icons = actions.map(n=>dimensions(n.desc().find(child=>child.t==='svg')));
    const required = widths.reduce((sum,width)=>sum+width,0);
    const track = capacity(toolbar).inner;
    const layout=style(editor);
    const wrapping = {
      whiteSpace:selector(layout['white-space']), longToken:selector(layout['overflow-wrap']),
      verticalScroll:selector(layout['overflow-y']), maxHeight:selector(layout['max-height']),
      lineHeight:selector(layout['line-height']), maximumHeightPx:sizes.g(editor,'max-height',f.h),
      verticalPaddingAndBorder:extra.padY+extra.borderY,
      fieldDisplay:selector(style(field).display), fieldRowFlow:style(field)['grid-auto-flow']?.v||'row',
      toolbarFollowsEditor:toolbar.p===field && field.c.indexOf(toolbar)>field.c.indexOf(editor),
      toolbarInFlow:!['fixed','absolute'].includes(style(toolbar).position?.v),
      mainOverflow:selector(style(nodes.find(n=>n.t==='main'))['overflow-y'])
    };
    const row={...loc, card:round(cardBox.outer), gridTrack:round(bodyBox.inner), editor:round(entryBox.outer),
      editorMargins:extra.margin, editorBorder:extra.border, editorPaddingInline:extra.pad, cardFieldPaddingInline:fieldExtra.pad,
      rightClearance:clearance, fontPx:font(editor), placeholder:editor.a['aria-placeholder'],
      toolbarTrack:round(track), toolbarButtons:actions.length, buttonWidth:widths, buttonHeight:heights,
      glyphWidths:icons.map(i=>i.w), glyphHeights:icons.map(i=>i.h), toolbarWrap:style(toolbar)['flex-wrap']?.v,
      oneRowAvailable:required<=track, widthRule:selector(style(editor).width), marginRule:selector(style(editor)['margin-right']),
      borderRule:selector(style(editor)['border-left-width']), fontRule:selector(style(editor).font),writingFlow:wrapping};
    if(extraWidth) report.responsive.push(row); else report.tutor.push(row);
    expect(actions.length===7 && widths.every(x=>x>=44) && heights.every(x=>x>=44),'Seven adequately sized Tutor targets',loc);
    expect(icons.slice(0,-1).every(i=>i.w===22&&i.h===22) && icons.at(-1).w===18,'Tutor tool and send glyph dimensions',loc);
    if(reference) {
      expect(extra.border===2 && style(editor).width?.v==='100%', 'V9.3 nested full-width textbox reproduced',loc);
    } else {
      expect(extra.border===0 && extra.pad===0 && clearance>=0,'Interpreted editor stays inside one card',loc);
      expect(entryBox.outer+extra.margin<=bodyBox.inner+0.01,'Grid child plus both margins fits its track',loc);
      expect(row.toolbarWrap==='wrap' && (required<=track || extraWidth<390),'Toolbar follows its declared wrap contract',loc);
      expect(wrapping.whiteSpace?.declaration==='pre-wrap' && wrapping.longToken?.declaration==='anywhere',
        'Tutor retains literal paragraph breaks and wraps unbroken tokens',loc);
      expect(wrapping.verticalScroll?.declaration==='auto' && wrapping.maximumHeightPx===120 && wrapping.mainOverflow?.declaration==='auto',
        'Long answers scroll inside the editor, and the Tutor page can scroll',loc);
      expect(wrapping.fieldDisplay?.declaration==='grid' && wrapping.fieldRowFlow==='row' &&
        wrapping.toolbarFollowsEditor && wrapping.toolbarInFlow && !hidden(toolbar),
        'Visible toolbar is a separate grid row outside the editor scroll area',loc);
    }
  }
  if(extraWidth) return;
  for(const n of nodes) {
    const parent=n.p;
    let component;
    if(n.t==='input' && has(parent,'pr-search')) component='Reader and Life search';
    if(n.t==='input' && has(parent,'v7-time-input')) component='Time field with clock';
    if(n.t==='textarea' && (has(parent,'v93-card-front') || has(parent,'v93-card-back'))) component='Card face';
    if(component) {
      const fieldBox=emb(n,capacity(parent).inner), wrapper=emb(parent,capacity(parent).cap);
      const row={...loc,controlId:n.a.id||null, inputBorder:fieldBox.border, wrapperBorder:wrapper.border,
        inputBorderRule:selector(style(n)['border-left-width']), wrapperBorderRule:selector(style(parent)['border-left-width']),
        heightRule:selector(style(n)['min-height']), paddingInline:fieldBox.pad, initiallyHidden:hidden(n)};
      (report.composite[component] ||= []).push(row);
      if(!reference) expect(wrapper.border>0 && fieldBox.border===0,'Compound control has one border', {...loc,component,id:n.a.id});
    }
    if(n.t==='input' && n.a.type==='search' && ['cards','paths'].includes(family)){
      report.searches.push({...loc,parent:parent.a.class,name:n.a['aria-label'],borderRule:selector(style(n)['border-left-width'])});
      if(!reference) expect(has(parent,'v7-hub-extra'),'Study search retains original parent',loc);
    }
    if(has(n,'v93-b-companion-draft')){
      const size=emb(n,capacity(parent).inner);
      report.otherComposers.push({...loc,kind:'Browser companion', inputBorder:size.border, minWidth:style(n)['min-width']?.v,
        field:selector(style(n)['border-left-width']), action:parent.c.find(a=>has(a,'v93-b-draft-save'))?.a['aria-label']||'Separate handoff action'});
      expect(size.border===0,'Browser message field remains borderless',loc);
    }
    if(n.t==='input' && n.a.name==='question' && family==='money-overview' || n.t==='textarea' && family==='money-ask'){
      report.otherComposers.push({...loc,kind:'Money question', parent:parent.a.class||parent.t,
        field:selector(style(n)['border-left-width']),minHeight:selector(style(n)['min-height'])});
    }
  }
}
async function main() {
  const child = spawn(process.env.PYTHON || 'python',[path.join(__dirname,'layout_collect.py'),framesDir,'--ids',...ids]);
  child.stderr.pipe(process.stderr);
  const childExit = new Promise((resolve,reject)=>{child.on('close',resolve);child.on('error',reject);});
  for await (const line of createInterface({input:child.stdout,crlfDelay:Infinity})) {
    const [f,m,raw]=JSON.parse(line);
    audit(f,m,raw);
    if(f.id==='tutor-reading-phone' && m==='day') {
      for(const w of [320,350,360,375,414,430]) audit(f,m,raw,w);
    }
  }
  assert.equal(await childExit,0);
  assert.equal(report.snapshots,ids.length*2);
  report.method='Independent selector parser, loaded stylesheet order, inherited variables, LTR box and flex arithmetic. Widths are CSS-pixel source calculations. The 320–430 cases vary internal viewport width; the viewer normally scales its fixed-size sample. No native layout or screenshot is implied.';
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({deckSha256:checksum,snapshots:report.snapshots,issues:report.issues.slice(0,6)}));
  if(report.issues.length)process.exitCode=1;
}
main().catch(error=>{console.error(error);process.exitCode=1;});
