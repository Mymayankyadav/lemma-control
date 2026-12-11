"""Serialize exported HTML into the existing detached-DOM audit adapter."""
import argparse,json
from pathlib import Path
from lxml import html

def tree(node):
    if not isinstance(node.tag,str): return None
    children=[]
    if node.text: children.append(node.text)
    for child in node:
        value=tree(child)
        if value is not None: children.append(value)
        if child.tail: children.append(child.tail)
    return [node.tag,dict(node.attrib),children]

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('snapshots',type=Path);p.add_argument('output',type=Path)
    p.add_argument('--device');p.add_argument('--mode',default='day')
    a=p.parse_args();index=json.loads((a.snapshots/'frame-index.json').read_text())
    with a.output.open('w') as output:
        for frame in index['frames']:
            if a.device and frame['device']!=a.device: continue
            doc=html.fromstring((a.snapshots/a.mode/(frame['id']+'.html')).read_text(),parser=html.HTMLParser(huge_tree=True))
            output.write(json.dumps([frame,tree(doc)],ensure_ascii=False,separators=(',',':'))+'\n')
