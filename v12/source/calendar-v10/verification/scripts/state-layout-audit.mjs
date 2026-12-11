import fs from 'node:fs/promises';
import path from 'node:path';
import {browser,root,previewUrl,sizes} from './browser.mjs';
const args=process.argv.slice(2),get=(k,d)=>args.includes(k)?args[args.indexOf(k)+1]:d;
const dir=path.join(root,'qa',get('--folder','state-layout-1'));await fs.mkdir(dir,{recursive:true});
const jobs=[];for(let id=1;id<=40;id++)for(let v=0;v<5;v++)for(const device of get('--devices','web,phone').split(','))jobs.push({id,v,device});
if(get('--retry-from','')){const previous=JSON.parse(await fs.readFile(path.join(root,get('--retry-from','')),'utf8')),keys=new Set(previous.map(r=>r.id+'-'+r.v+'-'+r.device));for(let i=jobs.length-1;i>=0;i--)if(!keys.has(jobs[i].id+'-'+jobs[i].v+'-'+jobs[i].device))jobs.splice(i,1);}
const b=await browser(),results=[];let count=0;
async function worker(){const page=await b.newPage();let errors=[];page.on('pageerror',e=>errors.push(e.message));while(jobs.length){const j=jobs.shift();errors=[];await page.setViewportSize(sizes[j.device]);try{
 await page.goto(previewUrl+`?id=${j.id}&v=${j.v}&device=${j.device}`);await page.waitForFunction(()=>calendarReady);await page.evaluate(()=>document.fonts.ready);
 const candidate=await page.evaluate(()=>{
  const buttons=[...document.querySelectorAll('.lc-screen button.is-primary,.lc-screen button.cc-primary')].filter(e=>!e.disabled&&e.getAttribute('aria-pressed')!=='true'&&e.getBoundingClientRect().width>0&&!/^selected$/i.test(e.textContent.trim()));
  const e=buttons[0];if(!e)return null;e.dataset.qaPrimary='true';return {text:e.textContent.trim(),html:e.outerHTML.slice(0,500)};
 });
 if(!candidate){results.push({...j,skipped:'No initial commit or primary action'});continue;}
 const before=await page.evaluate(()=>JSON.stringify([...LemmaCalendar10.states.entries()]));await page.locator('[data-qa-primary=true]').click({timeout:12000});await page.waitForTimeout(50);
 const report=await page.evaluate(()=>{
  const roots=[document.querySelector('.lc-screen'),...document.querySelectorAll('dialog[open]')],issues=[];
  for(const root of roots){const br=root.getBoundingClientRect();for(const el of root.querySelectorAll('*')){const s=getComputedStyle(el),r=el.getBoundingClientRect();if(!r.width||!r.height||s.visibility==='hidden'||el.closest('.lc-sr'))continue;
   if(r.left<br.left-2||r.right>br.right+2){let p=el.parentElement,allowed=false;while(p&&p!==root){if(['scroll','auto','hidden','clip'].includes(getComputedStyle(p).overflowX)){allowed=true;break;}p=p.parentElement;}if(!allowed)issues.push({type:'horizontal',text:el.textContent.trim().slice(0,80),tag:el.tagName,cls:el.className?.baseVal??el.className,left:r.left,right:r.right,boundRight:br.right});}
   if(el.children.length===0&&el.textContent.trim()&&!el.closest('svg')&&el.scrollWidth>el.clientWidth+2&&s.overflowX==='visible')issues.push({type:'text',text:el.textContent.trim().slice(0,90),tag:el.tagName,cls:el.className,scroll:el.scrollWidth,width:el.clientWidth});
  }}
  const modal=document.querySelector('dialog[open]');return {issues:issues.slice(0,30),state:JSON.stringify([...LemmaCalendar10.states.entries()]),modal:modal?.querySelector('h2')?.textContent||null,feedback:document.querySelector('.lc-toast:not([hidden])')?.textContent||null,bodyWidth:document.documentElement.scrollWidth,width:innerWidth};
 });
 const name=`${String(j.id).padStart(2,'0')}-${'abcde'[j.v]}-${j.device}`;if(report.issues.length)await page.screenshot({path:path.join(dir,name+'.png')});results.push({...j,action:candidate.text,changed:before!==report.state,...report,state:undefined,errors:[...errors]});
 }catch(e){results.push({...j,error:e.message,errors:[...errors]});}finally{count++;if(count%25===0)console.log(`${count} visited`);}}
 await page.close();}
await worker();await b.close();results.sort((a,b)=>a.id-b.id||a.v-b.v||a.device.localeCompare(b.device));await fs.writeFile(path.join(dir,'results.json'),JSON.stringify(results,null,2));const issues=results.filter(r=>r.error||r.errors?.length||r.issues?.length||r.bodyWidth>r.width);await fs.writeFile(path.join(dir,'issues.json'),JSON.stringify(issues,null,2));console.log(JSON.stringify({visited:results.length,actions:results.filter(r=>r.action).length,review:issues.length,dir}));
