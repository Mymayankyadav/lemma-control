import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {browser,root,previewUrl,sizes,deviceMetadata} from './browser.mjs';
const args=process.argv.slice(2),get=(k,d)=>args.includes(k)?args[args.indexOf(k)+1]:d;
const from=Number(get('--from','1')),to=Number(get('--to','40')),devices=get('--devices','web,phone,ipad').split(','),modes=get('--modes','day,night').split(','),folder=get('--folder','pass-1'),shots=!args.includes('--no-shots');
const dir=path.join(root,'qa',folder);await fs.mkdir(dir,{recursive:true});
const resume=args.includes('--resume'),force=new Set(get('--force-cases','').split(',').filter(Boolean)),startedAtUTC=new Date().toISOString(),inputSha256=crypto.createHash('sha256').update(await fs.readFile(new URL(previewUrl))).digest('hex');
const selectedCases=new Set(get('--cases','').split(',').filter(Boolean).map(x=>x.toLowerCase()));
const jobs=[];for(let id=from;id<=to;id++)for(let v=0;v<5;v++){if(selectedCases.size&&!selectedCases.has(id+'abcde'[v]))continue;for(const device of devices)for(const mode of modes)jobs.push({id,v,device,mode});}
const totalJobs=jobs.length,b=await browser(),results=[];let count=0;
async function worker(){const page=await b.newPage();let errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(previewUrl,{waitUntil:'load'});await page.waitForFunction(()=>globalThis.calendarReady===true,{timeout:12000});await page.evaluate(()=>document.fonts.ready);
 while(jobs.length){const job=jobs.shift(),size=sizes[job.device]||sizes.web;errors=[];await page.setViewportSize(size);const start=Date.now();
 try{
  await page.evaluate(({id,v,device,mode})=>{LemmaCalendar10.reset();globalThis.calendarPreview=LemmaCalendar10.mount(document,id,v,device,{mode,palette:mode==='day'?'warm-paper':'warm-graphite'});},{...job,device:deviceMetadata[job.device]||job.device});await page.evaluate(()=>document.fonts.ready);

  const metrics=await page.evaluate(()=>{
   const root=document.querySelector('.lc-screen'),rr=root.getBoundingClientRect(),all=[...root.querySelectorAll('*')],visible=el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>0&&r.height>0;};
   const overflow=[],clip=[],unlabelled=[];
   for(const el of all){if(el.closest('svg')&&el.tagName.toLowerCase()!=='svg')continue;if(!visible(el))continue;const r=el.getBoundingClientRect(),s=getComputedStyle(el);
    if(r.right>rr.right+1.5||r.left<rr.left-1.5){let p=el.parentElement,allowed=false;while(p&&p!==root){if(['auto','scroll','hidden','clip'].includes(getComputedStyle(p).overflowX)){allowed=true;break;}p=p.parentElement;}if(!allowed)overflow.push({tag:el.tagName,cls:el.className?.baseVal??el.className,text:el.textContent.trim().slice(0,90),left:r.left,right:r.right});}
    if(el.children.length===0&&el.textContent.trim()&&!['PATH','CIRCLE','RECT','LINE','POLYGON','POLYLINE','ELLIPSE'].includes(el.tagName)&&el.scrollWidth>el.clientWidth+2&&s.overflowX==='visible')clip.push({tag:el.tagName,cls:el.className?.baseVal??el.className,text:el.textContent.trim().slice(0,100),scroll:el.scrollWidth,width:el.clientWidth});
    if(el.matches('button,input,select,textarea')&&!el.textContent.trim()&&!el.getAttribute('aria-label')&&!el.getAttribute('aria-labelledby')&&!el.getAttribute('title')&&!el.labels?.length&&!el.getAttribute('placeholder')&&el.type!=='hidden')unlabelled.push({tag:el.tagName,cls:el.className,type:el.type});
   }
   const ids=[...document.querySelectorAll('[id]')].map(e=>e.id),duplicateIds=[...new Set(ids.filter((id,i)=>ids.indexOf(id)!==i))];
   return {width:innerWidth,height:innerHeight,bodyWidth:document.documentElement.scrollWidth,rootWidth:root.clientWidth,rootScrollWidth:root.scrollWidth,rootHeight:root.clientHeight,rootScrollHeight:root.scrollHeight,h1:root.querySelector('h1')?.textContent,buttons:root.querySelectorAll('button').length,svg:root.querySelectorAll('svg').length,overflow:overflow.slice(0,25),textOverflow:clip.slice(0,25),unlabelled:unlabelled.slice(0,25),duplicateIds};
  });
  const name=`${String(job.id).padStart(2,'0')}-${'abcde'[job.v]}-${job.device}-${job.mode}`;
  const target=path.join(dir,name+'.png'),exists=await fs.access(target).then(()=>true,()=>false),reuse=shots&&resume&&exists&&!force.has(job.id+'abcde'[job.v]);
  if(shots&&!reuse)await page.screenshot({path:target,timeout:20000,animations:'disabled'});
  results.push({...job,name,metrics,errors:[...errors],imageReused:reuse,ms:Date.now()-start});
 }catch(e){results.push({...job,error:e.message,errors:[...errors]});}
 count++;if(count%25===0){console.log(`${count}/${totalJobs} rendered`);await fs.writeFile(path.join(dir,'checkpoint.json'),JSON.stringify({count,totalJobs,results},null,2));}
 }
 await page.close();
}
await Promise.all(Array.from({length:Number(get('--workers','2'))},worker));await b.close();
results.sort((a,b)=>a.id-b.id||a.v-b.v||a.device.localeCompare(b.device)||a.mode.localeCompare(b.mode));
await fs.writeFile(path.join(dir,'results.json'),JSON.stringify(results,null,2));
const failures=results.filter(r=>r.error||r.errors.length||r.metrics?.overflow.length||r.metrics?.bodyWidth>r.metrics?.width||r.metrics?.duplicateIds.length),issues=results.filter(r=>r.metrics?.textOverflow.length||r.metrics?.unlabelled.length);
await fs.writeFile(path.join(dir,'issues.json'),JSON.stringify({failures,review:issues},null,2));
await fs.writeFile(path.join(dir,'capture-manifest.json'),JSON.stringify({startedAtUTC,finishedAtUTC:new Date().toISOString(),inputSha256,frames:results.length,imagesReused:results.filter(r=>r.imageReused).length,forcedCases:[...force],workers:Number(get('--workers','2')),svgDescendantsExcludedFromHtmlBoxAudit:true},null,2));
console.log(JSON.stringify({total:results.length,failures:failures.length,review:issues.length,dir}));
