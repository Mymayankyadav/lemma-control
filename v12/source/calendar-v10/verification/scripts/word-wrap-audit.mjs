import {browser,root,sizes,previewUrl} from './browser.mjs';
import fs from 'node:fs/promises';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await browser(),hits=[];const devices=['small','phone','ipad','web'];
await Promise.all(devices.map(async device=>{const p=await b.newPage({viewport:sizes[device]});await p.goto(previewUrl);await p.evaluate(()=>document.fonts.ready);
for(let id=1;id<=40;id++)for(let v=0;v<5;v++){
const matches=await p.evaluate(({id,v,device})=>{globalThis.instance=LemmaCalendar10.mount(document,id,v,device==='small'?'phone':device);const c=instance.ctx.root;const walk=document.createTreeWalker(c,NodeFilter.SHOW_TEXT),issues=[];let node;while(node=walk.nextNode()){
 const el=node.parentElement;if(el.closest('svg,.lc-sr,option,select,textarea'))continue;const r=el.getBoundingClientRect();if(r.width===0||r.height===0)continue;
 for(const m of node.textContent.matchAll(/[A-Za-z]{4,}/g)){
  const range=new Range();range.setStart(node,m.index);range.setEnd(node,m.index+m[0].length);const a=[...range.getClientRects()];const lines=new Map();for(const q of a)lines.set(Math.round(q.y),Math.round(q.width));if(lines.size>=3||(lines.size===2&&Math.max(...lines.values())<22))issues.push({word:m[0],tag:el.tagName,marker:el.closest('[class]')?.className,w:Math.round(r.width),lines:[...lines.values()]});
 }
}return issues;},{id,v,device});if(matches.length)hits.push({device,id,v,matches});
}await p.close();}));await b.close();await fs.writeFile(path.join(root,'qa/word-wrap-final.json'),JSON.stringify({cases:devices.length*200,hits},null,2));console.log(JSON.stringify({cases:devices.length*200,count:hits.length,examples:hits.slice(0,15)}));
