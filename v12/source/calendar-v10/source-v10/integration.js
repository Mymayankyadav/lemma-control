/* Inserted inside the existing V9.3 deck runtime. Its viewer and source frames remain intact. */
async function installCalendar10(frame,host,options={}){
 const L=globalThis.LemmaCalendar10;
 const [fontCSS,screenCSS]=await Promise.all([packed('lc10-fonts-css'),packed('lc10-css')]);
 if(options.signal?.aborted)return null;
 const iframe=document.createElement('iframe');
 iframe.title=frame.title+' · '+devices[frame.device];iframe.width=frame.width;iframe.height=frame.height;iframe.dataset.frameId=frame.id;iframe.dataset.calendar10='';iframe.setAttribute('sandbox','allow-same-origin allow-scripts allow-forms');
 if(options.interactive===false){iframe.tabIndex=-1;iframe.setAttribute('aria-hidden','true');}
 return await new Promise((resolve,reject)=>{
  let settled=false,instance;
  const finish=value=>{if(!settled){settled=true;resolve(value);}};
  options.signal?.addEventListener('abort',()=>{instance?.destroy();iframe.remove();finish(null);},{once:true});
  iframe.addEventListener('load',async()=>{try{
    if(options.signal?.aborted)return finish(null);
    const doc=iframe.contentDocument;
    instance=L.mount(doc,frame.calendar10.concept,frame.calendar10.variant,frame.device,{mode:state.mode,palette:state.palette,navigate:id=>open(id,{history:true})});
    await fonts(doc);
    L.theme(doc,{mode:state.mode,palette:state.palette});
    if(!options.signal?.aborted)finish(iframe);
  }catch(error){reject(error);}},{once:true});
  iframe.srcdoc='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(frame.title)+'</title><style>'+fontCSS+'\n'+screenCSS+'</style></head><body></body></html>';
  host.append(iframe);
 });
}
function calendar10Notes(frame){
 const L=globalThis.LemmaCalendar10,spec=L.registry.get(frame.calendar10.concept),v=spec.variants[frame.calendar10.variant],recommendation=L.recommendations?.get(spec.id);
 const section=(title,body)=>'<section class="note-section"><h3>'+esc(title)+'</h3>'+body+'</section>',p=t=>'<p>'+esc(t||'')+'</p>';
 $('design-notes').innerHTML=section('Calendar concept '+String(spec.id).padStart(2,'0')+' · '+ 'ABCDE'[frame.calendar10.variant],p(spec.summary))+section(v.name,p(v.idea)+p(v.layout))+section('Use and tradeoff',p(v.tradeoff))+(recommendation?section('Recommended direction · '+recommendation.variant+' / '+recommendation.name,p(recommendation.reason)):'')+section('Research sources','<ul>'+spec.sources.map((url,i)=>'<li><a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(new URL(url).hostname.replace('www.',''))+' · source '+(i+1)+'</a></li>').join('')+'</ul>')+section('Prototype scope',p('Interactive local design study. Provider sync, invitations, booking publication and automated planning are previews. No external messages or calendar writes are made.'))+section('Review sizes',p('Phone 390 × 844 · Tablet 1180 × 820 · Desktop 1280 × 800. Five alternatives A–E each have their own interaction and layout rationale.'));
}
function calendar10Controls(frame){
 const L=globalThis.LemmaCalendar10;let strip=$('calendar10-strip');
 if(!strip){
   strip=document.createElement('div');strip.id='calendar10-strip';strip.className='calendar10-strip';
   strip.innerHTML='<button id="calendar10-index" class="calendar10-index" aria-label="Open calendar concept index"><span>40</span> concepts</button><label class="calendar10-choice"><span class="visually-hidden">Calendar concept</span><select id="calendar10-concept"></select></label><div id="calendar10-variants" role="group" aria-label="Concept variant"></div><button id="calendar10-compare" title="Compare all five variants" aria-label="Compare all five variants"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h16m-5-4 5 4-5 4M20 17H4m5-4-5 4 5 4"/></svg></button><button id="calendar10-rationale" title="Design rationale" aria-label="Show design rationale">'+L.ui.icon('help')+'</button><button id="calendar10-reset" title="Reset this demo" aria-label="Reset this demo">'+L.ui.icon('undo')+'</button>';
   $('review').insertBefore(strip,$('review-body'));
   $('calendar10-concept').innerHTML=[...L.registry.values()].sort((a,b)=>a.id-b.id).map(s=>'<option value="'+s.id+'">'+String(s.id).padStart(2,'0')+' · '+esc(s.title)+'</option>').join('');
   $('calendar10-concept').addEventListener('change',e=>{const f=frames.get(state.active),id=Number(e.target.value),variant=L.recommendedRoute?'ABCDE'.indexOf(L.recommendations.get(id).variant):f?.calendar10?.variant??0;open(L.frameId(id,variant,f?.device||'web'),{history:true}).catch(showError);});
   $('calendar10-variants').addEventListener('click',e=>{const b=e.target.closest('[data-calendar10-variant]'),f=frames.get(state.active);if(b&&f?.calendar10)open(L.frameId(f.calendar10.concept,Number(b.dataset.calendar10Variant),f.device),{history:true}).catch(showError);});
   $('calendar10-rationale').addEventListener('click',()=>toggleNotes());
   $('calendar10-reset').addEventListener('click',()=>{const f=frames.get(state.active);if(!f?.calendar10)return;L.reset(f.calendar10.concept,f.calendar10.variant);open(f.id,{history:true}).then(()=>notify('This concept’s local demo has been reset.')).catch(showError);});
   $('calendar10-index').addEventListener('click',calendar10Index);
   $('calendar10-compare').addEventListener('click',calendar10Compare);
 }
 const active=Boolean(frame.calendar10);if(active&&L.recommendedRoute&&'ABCDE'[frame.calendar10.variant]!==L.recommendations.get(frame.calendar10.concept)?.variant)L.recommendedRoute=false;strip.hidden=!active;document.documentElement.toggleAttribute('data-calendar10-review',active);
 if(active){const spec=L.registry.get(frame.calendar10.concept);$('calendar10-index').title=L.recommendedRoute?'Recommended route · one direction per concept':'Browse all 40 calendar concepts';$('calendar10-index').classList.toggle('is-recommended',Boolean(L.recommendedRoute));$('calendar10-concept').value=String(spec.id);$('calendar10-variants').innerHTML=spec.variants.map((v,i)=>'<button type="button" data-calendar10-variant="'+i+'" aria-pressed="'+(i===frame.calendar10.variant)+'" title="'+esc(v.name)+'"><b>'+ 'ABCDE'[i]+'</b><span>'+esc(v.name)+'</span></button>').join('');}
}
async function calendar10Compare(){
 const frame=frames.get(state.active);if(!frame?.calendar10)return;
 const L=globalThis.LemmaCalendar10,spec=L.registry.get(frame.calendar10.concept),device=frame.device,opener=document.activeElement;
 let dialog=$('calendar10-comparison');if(dialog){dialog.close();dialog.remove();}
 dialog=document.createElement('dialog');dialog.id='calendar10-comparison';dialog.className='calendar10-dialog calendar10-comparison';dialog.dataset.device=device;dialog.setAttribute('aria-labelledby','calendar10-comparison-title');
 dialog.innerHTML='<div class="calendar10-dialog-head"><div><p>CONCEPT '+String(spec.id).padStart(2,'0')+' / FIVE ALTERNATIVES</p><h2 id="calendar10-comparison-title">'+esc(spec.title)+'</h2><span>'+esc(devices[device])+' · '+esc(spec.summary)+'</span></div><button data-close-comparison aria-label="Close variant comparison">×</button></div><div class="calendar10-comparison-list">'+spec.variants.map((v,i)=>'<article class="calendar10-comparison-row"><div class="calendar10-comparison-preview" data-preview-variant="'+i+'" role="img" aria-label="'+esc('Variant '+ 'ABCDE'[i]+', '+v.name+' preview')+'"></div><div class="calendar10-comparison-copy"><span class="calendar10-comparison-letter">'+ 'ABCDE'[i]+'</span><h3>'+esc(v.name)+'</h3><p class="calendar10-comparison-layout">'+esc(v.layout)+'</p><p>'+esc(v.idea)+'</p><p><b>Use and tradeoff</b><br>'+esc(v.tradeoff)+'</p><button type="button" data-open-comparison="'+i+'">Explore variant '+ 'ABCDE'[i]+L.ui.icon('arrow')+'</button></div></article>').join('')+'</div>';
 document.body.append(dialog);const controller=new AbortController(),observer=new ResizeObserver(entries=>{for(const entry of entries){const host=entry.target,iframe=host.querySelector('iframe');if(!iframe)continue;const scale=host.clientWidth/Number(iframe.width);iframe.style.transform='scale('+scale+')';const height=Number(iframe.height)*scale+2;if(Math.abs(host.getBoundingClientRect().height-height)>.2)host.style.height=height+'px';}});
 const close=()=>dialog.close();dialog.querySelector('[data-close-comparison]').onclick=close;
 dialog.onclose=()=>{controller.abort();observer.disconnect();dialog.remove();if(opener?.isConnected)opener.focus();};
 dialog.onclick=e=>{const button=e.target.closest('[data-open-comparison]');if(button){close();open(L.frameId(spec.id,Number(button.dataset.openComparison),device),{history:true}).catch(showError);}};
 dialog.showModal();
 await Promise.all(spec.variants.map(async(_,i)=>{const host=dialog.querySelector('[data-preview-variant="'+i+'"]'),f=frames.get(L.frameId(spec.id,i,device));host.style.aspectRatio=f.width+' / '+f.height;try{const iframe=await installCalendar10(f,host,{signal:controller.signal,interactive:false});if(iframe){observer.observe(host);const scale=host.clientWidth/f.width;iframe.style.transform='scale('+scale+')';host.style.height=(f.height*scale+2)+'px';host.dataset.ready='true';}}catch(error){host.innerHTML='<p class="calendar10-preview-error">Preview unavailable. Use Explore variant to open this screen.</p>';}}));
}
function calendar10Index(){
 let dialog=$('calendar10-dialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='calendar10-dialog';dialog.className='calendar10-dialog';dialog.setAttribute('aria-labelledby','calendar10-dialog-title');document.body.append(dialog);}
 const L=globalThis.LemmaCalendar10;
 dialog.innerHTML='<div class="calendar10-dialog-head"><div><p>LEMMA / CALENDAR EXPLORATIONS</p><h2 id="calendar10-dialog-title">Forty ways to make time.</h2><span>40 concepts · 200 alternatives · 3 device sizes</span></div><button aria-label="Close calendar index" data-close-index>×</button></div><div class="calendar10-index-actions"><div><button type="button" data-recommended-route>Review recommended 40</button><p>One considered direction per concept. Next and Previous follow this route.</p></div><button type="button" data-index-reset>Reset current demo</button></div><div class="calendar10-index-list">'+[...L.registry.values()].sort((a,b)=>a.id-b.id).map(s=>'<div class="calendar10-index-row"><span>'+String(s.id).padStart(2,'0')+'</span><div><h3>'+esc(s.title)+'</h3><p>'+esc(s.summary)+'</p></div><div>'+s.variants.map((v,i)=>'<button data-concept="'+s.id+'" data-variant="'+i+'" class="'+('ABCDE'[i]===L.recommendations?.get(s.id)?.variant?'is-recommended':'')+'" title="'+esc(v.name+('ABCDE'[i]===L.recommendations?.get(s.id)?.variant?' · Recommended':''))+'" aria-label="'+esc('Variant '+ 'ABCDE'[i]+' · '+v.name+('ABCDE'[i]===L.recommendations?.get(s.id)?.variant?' · Recommended':''))+'">'+ 'ABCDE'[i]+'</button>').join('')+'</div></div>').join('')+'</div>';
 const opener=document.activeElement;dialog.querySelector('[data-close-index]').onclick=()=>dialog.close();
 dialog.onclose=()=>opener?.focus();dialog.onclick=e=>{if(e.target.closest('[data-recommended-route]')){dialog.close();L.recommendedRoute=true;const first=L.recommendations.get(1),f=frames.get(state.active);open(L.frameId(1,'ABCDE'.indexOf(first.variant),f?.device||'web'),{history:true}).catch(showError);return;}if(e.target.closest('[data-index-reset]')){dialog.close();$('calendar10-reset').click();return;}const b=e.target.closest('[data-concept]');if(b){dialog.close();L.recommendedRoute=false;const f=frames.get(state.active);open(L.frameId(Number(b.dataset.concept),Number(b.dataset.variant),f?.device||'web'),{history:true}).catch(showError);}};
 dialog.showModal();
}
