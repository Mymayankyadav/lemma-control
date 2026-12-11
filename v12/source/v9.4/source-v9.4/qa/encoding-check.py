"""Check standalone UTF-8 detection without forcing a parser encoding."""
import argparse,json,re
from pathlib import Path
from lxml import html
from extract_deck import digest,write_json

def run(deck,snapshots,out):
    files=[deck]+sorted(snapshots.glob('day/*.html'))+sorted(snapshots.glob('night/*.html'))
    failures=[];marks={};tested=0
    for file in files:
        data=file.read_bytes();text=data.decode('utf-8-sig')
        declared=bool(data.startswith(b'\xef\xbb\xbf') or re.search(rb'<meta[^>]+charset\s*=\s*[\"\x27]?utf-8',data[:1024],re.I))
        if not declared:failures.append({'file':file.name,'reason':'No early UTF-8 encoding signal'})
        parsed=html.fromstring(data,parser=html.HTMLParser(huge_tree=True))
        decoded=html.fromstring(text,parser=html.HTMLParser(huge_tree=True))
        if parsed.text_content()!=decoded.text_content():failures.append({'file':file.name,'reason':'Automatic byte decoding differs from explicit UTF-8'})
        for char in ['₹','·','–','→','…']:
            if char in text:marks[char]=marks.get(char,0)+1
        tested+=1
    result={'deckSha256':digest(deck.read_bytes()),'files':tested,'unicodeCoverage':marks,'failures':failures,
      'method':'UTF-8 sniff-window/BOM and lxml byte-detection equality versus explicit UTF-8. This verifies exported-file encoding rather than browser layout.'}
    write_json(out,result);print(json.dumps(result,ensure_ascii=False,indent=2))
    return not failures
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('deck',type=Path);p.add_argument('snapshots',type=Path);p.add_argument('out',type=Path);a=p.parse_args();raise SystemExit(0 if run(a.deck,a.snapshots,a.out)else 1)
