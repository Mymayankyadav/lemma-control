"""Pipe HTML fragment trees from lxml to the structural JavaScript harness."""
import json
from pathlib import Path
import sys
from lxml import html
from extract_deck import Deck


def tree(el):
    if not isinstance(el.tag,str):
        return None
    children=[]
    if el.text: children.append(el.text)
    for child in el:
        t=tree(child)
        if t is not None:children.append(t)
        if child.tail:children.append(child.tail)
    return [el.tag,dict(el.attrib),children]


def fragment(s):
    parent=html.fragment_fromstring(s,create_parent="div",parser=html.HTMLParser(encoding="utf-8",huge_tree=True))
    return tree(parent)[2]


if len(sys.argv)>1:
    deck=Deck(Path(sys.argv[1]))
    for f in deck.frames:
        if len(sys.argv)>2 and f["id"] not in sys.argv[2:]:continue
        attrs=deck.manifest.get("refinedAttrs",{}).get(f["id"]) or f["htmlAttrs"]
        attrs=dict(attrs)
        if f.get("visualAligned"):attrs.update({"data-v8-aligned":"","data-v8-area":f["visualArea"]})
        if f.get("uxRefined"):attrs["data-ux-refined"]=""
        if f.get("hasRefinement"):attrs["data-refined"]=""
        body={} if f.get("redesignArea") else f.get("bodyAttrs",{})
        f={k:v for k,v in f.items() if k not in {"provenance","reviewRefinement","bodyAttrs","cssSources","navLinks"}}
        if f["screen"]=="navigation-after" and f["id"] in deck.manifest.get("navTemplateSources",{}):
            nav=deck.manifest["navTemplateSources"][f["id"]]
            temp=Deck.source(deck, f) if nav==deck.manifest["sources"][f["id"]] else None
            if temp is None:
                orig=deck.manifest["sources"][f["id"]]
                deck.manifest["sources"][f["id"]]=nav
                temp=deck.source(f)
                deck.manifest["sources"][f["id"]]=orig
            f["_templateBody"]=fragment(temp)
        print(json.dumps([f,["html",attrs,[["head",{},[]],["body",body,fragment(deck.source(f))]]]],ensure_ascii=False,separators=(",",":")))
else:
    for line in sys.stdin:
        try:
            reply={"tree":fragment(json.loads(line))}
        except Exception as e:
            reply={"error":str(e)}
        print(json.dumps(reply,ensure_ascii=False,separators=(",",":")),flush=True)
