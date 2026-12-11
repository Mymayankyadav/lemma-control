import fs from 'node:fs/promises';
import path from 'node:path';
import {browser,root,previewUrl,sizes} from './browser.mjs';
const args=process.argv.slice(2),get=(k,d)=>args.includes(k)?args[args.indexOf(k)+1]:d;
const ids=get('--ids','1,3,4,7,9,12,15,17,19,20,21,22,24,26,28,29,31,32,34,35,36,37,38,39,40').split(',').map(Number);
const palettes=get('--palettes','warm-paper,warm-graphite,catppuccin-latte,catppuccin-latte-dark').split(',');
const folder=path.join(root,'qa',get('--folder','contrast-1'));await fs.mkdir(folder,{recursive:true});
const jobs=[];for(const id of ids)for(let v=0;v<5;v++)for(const palette of palettes)jobs.push({id,v,palette});
const b=await browser(),results=[];let count=0;
async function worker(){const page=await b.newPage({viewport:sizes.web});while(jobs.length){const j=jobs.shift();await page.goto(previewUrl+`?id=${j.id}&v=${j.v}&device=web&palette=${j.palette}&mode=${j.palette.includes('dark')||j.palette.includes('graphite')?'night':'day'}`);await page.waitForFunction(()=>calendarReady);await page.evaluate(()=>document.fonts.ready);
 const audit=await page.evaluate(()=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1;const cx=canvas.getContext('2d',{willReadFrequently:true}),cache=new Map();
  const rgba=s=>{if(cache.has(s))return cache.get(s);cx.clearRect(0,0,1,1);cx.fillStyle=s;cx.fillRect(0,0,1,1);const p=Array.from(cx.getImageData(0,0,1,1).data);p[3]/=255;cache.set(s,p);return p;};
  const mix=(f,b)=>{const a=f[3]+b[3]*(1-f[3]);return [0,1,2].map(i=>(f[i]*f[3]+b[i]*b[3]*(1-f[3]))/Math.max(a,.001)).concat(a);};
  const lum=c=>c.slice(0,3).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;}).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0);
  const findings=[],checked=[];
  for(const el of document.querySelectorAll('.lc-screen *')){
   if(el.closest('svg')||el.matches(':disabled')||el.closest(':disabled'))continue;
   const own=Array.from(el.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(!own)continue;
   const r=el.getBoundingClientRect(),s=getComputedStyle(el);if(!r.width||!r.height||s.visibility==='hidden'||el.closest('.lc-sr'))continue;
   const chain=[];let e=el,skip=false,opacity=1;while(e){const st=getComputedStyle(e);opacity*=+st.opacity;if(st.backgroundImage!=='none')skip=true;chain.push(st);e=e.parentElement;}
   if(skip||opacity<.999)continue;
   let bg=[255,255,255,1];for(const st of chain.reverse())bg=mix(rgba(st.backgroundColor),bg);
   const fg=mix(rgba(s.color),bg),l1=lum(fg),l2=lum(bg),ratio=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05),size=parseFloat(s.fontSize),bold=Number(s.fontWeight)>=700,min=size>=24||(bold&&size>=18.66)?3:4.5;
   const result={text:own.slice(0,100),tag:el.tagName,cls:el.className,size,ratio:Math.round(ratio*100)/100,minimum:min,foreground:s.color,background:bg.slice(0,3).map(Math.round)};checked.push(result);if(ratio<min-.05)findings.push(result);
  }
  return {checked:checked.length,findings};
 });results.push({...j,...audit});count++;if(count%25===0)console.log(`${count} audited`);
 }await page.close();}
await worker();await b.close();results.sort((a,b)=>a.id-b.id||a.v-b.v||a.palette.localeCompare(b.palette));
await fs.writeFile(path.join(folder,'results.json'),JSON.stringify(results,null,2));const bad=results.filter(r=>r.findings.length);await fs.writeFile(path.join(folder,'issues.json'),JSON.stringify(bad,null,2));console.log(JSON.stringify({screens:results.length,textSamples:results.reduce((a,r)=>a+r.checked,0),screensWithReviewItems:bad.length,folder}));
