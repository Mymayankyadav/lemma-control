"""Inspect serialized component nesting before an HTML parser can repair it."""
from html.parser import HTMLParser
from pathlib import Path
from collections import Counter
import argparse,json
from extract_deck import digest,write_json

VOID=set('area base br col embed hr img input link meta param source track wbr'.split())
class Markup(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True);self.stack=[];self.issues=[]
    def handle_starttag(self,tag,attributes):
        attrs=dict(attributes);ancestors=[x[0] for x in self.stack]
        kind=None
        if tag in ['button','form','a','label'] and tag in ancestors:kind='nested-'+tag
        if tag in ['button','input','select','textarea','summary'] or tag=='a' and 'href' in attrs:
            if 'button' in ancestors:kind='interactive-descendant-of-button'
            elif 'a' in ancestors:kind='interactive-descendant-of-link'
        if kind:
            self.issues.append({'kind':kind,'tag':tag,'id':attrs.get('id'),'class':attrs.get('class'),
              'parent':[{k:v for k,v in a.items() if k in ['id','class','role','aria-label']} for t,a in self.stack[-3:]]})
        if tag not in VOID:self.stack.append((tag,attrs))
    def handle_startendtag(self,tag,attributes):
        self.handle_starttag(tag,attributes)
        if tag not in VOID:self.handle_endtag(tag)
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:self.stack=self.stack[:i];return

def run(deck,snapshots,out):
    frames=json.loads((snapshots/'frame-index.json').read_text())
    assert frames['deckSha256']==digest(deck.read_bytes())
    rows=[];counts=Counter()
    for mode in ['day','night']:
        for frame in frames['frames']:
            parser=Markup();parser.feed((snapshots/mode/(frame['id']+'.html')).read_text(encoding='utf-8-sig'));parser.close()
            if parser.issues:rows.append({'frame':frame['id'],'mode':mode,'issues':parser.issues});counts.update(i['kind'] for i in parser.issues)
    result={'deckSha256':frames['deckSha256'],'snapshots':len(frames['frames'])*2,'issueCounts':dict(counts),'cases':rows,
      'method':'Serialized markup stack before parser repair. Flags nested forms/labels/links and interactive content inside links or buttons for review; not a browser layout test.'}
    write_json(out,result);print(json.dumps({'snapshots':result['snapshots'],'issueCounts':dict(counts),'affectedStates':len(rows)},indent=2))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('deck',type=Path);p.add_argument('snapshots',type=Path);p.add_argument('out',type=Path);a=p.parse_args();run(a.deck,a.snapshots,a.out)
