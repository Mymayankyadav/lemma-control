"""Export day/night HTML snapshots and integrity evidence for a frozen V9.4 HTML.

Inputs are local. Python with lxml and Node are required. The included DOM adapter
represents detached documents, so the exported evidence reports structural checks.
"""
import argparse
import base64
from collections import Counter
import hashlib
import html
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

from extract_deck import Deck, digest, write_json


HERE=Path(__file__).resolve().parent


def make_index(deck, dest):
    rows=[]
    for frame in deck.frames:
        rows.append({"id":frame["id"],"name":frame["title"],"family":frame.get("row")or frame["screen"],
                     "section":frame["section"],"device":frame["device"],"w":frame["width"],"h":frame["height"]})
    write_json(dest/"frame-index.json",{"deckSha256":deck.sha256,"frames":rows})
    options=[]
    for section in deck.manifest["sections"]:
        children=[]
        for r in rows:
            if r["section"]==section:
                children.append('<option value="'+html.escape(r["id"],quote=True)+'" data-w="'+str(r["w"])+'" data-h="'+str(r["h"])+'">'+html.escape(r["name"]+" · "+{"ipad":"Tablet","web":"Web","phone":"Phone"}[r["device"]])+'</option>')
        options.append('<optgroup label="'+html.escape(section,quote=True)+'">'+"".join(children)+'</optgroup>')
    page='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lemma V9.4 frame atlas</title>
<link rel="stylesheet" href="styles/fonts.css">
<style>
*{box-sizing:border-box}body{margin:0;background:#faf9f5;color:#141413;font:15px/1.45 "Lemma v7 Instrument Sans",system-ui,sans-serif}
main{max-width:1480px;margin:0 auto;padding:16px;display:grid;grid-template-rows:auto minmax(0,1fr);height:100dvh;gap:12px}
header{display:flex;flex-wrap:wrap;align-items:end;gap:12px 20px}
h1{font:500 27px/1.15 "Lemma v7 Newsreader",Georgia,serif;margin:0 0 3px}
p{margin:0;color:#5e5d59;font-size:13px}label{display:grid;gap:3px}label span{font-size:12px;font-weight:600}
select,a{min-height:48px;font:inherit}select{max-width:100%;padding:6px 30px 6px 10px;border:1px solid #73726c;border-radius:8px;background:white;color:inherit}
#choose{min-width:0;max-width:100%}header>div{margin-right:auto}a{align-content:center;color:#883554}
#canvas{display:grid;place-items:center;min-height:0;border:1px solid #d4d1c9;border-radius:12px;background:#f0eee6;overflow:auto;padding:8px}
#slot{position:relative;flex:none}iframe{position:absolute;inset:0;border:0;background:white;transform-origin:top left}
:focus-visible{outline:2px solid #a8476d;outline-offset:2px}
@media(max-width:650px){main{padding:8px;gap:8px}header{gap:6px 8px}header>div{width:100%}h1{font-size:23px}#choose{flex:1}a{font-size:13px}}
</style></head><body><main><header><div><h1>Lemma V9.4 frame atlas</h1><p>Static day and night views. Open the design review for interactions.</p></div>
<label id="choose"><span>Screen and device</span><select id="screen">OPTIONS</select></label>
<label><span>Appearance</span><select id="mode"><option value="day">Day</option><option value="night">Night</option></select></label>
<a id="open" href="#" target="_blank" rel="noopener">Open frame file</a></header>
<section id="canvas" aria-label="Native-size frame"><div id="slot"><iframe title="Frame preview" sandbox="allow-same-origin"></iframe></div></section></main>
<script>
const pick=document.querySelector('#screen'),mode=document.querySelector('#mode'),canvas=document.querySelector('#canvas'),slot=document.querySelector('#slot'),view=slot.querySelector('iframe');
function fit(){const opt=pick.selectedOptions[0],w=Number(opt.dataset.w),h=Number(opt.dataset.h);const scale=Math.max(0,Math.min(1,(canvas.clientWidth-16)/w,(canvas.clientHeight-16)/h));
 slot.style.width=Math.floor(w*scale)+'px';slot.style.height=Math.floor(h*scale)+'px';view.style.width=w+'px';view.style.height=h+'px';view.style.transform='scale('+scale+')';}
function show(){const src=mode.value+'/'+pick.value+'.html';view.src=src;view.title=pick.selectedOptions[0].text+' · '+mode.value;document.querySelector('#open').href=src;fit();}
pick.addEventListener('change',show);mode.addEventListener('change',show);window.addEventListener('resize',fit);if(typeof ResizeObserver==='function')new ResizeObserver(fit).observe(canvas);show();
</script></body></html>'''
    (dest/"index.html").write_text(page.replace("OPTIONS","".join(options)),encoding="utf-8")


def summarize(deck,reports,dest,sheets):
    modes={}
    for mode,report in reports.items():
        cases=report["cases"]
        if report["integratedDeckSha256"]!=deck.sha256 or len(cases)!=len(deck.frames):
            raise RuntimeError("Mixed or incomplete snapshot source")
        wrong_order=[]
        bad_browser=[]
        toggles=[]
        broken=[]
        for r in cases:
            nav=r["workspaceNavigation"]
            if nav and ([x["n"]for x in nav]!=["Today","Study","Money","Browser","More"]or r["captureInsideMainNav"]):
                wrong_order.append(r["id"])
            for b in r["browserActionBars"]:
                roles=[i["role"]for i in b["controls"]]
                if roles not in [["back","forward","tabs","ask","menu"],["back","forward","tabs","new-private","menu"]]:
                    bad_browser.append({"id":r["id"],"roles":roles})
            if not r.get("stableRepeatedMount"):toggles.append(r["id"])
            broken.extend(dict(frame=r["id"],**failure)for failure in r["unresolved"])
        modes[mode]={
            "frames":len(cases),"mountErrors":[{"id":r["id"],"errors":r["errors"]}for r in cases if r["errors"]],
            "workspaceInstances":sum(bool(r["workspaceNavigation"])for r in cases),"workspaceOrderFailures":wrong_order,
            "captureInsideWorkspaceNavigation":sum(bool(r["captureInsideMainNav"])for r in cases),
            "browserRoleInstances":sum(bool(r["browserRole"])for r in cases),"browserToolbarCases":sum("v91-browser-toolbar"in r["addedNodeClasses"]for r in cases),
            "browserActionBars":sum(len(r["browserActionBars"])for r in cases),"browserActionOrderFailures":bad_browser,
            "duplicateIds":sum(len(r["duplicateIds"])for r in cases),"danglingAriaOrLabelReferences":sum(len(r["brokenRefs"])for r in cases),
            "routes":dict(sum((Counter(r["linkTotals"])for r in cases),Counter())),"unresolvedInternalTargets":broken,
            "actionGroups":sum(r["actionGroups"]for r in cases),"framesWithActionGroups":sum(bool(r["actionGroups"])for r in cases),
            "unstableRepeatedMount":toggles,"appRoles":dict(Counter(r["appRole"]for r in cases)),
            "browserRoles":dict(Counter(r["browserRole"]for r in cases if r["browserRole"]))}
    result={"edition":deck.manifest["edition"],"deckSha256":deck.sha256,"frames":len(deck.frames),"families":len({(f["section"],f.get("row")or f["screen"])for f in deck.frames}),
            "snapshots":sum(m["frames"]for m in modes.values()),"uniqueStylesheets":sheets,"method":"Actual integrated source and four inherited V9.1, four V9.2 and four V9.3 and four V9.4 modules in a detached structural DOM adapter. lxml HTML trees and Sizzle selectors. Native CSS dimensions are supplied by the atlas iframe.","muted":deck.manifest["defaults"].get("muted",False),"browserLayoutVerified":False,"modes":modes}
    write_json(dest/"summary.json",result)
    return result


def run(path,out):
    out.mkdir(parents=True,exist_ok=True)
    static=out/"snapshots";audit=out/"audit"
    static.mkdir(exist_ok=True);audit.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="v94-export-",dir=out.parent) as td:
        temp=Path(td);frozen=temp/"release.html";data=path.read_bytes();frozen.write_bytes(data);deck=Deck(frozen)
        if str(deck.manifest["edition"])!="9.4":
            raise ValueError("Expected an integrated V9.4 deck")
        trees=temp/"trees.jsonl"
        with trees.open("w",encoding="utf-8")as f:
            subprocess.run([os.environ.get("PYTHON",sys.executable),str(HERE/"dom_tree.py"),str(frozen)],stdout=f,check=True)
        cssindex=temp/"styles.json"
        cmd="const fs=require('node:fs');const [lib,file,out,index]=process.argv.slice(1);const a=require(lib),r=a.releaseAssets(file);a.styleIndex(r,out).then(x=>{fs.writeFileSync(index,JSON.stringify(x.styles));console.log(x.sheets);});"
        sheets=int(subprocess.check_output(["node","-e",cmd,str(HERE/"release_assets.cjs"),str(frozen),str(static),str(cssindex)],text=True).strip())
        reports={}
        for mode in ["day","night"]:
            folder=static/mode;folder.mkdir(exist_ok=True)
            report=audit/(mode+".json")
            env={**os.environ,"PYTHON":os.environ.get("PYTHON",sys.executable),"STRUCTURAL_DECK":str(frozen),"STRUCTURAL_REPEAT":"1","STRUCTURAL_MODE":mode,"STRUCTURAL_CSS_INDEX":str(cssindex),"STRUCTURAL_HTML_DIR":str(folder)}
            subprocess.run(["node",str(HERE/"mount_structural.cjs"),str(trees),str(report),"unused","unused","unused","unused"],env=env,check=True)
            reports[mode]=json.loads(report.read_text())
        make_index(deck,static)
        result=summarize(deck,reports,audit,sheets)
        for notice in deck.json("font-notices"):
            (static/"styles"/Path(notice["name"]).name).write_text(notice["text"],encoding="utf-8")
        if digest(path.read_bytes())!=deck.sha256:
            print("Source changed during the run. These results remain bound to",deck.sha256)
        return result


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("deck",type=Path);p.add_argument("out",type=Path);args=p.parse_args()
    result=run(args.deck.resolve(),args.out.resolve())
    print(json.dumps({k:result[k]for k in ["deckSha256","frames","families","snapshots","uniqueStylesheets"]},indent=2))
