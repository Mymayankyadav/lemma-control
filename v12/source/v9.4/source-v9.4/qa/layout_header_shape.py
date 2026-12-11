"""Shape the header's actual text runs. Compute one-line intrinsic width, the
width reserved for controls, and the remaining non-overlapping title budget."""
import argparse, base64, io, json, re
from functools import lru_cache
from pathlib import Path

from PIL import ImageFont


def run(frames, source, out):
    faces = {}
    for b in re.findall(r'@font-face\{([^}]+)\}', (frames/'styles/fonts.css').read_text()):
        family = re.search(r'font-family:"([^"]+)"', b)[1]
        if 'font-style:normal' in b:
            faces[family] = base64.b64decode(re.search('base64,([^"]+)', b)[1])

    @lru_cache(maxsize=300)
    def face(name, px, weight):
        font = ImageFont.truetype(io.BytesIO(faces[name]), round(px*8))
        try:
            axis=font.get_variation_axes()[0]
            font.set_variation_by_axes([min(axis['maximum'],max(axis['minimum'],weight))])
        except OSError:
            pass
        return font

    def width(n):
        if 'fixed' in n:
            return n['fixed']
        if n['form']=='text':
            family = n['family'].split(',')[0].strip().strip('"\'')
            if family not in faces:
                family = next(k for k in faces if 'Instrument Sans' in k)
                n['fallbackFamily']=family
            raw = n['weight']
            weight = float(raw) if re.fullmatch(r'\d+(?:\.\d+)?',str(raw)) else 700 if raw=='bold' else 400
            n['shapedFamily']=family
            n['advance']=round(face(family,n['font'],weight).getlength(n['text'])/8+n['spacing']*max(0,len(n['text'])-1),3)
            return n['advance']
        parts=[width(x) for x in n['children']]
        size=sum(parts) if n['op']=='sum' else max(parts,default=0)
        return max(n['min'],size+n['extra']+n['gaps'])

    rows=json.loads(source.read_text())
    for row in rows:
        row['measuredParts']=[dict(node=n['form'],px=round(width(n),2),ellipsize=n.get('canEllipsize',False)) for n in row['parts']]
        total=sum(n['px'] for n in row['measuredParts'])+row['rowGapTotal']
        row['fullLineWidth']=round(total,2)
        row['remaining']=round(row['rowWidth']-total,2)
    out.write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':'))+'\n')
    print(len(rows),'rows;',sum(r['remaining']<-.5 for r in rows),'full intrinsic width exceeds row')

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('frames',type=Path);p.add_argument('source',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
    run(a.frames,a.source,a.output)
