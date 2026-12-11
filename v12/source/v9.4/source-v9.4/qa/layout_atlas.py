"""Execute the exported atlas fit closure and shape the narrow header's real labels."""
import argparse
import base64
import hashlib
import io
import json
import re
import subprocess
from pathlib import Path
from lxml import html
from PIL import ImageFont


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('frames',type=Path)
    parser.add_argument('output',type=Path)
    a=parser.parse_args()
    index=a.frames/'index.html'
    doc=html.fromstring(index.read_bytes())
    script=doc.xpath('//script/text()')[0]
    css=doc.xpath('//style/text()')[0]
    assert 'header{display:flex;flex-wrap:wrap;' in css
    assert 'select{max-width:100%;padding:6px 30px 6px 10px;border:1px' in css
    assert '#choose{min-width:0;max-width:100%}' in css
    assert 'main{padding:8px;gap:8px}header{gap:6px 8px}' in css
    assert 'select,a{min-height:48px;font:inherit}' in css
    assert '#choose{flex:1}' in css and 'a{font-size:13px}' in css
    assert re.search(r'#canvas\{[^}]*padding:8px\}',css)
    closure=script[script.index('function fit()'):script.index('function show()')]
    manifest=json.loads((a.frames/'frame-index.json').read_text())
    dimensions=sorted({(f['w'],f['h']) for f in manifest['frames']})
    clients=[(0,0),(16,16),(320,0),(320,8),(320,16),(320,17),(320,18),(320,72),
             (304,300),(374,650),(1162,600),(2000,2000)]
    harness="""
const fs=require('node:fs'),vm=require('node:vm');
const {closure,dimensions,clients}=JSON.parse(fs.readFileSync(0));
const results=[];
for(const [w,h] of dimensions){
  const canvas={},slot={style:{}},view={style:{}};
  const target={canvas,slot,view,pick:{selectedOptions:[{dataset:{w,h}}]}};
  vm.createContext(target);vm.runInContext(closure,target);
  for(const [clientWidth,clientHeight] of clients){
    Object.assign(canvas,{clientWidth,clientHeight});target.fit();
    const n=Number(view.style.transform.match(/^scale\\((.+)\\)$/)[1]);
    const sw=parseFloat(slot.style.width),sh=parseFloat(slot.style.height);
    const scale=Math.max(0,Math.min(1,(clientWidth-16)/w,(clientHeight-16)/h));
    const passed=Number.isFinite(n)&&n===scale&&sw===Math.floor(w*n)&&sh===Math.floor(h*n)
      &&sw>=0&&sh>=0&&sw<=Math.max(0,clientWidth-16)&&sh<=Math.max(0,clientHeight-16)
      &&view.style.width===w+'px'&&view.style.height===h+'px';
    results.push({native:[w,h],canvasClient:[clientWidth,clientHeight],scale:n,allocatedSlot:[sw,sh],passed});
  }
}
console.log(JSON.stringify(results));
"""
    fit=json.loads(subprocess.check_output(['node','-e',harness],input=json.dumps(dict(closure=closure,dimensions=dimensions,clients=clients)),text=True))
    assert fit and all(r['passed'] for r in fit), 'Atlas fit produced an invalid scale or bounds'
    faces=(a.frames/'styles/fonts.css').read_text()
    binary=base64.b64decode(re.search(r'font-family:"Lemma v7 Instrument Sans";[^}]+?base64,([^"]+)',faces)[1])
    def measure(caption,px,weight):
        f=ImageFont.truetype(io.BytesIO(binary),px*8)
        f.set_variation_by_axes([weight])
        return f.getlength(caption)/8
    appearance=doc.get_element_by_id('mode')
    mode=max(measure(txt,15,400) for txt in appearance.xpath('.//option/text()'))+42
    modetitle=measure(appearance.getparent().find('span').text,12,600)
    link=measure(doc.get_element_by_id('open').text,13,400)
    chooser=doc.get_element_by_id('choose')
    title=measure(chooser.find('span').text,12,600)
    options=chooser.xpath('.//option/text()')
    longest=max(((measure(txt,15,400),txt) for txt in options))
    headers=[]
    for screen in (320,360,390,650):
        inner=screen-16
        rest=inner-max(mode,modetitle)-link-16
        headers.append(dict(viewport=screen,row=inner,screenPickerRemaining=round(rest,2),labelAdvance=round(title,2),
            labelSlack=round(rest-title,2),remainingSelectCaptionAfterPadding=round(rest-42,2),minControlHeight=48))
    assert min(r['labelSlack'] for r in headers)>0
    result={'sourceReleaseSHA256':manifest['deckSha256'],'atlasSHA256':hashlib.sha256(index.read_bytes()).hexdigest(),
            'method':'Executed unmodified fit() with explicit client dimensions, including zero height, padding only, one free pixel and recovery. CSS and embedded font arithmetic estimates the resting narrow control row. Native select arrows, system menu and actual wrapping require a browser.',
            'fitCases':fit,'narrowHeader':headers,'measuredAppearanceControl':round(max(mode,modetitle),2),'openLink':round(link,2),
            'longestScreenOption':longest[1],'longestOptionAdvance':round(longest[0],2),
            'methodLimits':'The full screen selector caption truncates in compact layouts. Its associated label and mode selector stay available. At widths below this range the flex header can wrap.'}
    a.output.write_text(json.dumps(result,ensure_ascii=False,indent=1)+'\n')
    print(len(fit),'fit cases, narrow headers',headers[0])


if __name__=='__main__':
    main()
