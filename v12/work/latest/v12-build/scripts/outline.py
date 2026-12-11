# Print a compact outline of an HTML frame: tag.classes [role] (aria-label) "text" for top levels
import sys, re
from lxml import html as LH
def outline(path, maxdepth=6, maxkids=14):
    doc = LH.parse(path).getroot()
    body = doc.find('body')
    def label(el):
        cls = (el.get('class') or '').strip().split()
        s = el.tag + ('.' + '.'.join(cls[:5]) if cls else '')
        for a in ('role','aria-label','data-name','aria-current','aria-selected','hidden'):
            v = el.get(a)
            if v is not None and a!='data-name': s += f' [{a}={v[:40]}]'
        txt = (el.text or '').strip()
        if txt: s += f' "{txt[:40]}"'
        return s
    def walk(el, d):
        if d > maxdepth: return
        kids = [k for k in el if isinstance(k.tag, str) and k.tag not in ('script','style','svg','path','defs')]
        for i,k in enumerate(kids):
            if i >= maxkids:
                print('  '*d + f'... (+{len(kids)-maxkids})'); break
            print('  '*d + label(k))
            walk(k, d+1)
    walk(body, 0)
if __name__ == '__main__':
    outline(sys.argv[1], int(sys.argv[2]) if len(sys.argv)>2 else 5)
