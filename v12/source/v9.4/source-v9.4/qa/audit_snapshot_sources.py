"""Check every exported static frame, its local assets and day/night semantic parity."""
from collections import Counter,defaultdict
import argparse
import hashlib
import json
from pathlib import Path
import re
from lxml import html
from extract_deck import Deck, digest, write_json


def text(n):
    return " ".join(n.text_content().split())


def val(n,key):
    return n.get(key,"").strip()


def shadowed(node):
    return any(x.get("aria-hidden")=="true" or "inert"in x.attrib or "hidden"in x.attrib for x in [node,*node.iterancestors()])


def accessible(el,ids,labels):
    for key in el.get("aria-labelledby","").split():
        if key in ids and text(ids[key]):
            return " ".join(text(ids[k]) for k in el.get("aria-labelledby").split() if k in ids)
    if val(el,"aria-label"):return val(el,"aria-label")
    if el.get("id") in labels:return labels[el.get("id")]
    for a in el.iterancestors("label"):
        if text(a):return text(a)
    if el.tag not in ("input","select","textarea") and text(el):return text(el)
    if el.tag=="input"and el.get("type")in ("submit","button"):return val(el,"value")
    return val(el,"alt") or val(el,"title") or val(el,"placeholder")


def check(deck,snapshots):
    index=json.loads((snapshots/"frame-index.json").read_bytes())
    if index["deckSha256"]!=deck.sha256:
        raise ValueError("Snapshots and integrated HTML have different SHA-256 values")
    man={f["id"]:f for f in deck.frames}
    if set(man)!={r["id"]for r in index["frames"]}:raise ValueError("Snapshot index is incomplete")
    errors=defaultdict(list); counts=Counter(); signature={}; clusters=defaultdict(list)
    roots=defaultdict(Counter); grounds=defaultdict(Counter)
    parser=html.HTMLParser(encoding="utf-8",huge_tree=True)
    for f in deck.frames:
        for mode in ["day","night"]:
            file=snapshots/mode/(f["id"]+".html")
            if not file.is_file():errors["missingFile"].append([f["id"],mode]);continue
            data=file.read_bytes();d=html.fromstring(data,parser=parser)
            ids={n.get("id"):n for n in d.xpath('//*[@id]')};labels={}
            for n in d.xpath('//label[@for]'):labels[n.get('for')]=text(n)
            for attr,value in [("data-design-edition","9.4"),("data-v91-mode",mode),("data-v91-device",f["device"]),("data-v91-family",f["screen"])]:
                if d.get(attr)!=value:errors["rootMetadata"].append([f["id"],mode,attr,d.get(attr),value])
            if "data-v9-mockup" not in d.attrib and ("data-deck-muted" in d.attrib)!=bool(deck.manifest["defaults"].get("muted")):
                errors["quietGroundPreference"].append([f["id"],mode])
            ground=d.xpath("//*[@class='deck-quiet-ground' or @class='deck-lemma-ground']")
            if len(ground)>1:errors["multipleGrounds"].append([f["id"],mode,len(ground)])
            for g in ground:
                grounds[mode][g.get("class")]+=1
                if g.get("aria-hidden")!="true":errors["exposedDecorativeGround"].append([f["id"],mode])
                if g.get("data-ground-variant","").endswith("/"+deck.manifest["defaults"]["night" if mode=="day" else "day"]):
                    errors["wrongGroundPalette"].append([f["id"],mode,g.get("data-ground-variant")])
            refs=d.xpath('//link[@rel="stylesheet"]/@href')
            for href in refs:
                if not href.startswith("../styles/")or not (file.parent/href).is_file():errors["stylesheet"].append([f["id"],mode,href])
            if len(refs)!=len(set(refs))or len(refs)<6:errors["cascade"].append([f["id"],mode,refs])
            if d.xpath('//script[@src] | //*[@srcset or @poster] | //iframe[@src]'):errors["externalAsset"].append([f["id"],mode])
            for n in d.xpath('//*[@src]'):
                if not n.get("src","").startswith(("data:","#")):errors["externalAsset"].append([f["id"],mode,n.get("src")])
            controls=[]
            for n in d.xpath('//button|//select|//textarea|//input[not(@type="hidden")]|//a[@href]|//*[@role="button" or @role="tab" or @role="radio" or @role="switch" or @role="checkbox" or @role="menuitem"]'):
                if shadowed(n):continue
                checked=n.get("checked")
                if "data-product-palette" in n.attrib:
                    # This preference is appearance-dependent by design. Verify
                    # the actual selected value before comparing other semantics.
                    expected=n.get("value")==deck.manifest["defaults"][mode]
                    if ("checked" in n.attrib)!=expected:
                        errors["wrongCurrentPaletteChoice"].append([f["id"],mode,n.get("value")])
                    counts[mode+"_checked_palette_options"]+=1
                    checked="appearance preference"
                name=accessible(n,ids,labels);attrs=(n.tag,n.get("role"),name,n.get("aria-current"),n.get("data-v91-destination")or n.get("data-deck-target")or n.get("href"),n.get("value"),checked,n.get("aria-checked"),n.get("aria-pressed"),tuple((o.get("value"),o.get("selected"))for o in n.xpath("./option")) if n.tag=="select" else None)
                controls.append(attrs)
                if not name:errors["unnamedInteractiveCandidate"].append([f["id"],mode,n.tag,n.get("class"),n.get("type")])
            body=d.xpath('//body')[0]
            if mode=="day":
                signature[f["id"]]=controls
                counts["day_named_controls"]+=len(controls)
                roots["mainLandmarks"][len(d.xpath('//main|//*[@role="main"]'))]+=1
                roots["levelOneHeadings"][len(d.xpath('//h1|//*[@role="heading" and @aria-level="1"]'))]+=1
                # Content-only near-duplicate grouping. Keep link destinations and
                # current selections so copies with meaningful state stay distinct.
                words=" ".join(body.text_content().split())
                sig=digest(json.dumps([words,controls],ensure_ascii=False,separators=(',',':')).encode())
                clusters[(f["device"],sig)].append(f["id"])
            else:
                counts["night_named_controls"]+=len(controls)
                if signature.get(f["id"])!=controls:errors["dayNightSemanticDelta"].append(f["id"])
            counts["htmlSnapshots"]+=1;counts["localStylesheetReferences"]+=len(refs)
    duplicateCases=[ids for ids in clusters.values() if len(ids)>1]
    return {"deckSha256":deck.sha256,"frames":len(deck.frames),"counts":dict(counts),"quietGroundsByMode":{k:dict(v)for k,v in grounds.items()},"landmarks":{k:dict(v)for k,v in roots.items()},"duplicateContentAndTargets":duplicateCases,"issues":dict(errors),
            "method":"Complete snapshot source verification. Accessible names consider supplied labels, label references, text alternatives, titles and placeholders. Hidden/inert nodes are excluded; actual visual visibility and browser accessibility tree require a browser."}


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("deck",type=Path);p.add_argument("snapshots",type=Path);p.add_argument("out",type=Path);a=p.parse_args()
    result=check(Deck(a.deck),a.snapshots);write_json(a.out,result)
    print(json.dumps({"frames":result["frames"],"counts":result["counts"],"duplicateCandidates":len(result["duplicateContentAndTargets"]),"issues":{k:len(v)for k,v in result["issues"].items()}},indent=2))
