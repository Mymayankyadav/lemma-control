(function(){
'use strict';
const concepts=JSON.parse(document.getElementById('atlas-data').textContent),root=document.getElementById('atlas-concepts');
const controls={q:document.getElementById('atlas-search'),device:document.getElementById('atlas-device'),mode:document.getElementById('atlas-mode'),group:document.getElementById('atlas-group'),variant:document.getElementById('atlas-variant')};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow=direction=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="'+(direction<0?'M20 12H4m6-6-6 6 6 6':'M4 12h16m-6-6 6 6-6 6')+'"/></svg>';
function updateArrows(){for(const section of root.querySelectorAll('.atlas-section')){const strip=section.querySelector('.atlas-cards'),max=Math.max(0,strip.scrollWidth-strip.clientWidth);for(const button of section.querySelectorAll('[data-scroll]'))button.disabled=max<2||(Number(button.dataset.scroll)<0?strip.scrollLeft<=1:strip.scrollLeft>=max-1);}}
function render(){
 const q=controls.q.value.trim().toLowerCase(),device=controls.device.value,mode=controls.mode.value,group=controls.group.value,variant=controls.variant.value;document.documentElement.dataset.atlasDevice=device;
 let matches=0;
 const html=concepts.map(s=>{
  if(group==='core'&&s.id>14||group==='planning'&&(s.id<15||s.id>27)||group==='connections'&&s.id<28)return '';
  const variants=s.variants.map((v,i)=>({v,i})).filter(({v,i})=>(variant==='all'||variant==='recommended'&&'ABCDE'[i]===s.recommendation.variant||Number(variant)===i)&&(!q||[String(s.id).padStart(2,'0'),s.title,s.summary,v.name,v.layout,v.idea].join(' ').toLowerCase().includes(q)));
  if(!variants.length)return '';matches+=variants.length;
  return '<section class="atlas-section" id="concept-'+s.id+'"><header class="atlas-section-head"><div><div class="atlas-section-title"><span class="atlas-number">'+String(s.id).padStart(2,'0')+'</span><h2>'+esc(s.title)+'</h2></div><p class="atlas-summary">'+esc(s.summary)+'</p></div><div class="atlas-scroll-controls"><button type="button" data-scroll="-1" aria-label="Previous alternatives for '+esc(s.title)+'">'+arrow(-1)+'</button><button type="button" data-scroll="1" aria-label="Next alternatives for '+esc(s.title)+'">'+arrow(1)+'</button></div></header><div class="atlas-cards" tabindex="0" role="group" aria-label="'+esc(s.title)+' alternatives">'+variants.map(({v,i})=>{
   const letter='ABCDE'[i],frame='cal10-'+String(s.id).padStart(2,'0')+'-'+s.slug+'-'+letter.toLowerCase()+'-'+device,thumb=String(s.id).padStart(2,'0')+'-'+letter.toLowerCase()+'-'+device+'-'+mode+'.webp';
   return '<article class="atlas-card"><a class="atlas-card-image" href="../lemma-calendar-design-review-v10.html?mode='+mode+'&amp;palette='+(mode==='night'?'warm-graphite':'warm-paper')+'#'+frame+'" aria-label="Explore '+esc(s.title)+' variant '+letter+'"><img src="thumbnails/'+thumb+'" alt="'+esc(v.name+' — '+s.title+' on '+(device==='web'?'desktop':device==='ipad'?'tablet':'phone'))+'" loading="lazy" decoding="async"></a><div class="atlas-card-copy"><div class="atlas-card-title"><span class="atlas-letter">'+letter+'</span><h3>'+esc(v.name)+'</h3></div><p class="atlas-layout">'+esc(v.layout)+'</p><p class="atlas-idea">'+esc(v.idea)+'</p><div class="atlas-card-links"><a href="../lemma-calendar-design-review-v10.html?mode='+mode+'&amp;palette='+(mode==='night'?'warm-graphite':'warm-paper')+'#'+frame+'" aria-label="'+esc('Open '+s.title+' variant '+letter+' in the review deck')+'">Open in deck</a><a href="'+mode+'/'+frame+'.html" target="_blank" rel="noopener" aria-label="'+esc('Open '+s.title+' variant '+letter+' as a standalone '+mode+' view')+'">Standalone view</a></div></div></article>';
  }).join('')+'</div></section>';
 }).join('');
 root.innerHTML=html||'<section class="atlas-empty"><h2>No matching alternatives</h2><p>Try a concept name, a feature, or a different filter.</p><button type="button" data-clear-filters>Clear filters</button></section>';
 document.getElementById('atlas-status').textContent=matches+' of 200 alternatives';updateArrows();
 try{localStorage.setItem('lemma-calendar-atlas-v10',JSON.stringify({device,mode,group,variant}));}catch{}
}
try{const saved=JSON.parse(localStorage.getItem('lemma-calendar-atlas-v10')||'{}');for(const key of ['device','mode','group','variant'])if([...controls[key].options].some(o=>o.value===saved[key]))controls[key].value=saved[key];}catch{}
controls.q.addEventListener('input',render);for(const key of ['device','mode','group','variant'])controls[key].addEventListener('change',render);
root.addEventListener('click',event=>{const button=event.target.closest('[data-scroll]');if(button){const strip=button.closest('.atlas-section').querySelector('.atlas-cards');strip.scrollBy({left:Number(button.dataset.scroll)*(strip.querySelector('.atlas-card').getBoundingClientRect().width+18),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}if(event.target.closest('[data-clear-filters]')){controls.q.value='';controls.group.value=controls.variant.value='all';render();controls.q.focus();}});
root.addEventListener('scroll',updateArrows,{capture:true,passive:true});window.addEventListener('resize',updateArrows);
document.addEventListener('keydown',event=>{if(event.key==='/'&&!event.target.closest('input,select,textarea')){event.preventDefault();controls.q.focus();}});
render();
})();
