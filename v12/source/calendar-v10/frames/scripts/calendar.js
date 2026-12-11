/* Lemma Calendar V10. Local concept state only; no external services. */
(function(global){
'use strict';
const registry=new Map(), states=new Map(), mounted=new WeakMap();
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6m10-6v6M3 11h18m-14 4h3m4 0h3m-10 3h3"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h.01M3 12h.01M3 19h.01"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',chevron:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',check:'<path d="m5 12 4 4L19 6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 settings:'<path d="M3 7h18M3 17h18M8 3v8m8 2v8"/>',link:'<path d="m10 13 4-4m-7 6-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 12a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1"/>',
 bell:'<path d="M5 16h14l-2-4V8a5 5 0 0 0-10 0v4zM10 20h4"/>',more:'<circle cx="5" cy="12" r=".8"/><circle cx="12" cy="12" r=".8"/><circle cx="19" cy="12" r=".8"/>',
 book:'<path d="M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-2-1-6-2-10 1zm0 0v16"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',spark:'<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>',
 leaf:'<path d="M20 3C9 2 3 7 3 14a7 7 0 0 0 14 0c0-5 3-11 3-11zM4 21 15 10"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 undo:'<path d="M9 4 3 10l6 6M4 10h10a6 6 0 0 1 0 12"/>',drag:'<circle cx="8" cy="5" r="1"/><circle cx="16" cy="5" r="1"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/><circle cx="8" cy="19" r="1"/><circle cx="16" cy="19" r="1"/>',
 pin:'<path d="m9 3-1 7-4 4h7v7l2-7h7l-4-4-1-7z"/>',users:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-3a7 7 0 0 1 14 0v3m1-18a4 4 0 0 1 0 8m1 3a6 6 0 0 1 4 6"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c6 5 6 13 0 18-6-5-6-13 0-18z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',moon:'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10z"/>',
 inbox:'<path d="M4 4h16l2 11v6H2v-6zM2 15h6l2 3h4l2-3h6"/>',edit:'<path d="m14 4 6 6M3 21l5-1L21 7a2 2 0 0 0-4-4L4 16z"/>',trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
 pause:'<path d="M8 4v16M16 4v16"/>',play:'<path d="m7 3 14 9-14 9z"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-8z"/>',shield:'<path d="m12 2 9 4v7c0 5-9 9-9 9s-9-4-9-9V6z"/><path d="m7 12 3 3 6-6"/>',
 refresh:'<path d="M20 8a8 8 0 1 0 1 7M20 3v6h-6"/>',download:'<path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 1-2 3m0 3h.01"/>',chart:'<path d="M3 3v18h18M7 16v-4m5 4V7m5 9V4"/>',flag:'<path d="M4 22V3c5-4 10 4 16 0v12c-6 4-11-4-16 0"/>'
};
function icon(name,size=20){return `<svg class="lc-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]||paths.calendar}</svg>`;}
function brand(){return '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M10.2 23.6C14.5 19.1 21.8 10.4 20 6.9c-1.1-2.2-5.2-.8-7.1 2.1-3.4 5.4-4.8 16.2.1 17.7 3.3 1 7.2-2 9.8-5.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.3 19.7c3.7.9 8.5.1 12.1-2.4" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/><circle cx="25.3" cy="10.4" r="1.6" fill="currentColor"/></svg>';}
let artIndex=0;
function art(name='orbit',className=''){
 const id='lc-art-'+(++artIndex), start=`<svg class="lc-art ${escape(className)}" viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}-berry" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#EFACC2"/><stop offset="1" stop-color="#AC426D"/></linearGradient><linearGradient id="${id}-blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#B7C8FA"/><stop offset="1" stop-color="#6277BD"/></linearGradient><linearGradient id="${id}-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFDC99"/><stop offset="1" stop-color="#DEA760"/></linearGradient></defs><ellipse cx="164" cy="214" rx="122" ry="12" fill="var(--lc-ink)" opacity=".06"/><circle cx="244" cy="55" r="36" fill="#F7D7A9" opacity=".6"/><path d="M41 66h14m-7-7v14M276 147h10m-5-5v10" stroke="#B35A7A" stroke-width="2"/><circle cx="63" cy="169" r="4" fill="#7AAEAA"/><circle cx="272" cy="96" r="3" fill="#B48CD4"/>`;
 let content='';
 if(name==='calendar')content=`<path d="m65 60 172 14-12 134-172-14z" fill="url(#${id}-berry)"/><path d="m88 35 166 15-13 135-166-15z" fill="var(--lc-surface)" stroke="#85415D" stroke-width="2"/><path d="m84 73 166 15" stroke="#85415D" stroke-width="2"/><path d="m119 27-3 35m93-27-3 35" stroke="#85415D" stroke-width="7" stroke-linecap="round"/><path d="m103 96 19 2m18 1 19 2m18 1 19 2m-96 18 19 2m18 1 19 2m18 1 19 2m-96 18 19 2m18 1 19 2" stroke="#D1C4C4" stroke-width="7" stroke-linecap="round"/><rect x="173" y="132" width="36" height="30" rx="7" transform="rotate(5 173 132)" fill="#A8476D"/><path d="m182 149 6 6 12-13" stroke="white" stroke-width="3"/><path d="M249 202c-14-26-9-52 6-68m-9 36c-22-1-31-13-28-26 18 0 28 11 28 26m1 15c22-3 32-16 29-29-18 4-27 14-29 29" fill="#95BFB5" stroke="#3A6C62" stroke-width="2"/><path d="m233 201 30-3-5 20-18 2z" fill="url(#${id}-gold)" stroke="#A3743B"/>`;
 else if(name==='focus')content=`<path d="M94 53h132l-30 63 30 81H94l30-81z" fill="var(--lc-surface)" stroke="#6A668D" stroke-width="2"/><path d="m105 64 45 44v22l-42 55h105l-42-55v-22 44-44z" fill="url(#${id}-gold)"/><path d="M87 47h146v12H87zm0 145h146v12H87z" fill="url(#${id}-blue)" stroke="#6A668D" stroke-width="2"/><path d="M151 112h18m-10 8v15" stroke="#A3743B" stroke-width="2"/><path d="M75 192c-12-36-6-67 13-83m-15 48c-23-7-30-20-23-34 18 5 26 17 23 34m0 20c22-6 34-18 31-34-21 6-31 18-31 34" fill="#90B8A9" stroke="#49796B" stroke-width="2"/><path d="m215 169 42 9-8 39-43-8z" fill="url(#${id}-berry)"/><path d="m222 175 26 5m-28 4 26 5m-28 4 19 4" stroke="#F9E8E4" stroke-width="2"/>`;
 else if(name==='globe')content=`<circle cx="163" cy="112" r="77" fill="url(#${id}-blue)" stroke="#5A6591" stroke-width="2"/><ellipse cx="163" cy="112" rx="33" ry="77" stroke="#DEE6FF" stroke-width="1.5"/><path d="M86 112h154M96 73c45 17 91 17 134 0M96 151c45-17 91-17 134 0M163 35v154" stroke="#DEE6FF" stroke-width="1.5"/><path d="m115 56 23 6 8 21-17 13 9 22-19 17-18-18 4-26-10-11zM181 110l28 7 9 25-24 24-14-20-12-11z" fill="#78B9AB" stroke="#3B8278"/><ellipse cx="162" cy="113" rx="108" ry="34" transform="rotate(-28 162 113)" stroke="#A8476D" stroke-width="5"/><circle cx="253" cy="62" r="11" fill="#EDB4C7" stroke="#A8476D" stroke-width="2"/><path d="M148 188v24h30v-24M124 214h78" stroke="#766A65" stroke-width="5" stroke-linecap="round"/>`;
 else if(name==='leaf')content=`<path d="M155 207c-12-61-2-106 36-155M157 168c-48 2-79-22-80-61 43-2 74 18 80 61M161 141c51 3 81-23 83-61-43-2-75 22-83 61M179 94c-40-3-58-27-53-54 33 3 51 21 53 54" fill="#7FAE9C" stroke="#3A7564" stroke-width="2"/><path d="m83 112 66 50m88-75-66 47m-42-89 44 45" stroke="#D6E9D9" stroke-width="2"/><path d="m125 185 67 1-12 38h-43z" fill="url(#${id}-berry)" stroke="#8E4261" stroke-width="2"/><path d="M129 195h59m-55 11h50" stroke="#E9B3C5" stroke-width="2"/><rect x="53" y="172" width="55" height="37" rx="4" fill="#F7D49C" stroke="#AE7F3D" transform="rotate(-8 53 172)"/><path d="m66 183 24-3m-23 11 17-2" stroke="#AE7F3D" stroke-width="2"/>`;
 else if(name==='time')content=`<circle cx="162" cy="119" r="83" fill="url(#${id}-berry)"/><circle cx="162" cy="119" r="68" fill="var(--lc-surface)" stroke="#82425E" stroke-width="2"/><path d="M162 57v12m62 50h-12m-50 62v-12m-62-50h12" stroke="#82425E" stroke-width="3"/><path d="M162 119V79m0 40 33 19" stroke="#82425E" stroke-width="5" stroke-linecap="round"/><circle cx="162" cy="119" r="7" fill="#D39A59"/><path d="m105 186-11 28m125-28 11 28M123 29l-22 15m101-15 22 15" stroke="#82425E" stroke-width="8" stroke-linecap="round"/><path d="M73 81c-20 35-11 77 18 100m164-100c20 35 11 77-18 100" stroke="#CCA5BB" stroke-width="2" stroke-dasharray="4 6"/><path d="m58 147 15 3-6 14" fill="none" stroke="#A8476D" stroke-width="3"/>`;
 else content=`<path d="m77 168 85-127 85 127-85 44z" fill="url(#${id}-blue)" stroke="#625D8C" stroke-width="2"/><path d="m162 41-1 171m-84-44 85-35 85 35M162 41l-1 92" stroke="#D5DDF4" stroke-width="2"/><ellipse cx="160" cy="126" rx="125" ry="41" transform="rotate(-22 160 126)" fill="none" stroke="#A8476D" stroke-width="4"/><path d="m45 163 15-8 4 17" fill="none" stroke="#A8476D" stroke-width="4"/><circle cx="260" cy="80" r="17" fill="url(#${id}-gold)" stroke="#BD8C46" stroke-width="2"/><circle cx="71" cy="176" r="10" fill="#85B5A7" stroke="#3A7564" stroke-width="2"/><path d="M137 89h17m-9-8v16" stroke="white" stroke-width="2"/>`;
 return start+content+'</svg>';
}
function button(label,action,kind='secondary',ico=''){return `<button type="button" class="lc-button is-${escape(kind)}" data-action="${escape(action)}">${ico?icon(ico):''}<span>${escape(label)}</span></button>`;}
function chip(label,tone='berry',ico=''){return `<span class="lc-chip tone-${escape(tone)}">${ico?icon(ico,14):''}${escape(label)}</span>`;}
function heading(title,eyebrow='',description='',actions=''){return `<header class="lc-heading"><div class="lc-heading-copy">${eyebrow?`<div class="lc-eyebrow">${escape(eyebrow)}</div>`:''}<h1>${escape(title)}</h1>${description?`<p>${escape(description)}</p>`:''}</div>${actions?`<div class="lc-heading-actions">${actions}</div>`:''}</header>`;}
function field(label,control,help=''){return `<div class="lc-field"><span class="lc-field-label">${escape(label)}</span>${control}${help?`<small>${escape(help)}</small>`:''}</div>`;}
function metric(value,label,tone='berry'){return `<div class="lc-metric tone-${escape(tone)}"><strong>${escape(value)}</strong><span>${escape(label)}</span></div>`;}
function event(e){const tone={study:'berry',busy:'blue',personal:'sage',break:'gold'}[e.kind]||e.kind||'berry';return `<button class="lc-event tone-${escape(tone)}${e.compact?' is-compact':''}" type="button" data-event="${escape(e.id||e.title)}" aria-label="${escape([e.title,e.start,e.end,e.meta].filter(Boolean).join(', '))}"><span class="lc-event-time">${escape(e.start||'')}${e.end?' – '+escape(e.end):''}</span><strong>${escape(e.title)}</strong>${e.meta&&!e.compact?`<small>${escape(e.meta)}</small>`:''}</button>`;}
function segment(items,active=0,action='segment'){return `<div class="lc-segment" role="group">${items.map((x,i)=>`<button type="button" data-action="${escape(action)}" data-value="${i}" aria-pressed="${i===active}">${escape(x)}</button>`).join('')}</div>`;}
function avatar(initials,tone='berry'){return `<span class="lc-avatar tone-${escape(tone)}">${escape(initials)}</span>`;}
function miniMonth({selected=9,month='November 2026'}={}){const start=new Date('2026-10-26T12:00:00Z');return `<section class="lc-mini-month" aria-label="${escape(month)}"><div class="lc-mini-month-title">${escape(month)}</div><div class="lc-mini-weekdays" aria-hidden="true">${['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')}</div><div class="lc-mini-days">${Array.from({length:42},(_,i)=>{const d=new Date(start);d.setUTCDate(start.getUTCDate()+i);const outside=d.getUTCMonth()!==10,n=d.getUTCDate(),iso=d.toISOString().slice(0,10);return `<button type="button" data-date="${iso}" class="${outside?'is-outside ':''}${!outside&&n===selected?'is-selected':''}" aria-pressed="${!outside&&n===selected}" aria-label="${d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}">${n}</button>`;}).join('')}</div></section>`;}
function empty(title,description,kind='calendar',action=''){return `<section class="lc-empty"><div class="lc-empty-art">${art(kind)}</div><h2>${escape(title)}</h2><p>${escape(description)}</p>${action}</section>`;}
const ui={escape,icon,brand,art,button,chip,heading,field,metric,event,segment,avatar,miniMonth,empty};
const themes={
 'warm-paper':{paper:'#FAF9F5',surface:'#FFFFFF',sunken:'#F0EEE6',ink:'#141413',muted:'#5E5D59',line:'#D4D1C9',accent:'#A8476D',soft:'#F3E4E8','accent-ink':'#7E3150','on-accent':'#FFFFFF',sage:'#3C744A','sage-soft':'#EFF4F1',blue:'#2F6DB5','blue-soft':'#E6EEFA',gold:'#935F04','gold-soft':'#FBF0DC',danger:'#B83A2E','danger-soft':'#F9EFEE'},
 'warm-graphite':{paper:'#262624',surface:'#30302E',sunken:'#222220',ink:'#FAF9F5',muted:'#BBB9B0',line:'#53524E',accent:'#D885A2',soft:'#49323D','accent-ink':'#F0B5CB','on-accent':'#20161A',sage:'#A4C9AF','sage-soft':'#293C30',blue:'#A4C4F2','blue-soft':'#29384D',gold:'#EAC481','gold-soft':'#453A28',danger:'#F2A395','danger-soft':'#49302B'}
};
function theme(doc,{mode='day',palette}={}){let key=palette|| (mode==='night'?'warm-graphite':'warm-paper');let t={...themes[key.includes('dark')||key.includes('graphite')||mode==='night'?'warm-graphite':'warm-paper']};if(key.includes('catppuccin'))Object.assign(t,mode==='night'||key.includes('dark')?{paper:'#1C1B29',surface:'#272738',sunken:'#191823',ink:'#ECEAF8',muted:'#B9B5CE',line:'#514D69',accent:'#B992FF',soft:'#3F3057','accent-ink':'#D1B8FF','on-accent':'#211632'}:{paper:'#EFF1F5',surface:'#FFFFFF',sunken:'#E5E8F0',ink:'#4C4F69',muted:'#5C5F77',line:'#BEC2D1',accent:'#8538EA',soft:'#EDE3FC','accent-ink':'#6921BE','on-accent':'#FFFFFF'});if(key.includes('oled'))Object.assign(t,{paper:'#000000',surface:key.includes('catppuccin')?'#14131D':'#151514',sunken:'#090909'});for(const [k,v]of Object.entries(t))doc.documentElement.style.setProperty('--lc-'+k,v);doc.documentElement.dataset.lcMode=(key.includes('dark')||key.includes('graphite')||mode==='night')?'night':'day';doc.documentElement.dataset.lcPalette=key;doc.documentElement.style.colorScheme=doc.documentElement.dataset.lcMode==='night'?'dark':'light';}
function register(spec){if(registry.has(spec.id))throw Error('Duplicate concept '+spec.id);if(!Array.isArray(spec.variants)||spec.variants.length!==5)throw Error('Five variants required: '+spec.id);registry.set(spec.id,spec);}
function frameId(id,v=0,device='web'){const s=registry.get(Number(id));return `cal10-${String(id).padStart(2,'0')}-${s?.slug||'screen'}-${'abcde'[v]}-${device}`;}
function shell(spec,device){return `<div class="lc-app"><aside class="lc-rail" aria-label="Lemma navigation"><button class="lc-brand" data-lc-go="1" aria-label="Lemma calendar">${brand()}</button><div class="lc-rail-items"><button data-lc-go="1" aria-label="Calendar" title="Calendar" class="is-current">${icon('calendar')}</button><button data-lc-go="15" aria-label="Tasks" title="Tasks">${icon('list')}</button><button data-lc-go="20" aria-label="Study plans" title="Study plans">${icon('book')}</button><button data-lc-go="24" aria-label="Focus" title="Focus">${icon('target')}</button><button data-lc-go="29" aria-label="Shared time" title="Shared time">${icon('users')}</button></div><div class="lc-rail-bottom"><button data-lc-go="37" aria-label="Preferences" title="Preferences">${icon('settings')}</button><span class="lc-person" title="Demo student">M</span></div></aside><div class="lc-workspace"><header class="lc-appbar"><div class="lc-app-identity"><span class="lc-mobile-brand">${brand()}</span><button data-lc-go="1" class="lc-app-title">Calendar</button><span class="lc-app-divider"></span><span class="lc-app-section">${escape(spec.group||'Your time, considered')}</span></div><nav class="lc-appbar-actions" aria-label="Calendar actions"><button class="lc-icon-button" data-lc-go="36" aria-label="Search calendar" title="Search calendar">${icon('search')}</button><button class="lc-icon-button lc-bell" data-lc-go="39" aria-label="Reminders" title="Reminders">${icon('bell')}<i></i></button><button class="lc-add" data-lc-go="7" aria-label="Create a time block">${icon('plus')}<span>New block</span></button></nav></header><main class="lc-screen" id="lc-screen" tabindex="-1" aria-label="${escape(spec.title)}"></main><div class="lc-toast" role="status" aria-live="polite" hidden></div><nav class="lc-mobile-nav" aria-label="Main navigation"><button data-lc-go="1" class="is-current">${icon('calendar')}<span>Calendar</span></button><button data-lc-go="15">${icon('list')}<span>Tasks</span></button><button data-lc-go="24">${icon('target')}<span>Focus</span></button><button data-lc-go="20">${icon('book')}<span>Study</span></button></nav></div></div>`;}
function mount(doc,specOrId,v=0,device='web',options={}){
 const spec=typeof specOrId==='object'?specOrId:registry.get(Number(specOrId));if(!spec)throw Error('Unknown concept '+specOrId);
 const previous=mounted.get(doc);previous?.destroy();
 const controller=new AbortController(),cleanups=[],renderListeners=[],key=spec.id+'-'+v;
 if(!states.has(key))states.set(key,{});
 doc.documentElement.dataset.lc='';doc.documentElement.dataset.lcDevice=device;doc.documentElement.dataset.lcConcept=String(spec.id);doc.documentElement.dataset.lcVariant='abcde'[v];
 theme(doc,options);doc.body.innerHTML=shell(spec,device);const root=doc.querySelector('.lc-screen'),win=doc.defaultView;let renderCleanup=null,toastTimeout=null,pendingUndo=null;
 const activeNav=spec.id===15?15:spec.id===24?24:spec.id===20?20:1;
 for(const button of doc.querySelectorAll('.lc-rail-items [data-lc-go],.lc-mobile-nav [data-lc-go]')){const current=Number(button.dataset.lcGo)===activeNav;button.classList.toggle('is-current',current);if(current)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');}
 function on(target,type,fn,opts={}){if(!target)return;target.addEventListener(type,fn,opts);renderListeners.push(()=>target.removeEventListener(type,fn,opts));}
 function shellOn(target,type,fn,opts={}){target.addEventListener(type,fn,opts);cleanups.push(()=>target.removeEventListener(type,fn,opts));}
 function undoLast(){if(!pendingUndo)return;const run=pendingUndo;pendingUndo=null;run();const node=doc.querySelector('.lc-toast');if(node)node.hidden=true;}
 function notify(message,undo){const node=doc.querySelector('.lc-toast');if(!node)return;if(undo)pendingUndo=undo;win.clearTimeout(toastTimeout);node.hidden=false;node.innerHTML=`${icon('check',18)}<span>${escape(message)}</span>${undo?'<button type="button" class="lc-toast-undo" title="Undo · Ctrl / Command Z">Undo</button>':''}<button class="lc-toast-close" type="button" aria-label="Dismiss">${icon('close',16)}</button>`;node.querySelector('.lc-toast-close').onclick=()=>node.hidden=true;if(undo)node.querySelector('.lc-toast-undo').onclick=undoLast;const active=doc.activeElement;win.requestAnimationFrame(()=>{if(active&&root.contains(active)){const a=active.getBoundingClientRect(),r=root.getBoundingClientRect();if(a.bottom>r.bottom||a.top<r.top)active.scrollIntoView({block:'nearest',inline:'nearest'});}});const dismiss=()=>{if(node.contains(doc.activeElement)){toastTimeout=win.setTimeout(dismiss,3000);return;}node.hidden=true;};toastTimeout=win.setTimeout(dismiss,undo?15000:6500);}
 function navigate(id,variant=v,intent={}){id=Number(id);variant=Math.max(0,Math.min(4,Number(variant)||0));if(!registry.has(id))return;spec.beforeNavigate?.(ctx,id,variant);return options.navigate?options.navigate(frameId(id,variant,device),intent):mount(doc,id,variant,device,options);}
 function searchCalendar(){const focus=target=>{const input=target?.querySelector('#cx-cal-q');input?.focus();input?.select();};if(spec.id===36){focus(doc);return;}Promise.resolve(navigate(36,0,{focus:'search'})).then(result=>focus(result?.contentDocument||result?.ctx?.doc||doc));}
 function modal(title,html,onBind){const opener=doc.activeElement;const dialog=doc.createElement('dialog');dialog.className='lc-modal';const uid='lc-modal-'+Date.now();dialog.setAttribute('aria-labelledby',uid);dialog.innerHTML=`<header class="lc-modal-head"><h2 id="${uid}">${escape(title)}</h2><button type="button" class="lc-icon-button" data-modal-close aria-label="Close">${icon('close')}</button></header><div class="lc-modal-body">${html}</div>`;doc.body.append(dialog);const close=()=>{dialog.close();dialog.remove();if(opener?.isConnected)opener.focus({preventScroll:true});};dialog.querySelector('[data-modal-close]').onclick=close;dialog.addEventListener('cancel',e=>{e.preventDefault();close();});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)close();}});dialog.showModal();onBind?.(dialog,close);const auto=dialog.querySelector('[autofocus],input:not([type=hidden]),select,textarea');auto?.focus();return dialog;}
 const ctx={v,device,doc,root,win,ui,state:states.get(key),spec,notify,navigate,modal,on,signal:controller.signal,redraw};
 function redraw(){renderCleanup?.();renderCleanup=null;for(const off of renderListeners.splice(0))off();root.innerHTML=spec.render(ctx);renderCleanup=spec.bind?.(ctx)||null;root.dataset.renderComplete='true';}
 redraw();
 shellOn(doc.body,'click',e=>{const a=e.target.closest('[data-lc-go]');if(a){e.preventDefault();const id=Number(a.dataset.lcGo);if(id===36)searchCalendar();else navigate(id,spec.id<=14&&id<=14?v:0);}});
 shellOn(doc,'keydown',e=>{
  if(e.defaultPrevented)return;const key=e.key.toLowerCase(),typing=e.target.closest?.('input,textarea,select,[contenteditable=true]'),inModal=Boolean(doc.querySelector('dialog[open]'));
  if((e.metaKey||e.ctrlKey)&&key==='k'&&!inModal){e.preventDefault();searchCalendar();return;}
  if((e.metaKey||e.ctrlKey)&&key==='z'&&!typing&&!inModal&&pendingUndo){e.preventDefault();undoLast();return;}
  if(e.key==='Escape'){const toast=doc.querySelector('.lc-toast');if(toast&&!toast.hidden)toast.hidden=true;return;}
  if(typing||inModal||e.altKey||e.metaKey||e.ctrlKey)return;
  if(key==='/'){e.preventDefault();searchCalendar();return;}
  const destination={d:1,w:3,m:4,a:5,c:7}[key];
  if(destination){e.preventDefault();navigate(destination,spec.id<=14&&destination<=14?v:0);return;}
  if(e.key==='?'){e.preventDefault();modal('Keyboard shortcuts','<p class="lc-muted">Move through your calendar and keep your hands on the keyboard.</p><dl class="lc-shortcuts">'+[['D','Day view'],['W','Week view'],['M','Month view'],['A','Agenda'],['C','Create a time block'],['/','Search calendar'],['Ctrl / Cmd K','Search calendar'],['Ctrl / Cmd Z','Undo the last local change'],['Esc','Close a dialog or cancel a drag'],['?','This shortcut guide']].map(([keys,label])=>'<div><dt><kbd>'+escape(keys)+'</kbd></dt><dd>'+escape(label)+'</dd></div>').join('')+'</dl><p class="lc-muted lc-shortcut-note">Single-letter shortcuts stay inactive while you type. Calendar date grids also support arrow keys, Home, End, Page Up and Page Down.</p>');}
 });
 const instance={ctx,destroy(){controller.abort();renderCleanup?.();for(const fn of [...cleanups,...renderListeners])fn();win.clearTimeout(toastTimeout);}};
 mounted.set(doc,instance);return instance;
}
function reset(id,v){if(id==null)states.clear();else states.delete(id+'-'+v);}
const api={register,registry,ui,escape,theme,mount,reset,frameId,states};global.LemmaCalendar10=api;
})(globalThis);

(function registerCoreCalendar(L) {
  "use strict";
  const concepts = [
  {
    "id": 1,
    "slug": "day-plan",
    "title": "Day plan",
    "group": "Calendar essentials",
    "route": "/calendar?view=day",
    "summary": "Read the commitments and free time in one study day.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Time marks",
        "layout": "Vertical timeline",
        "idea": "Vertical hour ruler with blocks proportionate to duration, an open interval selected and a next action beside it.",
        "tradeoff": "Precise time placement on a familiar grid."
      },
      {
        "name": "Study dial",
        "layout": "Radial time dial",
        "idea": "Select a labeled event arc or its matching list item to inspect the date and nearby openings.",
        "tradeoff": "Day shape is easy to perceive; exact ranges appear in the detail."
      },
      {
        "name": "Daybook",
        "layout": "Ruled ledger",
        "idea": "Chronological entries in a ruled two-column ledger; select an entry to open its time and links.",
        "tradeoff": "Readable for sequential review; spatial gaps need a printed duration."
      },
      {
        "name": "Dayparts",
        "layout": "Daypart panels",
        "idea": "Morning, afternoon and evening panels with occupied minutes and open windows; select a segment.",
        "tradeoff": "Broad dayparts aid planning at the cost of minute-level position."
      },
      {
        "name": "Next up",
        "layout": "Upcoming block stack",
        "idea": "One large upcoming block with a compact day strip, a previous entry and the item after it; step through blocks.",
        "tradeoff": "The next commitment leads while the rest stays one action away."
      }
    ]
  },
  {
    "id": 2,
    "slug": "rolling-three-days",
    "title": "Rolling three days",
    "group": "Calendar essentials",
    "route": "/calendar?view=three-days",
    "summary": "Find room for study in a three-day window.",
    "sources": [
      "https://www.morgen.so/guides/how-to-navigate-your-calendar-in-morgen"
    ],
    "variants": [
      {
        "name": "Three columns",
        "layout": "Aligned three-day grid",
        "idea": "Three aligned day columns on one time grid; pick a day/time directly.",
        "tradeoff": "Aligned axes reveal collisions across nearby dates."
      },
      {
        "name": "Contact sheet",
        "layout": "Selectable small multiples",
        "idea": "Three small multiples with identical axes and one enlarged selection; promote a miniature.",
        "tradeoff": "Small multiples aid comparison while reserving detail for one day."
      },
      {
        "name": "Rolling strip",
        "layout": "Continuous time ribbon",
        "idea": "A continuous 72-hour ribbon with midnight breaks and a movable day window.",
        "tradeoff": "A continuous strip makes transitions across midnight clear."
      },
      {
        "name": "Day index",
        "layout": "Indexed daily agenda",
        "idea": "Three dated tabs and a full-width selected agenda; switch focus without horizontal scrolling.",
        "tradeoff": "One full-width agenda remains readable on a narrow phone."
      },
      {
        "name": "Gaps",
        "layout": "Free-window comparison",
        "idea": "Three day cards ranked by their longest free interval, with comparable minute bars; choose a suitable gap.",
        "tradeoff": "Free-time comparison takes precedence over full event details."
      }
    ]
  },
  {
    "id": 3,
    "slug": "week-board",
    "title": "Week board",
    "group": "Calendar essentials",
    "route": "/calendar?view=week",
    "summary": "Compare study paths and commitments across a week.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Weekly grid",
        "layout": "Seven-day schedule grid",
        "idea": "Move or resize blocks on a seven-day grid. On phone, the date rail opens a precise three-day window.",
        "tradeoff": "A familiar grid supports time-of-day comparison."
      },
      {
        "name": "Week ledger",
        "layout": "Day-by-day ledger",
        "idea": "Days as rows, an occupancy sparkbar for each, and time-ordered event text.",
        "tradeoff": "Rows give long activity titles room to breathe."
      },
      {
        "name": "Subject lanes",
        "layout": "Subject-by-day matrix",
        "idea": "Real Analysis, Topology and Linear Algebra as rows against day columns; choose a path.",
        "tradeoff": "Study-path grouping highlights subject balance."
      },
      {
        "name": "Week foldout",
        "layout": "Weekday and weekend columns",
        "idea": "Five workdays dominate, Saturday and Sunday share a condensed weekend panel; expand a weekend day.",
        "tradeoff": "Weekdays gain width while weekend detail is disclosed on demand."
      },
      {
        "name": "Week ribbon",
        "layout": "Horizontal occupancy bands",
        "idea": "Seven equally sized occupancy strips with a draggable focus window; inspect one date in a panel below.",
        "tradeoff": "Compact strips make week occupancy easy to compare."
      }
    ]
  },
  {
    "id": 4,
    "slug": "month-overview",
    "title": "Month overview",
    "group": "Calendar essentials",
    "route": "/calendar?view=month",
    "summary": "Find a date by study load, commitments or upcoming deadlines.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Month pages",
        "layout": "Monthly event grid",
        "idea": "Full month with named events in large cells and a selected date's action strip.",
        "tradeoff": "Named dates support recognition, with limited room in dense cells."
      },
      {
        "name": "Monthly index",
        "layout": "Date index with page detail",
        "idea": "Numbered dates in a narrow continuous list and wider active-week details; jump via list.",
        "tradeoff": "A narrow date index preserves generous space for one selected schedule."
      },
      {
        "name": "Study heatmap",
        "layout": "Weighted date matrix",
        "idea": "Month matrix filled by planned minutes; choose a cell to see its components.",
        "tradeoff": "The relative density reads quickly; exact minutes require selection."
      },
      {
        "name": "Week bands",
        "layout": "Weekly bands",
        "idea": "One wide row per calendar week with daily block markers and a common selected-day line.",
        "tradeoff": "Whole-week bands facilitate workload comparison."
      },
      {
        "name": "Deadline map",
        "layout": "Chronological deadline spine",
        "idea": "Month divided into weekly columns, significant deadlines anchored on a central day axis; select a due marker.",
        "tradeoff": "The deadline sequence leads while ordinary commitments stay in date details."
      }
    ]
  },
  {
    "id": 5,
    "slug": "agenda",
    "title": "Agenda",
    "group": "Calendar essentials",
    "route": "/calendar?view=agenda",
    "summary": "Read an ordered plan or identify an available interval.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Date spine",
        "layout": "Dated timeline",
        "idea": "Sequential entries grouped by date, with adjacent time range and path.",
        "tradeoff": "Chronology reads naturally from top to bottom."
      },
      {
        "name": "Time ledger",
        "layout": "Agenda table",
        "idea": "Row columns for date, start, title, path and duration; select a row for more.",
        "tradeoff": "Aligned columns support exact comparison across dates."
      },
      {
        "name": "Free intervals",
        "layout": "Gap-first agenda",
        "idea": "Interleave named commitments with open gaps and a direct “Use this time” action.",
        "tradeoff": "Explicit gaps make booking time easy and lengthen the agenda."
      },
      {
        "name": "Path index",
        "layout": "Grouped path index",
        "idea": "Collapsible subject sections, with chronology inside each and a date filter.",
        "tradeoff": "Path grouping supports subject work across different dates."
      },
      {
        "name": "Day cards",
        "layout": "One-day card deck",
        "idea": "Horizontal date navigator and one compact sheet per day; switch one day at a time.",
        "tradeoff": "One date stays prominent with simple next-day navigation."
      }
    ]
  },
  {
    "id": 6,
    "slug": "jump-to-date",
    "title": "Jump to date",
    "group": "Calendar essentials",
    "route": "/calendar/date",
    "summary": "Choose a precise civil date and inspect its schedule.",
    "sources": [
      "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/"
    ],
    "variants": [
      {
        "name": "Month picker",
        "layout": "Civil date grid",
        "idea": "Monday-first grid with current and selected date differentiated.",
        "tradeoff": "Direct date selection uses a familiar month surface."
      },
      {
        "name": "Year index",
        "layout": "Twelve-month index",
        "idea": "Twelve month miniatures with selected month enlarged beneath; select month, then day.",
        "tradeoff": "A year can be scanned in one view with smaller date marks."
      },
      {
        "name": "Type a date",
        "layout": "Typed date command",
        "idea": "Date command input with a validated absolute date and small contextual week; accept result.",
        "tradeoff": "An explicit date field is quickest for a known destination."
      },
      {
        "name": "Week navigator",
        "layout": "Calendar week list",
        "idea": "List of calendar weeks with their date ranges; select a week and then a weekday.",
        "tradeoff": "Week ranges suit term planning and require a second day choice."
      },
      {
        "name": "Offset ruler",
        "layout": "Relative date ruler",
        "idea": "Relative jumps of one day, a week and a month; show exact destination before opening.",
        "tradeoff": "Relative jumps are quick when the destination month is unfamiliar."
      }
    ]
  },
  {
    "id": 7,
    "slug": "create-block",
    "title": "Create a time block",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/new",
    "summary": "Place a named study or personal block into the calendar.",
    "sources": [
      "https://flexibits.com/fantastical/help/adding-events-and-tasks"
    ],
    "variants": [
      {
        "name": "Paint time",
        "layout": "Direct interval selection",
        "idea": "Drag an empty time range; the draft carries exact times and duration.",
        "tradeoff": "An interval can be chosen in one gesture with an equivalent form."
      },
      {
        "name": "Quick capture",
        "layout": "Parsed capture form",
        "idea": "Interpret a sentence about a study session; correct the parsed date/time/path before saving.",
        "tradeoff": "Natural phrasing is fast when the interpreted fields are reviewed."
      },
      {
        "name": "Time form",
        "layout": "Timed or all-day event form",
        "idea": "Choose clock times or an inclusive civil-date range, then save its availability and study details.",
        "tradeoff": "Exact inputs support both date ranges and timed events, with little spatial context during entry."
      },
      {
        "name": "Use a gap",
        "layout": "Available-window chooser",
        "idea": "Choose an available interval, fit a preset length inside it, then name the time block.",
        "tradeoff": "Available windows reduce overlap risk."
      },
      {
        "name": "From a template",
        "layout": "Study template shelf",
        "idea": "Pick a review, proof or reading session with a duration and path; choose its date/time.",
        "tradeoff": "Reusable study starters reduce repeated entry."
      }
    ]
  },
  {
    "id": 8,
    "slug": "move-block",
    "title": "Move a block",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/move",
    "summary": "Change a block’s date or start while preserving its duration.",
    "sources": [
      "https://flexibits.com/fantastical/help/editing-events-and-tasks"
    ],
    "variants": [
      {
        "name": "Ghost and drop",
        "layout": "Ghost placement grid",
        "idea": "The original remains faint while the destination range snaps to a new slot, preserving length.",
        "tradeoff": "The source and destination stay spatially connected."
      },
      {
        "name": "Destination list",
        "layout": "Ranked destination list",
        "idea": "Select a free candidate by date and range, with the source shown just above the list.",
        "tradeoff": "A candidate list reduces searching for viable free time."
      },
      {
        "name": "Time nudge",
        "layout": "Time and date steppers",
        "idea": "Explicit day and quarter-hour controls, corresponding updated range, and an Apply action.",
        "tradeoff": "Small adjustments can be made without pointing precisely."
      },
      {
        "name": "Across dates",
        "layout": "Destination month picker",
        "idea": "Select a destination in a small month grid, retain the start time, then confirm.",
        "tradeoff": "A long jump preserves the existing clock time."
      },
      {
        "name": "Before/after",
        "layout": "Before-and-after schedules",
        "idea": "Compare source and draft in aligned day schedules beside a date/time editor.",
        "tradeoff": "Side-by-side schedules expose the consequences of a move."
      }
    ]
  },
  {
    "id": 9,
    "slug": "resize-duration",
    "title": "Resize duration",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/resize",
    "summary": "Adjust a time boundary and inspect the resulting duration.",
    "sources": [
      "https://flexibits.com/fantastical/help/editing-events-and-tasks"
    ],
    "variants": [
      {
        "name": "Edge handles",
        "layout": "Two-endpoint time grid",
        "idea": "Show both handles and move the end independently on a vertical time ribbon.",
        "tradeoff": "Independent handles give fine control of either boundary."
      },
      {
        "name": "Duration presets",
        "layout": "Duration preset sheet",
        "idea": "Select a duration chip; end time updates with the fixed start shown.",
        "tradeoff": "Common study lengths are available in one selection."
      },
      {
        "name": "Endpoint form",
        "layout": "Paired time fields",
        "idea": "Start and end fields flank a printed duration; select and edit just one endpoint.",
        "tradeoff": "An exact start and end remain editable without dragging."
      },
      {
        "name": "Boundary ruler",
        "layout": "Horizontal boundary ruler",
        "idea": "Select an end time on a horizontal marked scale while the start is pinned.",
        "tradeoff": "A fixed origin makes a changed end easy to inspect."
      },
      {
        "name": "Fit the gap",
        "layout": "Available-time window",
        "idea": "Offer remaining continuous time before a known following commitment and preview the result.",
        "tradeoff": "The next commitment determines the usable upper bound."
      }
    ]
  },
  {
    "id": 10,
    "slug": "duplicate-block",
    "title": "Duplicate a block",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/duplicate",
    "summary": "Schedule an independent copy of a study commitment.",
    "sources": [
      "https://flexibits.com/fantastical/help/keyboard-shortcuts"
    ],
    "variants": [
      {
        "name": "Place a copy",
        "layout": "Copy placement grid",
        "idea": "Visible source and new destination; embedded copy symbol distinguishes copy from move.",
        "tradeoff": "Placement makes the additional block visible before committing."
      },
      {
        "name": "Copy to dates",
        "layout": "Multi-date calendar",
        "idea": "Select exact dates on a month sheet and preview each separate duplicate before applying.",
        "tradeoff": "Batch duplication can target nonconsecutive dates."
      },
      {
        "name": "Copy and adjust",
        "layout": "Editable copy sheet",
        "idea": "Form seeded with source title, material and length; edit only the new block.",
        "tradeoff": "The original metadata is available in an editable copy."
      },
      {
        "name": "One-week offset",
        "layout": "Two-week comparison",
        "idea": "Compare this and next week, preserving weekday/time and confirming the additional entry.",
        "tradeoff": "Keeping the same weekday is efficient for a one-off repeat."
      },
      {
        "name": "Linked material",
        "layout": "Study-link checklist",
        "idea": "Select which optional task/checkpoint links to carry; review the copy and source separately.",
        "tradeoff": "Choosing copied study links takes an extra explicit step."
      }
    ]
  },
  {
    "id": 11,
    "slug": "delete-undo",
    "title": "Delete and undo",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/delete",
    "summary": "Remove one planned block and restore it through local Undo.",
    "sources": [
      "https://support.google.com/calendar/answer/37034?hl=en"
    ],
    "variants": [
      {
        "name": "Review sheet",
        "layout": "Removal confirmation",
        "idea": "Review the selected item and its exact date before confirming removal.",
        "tradeoff": "A concise review makes the affected block identifiable."
      },
      {
        "name": "Before and after",
        "layout": "Occupancy comparison",
        "idea": "Two occupancy strips show the 50-minute interval the removal releases.",
        "tradeoff": "A visual comparison shows exactly which time becomes free."
      },
      {
        "name": "Agenda removal",
        "layout": "Agenda row action",
        "idea": "Select a named block from a dated list, remove it in place, and restore it with Undo.",
        "tradeoff": "In-place removal preserves chronology and nearby context."
      },
      {
        "name": "Link impact",
        "layout": "Study link impact diagram",
        "idea": "Review the original task, path and the calendar allocation before removing only the block.",
        "tradeoff": "Linked study material remains identifiable during removal."
      },
      {
        "name": "Activity history",
        "layout": "Local activity ledger",
        "idea": "Remove the selected item and restore it through a dated local history entry.",
        "tradeoff": "A reversible history entry makes recovery discoverable."
      }
    ]
  },
  {
    "id": 12,
    "slug": "repeat-pattern",
    "title": "Repeat pattern",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/repeat",
    "summary": "Define the cadence of a recurring study commitment.",
    "sources": [
      "https://support.google.com/calendar/answer/37115?hl=en"
    ],
    "variants": [
      {
        "name": "Weekly rhythm",
        "layout": "Seven-day pattern grid",
        "idea": "Toggle weekdays on an hour grid and adjust the start and end shared by the selected occurrences.",
        "tradeoff": "Weekday toggles map directly to a recurring study habit."
      },
      {
        "name": "Rule sentence",
        "layout": "Inline recurrence sentence",
        "idea": "Compose frequency, weekday and end condition with inline controls and examples.",
        "tradeoff": "A readable sentence exposes rule components in sequence."
      },
      {
        "name": "Month positions",
        "layout": "Monthly rule grid",
        "idea": "Choose an ordinal weekday or a date number in a month with matched future cells.",
        "tradeoff": "A monthly ordinal can be distinguished from a fixed day number."
      },
      {
        "name": "Term planner",
        "layout": "Term-wide occurrence calendar",
        "idea": "Set the term boundaries and skip or reinstate an individual date on the six-week calendar.",
        "tradeoff": "Term boundaries provide a finite, reviewable series."
      },
      {
        "name": "Interval weeks",
        "layout": "Alternating-week strip",
        "idea": "Select every one, two or three weeks and preview one cadence on a multi-week rail.",
        "tradeoff": "Alternating weeks are explicit on a multi-week axis."
      }
    ]
  },
  {
    "id": 13,
    "slug": "recurring-edit-scope",
    "title": "Recurring edit scope",
    "group": "Calendar essentials",
    "route": "/calendar/series/edit",
    "summary": "Choose which occurrences receive the revised start time.",
    "sources": [
      "https://support.google.com/calendar/answer/37115?hl=en"
    ],
    "variants": [
      {
        "name": "Scope list",
        "layout": "Occurrence scope choices",
        "idea": "Radio choices accompanied by concrete affected dates or counts.",
        "tradeoff": "The three scopes are quick to compare."
      },
      {
        "name": "Series timeline",
        "layout": "Per-date impact diagram",
        "idea": "Select an occurrence and see the calendar and proposed times for every date under the chosen scope.",
        "tradeoff": "Affected dates are visible together on one axis."
      },
      {
        "name": "Date ledger",
        "layout": "Per-date change table",
        "idea": "Preview a table of original and updated start times, with a scope control above.",
        "tradeoff": "A table exposes the time of each changed occurrence."
      },
      {
        "name": "Change from here",
        "layout": "Effective date selection",
        "idea": "Choose first affected occurrence on a date list and inspect the resulting series split.",
        "tradeoff": "A dated boundary helps people reason about future changes."
      },
      {
        "name": "Exception sheet",
        "layout": "Occurrence exception sheet",
        "idea": "Edit a single exception in context; select remaining actions for future/all dates in a second panel.",
        "tradeoff": "A single exception stays connected to its parent series."
      }
    ]
  },
  {
    "id": 14,
    "slug": "block-details",
    "title": "Block details",
    "group": "Calendar essentials",
    "route": "/calendar/blocks/detail",
    "summary": "Review and edit the time, identity, status and study links of a block.",
    "sources": [
      "https://flexibits.com/fantastical/help/editing-events-and-tasks"
    ],
    "variants": [
      {
        "name": "Anchored detail",
        "layout": "Contextual block inspector",
        "idea": "Select the block in context and edit title/time/path inline.",
        "tradeoff": "A small inspector keeps its surrounding day in view."
      },
      {
        "name": "Study dossier",
        "layout": "Study dossier",
        "idea": "Edit the block identity, timing, type, status, path, checkpoint and task within one study dossier.",
        "tradeoff": "Linked materials can be reviewed alongside the time."
      },
      {
        "name": "Quick edit rows",
        "layout": "Inline editable rows",
        "idea": "One field per row with compact inline modification and a shared save operation.",
        "tradeoff": "Field-level editing keeps long details readable."
      },
      {
        "name": "Status board",
        "layout": "Status decision board",
        "idea": "Planned, completed and missed states show the selected block's current status and timing.",
        "tradeoff": "The state transition is prominent and easy to verify."
      },
      {
        "name": "Linked work",
        "layout": "Linked study diagram",
        "idea": "A graph of block, path, checkpoint and task supports selecting or replacing its study links.",
        "tradeoff": "The study hierarchy is visible before links are changed."
      }
    ]
  }
];
/* Civil dates and interval placement for the core calendar concepts. */
const CoreCalendarMath = (() => {
  const DAY = 86_400_000;
  const FORMATTERS = new Map();
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  function civilDate(value) {
    if (!datePattern.test(value)) throw new RangeError('Expected an ISO calendar date');
    const timestamp = Date.parse(value + 'T12:00:00Z');
    if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== value) {
      throw new RangeError('Invalid calendar date');
    }
    return timestamp;
  }

  function isoDate(timestamp) {
    return new Date(timestamp).toISOString().slice(0, 10);
  }

  function shiftDate(date, days) {
    return isoDate(civilDate(date) + days * DAY);
  }

  function weekday(date) {
    return (new Date(civilDate(date)).getUTCDay() + 6) % 7;
  }

  function weekStart(date) {
    return shiftDate(date, -weekday(date));
  }

  function monthDates(date) {
    const first = date.slice(0, 7) + '-01';
    const start = weekStart(first);
    return Array.from({length: 42}, (_, i) => shiftDate(start, i));
  }

  function formatDate(date, options) {
    const key = JSON.stringify(options);
    if (!FORMATTERS.has(key)) FORMATTERS.set(key, new Intl.DateTimeFormat('en-GB', {...options, timeZone: 'UTC'}));
    return FORMATTERS.get(key).format(civilDate(date));
  }

  function minutes(time) {
    const match = /^(\d{1,2}):(\d{2})$/.exec(time);
    if (!match) return NaN;
    const hour = Number(match[1]);
    const minute = Number(match[2]);
    if (hour > 23 || minute > 59) return NaN;
    return hour * 60 + minute;
  }

  function clock(value) {
    if (!Number.isFinite(value) || value < 0 || value > 1440) return '';
    const total = Math.round(value);
    return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
  }

  function duration(value) {
    if(!Number.isFinite(value)||value<0)return 'Check time';
    const hrs = Math.floor(value / 60), mins = value % 60;
    if (!hrs) return mins + ' min';
    if (!mins) return hrs + ' h';
    return hrs + ' h ' + mins + ' min';
  }

  function overlap(a, b) {
    return Math.max(0, Math.min(a.end, b.end) - Math.max(a.start, b.start));
  }

  function gaps(events, min, max) {
    const endSorted = events.filter(e => e.end > min && e.start < max && e.start < e.end)
      .map(e => ({start: Math.max(min, e.start), end: Math.min(max, e.end)}))
      .sort((a, b) => a.start - b.start || a.end - b.end);
    const free = [];
    let cursor = min;
    for (const event of endSorted) {
      if (cursor < event.start) free.push({start: cursor, end: event.start});
      cursor = Math.max(cursor, event.end);
    }
    if (cursor < max) free.push({start: cursor, end: max});
    return free;
  }

  /* Events in a connected overlap group share one width denominator. */
  function placeLanes(events) {
    const sorted = [...events].sort((a, b) => a.start - b.start || b.end - a.end);
    const positioned = [];
    let cluster = [], laneEnds = [], clusterEnd = -Infinity;
    function closeCluster() {
      for (const item of cluster) positioned.push({...item, laneCount: laneEnds.length});
      cluster = []; laneEnds = []; clusterEnd = -Infinity;
    }
    for (const event of sorted) {
      if (!(event.start < event.end)) continue;
      if (cluster.length && event.start >= clusterEnd) closeCluster();
      let lane = laneEnds.findIndex(end => end <= event.start);
      if (lane < 0) lane = laneEnds.length;
      laneEnds[lane] = event.end;
      clusterEnd = Math.max(clusterEnd, event.end);
      cluster.push({...event, lane});
    }
    closeCluster();
    return positioned;
  }

  return {shiftDate, weekStart, weekday, monthDates, formatDate, minutes, clock, duration, overlap, gaps, placeLanes};
})();
  const M = CoreCalendarMath;
  const BASE = '2026-11-09';
  const paths = ['Real Analysis', 'Topology', 'Linear Algebra'];
  const weekdays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const seed = [
    ['warmup',0,530,555,'Review continuity proofs','Real Analysis','study','Completed'],
    ['seminar',0,600,660,'Topology seminar','Topology','study'],
    ['lunch',0,720,765,'Lunch break','Personal','personal'],
    ['analysis',0,900,950,'Solve analysis problems','Real Analysis','study'],
    ['recall',0,1020,1045,'Recall key definitions','Topology','study'],
    ['matrix',1,575,625,'Matrix factorization','Linear Algebra','study'],
    ['notes',1,690,730,'Read topology notes','Topology','study'],
    ['other',1,900,960,'Other commitment','Personal','busy'],
    ['meeting',1,915,960,'Project meeting','Personal','busy'],
    ['library',2,555,605,'Library study group','Real Analysis','study'],
    ['eigen',2,780,830,'Work on eigenvectors','Linear Algebra','study'],
    ['walk',2,960,990,'Walk with Mira','Personal','personal'],
    ['problem',3,570,620,'Prove continuity','Real Analysis','study'],
    ['office',3,850,895,'Office hours','Topology','study'],
    ['draft',3,1020,1050,'Draft proof outline','Real Analysis','study'],
    ['map',4,585,635,'Sketch a proof','Topology','study'],
    ['set',4,810,860,'Problem set review','Linear Algebra','study'],
    ['coffee',5,660,700,'Coffee with Nia','Personal','personal'],
    ['review',6,960,985,'Weekly recall','Real Analysis','study'],
    ['prev',-1,540,565,'Review continuity proofs','Real Analysis','study','Completed'],
    ['next',7,600,660,'Topology seminar','Topology','study'],
    ['next2',8,840,890,'Proof workshop','Real Analysis','study'],
    ['next3',10,585,635,'Vector spaces','Linear Algebra','study'],
    ['n01',-8,615,640,'Write the induction step','Real Analysis','study','Completed'],
    ['n02',-7,540,590,'Normed spaces','Linear Algebra','study','Completed'],
    ['n03',-7,815,845,'Sketch open sets','Topology','study','Completed'],
    ['n04',-6,900,975,'Completeness exercises','Real Analysis','study','Completed'],
    ['n05',-5,600,645,'Rank and nullity','Linear Algebra','study','Completed'],
    ['n06',-3,840,880,'Sequences and limits','Real Analysis','study','Completed'],
    ['n07',-2,660,685,'Recall session','Topology','study','Completed'],
    ['n08',8,600,625,'Bijection flashcards','Linear Algebra','study'],
    ['n09',9,555,605,'Compact metric spaces','Topology','study'],
    ['n10',11,840,930,'Proof clinic','Real Analysis','study'],
    ['n11',12,615,665,'Basis transformations','Linear Algebra','study'],
    ['n12',13,960,985,'Weekly recall','Real Analysis','study'],
    ['n13',14,600,660,'Topology seminar','Topology','study'],
    ['n14',15,825,875,'Heine–Borel exercises','Real Analysis','study'],
    ['n15',16,630,680,'Orthonormal bases','Linear Algebra','study'],
    ['n16',17,600,625,'Read quotient spaces','Topology','study'],
    ['n17',18,845,935,'Problem set synthesis','Real Analysis','study'],
    ['n18',20,960,985,'Weekly recall','Real Analysis','study'],
    ['n19',21,600,660,'Topology seminar','Topology','study']
  ].map(([id,d,start,end,title,path,kind,status])=>({id,date:M.shiftDate(BASE,d),start,end,title,path,kind,status:status||'Planned'}));
  const dueMap = {
    '2026-11-12':'Problem set 4','2026-11-15':'Compactness checkpoint','2026-11-19':'Eigenvector exercises',
    '2026-11-23':'Seminar outline','2026-11-27':'Topology reading'
  };
  const sourceBlock = seed.find(e=>e.id==='analysis');
  const studyTemplates=[['Proof practice','Real Analysis',50],['Topology reading','Topology',25],['Matrix exercises','Linear Algebra',90]];
  const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fd = (d,opts={weekday:'short',day:'numeric',month:'short'})=>M.formatDate(d,opts);
  const bareDay = d=>Number(d.slice(8));
  const span = e=>M.clock(e.start)+'–'+M.clock(e.end);
  const fieldTime=t=>t===1440?'00:00':M.clock(t);
  const blockKindName=kind=>({study:'Study',busy:'Busy',personal:'Personal'})[kind]||'Study';
  const tone = e=>e.kind==='busy'?'gold':e.kind==='personal'?'sage':e.path==='Topology'?'blue':e.path==='Linear Algebra'?'violet':'berry';
  function defaultState(ctx) {
    const s=ctx.state;
    if (s.coreVersion) return s;
    const presets={anchor:BASE, selected:'analysis', entries:seed.map(e=>({...e})), draft:{...sourceBlock},
      allDayRecords:[{id:'reading-period',title:'Compactness reading period',date:'2026-11-12',endDateExclusive:'2026-11-14',allDay:true,availability:'Free',kind:'study',path:'Real Analysis',status:'Planned'}],
      dateInput:BASE, slot:0, pathFilter:'All paths', daypart:1, dir:0, weekdays:[0,3], recurrence:'Weekly', interval:1,
      endDate:'2026-12-14', exceptions:[], termPage:0, scope:'one', scopeStart:2, seriesHour:960, monthly:'ordinal', termStart:BASE,
      copies:[M.shiftDate(BASE,7)], includeTask:true, includeCheckpoint:true, status:'Planned',
      task:'Prove continuity', checkpoint:'CP4 · Compactness', marker:BASE, note:'',
      template:0, length:50, created:0, history:[], viewMonth:BASE, exactTime:'15:00', focusId:'', yearDate:BASE};
    Object.assign(s,presets,{coreVersion:1});
    if(ctx.id===7 || ctx.concept?.id===7) s.draft={...sourceBlock,title:'Prove continuity',start:810,end:835};
    return s;
  }
  const entries=(s,date)=>s.entries.filter(e=>e.date===date).sort((a,b)=>a.start-b.start);
  const allDayOn=(s,date)=>(s.allDayRecords||[]).filter(e=>e.date<=date&&date<e.endDateExclusive);
  const allDayBusy=(s,date)=>allDayOn(s,date).filter(e=>e.availability==='Busy').map(e=>({...e,date,start:0,end:1440}));
  const occupied=(s,date)=>entries(s,date).concat(allDayBusy(s,date));
  function setDraftDate(d,date){
    if(d.allDay){
      const count=Math.round((Date.parse(d.endDateExclusive)-Date.parse(d.date))/86400000);
      d.endDateExclusive=M.shiftDate(date,Number.isFinite(count)?Math.max(1,count):1);
    }
    d.date=date;
  }
  function rangeLabel(e){
    const last=M.shiftDate(e.endDateExclusive,-1);
    return e.date===last?fd(e.date):fd(e.date,{day:'numeric',month:'short'})+' – '+fd(last,{day:'numeric',month:'short',year:'numeric'});
  }
  function allDayStrip(c,s,dates){
    if(!dates.length)return '';
    const all=(s.allDayRecords||[]).filter(e=>dates.some(d=>e.date<=d&&d<e.endDateExclusive));
    if(!all.length)return '';
    const items=all.map(e=>{
      const active=dates.map((d,i)=>e.date<=d&&d<e.endDateExclusive?i:-1).filter(i=>i>=0);
      return b('<strong>'+esc(e.title)+'</strong><small>'+esc(rangeLabel(e))+' · '+esc(e.availability)+'</small>','all-day-event',e.id,'cc-all-day-event cc-'+tone(e),'style="grid-column:'+(active[0]+2)+' / span '+active.length+'" aria-label="'+esc(e.title+', all day, '+rangeLabel(e)+', '+e.availability)+'"');
    }).join('');
    return '<div class="cc-all-day-strip" style="--cc-days:'+dates.length+'"><span>All-day</span>'+items+'</div>';
  }
  const selected = s=>s.entries.find(e=>e.id===s.selected)||null;
  const currentSource=s=>s.entries.find(e=>e.id===sourceBlock.id)||sourceBlock;
  const b=(label,act,val='',cls='',extra='')=>'<button type="button" class="cc-btn '+cls+'" data-cc="'+esc(act)+'" data-val="'+esc(val)+'" '+extra+'>'+label+'</button>';
  const ico=(c,n,size=16)=>c.ui.icon(n,size);
  const section=(title,content,after='')=>'<section class="cc-section"><div class="cc-section-title"><h2>'+esc(title)+'</h2>'+after+'</div>'+content+'</section>';
  const caps=s=>'<span class="cc-caps">'+esc(s)+'</span>';
  const tag=(label,t='berry')=>'<span class="cc-tag cc-'+t+'">'+esc(label)+'</span>';
  const pill=(c,id,tagText)=>b(ico(c,'clock',15)+esc(tagText),'event',id,'cc-tiny');
  function eventButton(c,e,opts={}) {
    return b('<span class="cc-dot"></span><span class="cc-event-copy"><small>'+esc(opts.time||span(e))+'</small><strong>'+esc(e.title)+'</strong>'+(opts.meta===false?'':'<em>'+esc(e.path)+'</em>')+'</span>','event',e.id,'cc-event cc-'+tone(e)+(opts.active?' is-active':''),'aria-label="'+esc(e.title+', '+fd(e.date)+', '+span(e)+', '+e.path)+'"');
  }
  const dayBtns=(s,start,n=7)=>'<div class="cc-day-picker" style="grid-template-columns:repeat('+n+',minmax(0,1fr))">'+Array.from({length:n},(_,i)=>{const d=M.shiftDate(start,i);return b('<small>'+fd(d,{weekday:'short'})+'</small><strong>'+bareDay(d)+'</strong>','day',d,'cc-day-button'+(s.anchor===d?' on':''),'aria-pressed="'+(s.anchor===d)+'" aria-label="'+fd(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'"')}).join('')+'</div>';
  function monthGrid(c,s,opt={}) {
    const days=M.monthDates(opt.month||s.viewMonth),target=(opt.month||s.viewMonth).slice(0,7);
    return '<div class="cc-month '+(opt.mode||'')+'">'+weekdays.map(w=>'<div class="cc-weeklabel" aria-hidden="true">'+w.slice(0,opt.compact?1:3)+'</div>').join('')+
      days.map(d=>{const items=entries(s,d),all=allDayOn(s,d),mins=items.filter(e=>e.kind==='study').reduce((a,e)=>a+e.end-e.start,0);
        const on=opt.multi?s.copies.includes(d):(opt.selectedDate||s.anchor)===d;
        const names=opt.names&&(all.length||items.length)?'<em>'+esc(all[0]?.title||items[0].title)+'</em>':'';
        const marks=(all.length?'<i class="cc-all-day-mark"></i>':'')+items.slice(0,3).map(e=>'<i class="cc-'+tone(e)+'"></i>').join('')+(dueMap[d]?'<i class="cc-due"></i>':'');
        return b('<strong>'+bareDay(d)+'</strong>'+names+'<span class="cc-date-marks">'+marks+'</span>',opt.action||'day',d,'cc-month-day'+(d.slice(0,7)!==target?' outside':'')+(on?' on':'')+(d===BASE?' today':'')+(opt.mode==='heat'?' heat-'+(mins>90?3:mins>50?2:mins?1:0):''),'aria-label="'+esc(fd(d,{weekday:'long',month:'long',day:'numeric'})+', '+items.length+' blocks'+(all.length?', '+all.length+' all-day':'')+(dueMap[d]?', '+dueMap[d]+' due':''))+'" aria-pressed="'+on+'"');
      }).join('')+'</div>';
  }
  function monthNav(c,s) {return '<div class="cc-month-nav">'+b(ico(c,'left'),'month-shift','-1','cc-icon','aria-label="Previous month"')+'<strong>'+fd(s.viewMonth,{month:'long',year:'numeric'})+'</strong>'+b(ico(c,'right'),'month-shift','1','cc-icon','aria-label="Next month"')+'</div>'}
  const field=(title,control)=>'<label class="cc-field"><span>'+esc(title)+'</span>'+control+'</label>';
  const input=(key,val,type='text',extra='')=>'<input data-field="'+key+'" type="'+type+'" value="'+esc(val)+'" '+extra+'>';
  const select=(key,val,items)=>'<select data-field="'+key+'">'+items.map(x=>'<option'+(x===val?' selected':'')+'>'+esc(x)+'</option>').join('')+'</select>';
  const sep='<span aria-hidden="true">·</span>';
  function dayList(c,s,date,limit=Infinity) {const arr=entries(s,date).slice(0,limit);return '<div class="cc-entry-list">'+(arr.length?arr.map(e=>eventButton(c,e,{active:e.id===s.selected})).join(''):'<div class="cc-open"><strong>No timed blocks planned</strong><small>Choose a time for your next study session.</small></div>')+'</div>'}
  function appointment(c,s) {
    const range=(s.allDayRecords||[]).find(e=>e.id===s.selected);
    if(range)return section('Selected all-day event','<div class="cc-selected">'+tag('All-day',tone(range))+'<h3>'+esc(range.title)+'</h3><p>'+esc(rangeLabel(range))+' · '+esc(range.availability)+'</p>'+b('Open details','all-day-event',range.id,'cc-secondary')+'</div>');
    const e=selected(s);
    if(!e) return section('Block details','<p class="cc-empty">Choose a block to see its time and study path.</p>');
    return section('Selected block','<div class="cc-selected">'+tag(e.kind==='study'?'Study block':e.kind==='personal'?'Personal':'Busy',tone(e))+'<h3>'+esc(e.title)+'</h3><p>'+esc(fd(e.date))+' · '+span(e)+'</p><dl><div><dt>Duration</dt><dd>'+M.duration(e.end-e.start)+'</dd></div><div><dt>Path</dt><dd>'+esc(e.path)+'</dd></div></dl>'+b('Open details '+ico(c,'right',14),'inspect',e.id,'cc-secondary')+'</div>');
  }
  function staticRibbon(c,s,list,start=480,end=1080) {
    return '<div class="cc-occupancy" aria-label="Occupancy '+M.clock(start)+' to '+M.clock(end)+'">'+list.filter(e=>e.end>start&&e.start<end).map(e=>{const x=Math.max(start,e.start),y=Math.min(end,e.end);return b('<span class="lc-sr">'+esc(e.title+' '+span(e))+'</span>','event',e.id,'cc-band cc-'+tone(e),'style="left:'+((x-start)/(end-start)*100)+'%;width:'+((y-x)/(end-start)*100)+'%" title="'+esc(e.title+' '+span(e))+'"')}).join('')+'</div>';
  }
  function timeline(c,s,dates,opt={}) {
    const start=opt.start??480,end=opt.end??1080, n=dates.length;
    const times=Array.from({length:(end-start)/60+1},(_,i)=>start+60*i);
    const axis=times.map(t=>'<span style="top:'+((t-start)/(end-start)*100)+'%">'+M.clock(t)+'</span>').join('');
    let attrs='data-cc-grid data-grid-start="'+start+'" data-grid-end="'+end+'" data-mode="'+(opt.mode||'view')+'"';
    let html='<div class="cc-time-board '+(n===1?'solo ':'')+(opt.condensed?'condensed':'')+'" style="--cc-days:'+n+';--cc-hours:'+((end-start)/60)+'"><div class="cc-time-head"><span>IST</span>'+dates.map(d=>b('<small>'+fd(d,{weekday:'short'})+'</small><strong>'+bareDay(d)+'</strong>','day',d,'cc-time-date'+(d===s.anchor?' on':''))).join('')+'</div>'+((!opt.mode||opt.mode==='view')?allDayStrip(c,s,dates):'')+'<div class="cc-time-plane" '+attrs+'><div class="cc-axis">'+axis+'</div>';
    for(const date of dates){
      const list=(opt.source||s.entries).filter(e=>e.date===date&&e.start<end&&e.end>start);
      html+='<div class="cc-date-column" data-grid-date="'+date+'">';
      const marked=opt.proposal&&opt.proposal.date===date?opt.proposal:null;
      const placed=M.placeLanes(list);
      for(const e of placed){
        const top=(Math.max(start,e.start)-start)/(end-start)*100,height=(Math.min(end,e.end)-Math.max(start,e.start))/(end-start)*100;
        const browsing=!opt.mode||opt.mode==='view';
        const enabled=browsing||(['move','resize','copy'].includes(opt.mode)&&e.id===sourceBlock.id);
        html+='<button type="button" class="cc-grid-event cc-'+tone(e)+(e.id===s.selected?' is-active':'')+(enabled?' cc-manipulable':'')+'" data-cc="event" data-val="'+esc(e.id)+'" '+(enabled?'data-cc-grab="body" ':'')+'style="--top:'+top+'%;--height:'+height+'%;--lane:'+e.lane+';--count:'+e.laneCount+'" aria-label="'+esc(e.title+', '+fd(date)+', '+span(e))+'"><small>'+M.clock(e.start)+'</small><b>'+esc(e.title)+'</b>'+((opt.mode==='resize'&&enabled||browsing&&e.id===s.selected)?'<i class="cc-edge top" data-cc-grab="start"></i><i class="cc-edge bottom" data-cc-grab="end"></i>':'')+'</button>';
      }
      if(marked&&marked.start<end&&marked.end>start){const t=(Math.max(start,marked.start)-start)/(end-start)*100,h=(Math.min(end,marked.end)-Math.max(start,marked.start))/(end-start)*100;
        const interactive=['move','resize','copy'].includes(opt.mode);
        const tagName=interactive?'button':'div',props=interactive?'type="button" data-cc="draft-inspect" data-val="draft" data-cc-draft data-cc-grab="body" aria-label="'+esc('Draft '+marked.title+' '+span(marked)+', adjust timing')+'" ':'';
        html+='<'+tagName+' '+props+'class="cc-grid-preview'+(interactive?' cc-interactive-preview':'')+'" style="top:'+t+'%;height:'+h+'%"><strong>'+esc(marked.label||'Preview')+'</strong><small>'+span(marked)+'</small>'+(opt.mode==='resize'?'<i class="cc-edge top" data-cc-grab="start"></i><i class="cc-edge bottom" data-cc-grab="end"></i>':'')+'</'+tagName+'>';}
      html+='</div>';
    }
    return html+'</div>'+((!opt.mode||opt.mode==='view')&&c.device==='phone'?'<div class="cc-grid-touch-help">'+ico(c,'drag',13)+' Tap to edit. Hold to move or create.</div>':'')+'</div>';
  }
  function datePage(c,s,title,main,side='',layout='') {return '<div class="cc-worklayout '+layout+(side?' has-side':'')+'"><div class="cc-main">'+main+'</div>'+(side?'<aside class="cc-aside">'+side+'</aside>':'')+'</div>'}
  function dateControl(c,s) {return '<div class="cc-navdate">'+b(ico(c,'left'),'shift','-1','cc-icon','aria-label="Previous period"')+'<span>'+fd(s.anchor,{day:'numeric',month:'short',year:'numeric'})+'</span>'+b(ico(c,'right'),'shift','1','cc-icon','aria-label="Next period"')+b('Today','today','','cc-tiny')+'</div>'}
  function daySummary(c,s,date) {const arr=entries(s,date),study=arr.filter(e=>e.kind==='study').reduce((n,e)=>n+e.end-e.start,0);return '<div class="cc-summary">'+tag(arr.length+' timed '+(arr.length===1?'block':'blocks'),'blue')+(allDayOn(s,date).length?tag(allDayOn(s,date).length+' all-day','blue'):'')+tag(M.duration(study)+' study','sage')+(dueMap[date]?tag('Due · '+dueMap[date],'gold'):'')+'</div>'}
  function plate(c,id,v,kind='') {
    const ink='#493845',berry='#9d3e65',rose='#e694a3',cream='#fff5d9',sun='#e2ac4e',teal='#508a82',lilac='#a59dbd',blue='#526b91';
    const p=(d,fill='none',stroke=ink,w=1.7,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" '+extra+'/>';
    const e=(x,y,rx,ry,fill,stroke='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
    const rect=(x,y,w,h,fill,stroke=ink,r=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
    const a=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const hatch=(x,y,n=8)=>a(n,i=>p('M'+(x+4*i)+' '+y+'l-6 8','none',ink,.7));
    const book=(x,y,w=63,h=71,color=cream)=>p('M'+x+' '+y+'l'+w+' -7 5 '+h+' -'+w+' 7Z',color)+p('M'+(x+9)+' '+(y-1)+'l5 '+h,'none',berry,2)+a(5,i=>p('M'+(x+17)+' '+(y+12+i*8)+'l'+(w-24-(i%2)*5)+' -3','none',blue,.9))+hatch(x+12,y+h-2,8);
    const page=(x,y,w=63,h=58,col=cream)=>rect(x,y,w,h,col)+rect(x,y,w,12,berry,berry,1)+a(4,i=>p('M'+(x+10+i*12)+' '+(y-4)+'v10','none',ink,2.8))+a(12,i=>rect(x+7+(i%4)*12,y+18+Math.floor(i/4)*10,6,4,i===v+2?berry:'#cfc5b3','none',.5));
    const circular=(cx,cy,r)=>e(cx,cy,r,r,cream,ink,2)+e(cx,cy,r-5,r-5,'none',berry,1)+a(30,i=>{const an=i*Math.PI/15,x=cx+Math.sin(an)*(r-7),y=cy-Math.cos(an)*(r-7);return p('M'+x+' '+y+'l'+(-Math.sin(an)*(i%5?2:5))+' '+(Math.cos(an)*(i%5?2:5)),'none',ink,i%5?.7:1.6)})+p('M'+(cx-13)+' '+(cy+6)+'l13 -6 7 -18','none',berry,3)+e(cx,cy,2,2,ink);
    const rule=(x,y,w)=>rect(x,y,w,14,sun)+a(Math.floor(w/6),i=>p('M'+(x+4+i*6)+' '+y+'v'+(i%3?5:9),'none',ink,1));
    const pencil=(x,y)=>'<g transform="translate('+x+' '+y+') rotate(-27)">'+rect(0,0,55,7,sun)+p('M55 0l12 3.5L55 7z',cream)+p('M62 2.3l5 1.2-5 1.3z',ink,ink,.7)+p('M5 2h48','none',cream,.8)+'</g>';
    const cog=(x,y,r)=>'<g transform="translate('+x+' '+y+')">'+a(12,i=>'<g transform="rotate('+i*30+')">'+rect(-3,-r-3,6,8,sun,ink,1)+'</g>')+e(0,0,r,r,sun,ink,1.6)+e(0,0,r-7,r-7,cream,ink)+e(0,0,4,4,berry,ink)+'</g>';
    const branch=p('M156 110q-3-28 16-60m-12 37q-17-1-18-16 14 1 18 16m2-10q13 0 19-15-15 2-19 15m3-13q-10-4-11-15 10 2 11 15', '#b9cdb3',teal,1.4);
    const shadow=e(101,114,74,5,'#d9c9be');
    let art='';
    switch(id) {
      case 1: art=book(28,48,61,54,'#d2b3ce')+circular(107,64,39)+p('M77 102l6-11m43 11-5-9','none',ink,4)+branch;break;
      case 2: art='<g transform="rotate(-9 100 70)">'+page(27,47,62,58,'#b6c9be')+'</g><g transform="rotate(-2 104 62)">'+page(61,35,62,58,'#eed3a7')+'</g><g transform="rotate(7 113 60)">'+page(93,40,62,60)+'</g>'+pencil(115,106);break;
      case 3: art=p('M31 40l102-10 18 64-104 11z','#be9baf')+p('M35 35l102-8 6 61-103 12z',cream)+a(8,i=>p('M'+(38+i*14)+' '+(36-i)+'l5 57','none',i===v+2?berry:blue,i===v+2?2:.8))+a(5,i=>p('M38 '+(46+i*9)+'l103-9','none',blue,.7))+a(7,i=>rect(43+i*13,50+(i*13)%22,7,13,[rose,teal,lilac,sun][i%4],ink,1))+pencil(137,97);break;
      case 4: art=book(24,62,72,44,'#bdd0c5')+'<g transform="rotate(-6 111 70)">'+page(67,31,78,70)+'</g>'+circular(148,83,17)+branch;break;
      case 5: art=book(40,37,80,70,'#e4adba')+book(53,30,86,69)+p('M70 30l4 24 5-5 6 3-4-24z',berry)+pencil(111,100)+branch;break;
      case 6: art=page(34,44,71,62,'#d3c4df')+e(120,62,29,29,'#e6c484',ink,2)+e(120,62,23,23,cream,ink)+a(12,i=>{let q=i*Math.PI/6;return p('M'+(120+19*Math.sin(q))+' '+(62-19*Math.cos(q))+'l'+2*Math.sin(q)+' '+(-2*Math.cos(q)),'none',ink,.9)})+p('M99 78l17-22 24-10-15 22z',rose)+p('M120 62l20-16-15 22z',berry)+e(120,62,3,3,cream,ink)+rule(116,98,53);break;
      case 7: art=book(35,44,83,64)+p('M66 66l38-4 1 13-38 3z','#dac0d4',berry)+pencil(93,73)+e(159,47,15,15,teal,ink)+p('M152 47h14m-7-7v14','none',cream,2.4);break;
      case 8: art=page(34,45,67,61,'#d2c4d7')+page(102,30,63,58,cream)+p('M65 97Q99 124 139 93m-10 1 11-2-2 10','none',berry,2.7)+p('M66 61Q80 37 109 45','none',teal,2,'stroke-dasharray="3 4"')+p('m106 40 6 6-8 4','none',teal,2);break;
      case 9: art=book(39,55,78,47,'#d7c6dc')+'<g transform="rotate(-12 103 60)">'+rule(45,49,113)+p('M54 48V35h8v14m66 0V36h8v12m-8 15v23l-8 7V62m-58 0v24l8 6V62',lilac,ink,2)+rect(117,44,22,22,'#bfc9bd')+'</g>'+circular(151,89,17);break;
      case 10: art='<g transform="rotate(-9 74 71)">'+page(27,47,64,60,'#c8c5dc')+'</g>'+p('M74 49Q81 32 101 33l-6-5m6 5-6 5','none',teal,2)+page(91,42,68,62,cream)+e(153,98,12,12,berry,ink)+p('M147 98h12m-6-6v12','none',cream,2);break;
      case 11: art=book(35,37,74,69,'#d3c1d5')+p('M95 75h50l-4 31H101z','#a1b9ae')+p('M91 73h58m-43-5h26','none',ink,3)+a(4,i=>p('M'+(104+9*i)+' 80v18','none',teal,1.3))+p('M116 51q15-16 34-2t-2 30m5-9-5 9-8-6','none',berry,2.7)+branch;break;
      case 12: art=page(33,45,64,60,cream)+cog(114,72,25)+cog(147,43,16)+p('M105 40q16-12 30-4m-2-7 4 7-8 2','none',teal,1.9);break;
      case 13: art=book(30,52,62,53,'#e0b7c6')+p('M82 81Q103 79 112 61t31-21m-41 34q20 9 41 4m-32-14q12-7 32-7','none',teal,3)+a(3,i=>{let y=[32,48,67][i];return rect(138,y,26,18,[cream,'#d3c6e1','#d7e3d4'][i])+p('M143 '+(y+6)+'h15m-15 5h9','none',ink,.8)})+e(80,81,5,5,berry,ink);break;
      default: art=p('M30 43h39l7 8h62l7 51H37z','#c991a6')+book(55,33,70,59)+p('M37 66l107-6-7 45-102 5z','#d8b5c7')+rect(60,75,48,15,cream)+p('M67 82h32', 'none',berry,1.4)+pencil(119,99)+branch;
    }
    const pkt=(x,y,w=59,h=40,color=cream)=>rect(x,y,w,h,color)+p('M'+x+' '+(y+5)+'l'+(w/2)+' '+(h/2)+' '+(w/2)+' -'+(h/2),'none',ink,1.2)+p('M'+x+' '+(y+h)+'l'+(w/3)+' -'+(h/3)+'m'+(w/3)+' 0 '+(w/3)+' '+(h/3),'none',ink,.9)+e(x+w/2,y+h*.58,4,4,berry,ink,1);
    const clipboard=(x,y,w=59,h=66,color=cream)=>rect(x+3,y+3,w,h,'#ba9dac',ink,3)+rect(x,y,w,h,color,ink,3)+rect(x+w*.32,y-4,w*.38,10,lilac,ink,3)+a(4,i=>rect(x+8,y+14+i*11,4,4,'none',teal,1)+p('M'+(x+17)+' '+(y+16+i*11)+'h'+(w-25-(i%2)*6),'none',ink,.9));
    const abacus=(x,y,w=90,h=55)=>rect(x,y,w,h,cream,ink,3)+a(4,i=>p('M'+(x+7)+' '+(y+9+i*11)+'h'+(w-14),'none',ink,1)+a(4,j=>e(x+11+((i*3+j)%8)*8,y+9+i*11,3.3,4.3,[rose,teal,lilac,sun][i],ink,.8)))+p('M'+(x+5)+' '+(y+h)+'v6m'+(w-10)+' -6v6','none',ink,2);
    const ticket=(x,y,w=79,h=32,col=cream)=>p('M'+(x+4)+' '+y+'h'+(w-8)+'q0 5 4 5v'+(h-10)+'q-4 0-4 5h-'+(w-8)+'q0-5-4-5v-'+(h-10)+'q4 0 4-5z',col)+p('M'+(x+w-21)+' '+(y+4)+'v'+(h-8),'none',ink,1,'stroke-dasharray="2 2"')+a(5,i=>p('M'+(x+w-17+i*2.4)+' '+(y+8)+'v'+(h-16),'none',ink,i%2?1.3:.7))+p('M'+(x+8)+' '+(y+11)+'h'+(w-39)+'m-'+(w-39)+' 7h'+(w-50),'none',berry,1.1);
    const sand=(x,y)=>p('M'+x+' '+y+'h37q-2 19-15 27 13 8 15 29h-37q1-20 14-29-13-8-14-27z',cream,ink,1.5)+p('M'+(x+6)+' '+(y+10)+'h25q-4 10-13 16-9-6-12-16z',sun,sun,.8)+p('M'+(x+4)+' '+(y+53)+'q8-10 14-13 10 5 16 13z',sun,sun,.8)+p('M'+(x+18)+' '+(y+26)+'v14','none',sun,1.4)+rect(x-4,y-4,45,5,lilac,ink,2)+rect(x-4,y+54,45,5,lilac,ink,2);
    const stamp=(x,y)=>p('M'+(x+12)+' '+(y+31)+'q6-6 3-13-5-12 5-15 11-4 16 4 4 6-1 13-4 6 1 11z',rose)+p('M'+x+' '+(y+35)+'q22-10 47 0l2 9-49 1z',sun)+rect(x-1,y+45,51,5,ink,ink,1)+hatch(x+6,y+36,7);
    const folds=(x,y)=>p('M'+x+' '+(y+10)+'l28-9 26 7 29-8 6 48-29 10-25-9-28 9z',cream)+p('M'+(x+28)+' '+(y+1)+'l7 48m19-41 6 50','none',blue,1)+p('M'+(x+7)+' '+(y+37)+'q19-19 34-8t33-17','none',teal,2.3,'stroke-dasharray="3 3"')+e(x+71,y+13,4,4,berry,ink,1)+a(5,i=>p('M'+(x+6+i*12)+' '+(y+15+i%3*7)+'q4-5 9-1','none','#b5aa9a',.85));
    const globe=(x,y,r)=>e(x,y,r,r,'#c0d6cc',ink,1.8)+e(x,y,r*.48,r,'none',teal,1)+a(3,i=>p('M'+(x-r+2)+' '+(y-10+i*10)+'q'+(r-2)+' '+(i===1?0:6)+' '+(2*r-4)+' 0','none',teal,.9))+p('M'+(x-r-3)+' '+(y-r*.7)+'q-6 24 12 35t32-6m-23 10v9m-13 0h27','none',ink,2.4);
    const cutPaper=(x,y)=>p('M'+x+' '+y+'l50-5 4 48-50 4z','#c6c5d9')+p('M'+(x+12)+' '+(y-5)+'l50-5 5 45-50 5z',cream)+a(4,i=>p('M'+(x+20)+' '+(y+6+i*8)+'l'+(29-i%2*6)+'-3','none',blue,.9));
    const binder=(x,y)=>p('M'+x+' '+(y+10)+'l17-10 30 2 8 8 38-2 5 47-88 6z','#ddb8c7')+p('M'+(x+4)+' '+(y+19)+'l85-6-4 42-76 6z',rose)+rect(x+24,y+28,39,13,cream,ink,1)+p('M'+(x+30)+' '+(y+34)+'h24','none',berry,1);
    const baseRing=(x,y,r)=>e(x,y,r,r*.52,cream,ink,1.7)+e(x,y,r-5,(r-5)*.52,'none',teal,1.1)+a(15,i=>{const n=i*Math.PI/7.5;return p('M'+(x+(r-6)*Math.cos(n))+' '+(y+(r-6)*.52*Math.sin(n))+'l'+(4*Math.cos(n))+' '+(2*Math.sin(n)),'none',ink,.8)});
    const markers=(x,y,n=5,orientation=0)=>a(n,i=>{const dx=x+(orientation?i*9:i*13),dy=y+(orientation?i*3:0);return p('M'+dx+' '+dy+'v13','none',ink,1.2)+p('M'+dx+' '+dy+'l8 2-8 4z',[rose,teal,lilac,sun][i%4],ink,.7)});
    const sunDial=()=>baseRing(93,84,49)+p('M68 87l34-46 2 47z','#d4afcc',ink,1.7)+p('M102 41l7 45-5 2z',berry,ink,1.1)+hatch(60,98,13)+e(148,35,13,13,sun,ink,1.1)+a(9,i=>{const n=i*Math.PI*2/9;return p('M'+(148+17*Math.cos(n))+' '+(35+17*Math.sin(n))+'l'+(5*Math.cos(n))+' '+(5*Math.sin(n)),'none',ink,1)});
    const plumb=(x,y)=>p('M'+x+' '+y+'q14-14 24 0m-12-5v34','none',ink,1.6)+p('M'+(x+12)+' '+(y+29)+'l8 11-8 11-8-11z',teal,ink,1.2);
    const twist=(x,y)=>p('M'+x+' '+y+'q19-25 39-5t17 25m-5-6 5 6 5-7','none',berry,2.1);
    const byConcept=[
      [],
      [null,()=>sunDial()+branch,()=>book(28,49,63,56,lilac)+clipboard(84,28,65,69)+pencil(121,104),()=>e(54,55,18,18,sun,ink)+p('M24 78q32-31 64 0t77 0v25H24z','#c9d8c5')+p('M27 91q33-28 69-2t63-4','none',teal,1.4)+circular(129,54,20)+markers(63,94,4),()=>ticket(39,70,86,28,lilac)+ticket(49,51,90,32,'#e6b6c4')+ticket(60,31,92,34,cream)+circular(145,85,17)],
      [null,()=>page(32,59,51,43,'#c6d8c8')+page(65,34,60,53,cream)+page(112,57,51,44,'#d6c6da')+rule(58,102,85),()=>folds(37,44)+ticket(97,76,65,25,'#d2c4da')+markers(112,49,3),()=>binder(40,40)+clipboard(102,50,57,58)+pencil(34,103),()=>abacus(35,45,87,56)+sand(132,44)],
      [null,()=>clipboard(35,35,71,71)+rule(96,71,66)+pencil(105,101),()=>abacus(40,42,99,59)+markers(109,30,3),()=>folds(37,39)+page(105,60,55,47,'#edd5b0'),()=>rule(35,72,112)+a(7,i=>rect(41+i*15,46+i%3*2,10,20,[rose,teal,lilac,sun][i%4],ink,2))+pencil(108,107)],
      [null,()=>binder(31,48)+ticket(87,38,67,27,'#ddd1df')+ticket(99,65,68,28,cream),()=>abacus(36,45,95,58)+e(149,62,15,15,rose,ink)+hatch(133,89,7),()=>folds(26,45)+folds(72,56)+markers(97,38,4),()=>folds(37,49)+markers(54,52,5,1)+circular(149,77,20)],
      [null,()=>clipboard(36,32,72,72)+rule(110,82,55)+pencil(105,65),()=>clipboard(29,38,63,65)+sand(107,42)+branch,()=>binder(33,42)+book(99,43,61,55,cream)+markers(113,36,3),()=>ticket(32,72,75,27,lilac)+ticket(48,53,80,28,rose)+ticket(73,36,82,32,cream)+pencil(112,100)],
      [null,()=>folds(24,47)+globe(131,64,24)+pencil(76,105),()=>ticket(30,60,94,34,cream)+pencil(86,53)+circular(149,82,19),()=>page(29,45,61,58,cream)+clipboard(95,31,62,67)+markers(69,95,3),()=>rule(25,76,145)+plumb(82,36)+circular(144,54,17)],
      [null,()=>book(33,44,77,58,cream)+p('M105 72l21-43 10 5-20 43-11 4z',lilac)+p('M105 81l7-5-4-3z',ink)+rect(128,79,26,24,'#b4c9c3')+rect(134,73,14,7,ink),()=>clipboard(39,28,75,76)+rule(109,75,52)+pencil(113,103),()=>sand(54,39)+rule(86,79,73)+markers(104,54,3),()=>ticket(30,68,75,28,lilac)+ticket(51,50,81,32,rose)+ticket(82,33,76,31,cream)+stamp(116,69)],
      [null,()=>clipboard(27,38,70,65)+circular(123,63,25)+markers(113,97,3),()=>rule(23,75,142)+plumb(78,32)+p('M119 51h29m-8-6 8 6-8 6','none',berry,2),()=>page(37,34,78,72,cream)+ticket(95,71,65,27,'#d1c0d6')+markers(124,49,2),()=>page(26,47,57,52,'#d4c5da')+page(107,39,61,56,cream)+twist(69,51)],
      [null,()=>sand(36,39)+a(3,i=>rect(90+i*19,76-i*13,13,27+i*13,[teal,lilac,rose][i]))+rule(84,102,76),()=>circular(56,66,22)+circular(145,66,22)+rule(58,92,85)+p('M82 61h37m-6-4 6 4-6 4','none',berry,2),()=>rule(23,78,149)+plumb(94,31)+rect(128,72,16,26,rose)+hatch(39,98,16),()=>book(32,49,74,52,cream)+sand(127,40)+p('M91 43h28m-7-5 7 5-7 5','none',teal,2)],
      [null,()=>page(29,41,67,62,cream)+a(3,i=>e(51+i*11,74+i%2*8,4,4,rose,berry))+stamp(111,56),()=>cutPaper(34,44)+clipboard(102,32,56,67)+pencil(63,105),()=>page(25,49,59,53,'#d5c6dd')+page(108,41,62,55,cream)+twist(69,54),()=>binder(31,43)+pkt(103,62,57,37,'#ddd0dc')+p('M109 43q12-12 22-2l-7 7q-7 6-12 1l8-9','none',teal,2.1)],
      [null,()=>ticket(26,56,61,31,'#d4c4d5')+ticket(107,54,61,31,cream)+p('M77 98q24 17 43 0m-6 0 7-2-2 8','none',teal,2)+pencil(76,47),()=>clipboard(34,31,76,72)+p('M47 66h48','none',berry,2.5)+stamp(119,58),()=>binder(26,47)+cutPaper(105,47)+p('M80 92q14 8 26 1','none',teal,2,'stroke-dasharray="3 3"'),()=>clipboard(40,31,72,72)+circular(136,75,22)+p('M121 52q23-10 37 10m0-9v10l-9-3','none',berry,2)],
      [null,()=>ticket(23,70,112,28,cream)+pencil(42,59)+cog(148,63,19),()=>page(30,40,73,66,cream)+circular(133,73,23)+markers(117,39,2),()=>folds(32,44)+markers(43,53,5,1)+pencil(107,100),()=>cog(62,68,25)+cog(110,59,20)+cog(146,82,17)+rule(47,105,98)],
      [null,()=>p('M27 80q34 1 55-26t81 5M80 58q35 35 74 28','none',teal,3)+a(6,i=>e(39+i*23,80-[1,8,24,36,33,23][i],5,5,i>1?rose:cream,ink,1.2))+ticket(93,95,61,20,cream),()=>clipboard(39,29,75,76)+clipboard(111,49,49,52,'#d3c6dc')+pencil(82,104),()=>folds(27,47)+markers(56,55,4)+page(111,45,51,53,cream),()=>book(27,50,67,55,lilac)+ticket(76,37,83,32,cream)+p('M67 55q13-23 31-20m-7-5 8 5-5 7','none',berry,2)],
      [null,()=>binder(28,48)+clipboard(90,30,65,65)+pencil(109,107),()=>clipboard(34,29,80,75)+pencil(95,85)+circular(145,54,16),()=>a(3,i=>{const x=30+i*49;return rect(x,48,41,47,[cream,'#c4d8c6','#e5c4b6'][i])+e(x+20,65,8,8,[lilac,teal,rose][i],ink)+p('M'+(x+8)+' 82h25','none',ink,1.1)})+rule(55,102,87),()=>binder(24,51)+p('M108 73l19-28m-19 28 25 6m-25-6 31 28','none',teal,2)+a(3,i=>ticket(126,[31,59,86][i],44,16,[cream,'#cfbfdb','#c5d9ce'][i]))]
    ];
    if(v>0)art=byConcept[id][v]();
    return '<svg class="cc-plate '+kind+'" viewBox="0 0 200 125" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+e(110+v*5,50,45,35,'#f1dfcc')+p('M20 100q45-17 96-4t65 6','none','#b7b3aa',.8)+hatch(41,111,17)+shadow+art+'</svg>';
  }
  function heroArt(c,id,v,caption='') {return '<div class="cc-art-panel">'+plate(c,id,v)+(caption?'<span>'+esc(caption)+'</span>':'')+'</div>'}
  function dial(c,s,date) {
    const events=entries(s,date), start=480,end=1200, selectedEvent=selected(s);
    const arc=(t,r)=>{const a=2*Math.PI*(t-start)/(end-start)-Math.PI/2;return [124+r*Math.cos(a),115+r*Math.sin(a)]};
    const ring=(a,b,r)=>{let x=arc(a,r),y=arc(b,r);return 'M'+x.join(',')+' A'+r+','+r+' 0 '+(b-a>(end-start)/2?1:0)+',1 '+y.join(',')};
    return '<div class="cc-dial-wrap"><svg viewBox="0 0 248 230" role="group" aria-label="Study day from 08:00 through 20:00"><circle cx="124" cy="115" r="82" fill="none" stroke="var(--lc-line)" stroke-width="14"/>'+Array.from({length:48},(_,i)=>{const q=arc(start+15*i,94),f=arc(start+15*i,i%4?96:101);return '<path d="M'+q.join(' ')+'L'+f.join(' ')+'" stroke="var(--lc-muted)" stroke-width="'+(i%4?.7:1.6)+'"/>'}).join('')+[['08',124,11],['11',237,119],['14',124,227],['17',11,119]].map(([label,x,y])=>'<text class="axis" x="'+x+'" y="'+y+'" text-anchor="middle">'+label+'</text>').join('')+events.filter(e=>e.start<end&&e.end>start).map(e=>'<path role="button" tabindex="0" data-cc="event" data-val="'+esc(e.id)+'" aria-label="'+esc(e.title+', '+span(e))+'" d="'+ring(Math.max(start,e.start),Math.min(end,e.end),82)+'" stroke="var(--cc-tone)" class="cc-'+tone(e)+'" stroke-width="'+(e.id===s.selected?18:13)+'" fill="none"/>').join('')+'<text x="124" y="109" text-anchor="middle">'+(selectedEvent?M.clock(selectedEvent.start):fd(date,{weekday:'long'}))+'</text><text x="124" y="132" text-anchor="middle" class="minor">Asia/Kolkata</text></svg><div class="cc-dial-keys">'+events.map(e=>b('<i class="cc-dot"></i><span>'+M.clock(e.start)+' · '+esc(e.title)+'</span>','event',e.id,'cc-legend cc-'+tone(e)+(s.selected===e.id?' on':''))).join('')+'</div></div>';
  }
  function ledger(c,s,items,opt={}) {
    return '<div class="cc-ledger" role="list">'+items.map(e=>'<div role="listitem">'+b('<time>'+esc(opt.showDate?fd(e.date,{day:'numeric',month:'short'}):M.clock(e.start))+'</time><span class="cc-ledger-main"><strong>'+esc(e.title)+'</strong><small>'+esc(e.path)+(opt.showDate?' · '+span(e):'')+'</small></span><span class="cc-duration">'+M.duration(e.end-e.start)+'</span>','event',e.id,'cc-ledger-row cc-'+tone(e)+(s.selected===e.id?' on':''))+'</div>').join('')+'</div>';
  }
  const helpLine=(icon,msg,c)=>'<div class="cc-help">'+ico(c,icon,15)+'<span>'+esc(msg)+'</span></div>';
  function gapList(c,s,date,opt={}) {
    const minutes=opt.len??25;
    const free=M.gaps(occupied(s,date).filter(e=>!opt.exclude||e.id!==opt.exclude),opt.min??540,opt.max??1080).filter(g=>g.end-g.start>=minutes).slice(0,opt.num??4);
    if(!free.length)return '<div class="cc-open"><small>No opening of '+M.duration(minutes)+' in this period.</small></div>';
    return '<div class="cc-gap-list">'+free.map(g=>b('<span>'+ico(c,'clock',15)+' '+span(g)+'</span><small>'+M.duration(g.end-g.start)+' open</small>',opt.action||'free',date+'|'+g.start+'|'+g.end,'cc-gap'+(s.draft.date===date&&s.draft.start===g.start?' on':''))).join('')+'</div>';
  }
  function dayAccount(c,s,date) {
    const rows=entries(s,date);
    const groups=[['Completed study',rows.filter(e=>e.kind==='study'&&e.status==='Completed'),'sage'],['Planned study',rows.filter(e=>e.kind==='study'&&e.status!=='Completed'),'berry'],['Personal and busy',rows.filter(e=>e.kind!=='study'),'gold']];
    const vals=groups.map(([name,items,t])=>({name,items,t,minutes:items.reduce((n,e)=>n+e.end-e.start,0)})),total=vals.reduce((a,e)=>a+e.minutes,0);
    return '<div class="cc-day-account"><div class="cc-account-band">'+vals.filter(q=>q.minutes).map(q=>'<span class="cc-'+q.t+'" style="width:'+q.minutes/total*100+'%"></span>').join('')+'</div><div class="cc-account-legend">'+vals.map(q=>'<div class="cc-'+q.t+'"><span><i></i>'+q.name+'</span><strong>'+M.duration(q.minutes)+'</strong><small>'+q.items.length+' '+(q.items.length===1?'block':'blocks')+'</small></div>').join('')+'</div></div>';
  }
  function pathLoad(c,s,date) {
    const list=entries(s,date),end=M.shiftDate(M.weekStart(date),6);
    return '<div class="cc-path-load">'+paths.map((path,i)=>{
      const today=list.filter(e=>e.path===path),minutes=today.reduce((m,e)=>m+e.end-e.start,0);
      const next=s.entries.filter(e=>e.path===path&&e.date>date&&e.date<=end).sort((a,b)=>a.date.localeCompare(b.date)||a.start-b.start)[0];
      return '<div class="cc-'+['berry','blue','violet'][i]+'"><span class="cc-path-title"><i class="cc-dot"></i>'+esc(path)+'</span><h3>'+M.duration(minutes)+'</h3><small>'+today.length+' '+(today.length===1?'block':'blocks')+' today</small>'+(next?b('<span>'+esc(next.title)+'</span><small>'+fd(next.date,{weekday:'short'})+' · '+M.clock(next.start)+'</small>','inspect',next.id,'cc-next-path'):'<span class="cc-path-open">No later block this week</span>')+'</div>';
    }).join('')+'</div>';
  }
  function availabilityDays(c,s,dates) {
    return '<div class="cc-availability-days">'+dates.map(date=>{
      const xs=entries(s,date),gaps=M.gaps(occupied(s,date),540,1080),open=gaps.reduce((n,g)=>n+g.end-g.start,0);
      const longest=gaps.reduce((best,g)=>!best||g.end-g.start>best.end-best.start?g:best,null);
      const line=xs.filter(e=>e.start<1080&&e.end>540).map(e=>'<span class="cc-'+tone(e)+'" style="left:'+(Math.max(540,e.start)-540)/540*100+'%;width:'+(Math.min(1080,e.end)-Math.max(540,e.start))/540*100+'%"></span>').join('');
      return '<div class="cc-availability-row">'+b('<strong>'+fd(date,{weekday:'long'})+'</strong><small>'+fd(date,{month:'short',day:'numeric'})+'</small>','day',date,'cc-availability-date'+(s.anchor===date?' on':''))+'<div><div class="cc-availability-axis"><small>09:00</small><small>13:30</small><small>18:00</small></div><div class="cc-available-track">'+line+(longest?'<i style="left:'+(longest.start-540)/540*100+'%;width:'+(longest.end-longest.start)/540*100+'%"></i>':'')+'</div></div><small>'+M.duration(open)+' free</small></div>';
    }).join('')+'</div>';
  }
  function renderDay(c,s,v) {
    const arr=entries(s,s.anchor),title=fd(s.anchor,{weekday:'long',day:'numeric',month:'long'}), aside=appointment(c,s);
    if(v===0) return datePage(c,s,'',section(title,timeline(c,s,[s.anchor],{start:480,end:1080}),daySummary(c,s,s.anchor)),aside+heroArt(c,1,v));
    if(v===1) return datePage(c,s,'',section('Day dial',dial(c,s,s.anchor),tag('08:00–20:00','blue'))+section('Available study time',gapList(c,s,s.anchor,{num:3})),aside+heroArt(c,1,v));
    if(v===2) return datePage(c,s,'',section(title,dayBtns(s,M.weekStart(s.anchor))+ledger(c,s,arr))+section('Time account',dayAccount(c,s,s.anchor)),heroArt(c,1,v)+section('Study notes',daySummary(c,s,s.anchor)+b('Review block details','inspect',s.selected,'cc-secondary')));
    if(v===3) {
      const parts=[['Morning',480,720,'sun'],['Afternoon',720,960,'clock'],['Evening',960,1200,'moon']];
      return '<div class="cc-dayparts">'+parts.map(([name,a,b0,ic],i)=>{const list=arr.filter(e=>e.start>=a&&e.start<b0);return '<section class="cc-part"><div class="cc-part-icon cc-'+['gold','berry','blue'][i]+'">'+ico(c,ic,25)+'</div><h2>'+name+'</h2><small>'+M.clock(a)+'–'+M.clock(b0)+'</small>'+staticRibbon(c,s,list,a,b0)+list.map(e=>eventButton(c,e)).join('')+gapList(c,s,s.anchor,{min:a,max:b0,num:1})+'</section>'}).join('')+'</div>'+section('Study paths today',pathLoad(c,s,s.anchor));
    }
    const active=arr.find(e=>e.id===s.selected)||arr.find(e=>e.start>=840)||arr[0],idx=arr.indexOf(active);
    return datePage(c,s,'',section('Day sequence',(active?'<div class="cc-hero-item">'+plate(c,1,4)+'<div>'+tag(active.status,tone(active))+'<h2>'+esc(active.title)+'</h2><p>'+span(active)+' · '+esc(active.path)+'</p>'+b('Open block '+ico(c,'right',14),'inspect',active.id,'cc-primary')+'</div></div>':'<div class="cc-empty">No blocks planned</div>')+staticRibbon(c,s,arr)+
      '<div class="cc-sequence">'+(arr[idx-1]?eventButton(c,arr[idx-1],{time:'Previous · '+M.clock(arr[idx-1].start)}):'')+(arr[idx+1]?eventButton(c,arr[idx+1],{time:'Following · '+M.clock(arr[idx+1].start)}):'')+'</div>')+section('Time after this block',gapList(c,s,s.anchor,{min:active?.end||540,max:1200,num:3})),section('This date',dayBtns(s,M.weekStart(s.anchor))+daySummary(c,s,s.anchor)));
  }
  function renderThree(c,s,v) {
    const dates=Array.from({length:3},(_,i)=>M.shiftDate(s.windowStart||BASE,i)), sel=s.anchor;
    if(v===0) return datePage(c,s,'',section('Three-day schedule',timeline(c,s,dates,{start:480,end:1080})),appointment(c,s)+heroArt(c,2,v));
    if(v===1) return '<div class="cc-contact">'+dates.map(d=>'<section class="cc-mini-day'+(d===sel?' on':'')+'">'+b('<strong>'+fd(d,{weekday:'long'})+'</strong><small>'+fd(d,{day:'numeric',month:'long'})+'</small>','day',d,'cc-card-select')+staticRibbon(c,s,entries(s,d))+daySummary(c,s,d)+'</section>').join('')+'</div>'+datePage(c,s,'',section(fd(sel,{weekday:'long',day:'numeric',month:'long'}),ledger(c,s,entries(s,sel)))+section('Openings on '+fd(sel,{weekday:'long'}),gapList(c,s,sel,{num:2})),heroArt(c,2,v));
    if(v===2) return section('72-hour ribbon','<div class="cc-long-ribbon">'+dates.map(d=>'<div>'+b(fd(d,{weekday:'short',day:'numeric'}),'day',d,'cc-tiny')+staticRibbon(c,s,entries(s,d),0,1440)+'<small>00:00 → 24:00</small></div>').join('')+'</div>')+datePage(c,s,'',section(fd(sel),dayList(c,s,sel)),heroArt(c,2,v));
    if(v===3) return datePage(c,s,'',section('Day index','<div class="cc-index-tabs">'+dates.map(d=>b(fd(d,{weekday:'long'})+'<small>'+fd(d,{day:'numeric',month:'short'})+'</small>','day',d,'cc-tab'+(d===sel?' on':''))).join('')+'</div>'+dayList(c,s,sel)),heroArt(c,2,v)+daySummary(c,s,sel));
    const ranking=dates.map(d=>({d,g:M.gaps(occupied(s,d),540,1080).sort((a,b)=>(b.end-b.start)-(a.end-a.start))[0]})).filter(x=>x.g&&x.g.end-x.g.start>=5).sort((a,b)=>(b.g.end-b.g.start)-(a.g.end-a.g.start));
    return datePage(c,s,'',section('Longest open windows',(!ranking.length?'<p>All three dates are occupied from 09:00 to 18:00.</p>':'')+'<div class="cc-ranking">'+ranking.map(({d,g})=>b('<span><strong>'+fd(d,{weekday:'long',day:'numeric'})+'</strong><small>'+span(g)+'</small></span><i style="--width:'+(g.end-g.start)/540*100+'%"></i><b>'+M.duration(g.end-g.start)+'</b>','free',d+'|'+g.start+'|'+g.end,'cc-rankrow')).join('')+'</div>')+section('Where the time opens',availabilityDays(c,s,dates)),heroArt(c,2,v)+section(fd(sel),dayList(c,s,sel,3)));
  }
  function weekBands(c,s,ds) {return '<div class="cc-weekbands">'+ds.map(d=>'<div class="cc-weekband"><div>'+b('<b>'+fd(d,{weekday:'short'})+'</b> '+bareDay(d),'day',d,'cc-daylink'+(s.anchor===d?' on':''))+'</div>'+staticRibbon(c,s,entries(s,d))+'<small>'+entries(s,d).length+' blocks</small></div>').join('')+'</div>'}
  function renderWeek(c,s,v) {
    const start=M.weekStart(s.anchor),ds=Array.from({length:7},(_,i)=>M.shiftDate(start,i)), phone=c.device==='phone';
    if(v===0) return datePage(c,s,'',section('Week schedule',(phone?dayBtns(s,start,7):'')+timeline(c,s,phone?ds.slice(Math.min(4,M.weekday(s.anchor)),Math.min(4,M.weekday(s.anchor))+3):ds,{start:480,end:1080}),tag('Asia/Kolkata','blue')),appointment(c,s)+heroArt(c,3,v));
    if(v===1) return datePage(c,s,'',section('Week ledger','<div class="cc-week-ledger">'+ds.map(d=>'<div>'+b('<strong>'+fd(d,{weekday:'short'})+'</strong><small>'+bareDay(d)+'</small>','day',d,'cc-stamp')+'<section>'+staticRibbon(c,s,entries(s,d))+'<p>'+esc(entries(s,d).map(e=>e.title).join(' · ')||'Open day')+'</p></section></div>').join('')+'</div>'),appointment(c,s));
    if(v===2) {
      const matrix=paths.map(path=>'<div class="cc-subject-name"><strong>'+esc(path)+'</strong><small>'+M.duration(s.entries.filter(e=>ds.includes(e.date)&&e.path===path).reduce((a,e)=>a+e.end-e.start,0))+' planned</small></div>'+ds.map(d=>{const items=entries(s,d).filter(e=>e.path===path),e=items[0];return b(e?'<strong>'+M.clock(e.start)+'</strong><span>'+esc(e.title)+'</span>'+(items.length>1?'<small>+'+(items.length-1)+' more</small>':''):'<span class="cc-matrix-empty">—</span>',e?'event':'day',e?.id||d,'cc-matrix-cell '+(e?'cc-'+tone(e)+' active':''),'aria-label="'+esc(path+', '+fd(d)+', '+(e?items.length+' blocks':'no blocks'))+'"')}).join('')).join('');
      return datePage(c,s,'',section('Study paths',(phone?'<div class="cc-scroll-hint">Scroll across all seven dates '+ico(c,'right',12)+'</div>':'')+'<div class="cc-matrix-scroll"><div class="cc-subject-matrix"><b>Path</b>'+ds.map(d=>'<div class="cc-matrix-day"><small>'+fd(d,{weekday:'short'})+'</small><strong>'+bareDay(d)+'</strong></div>').join('')+matrix+'</div></div>')+section('Selected date',ledger(c,s,entries(s,s.anchor))),appointment(c,s)+heroArt(c,3,v));
    }
    if(v===3) {const offset=Math.min(2,M.weekday(s.anchor));const daySlice=phone?ds.slice(offset,offset+3):ds.slice(0,5);return datePage(c,s,'',section('Workweek',(phone?dayBtns(s,start,5):'')+timeline(c,s,daySlice,{start:540,end:1080})),section('Weekend',ds.slice(5).map(d=>b('<strong>'+fd(d,{weekday:'long'})+'</strong><small>'+entries(s,d).length+' planned</small>','day',d,'cc-pickrow')).join('')+dayList(c,s,M.weekday(s.anchor)>4?s.anchor:ds[5],2))+heroArt(c,3,v));}
    return datePage(c,s,'',section('Weekly occupancy',weekBands(c,s,ds)+helpLine('clock','Each strip runs from 08:00 to 18:00.',c))+section(fd(s.anchor),ledger(c,s,entries(s,s.anchor))),heroArt(c,3,v)+daySummary(c,s,s.anchor));
  }
  function renderMonth(c,s,v) {
    const chosen=s.anchor,dates=M.monthDates(s.viewMonth),body=section(fd(chosen),dayList(c,s,chosen,4))+daySummary(c,s,chosen);
    if(v===0 ||v===2) return datePage(c,s,'',section(v===0?'Calendar month':'Planned study minutes',monthNav(c,s)+monthGrid(c,s,{mode:v===2?'heat':'large',names:v===0&&c.device!=='phone'})+(v===2?'<div class="cc-heat-key"><span>None</span><i></i><i></i><i></i><span>Over 90 min</span></div>':'')),body+heroArt(c,4,v));
    if(v===1) {const ms=dates.filter(d=>d.slice(0,7)===s.viewMonth.slice(0,7));return '<div class="cc-index-layout"><section class="cc-dateindex">'+monthNav(c,s)+'<div>'+ms.map(d=>b('<b>'+bareDay(d)+'</b><small>'+fd(d,{weekday:'short'})+'</small>','day',d,'cc-indexdate'+(d===chosen?' on':''))).join('')+'</div></section>'+section(fd(chosen,{weekday:'long',day:'numeric',month:'long'}),dayList(c,s,chosen)+gapList(c,s,chosen,{num:2}))+heroArt(c,4,v)+'</div>';}
    if(v===3) return datePage(c,s,'',section('Weeks in '+fd(s.viewMonth,{month:'long'}),monthNav(c,s)+'<div class="cc-monthbands">'+Array.from({length:6},(_,i)=>'<div><small>'+fd(dates[i*7],{day:'numeric',month:'short'})+'</small>'+dates.slice(i*7,i*7+7).map(d=>b('<strong>'+bareDay(d)+'</strong><i style="--height:'+Math.min(29,4+entries(s,d).length*5)+'px"></i>','day',d,'cc-banddate'+(d===chosen?' on':''))).join('')+'</div>').join('')+'</div>'),body);
    const deadlines=Object.entries(dueMap).filter(([day])=>day.slice(0,7)===s.viewMonth.slice(0,7));
    const monthEnd=new Date(Date.UTC(Number(s.viewMonth.slice(0,4)),Number(s.viewMonth.slice(5,7)),0)).getUTCDate();
    const axis='<div class="cc-milestone-axis"><span>'+fd(s.viewMonth,{month:'short'})+'</span><div>'+[1,8,15,22,monthEnd].map(n=>'<small style="left:'+((n-1)/(monthEnd-1)*100)+'%">'+n+'</small>').join('')+'</div></div>';
    const map=deadlines.map(([d,t],i)=>{const day=bareDay(d),delta=Math.round((Date.parse(d)-Date.parse(BASE))/86400000),p=(day-1)/(monthEnd-1)*100;
      return b('<span class="cc-mile-name"><strong>'+esc(t)+'</strong><small>'+esc([paths[0],paths[1],paths[2],paths[0],paths[1]][i])+'</small></span><span class="cc-mile-scale"><i style="left:'+p+'%"></i></span><span class="cc-mile-date"><strong>'+fd(d,{weekday:'short',day:'numeric'})+'</strong><small>'+(delta===0?'Today':Math.abs(delta)+' days '+(delta>0?'ahead':'ago'))+'</small></span>','day',d,'cc-mile-row'+(chosen===d?' on':''));}).join('');
    return datePage(c,s,'',section(fd(s.viewMonth,{month:'long'})+' deadlines',monthNav(c,s)+axis+'<div class="cc-milestones">'+(map||'<p>No deadlines in this month.</p>')+'</div>')+section(fd(chosen,{weekday:'long',day:'numeric',month:'long'}),dayList(c,s,chosen,2)+(dueMap[chosen]?'<div class="cc-due-detail">'+tag('Due','gold')+'<strong>'+esc(dueMap[chosen])+'</strong></div>':'')),section('Date index',monthGrid(c,s,{compact:true}))+heroArt(c,4,v)+daySummary(c,s,chosen));

  }
  function renderAgenda(c,s,v) {
    const days=Array.from({length:7},(_,i)=>M.shiftDate(s.windowStart||BASE,i)),all=days.flatMap(d=>entries(s,d));
    if(v===0) return datePage(c,s,'',section('Upcoming blocks','<div class="cc-date-spine">'+days.filter(d=>entries(s,d).length).map(d=>'<div class="cc-spine-section"><div class="cc-spine-day">'+fd(d,{weekday:'short'})+'<b>'+bareDay(d)+'</b></div><div>'+entries(s,d).map(e=>eventButton(c,e,{meta:false})).join('')+'</div></div>').join('')+'</div>'),appointment(c,s)+heroArt(c,5,v));
    if(v===1) return datePage(c,s,'',section('Scheduled commitments',ledger(c,s,all,{showDate:true})),appointment(c,s)+heroArt(c,5,v));
    if(v===2) {const a=entries(s,s.anchor),g=M.gaps(occupied(s,s.anchor),540,1080).filter(x=>x.end-x.start>=25).map(x=>({...x,gap:true}));return datePage(c,s,'',section(fd(s.anchor),dayBtns(s,M.weekStart(s.anchor))+'<div class="cc-gap-agenda">'+[...a,...g].sort((x,y)=>x.start-y.start).map(e=>e.gap?b('<span>'+ico(c,'plus',15)+' '+span(e)+'</span><small>'+M.duration(e.end-e.start)+' free</small>','free',s.anchor+'|'+e.start+'|'+e.end,'cc-gap'):eventButton(c,e)).join('')+'</div>'),heroArt(c,5,v)+appointment(c,s));}
    if(v===3) return datePage(c,s,'',section('By study path','<div class="cc-group-paths">'+[...paths,'Personal'].map(path=>'<details '+(s.pathFilter===path||(s.pathFilter==='All paths'&&path===paths[0])?'open':'')+'><summary>'+esc(path)+'<small>'+all.filter(e=>e.path===path).length+' blocks</small></summary>'+ledger(c,s,all.filter(e=>e.path===path),{showDate:true})+'</details>').join('')+'</div>'),heroArt(c,5,v)+appointment(c,s));
    return datePage(c,s,'',section(fd(s.anchor,{weekday:'long',day:'numeric',month:'long'}),dayBtns(s,M.weekStart(s.anchor))+dayList(c,s,s.anchor)),section('Day at a glance',staticRibbon(c,s,entries(s,s.anchor))+daySummary(c,s,s.anchor))+heroArt(c,5,v));
  }
  function renderJump(c,s,v) {
    let choices='';
    if(v===0)choices=monthNav(c,s)+monthGrid(c,s,{mode:'large'});
    if(v===1){const year=s.viewMonth.slice(0,4);choices='<div class="cc-year">'+Array.from({length:12},(_,i)=>{const m=year+'-'+String(i+1).padStart(2,'0')+'-01';return b('<strong>'+fd(m,{month:'short'})+'</strong><span class="cc-minical-dots">'+M.monthDates(m).map(d=>'<i class="'+(d.slice(0,7)!==m.slice(0,7)?'outside':entries(s,d).length?'marked':'')+'"></i>').join('')+'</span>','pick-month',m,'cc-year-month'+(m.slice(0,7)===s.viewMonth.slice(0,7)?' on':''))}).join('')+'</div>'+monthNav(c,s)+monthGrid(c,s,{compact:true});}
    if(v===2)choices='<div class="cc-command">'+ico(c,'calendar',24)+field('Date',input('date-input',s.dateInput,'date'))+b('Preview date','preview-date','','cc-primary')+'</div>'+weekBands(c,s,Array.from({length:7},(_,i)=>M.shiftDate(M.weekStart(s.anchor),i)));
    if(v===3)choices=monthNav(c,s)+'<div class="cc-week-choices">'+Array.from({length:6},(_,i)=>{const d=M.monthDates(s.viewMonth)[i*7];return b('<span>'+fd(d,{day:'numeric',month:'short'})+' – '+fd(M.shiftDate(d,6),{day:'numeric',month:'short'})+'</span>'+ico(c,'right'),'week-begin',d,'cc-pickrow'+(M.weekStart(s.anchor)===d?' on':''))}).join('')+'</div>'+dayBtns(s,M.weekStart(s.anchor));
    if(v===4)choices='<div class="cc-offsets">'+[[-7,'Previous week'],[-1,'Yesterday'],[1,'Tomorrow'],[7,'Next week'],[30,'In 30 days']].map(([n,k])=>b('<b>'+(n>0?'+':'')+n+'</b><span>'+k+'</span><small>'+fd(M.shiftDate(BASE,n))+'</small>','day',M.shiftDate(BASE,n),'cc-offset'+(s.anchor===M.shiftDate(BASE,n)?' on':''))).join('')+'</div>'+field('Exact date',input('date-input',s.dateInput,'date'))+b('Preview date','preview-date','','cc-secondary');
    if(v===4){
      const date=s.anchor;
      return datePage(c,s,'',section('Jump from '+fd(BASE),choices)+section('Destination agenda',ledger(c,s,entries(s,date))+(entries(s,date).length?'':'<p>No scheduled blocks on this date.</p>'),tag(fd(date),'blue')),heroArt(c,6,v)+section(fd(date,{weekday:'long',day:'numeric',month:'long'}),daySummary(c,s,date)+b('Open day '+ico(c,'right',14),'go-day','','cc-primary'))+section('Open study time',gapList(c,s,date,{num:2})));
    }
    return datePage(c,s,'',section(c.concept?.variants?.[v]?.name||concepts[5].variants[v].name,choices),heroArt(c,6,v)+section('Destination','<div class="cc-destination"><h3>'+fd(s.anchor,{weekday:'long',day:'numeric',month:'long'})+'</h3>'+daySummary(c,s,s.anchor)+b('Show agenda '+ico(c,'right',14),'jump-agenda','','cc-primary')+'</div>')+(s.showAgenda?section('Day agenda',dayList(c,s,s.anchor)):''));
  }
  const presetLengths=[25,50,90,120];
  function timeFields(s,opts={}) {const d=s.draft;return '<div class="cc-fields">'+(opts.title?field('Block title',input('title',d.title,'text','maxlength="120"')):'')+(opts.date!==false?field('Date',input('draft-date',d.date,'date')):'')+field('Start',input('draft-start',M.clock(d.start),'time'))+(opts.end===false?'':field('End',input('draft-end',fieldTime(d.end),'time')))+(opts.kind?field('Type',select('block-kind',blockKindName(d.kind),['Study','Busy','Personal'])):'')+(opts.path&&d.kind==='study'?field('Study path',select('draft-path',d.path,paths)):'')+'</div>'}
  function lengths(s) {return '<div class="cc-preset">'+presetLengths.map(n=>b(M.duration(n),'length',n,'cc-choice'+(s.draft.end-s.draft.start===n?' on':''))).join('')+'</div>'}
  function draftCard(c,s,label='Draft time') {const d=s.draft;if(d.allDay)return '<div class="cc-draft-card">'+caps('All-day preview')+'<h3>'+esc(d.title||'Untitled event')+'</h3><p>'+esc(rangeLabel(d))+'</p>'+tag(d.availability||'Free','blue')+'</div>';return '<div class="cc-draft-card">'+caps(label)+'<h3>'+esc(d.title||'Untitled block')+'</h3><p>'+fd(d.date)+' · '+span(d)+'</p>'+tag(M.duration(d.end-d.start),'berry')+tag(d.path,'blue')+'</div>'}
  function buttons(c,s,label,action='commit') {return '<div class="cc-actions" data-core-editor-actions>'+b(esc(label)+' '+ico(c,'check',15),action,'','cc-primary')+(s.last?'':b('Reset','reset-draft','','cc-secondary'))+'</div>'}
  function afterCommit(c,s) {return s.last?'<div class="cc-result" role="status">'+ico(c,'check',18)+'<div><strong>'+esc(s.last)+'</strong><small>'+esc(s.lastDetail||'Calendar preview updated.')+'</small></div>'+b('Undo','undo','','cc-tiny')+'</div>':''}
  function artAside(c,s,id,v,extra='') {
    return '<section class="cc-instrument">'+heroArt(c,id,v)+draftCard(c,s,id===7?'New study block':id===10?'Independent copy':id===12?'Series preview':[8,9].includes(id)?(s.last&&s.draft.date===currentSource(s).date&&s.draft.start===currentSource(s).start&&s.draft.end===currentSource(s).end?'Saved time block':'Draft preview'):'Selected time block')+extra+contextDay(c,s,id)+'</section>';
  }
  function editorsHeader(c,s,kind) {return '<div class="cc-editor-header">'+tag(kind,'berry')+'<span>'+fd(s.draft.date,{weekday:'long',day:'numeric',month:'short'})+'</span></div>'}
  function candidateList(c,s,act='candidate') {
    const original=currentSource(s),dur=original.end-original.start;
    const candidates=[0,1,2,3].flatMap(i=>{const date=M.shiftDate(s.windowStart||BASE,i),free=M.gaps(occupied(s,date).filter(e=>e.id!==sourceBlock.id),540,1080).filter(g=>g.end-g.start>=dur);if(!free.length)return [];const range=free[i%free.length];return [{date,start:range.start,end:range.start+dur}];});
    if(!candidates.length)return '<p>No opening in the next four days fits this block. Choose another date below.</p>';
    return '<div class="cc-candidates">'+candidates.map(e=>b('<span class="cc-date-tile"><small>'+fd(e.date,{weekday:'short'})+'</small><b>'+bareDay(e.date)+'</b></span><span><strong>'+span(e)+'</strong><small>'+M.duration(dur)+' open · '+fd(e.date,{month:'long',day:'numeric'})+'</small></span>'+ico(c,'right',16),act,e.date+'|'+e.start+'|'+e.end,'cc-candidate'+(s.draft.date===e.date&&s.draft.start===e.start?' on':''))).join('')+'</div>';
  }
  function timingDrawing(c,s,items,labels,options={}) {
    if(items.some(e=>e.end<=e.start))return '<p class="cc-conflict">Choose an end time after the start to preview this interval.</p>';
    const narrow=c.device==='phone',w=narrow?340:740,h=options.tall?244:199;
    const left=narrow?48:85,right=narrow?12:28,available=w-left-right;
    const minTime=Math.min(...items.map(e=>e.start)),maxTime=Math.max(...items.map(e=>e.end));
    const step=maxTime-minTime>300?120:maxTime-minTime>140?60:30;
    let lo=Math.max(0,Math.floor((minTime-15)/step)*step),hi=Math.min(1440,Math.ceil((maxTime+25)/step)*step);
    if(hi-lo<90)hi=Math.min(1440,lo+90);
    const x=t=>left+(t-lo)/(hi-lo)*available, yAxis=35, yRows=items.map((_,i)=>64+i*(options.tall?64:48));
    const lines=[],tickLabels=[];
    for(let t=lo;t<=hi;t+=step/2){const major=t%step===0;
      lines.push('<path d="M'+x(t)+' '+(yAxis-3)+'V'+(h-29)+'" stroke="var(--lc-line)" opacity="'+(major?.8:.4)+'" stroke-width="'+(major?1:.6)+'"/>');
      if(major)tickLabels.push('<text x="'+x(t)+'" y="19" text-anchor="'+(t===lo?'start':t===hi?'end':'middle')+'" class="cc-svg-label">'+M.clock(t)+'</text>');
    }
    const axis='<path d="M'+left+' '+yAxis+'H'+(w-right)+'" stroke="var(--lc-muted)" stroke-width=".8"/>';
    const marks=items.map((e,i)=>{const px=x(e.start),width=x(e.end)-px,y=yRows[i],color=i===0&&items.length>1?'var(--lc-blue)':'var(--lc-accent)',fill=i===0&&items.length>1?'var(--lc-blue-soft)':'var(--lc-soft)';
      const label=labels[i],minLabel=M.clock(e.start)+'–'+M.clock(e.end);
      return '<text x="3" y="'+(y+14)+'" class="cc-svg-row">'+esc(label)+'</text><rect x="'+left+'" y="'+y+'" width="'+available+'" height="19" rx="2" fill="var(--lc-sunken)" opacity=".56"/><rect x="'+px+'" y="'+y+'" width="'+width+'" height="19" rx="3" fill="'+fill+'" stroke="'+color+'" stroke-width="1.6"/><path d="M'+px+' '+(y-4)+'v27m'+width+' -27v27" stroke="'+color+'" stroke-width="1.8"/>'+
        (width>90?'<text x="'+(px+width/2)+'" y="'+(y+13.2)+'" text-anchor="middle" fill="'+color+'" class="cc-svg-time">'+minLabel+'</text>':'')+
        '<text x="'+Math.min(w-right-2,Math.max(left+2,px))+'" y="'+(y+34)+'" class="cc-svg-note">'+esc(fd(e.date,{weekday:'short',day:'numeric',month:'short'}))+' · '+M.duration(e.end-e.start)+'</text>';
    }).join('');
    let delta='';
    if(items.length===2){const first=items[0],last=items[1],dx=options.type==='resize'?last.end-first.end:last.start-first.start,days=Math.round((Date.parse(last.date)-Date.parse(first.date))/86400000),msg=options.type==='resize'?(dx===0?'Same duration':(dx>0?'+':'−')+M.duration(Math.abs(dx))+' at the end'):days?Math.abs(days)+' '+(Math.abs(days)===1?'day':'days')+' '+(days>0?'later':'earlier'):dx?M.duration(Math.abs(dx))+' '+(dx>0?'later':'earlier'):'Same start time';
      delta='<text x="'+(w-right)+'" y="'+(h-8)+'" text-anchor="end" class="cc-svg-stat">'+esc(msg)+'</text>';}
    return '<figure class="cc-time-drawing"><figcaption><strong>'+esc(options.title||'Time comparison')+'</strong><span>Asia/Kolkata</span></figcaption><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(items.map((e,i)=>labels[i]+' '+fd(e.date)+' '+span(e)).join('. '))+'">'+lines.join('')+tickLabels.join('')+axis+marks+delta+'</svg></figure>';
  }
  function paired(c,s,source,changed,labels=['Original','Preview']) {
    const id=c.spec?.id||0;
    const shortLabels=[labels[0]==='This week'?'Source':labels[0],labels[1]==='Copy to'?'Copy':labels[1]];
    return timingDrawing(c,s,[source,changed],shortLabels,{type:id===9?'resize':'move',tall:true,title:id===9?'Duration comparison':id===10?'Source and copy':'Time placement'});
  }
  function contextDay(c,s,id) {
    if(s.draft.allDay){const d=s.draft,count=Math.round((Date.parse(d.endDateExclusive)-Date.parse(d.date))/86400000);return '<div class="cc-neighbors">'+caps('Calendar dates')+'<strong>'+count+' '+(count===1?'day':'days')+'</strong><p>'+esc(fd(d.date,{weekday:'long',day:'numeric',month:'short'}))+' through '+esc(fd(M.shiftDate(d.endDateExclusive,-1),{weekday:'long',day:'numeric',month:'short'}))+'</p></div>';}
    const d=s.draft,orig=currentSource(s),sourceItems=occupied(s,d.date).filter(e=>e.id!==orig.id || id===7||id===10);
    const overlap=sourceItems.filter(e=>M.overlap(e,d)>0),previous=sourceItems.filter(e=>e.end<=d.start).sort((a,b)=>b.end-a.end)[0],next=sourceItems.filter(e=>e.start>=d.end).sort((a,b)=>a.start-b.start)[0];
    const neighbors=[previous?{label:'Before',e:previous}:null,next?{label:'After',e:next}:null].filter(Boolean);
    return '<div class="cc-neighbors">'+(overlap.length?'<p class="cc-conflict">'+ico(c,'clock',14)+' Overlaps '+esc(overlap[0].title)+' by '+M.duration(M.overlap(overlap[0],d))+'</p>':'')+
      (neighbors.length?'<div class="cc-neighbor-title">Around this block</div>'+neighbors.map(({label,e})=>'<div class="cc-neighbor"><span>'+label+'</span><div><strong>'+esc(e.title)+'</strong><small>'+span(e)+'</small></div></div>').join(''):'<div class="cc-neighbor-title">No adjacent blocks on this date</div>')+'</div>';
  }
  function localDayRuler(c,s,id) {
    const d=s.draft;if(d.end<=d.start)return '<p class="cc-conflict">Choose an end time after the start to preview this interval.</p>';
    const items=entries(s,d.date).filter(e=>e.id!==sourceBlock.id||id===7||id===10),
      fixedStart=Math.min(d.start,Math.min(...items.map(e=>e.start),d.start)),fixedEnd=Math.max(d.end,Math.max(...items.map(e=>e.end),d.end)),
      lo=Math.max(0,Math.floor((fixedStart-30)/60)*60),hi=Math.min(1440,Math.ceil((fixedEnd+30)/60)*60),ww=c.device==='phone'?346:740, left=12,right=12,depth=69,px=t=>left+(t-lo)/(hi-lo)*(ww-left-right);
    const ticks=Array.from({length:Math.floor((hi-lo)/60)+1},(_,i)=>{const t=lo+i*60,x=px(t);return '<path d="M'+x+' 28v29" stroke="var(--lc-line)" stroke-width=".7"/>'+((hi-lo)/60<8||i%2===0?'<text x="'+x+'" y="66" text-anchor="'+(i===0?'start':t===hi?'end':'middle')+'" class="cc-svg-label">'+M.clock(t)+'</text>':'')}).join('');
    const marks=items.map(e=>'<rect x="'+px(e.start)+'" y="35" width="'+Math.max(2,px(e.end)-px(e.start))+'" height="12" rx="2" class="cc-'+tone(e)+'" fill="var(--cc-tone)" opacity=".65"/>').join('');
    return '<figure class="cc-context-ruler"><figcaption><strong>'+fd(d.date,{weekday:'long',day:'numeric',month:'long'})+'</strong><span>Placement in your day</span></figcaption><svg viewBox="0 0 '+ww+' '+depth+'" role="img" aria-label="'+esc('Proposed '+d.title+' '+span(d)+' on '+fd(d.date)+', with '+items.length+' other blocks')+'"><rect x="'+left+'" y="34" width="'+(ww-left-right)+'" height="14" rx="3" fill="var(--lc-sunken)"/>'+ticks+marks+'<rect x="'+px(d.start)+'" y="30" width="'+Math.max(2,px(d.end)-px(d.start))+'" height="21" rx="3" fill="var(--lc-soft)" stroke="var(--lc-accent)" stroke-width="1.7"/><path d="M'+px(d.start)+' 30V20h'+Math.max(4,(px(d.end)-px(d.start)))+'v10" stroke="var(--lc-accent)" fill="none" stroke-width="1.3"/><text x="'+Math.max(left+32,Math.min(ww-right-35,(px(d.start)+px(d.end))/2))+'" y="13" class="cc-svg-stat" text-anchor="middle">'+span(d)+'</text></svg></figure>';
  }
  function editorGrid(c,s,mode) {const origin=currentSource(s),dates=[origin.date,M.shiftDate(origin.date,1),M.shiftDate(origin.date,2)];if(!dates.includes(s.draft.date))dates[2]=s.draft.date;
    const start=Math.max(0,Math.min(720,Math.floor((Math.min(origin.start,s.draft.start)-45)/60)*60));
    const end=Math.min(1440,Math.max(1080,Math.ceil((Math.max(origin.end,s.draft.end)+45)/60)*60));return timeline(c,s,dates,{start,end,mode,proposal:{...s.draft,label:mode==='create'?'New block':mode==='copy'?'Copy':'Draft'}})}
  function rangeImpact(s){
    const d=s.draft,last=M.shiftDate(d.endDateExclusive,-1),months=[...new Set([d.date.slice(0,7),last.slice(0,7)])];
    const calendar=months.map(month=>{
      const dates=M.monthDates(month+'-01'),monthName=fd(month+'-01',{month:'long',year:'numeric'});
      return '<div class="cc-range-month"><strong>'+monthName+'</strong><div class="cc-range-days" role="img" aria-label="'+esc(monthName+', selected dates '+rangeLabel(d))+'">'+weekdays.map(day=>'<b>'+day.slice(0,1)+'</b>').join('')+dates.map(day=>'<span class="'+(day.slice(0,7)!==month?'outside':day>=d.date&&day<d.endDateExclusive?'included':'')+(day===d.date||day===last?' boundary':'')+'">'+bareDay(day)+'</span>').join('')+'</div></div>';
    }).join('');
    const items=s.entries.filter(e=>e.date>=d.date&&e.date<d.endDateExclusive).sort((a,b)=>a.date.localeCompare(b.date)||a.start-b.start);
    const rows=items.slice(0,5).map(e=>'<div class="cc-range-scheduled cc-'+tone(e)+'"><i class="cc-dot"></i><span><strong>'+esc(e.title)+'</strong><small>'+fd(e.date)+' · '+span(e)+'</small></span></div>').join('');
    return '<div class="cc-range-impact"><div class="cc-range-calendars">'+calendar+'</div><div class="cc-range-appointments">'+caps('Timed commitments')+(rows||'<p>No timed blocks fall inside these dates.</p>')+(items.length>5?'<small>+'+(items.length-5)+' other timed blocks</small>':'')+'</div></div>';
  }
  function rangeFields(s,opt={}){
    const d=s.draft;
    return '<div class="cc-range-editor">'+(opt.title===false?'':field('Event title',input('title',d.title,'text','maxlength="120"')))+'<div class="cc-fields">'+field('Starts on',input('range-start',d.date,'date'))+field('Through',input('range-through',M.shiftDate(d.endDateExclusive,-1),'date'))+field('Show as',select('range-availability',d.availability||'Free',['Free','Busy']))+'</div><p>Both dates are included. '+(d.availability==='Busy'?'These dates have no free openings for timed study.':'Timed study can be planned on these dates.')+'</p>'+rangeImpact(s)+'</div>';
  }
  function renderCreate(c,s,v) {
    const d=s.draft,templates=studyTemplates;
    let body='';
    if(v===0)body=editorGrid(c,s,'create')+helpLine('drag',c.device==='phone'?'Hold an opening, then drag. Or enter the time below.':'Drag over free time, or enter the range below.',c)+timeFields(s,{title:true});
    if(v===1)body='<div class="cc-parser">'+ico(c,'edit',22)+field('Study note',input('sentence',s.sentence||'Prove continuity Monday at 13:30 for 25 min','text'))+b('Read note','parse','','cc-secondary')+'</div><div class="cc-tokens">'+tag(fd(d.date),'blue')+tag(span(d),'berry')+tag(d.path,'sage')+'</div>'+timeFields(s,{title:true,path:true});
    if(v===2)body='<div class="cc-range-switch">'+editorsHeader(c,s,d.allDay?'Date range':blockKindName(d.kind)+' block')+'<label><input data-field="all-day" type="checkbox" '+(d.allDay?'checked':'')+'> All-day</label></div>'+(d.allDay?rangeFields(s):timeFields(s,{title:true,path:true,kind:true})+caps('Duration')+lengths(s));
    if(v===3)body=dayBtns(s,M.weekStart(s.anchor))+gapList(c,s,s.anchor,{num:5,len:d.end-d.start,action:'choose-gap'})+field('Block title',input('title',d.title,'text'))+lengths(s);
    if(v===4)body='<div class="cc-templates">'+templates.map(([t,path,n],i)=>b('<span class="cc-template-art">'+ico(c,['book','leaf','grid'][i],24)+'</span><span><strong>'+t+'</strong><small>'+path+' · '+M.duration(n)+'</small></span>','template',i,'cc-template'+(s.template===i?' on':''))).join('')+'</div>'+timeFields(s,{title:true});
    return datePage(c,s,'',section(concepts[6].variants[v].name,body+(v===0||d.allDay?'':localDayRuler(c,s,7))+buttons(c,s,d.allDay?'Create all-day event':'Create block')+afterCommit(c,s)),artAside(c,s,7,v));
  }
  function renderMove(c,s,v) {
    let body='';
    if(v===0)body=editorGrid(c,s,'move')+helpLine('drag',c.device==='phone'?'Hold the study block, then drag to a new date and time.':'Drag the outlined study block to a new date and time.',c)+timeFields(s,{end:false});
    if(v===1)body=candidateList(c,s)+field('Or choose a date',input('draft-date',s.draft.date,'date'));
    if(v===2)body='<div class="cc-nudge"><div>'+caps('Date')+'<h3>'+fd(s.draft.date,{weekday:'long',day:'numeric',month:'long'})+'</h3>'+b('−1 day','nudge-date',-1,'cc-choice')+b('+1 day','nudge-date',1,'cc-choice')+'</div><div>'+caps('Start time')+'<h3>'+M.clock(s.draft.start)+'</h3>'+b('−15 min','nudge-time',-15,'cc-choice')+b('+15 min','nudge-time',15,'cc-choice')+'</div></div>'+paired(c,s,currentSource(s),s.draft);
    if(v===3)body=monthNav(c,s)+monthGrid(c,s,{action:'destination-date',mode:'large',selectedDate:s.draft.date})+helpLine('clock','The '+M.clock(s.draft.start)+' start and '+M.duration(s.draft.end-s.draft.start)+' duration travel with the block.',c);
    if(v===4)body=paired(c,s,currentSource(s),s.draft)+timeFields(s,{end:false})+gapList(c,s,s.draft.date,{num:3,len:s.draft.end-s.draft.start,exclude:currentSource(s).id,action:'candidate'});
    return datePage(c,s,'',section(concepts[7].variants[v].name,body+([1,3].includes(v)?localDayRuler(c,s,8):'')+buttons(c,s,'Move block')+afterCommit(c,s)),artAside(c,s,8,v));
  }
  function renderResize(c,s,v) {
    const d=s.draft;let body='';
    if(v===0)body=editorGrid(c,s,'resize')+helpLine('drag','Drag either edge of the study block or set its start and end.',c)+timeFields(s,{date:false});
    if(v===1)body='<div class="cc-duration-hero">'+caps('Block length')+'<strong>'+M.duration(d.end-d.start)+'</strong><span>'+span(d)+'</span></div>'+lengths(s)+paired(c,s,currentSource(s),d);
    if(v===2)body='<div class="cc-endpoints">'+field('Start time',input('draft-start',M.clock(d.start),'time'))+'<b>'+M.duration(d.end-d.start)+'</b>'+field('End time',input('draft-end',fieldTime(d.end),'time'))+'</div>'+paired(c,s,currentSource(s),d);
    if(v===3)body='<div class="cc-rulerduration">'+caps('End time')+'<h3>'+M.clock(d.end)+'</h3><input type="range" data-field="duration-range" min="5" max="180" step="5" value="'+(d.end-d.start)+'" aria-label="Duration minutes"><div><small>'+M.clock(d.start)+'</small><b>'+M.duration(d.end-d.start)+'</b><small>'+M.clock(Math.min(1440,d.start+180))+'</small></div></div>'+lengths(s);
    if(v===4){
      const busy=occupied(s,d.date).filter(e=>e.id!==currentSource(s).id),over=busy.find(e=>e.start<=d.start&&e.end>d.start);
      const next=busy.filter(e=>e.start>d.start).sort((a,b)=>a.start-b.start)[0];
      const max=over?d.start:next?.start??(d.start<1080?1080:1440);
      const detail=over?'The start overlaps '+esc(over.title)+'. Choose a later start below.':'From '+M.clock(d.start)+' until '+(next?esc(next.title):max===1440?'midnight':'the end of your study day')+' at '+M.clock(max)+'.';
      body='<div class="cc-fit">'+caps('Time available')+'<h3>'+M.duration(max-d.start)+'</h3><p>'+detail+'</p>'+b('Use available time','fit',max,'cc-secondary',max<=d.start?'disabled':'')+'</div>'+paired(c,s,currentSource(s),d)+timeFields(s,{date:false});
    }
    return datePage(c,s,'',section(concepts[8].variants[v].name,body+(v===3?paired(c,s,currentSource(s),s.draft):'')+buttons(c,s,'Save duration')+afterCommit(c,s)),artAside(c,s,9,v));
  }
  function renderCopy(c,s,v) {
    let body='';
    if(v===0)body=editorGrid(c,s,'copy')+helpLine('drag',c.device==='phone'?'Hold the source, then drag its copy or set the destination below.':'Drag the source to place an independent copy, or set the destination.',c)+timeFields(s,{end:false});
    if(v===1)body=monthNav(c,s)+monthGrid(c,s,{mode:'large',multi:true,action:'copy-date'})+'<div class="cc-tokens">'+s.copies.map(d=>tag(fd(d),'blue')).join('')+'</div>';
    if(v===2)body=timeFields(s,{title:true,path:true})+lengths(s);
    if(v===3)body=paired(c,s,currentSource(s),s.draft,['This week','Copy to'])+'<div class="cc-preset">'+[1,2,3,4].map(n=>b('+'+n+' week'+(n>1?'s':''),'offset-copy',n,'cc-choice'+(s.draft.date===M.shiftDate(BASE,7*n)?' on':''))).join('')+'</div>';
    if(v===4)body='<div class="cc-links"><label><input data-field="include-task" type="checkbox" '+(s.includeTask?'checked':'')+'><span><strong>Prove continuity</strong><small>Linked task</small></span></label><label><input data-field="include-checkpoint" type="checkbox" '+(s.includeCheckpoint?'checked':'')+'><span><strong>CP4 · Compactness</strong><small>Checkpoint</small></span></label></div>'+timeFields(s,{end:false});
    return datePage(c,s,'',section(concepts[9].variants[v].name,body+([2,4].includes(v)?localDayRuler(c,s,10):'')+buttons(c,s,v===1?'Create '+s.copies.length+' '+(s.copies.length===1?'copy':'copies'):'Create copy')+afterCommit(c,s)),artAside(c,s,10,v));
  }
  function renderDelete(c,s,v) {
    const e=s.deleteRecord||s.entries.find(x=>x.id===s.selected)||sourceBlock,exists=s.entries.some(x=>x.id===e.id);
    const unchanged=entries(s,e.date).filter(r=>r.id!==e.id);
    const prior=unchanged.concat(e).sort((a,b)=>a.start-b.start);
    const released=M.gaps(unchanged.concat(allDayBusy(s,e.date)),e.start,e.end).reduce((total,g)=>total+g.end-g.start,0);
    let body='';
    if(v===0)body='<div class="cc-remove-card">'+tag(e.status,tone(e))+'<h3>'+esc(e.title)+'</h3><p>'+fd(e.date)+' · '+span(e)+'</p><dl><div><dt>Study path</dt><dd>'+esc(e.path)+'</dd></div><div><dt>Time released</dt><dd>'+M.duration(released)+'</dd></div></dl></div>';
    if(v===1)body='<div class="cc-paired"><div>'+caps('Before removal')+staticRibbon(c,s,prior)+'<strong>'+esc(e.title)+'</strong><small>'+span(e)+'</small></div><div>'+caps('After removal')+staticRibbon(c,s,unchanged)+'<strong>'+M.duration(released)+' open</strong><small>'+span(e)+'</small></div></div>';
    if(v===2)body=dayBtns(s,M.weekStart(s.anchor))+dayList(c,s,s.anchor);
    if(v===3)body='<div class="cc-impact">'+[['Calendar block',e.title,exists?'Will be removed':'Removed'],['Study path',e.path,'Retained'],['Linked task','Prove continuity','Retained']].map(([k,t,status])=>'<div>'+caps(k)+'<strong>'+esc(t)+'</strong>'+tag(status,status==='Retained'?'sage':'gold')+'</div>').join('')+'</div>';
    if(v===4){
      const created={kind:'Block scheduled',title:e.title,timestamp:Date.parse(M.shiftDate(e.date,-1)+'T16:20:00+05:30')};
      const history=[created,...s.history];
      body='<div class="cc-activity">'+history.map((entry,i)=>{
        const when=entry.timestamp?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Kolkata'}).format(entry.timestamp):'';
        return '<div>'+ico(c,entry.kind==='Undo'?'undo':i?'clock':'calendar',18)+'<span><strong>'+esc(entry.kind)+'</strong><small>'+esc(entry.title)+'</small></span><time>'+esc(when)+' IST</time></div>';
      }).join('')+'</div>'+localDayRuler(c,{...s,draft:e},11);
    }
    return datePage(c,s,'',section(concepts[10].variants[v].name,body+'<div class="cc-actions">'+(exists?b(ico(c,'trash',15)+' Remove block','ask-delete',e.id,'cc-danger'):b(ico(c,'undo',15)+' Undo removal','undo','','cc-primary'))+'</div>'+afterCommit(c,s)),heroArt(c,11,v)+(v===0?section('Calendar impact','<div class="cc-delete-impact">'+caps(exists?'Becomes available':'Now available')+'<h3>'+M.duration(released)+'</h3>'+staticRibbon(c,s,unchanged,Math.max(0,e.start-60),Math.min(1440,e.end+60))+'<p>Removing this occurrence keeps the linked study task in your list.</p>'+helpLine('undo','Undo restores this block at its original time.',c)+'</div>'):section('Selected block','<div class="cc-selected"><h3>'+esc(e.title)+'</h3><p>'+fd(e.date)+' · '+span(e)+'</p>'+tag(exists?'Scheduled':'Removed',exists?'berry':'gold')+'</div>')));
  }
  function recurrenceDates(s,v) {
    const start=s.termStart||BASE,end=s.endDate||'2026-12-14',days=[];
    const dateCount=Math.floor((Date.parse(end)-Date.parse(start))/86400000)+1;
    for(let n=0;n<dateCount;n++){
      const d=M.shiftDate(start,n);if(d>end)break;
      const dt=bareDay(d), wd=M.weekday(d);
      let hit;
      if(s.recurrence==='Monthly'||v===2)hit=s.monthly==='ordinal'?(wd===M.weekday(start)&&Math.ceil(dt/7)===Math.ceil(bareDay(start)/7)):dt===bareDay(start);
      else if(s.recurrence==='Daily')hit=true;
      else hit=s.weekdays.includes(wd)&&Math.floor((Date.parse(M.weekStart(d))-Date.parse(M.weekStart(start)))/604800000)%s.interval===0;
      if(hit&&!(v===3&&(s.exceptions||[]).includes(d)))days.push(d);
    }
    return days;
  }
  const wSelect=s=>'<div class="cc-wselect">'+weekdays.map((n,i)=>b(n,'weekday',i,'cc-choice'+(s.weekdays.includes(i)?' on':''),'aria-pressed="'+s.weekdays.includes(i)+'"')).join('')+'</div>';
  function weeklyPattern(c,s) {
    const start=Math.floor(Math.min(480,s.draft.start)/60)*60;
    const end=Math.ceil(Math.max(1080,s.draft.end)/60)*60;
    const height=t=>100*(t-start)/(end-start);
    const levels=Array.from({length:6},(_,i)=>start+(end-start)*i/5);
    const axis='<div class="cc-pattern-axis">'+levels.map(t=>'<time style="top:'+height(t)+'%">'+M.clock(Math.round(t))+'</time>').join('')+'</div>';
    const cols=weekdays.map((name,i)=>{
      const active=s.weekdays.includes(i),y=height(s.draft.start),h=height(s.draft.end)-y;
      return b('<strong>'+name+'</strong><span class="cc-pattern-column">'+(active?'<i style="top:'+y+'%;height:'+h+'%"></i>':'')+'</span><small>'+(active?'On':'Off')+'</small>','weekday',i,'cc-pattern-day'+(active?' on':''),'aria-pressed="'+active+'" aria-label="'+name+' '+(active?'included':'excluded')+'"');
    }).join('');
    return '<div class="cc-pattern-caption">'+caps('Weekly study pattern')+'<span>'+s.weekdays.length+' days · '+M.duration((s.draft.end-s.draft.start)*s.weekdays.length)+' each week</span></div><div class="cc-pattern">'+axis+cols+'</div><div class="cc-rule-time">'+timeFields(s,{date:false})+'</div>';
  }
  function termCanvas(c,s) {
    const first=M.weekStart(s.termStart),last=M.weekStart(s.endDate);
    const weeks=Math.max(1,Math.round((Date.parse(last)-Date.parse(first))/604800000)+1);
    const pages=Math.ceil(weeks/6),page=Math.min(Math.max(0,s.termPage||0),pages-1),pageStart=page*6;
    const rows=Array.from({length:Math.min(6,weeks-pageStart)},(_,wi)=>{
      const start=M.shiftDate(first,(pageStart+wi)*7);
      return '<div class="cc-termweek"><span>'+fd(start,{month:'short'})+'<strong>'+bareDay(start)+'</strong></span>'+weekdays.map((name,di)=>{
        const d=M.shiftDate(start,di),outside=d<s.termStart||d>s.endDate,eligible=!outside&&s.weekdays.includes(di),skipped=s.exceptions.includes(d),on=eligible&&!skipped;
        const boundary=d===s.termStart?'Start':d===s.endDate?'End':'';
        const state=outside?'Outside term':skipped&&eligible?'Skipped':on?'Repeats':'Off';
        return b('<strong>'+bareDay(d)+'</strong><i aria-hidden="true"></i>'+(boundary?'<small>'+boundary+'</small>':''),'term-occurrence',d,'cc-term-day'+(on?' on':'')+(eligible&&skipped?' skipped':'')+(outside?' outside':'')+(boundary?' boundary':''),'aria-label="'+esc(fd(d)+', '+state+(boundary?', term '+boundary:''))+'" aria-pressed="'+on+'" '+(eligible?'':'disabled'));
      }).join('')+'</div>';
    }).join('');
    const pager=pages>1?'<div class="cc-term-pages">'+b(ico(c,'left',14),'term-page',-1,'cc-tiny','aria-label="Previous six weeks" '+(page===0?'disabled':''))+'<span>'+Number(page+1)+' / '+pages+'</span>'+b(ico(c,'right',14),'term-page',1,'cc-tiny','aria-label="Next six weeks" '+(page===pages-1?'disabled':''))+'</div>':'';
    return '<div class="cc-term-label"><div>'+caps('Term calendar')+'<strong>'+fd(s.termStart,{month:'short',day:'numeric'})+' – '+fd(s.endDate,{month:'short',day:'numeric',year:'numeric'})+'</strong></div>'+pager+'</div><div class="cc-term-grid"><div class="cc-termweek cc-term-head"><span>Week of</span>'+weekdays.map(n=>'<b>'+n+'</b>').join('')+'</div>'+rows+'</div><div class="cc-term-key"><span><i></i>Scheduled</span><span><i></i>Skipped</span><small>Choose a scheduled date to skip or reinstate it.</small></div>';
  }
  function renderRepeat(c,s,v) {
    const dates=recurrenceDates(s,v);
    let body='';
    if(v===0)body=weeklyPattern(c,s);
    if(v===1)body='<div class="cc-rule-sentence"><span>Repeat</span>'+field('Frequency',select('frequency',s.recurrence,['Daily','Weekly','Monthly']))+'<span>from</span>'+field('Start date',input('term-start',s.termStart,'date'))+'<span>through</span>'+field('End date',input('end-date',s.endDate,'date'))+'</div>'+(s.recurrence==='Weekly'?wSelect(s):'');
    if(v===2){
      const position=['First','Second','Third','Fourth','Fifth'][Math.ceil(bareDay(s.termStart)/7)-1];
      const choices=[['ordinal',position+' '+fd(s.termStart,{weekday:'long'}),'Match the weekday position each month.'],['date','Day '+bareDay(s.termStart),'Match the numbered date each month.']];
      body='<div class="cc-options">'+choices.map(([k,t,detail])=>b('<strong>'+t+'</strong><small>'+detail+'</small>','monthly',k,'cc-option'+(s.monthly===k?' on':''),'aria-pressed="'+(s.monthly===k)+'"')).join('')+'</div>'+caps('First occurrence')+monthNav(c,s)+monthGrid(c,s,{compact:true,action:'monthly-anchor'})+field('Repeat through',input('end-date',s.endDate,'date'));
    }
    if(v===3)body='<div class="cc-fields">'+field('Term begins',input('term-start',s.termStart,'date'))+field('Term ends',input('end-date',s.endDate,'date'))+'</div>'+wSelect(s)+termCanvas(c,s);
    if(v===4)body='<div class="cc-preset">'+[1,2,3].map(n=>b(n===1?'Every week':'Every '+n+' weeks','repeat-interval',n,'cc-choice'+(s.interval===n?' on':''))).join('')+'</div>'+wSelect(s)+'<div class="cc-cadence">'+Array.from({length:6},(_,i)=>'<div class="'+(i%s.interval===0?'on':'')+'"><small>Week '+(i+1)+'</small><b>'+fd(M.shiftDate(s.termStart,7*i),{day:'numeric',month:'short'})+'</b></div>').join('')+'</div>';
    body+='<div class="cc-repeat-preview">'+caps('Upcoming occurrences')+'<div class="cc-tokens">'+dates.slice(0,8).map(d=>tag(fd(d),'blue')).join('')+'</div><small>'+dates.length+' dates through '+fd(s.endDate)+'.</small></div>';
    return datePage(c,s,'',section(concepts[11].variants[v].name,body+buttons(c,s,'Save repeat pattern')+afterCommit(c,s)),artAside(c,s,12,v));
  }
  const series=Array.from({length:6},(_,i)=>M.shiftDate(BASE,i*7));
  const changedOccurrence=(i,s)=>s.scope==='all'||(s.scope==='future'?i>=s.scopeStart:i===s.scopeStart);
  function scopeChoices(s) {return '<div class="cc-options">'+[['one','This occurrence','Only '+fd(series[s.scopeStart])],['future','This and following','From '+fd(series[s.scopeStart])+' · '+(series.length-s.scopeStart)+' dates'],['all','Entire series','All '+series.length+' Mondays']].map(([name,t,det])=>b('<span class="cc-radio"></span><span><strong>'+t+'</strong><small>'+det+'</small></span>','scope',name,'cc-option'+(s.scope===name?' on':''),'aria-pressed="'+(s.scope===name)+'"')).join('')+'</div>'}
  function scopeStrip(s) {return '<div class="cc-series">'+series.map((d,i)=>b('<small>'+fd(d,{month:'short'})+'</small><strong>'+bareDay(d)+'</strong><i></i>','occurrence',i,'cc-series-node'+(changedOccurrence(i,s)?' on':'')+(s.scopeStart===i?' picked':''))).join('')+'</div>'}
  function renderScope(c,s,v) {
    const n=series.filter((d,i)=>changedOccurrence(i,s)).length;
    let body='';
    if(v===0)body=scopeChoices(s)+scopeStrip(s);
    const scheduledStart=i=>s.entries.find(e=>e.id==='series-'+i)?.start??sourceBlock.start;
    if(v===1){
      const flow=series.map((d,i)=>{
        const was=scheduledStart(i),applies=changedOccurrence(i,s),next=applies?s.seriesHour:was;
        return b('<small>'+fd(d,{month:'short'})+'</small><strong>'+bareDay(d)+'</strong><i aria-hidden="true"></i><time>'+M.clock(was)+'</time><b>'+M.clock(next)+'</b><span>'+(was===next?'Retained':'Changed')+'</span>','occurrence',i,'cc-propagation-node'+(applies?' affected':'')+(s.scopeStart===i?' picked':''),'aria-pressed="'+(s.scopeStart===i)+'" aria-label="'+esc(fd(d)+', '+M.clock(was)+' becomes '+M.clock(next))+'"');
      }).join('');
      body='<div class="cc-propagation-head">'+caps('Series dates')+'<span>Calendar time → proposed time</span></div><div class="cc-propagation">'+flow+'</div><div class="cc-preset">'+[['one','Single date'],['future','From selected date'],['all','All dates']].map(([k,t])=>b(t,'scope',k,'cc-choice'+(s.scope===k?' on':''),'aria-pressed="'+(s.scope===k)+'"')).join('')+'</div>';
    }
    if(v===2)body='<div class="cc-scope-table"><div><b>Date</b><b>Original</b><b>Preview</b></div>'+series.map((d,i)=>'<div><span>'+fd(d)+'</span><time>'+M.clock(scheduledStart(i))+'</time><strong class="'+(changedOccurrence(i,s)?'changed':'')+'">'+M.clock(changedOccurrence(i,s)?s.seriesHour:scheduledStart(i))+'</strong></div>').join('')+'</div>'+scopeChoices(s);
    if(v===3)body=caps('First affected date')+'<div class="cc-options">'+series.map((d,i)=>b('<strong>'+fd(d)+'</strong><small>'+ (series.length-i)+' remaining</small>','future-date',i,'cc-option'+(s.scopeStart===i?' on':''))).join('')+'</div>';
    if(v===4)body='<div class="cc-exception"><small>Weekly Real Analysis series</small><h3>'+fd(series[s.scopeStart],{weekday:'long',day:'numeric',month:'long'})+'</h3>'+field('Revised start time',input('series-time',M.clock(s.seriesHour),'time'))+'</div>'+scopeChoices(s);
    return datePage(c,s,'',section(concepts[12].variants[v].name,body+buttons(c,s,'Update '+n+' '+(n===1?'occurrence':'occurrences'))+afterCommit(c,s)),heroArt(c,13,v)+section('Change summary',caps('Revised time')+'<h3>'+M.clock(s.seriesHour)+'–'+M.clock(s.seriesHour+50)+'</h3><p>'+n+' of '+series.length+' occurrences</p>'));
  }
  function renderDetails(c,s,v) {
    let body='';const d=s.draft;
    if(d.allDay)return datePage(c,s,'',section('All-day event',rangeFields(s)+buttons(c,s,'Save date range')+afterCommit(c,s)),artAside(c,s,14,v));
    if(v===0)body=timeline(c,s,[d.date],{start:840,end:1080})+timeFields(s,{title:true,date:false,path:true});
    if(v===1)body='<div class="cc-dossier">'+plate(c,14,v)+'<div>'+caps('Study dossier')+'<h3>'+esc(d.title)+'</h3><p>'+esc(d.path)+' · '+span(d)+'</p></div></div>'+timeFields(s,{title:true,path:true,kind:true})+'<div class="cc-fields">'+field('Status',select('status',d.status,['Planned','Completed','Missed']))+field('Checkpoint',select('checkpoint',s.checkpoint,['None','CP4 · Compactness']))+field('Task',select('task',s.task,['None','Prove continuity','Sketch a proof']))+'</div>';
    if(v===2)body='<div class="cc-inlineform">'+field('Title',input('title',d.title))+field('Date',input('draft-date',d.date,'date'))+field('Start',input('draft-start',M.clock(d.start),'time'))+field('End',input('draft-end',fieldTime(d.end),'time'))+field('Path',select('draft-path',d.path,paths))+field('Status',select('status',d.status,['Planned','Completed','Missed']))+'</div>';
    if(v===3)body='<div class="cc-statusboard">'+[['Planned','calendar','Scheduled study time'],['Completed','check','Session finished'],['Missed','clock','Session did not run']].map(([k,ic,t])=>b(ico(c,ic,22)+'<strong>'+k+'</strong><small>'+t+'</small>','status',k,'cc-status'+(d.status===k?' on':''))).join('')+'</div>'+draftCard(c,s,'Current block');
    if(v===4)body='<div class="cc-link-map"><div class="cc-link-root">'+ico(c,'calendar',24)+'<strong>'+esc(d.title)+'</strong></div><div class="cc-link-children">'+field('Study path',select('draft-path',d.path,paths))+field('Checkpoint',select('checkpoint',s.checkpoint,['None','CP4 · Compactness']))+field('Study task',select('task',s.task,['None','Prove continuity','Read topology notes','Sketch a proof']))+'</div></div>';
    return datePage(c,s,'',section(concepts[13].variants[v].name,body+([2,3,4].includes(v)?localDayRuler(c,s,14):'')+buttons(c,s,'Save changes')+afterCommit(c,s)),artAside(c,s,14,v));
  }
  function initialDraft(s,id,v) {
    s.draft={...sourceBlock};
    if(id===7){const [title,path,duration]=v===4?studyTemplates[0]:['Prove continuity','Real Analysis',25];Object.assign(s.draft,{title,path,start:810,end:810+duration});s.template=0;}
    if(id===8){const source=currentSource(s);s.draft={...source,date:M.shiftDate(source.date,2)};if(v!==3)moveDraft(s,s.draft.date,825);}
    if(id===9){s.draft.end=960;}
    if(id===10){s.draft.date=M.shiftDate(BASE,7);}
    if(id===12){Object.assign(s,{weekdays:[0,3],recurrence:'Weekly',interval:1,termStart:BASE,endDate:'2026-12-14',exceptions:[],termPage:0,monthly:'ordinal',anchor:BASE,viewMonth:BASE});}
    if(id===13){s.scope=v===3?'future':'one';s.scopeStart=2;s.seriesHour=960;}
  }
  function getState(c,id) {
    const fresh=!c.state.coreVersion,s=defaultState(c);
    if(fresh){initialDraft(s,id,c.v);s.windowStart=BASE;}
    return s;
  }
  const renderers=[renderDay,renderThree,renderWeek,renderMonth,renderAgenda,renderJump,renderCreate,renderMove,renderResize,renderCopy,renderDelete,renderRepeat,renderScope,renderDetails];
  function renderCore(c,definition) {
    const s=getState(c,definition.id),v=c.v;
    const caption=definition.id<7?(definition.id===4?fd(s.viewMonth,{month:'long',year:'numeric'}):definition.id===2||definition.id===3||definition.id===5?fd(s.windowStart,{day:'numeric',month:'short'})+'–'+fd(M.shiftDate(s.windowStart,definition.id===2?2:6),{day:'numeric',month:'short',year:'numeric'}):fd(s.anchor,{weekday:'short',day:'numeric',month:'short',year:'numeric'}))+' · Asia/Kolkata':definition.id===13?'Real Analysis · Weekly series':fd(s.draft.date,{weekday:'short',day:'numeric',month:'short'})+' · '+s.draft.path;
    const browse=definition.id<=5;
    let body=renderers[definition.id-1](c,s,v);
    if(browse&&!body.includes('data-cc-grid')){
      const start=definition.id===3?M.weekStart(s.anchor):[2,5].includes(definition.id)?s.windowStart:s.anchor;
      const count=definition.id===2?3:[3,5].includes(definition.id)?7:1;
      body=allDayStrip(c,s,Array.from({length:count},(_,i)=>M.shiftDate(start,i)))+body;
    }
    let editorActions='';
    const actionStart=body.indexOf('<div class="cc-actions" data-core-editor-actions>');
    if(actionStart>=0){
      const end=body.indexOf('</div>',actionStart)+6;
      editorActions=body.slice(actionStart,end);
      body=body.slice(0,actionStart)+body.slice(end);
    }
    const subhead=browse?'':definition.id===6?b('Today','today','','cc-secondary'):
      '<div class="cc-editor-toolbar">'+b(ico(c,'calendar',15)+' View day','go-day','','cc-secondary')+editorActions+'</div>';
    const views=['Day','3 days','Week','Month','Agenda'];
    const switcher=browse?'<div class="cc-browse-toolbar"><nav class="cc-view-switch" aria-label="Calendar view">'+views.map((name,i)=>b(name,'view-switch',i+1,'cc-view-key'+(definition.id===i+1?' on':''),'aria-current="'+(definition.id===i+1?'page':'false')+'"')).join('')+'</nav><label class="cc-narrow-view"><span class="lc-sr">Calendar view</span><select data-field="browse-view">'+views.map((name,i)=>'<option value="'+(i+1)+'"'+(definition.id===i+1?' selected':'')+'>'+name+'</option>').join('')+'</select></label>'+dateControl(c,s)+'</div>':'';
    return '<div class="lc-page cc-page cc-id-'+definition.id+' cc-v-'+v+'" data-core-screen="'+definition.id+'">'+'<div class="cc-page-heading">'+c.ui.heading(definition.title,caption,'',subhead)+'<div class="cc-heading-art">'+plate(c,definition.id,v)+'</div></div>'+switcher+body+'</div>';

  }
  const copyJSON=x=>JSON.parse(JSON.stringify(x));
  function carryCalendarContext(c,targetId,targetV) {
    const id=Number(targetId),v=Number(targetV);
    if(v!==c.v||id<1||id>14||id===c.spec.id)return;
    const source=getState(c,c.spec.id),key=id+'-'+v;
    const dest=L.states.get(key)||{};
    getState({state:dest,v,spec:concepts[id-1]},id);
    const origin=c.spec.id<=6?source.anchor:(source.draft.date||source.anchor);
    dest.entries=copyJSON(source.entries);
    dest.allDayRecords=copyJSON(source.allDayRecords||[]);
    dest.created=Math.max(dest.created||0,source.created||0);
    dest.selected=source.selected;
    dest.anchor=origin;
    dest.dateInput=origin;
    dest.viewMonth=origin;
    dest.windowStart=(id===3)?M.weekStart(origin):origin;
    if(id===7)setDraftDate(dest.draft,origin);
    if(id===14){const chosen=source.entries.find(e=>e.id===source.selected)||(source.allDayRecords||[]).find(e=>e.id===source.selected);if(chosen){dest.draft={...chosen};dest.task=chosen.task||(chosen.id==='analysis'?'Prove continuity':'None');dest.checkpoint=chosen.checkpoint||(chosen.id==='analysis'?'CP4 · Compactness':'None');}}
    L.states.set(key,dest);
  }
  function goCore(c,id) {c.navigate(id,c.v);}
  function snapshot(s) {
    const keys=['entries','allDayRecords','draft','last','lastDetail','selected','anchor','viewMonth','dateInput','windowStart','history','deleteRecord','recurringSaved','scopeSaved','created','savedSignature'];
    return Object.fromEntries(keys.map(k=>[k,s[k]===undefined?null:copyJSON(s[k])]));
  }
  function restore(c,s) {
    if(!s.undoSnapshot){c.notify('No change to undo.');return;}
    const value=s.undoSnapshot,history=s.history||[];
    Object.assign(s,value,{undoSnapshot:null,last:'',lastDetail:''});
    s.history=history.concat([{kind:'Undo',title:value.deleteRecord?.title||value.draft?.title||'Calendar change',timestamp:Date.now()}]);
    changeWithFocus(c);c.notify('Previous calendar state restored.');
  }
  function recordChange(c,s,msg,detail,before) {
    s.undoSnapshot=before;s.last=msg;s.lastDetail=detail;
    changeWithFocus(c);c.notify(msg,()=>restore(c,s));
  }
  function pickDate(s,d,keepMonth=false) {
    try{M.weekday(d)}catch{return}
    s.anchor=d;s.dateInput=d;if(!keepMonth)s.viewMonth=d;
    const same=entries(s,d);s.selected=same.some(e=>e.id===s.selected)?s.selected:same[0]?.id||'';
  }
  function clampMinute(t,limit=1439) {return Math.min(limit,Math.max(0,Math.round(t)));}
  function moveDraft(s,date,start) {
    const dur=s.draft.end>s.draft.start?s.draft.end-s.draft.start:currentSource(s).end-currentSource(s).start;
    s.draft.date=date;s.draft.start=clampMinute(start,1440-dur);s.draft.end=s.draft.start+dur;
  }
  function updateField(c,s,id,key,value,checked) {
    const d=s.draft,time=M.minutes(value);
    if(key==='all-day'){d.allDay=checked;d.endDateExclusive=d.endDateExclusive&&d.endDateExclusive>d.date?d.endDateExclusive:M.shiftDate(d.date,1);d.availability=d.availability||'Free';}
    if(key==='range-start'&&value)setDraftDate(d,value);
    if(key==='range-through'&&value){if(value<d.date){c.notify('The last date must be on or after the first.');changeWithFocus(c);return;}d.endDateExclusive=M.shiftDate(value,1);}
    if(key==='range-availability')d.availability=value;
    if(key==='browse-view'){goCore(c,Number(value));return;}
    if(key==='title'){d.title=value;const copy=c.root.querySelector('.cc-draft-card h3');if(copy)copy.textContent=value||'Untitled block';return;}
    if(key==='sentence'){s.sentence=value;return;}
    if(key==='draft-date'&&value){try{M.weekday(value);d.date=value}catch{}}
    if(key==='date-input'&&value){s.dateInput=value;return;}
    if(key==='draft-start'&&Number.isFinite(time)){if([8,10,12].includes(id))moveDraft(s,d.date,time);else d.start=time;}
    if(key==='draft-end'&&Number.isFinite(time))d.end=time===0&&d.start>0?1440:time;
    if(key==='duration-range'){d.end=Math.min(1440,d.start+Number(value));}
    if(key==='draft-path')d.path=value;
    if(key==='block-kind'){d.kind=value.toLowerCase();d.path=d.kind==='study'?(paths.includes(d.path)?d.path:paths[0]):'Personal';}
    if(key==='status')d.status=value;
    if(key==='task')s.task=value;
    if(key==='checkpoint')s.checkpoint=value;
    if(key==='include-task')s.includeTask=checked;
    if(key==='include-checkpoint')s.includeCheckpoint=checked;
    if(key==='term-start'&&value){s.termStart=value;s.draft.date=value;s.termPage=0;}
    if(key==='end-date'&&value){s.endDate=value;s.termPage=0;}
    if(key==='frequency')s.recurrence=value;
    if(key==='series-time'&&Number.isFinite(time))s.seriesHour=Math.min(1389,time);
    changeWithFocus(c);
  }
  function validDraft(c,s) {
    const d=s.draft;
    if(!d.title||!d.title.trim()){c.notify('Enter a title for the block.');return false;}
    if(d.allDay){if(!d.date||!d.endDateExclusive||d.endDateExclusive<=d.date){c.notify('Choose a valid all-day date range.');return false;}return true;}
    if(!Number.isInteger(d.start)||!Number.isInteger(d.end)||d.start<0||d.end>1440||d.start>=d.end){c.notify('Choose an end time after the start time.');return false;}
    if(!d.date){c.notify('Choose a calendar date.');return false;}
    return true;
  }
  function updateRecord(s,e){const index=s.entries.findIndex(o=>o.id===e.id);if(index>=0)s.entries[index]={...e};else s.entries.push({...e});}
  function commit(c,s,id) {
    if(!validDraft(c,s))return;
    const signature=JSON.stringify([id,c.v,s.draft,s.copies,s.includeTask,s.includeCheckpoint,s.termStart,s.endDate,s.recurrence,s.interval,s.weekdays,s.monthly,s.exceptions,s.scope,s.scopeStart,s.seriesHour,s.task,s.checkpoint]);
    if(s.last&&s.savedSignature===signature){c.notify('This change is already saved in the calendar preview.');return;}
    const before=snapshot(s);
    s.savedSignature=signature;
    const d={...s.draft,title:s.draft.title.trim()},detail=fd(d.date)+' · '+span(d);
    if(d.allDay&&[7,14].includes(id)){
      const record={id:id===7?'all-day-'+(++s.created):d.id,title:d.title,date:d.date,endDateExclusive:d.endDateExclusive,allDay:true,availability:d.availability||'Free',path:d.path,kind:d.kind,status:d.status};
      s.allDayRecords=(s.allDayRecords||[]).filter(e=>e.id!==record.id).concat(record);s.selected=record.id;s.anchor=record.date;s.viewMonth=record.date;
      return recordChange(c,s,id===7?'All-day event created':'Date range saved',rangeLabel(record),before);
    }
    if(id===7){const e={...d,id:'block-'+(++s.created)};s.entries.push(e);s.selected=e.id;return recordChange(c,s,'Time block created',detail,before);}
    if(id===8||id===9||id===14){d.task=d.kind==='study'?s.task:'None';d.checkpoint=d.kind==='study'?s.checkpoint:'None';updateRecord(s,d);s.selected=d.id;return recordChange(c,s,id===8?'Block moved':id===9?'Duration saved':'Block details saved',detail,before);}
    if(id===10){const dateList=c.v===1?s.copies:[d.date];if(!dateList.length){c.notify('Choose at least one destination date.');return;}
      dateList.forEach(date=>s.entries.push({...d,date,id:'copy-'+(++s.created),task:s.includeTask?s.task:'None',checkpoint:s.includeCheckpoint?s.checkpoint:'None'}));
      return recordChange(c,s,dateList.length===1?'Independent copy created':dateList.length+' copies created',dateList.map(x=>fd(x)).join(' · '),before);}
    if(id===12){if(s.termStart>s.endDate){c.notify('Choose an end date on or after the beginning of the series.');return;}const ds=recurrenceDates(s,c.v);if(!ds.length){c.notify('Select a recurrence that produces at least one date.');return;}
      s.entries=s.entries.filter(e=>!e.id.startsWith('repeat-'));ds.forEach((date,i)=>s.entries.push({...d,id:'repeat-'+i,date}));s.recurringSaved=ds;
      return recordChange(c,s,'Repeat pattern saved',ds.length+' occurrences through '+fd(s.endDate),before);}
    if(id===13){const updated=series.filter((d,i)=>changedOccurrence(i,s));
      series.forEach((date,i)=>{const start=changedOccurrence(i,s)?s.seriesHour:(s.entries.find(e=>e.id==='series-'+i)?.start??900);updateRecord(s,{...sourceBlock,id:'series-'+i,date,start,end:start+50})});
      s.scopeSaved=[...updated];return recordChange(c,s,'Series updated',updated.length+' occurrences at '+M.clock(s.seriesHour),before);}
  }
  function timeEditorModal(c,s,draft,isNew=false) {
    const dateLabel=fd(draft.date,{weekday:'long',day:'numeric',month:'long'});
    const options=(list,selected)=>list.map(value=>'<option '+(selected===value?'selected':'')+'>'+esc(value)+'</option>').join('');
    const metadata='<div class="cc-fields"><label class="cc-field"><span>Type</span><select name="kind">'+options(['Study','Busy','Personal'],blockKindName(draft.kind))+'</select></label><label class="cc-field" data-path-field '+(draft.kind==='study'?'':'hidden')+'><span>Study path</span><select name="path">'+options(paths,paths.includes(draft.path)?draft.path:paths[0])+'</select></label><label class="cc-field"><span>Status</span><select name="status">'+options(['Planned','Completed','Missed'],draft.status||'Planned')+'</select></label></div>';
    const dialogHTML='<form class="cc-dialog" data-timing-form>'+tag(isNew?'New time block':blockKindName(draft.kind)+' block',tone(draft))+
      '<p>'+dateLabel+' · '+span(draft)+' · '+M.duration(draft.end-draft.start)+'</p>'+
      '<label class="cc-field"><span>Title</span><input required maxlength="120" name="title" value="'+esc(draft.title)+'"></label>'+
      '<div class="cc-fields"><label class="cc-field"><span>Date</span><input required name="date" type="date" value="'+esc(draft.date)+'"></label>'+
      '<label class="cc-field"><span>Start</span><input required name="start" type="time" value="'+M.clock(draft.start)+'"></label>'+
      '<label class="cc-field"><span>End</span><input required name="end" type="time" value="'+fieldTime(draft.end)+'"></label></div>'+metadata+
      '<p class="cc-dialog-alert" role="alert" hidden></p><div class="cc-actions"><button type="submit" class="cc-btn cc-primary">'+(isNew?'Create block':'Save changes')+'</button>'+
      '<button type="button" class="cc-btn cc-secondary" data-cancel-time>Cancel</button></div></form>';
    c.modal(isNew?'New time block':draft.title,dialogHTML,(dialog,close)=>{
      const form=dialog.querySelector('[data-timing-form]');
      form.querySelector('[data-cancel-time]').addEventListener('click',()=>close());
      form.elements.kind.addEventListener('change',()=>{form.querySelector('[data-path-field]').hidden=form.elements.kind.value!=='Study';});
      form.addEventListener('submit',event=>{
        event.preventDefault();const values=new c.win.FormData(form),name=String(values.get('title')||'').trim(),
          start=M.minutes(values.get('start')),endValue=M.minutes(values.get('end')),end=endValue===0&&start>0?1440:endValue,date=String(values.get('date')||'');
        if(!name||!date||!Number.isFinite(start)||!Number.isFinite(end)||end<=start){
          const err=form.querySelector('[role=alert]');err.hidden=false;err.textContent='Enter a title and an end time after the start time.';return;
        }
        const before=snapshot(s),kind=String(values.get('kind')||'Study').toLowerCase(),record={...draft,title:name,start,end,date,kind,path:kind==='study'?String(values.get('path')||paths[0]):'Personal',status:String(values.get('status')||'Planned'),id:isNew?'grid-'+(++s.created):draft.id};
        if(kind!=='study'){record.task='None';record.checkpoint='None';}
        updateRecord(s,record);s.selected=record.id;s.anchor=date;s.viewMonth=date;close();
        recordChange(c,s,isNew?'Time block created':'Block details saved',fd(date)+' · '+span(record),before);
      });
    });
  }
  function allDayModal(c,s,e){
    const form='<form class="cc-dialog" data-range-form>'+tag('All-day event','blue')+'<label class="cc-field"><span>Event title</span><input name="title" maxlength="120" required value="'+esc(e.title)+'"></label><div class="cc-fields"><label class="cc-field"><span>Starts on</span><input name="start" type="date" required value="'+e.date+'"></label><label class="cc-field"><span>Through</span><input name="through" type="date" required value="'+M.shiftDate(e.endDateExclusive,-1)+'"></label><label class="cc-field"><span>Show as</span><select name="availability">'+['Free','Busy'].map(v=>'<option '+(e.availability===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label></div><p>Both dates are included.</p><p role="alert" hidden></p><div class="cc-actions"><button type="submit" class="cc-btn cc-primary">Save changes</button><button type="button" class="cc-btn cc-secondary" data-cancel-range>Cancel</button></div></form>';
    c.modal(e.title,form,(dialog,close)=>{
      const f=dialog.querySelector('form');f.querySelector('[data-cancel-range]').addEventListener('click',()=>close());
      f.addEventListener('submit',event=>{
        event.preventDefault();const data=new c.win.FormData(f),title=String(data.get('title')||'').trim(),date=String(data.get('start')||''),through=String(data.get('through')||'');
        if(!title||!date||!through||through<date){const msg=f.querySelector('[role=alert]');msg.hidden=false;msg.textContent='Enter a title and a last date on or after the first.';return;}
        const before=snapshot(s),updated={...e,title,date,endDateExclusive:M.shiftDate(through,1),availability:String(data.get('availability'))};
        s.allDayRecords=s.allDayRecords.map(r=>r.id===e.id?updated:r);s.selected=e.id;s.anchor=date;s.viewMonth=date;close();recordChange(c,s,'Date range saved',rangeLabel(updated),before);
      });
    });
  }
  function modalEvent(c,s,e) {
    if(!e){c.notify('Choose a scheduled block first.');return;}
    timeEditorModal(c,s,e,false);
  }
  function askDelete(c,s,e) {
    if(!e)return;
    c.modal('Remove this block?','<div class="cc-dialog"><h3>'+esc(e.title)+'</h3><p>'+fd(e.date)+' · '+span(e)+'</p><p>You can restore this calendar block with Undo.</p><div class="cc-actions"><button type="button" class="cc-btn cc-secondary" data-keep>Keep block</button><button type="button" class="cc-btn cc-danger" data-remove>Remove block</button></div></div>',(dlg,close)=>{
      dlg.querySelector('[data-keep]').addEventListener('click',()=>close());dlg.querySelector('[data-remove]').addEventListener('click',()=>{close();const before=snapshot(s);s.deleteRecord={...e};s.entries=s.entries.filter(x=>x.id!==e.id);s.history.push({kind:'Removed',title:e.title,timestamp:Date.now()});const released=M.gaps(occupied(s,e.date),e.start,e.end).reduce((m,g)=>m+g.end-g.start,0);recordChange(c,s,'Block removed',M.duration(released)+' released on '+fd(e.date),before);});});
  }
  function parseSentence(c,s) {
    const raw=(s.sentence||'Prove continuity Monday at 13:30 for 25 min').trim(),time=/\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b|\bat\s+(\d{1,2})(?::(\d{2}))?\b/i.exec(raw);
    const day=/\b(Mon(?:day)?|Tue(?:sday)?|Wed(?:nesday)?|Thu(?:rsday)?|Fri(?:day)?|Sat(?:urday)?|Sun(?:day)?)\b/i.exec(raw),dur=/\bfor\s+(\d+)\s*(min(?:ute)?s?|h(?:ou)?rs?|hours?)\b/i.exec(raw);
    if(!raw||!time){c.notify('Use a time such as “at 13:30” or “at 2 pm”.');return;}
    let hour=Number(time[1]||time[4]),min=Number(time[2]||time[5]||0);
    if(time[3])hour=hour%12+(time[3].toLowerCase()==='pm'?12:0);
    if(hour>23||min>59){c.notify('Enter a valid clock time.');return;}
    const offset=day?weekdays.findIndex(w=>w.toLowerCase()===day[1].slice(0,3).toLowerCase()):0,start=hour*60+min,duration=dur?Number(dur[1])*(dur[2].toLowerCase().startsWith('h')?60:1):25;
    if(duration<=0||start+duration>1440){c.notify('Choose a duration that fits on this date.');return;}
    const title=raw.slice(0,Math.min(...[time.index,day?.index,dur?.index].filter(Number.isFinite))).replace(/\s+at\s*$/i,'').trim();
    Object.assign(s.draft,{title:title||s.draft.title,date:M.shiftDate(BASE,Math.max(0,offset)),start,end:start+duration});c.redraw();c.notify('Parsed timing ready to review.');
  }
  function changeWithFocus(c) {
    const active=c.doc.activeElement;
    const key=active?.getAttribute('data-field');
    const a=active?.getAttribute('data-cc'),value=active?.getAttribute('data-val');
    c.redraw();
    let replacement;
    if(key)replacement=[...c.root.querySelectorAll('[data-field]')].find(node=>node.dataset.field===key);
    else if(a)replacement=[...c.root.querySelectorAll('[data-cc]')].find(node=>node.dataset.cc===a && node.dataset.val===value);
    if(!replacement&&a)replacement=c.root.querySelector('[data-cc=undo]')||c.root.querySelector('[data-cc=commit]');
    replacement?.focus({preventScroll:true});
  }
  function configureDateNavigation(c,s) {
    for(const grid of c.root.querySelectorAll('.cc-month')){
      const cells=[...grid.querySelectorAll('.cc-month-day')];
      let entry=cells.find(el=>el.dataset.cc==='destination-date'&&el.getAttribute('aria-pressed')==='true')||cells.find(el=>el.dataset.val===s.anchor)||cells.find(el=>el.classList.contains('today'))||cells[0];
      if(!entry)continue;
      for(const cell of cells)cell.tabIndex=cell===entry?0:-1;
      grid.setAttribute('role','group');grid.setAttribute('aria-label','Calendar dates, '+fd(s.viewMonth,{month:'long',year:'numeric'}));
      c.on(grid,'keydown',ev=>{
        const target=ev.target.closest('.cc-month-day');if(!target)return;
        let date=target.dataset.val,shift={ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7}[ev.key];
        if(ev.key==='Home')shift=-M.weekday(date);if(ev.key==='End')shift=6-M.weekday(date);
        if(ev.key==='PageUp'||ev.key==='PageDown'){
          const dt=new Date(date+'T12:00:00Z'),original=dt.getUTCDate(),months=(ev.key==='PageUp'?-1:1)*(ev.shiftKey?12:1);
          dt.setUTCDate(1);dt.setUTCMonth(dt.getUTCMonth()+months);const end=new Date(Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth()+1,0)).getUTCDate();
          dt.setUTCDate(Math.min(original,end));date=dt.toISOString().slice(0,10);
        }else if(shift!==undefined){date=M.shiftDate(date,shift);}else return;
        ev.preventDefault();
        if(!cells.some(el=>el.dataset.val===date)||ev.key.startsWith('Page')){
          s.viewMonth=date;c.redraw();
          const newCells=[...c.root.querySelectorAll('.cc-month-day')];
          const next=newCells.find(el=>el.dataset.val===date);newCells.forEach(el=>el.tabIndex=el===next?0:-1);next?.focus({preventScroll:true});
        }else{entry=cells.find(el=>el.dataset.val===date);cells.forEach(el=>el.tabIndex=el===entry?0:-1);entry.focus({preventScroll:true});}
      });
    }
  }
  function bindCore(c,def) {
    const id=def.id,s=getState(c,id),root=c.root;
    c.on(root,'input',e=>{const k=e.target.dataset.field;if(k==='title'||k==='sentence'||k==='date-input')updateField(c,s,id,k,e.target.value,e.target.checked);});
    c.on(root,'change',e=>{const k=e.target.dataset.field;if(k)updateField(c,s,id,k,e.target.value,e.target.checked);});
    c.on(root,'keydown',e=>{const arc=e.target.closest('svg [role=button][data-cc]');if(arc&&(e.key==='Enter'||e.key===' ')){e.preventDefault();arc.dispatchEvent(new c.win.MouseEvent('click',{bubbles:true}));}});
    c.on(root,'click',e=>{
      const btn=e.target.closest('[data-cc]');if(!btn||!root.contains(btn))return;
      if(s.suppressClick&&Date.now()-s.suppressClick<180&&btn.closest('[data-cc-grid]'))return;
      const a=btn.dataset.cc,val=btn.dataset.val;let redraw=true;
      if(a==='all-day-event'){const record=(s.allDayRecords||[]).find(x=>x.id===val);if(record){s.selected=record.id;allDayModal(c,s,record);}return;}
      if(a==='event'){const r=s.entries.find(x=>x.id===val);if(!r)return;s.selected=r.id;s.anchor=r.date;if(id===11)s.deleteRecord={...r};if(id<=5&&(c.device==='phone'||([3,4,5].includes(id)&&c.v!==0&&c.v!==1))){modalEvent(c,s,r);return;}}
      else if(a==='draft-inspect'){const field=c.root.querySelector('[data-field="draft-start"]');field?.focus();if(!field)c.notify('Use the date and time controls to adjust this draft.');return;}
      else if(a==='inspect'){modalEvent(c,s,s.entries.find(x=>x.id===val));return;}
      else if(a==='day'){pickDate(s,val);}
      else if(a==='today'){pickDate(s,BASE);s.windowStart=BASE;}
      else if(a==='shift'){const step=id===2?3:id===3||id===5?7:1;if(id===4){const t=new Date(s.viewMonth+'T12:00:00Z');t.setUTCDate(1);t.setUTCMonth(t.getUTCMonth()+Number(val));pickDate(s,t.toISOString().slice(0,10));}else{pickDate(s,M.shiftDate(s.anchor,step*Number(val)));s.windowStart=M.shiftDate(s.windowStart,step*Number(val));}}
      else if(a==='month-shift'){const z=new Date(s.viewMonth+'T12:00:00Z');z.setUTCDate(1);z.setUTCMonth(z.getUTCMonth()+Number(val));s.viewMonth=z.toISOString().slice(0,10);}
      else if(a==='pick-month'){s.viewMonth=val;}
      else if(a==='week-begin'){pickDate(s,val,true);}
      else if(a==='preview-date'){if(!s.dateInput)return;pickDate(s,s.dateInput);}
      else if(a==='jump-agenda'){s.showAgenda=true;c.notify('Showing the selected date’s agenda.');}
      else if(a==='go-day'){goCore(c,1);return;}
      else if(a==='view-switch'){if(Number(val)!==id)goCore(c,Number(val));return;}
      else if(a==='free'){const [date,st,en]=val.split('|'),length=Math.min(25,en-st);const label=fd(date)+' · '+M.clock(+st)+'–'+M.clock(+en);c.modal('Open interval','<div class="cc-dialog"><h3>'+label+'</h3><p>'+M.duration(en-st)+' available.</p><button type="button" class="cc-btn cc-primary" data-book-free>Place a '+length+'-minute study block</button></div>',(dlg,close)=>{dlg.querySelector('[data-book-free]').addEventListener('click',()=>{const before=snapshot(s),len=length,r={...sourceBlock,id:'free-'+(++s.created),date,start:+st,end:+st+len,title:'Study session'};s.entries.push(r);pickDate(s,date);s.selected=r.id;close();recordChange(c,s,'Study session placed',fd(date)+' · '+span(r),before);});});return;}
      else if(a==='length'){const length=Number(val);if(s.draft.start+length>1440){c.notify('This duration would extend past the selected date.');return;}s.draft.end=s.draft.start+length;}
      else if(a==='template'){const t=studyTemplates[+val];if(s.draft.start+t[2]>1440){c.notify('Choose an earlier start for this template.');return;}s.template=+val;Object.assign(s.draft,{title:t[0],path:t[1],end:s.draft.start+t[2]});}
      else if(a==='choose-gap'||a==='candidate'){const [date,st,en]=val.split('|');pickDate(s,date);if(a==='candidate'){moveDraft(s,date,+st);}else{const n=s.draft.end-s.draft.start;if(n>en-st){c.notify('This opening is shorter than the selected block.');return;}Object.assign(s.draft,{date,start:+st,end:+st+n});}}
      else if(a==='nudge-date'){s.draft.date=M.shiftDate(s.draft.date,+val);}
      else if(a==='nudge-time'){moveDraft(s,s.draft.date,s.draft.start+Number(val));}
      else if(a==='destination-date'){pickDate(s,val);s.draft.date=val;}
      else if(a==='fit'){s.draft.end=Number(val);}
      else if(a==='copy-date'){s.copies=s.copies.includes(val)?s.copies.filter(d=>d!==val):[...s.copies,val].sort();}
      else if(a==='offset-copy'){s.draft.date=M.shiftDate(BASE,7*Number(val));}
      else if(a==='ask-delete'){askDelete(c,s,s.entries.find(x=>x.id===val));return;}
      else if(a==='weekday'){s.weekdays=s.weekdays.includes(+val)?s.weekdays.filter(x=>x!==+val):[...s.weekdays,+val].sort();}
      else if(a==='monthly'){s.monthly=val;}
      else if(a==='monthly-anchor'){const length=Math.max(1,Math.round((Date.parse(s.endDate)-Date.parse(s.termStart))/86400000));pickDate(s,val);if(val>s.endDate)s.endDate=M.shiftDate(val,length);s.termStart=val;s.draft.date=val;}
      else if(a==='repeat-interval'){s.interval=Number(val);}
      else if(a==='term-occurrence'){s.exceptions=s.exceptions.includes(val)?s.exceptions.filter(d=>d!==val):s.exceptions.concat(val);}
      else if(a==='term-page'){s.termPage=(s.termPage||0)+Number(val);}
      else if(a==='scope'){s.scope=val;}
      else if(a==='occurrence'||a==='future-date'){s.scopeStart=+val;if(a==='future-date')s.scope='future';}
      else if(a==='status'){s.draft.status=val;}
      else if(a==='reset-draft'){initialDraft(s,id,c.v);s.last='';s.lastDetail='';}
      else if(a==='commit'){commit(c,s,id);return;}
      else if(a==='undo'){restore(c,s);return;}
      else if(a==='parse'){parseSentence(c,s);return;}
      else redraw=false;
      if(redraw)changeWithFocus(c);
    });
    configureDateNavigation(c,s);
    return bindDrag(c,s);
  }
  function bindDrag(c,s) {
    const plane=c.root.querySelector('[data-cc-grid]');
    if(!plane)return;
    const pageMode=plane.dataset.mode;
    const columns=[...plane.querySelectorAll('[data-grid-date]')];
    const lo=Number(plane.dataset.gridStart),hi=Number(plane.dataset.gridEnd);
    let drag=null;

    function slot(event) {
      const bounds=plane.getBoundingClientRect();
      const y=Math.max(0,Math.min(1,(event.clientY-bounds.top)/Math.max(1,bounds.height)));
      const column=columns.find(element=>{
        const r=element.getBoundingClientRect();
        return event.clientX>=r.left&&event.clientX<r.right;
      })||(event.clientX<columns[0].getBoundingClientRect().left?columns[0]:columns[columns.length-1]);
      const minutes=Math.round((lo+y*(hi-lo))/5)*5;
      return {column,date:column.dataset.gridDate,time:Math.max(lo,Math.min(hi,minutes))};
    }
    function withinPlane(event) {
      const a=columns[0].getBoundingClientRect(),b=columns[columns.length-1].getBoundingClientRect();
      return event.clientX>=a.left&&event.clientX<=b.right&&event.clientY>=a.top&&event.clientY<=a.bottom;
    }
    function clearDrag() {
      if(!drag)return;
      c.win.clearTimeout(drag.holdTimer);
      drag.target.classList.remove('cc-touch-held');
      drag.ghost.remove();
      plane.classList.remove('is-dragging','is-touch-armed','is-outside');
      drag=null;
    }
    function updatePreview(event) {
      if(!drag)return;
      const inside=withinPlane(event);
      plane.classList.toggle('is-outside',!inside);
      if(!inside){drag.ghost.hidden=true;return;}
      drag.ghost.hidden=false;
      const location=slot(event),source=drag.source;
      let start,end,date=location.date;
      if(drag.kind==='create'){
        start=Math.min(drag.anchor,location.time,hi-5);
        end=Math.min(hi,Math.max(start+5,drag.anchor,location.time));
      }else if(drag.kind==='resize'){
        date=source.date;
        start=drag.edge==='start'?Math.min(location.time,source.end-5):source.start;
        end=drag.edge==='start'?source.end:Math.max(location.time,source.start+5);
      }else{
        const duration=source.end-source.start;
        start=Math.max(lo,Math.min(hi-duration,location.time-drag.offset));
        end=start+duration;
      }
      drag.value={date,start,end};
      const column=columns.find(element=>element.dataset.gridDate===date)||location.column;
      column.append(drag.ghost);
      drag.ghost.style.top=(start-lo)/(hi-lo)*100+'%';
      drag.ghost.style.height=(end-start)/(hi-lo)*100+'%';
      drag.ghost.textContent=M.clock(start)+'–'+M.clock(end);
      plane.classList.add('is-dragging');
    }
    c.on(plane,'pointerdown',event=>{
      if(event.button!==0||!event.isPrimary)return;
      const handle=event.target.closest('[data-cc-grab]');
      const eventButton=event.target.closest('.cc-grid-event');
      if(pageMode==='create'&&eventButton)return;
      if(pageMode!=='view'&&pageMode!=='create'&&(!handle||(pageMode==='resize'&&handle.dataset.ccGrab==='body')))return;
      if(!event.target.closest('.cc-date-column'))return;
      const location=slot(event);
      const edge=handle?.dataset.ccGrab||'body';
      const kind=pageMode==='view'?(eventButton?(edge==='body'?'move':'resize'):'create'):pageMode;
      const occurrence=eventButton?s.entries.find(r=>r.id===eventButton.dataset.val):null;
      const source=event.target.closest('[data-cc-draft]')?s.draft:(occurrence||currentSource(s));
      const ghost=c.doc.createElement('div');
      ghost.className='cc-drag-ghost';
      clearDrag();
      const touch=event.pointerType==='touch',hold=touch&&kind!=='resize';
      drag={kind,source:{...source},edge,anchor:location.time,touch,armed:!hold,
        target:eventButton||event.target.closest('[data-cc-draft]')||location.column,
        offset:Math.min(source.end-source.start,Math.max(0,location.time-source.start)),
        pointerId:event.pointerId,x:event.clientX,y:event.clientY,ghost,value:null,holdTimer:0};
      if(hold){
        const current=drag;
        current.holdTimer=c.win.setTimeout(()=>{
          if(drag!==current||!plane.isConnected)return;
          current.armed=true;
          current.target.classList.add('cc-touch-held');
          plane.classList.add('is-touch-armed');
        },320);
      }else if(pageMode!=='view'||touch){
        plane.setPointerCapture?.(event.pointerId);
        event.preventDefault();
      }
    });
    c.on(plane,'pointermove',event=>{
      if(!drag||event.pointerId!==drag.pointerId)return;
      const distance=Math.hypot(event.clientX-drag.x,event.clientY-drag.y);
      if(!drag.armed){
        if(distance>7)clearDrag();
        return;
      }
      if(distance<5&&!drag.value)return;
      if(!plane.hasPointerCapture?.(event.pointerId))plane.setPointerCapture?.(event.pointerId);
      event.preventDefault();
      updatePreview(event);
    });
    c.on(plane,'touchmove',event=>{
      if(drag?.touch&&drag.armed&&event.cancelable)event.preventDefault();
    },{passive:false});
    c.on(plane,'contextmenu',event=>{if(drag?.touch&&drag.armed)event.preventDefault();});
    c.on(plane,'pointerup',event=>{
      if(!drag||event.pointerId!==drag.pointerId)return;
      if(!withinPlane(event)){s.suppressClick=Date.now();clearDrag();return;}
      const result=drag.value,kind=drag.kind,source=drag.source,location=slot(event);
      if(drag.touch&&drag.armed&&kind!=='create')s.suppressClick=Date.now();
      clearDrag();
      if(result){
        s.suppressClick=Date.now();
        if(pageMode==='view'){
          if(kind==='create'){
            timeEditorModal(c,s,{...sourceBlock,...result,title:'',status:'Planned'},true);
          }else{
            const before=snapshot(s),record={...source,...result};
            updateRecord(s,record);s.selected=record.id;s.anchor=record.date;s.viewMonth=record.date;
            recordChange(c,s,kind==='resize'?'Duration saved':'Block moved',fd(record.date)+' · '+span(record),before);
          }
        }else{
          Object.assign(s.draft,result);c.redraw();
        }
      }else if(kind==='create'){
        const start=Math.min(location.time,hi-25),range={date:location.date,start,end:start+25};
        if(pageMode==='view')timeEditorModal(c,s,{...sourceBlock,...range,title:'',status:'Planned'},true);
        else{Object.assign(s.draft,range);c.redraw();}
      }
    });
    c.on(plane,'pointercancel',clearDrag);
    c.on(c.doc,'keydown',event=>{if(event.key==='Escape'&&drag){s.suppressClick=Date.now();clearDrag();}});
    return clearDrag;
  }
  for(const def of concepts)L.register({...def,render:ctx=>renderCore(ctx,def),bind:ctx=>bindCore(ctx,def),beforeNavigate:carryCalendarContext});
})(globalThis.LemmaCalendar10);

(function(L){
'use strict';

const manual = {
  sunsama:'https://help.sunsama.com/docs/usage-guides/',
  aki:'https://product.akiflow.com/en/help/articles/',
  motion:'https://www.usemotion.com/help/time-management/auto-scheduling/',
  reclaim:'https://help.reclaim.ai/en/articles/',
  structured:'https://help.structured.app/en/articles/',
  tick:'https://help.ticktick.com/articles/'
};
const source = {
  inbox:manual.aki+'5284502-your-inbox', plan:'https://help.sunsama.com/docs/getting-started/basics/daily-planning-the-basics/',
  box:manual.sunsama+'timeboxing/', batch:manual.aki+'3089241-time-slots',
  chunks:manual.motion+'reference-auto-scheduling', week:manual.sunsama+'weekly-objectives/weekly-planning/',
  energy:manual.structured+'998530',protect:manual.reclaim+'17125004-focus-time-agent-overview-protect-deep-work',
  replan:manual.motion+'reference-auto-scheduling/how-auto-scheduling-works-behind-the-scenes',
  focus:manual.sunsama+'focus-mode/',timer:manual.structured+'331010',
  close:manual.structured+'4511874',stats:manual.sunsama+'analytics/',timeline:manual.tick+'7055782331050622976'
};

const concepts = [
 [15,'inbox','task-inbox-placement','Task inbox placement','Place an unscheduled study task in a real opening.',[source.inbox,source.box],[
 ['Dock and drop','Task tray and daily schedule','Drag a selected task into an opening, or place it with the time picker.','Spatial placement makes gaps clear. The tray takes room during editing.'],
 ['Opening first','Available interval list','Choose a free interval, then pick a task that fits its length.','Useful when meetings shape the day. The backlog is one step away.'],
 ['Inbox ledger','Source-grouped table','Compare task estimates and select where the highlighted row should land.','Fast for triage across subjects, with less spatial time context.'],
 ['Single task','One-task scheduling folio','Read one task and choose among named openings.','Keeps a small screen calm but hides other tasks until selected.'],
 ['Time ruler','Horizontal day strip','Select a candidate against fixed appointments on a proportional ruler.','Shows fragmentation immediately. Labels need more room on narrow screens.']]],
 [16,'morning','morning-planning','Morning planning ritual','Choose a realistic study plan before the first session.',[source.plan,source.week],[
 ['Guided journal','One decision at a time','Step through intentions, capacity and the resulting plan.','Reduces day-start choices, with more navigation for experienced planners.'],
 ['Working sheet','Checklist and capacity sum','See tasks and their collective cost on one page.','Makes tradeoffs quick. Longer lists require scanning.'],
 ['Day sketch','Chronological plan','Start from the fixed study block and choose nearby study work.','Makes sequence tangible while giving the goal less emphasis.'],
 ['Time budget','Allocation ledger','Build a plan by spending an explicit study allowance.','Useful on a busy day. Estimates matter more than task order.'],
 ['First move','First-session choice','Pick the first study outcome, then review the rest of the day.','Gives a clear starting point but summarizes lower priorities.']]],
 [17,'projection','provisional-timeboxing','Provisional timeboxing','Preview a working session before pinning it to the calendar.',[source.box,source.plan],[
 ['Tracing paper','Overlaid daily agenda','Place a patterned proposal between fixed commitments.','The ghost exposes calendar impact but adds visual layers.'],
 ['Candidate times','Ranked time picker','Choose one feasible placement with its neighboring commitments visible.','Precise keyboard control with less of the whole day in view.'],
 ['Before and after','Change proof','Review the single added session and confirm its calendar destination.','Makes commitment explicit while using more space per change.'],
 ['Rolling playlist','Ordered task queue','See how a task projects from its position in the study sequence.','Helpful when start times remain flexible.'],
 ['Session record','Working-session details','Edit a task reservation in the context of its path and checkpoint.','Shows task identity clearly. Other events are summarized.']]],
 [18,'batch','batch-study-slot','Batch study slot','Fit related study tasks inside one reserved hour.',[source.batch],[
 ['Study tray','Reservation and task group','Add tasks to a single 60-minute work period.','Conveys the outer reservation clearly, with a compact task list.'],
 ['Minute ledger','Running duration account','Inspect each estimate and the time remaining in the reservation.','Precise for overload, less expressive about sequence.'],
 ['Sequence ribbon','Ordered time segments','Read the relative durations of every task in the block.','Easy to compare length, harder to read very short segments.'],
 ['Slot notebook','Two-page study folio','Keep source material and the active batch together.','Suited to one subject with a little more reading.'],
 ['Finish line','Next-action queue','Pick the next small addition by how well it fits the remaining time.','Reduces overfill but requires deliberate task selection.']]],
 [19,'split','split-long-task','Split a long task','Divide a two-hour task across available study sessions.',[source.chunks,source.box],[
 ['Session strips','Editable stacked sessions','Choose two working sessions and inspect the remaining total.','Easy to compare portions, with one date per row.'],
 ['Folded week','Day-by-day calendar','Place the components across a compact week.','Strong date context but compact on small screens.'],
 ['Plan comparison','Two feasible schedules','Compare an even pair with a shorter first session.','Exposes a meaningful choice while using additional space.'],
 ['Task account','Task-first breakdown','Start at total effort and inspect how each reservation covers it.','Emphasizes the shared task identity over openings.'],
 ['Piece by piece','Adjustable session divider','Pick a split strategy and confirm the resulting pair.','Reduces the initial decision to a single control.']]],
 [20,'objectives','weekly-objective-allocation','Weekly objective allocation','Distribute a four-hour study target across the week.',[source.week,source.protect],[
 ['Week canvas','Seven-day allocation columns','Choose a workday and add a 30-minute session.','Makes distribution visible, with reduced day detail.'],
 ['Objective ledger','Target and progress account','Allocate time from a remaining weekly balance.','Exact numbers are easy to scan but visual rhythm is subtler.'],
 ['Milestone book','Goal-first folio','Keep CP4 Compactness and its weekly study blocks side by side.','Keeps the outcome close to time commitments.'],
 ['Day weights','Proportional daily bars','Spot heavy and light days before placing another session.','Good for load balancing, less suited to exact times.'],
 ['Allocation queue','Ranked day candidates','Choose a candidate based on its current study allocation.','Quick for filling a target, with less weekday context.']]],
 [21,'energy','energy-budget','Energy budget','Compare the effort of planned study with a personal daily allowance.',[source.energy,source.plan],[
 ['Effort account','Allowance and task costs','Choose a study task and compare its self-rated effort against today’s balance.','Transparent arithmetic, with limited chronology.'],
 ['Day rhythm','Chronological effort bands','Read task effort alongside time in the day.','Shows when effort clusters but needs explicit units.'],
 ['Choose by effort','Task comparison','Compare a lighter reading session and a harder proof before adding either.','Supports a quick contextual choice.'],
 ['Capacity dial','Allowance instrument','See the effort remaining and the task that changes it.','A strong summary paired with a numeric value and task list.'],
 ['Study and recovery','Effort plan with a protected break','Reserve a recovery period in the day and check optional study against it.','Surfaces restorative gaps without assuming automatic recovery.']]],
 [22,'protect','protect-recurring-focus','Protect recurring focus','Set a weekly target and preview the focus reservations it creates.',[source.protect],[
 ['Weekly footprint','Weekly focus placement','Preview proposed work periods by weekday.','Good for assessing repetition, less detailed about one session.'],
 ['Rule card','Plain-language rule editor','Choose a target and inspect the rule’s effect on next week.','Quick to edit. Exact weekday shape sits below the rule.'],
 ['Protection ledger','Per-occurrence list','Inspect each proposed reservation and its lock status.','A clear audit of individual sessions, with more rows.'],
 ['Target meter','Capacity-first preview','Read scheduled focus against the target before applying the rule.','Makes a shortfall obvious. It summarizes time-of-day detail.'],
 ['Change proof','Rule impact review','Compare the current week with the proposed recurring protection.','Deliberate review for a rule that can move multiple sessions.']]],
 [23,'replan','replan-interruption','Replan after interruption','Recover a study session after a meeting takes part of its time.',[source.replan,source.box],[
 ['Interrupted agenda','In-place revised schedule','Inspect the unavailable portion and choose the replacement window.','Strong context at the precise interruption.'],
 ['Recovery options','Alternative plan comparison','Compare finishing today with carrying the remainder into tomorrow.','Shows the consequence of each choice side by side.'],
 ['Recovery note','Task-focused resumption record','Keep the last completed step and the remaining minutes together.','Good for resuming a proof after a gap.'],
 ['Change ledger','Old and new reservations','Review which session shrinks and where its remainder goes.','Exact changes are easy to audit, with less day overview.'],
 ['Find room','Candidate interval chooser','Start from the remaining duration and select a feasible opening.','Useful for time pressure, assumes the remaining estimate is credible.']]],
 [24,'focus','live-focus-session','Live focus session','Work through one study session and preserve the next action.',[source.focus,source.timer],[
 ['Desk clock','Centered session clock','Start and pause the timer above the current study step.','Keeps clock and next action prominent.'],
 ['Problem sheet','Proof-work checklist','Track the steps of a proof while the timer stays visible.','Best when the work has an explicit sequence.'],
 ['Time strip','Progress across a session','Read elapsed and remaining time on a proportional horizontal strip.','Makes the finish relative to progress easy to judge.'],
 ['Reading stand','Distraction-light study card','Open one study prompt with its clock and source reference.','Favors attention over calendar context.'],
 ['Session record','Live timing ledger','See timer state, steps and scheduled session metadata together.','A complete working record at the cost of higher density.']]],
 [25,'shutdown','shutdown-carryover','Shutdown and carryover','Resolve unfinished study work before closing the day.',[source.close,source.week],[
 ['Evening desk','Single-task decision card','Choose tomorrow, inbox or completed for each open task.','Encourages one deliberate decision at a time.'],
 ['Carryover ledger','Editable disposition table','Review all pending work and route the selected task.','Fast for multiple items but denser on a phone.'],
 ['Tomorrow preview','Next-day landing list','See exactly what tomorrow inherits from today.','Shows future impact while requiring a little more space.'],
 ['Close the loop','Sequential closeout','Settle the current unfinished item before advancing.','Predictable for a short end-of-day ritual.'],
 ['Study log','Completion record','Build the evening record with an explicit disposition for each task.','Retains the reasons for carryover while emphasizing history.']]],
 [26,'review','estimate-actual-review','Estimate vs actual review','Compare study estimates with recorded minutes and identify an adjustment.',[source.stats],[
 ['Paired measures','Paired horizontal bars','Compare plans and recorded study time for each task.','Good for reading differences across a small group.'],
 ['Variance ledger','Sortable timing table','Sort records by absolute time difference or planned duration.','Precise for review while giving up a visual trend.'],
 ['Task spotlight','Single-task comparison','Inspect the estimate, actual time and sample revision for one task.','Gives each discrepancy context, with fewer tasks at once.'],
 ['Calibration plot','Planned versus actual scatterplot','Locate each recorded session against the equal-time line.','Highlights over- and underestimates, with axes to interpret.'],
 ['Review journal','Narrative with evidence','Read one grounded observation and save an estimate adjustment.','Best for reflection when the sample is small.']]],
 [27,'exam','exam-study-cadence','Exam study cadence','Prepare for a Friday checkpoint with distinct study and recall sessions.',[source.timeline,source.week],[
 ['Practice calendar','Dated study sequence','Place study, recall and rehearsal sessions earlier in the exam week.','Makes spacing visible while compressing task detail.'],
 ['Countdown list','Reverse chronological checklist','Work back from the exam to see which session must happen next.','Good for an immovable deadline, less familiar than forward time.'],
 ['Course notebook','Exam and study materials','Keep the real analysis checkpoint close to the session plan.','Supports subject context at the cost of extra reading.'],
 ['Cadence strips','Weekly session marks','Compare a spaced plan with a shorter late-week plan.','Shows distribution without implying a predictive learning score.'],
 ['Rehearsal route','Milestone sequence','Follow setup, recall and rehearsal towards the fixed exam.','Useful for following the sequence, with summarized calendar context.']]]
];

const objects={"tray":"<path d=\"m-59 -19 87 -15 35 20 -87 18Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"m-59 -19 35 23v37l-34 -20Z\" fill=\"#C1A386\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"m-24 4 87 -18 -3 37 -84 18Z\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1.6\" /><path d=\"m-53 -18 78 -13 30 17 -78 15Z\" fill=\"#805E4C\" stroke=\"#805E4C\" stroke-width=\"1.1\" /><path d=\"M-45 -10l-4 -21 21 -4 10 21 -22 5Z\" fill=\"#F2B3C0\" stroke=\"#372F34\" stroke-width=\"1.1\" /><path d=\"M-44 -25l13 -2m-12 7 13 -2\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.9\" /><path d=\"M-18 -15l-4 -21 21 -4 10 21 -22 5Z\" fill=\"#9CC5D5\" stroke=\"#372F34\" stroke-width=\"1.1\" /><path d=\"M-17 -30l13 -2m-12 7 13 -2\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.9\" /><path d=\"M11 -19l-4 -21 21 -4 10 21 -22 5Z\" fill=\"#87B69D\" stroke=\"#372F34\" stroke-width=\"1.1\" /><path d=\"M12 -34l13 -2m-12 7 13 -2\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.9\" /><path d=\"m-31 -23 26 16 -3 21m1 -42 27 17 -2 22\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"3.5\" /><path d=\"m-21 8 77 -16m-77 42 76 -15\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.9\" /><path d=\"m2 12 27 -6 0 11 -27 6Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m7 15 16 -4\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1\" /><circle cx=\"-18\" cy=\"12\" r=\"1.15\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"51\" cy=\"-2\" r=\"1.15\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-18\" cy=\"30\" r=\"1.15\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"49\" cy=\"14\" r=\"1.15\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><line x1=\"-53\" y1=\"-10\" x2=\"-54\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-49.2\" y1=\"-7.6\" x2=\"-50.2\" y2=\"10.4\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-45.4\" y1=\"-5.2\" x2=\"-46.4\" y2=\"12.8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-41.6\" y1=\"-2.8\" x2=\"-42.6\" y2=\"15.2\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-37.8\" y1=\"-0.4\" x2=\"-38.8\" y2=\"17.6\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-34\" y1=\"2\" x2=\"-35\" y2=\"20\" stroke=\"#805E4C\" stroke-width=\"0.65\" />","junction":"<path d=\"m-58 -26 102 -8 13 66 -105 9Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"m-52 -32 99 -6 5 63 -102 9Z\" fill=\"#FFF9EB\" stroke=\"#372F34\" stroke-width=\"1.35\" /><path d=\"M-43 -19l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-43 -9l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-43 1l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-43 11l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-43 21l85 -6\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-34 -27l4 53\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-14 -27l4 53\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M6 -27l4 53\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M26 -27l4 53\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.6\" /><path d=\"M-40 17C-23 18 -17 -13 -4 -13l29 -3 13 -12\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"3.8\" /><path d=\"M-40 17C-17 20 0 8 8 2L36 1\" fill=\"none\" stroke=\"#BD5078\" stroke-width=\"3.8\" /><path d=\"M-40 17C-22 16 -19 -11 -5 -13\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.9\" /><circle cx=\"-40\" cy=\"17\" r=\"3.3\" fill=\"#FFF9EB\" stroke=\"#326C5E\" stroke-width=\"1.4\"/><circle cx=\"-40\" cy=\"17\" r=\"1\" fill=\"#326C5E\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-4\" cy=\"-13\" r=\"3.3\" fill=\"#FFF9EB\" stroke=\"#326C5E\" stroke-width=\"1.4\"/><circle cx=\"-4\" cy=\"-13\" r=\"1\" fill=\"#326C5E\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"36\" cy=\"1\" r=\"3.3\" fill=\"#FFF9EB\" stroke=\"#BD5078\" stroke-width=\"1.4\"/><circle cx=\"36\" cy=\"1\" r=\"1\" fill=\"#BD5078\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"38\" cy=\"-28\" r=\"3.3\" fill=\"#FFF9EB\" stroke=\"#326C5E\" stroke-width=\"1.4\"/><circle cx=\"38\" cy=\"-28\" r=\"1\" fill=\"#326C5E\" stroke=\"none\" stroke-width=\"1.2\"/><path d=\"M-14 3 -1 13\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><circle cx=\"0\" cy=\"14\" r=\"3\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\"/><path d=\"m25 24 27 1 -1 -15Z\" fill=\"#F3E5C9\" stroke=\"#C1A386\" stroke-width=\"1\" />","note":"<path d=\"M-47 -43 40 -39 45 43 -43 41Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"M-43 -48 47 -44 42 40 -47 35Z\" fill=\"#FFF9EB\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"M-43 -48 47 -44 46 -31 -44 -35Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1.25\" /><path d=\"m-34 -25 43 2m-43 3 24 1\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"2\" /><rect x=\"-34\" y=\"-10\" width=\"4.8\" height=\"4.8\" rx=\"1.5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1\"/><path d=\"m-33 -8 1.8 2 4 -5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1.35\" /><line x1=\"-21\" y1=\"-7\" x2=\"22.32\" y2=\"-5\" stroke=\"#C1A386\" stroke-width=\"1.4\" /><rect x=\"-34\" y=\"2\" width=\"4.8\" height=\"4.8\" rx=\"1.5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1\"/><path d=\"m-33 4 1.8 2 4 -5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1.35\" /><line x1=\"-21\" y1=\"5\" x2=\"13.2\" y2=\"7\" stroke=\"#C1A386\" stroke-width=\"1.4\" /><rect x=\"-34\" y=\"14\" width=\"4.8\" height=\"4.8\" rx=\"1.5\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1\"/><line x1=\"-21\" y1=\"17\" x2=\"26.12\" y2=\"19\" stroke=\"#C1A386\" stroke-width=\"1.4\" /><path d=\"m18 37 24 3 .6 -20Z\" fill=\"#F3E5C9\" stroke=\"#C1A386\" stroke-width=\"1\" /><path d=\"M-36 -32 -40 30M-33 28l28 1M8 31l12 1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\" /><circle cx=\"-35\" cy=\"-41\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"-23\" cy=\"-40.5\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"-11\" cy=\"-40\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"1\" cy=\"-39.5\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"13\" cy=\"-39\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/><circle cx=\"25\" cy=\"-38.5\" r=\"1.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"0.55\"/>","folio":"<path d=\"M-65 -32Q-32 -43 -2 -28Q28 -46 60 -34L70 27Q34 16 0 34Q-30 20 -60 36Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"2\" /><path d=\"M-62 -35Q-30 -44 -1 -29L0 29Q-28 16 -58 29Z\" fill=\"#FFF9EB\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"M-1 -29Q27 -47 59 -36L65 23Q32 13 0 29Z\" fill=\"#F3E5C9\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"M-2 -28Q0 1 0 29\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><path d=\"M-51 -24q18 -5 30 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 -18q18 -5 40 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 -11q18 -5 33 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 -4q18 -5 36 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 4q18 -5 25 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M-51 11q18 -5 31 0\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"1.15\" /><path d=\"M9 7Q20 -24 33 -14T54 -6\" fill=\"none\" stroke=\"#BD5078\" stroke-width=\"1.8\" /><path d=\"M9 -17V12L55 7\" fill=\"none\" stroke=\"#435C78\" stroke-width=\"1.15\" /><circle cx=\"17\" cy=\"-7\" r=\"1.9\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"0.5\"/><circle cx=\"29\" cy=\"-15\" r=\"1.9\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"0.5\"/><circle cx=\"40\" cy=\"-7\" r=\"1.9\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"0.5\"/><circle cx=\"52\" cy=\"-6\" r=\"1.9\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"0.5\"/><path d=\"m39 17 6 1 5 15 -5 -3 -3 4Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1\" /><path d=\"M-59 32q30 -12 58 0q33 -13 68 -5M-58 34q25 -10 48 -3\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.78\" /><line x1=\"9\" y1=\"9\" x2=\"9\" y2=\"7\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"15\" y1=\"8.6\" x2=\"15\" y2=\"6.6\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"21\" y1=\"8.2\" x2=\"21\" y2=\"6.2\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"27\" y1=\"7.8\" x2=\"27\" y2=\"5.8\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"33\" y1=\"7.4\" x2=\"33\" y2=\"5.4\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"39\" y1=\"7\" x2=\"39\" y2=\"5\" stroke=\"#435C78\" stroke-width=\"0.6\" /><line x1=\"45\" y1=\"6.6\" x2=\"45\" y2=\"4.6\" stroke=\"#435C78\" stroke-width=\"0.6\" /><path d=\"M-53 -27 -49 16M15 -26q5 -2 9 -2m4 -1 6 -1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.7\" />","pen":"<path d=\"M-46 7 -34 -1 47 -10 58 -5 49 1 -32 10Z\" fill=\"#326C5E\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"m-46 7 12 -8 2 11Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m-46 7 4 -3 1 3Z\" fill=\"#372F34\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"M-31 3 45 -5 M-29 7 39 0\" fill=\"none\" stroke=\"#87B69D\" stroke-width=\"1.1\" /><path d=\"m29 -8 18 -2 11 5 -9 6 -18 1Z\" fill=\"#435C78\" stroke=\"#372F34\" stroke-width=\"1.7\" /><line x1=\"34\" y1=\"-5\" x2=\"48\" y2=\"-7\" stroke=\"#E6AF43\" stroke-width=\"1.6\" />","dial":"<path d=\"M-3 -48Q-17 -48 -12 -58Q-7 -65 0 -61Q11 -60 8 -53Q5 -50 2 -49\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"3.7\" /><rect x=\"-6\" y=\"-50\" width=\"13\" height=\"10\" rx=\"1\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1.4\"/><circle cx=\"0\" cy=\"1\" r=\"45\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.9\"/><circle cx=\"0\" cy=\"0\" r=\"41\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.65\"/><circle cx=\"0\" cy=\"0\" r=\"37\" fill=\"#FFF9EB\" stroke=\"#805E4C\" stroke-width=\"1.1\"/><line x1=\"0\" y1=\"-34\" x2=\"0\" y2=\"-28.6\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"3.55\" y1=\"-33.81\" x2=\"3.26\" y2=\"-31.03\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"7.07\" y1=\"-33.26\" x2=\"6.49\" y2=\"-30.52\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"10.51\" y1=\"-32.34\" x2=\"9.64\" y2=\"-29.67\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"13.83\" y1=\"-31.06\" x2=\"12.69\" y2=\"-28.5\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"17\" y1=\"-29.44\" x2=\"14.3\" y2=\"-24.77\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"19.98\" y1=\"-27.51\" x2=\"18.34\" y2=\"-25.24\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"22.75\" y1=\"-25.27\" x2=\"20.88\" y2=\"-23.19\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"25.27\" y1=\"-22.75\" x2=\"23.19\" y2=\"-20.88\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"27.51\" y1=\"-19.98\" x2=\"25.24\" y2=\"-18.34\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"29.44\" y1=\"-17\" x2=\"24.77\" y2=\"-14.3\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"31.06\" y1=\"-13.83\" x2=\"28.5\" y2=\"-12.69\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"32.34\" y1=\"-10.51\" x2=\"29.67\" y2=\"-9.64\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"33.26\" y1=\"-7.07\" x2=\"30.52\" y2=\"-6.49\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"33.81\" y1=\"-3.55\" x2=\"31.03\" y2=\"-3.26\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"34\" y1=\"0\" x2=\"28.6\" y2=\"0\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"33.81\" y1=\"3.55\" x2=\"31.03\" y2=\"3.26\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"33.26\" y1=\"7.07\" x2=\"30.52\" y2=\"6.49\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"32.34\" y1=\"10.51\" x2=\"29.67\" y2=\"9.64\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"31.06\" y1=\"13.83\" x2=\"28.5\" y2=\"12.69\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"29.44\" y1=\"17\" x2=\"24.77\" y2=\"14.3\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"27.51\" y1=\"19.98\" x2=\"25.24\" y2=\"18.34\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"25.27\" y1=\"22.75\" x2=\"23.19\" y2=\"20.88\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"22.75\" y1=\"25.27\" x2=\"20.88\" y2=\"23.19\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"19.98\" y1=\"27.51\" x2=\"18.34\" y2=\"25.24\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"17\" y1=\"29.44\" x2=\"14.3\" y2=\"24.77\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"13.83\" y1=\"31.06\" x2=\"12.69\" y2=\"28.5\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"10.51\" y1=\"32.34\" x2=\"9.64\" y2=\"29.67\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"7.07\" y1=\"33.26\" x2=\"6.49\" y2=\"30.52\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"3.55\" y1=\"33.81\" x2=\"3.26\" y2=\"31.03\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"0\" y1=\"34\" x2=\"0\" y2=\"28.6\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-3.55\" y1=\"33.81\" x2=\"-3.26\" y2=\"31.03\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-7.07\" y1=\"33.26\" x2=\"-6.49\" y2=\"30.52\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-10.51\" y1=\"32.34\" x2=\"-9.64\" y2=\"29.67\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-13.83\" y1=\"31.06\" x2=\"-12.69\" y2=\"28.5\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-17\" y1=\"29.44\" x2=\"-14.3\" y2=\"24.77\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-19.98\" y1=\"27.51\" x2=\"-18.34\" y2=\"25.24\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-22.75\" y1=\"25.27\" x2=\"-20.88\" y2=\"23.19\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-25.27\" y1=\"22.75\" x2=\"-23.19\" y2=\"20.88\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-27.51\" y1=\"19.98\" x2=\"-25.24\" y2=\"18.34\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-29.44\" y1=\"17\" x2=\"-24.77\" y2=\"14.3\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-31.06\" y1=\"13.83\" x2=\"-28.5\" y2=\"12.69\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-32.34\" y1=\"10.51\" x2=\"-29.67\" y2=\"9.64\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-33.26\" y1=\"7.07\" x2=\"-30.52\" y2=\"6.49\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-33.81\" y1=\"3.55\" x2=\"-31.03\" y2=\"3.26\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-34\" y1=\"0\" x2=\"-28.6\" y2=\"0\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-33.81\" y1=\"-3.55\" x2=\"-31.03\" y2=\"-3.26\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-33.26\" y1=\"-7.07\" x2=\"-30.52\" y2=\"-6.49\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-32.34\" y1=\"-10.51\" x2=\"-29.67\" y2=\"-9.64\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-31.06\" y1=\"-13.83\" x2=\"-28.5\" y2=\"-12.69\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-29.44\" y1=\"-17\" x2=\"-24.77\" y2=\"-14.3\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-27.51\" y1=\"-19.98\" x2=\"-25.24\" y2=\"-18.34\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-25.27\" y1=\"-22.75\" x2=\"-23.19\" y2=\"-20.88\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-22.75\" y1=\"-25.27\" x2=\"-20.88\" y2=\"-23.19\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-19.98\" y1=\"-27.51\" x2=\"-18.34\" y2=\"-25.24\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-17\" y1=\"-29.44\" x2=\"-14.3\" y2=\"-24.77\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><line x1=\"-13.83\" y1=\"-31.06\" x2=\"-12.69\" y2=\"-28.5\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-10.51\" y1=\"-32.34\" x2=\"-9.64\" y2=\"-29.67\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-7.07\" y1=\"-33.26\" x2=\"-6.49\" y2=\"-30.52\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-3.55\" y1=\"-33.81\" x2=\"-3.26\" y2=\"-31.03\" stroke=\"#805E4C\" stroke-width=\"1\" /><line x1=\"-0\" y1=\"-34\" x2=\"-0\" y2=\"-28.6\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><circle cx=\"0\" cy=\"0\" r=\"22\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\"/><path d=\"M0 0 -14 -17 M0 0 19 -12\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"2.7\" /><path d=\"M4 4 -18 -27\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"1\" /><circle cx=\"0\" cy=\"0\" r=\"3.2\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"0.9\"/><path d=\"M-23 23Q0 33 25 18\" fill=\"none\" stroke=\"#C4913A\" stroke-width=\"0.85\" /><circle cx=\"31.54\" cy=\"22.08\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"24.75\" cy=\"29.49\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"16.27\" cy=\"34.89\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-26.26\" cy=\"28.16\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-33.34\" cy=\"19.25\" r=\"0.68\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><path d=\"M-26 -27Q-19 -34 -10 -36M-36 -5Q-37 2 -35 10\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"1.6\" /><path d=\"M-4 -47v5m3 -5v5m3 -5v5\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><circle cx=\"0\" cy=\"18\" r=\"5.2\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.7\"/><line x1=\"0\" y1=\"18\" x2=\"-2.5\" y2=\"15\" stroke=\"#78354D\" stroke-width=\"1\" />","glass":"<path d=\"M-34 -38Q-37 -13 -5 -1Q2 0 -4 3Q-36 23 -33 40H32Q37 14 5 2Q0 0 6 -3Q33 -16 32 -38Z\" fill=\"#9CC5D5\" stroke=\"#435C78\" stroke-width=\"1.9\" /><path d=\"M-27 -31Q-24 -14 -3 -6Q4 -3 3 -1Q21 -11 25 -22C12 -22 8 -29 -4 -25Q-17 -21 -27 -26Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1\" /><path d=\"M-26 35Q-16 28 -2 19Q0 17 3 21Q14 29 26 34Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1\" /><path d=\"M1 0 0 16\" fill=\"none\" stroke=\"#BD5078\" stroke-width=\"1.4\" stroke-dasharray=\"2 2\"/><path d=\"M-28 -32Q-20 -17 -8 -12M-27 29Q-26 18 -12 8M25 28Q25 22 20 18\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"2\" /><rect x=\"-39\" y=\"-44\" width=\"78\" height=\"8\" rx=\"2\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.5\"/><rect x=\"-39\" y=\"38\" width=\"78\" height=\"8\" rx=\"2\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.5\"/><line x1=\"-32\" y1=\"-42\" x2=\"-33\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-32\" y1=\"40\" x2=\"-33\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-25\" y1=\"-42\" x2=\"-26\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-25\" y1=\"40\" x2=\"-26\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-18\" y1=\"-42\" x2=\"-19\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-18\" y1=\"40\" x2=\"-19\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-11\" y1=\"-42\" x2=\"-12\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-11\" y1=\"40\" x2=\"-12\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-4\" y1=\"-42\" x2=\"-5\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-4\" y1=\"40\" x2=\"-5\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"3\" y1=\"-42\" x2=\"2\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"3\" y1=\"40\" x2=\"2\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"10\" y1=\"-42\" x2=\"9\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"10\" y1=\"40\" x2=\"9\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"17\" y1=\"-42\" x2=\"16\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"17\" y1=\"40\" x2=\"16\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"24\" y1=\"-42\" x2=\"23\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"24\" y1=\"40\" x2=\"23\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"31\" y1=\"-42\" x2=\"30\" y2=\"-38\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"31\" y1=\"40\" x2=\"30\" y2=\"43\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><circle cx=\"-20\" cy=\"33\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-13\" cy=\"30\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-6\" cy=\"27\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"1\" cy=\"31\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"8\" cy=\"28\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"15\" cy=\"32\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-16\" cy=\"29\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-9\" cy=\"33\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-2\" cy=\"30\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"5\" cy=\"27\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"12\" cy=\"31\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-12\" cy=\"32\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-5\" cy=\"29\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"2\" cy=\"33\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"9\" cy=\"30\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-15\" cy=\"31\" r=\"0.68\" fill=\"#F3E5C9\" stroke=\"none\" stroke-width=\"1.2\"/><path d=\"M-25 -22q11 4 21 0M-24 36h47\" fill=\"none\" stroke=\"#F3E5C9\" stroke-width=\"0.8\" />","ruler":"<rect x=\"-52\" y=\"-13\" width=\"104\" height=\"26\" rx=\"2\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.7\"/><rect x=\"-48\" y=\"-10\" width=\"96\" height=\"20\" rx=\"1\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"0.75\"/><line x1=\"-45\" y1=\"-10\" x2=\"-45\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-42.65\" y1=\"-10\" x2=\"-42.65\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-40.3\" y1=\"-10\" x2=\"-40.3\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-37.95\" y1=\"-10\" x2=\"-37.95\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-35.6\" y1=\"-10\" x2=\"-35.6\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-33.25\" y1=\"-10\" x2=\"-33.25\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-30.9\" y1=\"-10\" x2=\"-30.9\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-28.55\" y1=\"-10\" x2=\"-28.55\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-26.2\" y1=\"-10\" x2=\"-26.2\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-23.85\" y1=\"-10\" x2=\"-23.85\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-21.5\" y1=\"-10\" x2=\"-21.5\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-19.15\" y1=\"-10\" x2=\"-19.15\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-16.8\" y1=\"-10\" x2=\"-16.8\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-14.45\" y1=\"-10\" x2=\"-14.45\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-12.1\" y1=\"-10\" x2=\"-12.1\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-9.75\" y1=\"-10\" x2=\"-9.75\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-7.4\" y1=\"-10\" x2=\"-7.4\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-5.05\" y1=\"-10\" x2=\"-5.05\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-2.7\" y1=\"-10\" x2=\"-2.7\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"-0.35\" y1=\"-10\" x2=\"-0.35\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"2\" y1=\"-10\" x2=\"2\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"4.35\" y1=\"-10\" x2=\"4.35\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"6.7\" y1=\"-10\" x2=\"6.7\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"9.05\" y1=\"-10\" x2=\"9.05\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"11.4\" y1=\"-10\" x2=\"11.4\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"13.75\" y1=\"-10\" x2=\"13.75\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"16.1\" y1=\"-10\" x2=\"16.1\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"18.45\" y1=\"-10\" x2=\"18.45\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"20.8\" y1=\"-10\" x2=\"20.8\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"23.15\" y1=\"-10\" x2=\"23.15\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"25.5\" y1=\"-10\" x2=\"25.5\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"27.85\" y1=\"-10\" x2=\"27.85\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"30.2\" y1=\"-10\" x2=\"30.2\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"32.55\" y1=\"-10\" x2=\"32.55\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"34.9\" y1=\"-10\" x2=\"34.9\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"37.25\" y1=\"-10\" x2=\"37.25\" y2=\"-2\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"39.6\" y1=\"-10\" x2=\"39.6\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"41.95\" y1=\"-10\" x2=\"41.95\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><line x1=\"44.3\" y1=\"-10\" x2=\"44.3\" y2=\"-5.8\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><circle cx=\"-37\" cy=\"4\" r=\"1.25\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-10\" cy=\"4\" r=\"1.25\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"16\" cy=\"4\" r=\"1.25\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"39\" cy=\"4\" r=\"1.25\" fill=\"#805E4C\" stroke=\"none\" stroke-width=\"1.2\"/>","protractor":"<path d=\"M-57 26A58 58 0 0 1 57 26L-57 26Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1.6\" /><path d=\"M-39 17A41 41 0 0 1 39 17Z\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-51.97\" y1=\"23.19\" x2=\"-46.57\" y2=\"23.37\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-51.74\" y1=\"19.8\" x2=\"-48.95\" y2=\"20.08\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-51.29\" y1=\"16.43\" x2=\"-48.53\" y2=\"16.89\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-50.62\" y1=\"13.1\" x2=\"-47.89\" y2=\"13.74\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-49.73\" y1=\"9.82\" x2=\"-47.06\" y2=\"10.63\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-48.64\" y1=\"6.6\" x2=\"-43.58\" y2=\"8.51\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-47.33\" y1=\"3.46\" x2=\"-44.78\" y2=\"4.62\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-45.82\" y1=\"0.42\" x2=\"-43.35\" y2=\"1.74\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-44.12\" y1=\"-2.52\" x2=\"-41.74\" y2=\"-1.04\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-42.23\" y1=\"-5.35\" x2=\"-39.95\" y2=\"-3.71\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-40.16\" y1=\"-8.04\" x2=\"-35.99\" y2=\"-4.61\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-37.91\" y1=\"-10.59\" x2=\"-35.87\" y2=\"-8.67\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-35.51\" y1=\"-12.99\" x2=\"-33.59\" y2=\"-10.95\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-32.95\" y1=\"-15.23\" x2=\"-31.18\" y2=\"-13.06\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-30.25\" y1=\"-17.29\" x2=\"-28.62\" y2=\"-15.02\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-27.42\" y1=\"-19.18\" x2=\"-24.58\" y2=\"-14.59\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-24.48\" y1=\"-20.88\" x2=\"-23.16\" y2=\"-18.41\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-21.43\" y1=\"-22.38\" x2=\"-20.28\" y2=\"-19.83\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-18.29\" y1=\"-23.68\" x2=\"-17.31\" y2=\"-21.06\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-15.07\" y1=\"-24.77\" x2=\"-14.26\" y2=\"-22.09\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-11.79\" y1=\"-25.65\" x2=\"-10.57\" y2=\"-20.39\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"-8.46\" y1=\"-26.31\" x2=\"-8\" y2=\"-23.54\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-5.09\" y1=\"-26.75\" x2=\"-4.82\" y2=\"-23.96\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"-1.7\" y1=\"-26.97\" x2=\"-1.61\" y2=\"-24.17\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"1.7\" y1=\"-26.97\" x2=\"1.61\" y2=\"-24.17\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"5.09\" y1=\"-26.75\" x2=\"4.56\" y2=\"-21.38\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"8.46\" y1=\"-26.31\" x2=\"8\" y2=\"-23.54\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"11.79\" y1=\"-25.65\" x2=\"11.16\" y2=\"-22.92\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"15.07\" y1=\"-24.77\" x2=\"14.26\" y2=\"-22.09\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"18.29\" y1=\"-23.68\" x2=\"17.31\" y2=\"-21.06\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"21.43\" y1=\"-22.38\" x2=\"19.21\" y2=\"-17.46\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"24.48\" y1=\"-20.88\" x2=\"23.16\" y2=\"-18.41\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"27.42\" y1=\"-19.18\" x2=\"25.95\" y2=\"-16.8\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"30.25\" y1=\"-17.29\" x2=\"28.62\" y2=\"-15.02\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"32.95\" y1=\"-15.23\" x2=\"31.18\" y2=\"-13.06\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"35.51\" y1=\"-12.99\" x2=\"31.82\" y2=\"-9.05\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"37.91\" y1=\"-10.59\" x2=\"35.87\" y2=\"-8.67\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"40.16\" y1=\"-8.04\" x2=\"37.99\" y2=\"-6.26\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"42.23\" y1=\"-5.35\" x2=\"39.95\" y2=\"-3.71\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"44.12\" y1=\"-2.52\" x2=\"41.74\" y2=\"-1.04\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"45.82\" y1=\"0.42\" x2=\"41.06\" y2=\"2.97\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"47.33\" y1=\"3.46\" x2=\"44.78\" y2=\"4.62\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"48.64\" y1=\"6.6\" x2=\"46.02\" y2=\"7.59\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"49.73\" y1=\"9.82\" x2=\"47.06\" y2=\"10.63\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"50.62\" y1=\"13.1\" x2=\"47.89\" y2=\"13.74\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"51.29\" y1=\"16.43\" x2=\"45.96\" y2=\"17.32\" stroke=\"#78354D\" stroke-width=\"1.35\" /><line x1=\"51.74\" y1=\"19.8\" x2=\"48.95\" y2=\"20.08\" stroke=\"#78354D\" stroke-width=\"1\" /><line x1=\"51.97\" y1=\"23.19\" x2=\"49.17\" y2=\"23.28\" stroke=\"#78354D\" stroke-width=\"1\" /><path d=\"M-49 21H49M0 18v11\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"1\" />","compass":"<path d=\"M-2 -38 -42 40 -36 38 4 -26Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"M1 -37 38 36 37 44 31 38 -5 -28Z\" fill=\"#6991A5\" stroke=\"#435C78\" stroke-width=\"1.7\" /><path d=\"M-39 36 -44 46 -37 40Z\" fill=\"#372F34\" stroke=\"#372F34\" stroke-width=\"1\" /><path d=\"M-21 0Q0 15 23 0\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1.6\" /><path d=\"M-5 -46H5V-32H-5Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.4\" /><circle cx=\"0\" cy=\"-31\" r=\"7\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"-31\" r=\"2.1\" fill=\"#372F34\" stroke=\"#805E4C\" stroke-width=\"0.7\"/><path d=\"M-7 -20 -30 24M8 -18 28 23\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"1.2\" />","folded":"<path d=\"m-63 -25 39 -11 37 12 41 -15 9 64 -38 14 -41 -11 -38 12Z\" fill=\"#FFF9EB\" stroke=\"#372F34\" stroke-width=\"1.7\" /><path d=\"m-24 -36 37 12 12 63 -41 -11Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m13 -24 41 -15 9 64 -38 14Z\" fill=\"#DBE7D7\" stroke=\"#326C5E\" stroke-width=\"1\" /><path d=\"M-58 -13q19 -9 36 -13q14 3 30 10t38 -8\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.8\" /><path d=\"M-58 -3q19 -9 36 -13q14 3 30 10t38 -8\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.8\" /><path d=\"M-58 7q19 -9 36 -13q14 3 30 10t38 -8\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.8\" /><path d=\"M-52 18C-41 -1 -31 7 -21 -8S-2 -11 6 1S29 19 46 -8\" fill=\"none\" stroke=\"#BD5078\" stroke-width=\"2.4\" stroke-dasharray=\"5 3\"/><circle cx=\"-52\" cy=\"18\" r=\"3.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.3\"/><circle cx=\"-21\" cy=\"-8\" r=\"3.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.3\"/><circle cx=\"6\" cy=\"1\" r=\"3.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.3\"/><circle cx=\"46\" cy=\"-8\" r=\"3.1\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.3\"/><path d=\"m31 -14 6 -8 8 6m-55 23 6 -9 8 7M-51 -13l7 2 4 -4\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"0.9\" /><circle cx=\"-45\" cy=\"-4\" r=\"0.9\" fill=\"#87B69D\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"-34\" cy=\"-7\" r=\"0.9\" fill=\"#87B69D\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"36\" cy=\"8\" r=\"0.9\" fill=\"#87B69D\" stroke=\"none\" stroke-width=\"1.2\"/><circle cx=\"41\" cy=\"5\" r=\"0.9\" fill=\"#87B69D\" stroke=\"none\" stroke-width=\"1.2\"/>","box":"<path d=\"m-56 -19 87 -12 23 14 -82 18Z\" fill=\"#C1A386\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"M-46 -26l9 -1 3 -6 21 -3 3 5 41 -6 3 49 -78 13Z\" fill=\"#87B69D\" stroke=\"#372F34\" stroke-width=\"1.2\" /><line x1=\"-38\" y1=\"-22\" x2=\"10\" y2=\"-29\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"M-39 -22l9 -1 3 -6 21 -3 3 5 41 -6 3 49 -78 13Z\" fill=\"#E6AF43\" stroke=\"#372F34\" stroke-width=\"1.2\" /><line x1=\"-31\" y1=\"-18\" x2=\"17\" y2=\"-25\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"M-48 -11l9 -1 3 -6 21 -3 3 5 41 -6 3 49 -78 13Z\" fill=\"#9CC5D5\" stroke=\"#372F34\" stroke-width=\"1.2\" /><line x1=\"-40\" y1=\"-7\" x2=\"8\" y2=\"-14\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"M-43 -4l9 -1 3 -6 21 -3 3 5 41 -6 3 49 -78 13Z\" fill=\"#F2B3C0\" stroke=\"#372F34\" stroke-width=\"1.2\" /><line x1=\"-35\" y1=\"0\" x2=\"13\" y2=\"-7\" stroke=\"#372F34\" stroke-width=\"0.7\" /><path d=\"m-56 -1 80 -13 27 9 -2 44 -83 14 -21 -13Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.7\" /><path d=\"m-56 -1 23 12 82 -15M-33 11l1 42\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"1.5\" /><path d=\"m-10 15 34 -6v12l-34 6Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m-5 17 23 -4\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1\" /><path d=\"m-51 5 14 7m-15 1 16 8m-15 -1 16 8m-13 0 13 7\" fill=\"none\" stroke=\"#F2B3C0\" stroke-width=\"0.75\" /><circle cx=\"-27\" cy=\"16\" r=\"1.1\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><circle cx=\"40\" cy=\"3\" r=\"1.1\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><circle cx=\"-26\" cy=\"43\" r=\"1.1\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><circle cx=\"40\" cy=\"31\" r=\"1.1\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/>","plant":"<path d=\"M-15 47C-7 27 -5 -7 8 -36M-7 22 19 -8M-7 12 -24 -8M0 -10 -14 -29\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"2.1\" /><path d=\"M-16 4Q-38 -13 -25 -18Q-16 -13 -16 4Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" /><path d=\"M-2 -7Q15 -31 21 -26Q16 -10 -2 -7Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" /><path d=\"M4 -26Q9 -50 18 -48Q15 -32 4 -26Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" /><path d=\"M5 7Q32 -6 31 4Q20 14 5 7Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" /><path d=\"M-8 23Q-38 12 -39 2Q-21 7 -8 23Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1.25\" />","window":"<path d=\"M-47 39V-34Q0 -65 47 -36V40Z\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1.7\" /><path d=\"M-42 33V-31Q0 -56 42 -32V33Z\" fill=\"#9CC5D5\" stroke=\"#435C78\" stroke-width=\"1.1\" /><circle cx=\"20\" cy=\"-19\" r=\"9\" fill=\"#E6AF43\" stroke=\"none\" stroke-width=\"1.2\"/><path d=\"M-42 14Q-24 0 -5 8T42 0V34H-42Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"1\" /><path d=\"M-42 23Q-17 8 5 21T42 14V34H-42Z\" fill=\"#326C5E\" stroke=\"#326C5E\" stroke-width=\"1\" /><path d=\"M-42 -3H42M0 -44V33\" fill=\"none\" stroke=\"#C4913A\" stroke-width=\"4\" /><rect x=\"-52\" y=\"36\" width=\"105\" height=\"6\" rx=\"1\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1\"/><path d=\"M-36 -17q5 -6 10 -2q6 -6 11 -1M9 -23q4 -3 7 -1\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"1.5\" /><path d=\"M-36 27q9 -8 18 -7m25 8q8 -4 16 -4\" fill=\"none\" stroke=\"#87B69D\" stroke-width=\"1.2\" /><path d=\"M-45 -29v62M44 -30v63\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.7\" />","balance":"<path d=\"M-33 44Q-21 39 -5 38L-3 -31H3L6 38Q22 39 33 44Z\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"M-50 -13Q-30 -11 0 -24Q29 -31 47 -32\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"3\" /><path d=\"M-43 -12l-16 30h32Z\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1.2\" /><path d=\"M-61 17q18 23 36 0Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1.4\" /><path d=\"M42 -31l-16 30h32Z\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1.2\" /><path d=\"M24 -2q18 23 36 0Z\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"1.4\" /><circle cx=\"0\" cy=\"-25\" r=\"5.3\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.4\"/><circle cx=\"0\" cy=\"-25\" r=\"1.7\" fill=\"#372F34\" stroke=\"none\" stroke-width=\"1.2\"/><rect x=\"-31\" y=\"41\" width=\"64\" height=\"5\" rx=\"1\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.2\"/><path d=\"M-56 19q13 11 26 0\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.8\" /><circle cx=\"-43\" cy=\"-12\" r=\"1.9\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><path d=\"M29 0q13 11 26 0\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.8\" /><circle cx=\"42\" cy=\"-31\" r=\"1.9\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.65\"/><line x1=\"-2\" y1=\"13\" x2=\"4\" y2=\"13\" stroke=\"#805E4C\" stroke-width=\"0.6\" /><line x1=\"-2\" y1=\"17\" x2=\"4\" y2=\"17\" stroke=\"#805E4C\" stroke-width=\"0.6\" /><line x1=\"-2\" y1=\"21\" x2=\"4\" y2=\"21\" stroke=\"#805E4C\" stroke-width=\"0.6\" /><line x1=\"-2\" y1=\"25\" x2=\"4\" y2=\"25\" stroke=\"#805E4C\" stroke-width=\"0.6\" /><line x1=\"-2\" y1=\"29\" x2=\"4\" y2=\"29\" stroke=\"#805E4C\" stroke-width=\"0.6\" />","lamp":"<path d=\"M-23 39Q-11 34 1 33V-4H5V33Q20 34 28 39Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"M-31 -1 -15 -38Q2 -44 18 -36L35 -1Q1 7 -31 -1Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.9\" /><path d=\"M-20 0 -10 -35M-2 3V-38M18 1 10 -36\" fill=\"none\" stroke=\"#F2B3C0\" stroke-width=\"1.1\" /><path d=\"M21 1V18\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1\" /><circle cx=\"21\" cy=\"20\" r=\"2.3\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\"/><path d=\"M-25 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M-13 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M-1 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M11 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M23 -3l3 1\" fill=\"none\" stroke=\"#E6AF43\" stroke-width=\"0.9\" /><path d=\"M-17 38q15 -4 33 0\" fill=\"none\" stroke=\"#F3E5C9\" stroke-width=\"0.85\" />","envelope":"<path d=\"m-53 -24 103 -5 3 59 -105 7Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.6\" /><path d=\"m-53 -24 54 34 49 -39M-52 37l38 -32m67 25L15 3\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"1.35\" /><circle cx=\"0\" cy=\"9\" r=\"8.4\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.5\"/><path d=\"m-3 12 3 -9 4 8m-6 -1 4 0\" fill=\"none\" stroke=\"#F2B3C0\" stroke-width=\"1.1\" /><path d=\"m18 -21 18 -1 1 13 -18 1Z\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.7\" /><path d=\"M21 -17q5 -3 12 -1\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"0.55\" /><path d=\"M21 -14q5 -3 12 -1\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"0.55\" /><path d=\"M21 -11q5 -3 12 -1\" fill=\"none\" stroke=\"#326C5E\" stroke-width=\"0.55\" /><path d=\"M-44 -14l11 7m-11 -2 6 4\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.8\" />","metronome":"<path d=\"m-34 40 20 -81 25 -2 25 83Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.8\" /><path d=\"m-22 28 14 -60 12 -1 18 61Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.1\" /><path d=\"M-14 23 19 -30\" fill=\"none\" stroke=\"#372F34\" stroke-width=\"2\" /><g transform=\"translate(8 -14) rotate(-58) scale(1)\"><rect x=\"-4\" y=\"-3\" width=\"9\" height=\"6\" rx=\"1.5\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1\"/></g><rect x=\"-37\" y=\"38\" width=\"76\" height=\"7\" rx=\"2\" fill=\"#C4913A\" stroke=\"#805E4C\" stroke-width=\"1\"/><line x1=\"-5\" y1=\"-24\" x2=\"3\" y2=\"-24\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"-18\" x2=\"3\" y2=\"-18\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"-12\" x2=\"3\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"-6\" x2=\"3\" y2=\"-6\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"0\" x2=\"3\" y2=\"0\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"6\" x2=\"3\" y2=\"6\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"12\" x2=\"3\" y2=\"12\" stroke=\"#805E4C\" stroke-width=\"0.75\" /><line x1=\"-5\" y1=\"18\" x2=\"3\" y2=\"18\" stroke=\"#805E4C\" stroke-width=\"0.75\" />","slider":"<rect x=\"-56\" y=\"-17\" width=\"111\" height=\"34\" rx=\"2\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"1.6\"/><rect x=\"-53\" y=\"-5\" width=\"106\" height=\"10\" rx=\"0\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"0.8\"/><line x1=\"-51\" y1=\"-14\" x2=\"-51\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-51\" y1=\"13\" x2=\"-51\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-49\" y1=\"-14\" x2=\"-49\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-49\" y1=\"13\" x2=\"-49\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-47\" y1=\"-14\" x2=\"-47\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-47\" y1=\"13\" x2=\"-47\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-45\" y1=\"-14\" x2=\"-45\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-45\" y1=\"13\" x2=\"-45\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-43\" y1=\"-14\" x2=\"-43\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-43\" y1=\"13\" x2=\"-43\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-41\" y1=\"-14\" x2=\"-41\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-41\" y1=\"13\" x2=\"-41\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-39\" y1=\"-14\" x2=\"-39\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-39\" y1=\"13\" x2=\"-39\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-37\" y1=\"-14\" x2=\"-37\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-37\" y1=\"13\" x2=\"-37\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-35\" y1=\"-14\" x2=\"-35\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-35\" y1=\"13\" x2=\"-35\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-33\" y1=\"-14\" x2=\"-33\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-33\" y1=\"13\" x2=\"-33\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-31\" y1=\"-14\" x2=\"-31\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-31\" y1=\"13\" x2=\"-31\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-29\" y1=\"-14\" x2=\"-29\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-29\" y1=\"13\" x2=\"-29\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-27\" y1=\"-14\" x2=\"-27\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-27\" y1=\"13\" x2=\"-27\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-25\" y1=\"-14\" x2=\"-25\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-25\" y1=\"13\" x2=\"-25\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-23\" y1=\"-14\" x2=\"-23\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-23\" y1=\"13\" x2=\"-23\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-21\" y1=\"-14\" x2=\"-21\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-21\" y1=\"13\" x2=\"-21\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-19\" y1=\"-14\" x2=\"-19\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-19\" y1=\"13\" x2=\"-19\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-17\" y1=\"-14\" x2=\"-17\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-17\" y1=\"13\" x2=\"-17\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-15\" y1=\"-14\" x2=\"-15\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-15\" y1=\"13\" x2=\"-15\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-13\" y1=\"-14\" x2=\"-13\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-13\" y1=\"13\" x2=\"-13\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-11\" y1=\"-14\" x2=\"-11\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-11\" y1=\"13\" x2=\"-11\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-9\" y1=\"-14\" x2=\"-9\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-9\" y1=\"13\" x2=\"-9\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-7\" y1=\"-14\" x2=\"-7\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-7\" y1=\"13\" x2=\"-7\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-5\" y1=\"-14\" x2=\"-5\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-5\" y1=\"13\" x2=\"-5\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-3\" y1=\"-14\" x2=\"-3\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-3\" y1=\"13\" x2=\"-3\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-1\" y1=\"-14\" x2=\"-1\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"-1\" y1=\"13\" x2=\"-1\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"1\" y1=\"-14\" x2=\"1\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"1\" y1=\"13\" x2=\"1\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"3\" y1=\"-14\" x2=\"3\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"3\" y1=\"13\" x2=\"3\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"5\" y1=\"-14\" x2=\"5\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"5\" y1=\"13\" x2=\"5\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"7\" y1=\"-14\" x2=\"7\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"7\" y1=\"13\" x2=\"7\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"9\" y1=\"-14\" x2=\"9\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"9\" y1=\"13\" x2=\"9\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"11\" y1=\"-14\" x2=\"11\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"11\" y1=\"13\" x2=\"11\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"13\" y1=\"-14\" x2=\"13\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"13\" y1=\"13\" x2=\"13\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"15\" y1=\"-14\" x2=\"15\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"15\" y1=\"13\" x2=\"15\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"17\" y1=\"-14\" x2=\"17\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"17\" y1=\"13\" x2=\"17\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"19\" y1=\"-14\" x2=\"19\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"19\" y1=\"13\" x2=\"19\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"21\" y1=\"-14\" x2=\"21\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"21\" y1=\"13\" x2=\"21\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"23\" y1=\"-14\" x2=\"23\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"23\" y1=\"13\" x2=\"23\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"25\" y1=\"-14\" x2=\"25\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"25\" y1=\"13\" x2=\"25\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"27\" y1=\"-14\" x2=\"27\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"27\" y1=\"13\" x2=\"27\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"29\" y1=\"-14\" x2=\"29\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"29\" y1=\"13\" x2=\"29\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"31\" y1=\"-14\" x2=\"31\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"31\" y1=\"13\" x2=\"31\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"33\" y1=\"-14\" x2=\"33\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"33\" y1=\"13\" x2=\"33\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"35\" y1=\"-14\" x2=\"35\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"35\" y1=\"13\" x2=\"35\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"37\" y1=\"-14\" x2=\"37\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"37\" y1=\"13\" x2=\"37\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"39\" y1=\"-14\" x2=\"39\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"39\" y1=\"13\" x2=\"39\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"41\" y1=\"-14\" x2=\"41\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"41\" y1=\"13\" x2=\"41\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"43\" y1=\"-14\" x2=\"43\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"43\" y1=\"13\" x2=\"43\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"45\" y1=\"-14\" x2=\"45\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"45\" y1=\"13\" x2=\"45\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"47\" y1=\"-14\" x2=\"47\" y2=\"-12\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"47\" y1=\"13\" x2=\"47\" y2=\"11\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"49\" y1=\"-14\" x2=\"49\" y2=\"-9\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><line x1=\"49\" y1=\"13\" x2=\"49\" y2=\"8\" stroke=\"#805E4C\" stroke-width=\"0.65\" /><rect x=\"-2\" y=\"-22\" width=\"19\" height=\"43\" rx=\"1\" fill=\"#9CC5D5\" stroke=\"#435C78\" stroke-width=\"1\"/><line x1=\"8\" y1=\"-19\" x2=\"8\" y2=\"19\" stroke=\"#78354D\" stroke-width=\"1.25\" />","lens":"<path d=\"m20 17 29 31q4 6 -1 10q-4 3 -9 -2L12 24Z\" fill=\"#E6AF43\" stroke=\"#805E4C\" stroke-width=\"1.6\" /><circle cx=\"-5\" cy=\"-5\" r=\"35\" fill=\"#435C78\" stroke=\"#372F34\" stroke-width=\"1.6\"/><circle cx=\"-5\" cy=\"-5\" r=\"31\" fill=\"#9CC5D5\" stroke=\"#E6AF43\" stroke-width=\"1.6\"/><path d=\"M-29 -10Q-26 -28 -13 -29M-25 -2q1 -7 2 -8\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"2.7\" /><path d=\"M-22 10Q-10 -16 -1 -4T19 -10\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"2.1\" /><line x1=\"-23\" y1=\"16\" x2=\"16\" y2=\"12\" stroke=\"#435C78\" stroke-width=\"0.9\" /><circle cx=\"0\" cy=\"-3\" r=\"2.3\" fill=\"#E6AF43\" stroke=\"#78354D\" stroke-width=\"0.9\"/><path d=\"M-30 2q4 11 10 14m-3 -36 6 -3\" fill=\"none\" stroke=\"#FFF9EB\" stroke-width=\"0.8\" /><line x1=\"32\" y1=\"38\" x2=\"35\" y2=\"36\" stroke=\"#805E4C\" stroke-width=\"0.7\" /><line x1=\"34.5\" y1=\"40.8\" x2=\"37.5\" y2=\"38.8\" stroke=\"#805E4C\" stroke-width=\"0.7\" /><line x1=\"37\" y1=\"43.6\" x2=\"40\" y2=\"41.6\" stroke=\"#805E4C\" stroke-width=\"0.7\" /><line x1=\"39.5\" y1=\"46.4\" x2=\"42.5\" y2=\"44.4\" stroke=\"#805E4C\" stroke-width=\"0.7\" /><line x1=\"42\" y1=\"49.2\" x2=\"45\" y2=\"47.2\" stroke=\"#805E4C\" stroke-width=\"0.7\" />","chart":"<path d=\"M-51 -35 48 -32 51 35 -48 37Z\" fill=\"#FFF9EB\" stroke=\"#805E4C\" stroke-width=\"1.5\" /><path d=\"M-40 -22v45l78 -2\" fill=\"none\" stroke=\"#435C78\" stroke-width=\"1\" /><path d=\"M-39 -13l78 -1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\" stroke-dasharray=\"2 3\"/><path d=\"M-39 0l78 -1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\" stroke-dasharray=\"2 3\"/><path d=\"M-39 12l78 -1\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.65\" stroke-dasharray=\"2 3\"/><rect x=\"-33\" y=\"1\" width=\"4\" height=\"19\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"-28\" y=\"6\" width=\"4\" height=\"14\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><rect x=\"-19\" y=\"-11\" width=\"4\" height=\"31\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"-14\" y=\"-6\" width=\"4\" height=\"26\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><rect x=\"-5\" y=\"6\" width=\"4\" height=\"14\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"0\" y=\"-2\" width=\"4\" height=\"22\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><rect x=\"9\" y=\"-9\" width=\"4\" height=\"29\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"14\" y=\"-17\" width=\"4\" height=\"37\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><rect x=\"23\" y=\"-4\" width=\"4\" height=\"24\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.6\"/><rect x=\"28\" y=\"2\" width=\"4\" height=\"18\" rx=\"0\" fill=\"#87B69D\" stroke=\"#326C5E\" stroke-width=\"0.6\"/><path d=\"M-38 -29l20 -1m5 1 9 -1\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"1.05\" /><line x1=\"-26\" y1=\"24\" x2=\"-26\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" /><line x1=\"-12\" y1=\"24\" x2=\"-12\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" /><line x1=\"2\" y1=\"24\" x2=\"2\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" /><line x1=\"16\" y1=\"24\" x2=\"16\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" /><line x1=\"30\" y1=\"24\" x2=\"30\" y2=\"26\" stroke=\"#435C78\" stroke-width=\"0.7\" />","calendar":"<path d=\"M-40 -31 44 -33 52 38 -37 41Z\" fill=\"#805E4C\" stroke=\"#372F34\" stroke-width=\"1.6\" /><path d=\"M-45 -33 40 -35 47 33 -40 37Z\" fill=\"#FFF9EB\" stroke=\"#78354D\" stroke-width=\"1.6\" /><path d=\"M-45 -33 40 -35 42 -19 -43 -16Z\" fill=\"#BD5078\" stroke=\"#78354D\" stroke-width=\"1.2\" /><path d=\"M-29 -26q-4 -13 2 -14q6 -1 3 12\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><path d=\"M-11 -26q-4 -13 2 -14q6 -1 3 12\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><path d=\"M8 -26q-4 -13 2 -14q6 -1 3 12\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><path d=\"M25 -26q-4 -13 2 -14q6 -1 3 12\" fill=\"none\" stroke=\"#805E4C\" stroke-width=\"2\" /><rect x=\"-27\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-14\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-1\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"12\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.5\"/><rect x=\"25\" y=\"-7\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-27\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-14\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-1\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"12\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.5\"/><rect x=\"25\" y=\"3\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-27\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-14\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"-1\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><rect x=\"12\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F2B3C0\" stroke=\"#78354D\" stroke-width=\"0.5\"/><rect x=\"25\" y=\"13\" width=\"4.5\" height=\"3.5\" rx=\"0\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.5\"/><path d=\"m23 31 22 -1 -1 -15Z\" fill=\"#F3E5C9\" stroke=\"#805E4C\" stroke-width=\"0.85\" /><circle cx=\"15\" cy=\"5\" r=\"5.6\" fill=\"none\" stroke=\"#78354D\" stroke-width=\"0.85\"/><path d=\"m-39 29 47 -2m-45 6 56 -3\" fill=\"none\" stroke=\"#C1A386\" stroke-width=\"0.7\" />"};
const subjects={"inbox":["box","note","pen"],"morning":["window","folio","plant"],"projection":["protractor","note","pen"],"batch":["tray","ruler","note"],"split":["folded","compass","ruler"],"objectives":["folio","calendar","pen"],"energy":["balance","plant","glass"],"protect":["dial","compass","plant"],"replan":["junction","dial","pen"],"focus":["glass","folio","lens"],"shutdown":["envelope","lamp","plant"],"review":["chart","slider","lens"],"exam":["calendar","metronome","folio"]};

const dayNames=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const dayLong=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const studies=[
 {name:'Prove continuity',path:'Real Analysis',mins:25},
 {name:'Read topology notes',path:'Topology',mins:25},
 {name:'Sketch a proof',path:'Topology',mins:50}
];
const studyWeek=[
 ["warmup",0,530,555,"Review continuity proofs","Real Analysis"],
 ["seminar",0,600,660,"Topology seminar","Topology"],
 ["lunch",0,720,765,"Lunch break","Personal"],
 ["analysis",0,900,950,"Solve analysis problems","Real Analysis"],
 ["recall",0,1020,1045,"Recall key definitions","Topology"],
 ["matrix",1,575,625,"Matrix factorization","Linear Algebra"],
 ["notes",1,690,730,"Read topology notes","Topology"],
 ["other",1,900,960,"Other commitment","Personal"],
 ["meeting",1,915,960,"Project meeting","Personal"],
 ["library",2,555,605,"Library study group","Real Analysis"],
 ["eigen",2,780,830,"Work on eigenvectors","Linear Algebra"],
 ["walk",2,960,990,"Walk with Mira","Personal"],
 ["problem",3,570,620,"Prove continuity","Real Analysis"],
 ["office",3,850,895,"Office hours","Topology"],
 ["draft",3,1020,1050,"Draft proof outline","Real Analysis"],
 ["map",4,585,635,"Sketch a proof","Topology"],
 ["set",4,810,860,"Problem set review","Linear Algebra"],
 ["coffee",5,660,700,"Coffee with Nia","Personal"],
 ["review",6,960,985,"Weekly recall","Real Analysis"]
].map(([id,day,from,to,name,path])=>({id,day,from,to,name,path,kind:path}));
const fixed=studyWeek.filter(e=>e.day===0);
const openings=[
 {name:'Early study',from:480,to:530,day:0},
 {name:'Before lunch',from:670,to:695,day:0},
 {name:'After analysis',from:970,to:1020,day:0}
];
const batchTasks=[['Read the definition',15],['Prove the first implication',25],['Check the boundary case',20],['Draft an alternative proof',30]];
const splitPlans=[
 {name:'Even pair',detail:'Two one-hour sessions',parts:[[1,780,60],[3,660,60]]},
 {name:'Short start',detail:'Set up Tuesday, finish Wednesday',parts:[[1,780,45],[2,615,75]]},
 {name:'Long first session',detail:'Do the longer proof first',parts:[[1,780,75],[3,660,45]]}
];
const focusDays=[0,2,3,4];
const energyTasks=[['Review theorem cards','Real Analysis',25,2],['Prove compactness','Topology',50,3],['File reading notes','Study admin',15,1]];
const reslots=[{name:'Finish today',day:0,from:970,to:1000},{name:'Resume tomorrow',day:1,from:750,to:780}];
const finishSteps=['State the hypothesis','Choose an ε–δ bound','Complete the proof'];
const outcomes=['Tomorrow','Inbox','Completed'];
const reviewRows=[['Prove continuity','Real Analysis',25,35],['Solve analysis problems','Real Analysis',50,45],['Read topology notes','Topology',25,25],['Sketch a proof','Topology',50,null]];
const examPlans=[
 {name:'Spaced practice',events:[['Set up the definitions',0,790,25],['Recall without notes',2,995,25],['Timed rehearsal',3,660,50]]},
 {name:'Late-week practice',events:[['Set up the definitions',3,540,25],['Recall without notes',3,735,25],['Timed rehearsal',4,510,50]]}
];

const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const span=(a,b)=>clock(a)+'–'+clock(b);
const minutes=m=>m<60?m+' min':(Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''));
const date=(d,full=false)=>(full?dayLong:dayNames)[d]+' '+(9+d)+' Nov';
const sum=arr=>arr.reduce((a,b)=>a+b,0);
const counted=(n,word)=>n+' '+word+(n===1?'':'s');
const mark=(text,tone='muted')=>'<span class="p10-mark p10-'+tone+'">'+esc(text)+'</span>';
const note=(text,tone='')=>'<p class="p10-note '+(tone?'p10-'+tone:'')+'">'+esc(text)+'</p>';
const eyebrow=text=>'<div class="p10-label">'+esc(text)+'</div>';
const h=(text,n=3)=>'<h'+n+' class="p10-title">'+esc(text)+'</h'+n+'>';
const small=t=>'<span class="p10-meta">'+esc(t)+'</span>';
const row=(lead,text,aside='',tone='')=>'<div class="p10-row '+tone+'"><div class="p10-lead">'+lead+'</div><div class="p10-grow">'+text+'</div><div class="p10-aside">'+aside+'</div></div>';
const label=(title,sub='')=>'<strong>'+esc(title)+'</strong>'+(sub?'<small>'+esc(sub)+'</small>':'');
const stack=(...items)=>{const content=items.filter(Boolean);return content.length>1?'<div class="p10-stack">'+content.join('')+'</div>':content[0]||'';};
const actions=(...items)=>'<div class="p10-actions">'+items.filter(Boolean).join('')+'</div>';
const pair=(a,b)=>'<div class="p10-compare">'+a+b+'</div>';
const indicator=(val,max,tone='berry')=>'<div class="p10-meter p10-'+tone+'" aria-hidden="true"><i style="width:'+Math.max(0,Math.min(100,val/max*100)).toFixed(2)+'%"></i></div>';
const keyValue=(key,value)=>'<div class="p10-kv"><span>'+esc(key)+'</span><b>'+esc(value)+'</b></div>';
const stat=(value,title,sub='')=>'<div class="p10-stat"><strong>'+esc(value)+'</strong><span>'+esc(title)+'</span>'+(sub?small(sub):'')+'</div>';
function button(text,act,val='',kind='secondary',enabled=true,opts=''){
 return '<button class="lc-button is-'+kind+' p10-btn" type="button" data-p-action="'+act+'" data-p-value="'+esc(val)+'" '+(enabled?'':'disabled ') +opts+'>'+esc(text)+'</button>';
}
function table(headers,rows){
 return '<div class="p10-table-scroll"><table class="p10-table"><thead><tr>'+headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,j)=>(j===0?'<th scope="row">':'<td>')+c+(j===0?'</th>':'</td>')).join('')+'</tr>').join('')+'</tbody></table></div>';
}
function agenda(rows){
 return '<div class="p10-agenda">'+rows.map(r=>'<div class="p10-time-row p10-'+(r.tone||'fixed')+'"><span class="p10-time">'+esc(r.at)+'</span><span class="p10-spine"><i></i></span><div>'+label(r.title,r.detail||'')+(r.action?actions(r.action):'')+'</div></div>').join('')+'</div>';
}
function bands(parts,caption=''){
 const total=sum(parts.map(p=>p[1]))||1;
 return '<div class="p10-band" aria-hidden="true">'+parts.map((p,i)=>'<i class="p10-band-'+(i%5)+'" style="width:'+fnum(p[1]/total*100)+'%"></i>').join('')+'</div><div class="p10-legend">'+parts.map((p,i)=>'<span><i class="p10-band-'+i%5+'"></i>'+esc(p[0])+' · '+esc(minutes(p[1]))+'</span>').join('')+'</div>'+(caption?note(caption):'');
}
function fnum(n){return Number.isFinite(n)?n.toFixed(2):'0';}
function calendarLine(items,start=480,end=1050,foldLegend=false){
 const ticks=[start];
 for(let t=Math.ceil((start+1)/120)*120;t<end;t+=120)if(end-t>42)ticks.push(t);
 ticks.push(end);
 const position=t=>fnum((t-start)/(end-start)*100)+'%';
 const scale='<div class="p10-axis">'+ticks.map(t=>'<span style="left:'+position(t)+'">'+clock(t)+'</span>').join('')+'</div>';
 const track='<div class="p10-track">'+ticks.slice(1,-1).map(t=>'<i class="p10-axis-tick" style="left:'+position(t)+'" aria-hidden="true"></i>').join('')+items.map(e=>'<span class="p10-block p10-'+(e.tone||'fixed')+'" style="left:'+position(e.from)+';width:'+fnum((e.to-e.from)/(end-start)*100)+'%" title="'+esc(e.name+' · '+span(e.from,e.to))+'"></span>').join('')+'</div>';
 const legend='<div class="p10-legend">'+items.map(e=>'<span><i class="p10-dot p10-'+(e.tone||'fixed')+'"></i>'+esc(e.name)+' · '+esc(span(e.from,e.to))+'</span>').join('')+'</div>';
 return '<div class="p10-ruler">'+scale+track+(foldLegend?'<details class="p10-ruler-key"><summary>Intervals on the ruler <b>'+items.length+'</b></summary>'+legend+'</details>':legend)+'</div>';
}
function weekGrid(days,act,selected=-1){
 return '<div class="p10-week" role="group" aria-label="Week of 9 to 15 November" tabindex="0">'+days.map((d,i)=>{
  const tag=act?'button':'div';const attrs=act?' type="button" data-p-action="'+act+'" data-p-value="'+i+'" aria-pressed="'+(selected===i)+'"':'';
  return '<'+tag+attrs+' class="p10-day'+(selected===i?' is-picked':'')+(i>=5?' is-weekend':'')+'"><span>'+dayNames[i]+'</span><b>'+(9+i)+'</b><div>'+d+'</div></'+tag+'>';
 }).join('')+'</div>';
}
function steps(names,current){
 return '<ol class="p10-stage">'+names.map((n,i)=>'<li class="'+(i===current?'is-now':i<current?'is-done':'')+'"><span>'+(i<current?'✓':i+1)+'</span>'+esc(n)+'</li>').join('')+'</ol>';
}
function sessionPrompt(text,detail,top=''){
 return '<div class="p10-prompt">'+(top?eyebrow(top):'')+h(text,2)+note(detail)+'</div>';
}
function initial(id){
 return ({15:{task:0,opening:0,allocated:{}},16:{chosen:[0,1],step:0,first:0,saved:false},17:{slot:0,pinned:-1},18:{included:[0,1],reserved:false},19:{plan:0,saved:-1},20:{days:[30,60,0,30,30,0,0],day:2},21:{included:[],budget:8},22:{target:180,saved:0,locked:[]},23:{slot:0,saved:-1},24:{duration:25,left:1500,started:0,complete:false,checks:[]},25:{item:0,results:{},closed:false},26:{row:0,sort:'task',saved:{}},27:{plan:0,saved:-1}})[id];
}
function ensure(ctx,id){
 if(!ctx.state.p10)ctx.state.p10=initial(id);
 return ctx.state.p10;
}
function snapshot(a){return JSON.parse(JSON.stringify(a));}
function change(ctx,fn,text,undo=true){
 const state=ctx.state.p10,prev=snapshot(state);fn(state);ctx.redraw();
 if(text)ctx.notify(text,undo?()=>{ctx.state.p10=prev;ctx.redraw();}:undefined);
}
function toggle(items,k){return items.includes(k)?items.filter(n=>n!==k):items.concat(k);}
function art(k,v){
 const names=subjects[k], a=objects[names[0]],b=objects[names[1]],c=objects[names[2]];
 const g=(frag,x,y,s,rot)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+s+')">'+frag+'</g>';
 const shadow='<ellipse cx="163" cy="130" rx="97" ry="6" fill="#D9C4AD"/>';
 const disc='<circle cx="171" cy="62" r="45" fill="#F2DFC3"/>';
 const map=[
  ()=>shadow+disc+g(b,206,89,.82,9)+g(a,123,81,1.08,-9)+g(c,230,110,.57,-13),
  ()=>'<circle cx="124" cy="69" r="53" fill="#E7DCDB"/>'+shadow+g(c,91,96,.68,-23)+g(a,155,76,1.12,4)+g(b,228,101,.72,-5),
  ()=>'<rect x="76" y="19" width="167" height="111" fill="#F1E6D5" stroke="#C1A386"/><rect x="82" y="25" width="155" height="99" fill="none" stroke="#C1A386" stroke-width=".6"/>'+g(b,113,99,.71,-12)+g(c,217,55,.66,17)+g(a,163,75,.95,-4),
  ()=>shadow+'<path d="M55 116Q85 48 152 47T248 20" fill="none" stroke="#C4913A" stroke-dasharray="2 5"/>'+g(b,211,76,.88,7)+g(c,86,106,.56,15)+g(a,142,80,1.03,-12),
  ()=>'<circle cx="153" cy="75" r="61" fill="#F3E9D4" stroke="#C1A386"/><circle cx="153" cy="75" r="55" fill="none" stroke="#C1A386" stroke-width=".7"/>'+g(b,211,101,.64,-11)+g(a,151,76,1.01,0)+g(c,86,110,.51,12)
 ];
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="34 0 250 152" width="250" height="152" focusable="false" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+map[v]()+'</svg>';
}

function remainingNow(s){if(s.complete)return 0;if(!s.started)return s.left;return Math.max(0,s.left-Math.floor((Date.now()-s.started)/1000));}

function timeText(seconds){return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}

function scatter(s){
 const X=m=>28+m*3.15,Y=m=>200-m*2.93;
 const dots=reviewRows.map(([name,subject,planned,actual],i)=>{
  if(actual===null)return '';
  const value=esc(name+' · '+planned+' planned minutes, '+actual+' recorded minutes'),chosen=s.row===i;
  return '<g class="p10-plot-point" role="button" tabindex="0" data-p-action="review-row" data-p-value="'+i+'" aria-pressed="'+chosen+'" aria-label="'+value+'" transform="translate('+X(planned)+' '+Y(actual)+')"><title>'+value+'</title><circle r="12" fill="transparent"/><circle class="p10-visible-point" r="'+(chosen?7:5)+'" fill="'+(chosen?'var(--lc-accent)':'var(--lc-sage)')+'" stroke="var(--lc-surface)" stroke-width="2"/></g>';
 }).join('');
 return '<figure class="p10-scatter"><svg role="group" aria-label="Select a plotted task to compare its recorded and planned minutes" viewBox="0 0 246 220"><path d="M28 24V200H221" fill="none" stroke="var(--lc-muted)"/>'+[0,15,30,45,60].map(t=>'<g><path d="M28 '+Y(t)+'H217" fill="none" stroke="var(--lc-line)" stroke-dasharray="2 4"/><text x="20" y="'+(Y(t)+3)+'" text-anchor="end">'+t+'</text><text x="'+X(t)+'" y="215" text-anchor="middle">'+t+'</text></g>').join('')+'<path d="M28 200 217 24.2" fill="none" stroke="var(--lc-accent-ink)" stroke-dasharray="4 4"/>'+dots+'</svg><figcaption>Horizontal · planned minutes<br>Vertical · recorded minutes</figcaption></figure>';
}

/* Product-level headings, shared evidence marks, and task-specific calendar work surfaces. */
const productTitles={
 15:['Study inbox','Find a study opening','Inbox by subject','Plan a study task','Monday’s open time'],
 16:['Plan Monday','Monday planning sheet','Sketch the day','Monday study budget','Choose a first move'],
 17:['Preview a working session','Find a place for the proof','Review a calendar change','Today’s study playlist','Working-session record'],
 18:['Compactness workshop','Account for the hour','Build a study sequence','Workshop notebook','Fill the study hour'],
 19:['Divide the problem set','Place sessions across the week','Compare two study plans','Eigenvectors problem set','Choose a session pair'],
 20:['Allocate the study week','Weekly study account','Understand compactness','Balance study by day','Find the next study day'],
 21:['Monday effort budget','Energy through the day','Choose work by effort','Personal effort allowance','Study and recovery'],
 22:['Protect study time','Weekly focus rule','Focus reservations','Weekly focus target','Review the focus rule'],
 23:['Repair Monday’s plan','Choose a recovery window','Return to the proof','Review the recovery plan','Find 30 minutes'],
 24:['Focus on Real Analysis','Continuity problem sheet','Time left in this interval','At the reading stand','Study session record'],
 25:['Close Monday','Evening task ledger','Prepare Tuesday','Finish the day','Monday study log'],
 26:['Estimate and record','Study timing ledger','Review a study estimate','Calibrate study estimates','Weekly study review'],
 27:['Plan the practice week','Count back from Friday','Real Analysis exam','Compare study cadences','Route to the exam']
};
const productDescriptions={
 15:'Schedule work from Real Analysis and Topology around Monday’s commitments.',
 16:'Set a two-hour study allowance around the fixed 15:00 analysis session.',
 17:'Preview a 25-minute proof session, then pin it to the study calendar.',
 18:'Tue 10 Nov · 10:25–11:25 · Real Analysis · CP4 Compactness',
 19:'Reserve two hours for the Linear Algebra problem set before Thursday evening.',
 20:'Real Analysis · CP4 Compactness · 4 h weekly objective',
 21:'Compare self-rated effort with the available time in Monday’s plan.',
 22:'Reserve uninterrupted study sessions within the week of 9 November.',
 23:'A 15:20 check-in interrupted a 50-minute working session.',
 24:'Solve analysis problems · Real Analysis · 15:00–15:50 working session',
 25:'Give each unfinished study task a place before closing Monday.',
 26:'Week of 2–8 November · Real Analysis and Topology',
 27:'Real Analysis exam · Friday 13 November · 14:30–16:00'
};
function mastRender(id,k,v,dateLabel){
 const title=productTitles[id][v], sub=productDescriptions[id];
 return '<header class="p10-mast"><div class="p10-mast-copy">'+eyebrow(dateLabel)+'<h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div><div class="p10-mast-art" aria-hidden="true">'+art(k,v)+'</div></header>';
}
function bench(title,stamp,body,extra=''){
 return '<section class="p10-bench"><header class="p10-bench-head"><div>'+h(title)+'</div>'+ (stamp?'<span>'+esc(stamp)+'</span>':'')+'</header><div class="p10-bench-inner">'+body+'</div>'+extra+'</section>';
}
function moduleFoot(a,b=''){
 return '<footer class="p10-module-foot"><div>'+a+'</div>'+(b?'<div>'+b+'</div>':'')+'</footer>';
}
function plateSummary(key,value,detail=''){
 return '<div class="p10-summary-cell">'+eyebrow(key)+'<b>'+esc(value)+'</b>'+(detail?small(detail):'')+'</div>';
}
function summaryRow(items){return '<div class="p10-summary-row">'+items.map(x=>plateSummary(...x)).join('')+'</div>';}
function choiceTiles(items,act,active){
 return '<div class="p10-tiles">'+items.map((o,i)=>'<button type="button" class="p10-tile '+((o.value??i)===active?'is-picked':'')+'" data-p-action="'+act+'" data-p-value="'+(o.value??i)+'" aria-pressed="'+((o.value??i)===active)+'" '+(o.disabled?'disabled':'')+'>'+eyebrow(o.label)+'<b>'+esc(o.title)+'</b>'+small(o.detail)+(o.tail?'<span>'+esc(o.tail)+'</span>':'')+'</button>').join('')+'</div>';
}
function tagButtons(items,act,active){
 return '<div class="p10-pills">'+items.map((q,i)=>button(q,act,i,i===active?'primary':'secondary',true,'aria-pressed="'+(i===active)+'"')).join('')+'</div>';
}
function dateCard(d,t,m,type='Study'){
 return '<div class="p10-date-card"><div><span>'+dayNames[d]+'</span><b>'+(9+d)+'</b></div><section>'+eyebrow(type)+label(span(t,t+m),minutes(m)+' · November 2026')+'</section></div>';
}
function sourceInk(k){return '<span class="p10-stamp p10-stamp-'+k.toLowerCase().replace(/[^a-z]+/g,'-')+'" aria-hidden="true">'+({'Real Analysis':'ε','Topology':'τ','Linear Algebra':'λ','Study admin':'✧'}[k]||'∴')+'</span>';}
function inboxPairs(s){return studies.map((q,i)=>({q,i})).filter(o=>s.allocated[o.i]===undefined);}
function placements(s){
 return Object.entries(s.allocated).map(([task,record])=>{
  const i=Number(task),base=typeof record==='number'?record:record.base;
  const from=typeof record==='number'?openings[base].from:record.from;
  return {i,base,from,to:from+studies[i].mins,name:studies[i].name,tone:'study'};
 }).sort((a,b)=>a.from-b.from);
}
function availableGaps(s){
 const booked=placements(s),gaps=[];
 openings.forEach((base,baseIndex)=>{
  let cursor=base.from;
  function add(to){
   if(cursor>=to)return;
   gaps.push({base:baseIndex,key:baseIndex+openings.length*(cursor-base.from),name:base.name,from:cursor,to,tone:'ghost'});
  }
  for(const event of booked.filter(q=>q.base===baseIndex)){
   add(event.from);cursor=Math.max(cursor,event.to);
  }
  add(base.to);
 });
 return gaps;
}
function selectedGap(s){return availableGaps(s).find(g=>g.key===s.opening);}
function fitsTask(g,i){return !!g&&g.to-g.from>=studies[i].mins;}
function selectNextGap(s,i){
 const gaps=availableGaps(s),retained=gaps.find(g=>g.key===s.opening&&fitsTask(g,i));
 s.opening=(retained||gaps.find(g=>fitsTask(g,i))||gaps[0])?.key??-1;
}
function inboxFoot(s){
 const g=selectedGap(s),possible=fitsTask(g,s.task)&&s.allocated[s.task]===undefined;
 return moduleFoot(label(possible?span(g.from,g.from+studies[s.task].mins):'No suitable opening selected',possible?studies[s.task].name+' · Study calendar':'Choose a longer interval or release a placement.'),button('Place task','place','','primary',possible));
}
function placedTray(s){
 const list=placements(s);
 if(!list.length)return '';
 return '<details class="p10-disclosure"><summary>Scheduled from inbox <b>'+list.length+'</b></summary><div>'+list.map(p=>row(mark(clock(p.from),'berry'),label(p.name,span(p.from,p.to)+' · '+studies[p.i].path),button('Release','release-task',p.i,'quiet'))).join('')+'</div></details>';
}
function selectInboxTasks(s){
 return '<div class="p10-task-strip">'+inboxPairs(s).map(({q,i})=>'<button type="button" draggable="true" data-p-drag="'+i+'" data-p-action="task" data-p-value="'+i+'" class="p10-task-token '+(s.task===i?'is-picked':'')+'" aria-pressed="'+(s.task===i)+'">'+sourceInk(q.path)+'<span>'+label(q.name,q.path)+'</span><b data-p-grab title="Drag into an opening">'+q.mins+'m</b></button>').join('')+'</div>';
}
function fullDay(s){
 const ordered=fixed.map(o=>({...o,type:'fixed'})).concat(availableGaps(s).map(o=>({...o,type:'open'})),placements(s).map(o=>({...o,type:'study'}))).sort((a,b)=>a.from-b.from);
 return '<div class="p10-day-register">'+ordered.map(o=>{
  if(o.type==='fixed')return '<div class="p10-day-entry p10-entry-fixed"><time>'+clock(o.from)+'</time><i></i><div>'+label(o.name,o.kind+' · '+span(o.from,o.to))+'</div>'+mark('Fixed')+'</div>';
  if(o.type==='study')return '<div class="p10-day-entry p10-entry-study"><time>'+clock(o.from)+'</time><i></i><div>'+label(o.name,span(o.from,o.to)+' · '+studies[o.i].path)+'</div>'+button('Release','release-task',o.i,'quiet')+'</div>';
  if(s.allocated[s.task]!==undefined)return '<div class="p10-day-entry p10-entry-open"><time>'+clock(o.from)+'</time><i></i><span>'+label('Still available',span(o.from,o.to))+'</span><b>'+minutes(o.to-o.from)+'</b></div>';
  const fit=fitsTask(o,s.task);
  return '<button type="button" data-p-drop="'+o.key+'" data-p-action="opening" data-p-value="'+o.key+'" class="p10-day-entry p10-entry-open '+(s.opening===o.key?'is-picked':'')+(fit?'':' p10-short-opening')+'" aria-pressed="'+(s.opening===o.key)+'"><time>'+clock(o.from)+'</time><i></i><span>'+label(o.name,span(o.from,o.to))+'</span><b>'+minutes(o.to-o.from)+'</b></button>';
 }).join('')+'</div>';
}
function refInbox(ctx,s){
 const v=ctx.v,task=studies[s.task],gaps=availableGaps(s),o=selectedGap(s)||gaps[0],pending=inboxPairs(s),booked=placements(s);
 if(!pending.length)return bench('All three tasks placed','Monday 9 Nov',fullDay(s));
 if(v===0){
  const linked=task.path==='Topology'?'compact':'continuity',material=resourceNotes[linked];
  return '<section class="p10-dock"><aside class="p10-dock-tray"><header>'+eyebrow('Study inbox')+h(pending.length+' unscheduled')+'</header>'+selectInboxTasks(s)+'<div class="p10-dock-source">'+eyebrow('Selected source')+'<figure>'+mathPlate(linked)+'</figure>'+label(material.title,task.path)+actions(button(material.action,'resource',linked,'secondary'))+'</div></aside><div class="p10-dock-canvas"><header>'+h('Monday schedule')+small('08:00–17:30 · Asia/Kolkata')+'</header>'+inboxFoot(s)+fullDay(s)+'</div></section>'+placedTray(s);
 }
 if(v===1){
  const fit=pending.filter(({i})=>fitsTask(o,i));
  const opts=gaps.map(g=>({value:g.key,label:date(0),title:clock(g.from),detail:g.name,tail:minutes(g.to-g.from)+' open'}));
  return stack(bench('Choose an opening','Monday availability',choiceTiles(opts,'opening-first',o?.key)),bench('Tasks that fit',fit.length+' available',fit.map(({q,i})=>'<div class="p10-fit-row">'+sourceInk(q.path)+'<div>'+label(q.name,q.path)+'</div><b>'+minutes(q.mins)+'</b>'+button('Place at '+clock(o.from),'place-pair',i+','+o.key,'primary')+'</div>').join('')||note('All remaining tasks exceed this interval. Choose a longer opening.')),placedTray(s));
 }
 if(v===2){
  const group=path=>{
   const rows=studies.map((q,i)=>({q,i})).filter(x=>x.q.path===path).map(({q,i})=>{const placement=booked.find(b=>b.i===i);return [label(q.name),esc(minutes(q.mins)),placement?mark(span(placement.from,placement.to),'sage'):mark('Inbox'),placement?button('Release','release-task',i,'quiet'):button('Choose time','pick-slot',i,'secondary')];});
   return '<div class="p10-source-group"><header>'+sourceInk(path)+h(path)+'<span>'+rows.length+' '+(rows.length===1?'task':'tasks')+'</span></header>'+table(['Study task','Estimate','Placement','Action'],rows)+'</div>';
  };
  return stack(bench('Task register','2 study paths',group('Real Analysis')+group('Topology')),bench('Fixed commitments','Monday, 9 November',calendarLine(fixed)),placedTray(s));
 }
 if(v===3){
  const next=pending[(pending.findIndex(x=>x.i===s.task)+1)%pending.length];
  const opts=gaps.map(g=>'<div class="p10-fit-row"><time>'+clock(g.from)+'</time><div>'+label(g.name,span(g.from,g.to))+'</div>'+button('Place here','place-pair',s.task+','+g.key,g.key===s.opening?'primary':'secondary',fitsTask(g,s.task))+'</div>').join('');
  return stack(bench(task.name,counted(pending.length,'task')+' in inbox',summaryRow([['Study path',task.path],['Working estimate',minutes(task.mins)],['Destination','Study calendar']])+opts,moduleFoot(small('Choose a working session for this task.'),button('Next task','task',next.i,'quiet',pending.length>1))),placedTray(s));
 }
 const blocks=fixed.concat(gaps,booked).sort((a,b)=>a.from-b.from);
 return stack(bench('Time available today','Monday · 08:00–17:30',calendarLine(blocks,480,1050,ctx.device==='phone')+selectInboxTasks(s)+choiceTiles(gaps.map(g=>({value:g.key,label:g.name,title:span(g.from,g.to),detail:minutes(g.to-g.from)+' opening',disabled:!fitsTask(g,s.task)})),'opening',s.opening),inboxFoot(s)),placedTray(s));
}
function pickRow(q,selected,act,value,meta='',tag=''){
 return '<button type="button" class="p10-pick-row '+(selected?'is-picked':'')+'" data-p-action="'+act+'" data-p-value="'+value+'" aria-pressed="'+selected+'"><span class="p10-choice">'+(selected?'✓':'')+'</span><span>'+label(q.name,meta||q.path)+'</span><b>'+esc(tag||minutes(q.mins))+'</b></button>';
}
function dayStudy(s){
 const candidates=s.chosen.map((i,j)=>({name:studies[i].name,path:studies[i].path,from:[480,660,960][j],mins:studies[i].mins,tone:'ghost'}));
 return candidates.concat([{name:'Solve analysis problems',path:'Real Analysis',from:900,mins:50,tone:'study'}]).sort((a,b)=>a.from-b.from);
}
function refMorning(ctx,s){
 const v=ctx.v,total=50+sum(s.chosen.map(i=>studies[i].mins)),left=120-total;
 const opts=()=>studies.map((q,i)=>pickRow(q,s.chosen.includes(i),'morning-toggle',i,q.path)).join('');
 const balance=()=>summaryRow([['Allowance','2 h'],['Study planned',minutes(total)],['Remaining',left<0?minutes(-left)+' over':minutes(left)]]);
 const save=()=>button(s.saved?'Plan saved':'Save daily plan','save-morning','','primary',!s.saved&&left>=0);
 const allowance=()=>'<div class="p10-budget-strip"><div class="p10-budget-rule"><b style="flex:50" class="p10-band-0"></b>'+s.chosen.map((i,j)=>'<b style="flex:'+studies[i].mins+'" class="p10-band-'+(j+1)+'"></b>').join('')+(left>0?'<b style="flex:'+left+'" class="p10-open-band"></b>':'')+'</div><div class="p10-scale"><span>0 min</span><span>'+Math.max(120,total)+' min</span></div></div>';
 const timeline=()=>agenda(dayStudy(s).map(q=>({at:clock(q.from),title:q.name,detail:span(q.from,q.from+q.mins)+' · '+q.path,tone:q.tone})));
 if(v===0){
  const stages=['Choose study','Check capacity','Review plan'];
  let stage;
  if(s.step===0)stage=bench('Which tasks belong in today’s plan?',s.chosen.length+' selected',opts(),moduleFoot(label(minutes(total)+' planned','Includes the fixed 15:00 session.'),button('Check capacity','morning-step',1,'primary')));
  if(s.step===1)stage=bench('Does the work fit?',left<0?'Over allowance':'Within allowance',balance()+allowance()+note(left<0?'Remove at least '+minutes(-left)+' to stay inside the allowance.':'The remaining time can stay open.'),moduleFoot(button('Back to tasks','morning-step',0,'quiet'),button('Review plan','morning-step',2,'primary',left>=0)));
  if(s.step===2)stage=bench('Working sequence','Mon 9 Nov',timeline(),moduleFoot(button('Review capacity','morning-step',1,'quiet'),save()));
  return stack(steps(stages,s.step),stage);
 }
 if(v===1)return '<section class="p10-worksheet"><div>'+eyebrow('Task selection')+h('Study work')+opts()+(ctx.device==='phone'?moduleFoot(label(minutes(total)+' planned',left<0?minutes(-left)+' over allowance':minutes(left)+' still open'),save()):'')+'</div><aside>'+eyebrow('Daily allowance')+stat(minutes(Math.abs(left)),left<0?'over budget':'still open')+allowance()+keyValue('Fixed study','50 min')+keyValue('Chosen work',minutes(total-50))+(ctx.device==='phone'?'':actions(save()))+'</aside></section>';
 if(v===2){
  const commit=moduleFoot(label(minutes(total)+' planned','Fixed session included.'),save());
  const ruler=calendarLine(dayStudy(s).map(q=>({...q,to:q.from+q.mins})),480,1050);
  if(ctx.device==='phone')return stack(bench('Study timeline','Monday working hours',commit+timeline()),bench('Include in the sequence','2 h limit',opts()));
  return stack(bench('Study timeline','Monday working hours',ruler+timeline()),bench('Include in the sequence','2 h limit',opts(),commit));
 }
 if(v===3)return bench('Study time account','Monday, 9 November',balance()+allowance()+(ctx.device==='phone'?actions(save()):'')+table(['Entry','Cost','Include'],[[label('Solve analysis problems','15:00–15:50 · fixed'),esc('50 min'),mark('Committed','sage')],...studies.map((q,i)=>[label(q.name,q.path),esc(minutes(q.mins)),button(s.chosen.includes(i)?'Remove':'Add','morning-toggle',i,s.chosen.includes(i)?'secondary':'quiet')])]),moduleFoot(label(left<0?minutes(-left)+' over allowance':minutes(left)+' unassigned','2 h total available.'),ctx.device==='phone'?'':save()));
 const first=studies[s.first];
 return stack(bench('First study outcome',first.path,choiceTiles(studies.map(q=>({label:q.path,title:q.name,detail:minutes(q.mins)+' session'})),'first',s.first),moduleFoot(label('Start with '+first.name,minutes(first.mins)+' before the next task.'),save())),bench('Included in Monday’s plan','First task and supporting work',studies.map((q,i)=>i===s.first?row(mark('First','berry'),label(q.name,q.path),esc(minutes(q.mins))):pickRow(q,s.chosen.includes(i),'morning-toggle',i,q.path)).join('')+balance()));
}
function refProjection(ctx,s){
 const v=ctx.v,o=openings[s.slot],placed=s.pinned>=0,committed=s.pinned===s.slot;
 const pin=()=>button(committed?'Unpin session':placed?'Move pinned session':'Pin 25-minute session','pin','','primary');
 const selected=()=>date(0)+' · '+span(o.from,o.from+25);
 const opts=()=>choiceTiles(openings.map(g=>({label:g.name,title:clock(g.from),detail:span(g.from,g.from+25),tail:minutes(g.to-g.from-25)+' left in opening'})),'project-slot',s.slot);
 const existing=placed?fixed.concat([{name:'Pinned · Prove continuity',from:openings[s.pinned].from,to:openings[s.pinned].from+25,tone:'study'}]).sort((a,b)=>a.from-b.from):fixed;
 const lanes=()=>'<div class="p10-lane-stack"><div>'+eyebrow(placed?'Calendar with pinned work':'Fixed calendar')+calendarLine(existing,480,1050)+'</div><div>'+eyebrow(committed?'Pinned work':'Proposed work')+calendarLine([{name:'Prove continuity',from:o.from,to:o.from+25,tone:committed?'study':'ghost'}],480,1050)+'</div></div>';
 if(v===0)return stack(bench('Monday time layers','08:00–17:30',lanes(),moduleFoot(label(selected(),committed?'Pinned on Study':'Provisional · visible only here'),pin())),bench('Move the projection','Working session options',opts()));
 if(v===1)return bench('Candidate working sessions','25 min · Prove continuity',openings.map((g,i)=>'<div class="p10-placement-row"><div>'+dateCard(0,g.from,25,g.name)+'</div><span>'+small(['Ends before the 08:50 review','Ends before lunch','Starts after the 15:50 study finish'][i])+'</span>'+button(i===s.slot?'Selected':'Preview','project-slot',i,i===s.slot?'primary':'secondary')+'</div>').join(''),moduleFoot(label('Prove continuity',selected()),pin()));
 if(v===2)return stack(bench('Change to the study calendar','One working session',pair('<div class="p10-proof-pane">'+eyebrow('Current calendar')+h(placed?span(openings[s.pinned].from,openings[s.pinned].from+25):'No reservation')+note(placed?'Pinned study session':'The task is still in the study list.')+'</div>','<div class="p10-proof-pane p10-proof-new">'+eyebrow('Proposed calendar')+h(span(o.from,o.from+25))+note('Prove continuity · Real Analysis')+'</div>'),moduleFoot(label(committed?'Current and proposed match':'Ready to pin',selected()),pin())),bench('Preview a different time','Monday openings',opts()));
 if(v===3){
  const position=s.playlistOrder||0,first=position?'Read topology notes':'Prove continuity',second=position?'Prove continuity':'Read topology notes',start=position?505:480,isPinned=s.playlistPin===start;
  return bench('Morning study queue','08:00–08:50',agenda([{at:'08:00',title:first,detail:'08:00–08:25 · 25 min',tone:first==='Prove continuity'?'ghost':'study'},{at:'08:25',title:second,detail:'08:25–08:50 · 25 min',tone:second==='Prove continuity'?'ghost':'study'},{at:'08:50',title:'Review continuity proofs',detail:'08:50–09:15 · Real Analysis'}])+actions(button(position?'Move proof earlier':'Move proof later','playlist-order','','secondary')),moduleFoot(label('Prove continuity',span(start,start+25)+' · '+(isPinned?'Pinned working session':'Projected from queue order')),button(isPinned?'Unpin proof':'Pin this projection','playlist-pin',start,'primary')));
 }
 const select='<label class="p10-select"><span>Working time</span><select data-p-field="project-slot">'+openings.map((g,i)=>'<option value="'+i+'" '+(i===s.slot?'selected':'')+'>'+g.name+' · '+span(g.from,g.from+25)+'</option>').join('')+'</select></label>';
 const neighbors=[{before:'08:00 · study day opens',after:'08:50 · Review continuity proofs'},{before:'11:00 · Topology seminar ends',after:'12:00 · Lunch break'},{before:'15:50 · Analysis session ends',after:'17:00 · Recall key definitions'}][s.slot];
 const taskRecord='<div>'+eyebrow('Task record')+h('Real Analysis',2)+note('CP4 Compactness · 25-minute working estimate')+select+'</div>';
 const context='<div>'+eyebrow('Calendar context')+keyValue('Before',neighbors.before)+keyValue('After',neighbors.after)+keyValue('Destination','Study calendar')+keyValue('Visibility',committed?'Pinned reservation':'Preview only')+'</div>';
 const action=moduleFoot(label(selected(),'Prove continuity'),pin());
 return bench('Prove continuity','Working-session details','<div class="p10-record-card">'+taskRecord+(ctx.device==='phone'?action:'')+context+'</div>',ctx.device==='phone'?'':action);
}
function refBatch(ctx,s){
 const v=ctx.v,spent=sum(s.included.map(i=>batchTasks[i][1])),left=60-spent;
 const reserve=()=>button(s.reserved?'Hour reserved':s.savedBatch?'Update reservation':'Reserve hour','batch-save','','primary',!s.reserved&&left>=0&&s.included.length>0);
 const stateLabel=left<0?minutes(-left)+' over':minutes(left)+' free';
 const tasks=()=>batchTasks.map(([name,m],i)=>pickRow({name,mins:m},s.included.includes(i),'batch-item',i,'CP4 Compactness')).join('');
 const parts=s.included.map(i=>batchTasks[i]).concat(left>0?[['Unallocated',left]]:[]);
 function sequence(){
  let t=625;return s.included.map((ix,pos)=>{const [name,m]=batchTasks[ix],start=t;t+=m;return '<div class="p10-placement-row"><time>'+clock(start)+'</time><div>'+label(name,span(start,t)+' · '+minutes(m))+'</div>'+actions(button('Earlier','batch-earlier',ix,'quiet',pos>0),button('Later','batch-later',ix,'quiet',pos<s.included.length-1))+'</div>';}).join('');
 }
 if(v===0)return '<section class="p10-workshop">'+eyebrow('Tue 10 Nov · 10:25–11:25')+'<div class="p10-workshop-caption">'+h('Tasks inside the hour')+mark(stateLabel,left<0?'berry':'sage')+'</div>'+bands(parts)+tasks()+moduleFoot(label(counted(s.included.length,'task')+' in one reservation',minutes(spent)+' of work inside the 60-minute block.'),reserve())+'</section>';
 if(v===1)return bench('Reservation account','60-minute envelope',summaryRow([['Study window','60 min'],['Task estimates',minutes(spent)],['Balance',stateLabel]])+table(['Task','Estimated cost','Reservation'],batchTasks.map(([n,m],i)=>[esc(n),esc(minutes(m)),button(s.included.includes(i)?'Remove':'Include','batch-item',i,'secondary')])) ,moduleFoot(label('Tue 10:25–11:25','Study calendar · Real Analysis'),reserve()));
 if(v===2)return stack(bench('Sequence inside the hour','Starts Tuesday at 10:25',bands(parts)+sequence(),moduleFoot(label(stateLabel,minutes(spent)+' in selected order.'),reserve())),bench('Task pool','Add or remove a step',tasks()));
 if(v===3)return '<section class="p10-folio"><div class="p10-folio-binding" aria-hidden="true"></div><header>'+eyebrow('Real Analysis / notebook')+h('Compactness workshop',2)+note('Prepare a proof that a closed interval is compact.')+(ctx.device==='phone'?moduleFoot(label(stateLabel,minutes(spent)+' of task work'),reserve()):'')+'</header><div class="p10-folio-page">'+eyebrow('Working steps')+tasks()+'</div><aside>'+eyebrow('Source notes')+h('CP4 · Compactness')+note('Use the open-cover definition. Check the finite subcover argument against the boundary case.')+keyValue('Study window','Tue 10:25–11:25')+keyValue('Free time',stateLabel)+(ctx.device==='phone'?'':actions(reserve()))+'</aside></section>';
 const available=[...batchTasks.keys()].filter(i=>!s.included.includes(i)).sort((a,b)=>Math.abs(left-batchTasks[a][1])-Math.abs(left-batchTasks[b][1]));
 return stack(bench('Fill the remaining '+minutes(Math.max(0,left)),'One-hour workshop',available.length?available.map(i=>'<div class="p10-fit-row">'+sourceInk('Real Analysis')+'<div>'+label(batchTasks[i][0],batchTasks[i][1]>left?minutes(batchTasks[i][1]-left)+' beyond the free time':'Fits the remaining time')+'</div><b>'+minutes(batchTasks[i][1])+'</b>'+button('Add','batch-item',i,'secondary')+'</div>').join(''):note('All available tasks are selected.'),moduleFoot(label(stateLabel,counted(s.included.length,'task')+' selected'),reserve())),bench('Currently in the hour','Adjust the selection',s.included.map(i=>row(mark(minutes(batchTasks[i][1]),'berry'),label(batchTasks[i][0]),button('Remove','batch-item',i,'quiet'))).join('')||note('The workshop has no tasks yet.')));
}
function sessionCards(q){
 return '<div class="p10-session-pair">'+q.parts.map(([d,t,m],i)=>'<div>'+eyebrow('Working session '+(i+1))+dateCard(d,t,m,'Linear Algebra')+'</div>').join('')+'</div>';
}
function customSplitPreview(first){
 const second=120-first;
 return sessionCards({parts:[[1,780,first],[2,615,second]]})+bands([['Tuesday',first],['Wednesday',second]]);
}
function refSplit(ctx,s){
 const v=ctx.v,p=splitPlans[s.plan],saved=s.saved===s.plan;
 const save=()=>button(saved?'Sessions reserved':s.saved>=0?'Update session pair':'Reserve both sessions','split-save','','primary',!saved);
 const choices=()=>tagButtons(splitPlans.map(q=>q.name),'split-choice',s.plan);
 if(v===0)return bench('Work on eigenvectors','120 min total',choices()+sessionCards(p)+bands(p.parts.map((x,i)=>['Session '+(i+1),x[2]])),moduleFoot(label('One task across two sessions',p.detail),save()));
 if(v===1)return stack(bench('November 9–15','Linear Algebra',weekGrid(dayNames.map((_,d)=>{const a=p.parts.find(x=>x[0]===d);return a?mark(clock(a[1]),'berry')+small(minutes(a[2])):small('—');}))+sessionCards(p)),bench('Choose a distribution','2 h total',choices(),moduleFoot(label(p.name,p.detail),save())));
 if(v===2)return bench('Work on eigenvectors','120 min in each plan',pair(...splitPlans.slice(0,2).map((q,i)=>'<div class="p10-proposal '+(s.plan===i?'is-picked':'')+'">'+eyebrow('Plan '+String.fromCharCode(65+i))+h(q.name)+note(q.detail)+q.parts.map(([d,t,m])=>dateCard(d,t,m,'Working session')).join('')+button(s.plan===i?'Selected':'Choose plan','split-choice',i,s.plan===i?'primary':'secondary')+'</div>')),moduleFoot(label(p.name,'Reserve the pair together.'),save()));
 if(v===3)return stack(bench('Eigenvectors problem set','Linear Algebra',summaryRow([['Total effort','2 h'],['Sessions','2'],['Due','Thu 12 Nov']])+bands(p.parts.map((x,i)=>['Session '+(i+1),x[2]]))+table(['Date','Start and finish','Task share'],p.parts.map(([d,t,m])=>[esc(date(d,true)),esc(span(t,t+m)),esc(Number((m/120*100).toFixed(1))+'%')])),moduleFoot(label('Working plan',p.detail),save())),bench('Study distribution','Adjust working sessions',choices()));
 const first=s.customMins??60,customSaved=s.savedCustom===first;
 return bench('Set the first session length','120 minutes to allocate','<label class="p10-slider"><span><b>Tuesday session</b><strong data-p-split-length>'+minutes(first)+'</strong></span><input type="range" min="30" max="90" step="15" value="'+first+'" data-p-field="split-custom" aria-label="Tuesday study duration" aria-valuetext="'+minutes(first)+' Tuesday, '+minutes(120-first)+' Wednesday"><span><small>30 min</small><small>90 min</small></span></label><div data-p-split-pair>'+customSplitPreview(first)+'</div>',moduleFoot(label('Two sessions · 2 h total','Moving the divider changes both sessions.'),button(customSaved?'Session pair reserved':s.savedCustom!=null?'Update session pair':'Reserve this pair','split-custom-save','','primary',!customSaved)));
}
function refObjectives(ctx,s){
 const v=ctx.v,total=sum(s.days),left=240-total,d=s.day,history=s.log||[];
 const action=()=>actions(button('Add 30 min','objective-add',d,'primary',left>=30),button('Remove 30 min','objective-remove',d,'secondary',s.days[d]>=30));
 const chart=(interact=false)=>'<div class="p10-week-bars">'+s.days.map((m,i)=>'<button type="button" data-p-action="objective-day" data-p-value="'+i+'" class="'+(i===d?'is-picked':'')+'" aria-pressed="'+(i===d)+'"><span>'+esc(minutes(m))+'</span><div><i style="height:'+fnum(m/Math.max(90,...s.days)*100)+'%"></i></div><b>'+dayNames[i]+' '+(9+i)+'</b></button>').join('')+'</div>';
 const balance=()=>summaryRow([['Weekly target','4 h'],['Allocated',minutes(total)],['Available',minutes(left)]]);
 const daySelect=()=>'<label class="p10-select"><span>Working day</span><select data-p-field="objective-day">'+dayNames.map((_,i)=>'<option '+(i===d?'selected':'')+' value="'+i+'">'+date(i,true)+'</option>').join('')+'</select></label>';
 const foot=()=>moduleFoot(label(date(d,true),minutes(s.days[d])+' allocated to CP4.'),action());
 if(v===0)return bench('Study week',minutes(left)+' remaining',chart()+balance(),foot());
 if(v===1)return stack(bench('Weekly study account','CP4 Compactness',balance()+daySelect(),foot()),bench('Allocation activity','Mon 9 Nov',history.length?table(['Change','Day','Weekly balance'],history.slice(-4).reverse().map(x=>[esc(x.delta>0?'+30 min':'−30 min'),esc(dayNames[x.day]),esc(minutes(x.left))])):table(['Day','Allocated','Share of target'],s.days.map((m,i)=>[esc(date(i)),esc(minutes(m)),esc(Number((m/240*100).toFixed(1))+'%')]))));
 if(v===2)return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('Weekly objective · Real Analysis')+h('Open covers and finite subcovers',2)+note('Connect open covers, finite subcovers and the compact interval proof.')+'</header><div class="p10-folio-page">'+h('Allocate practice time')+chart()+foot()+'</div><aside>'+eyebrow('Checkpoint CP4')+h('Four-hour objective')+indicator(total,240,'sage')+keyValue('Allocated',minutes(total))+keyValue('Still open',minutes(left))+note('Use the selected day to add or release a half-hour study block.')+'</aside></section>';
 if(v===3)return bench('Study weight by day','Tap a row to adjust','<div class="p10-weight-list">'+s.days.map((m,i)=>'<button class="p10-weight '+(i===d?'is-picked':'')+'" data-p-action="objective-day" data-p-value="'+i+'" aria-pressed="'+(i===d)+'"><strong>'+date(i)+'</strong><span><i style="width:'+fnum(m/Math.max(90,...s.days)*100)+'%"></i></span><b>'+minutes(m)+'</b></button>').join('')+'</div>',foot());
 const rank=[...s.days.keys()].sort((a,b)=>s.days[a]-s.days[b]||a-b);
 return bench('Lowest allocations first',minutes(left)+' unallocated',balance()+table(['Day','Allocation','Add study'],rank.map(i=>[esc(date(i,true)),esc(minutes(s.days[i])),button('Add 30 min','objective-add',i,'secondary',left>=30)])),moduleFoot(label('Weekly target','Real Analysis · CP4 Compactness'),mark(minutes(total)+' / 4 h','berry')));
}
function effortDots(n,max=5){
 return '<span class="p10-effort-dots" aria-label="'+n+' effort points">'+Array.from({length:max},(_,i)=>'<i class="'+(i<n?'is-full':'')+'"></i>').join('')+'</span>';
}
function energyState(s){
 const total=4+sum(s.included.map(i=>energyTasks[i][3]));
 return {total,left:s.budget-total,status:total>s.budget?(total-s.budget)+' pts over':(s.budget-total)+' pts available'};
}
function budgetSelector(s){
 return '<label class="p10-select"><span>Today’s effort allowance</span><select data-p-field="energy-budget">'+[6,8,10].map(n=>'<option '+(n===s.budget?'selected':'')+' value="'+n+'">'+n+' self-rated effort points</option>').join('')+'</select></label>';
}
const breakWindows=[{from:780,to:795,name:'After lunch'},{from:1005,to:1020,name:'Before evening recall'}];
const energyStarts=[810,960,1045];
function breakConflict(s,window,extra){
 const g=breakWindows[window];if(!g)return undefined;
 return (extra===undefined?s.included:[extra]).find(i=>energyStarts[i]<g.to&&energyStarts[i]+energyTasks[i][2]>g.from);
}
function refEnergy(ctx,s){
 const v=ctx.v,{total,left,status}=energyState(s);
 const selected=()=>energyTasks.map(([n,path,m,pts],i)=>'<div class="p10-effort-entry"><div>'+label(n,path+' · '+minutes(m))+'</div>'+effortDots(pts,3)+'<b>'+pts+' pt</b>'+button(s.included.includes(i)?'Remove':v===4&&s.savedBreak!=null&&breakConflict(s,s.savedBreak,i)!==undefined?'Overlaps break':'Add','energy-item',i,s.included.includes(i)?'secondary':'quiet',v!==4||s.savedBreak==null||s.included.includes(i)||breakConflict(s,s.savedBreak,i)===undefined)+'</div>').join('');
 const ratings={warmup:1,analysis:3,lunch:0};
 const list=fixed.map(event=>({at:event.from,title:event.name,path:event.path,mins:event.to-event.from,pts:ratings[event.id]??null})).concat(s.included.map(i=>({at:energyStarts[i],title:energyTasks[i][0],path:energyTasks[i][1],mins:energyTasks[i][2],pts:energyTasks[i][3]}))).sort((a,b)=>a.at-b.at);
 const meter=()=>'<div class="p10-point-strip" aria-label="'+total+' of '+s.budget+' effort points">'+Array.from({length:Math.max(s.budget,total)},(_,i)=>'<i class="'+(i<total?'is-spent ':'')+(i>=s.budget?'is-over':'')+'"></i>').join('')+'</div>';
 const counts=()=>summaryRow([['Existing work','4 pts'],['Added work',(total-4)+' pts'],['Allowance',s.budget+' pts']]);
 if(v===0)return stack(bench('Effort account',status,counts()+meter()+selected()),bench('Personal allowance','Monday 9 Nov',budgetSelector(s)));
 if(v===1)return bench('Effort through Monday',status,'<div class="p10-energy-flow">'+list.map(q=>'<div><time>'+clock(q.at)+'</time><span>'+label(q.title,minutes(q.mins)+' · '+q.path)+'</span>'+ (q.pts===null?mark('Unrated'):q.pts?effortDots(q.pts,3):mark('Break','sage'))+'<b>'+(q.pts===null?'—':counted(q.pts,'pt'))+'</b></div>').join('')+'</div>'+meter()+selected(),moduleFoot(label(status,total+' of '+s.budget+' points on rated work. Unrated events stay on the calendar.')));
 if(v===2)return bench('Optional study work',status,'<div class="p10-study-cards">'+energyTasks.map(([n,path,m,pts],i)=>'<article class="'+(s.included.includes(i)?'is-picked':'')+'">'+sourceInk(path)+eyebrow(path)+h(n)+keyValue('Time',minutes(m))+keyValue('Effort',counted(pts,'point'))+effortDots(pts,3)+actions(button(s.included.includes(i)?'Remove task':'Add to day','energy-item',i,s.included.includes(i)?'secondary':'primary'))+'</article>').join('')+'</div>',moduleFoot(label(total+' / '+s.budget+' points',left<0?'The plan exceeds your selected allowance.':'Current plan fits your selected allowance.')));
 if(v===3){
  const pct=Math.min(100,total/s.budget*100);
  const ring='<div class="p10-dial"><svg viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="55" fill="none" stroke="var(--lc-line)" stroke-width="9"/><circle cx="66" cy="66" r="55" fill="none" stroke="var(--lc-accent)" stroke-width="9" pathLength="100" stroke-dasharray="'+pct+' 100" transform="rotate(-90 66 66)"/></svg><div><b>'+total+'</b><span>of '+s.budget+' pts</span></div></div>';
  return stack(bench('Monday allowance',status,'<div class="p10-instrument">'+ring+'<div>'+h(status)+note('The two rated study tasks use 4 points. Add work below to preview its cost.')+budgetSelector(s)+'</div></div>'),bench('Study workload',counted(s.included.length,'optional task')+' selected',selected()));
 }
 const candidate=s.breakWindow??0,g=breakWindows[candidate],conflict=breakConflict(s,candidate),reserved=s.savedBreak===candidate;
 const projected=list.concat([{at:g.from,title:reserved?'Protected break':'Proposed break',path:'Personal time',mins:15,pts:0}]).sort((a,b)=>a.at-b.at);
 const slots=choiceTiles(breakWindows.map((q,i)=>({label:q.name,title:span(q.from,q.to),detail:breakConflict(s,i)===undefined?'15 min · clear':'Overlaps '+energyTasks[breakConflict(s,i)][0]})),'break-window',candidate);
 const ruler=calendarLine(projected.map(q=>({from:q.at,to:q.at+q.mins,name:q.title,tone:q.pts===null?'fixed':q.pts?'study':q.title==='Proposed break'?'ghost':'open'})),480,1080,ctx.device==='phone');
 return stack(bench('Reserve a recovery break','Personal calendar',ruler+slots,moduleFoot(label(conflict!==undefined?'Conflicts with '+energyTasks[conflict][0]:reserved?'Break reserved':span(g.from,g.to),'15 minutes of personal time · no effort points.'),button(reserved?'Release break':s.savedBreak!=null?'Move break':'Reserve break','break-save','','primary',reserved||conflict===undefined))),bench('Study workload',status,selected()+meter()));
}
function focusOccurrences(target,length=60,locked=[]){
 const slots=locked.map(key=>{
  const [d,t]=key.split('-').map(Number);return {d,t,m:length};
 });
 for(let pass=0;slots.length<target/length;pass++){
  const before=slots.length;
  for(const d of focusDays){
   if(slots.length>=target/length)break;
   if(slots.filter(x=>x.d===d).length>pass)continue;
   const busy=studyWeek.filter(e=>e.day===d).map(e=>[e.from,e.to]).concat(slots.filter(x=>x.d===d).map(x=>[x.t,x.t+x.m]));
   for(let t=600;t+length<=750;t+=5){
    if(busy.every(([from,to])=>t+length<=from||t>=to)){slots.push({d,t,m:length});break;}
   }
  }
  if(slots.length===before&&pass>slots.length)break;
 }
 return slots.sort((a,b)=>a.d-b.d||a.t-b.t);
}
function rulePreview(s){
 const length=s.sessionLength||60,savedLength=s.savedLength||60;
 const incompatible=s.locked.length>0&&(length!==savedLength||s.locked.length*savedLength>s.target);
 return {length,savedLength,incompatible,slots:focusOccurrences(s.target,length,incompatible?[]:s.locked)};
}
function refProtect(ctx,s){
 const v=ctx.v,preview=rulePreview(s),m=preview.length,savedM=preview.savedLength,pred=preview.slots,old=focusOccurrences(s.saved,savedM,s.locked);
 const reserved=sum(pred.map(x=>x.m)),canApply=!preview.incompatible&&reserved===s.target;
 const active=s.saved===s.target&&m===savedM;
 const targetChoices=()=>tagButtons([120,180,240].map(x=>minutes(x)),'protect-choice-index',[120,180,240].indexOf(s.target));
 const lengthChoices=()=>tagButtons(['30 minutes','60 minutes'],'protect-length-index',m===30?0:1);
 const apply=()=>button(active?'Release rule':s.saved?'Update focus rule':'Apply focus rule','protect-rule','','primary',active||canApply);
 const footprint=(rows)=>weekGrid(dayNames.map((_,d)=>{const xs=rows.filter(x=>x.d===d);return xs.length?xs.map(x=>mark(clock(x.t),'berry')).join(''):small('—');}));
 const occRows=()=>table(['Occurrence','Time','Duration','Protection'],pred.map(x=>{const key=x.d+'-'+x.t;return [esc(date(x.d,true)),esc(span(x.t,x.t+x.m)),esc(minutes(x.m)),active?button(s.locked.includes(key)?'Unlock':'Lock','protect-occurrence',key,s.locked.includes(key)?'primary':'secondary'):mark('Preview','berry')];}));
 const editFields=()=>'<div class="p10-rule-fields"><div>'+eyebrow('Weekly target')+targetChoices()+'</div><div>'+eyebrow('Session length')+lengthChoices()+'</div></div>';
 const impact=()=>label(preview.incompatible?'Unlock sessions to change this rule':pred.length+' '+(active?'protected':'proposed')+' focus reservations',preview.incompatible?'The new duration or target conflicts with an existing lock.':minutes(reserved)+' across '+new Set(pred.map(x=>x.d)).size+' days · scheduled around your calendar.');
 const locks=()=>s.locked.length&&!active?'<div class="p10-lock-summary">'+eyebrow('Locked sessions on the applied rule')+actions(...s.locked.map(key=>{const [d,t]=key.split('-').map(Number);return button('Unlock '+dayNames[d]+' '+clock(t),'protect-occurrence',key,'secondary');}))+'</div>':'';
 const receipt=()=>active?'<div class="p10-rule-receipt"><b aria-hidden="true">✓</b><span>'+label('Rule applied to 9–15 November',pred.length+' study reservations · '+minutes(reserved)+' protected · existing commitments kept.')+'</span></div>':locks();
 const finish=()=>moduleFoot(impact(),apply())+receipt();
 if(v===0)return stack(bench('Proposed weekly footprint',active?'Applied rule':'Preview',footprint(pred)+editFields(),finish()),bench('Reservations','9–15 November',occRows()));
 if(v===1)return bench('Set a recurring focus rule','Study calendar','<div class="p10-rule-sentence"><span>Protect</span><strong>'+minutes(s.target)+'</strong><span>each week in</span><strong>'+m+' min</strong><span>sessions.</span></div>'+editFields()+summaryRow([['Allowed window','10:00–12:30'],['First proposal',dayNames[pred[0].d]+' '+clock(pred[0].t)],['Eligible days','Mon, Wed, Thu, Fri']]),finish());
 if(v===2)return stack(bench('Individual focus sessions',active?'Applied rule':'Preview',occRows(),moduleFoot(label(active?'Choose individual sessions to lock':'Apply the rule to lock a specific occurrence',minutes(s.target)+' weekly target.'),apply())+receipt()),bench('Adjust the rule','Weekly settings',editFields()));
 if(v===3)return bench('Weekly study target','9–15 November','<div class="p10-goal-total"><b>'+minutes(s.target)+'</b><span>proposed protected time</span></div>'+bands(pred.map(x=>[dayNames[x.d]+' '+clock(x.t),x.m]))+editFields()+footprint(pred),finish());
 const repr=xs=>xs.length?xs.map(x=>date(x.d)+' · '+span(x.t,x.t+x.m)):['No protected sessions'];
 return bench('Rule impact','Review before applying',pair('<div class="p10-proof-pane">'+eyebrow('Applied rule')+h(minutes(s.saved))+repr(old).map(q=>note(q)).join('')+'</div>','<div class="p10-proof-pane p10-proof-new">'+eyebrow('Proposed rule')+h(minutes(s.target))+repr(pred).map(q=>note(q)).join('')+'</div>')+editFields(),finish());
}
function refReplan(ctx,s){
 const v=ctx.v,o=reslots[s.slot],saved=s.saved===s.slot;
 const apply=()=>button(saved?'Recovery saved':'Save recovery plan','replan-save','','primary',!saved);
 const opts=()=>choiceTiles(reslots.map(q=>({label:date(q.day),title:span(q.from,q.to),detail:q.name,tail:'30 min'})),'replan-slot',s.slot);
 const timeline=()=>agenda([{at:'15:00',title:'Solve analysis problems',detail:'15:00–15:20 · completed study',tone:'study'},{at:'15:20',title:'Project check-in',detail:'15:20–15:50 · meeting',tone:'busy'},{at:dayNames[o.day],title:'Resume the proof',detail:date(o.day)+' · '+span(o.from,o.to),tone:saved?'study':'ghost'}]);
 const finish=()=>moduleFoot(label(date(o.day)+' · '+span(o.from,o.to),saved?'Saved working session':'Proposed recovery session'),apply());
 if(v===0){
  const timelineBody=bands([['Study completed',20],['Time interrupted',30]])+timeline();
  if(ctx.device==='phone')return stack(bench('Interrupted working session','Mon 9 Nov · 15:00–15:50',timelineBody,finish()),bench('Replace the remaining 30 minutes','Recovery windows',opts()));
  return stack(bench('Interrupted working session','Mon 9 Nov · 15:00–15:50',timelineBody),bench('Replace the remaining 30 minutes','Recovery windows',opts(),finish()));
 }
 if(v===1)return bench('Two recovery plans','30 minutes remaining',pair(...reslots.map((q,i)=>'<div class="p10-proposal '+(s.slot===i?'is-picked':'')+'">'+eyebrow(date(q.day,true))+h(q.name)+dateCard(q.day,q.from,30,'Resume study')+keyValue('Recovered duration','30 min')+keyValue('Complete proof by',dayNames[q.day]+' '+clock(q.to))+actions(button(s.slot===i?'Selected':'Choose this plan','replan-slot',i,s.slot===i?'primary':'secondary'))+'</div>')),finish());
 if(v===2)return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('Real Analysis · work in progress')+h('Resume at the endpoint',2)+note('Twenty minutes of the scheduled proof session are recorded.')+'</header><div class="p10-folio-page"><label class="p10-textarea"><span>Resume note</span><textarea data-p-field="resume-note" maxlength="1200" rows="3">'+esc(s.resumeNote??'I established the bound. Check it at the endpoint before writing the conclusion.')+'</textarea></label>'+opts()+finish()+'</div><aside>'+eyebrow('Study record')+keyValue('Original session','50 min')+keyValue('Completed','20 min')+keyValue('Remaining','30 min')+'</aside></section>';
 if(v===3)return bench('Working-session changes','2 affected entries',table(['Record','Current','Recovery plan'],[[label('Initial study block','Real Analysis'),esc('Mon 15:00–15:50'),esc('Mon 15:00–15:20')],[label('Resume the proof','Same task'),esc('Unscheduled'),esc(dayNames[o.day]+' '+span(o.from,o.to))]])+opts(),finish());
 return bench('Open half-hour windows','Monday and Tuesday',reslots.map((q,i)=>'<div class="p10-placement-row"><div>'+dateCard(q.day,q.from,30,q.name)+'</div><span>'+label(i?'After Tuesday’s topology reading':'After the analysis block',i?'12:30–13:00 · before afternoon commitments':'20 min since the meeting ended')+'</span>'+button(s.saved===i?'Saved':'Use this opening','recover-direct',i,s.saved===i?'secondary':'primary',s.saved!==i)+'</div>').join(''),moduleFoot(label('Work retained','20 study minutes remain in Monday’s log.'),mark('30 min to recover','berry')));
}
function timerParts(s){
 const left=remainingNow(s),done=s.complete||left===0;
 const elapsed=done?(s.completedSeconds??s.timerLog?.at(-1)?.at??s.duration*60):s.duration*60-left;
 const paused=!done&&!s.started&&Boolean(s.timerLog?.length);
 return {left,elapsed,done,paused,status:done?'Interval complete':s.started?'In progress':paused?'Paused':'Ready'};
}
function refFocus(ctx,s){
 const v=ctx.v,{left,elapsed,done,paused,status}=timerParts(s);
 const timer=()=>'<div class="p10-clock" data-p-clock aria-label="Time remaining">'+timeText(left)+'</div>'+(done?small(timeText(elapsed)+' recorded'):'');
 const control=()=>actions(button(done?'Start next '+(s.nextDuration||s.duration)+' min':s.started?'Pause':paused?'Resume focus':'Start focus','timer-main','','primary'),button('Finish interval','timer-finish','','secondary',!done&&Boolean(s.started||paused)));
 const lengths=()=>actions(...[25,50].map(m=>button(m+' min','timer-duration',m,m===(s.nextDuration||s.duration)?'primary':'secondary',done||(!s.started&&!paused))));
 const check=()=>finishSteps.map((name,i)=>pickRow({name,mins:0},s.checks.includes(i),'timer-check',i,['State the condition at a point.','Choose a bound for the input.','Verify the inequality.'][i],s.checks.includes(i)?'Done':'Step '+(i+1))).join('');
 const next=finishSteps.find((_,i)=>!s.checks.includes(i))||'All proof steps checked';
 const ref=()=>summaryRow([['Study path','Real Analysis'],['Checkpoint','CP4'],['Working block','15:00–15:50']]);
 const elapsedPct=fnum(elapsed/(s.duration*60)*100);
 if(v===0){
  const dial='<div class="p10-focus-dial"><svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="94" fill="none" stroke="var(--lc-line)" stroke-width="1"/><circle cx="110" cy="110" r="91" fill="none" stroke="var(--lc-line)" stroke-width="7"/><circle data-p-clock-arc cx="110" cy="110" r="91" fill="none" stroke="var(--lc-accent)" pathLength="100" stroke-dasharray="'+elapsedPct+' 100" stroke-width="7" transform="rotate(-90 110 110)"/>'+Array.from({length:60},(_,i)=>'<path d="M110 18v'+(i%5===0?6:2.5)+'" transform="rotate('+i*6+' 110 110)" stroke="var(--lc-muted)" stroke-width="'+(i%5===0?1.4:.6)+'"/>').join('')+'</svg><div>'+eyebrow(status)+timer()+(done?'':small('minutes remaining'))+'</div></div>';
  return '<section class="p10-focus-table"><div>'+dial+control()+'</div><aside>'+eyebrow('Current working session')+h('Solve analysis problems',2)+note('Next step · '+next)+lengths()+keyValue('Scheduled finish','15:50')+'</aside></section>';
 }
 if(v===1)return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('Real Analysis · continuity')+h('A proof from the definition',2)+note('Show that f(x) = 3x + 2 is continuous at any real point a.')+'</header><div class="p10-folio-page">'+h('Working steps')+check()+'</div><aside>'+eyebrow(status)+timer()+control()+'</aside></section>';
 if(v===2)return bench('The working interval',status,'<div class="p10-timer-ribbon-head">'+timer()+control()+'</div><div class="p10-session-ruler"><span data-p-progress style="width:'+elapsedPct+'%"></span></div><div class="p10-scale"><span>Start</span><span>'+Math.round(s.duration/2)+' min</span><span>'+s.duration+' min</span></div>'+ref()+note('The focus timer tracks this interval. The 50-minute calendar reservation remains in place.'),moduleFoot(label(next,'Current proof step'),lengths()));
 if(v===3)return '<section class="p10-reading p10-reader-focus">'+eyebrow('Working note · continuity proof')+h(next,2)+'<p class="p10-math">|f(x) − f(a)| = 3|x − a|</p>'+note('For ε > 0, choose δ = ε / 3. Use the identity above to finish the implication.')+'<div class="p10-inline-clock">'+timer()+control()+'</div></section>'+bench('Proof steps',s.checks.length+' of 3 complete',check());
 const log=s.timerLog||[];
 return stack(bench('Live session',status,'<div class="p10-timer-ribbon-head">'+timer()+control()+'</div>'+ref()),bench('Session log',s.checks.length+' proof steps checked',log.length?table(['Action','Elapsed time'],log.slice(-5).reverse().map(q=>[esc(q.what),esc(timeText(q.at))])):note('Start the interval to record its first entry.')),bench('Working steps','Real Analysis',check()));
}
function refShutdown(ctx,s){
 const v=ctx.v,done=Object.keys(s.results).length,left=3-done,t=studies[s.item];
 const counts=()=>summaryRow([['For Tuesday',counted(Object.values(s.results).filter(x=>x==='Tomorrow').length,'task')],['In the inbox',counted(Object.values(s.results).filter(x=>x==='Inbox').length,'task')],['Completed',counted(Object.values(s.results).filter(x=>x==='Completed').length,'task')]]);
 const close=()=>button(s.closed?'Monday closed':'Close Monday','close-day','','primary',done===3&&!s.closed);
 const reset=()=>button('Review decisions','reopen-day','','secondary');
 const dispositionBtns=()=>actions(...outcomes.map((out,j)=>button(['Move to Tuesday','Return to inbox','Mark completed'][j],'disposition',out,j===0?'primary':'secondary',s.results[s.item]!==out)));
 const records=(revisit=false)=>table(['Study task','Disposition',revisit?'Action':'Estimate'],studies.map((q,i)=>[label(q.name,q.path),mark(s.results[i]||'Open',s.results[i]==='Completed'?'sage':'muted'),revisit?button('Revisit','revisit-disposition',i,'quiet',true,'aria-label="Revisit '+esc(q.name)+'"'):esc(minutes(q.mins))]));
 const routeSelect=i=>'<label class="p10-select p10-inline-select"><span class="lc-sr">Disposition for '+esc(studies[i].name)+'</span><select data-p-field="close-select-'+i+'"><option value="" '+(!s.results[i]?'selected':'')+'>Choose a destination</option>'+outcomes.map(q=>'<option '+(s.results[i]===q?'selected':'')+' value="'+q+'">'+q+'</option>').join('')+'</select></label>';
 const taskPicks=()=>'<div class="p10-pills">'+studies.map((q,i)=>button(q.name,'close-item',i,s.item===i?'primary':'secondary',true,'aria-pressed="'+(s.item===i)+'"')).join('')+'</div>';
 if(s.closed)return bench('Monday is closed','Daily shutdown complete',counts()+records()+(s.eveningNote?'<div class="p10-evening-record">'+eyebrow('Evening note')+note(s.eveningNote)+'</div>':''),moduleFoot(label('Next study day','Tuesday 10 November'),reset()));
 if(v===0)return stack(bench(t.name,'Unfinished study · '+t.path,summaryRow([['Estimate',minutes(t.mins)],['Source',t.path],['Current decision',s.results[s.item]||'Open']])+dispositionBtns(),moduleFoot(label(done+' of 3 reviewed',left?counted(left,'task')+' '+(left===1?'needs':'need')+' a destination.':'Every task has a disposition.'),close())),bench('Choose another task','Monday list',taskPicks()));
 if(v===1)return bench('Unfinished task register','Monday closeout',table(['Task','Estimate','Disposition'],studies.map((q,i)=>[label(q.name,q.path),esc(minutes(q.mins)),routeSelect(i)]))+counts(),moduleFoot(label(done+' of 3 resolved','Choose a destination for every task.'),close()));
 if(v===2){
  const ts=studies.map((q,i)=>({q,i})).filter(x=>s.results[x.i]==='Tomorrow');
  return stack(bench('Tuesday’s incoming study','Tue 10 Nov',ts.length?ts.map(({q})=>row(sourceInk(q.path),label(q.name,'Unscheduled · '+q.path),esc(minutes(q.mins)))).join(''):'<div class="p10-empty-slot">'+h('No study carried forward yet')+note('Tasks moved to Tuesday appear here, ready for a working session.')+'</div>'),bench('Route work from Monday',done+' of 3 reviewed',studies.map((q,i)=>'<div class="p10-placement-row"><div>'+label(q.name,q.path)+'</div><div>'+small(minutes(q.mins))+'</div>'+routeSelect(i)+'</div>').join(''),moduleFoot(label('Carryover time',minutes(sum(ts.map(x=>x.q.mins)))),close())));
 }
 if(v===3)return stack(steps(['Review work','Route tasks','Close Monday'],left===3?0:left?1:2),bench(left?t.name:'All three tasks resolved',left?'Working through Monday':'Ready to close',left?sessionPrompt('Where should this task go?',t.path+' · '+minutes(t.mins))+dispositionBtns():counts()+records(true),moduleFoot(label(done+' of 3 reviewed',left?'The next unresolved task appears after a decision.':'Review the record or finish the day.'),close())));
 return stack(bench('Evening study record','Mon 9 Nov',(left?'':moduleFoot(label('All three decisions recorded','Monday is ready to close.'),close()))+records()+'<label class="p10-textarea"><span>Evening note</span><textarea rows="2" maxlength="1200" data-p-field="evening-note">'+esc(s.eveningNote||'')+'</textarea></label>'),bench(left?'Review a remaining task':'Revisit a task',left+' unresolved',taskPicks()+dispositionBtns(),moduleFoot(label(t.name,t.path),left?close():'')));
}
function refReview(ctx,s){
 const v=ctx.v,r=reviewRows[s.row];
 const delta=q=>q[3]===null?'Untracked':q[3]===q[2]?'On estimate':(q[3]>q[2]?'+':'')+(q[3]-q[2])+' min';
 const save=(i=s.row)=>button(s.saved[i]?'Estimate saved':reviewRows[i][3]===null?'No recorded time':'Use '+reviewRows[i][3]+' min next time','review-save-row',i,'primary',reviewRows[i][3]!==null&&!s.saved[i]);
 const picks=()=>'<div class="p10-pills">'+reviewRows.map((q,i)=>button(q[0],'review-row',i,i===s.row?'primary':'secondary',true,'aria-pressed="'+(i===s.row)+'"')).join('')+'</div>';
 const info=()=>summaryRow([['Planned',minutes(r[2])],['Recorded',r[3]===null?'Unknown':minutes(r[3])],['Difference',delta(r)]]);
 const order=[0,1,2,3].sort((a,b)=>s.sort==='variance'?(reviewRows[b][3]===null?-1:Math.abs(reviewRows[b][3]-reviewRows[b][2]))-(reviewRows[a][3]===null?-1:Math.abs(reviewRows[a][3]-reviewRows[a][2])):s.sort==='estimate'?reviewRows[b][2]-reviewRows[a][2]:a-b);
 const ledger=()=>table(['Task','Planned','Recorded','Difference'],order.map(i=>{const q=reviewRows[i];return [button(q[0],'review-row',i,s.row===i?'secondary':'quiet'),esc(minutes(q[2])),esc(q[3]===null?'Unknown':minutes(q[3])),mark(delta(q),q[3]===null?'muted':'berry')];}));
 const compare='<div class="p10-paired">'+reviewRows.map((q,i)=>'<button class="p10-pair-row '+(s.row===i?'is-picked':'')+'" data-p-action="review-row" data-p-value="'+i+'" aria-pressed="'+(s.row===i)+'"><span>'+label(q[0],q[1])+'</span><span class="p10-double"><i style="width:'+q[2]/60*100+'%" class="p10-band-0"></i>'+(q[3]===null?'<small>Untracked</small>':'<i class="p10-band-1" style="width:'+q[3]/60*100+'%"></i>')+'</span><b>'+q[2]+' / '+(q[3]??'—')+' min</b></button>').join('')+'</div>';
 const footer=()=>moduleFoot(label(r[0],r[3]===null?'No actual duration available.':'Current estimate '+r[2]+' min · recorded '+r[3]+' min.'),save());
 if(v===0)return bench('Recorded study against estimate','3 of 4 tasks tracked','<div class="p10-legend"><span><i class="p10-band-0"></i>Planned</span><span><i class="p10-band-1"></i>Recorded</span></div>'+compare+summaryRow([['Tracked tasks','3 / 4'],['Planned (tracked)','1 h 40 min'],['Recorded time','1 h 45 min']]),footer());
 if(v===1)return bench('Time records','2–8 November',actions(...[['task','Task order'],['variance','Largest difference'],['estimate','Longest estimate']].map(([k,n])=>button(n,'review-sort',k,k===s.sort?'primary':'secondary',true,'aria-pressed="'+(k===s.sort)+'"')))+ledger()+note('Sketch a proof remains outside the matched-time totals because it has no recorded duration.'),footer());
 if(v===2)return stack(bench(r[0],r[1],info()+'<div class="p10-spotlight">'+(r[3]===null?note('Add a time record before adjusting this estimate.'):h(r[3]===r[2]?'The estimate matched':minutes(Math.abs(r[3]-r[2]))+' '+(r[3]>r[2]?'longer':'shorter')+' than planned',2))+'</div>',footer()),bench('Inspect another task','4 study records',picks()));
 if(v===3)return stack(bench('Planned minutes × recorded minutes','3 paired observations','<div class="p10-plot-grid">'+scatter(s)+'<div>'+h(r[0])+info()+note(r[3]===null?'This task has no plotted point.':r[3]>r[2]?'Above the diagonal · longer than estimated.':r[3]<r[2]?'Below the diagonal · shorter than estimated.':'On the diagonal · estimate matched.')+actions(save())+'</div></div>'),bench('Study records','Choose a point by task',picks()));
 const observations=reviewRows.map((q,i)=>'<button type="button" class="p10-journal-entry '+(s.row===i?'is-picked':'')+'" data-p-action="review-row" data-p-value="'+i+'" aria-pressed="'+(s.row===i)+'"><span>'+label(q[0],q[1])+'</span><span>'+label(delta(q),q[3]===null?minutes(q[2])+' planned':q[2]+' planned · '+q[3]+' recorded')+'</span></button>').join('');
 const memo='<label class="p10-textarea"><span>Review note</span><textarea data-p-field="review-note" maxlength="1200" rows="2" placeholder="What affected this week’s estimates?">'+esc(s.reviewNote||'')+'</textarea></label>';
 const selectedObservation='<aside>'+eyebrow('Selected observation')+h(r[0])+info()+actions(save())+'</aside>',evidence='<div class="p10-folio-page">'+eyebrow('Study observations')+observations+memo+'</div>';
 return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('2–8 November / review')+h('A longer proof, a shorter problem set',2)+note('Across three paired records, study took five minutes more than estimated.')+'</header>'+(ctx.device==='phone'?selectedObservation+evidence:evidence+selectedObservation)+'</section>';
}
function refExam(ctx,s){
 const v=ctx.v,p=examPlans[s.plan],saved=s.saved===s.plan;
 const apply=()=>button(saved?'Cadence saved':'Save study cadence','exam-save','','primary',!saved);
 const pick=()=>tagButtons(examPlans.map(q=>q.name),'exam-plan',s.plan);
 const track=q=>weekGrid(dayNames.map((_,d)=>q.events.filter(a=>a[1]===d).map(a=>mark(minutes(a[3]),'sage')+small(clock(a[2]))).join('')+(d===4?mark('Exam 14:30','berry'):'')));
 const events=(rev=false)=>{let ep=p.events.map(([n,d,t,m],i)=>({name:n,d,t,m,i})).concat([{name:'Real Analysis exam',d:4,t:870,m:90,i:3}]);return rev?ep.reverse():ep;};
 const log=()=>table(['Session','Date','Working time'],events().map(q=>[esc(q.name),esc(date(q.d)),esc(span(q.t,q.t+q.m))]));
 const foot=()=>moduleFoot(label(p.name,'Three sessions · 100 min of preparation.'),apply());
 if(v===0)return stack(bench('9–15 November','Practice calendar',track(p)+pick(),foot()),bench('Study sequence','Before the Friday exam',log()));
 if(v===1)return bench('Count back from the exam','Friday 13 Nov, 14:30',agenda(events(true).map(q=>({at:dayNames[q.d],title:q.name,detail:date(q.d)+' · '+span(q.t,q.t+q.m),tone:q.i===3?'busy':'study'})))+pick(),foot());
 if(v===2)return '<section class="p10-folio"><div class="p10-folio-binding"></div><header>'+eyebrow('Course notebook · Real Analysis')+h('The compactness checkpoint',2)+note('Prepare the open-cover definition and the proof for a closed interval.')+'</header><div class="p10-folio-page">'+h('Study appointments')+log()+pick()+foot()+'</div><aside>'+eyebrow('Exam record')+keyValue('Date','Fri 13 Nov')+keyValue('Time','14:30–16:00')+keyValue('Study path','Real Analysis')+note('Each rehearsal points back to CP4 Compactness.')+'</aside></section>';
 if(v===3)return bench('Two practice patterns','100 min each',pair(...examPlans.map((q,i)=>'<div class="p10-proposal '+(s.plan===i?'is-picked':'')+'">'+eyebrow('Pattern '+String.fromCharCode(65+i))+h(q.name)+track(q)+actions(button(s.plan===i?'Selected':'Choose pattern','exam-plan',i,s.plan===i?'primary':'secondary'))+'</div>')),foot());
 const selected=s.examStep??0,q=events()[selected],guides=['Write the compactness definition and name one example.','Reconstruct the finite-subcover argument without notes.','Complete a timed proof, then check the two weakest steps.','Bring the completed rehearsal and review the exam instructions.'];
 return stack(bench('Practice route','4 milestones','<div class="p10-route">'+events().map((x,i)=>'<button class="'+(selected===i?'is-picked':'')+'" data-p-action="exam-step" data-p-value="'+i+'" aria-pressed="'+(selected===i)+'"><i>'+String(i+1).padStart(2,'0')+'</i><b>'+esc(x.name)+'</b><small>'+esc(date(x.d)+' · '+clock(x.t))+'</small></button>').join('')+'</div>'+sessionPrompt(q.name,guides[selected],date(q.d)+' · '+span(q.t,q.t+q.m))),bench('Apply the study sequence','Exam remains fixed',pick(),foot()));
}
const resourceNotes={
 continuity:{label:'Problem sheet',title:'Continuity from the definition',summary:'For f(x) = 3x + 2, choose a bound for |x − a| that keeps |f(x) − f(a)| below ε.',action:'Open problem',lines:[['Study path','Real Analysis'],['Given','f(x) = 3x + 2, a ∈ ℝ, ε > 0'],['Find','A δ > 0 such that |x − a| < δ implies |f(x) − f(a)| < ε.'],['Working hint','Use |f(x) − f(a)| = 3|x − a|. Try δ = ε / 3.']]},
 vectors:{label:'Problem set',title:'Directions preserved by a linear map',summary:'Use A = diag(2, 1) to compare the effect on the two coordinate directions across your working sessions.',action:'Open problem set',lines:[['Study path','Linear Algebra'],['Matrix','A = diag(2, 1)'],['First session','Apply A to e₁ and e₂. Sketch the images on a pair of axes.'],['Second session','Solve Av = λv and compare the eigenvectors with the two sketches.']]},
 compact:{label:'Checkpoint CP4',title:'Find a finite subcover of the interval',summary:'Use the three marked open intervals to cover [0, 1], then explain what the finite-subcover condition requires for an arbitrary open cover.',action:'Open checkpoint',lines:[['Study path','Real Analysis'],['Closed interval','[0, 1]'],['Example cover','U₁ = (−0.10, 0.43), U₂ = (0.30, 0.78), U₃ = (0.68, 1.10)'],['Checkpoint','Describe a finite subcover in the example. State the universal quantifier in the definition of compactness.']]}
};
function mathPlate(k){
 const common='<rect x=".75" y=".75" width="211.5" height="103.5" rx="8" fill="var(--lc-surface)" stroke="var(--lc-line)"/>';
 const txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-family="Georgia,serif" font-size="9" fill="var(--lc-muted)">'+s+'</text>';
 let marks='';
 if(k==='vectors'){
  marks='<g stroke="var(--lc-line)" stroke-width=".7">'+Array.from({length:10},(_,i)=>'<path d="M'+(17+i*20)+' 12v80"/>').join('')+Array.from({length:5},(_,i)=>'<path d="M12 '+(13+i*18)+'h188"/>').join('')+'</g><g stroke="var(--lc-muted)" fill="none"><path d="M15 72h181M54 89V13"/></g><path d="M54 72h116m-7 -4 8 4 -8 4" stroke="var(--lc-accent)" stroke-width="3" fill="none"/><path d="M54 72V28m-4 7 4 -8 4 8" stroke="var(--lc-sage)" stroke-width="3" fill="none"/><path d="M54 78h59m-5-3 6 3 -6 3" stroke="var(--lc-gold)" stroke-width="1.8" fill="none"/>'+txt(127,66,'Ae₁ = 2e₁')+txt(62,30,'Ae₂ = e₂')+txt(93,90,'e₁');
 }else if(k==='compact'){
  marks='<path d="M14 80H201" stroke="var(--lc-muted)"/><path d="M33 74v12m145-12v12" stroke="var(--lc-ink)" stroke-width="1.6"/>';
  for(const [i,x1,x2,y,c] of [[1,18,95,28,'--lc-accent'],[2,77,146,43,'--lc-sage'],[3,132,193,58,'--lc-gold']]){
   marks+='<path d="M'+x1+' '+y+'H'+x2+'" stroke="var('+c+')" stroke-width="4"/><g fill="var(--lc-surface)" stroke="var('+c+')" stroke-width="1.8"><circle cx="'+x1+'" cy="'+y+'" r="3.4"/><circle cx="'+x2+'" cy="'+y+'" r="3.4"/></g>'+txt((x1+x2)/2-3,y-7,'U'+['₀','₁','₂','₃'][i]);
  }
  marks+=txt(31,96,'0')+txt(176,96,'1');
 }else{
  marks='<rect x="79" y="32" width="55" height="40" fill="var(--lc-soft)"/><path d="M12 81h188M46 95V10" stroke="var(--lc-muted)"/><path d="M79 80V32m55 48V32M47 32h89M47 72h89" stroke="var(--lc-accent)" stroke-dasharray="3 3" fill="none"/><path d="M52 92 153 19" fill="none" stroke="var(--lc-sage)" stroke-width="2.6"/><circle cx="106" cy="53" r="3.5" fill="var(--lc-accent)"/>'+txt(101,93,'a')+txt(74,93,'a−δ')+txt(130,93,'a+δ')+txt(13,34,'f(a)+ε')+txt(13,75,'f(a)−ε')+txt(151,19,'f(x)');
 }
 return '<svg viewBox="0 0 213 105" width="213" height="105" aria-hidden="true" focusable="false">'+common+marks+'</svg>';
}
function resourceBody(k){
 const r=resourceNotes[k];
 return '<div class="p10-resource"><figure>'+mathPlate(k)+'</figure><div>'+eyebrow(r.label)+h(r.title)+note(r.summary)+'</div>'+button(r.action,'resource',k,'secondary')+'</div>';
}
function currentContext(id,v,s,device){
 let title='',content='';
 if(id===15&&v===3){const k=studies[s.task].path==='Topology'?'compact':'continuity';title='Linked study material';content=resourceBody(k);}
 if((id===17&&(v===3||v===4))||(id===24&&(v===0||v===1))){title='Linked problem sheet';content=resourceBody('continuity');}
 if(id===19&&(v===0||v===2||v===4)){title='Linked problem set';content=resourceBody('vectors');}
 if(id===20&&(v===0||v===4)){title='Linked checkpoint';content=resourceBody('compact');}
 if(id===16&&(v===0||v===1)){
  title='Key commitments on Monday';
  content='<div class="p10-context-strip">'+fixed.filter(q=>['seminar','lunch','analysis'].includes(q.id)).map((q,i)=>'<div><span class="p10-context-glyph p10-color-'+i+'" aria-hidden="true">'+['◷','☀','ε'][i]+'</span><span>'+label(q.name,span(q.from,q.to)+' · '+q.kind)+'</span></div>').join('')+'</div>';
 }
 if(id===23&&v===4){
  title='Resume note';
  content='<div class="p10-context-note"><div>'+eyebrow('Real Analysis · unfinished proof')+h('Return to the endpoint')+note(s.resumeNote??'I established the bound. Check it at the endpoint before writing the conclusion.')+'</div>'+button('Edit note','edit-resume','','secondary')+'</div>';
 }
 if(id===25&&(v===0||v===3)&&!s.closed){
  title='Tuesday’s commitments';
  content='<div class="p10-context-strip"><div><span class="p10-context-glyph p10-color-0">10</span><span>'+label('Other commitment','15:00–16:00 · Personal')+'</span></div><div><span class="p10-context-glyph p10-color-1">10</span><span>'+label('Project meeting','15:15–16:00 · Personal')+'</span></div><div>'+label('45 min overlap','Carried tasks enter Tuesday without a fixed time.')+'</div></div>';
 }
 if(id===26&&v===4){
  title='Time record coverage';
  content='<div class="p10-context-strip"><div>'+label('3 paired records','100 min planned · 105 min recorded')+'</div><div>'+label('1 missing record','Sketch a proof · 50 min planned')+'</div><div>'+button('Inspect missing record','review-row',3,'secondary')+'</div></div>';
 }
 if(!content)return '';
 if(device==='phone')return '<details class="p10-context-fold"><summary>'+esc(title)+'</summary>'+content+'</details>';
 return '<section class="p10-context-block"><h2>'+esc(title)+'</h2>'+content+'</section>';
}

function placeTask(ctx,task,key){
 const current=ctx.state.p10,gap=availableGaps(current).find(g=>g.key===key);
 if(!studies[task]||!gap||current.allocated[task]!==undefined)return;
 if(!fitsTask(gap,task)){ctx.notify('This task needs a longer opening.');return;}
 change(ctx,s=>{
  s.allocated[task]={base:gap.base,from:gap.from};
  const next=inboxPairs(s)[0];
  if(next){s.task=next.i;selectNextGap(s,s.task);}
 },studies[task].name+' placed '+span(gap.from,gap.from+studies[task].mins)+'.');
}
function bindTouchPlacement(ctx,page){
 let drag=null,animation=0,suppressUntil=0,hold=0;
 const hit=(x,y)=>ctx.doc.elementFromPoint(x,y)?.closest('[data-p-drop]');
 function showTarget(){
  if(!drag?.active)return;
  const over=hit(drag.x,drag.y);
  if(drag.target===over)return;
  drag.target?.classList.remove('p10-touch-target');drag.target=over;
  if(over)over.classList.add('p10-touch-target');
 }
 function clear(){
  if(!drag)return;
  ctx.win.clearTimeout(hold);drag.source.draggable=true;
  drag.target?.classList.remove('p10-touch-target');drag.source.classList.remove('p10-touch-moving');drag.ghost?.remove();
  if(drag.source.hasPointerCapture?.(drag.pointer))drag.source.releasePointerCapture(drag.pointer);
  ctx.win.cancelAnimationFrame(animation);animation=0;drag=null;
 }
 function step(){
  if(!drag?.active)return;
  const bounds=ctx.root.getBoundingClientRect(),delta=drag.y<bounds.top+42?-7:drag.y>bounds.bottom-42?7:0;
  if(delta){ctx.root.scrollTop+=delta;showTarget();}
  animation=ctx.win.requestAnimationFrame(step);
 }
 function down(e){
  const source=e.target.closest('[data-p-drag]');
  if(!source||e.pointerType!=='touch'||!e.isPrimary)return;
  clear();source.draggable=false;drag={pointer:e.pointerId,source,task:Number(source.dataset.pDrag),x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,handle:e.target.closest('[data-p-grab]')};hold=ctx.win.setTimeout(activate,330);
 }
 function drawGhost(){
  drag.ghost.style.left=Math.min(Math.max(10,drag.x-50),ctx.win.innerWidth-drag.ghost.offsetWidth-9)+'px';drag.ghost.style.top=Math.max(4,drag.y-45)+'px';showTarget();
 }
 function activate(){
  if(!drag||drag.active)return;
  drag.active=true;drag.source.setPointerCapture(drag.pointer);drag.source.classList.add('p10-touch-moving');
  const ghost=ctx.doc.createElement('div');ghost.className='p10-touch-ghost';ghost.textContent=studies[drag.task].name+' · '+minutes(studies[drag.task].mins);ghost.setAttribute('aria-hidden','true');ctx.doc.body.append(ghost);drag.ghost=ghost;drawGhost();step();
 }
 function move(e){
  if(!drag||drag.pointer!==e.pointerId)return;
  const dx=Math.abs(e.clientX-drag.startX),dy=Math.abs(e.clientY-drag.startY);drag.x=e.clientX;drag.y=e.clientY;
  if(!drag.active){
   if(Math.max(dx,dy)<8)return;
   const narrow=ctx.win.matchMedia('(max-width:690px)').matches;
   if(!drag.handle&&(narrow?dx>dy:dy>dx)){clear();return;}
   activate();
  }
  e.preventDefault();drawGhost();
 }
 function finish(e){
  if(!drag||drag.pointer!==e.pointerId)return;
  const active=drag.active,task=drag.task,target=hit(e.clientX,e.clientY);clear();
  if(!active)return;
  suppressUntil=Date.now()+350;e.preventDefault();
  if(target)placeTask(ctx,task,Number(target.dataset.pDrop));
 }
 function cancel(){if(drag?.active)suppressUntil=Date.now()+350;clear();}
 function preventClick(e){if(Date.now()<suppressUntil){e.preventDefault();e.stopImmediatePropagation();}}
 ctx.on(page,'pointerdown',down);ctx.on(page,'contextmenu',e=>{if(drag)e.preventDefault();});ctx.on(ctx.doc,'pointermove',move,{passive:false});ctx.on(ctx.doc,'pointerup',finish,{passive:false});ctx.on(ctx.doc,'pointercancel',cancel);
 ctx.on(ctx.doc,'keydown',e=>{if(e.key==='Escape')cancel();});ctx.on(page,'click',preventClick,true);
 return clear;
}
function editBatch(state,edit){
 if(state.reserved&&!state.savedBatch)state.savedBatch=[...state.included];
 edit(state.included);
 state.reserved=Boolean(state.savedBatch&&state.included.length===state.savedBatch.length&&state.included.every((task,i)=>task===state.savedBatch[i]));
}
function perform(ctx,act,raw){
 const s=ctx.state.p10,n=Number(raw);
 if(act.startsWith('close-select-')){
  const ix=Number(act.slice(13));if(Number.isInteger(ix)&&studies[ix])change(ctx,a=>{a.item=ix;if(outcomes.includes(raw))a.results[ix]=raw;else delete a.results[ix];},studies[ix].name+' disposition updated.');
  return;
 }
 const direct=(key,val)=>change(ctx,a=>{a[key]=val;});
 switch(act){
  case 'resource':{const r=resourceNotes[raw];if(!r)break;ctx.modal(r.title,'<div class="p10 p10-source-dialog">'+mathPlate(raw)+r.lines.map(([a,b])=>keyValue(a,b)).join('')+'</div>');break;}
  case 'edit-resume':{ctx.modal('Edit resume note','<form class="p10" data-p-note-form><label class="p10-textarea"><span>Study resume note</span><textarea maxlength="1200" rows="4" autofocus>'+esc(s.resumeNote??'I established the bound. Check it at the endpoint before writing the conclusion.')+'</textarea></label><button class="lc-button is-primary" type="submit">Save note</button></form>',(dialog,close)=>{dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const value=dialog.querySelector('textarea').value;close();change(ctx,a=>{a.resumeNote=value;},'Resume note saved.');};});break;}
  case 'task':change(ctx,a=>{a.task=n;selectNextGap(a,n);});break;
  case 'opening':{const g=availableGaps(s).find(g=>g.key===n);if(fitsTask(g,s.task))direct('opening',n);else ctx.notify('This opening is too short for '+studies[s.task].name+'.');break;}
  case 'opening-first':change(ctx,a=>{a.opening=n;const g=selectedGap(a),fit=inboxPairs(a).find(({i})=>fitsTask(g,i));if(fit)a.task=fit.i;});break;
  case 'place-pair':{const [i,j]=raw.split(',').map(Number);placeTask(ctx,i,j);break;}
  case 'release-task':change(ctx,a=>{const old=placements(a).find(q=>q.i===n);delete a.allocated[n];a.task=n;const gap=availableGaps(a).find(g=>g.base===old.base&&g.from<=old.from&&g.to>=old.to);a.opening=gap?.key??-1;},studies[n].name+' returned to the inbox.');break;
  case 'pick-slot':{
   const html='<div class="p10 p10-options">'+availableGaps(s).map(g=>button(g.name+' · '+(fitsTask(g,n)?span(g.from,g.from+studies[n].mins):minutes(g.to-g.from)+' available'), 'pick-commit',g.key,fitsTask(g,n)?'secondary':'quiet',fitsTask(g,n))).join('')+'</div>';
   ctx.modal('Place '+studies[n].name,html,(dialog,close)=>{dialog.addEventListener('click',e=>{const b=e.target.closest('[data-p-action="pick-commit"]');if(!b||b.disabled)return;close();placeTask(ctx,n,Number(b.dataset.pValue));});});break;
  }
  case 'place':placeTask(ctx,s.task,s.opening);break;
  case 'morning-toggle':change(ctx,a=>{a.chosen=toggle(a.chosen,n);if(a.chosen.length&&!a.chosen.includes(a.first))a.first=a.chosen[0];a.saved=false;});break;
  case 'morning-step':direct('step',n);break;
  case 'first':change(ctx,a=>{a.first=n;a.chosen=[n,...a.chosen.filter(i=>i!==n)];a.saved=false;});break;
  case 'save-morning':change(ctx,a=>{a.saved=true;},'Monday study plan saved.');break;
  case 'project-slot':direct('slot',n);break;
  case 'playlist-order':change(ctx,a=>{a.playlistOrder=a.playlistOrder?0:1;});break;
  case 'playlist-pin':change(ctx,a=>{a.playlistPin=a.playlistPin===n?null:n;},s.playlistPin===n?'Projection unpinned.':'Queue projection pinned at '+clock(n)+'.');break;
  case 'batch-earlier':case 'batch-later':change(ctx,a=>{const from=a.included.indexOf(n),to=from+(act==='batch-earlier'?-1:1);if(from>=0&&to>=0&&to<a.included.length)editBatch(a,items=>{[items[from],items[to]]=[items[to],items[from]];});});break;
  case 'split-custom':direct('customMins',Math.max(30,Math.min(90,Math.round(n/15)*15)));break;
  case 'split-custom-save':change(ctx,a=>{a.savedCustom=a.customMins??60;},s.savedCustom!=null?'Study session pair updated.':'Two working sessions reserved.');break;
  case 'pin':{const unpin=s.pinned===s.slot;change(ctx,a=>{a.pinned=unpin?-1:a.slot;},unpin?'Working session unpinned.':'Study session pinned at '+clock(openings[s.slot].from)+'.');break;}
  case 'batch-item':change(ctx,a=>editBatch(a,items=>{const i=items.indexOf(n);if(i<0)items.push(n);else items.splice(i,1);}));break;
  case 'batch-save':change(ctx,a=>{a.savedBatch=[...a.included];a.reserved=true;},(s.savedBatch?'Study reservation updated':'Study hour reserved')+' on Tuesday, 10:25–11:25.');break;
  case 'split-choice':direct('plan',n);break;
  case 'split-save':change(ctx,a=>{a.saved=a.plan;},s.saved>=0?'Linear Algebra session pair updated.':'Both sessions reserved for the Linear Algebra task.');break;
  case 'objective-day':direct('day',n);break;
  case 'objective-add':if(sum(s.days)<=210)change(ctx,a=>{a.days[n]+=30;a.day=n;(a.log??=[]).push({delta:30,day:n,left:240-sum(a.days)});},'30 study minutes allocated to '+dayLong[n]+'.');break;
  case 'objective-remove':if(s.days[n]>=30)change(ctx,a=>{a.days[n]-=30;a.day=n;(a.log??=[]).push({delta:-30,day:n,left:240-sum(a.days)});},'30 study minutes returned to the weekly balance.');break;
  case 'energy-item':change(ctx,a=>{a.included=toggle(a.included,n);},(s.included.includes(n)?'Removed ':'Added ')+energyTasks[n][0]+'.');break;
  case 'break-window':direct('breakWindow',n);break;
  case 'break-save':{const ix=s.breakWindow??0,release=s.savedBreak===ix;if(!release&&breakConflict(s,ix)!==undefined)break;change(ctx,a=>{a.savedBreak=release?null:ix;},release?'Recovery break released.':'Recovery break reserved '+span(breakWindows[ix].from,breakWindows[ix].to)+'.');break;}
  case 'energy-budget':change(ctx,a=>{a.budget=n;},'Daily effort allowance set to '+n+' points.');break;
  case 'protect-choice-index':direct('target',[120,180,240][n]);break;
  case 'protect-length-index':direct('sessionLength',n===0?30:60);break;
  case 'protect-rule':{
   const p=rulePreview(s),release=s.saved===s.target&&(s.savedLength||60)===p.length;
   if(!release&&(p.incompatible||sum(p.slots.map(x=>x.m))!==s.target))break;
   change(ctx,a=>{a.saved=release?0:a.target;a.savedLength=p.length;if(release)a.locked=[];},release?'Weekly focus rule released.':p.slots.length+' focus reservations applied for '+minutes(s.target)+'.');break;
  }
  case 'protect-occurrence':change(ctx,a=>{a.locked=toggle(a.locked,raw);},s.locked.includes(raw)?'Focus occurrence unlocked.':'Focus occurrence locked.');break;
  case 'recover-direct':change(ctx,a=>{a.slot=n;a.saved=n;},'Recovery reserved for '+date(reslots[n].day)+' at '+clock(reslots[n].from)+'.');break;
  case 'replan-slot':direct('slot',n);break;
  case 'replan-save':change(ctx,a=>{a.saved=a.slot;},'Recovery session saved for '+date(reslots[s.slot].day)+'.');break;
  case 'timer-main':change(ctx,a=>{
   const remaining=remainingNow(a),newInterval=a.complete||remaining===0;let what;
   if(newInterval){a.duration=a.nextDuration||a.duration;delete a.nextDuration;delete a.completedSeconds;a.complete=false;a.left=a.duration*60;a.started=Date.now();a.checks=[];a.timerLog=[];what='Started a new interval';}
   else if(a.started){a.left=remaining;a.started=0;what='Paused';}
   else{what=a.timerLog?.length?'Resumed':'Started';a.started=Date.now();}
   (a.timerLog??=[]).push({what,at:newInterval?0:a.duration*60-remaining});
  });break;
  case 'timer-finish':change(ctx,a=>{const actual=a.duration*60-remainingNow(a);(a.timerLog??=[]).push({what:'Finished interval',at:actual});a.completedSeconds=actual;a.complete=true;a.left=0;a.started=0;},'Study interval completed.');break;
  case 'timer-check':change(ctx,a=>{a.checks=toggle(a.checks,n);});break;
  case 'timer-duration':change(ctx,a=>{if(a.complete)a.nextDuration=n;else{a.duration=n;a.left=n*60;}});break;
  case 'revisit-disposition':change(ctx,a=>{delete a.results[n];a.item=n;},studies[n].name+' reopened for review.');break;
  case 'close-item':direct('item',n);break;
  case 'reopen-day':change(ctx,a=>{a.closed=false;},'Daily review reopened.');break;
  case 'exam-step':direct('examStep',n);break;
  case 'disposition':if(outcomes.includes(raw))change(ctx,a=>{a.results[a.item]=raw;const index=studies.findIndex((_,j)=>a.results[j]===undefined);if(index>=0)a.item=index;},studies[s.item].name+' · '+raw+'.');break;
  case 'close-day':if(Object.keys(s.results).length===3)change(ctx,a=>{a.closed=true;},'Monday study day closed.');break;
  case 'review-row':direct('row',n);break;
  case 'review-sort':direct('sort',raw);break;
  case 'review-save-row':{const ix=n;if(reviewRows[ix][3]!=null)change(ctx,a=>{a.saved[ix]=reviewRows[ix][3];},'Next estimate for '+reviewRows[ix][0]+' set to '+reviewRows[ix][3]+' min.');break;}
  case 'exam-plan':direct('plan',n);break;
  case 'exam-save':change(ctx,a=>{a.saved=a.plan;},'Three study sessions reserved before Friday’s exam.');break;
 }
}
const screenRenderers=[refInbox,refMorning,refProjection,refBatch,refSplit,refObjectives,refEnergy,refProtect,refReplan,refFocus,refShutdown,refReview,refExam];
const sectionNames=['Study planning','Study planning','Study planning','Study planning','Study planning','Study planning','Study capacity','Focus planning','Study recovery','Focus','Daily review','Weekly review','Exam planning'];
const sectionDates=['Monday 9 November','Monday 9 November','Monday 9 November','Tuesday 10 November','9–15 November','9–15 November','Monday 9 November','9–15 November','Monday 9 November','Monday 9 November','Monday 9 November','2–8 November','9–15 November'];
for(const [id,k,slug,title,summary,sources,vs] of concepts){
 const ix=id-15,variants=vs.map(([name,layout,idea,tradeoff])=>({name,layout,idea,tradeoff}));
 L.register({id,slug,title,summary,group:sectionNames[ix],route:'/calendar?view='+slug,sources,variants,
  render(ctx){
   const state=ensure(ctx,id);
   const body=screenRenderers[ix](ctx,state)+currentContext(id,ctx.v,state,ctx.device);
   return '<div class="lc-page p10 p10-concept-'+k+' p10-variant-'+ctx.v+'">'+mastRender(id,k,ctx.v,sectionDates[ix])+'<div class="p10-body">'+body+'</div></div>';
  },
  bind(ctx){
   const page=ctx.root.firstElementChild;
   let tick=0;const endTouch=id===15&&ctx.v===0?bindTouchPlacement(ctx,page):null;
   function click(e){
    const b=e.target.closest('[data-p-action]');if(!b||b.disabled||!page.contains(b))return;
    const act=b.dataset.pAction,val=b.dataset.pValue;
    const keyboard=e.detail===0;
    perform(ctx,act,val);
    if(keyboard&&!ctx.doc.querySelector('dialog[open]')){
     const buttons=[...ctx.root.querySelectorAll('[data-p-action]:not(:disabled)')];
     const next=buttons.find(n=>n.dataset.pAction===act&&n.dataset.pValue===val)||buttons.find(n=>n.dataset.pAction===act)||buttons[0];
     next?.focus({preventScroll:true});
    }
   }
   function keyboardPlot(e){
    const point=e.target.closest('[role="button"][data-p-action]');
    if(!point||!['Enter',' '].includes(e.key))return;
    e.preventDefault();const value=point.dataset.pValue;perform(ctx,point.dataset.pAction,value);
    ctx.root.querySelector('.p10-plot-point[data-p-value="'+value+'"]')?.focus({preventScroll:true});
   }
   function drag(e){const el=e.target.closest('[data-p-drag]');if(!el||!e.dataTransfer)return;e.dataTransfer.setData('text/x-lemma-study-task',el.dataset.pDrag);e.dataTransfer.effectAllowed='move';}
   function over(e){if(e.target.closest('[data-p-drop]')&&e.dataTransfer?.types?.includes('text/x-lemma-study-task')){e.preventDefault();e.dataTransfer.dropEffect='move';}}
   function drop(e){const target=e.target.closest('[data-p-drop]');if(!target||!e.dataTransfer)return;const value=e.dataTransfer.getData('text/x-lemma-study-task');if(value==='')return;e.preventDefault();placeTask(ctx,Number(value),Number(target.dataset.pDrop));}
   const originalNotes=new WeakMap();
   const textKey=el=>el.dataset.pField==='resume-note'?'resumeNote':el.dataset.pField==='evening-note'?'eveningNote':el.dataset.pField==='review-note'?'reviewNote':'';
   function focusField(e){const el=e.target.closest('textarea[data-p-field]');if(el)originalNotes.set(el,el.value);}
   function inputField(e){
    const el=e.target.closest('[data-p-field]');if(!el)return;
    if(textKey(el)){ctx.state.p10[textKey(el)]=el.value.slice(0,1200);return;}
    if(el.dataset.pField==='split-custom'){
     const first=Number(el.value);page.querySelector('[data-p-split-length]').textContent=minutes(first);
     page.querySelector('[data-p-split-pair]').innerHTML=customSplitPreview(first);
     el.setAttribute('aria-valuetext',minutes(first)+' Tuesday, '+minutes(120-first)+' Wednesday');
    }
   }
   function field(e){
    const el=e.target.closest('[data-p-field]');if(!el)return;
    const key=textKey(el);
    if(key){const prev=originalNotes.get(el);ctx.state.p10[key]=el.value.slice(0,1200);if(prev!==undefined&&prev!==el.value)ctx.notify('Study note saved.',()=>{ctx.state.p10[key]=prev;ctx.redraw();});return;}
    const name=el.dataset.pField;perform(ctx,name,el.value);ctx.root.querySelector('[data-p-field="'+name+'"]')?.focus({preventScroll:true});
   }
   page.addEventListener('click',click);if(id===26)page.addEventListener('keydown',keyboardPlot);page.addEventListener('change',field);page.addEventListener('focusin',focusField);page.addEventListener('input',inputField);
   if(id===15){page.addEventListener('dragstart',drag);page.addEventListener('dragover',over);page.addEventListener('drop',drop);}
   if(id===24&&ctx.state.p10.started&&!ctx.state.p10.complete){
    tick=ctx.win.setInterval(()=>{
     const st=ctx.state.p10;
     if(st.complete||!st.started){ctx.redraw();return;}
     const r=remainingNow(st);
     if(r===0){(st.timerLog??=[]).push({what:'Interval elapsed',at:st.duration*60});st.completedSeconds=st.duration*60;st.complete=true;st.started=0;st.left=0;ctx.redraw();ctx.notify('Focus interval complete.');return;}
     page.querySelectorAll('[data-p-clock]').forEach(el=>{el.textContent=timeText(r);});
     page.querySelectorAll('[data-p-clock-arc]').forEach(el=>{el.setAttribute('stroke-dasharray',((1-r/(st.duration*60))*100)+' 100');});
     page.querySelectorAll('[data-p-progress]').forEach(el=>{el.style.width=((1-r/(st.duration*60))*100)+'%';});
    },250);
   }
   return ()=>{endTouch?.();page.removeEventListener('click',click);page.removeEventListener('keydown',keyboardPlot);page.removeEventListener('change',field);page.removeEventListener('focusin',focusField);page.removeEventListener('input',inputField);page.removeEventListener('dragstart',drag);page.removeEventListener('dragover',over);page.removeEventListener('drop',drop);if(tick)ctx.win.clearInterval(tick);};
  }
 });
}
})(globalThis.LemmaCalendar10);

(function registerCalendarConnections(L) {
  "use strict";
/* Original calendar still lifes. Drawings use the same pigment families as the app's paper illustrations. */
const ExperienceArt = (() => {
  const pigment = {
    paper: '#fff9ed', warm: '#f0dfc5', shadow: '#d9c8b8',
    ink: '#423638', berry: '#a8476d', wine: '#733349', blush: '#eecbd0',
    ochre: '#d29b48', gold: '#f3d58f', moss: '#63816c', sage: '#bdd0b7',
    blue: '#687c9a', sky: '#ced8df', violet: '#8a799d', lavender: '#d5ccde'
  };
  const P = pigment;
  const path = (d, fill = 'none', stroke = P.ink, width = 1.7, extra='') =>
    '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '" ' + extra + '/>';
  const circle = (x, y, radius, fill, stroke='none', width=1) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + radius + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '"/>';
  const rect = (x,y,w,h,rx,fill,stroke=P.ink,width=1.7) =>
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const group = (at, inner) => '<g transform="' + at + '">' + inner + '</g>';
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  function sprig(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 0Q-4 -31 6 -63M0 -13Q-7 -22 -17 -24M1 -32Q10 -39 19 -42M3 -45Q-2 -51 -9 -55','none',P.moss,2)+
      path('M-1 -12Q-22 -13 -24 -26Q-10 -28 -1 -12Z',P.sage,P.moss,1.2)+
      path('M0 -29Q6 -47 24 -46Q24 -34 0 -29Z',P.sage,P.moss,1.2)+
      path('M3 -42Q-16 -44 -16 -59Q-1 -58 3 -42Z',P.sage,P.moss,1.2)+
      path('M5 -56Q1 -70 12 -78Q18 -66 5 -56Z',P.sage,P.moss,1.2)+
      path('M-4 -16l-13 -8M6 -34l12 -8M0 -46l-12 -10M6 -59l5 -12','none',P.moss,.9));
  }
  function pen(x,y,angle=-14,scale=1) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 0L64 0 77 3.6 64 7.2H0Z',P.ochre)+path('M0 1.3h7v4.7H0Z',P.blush)+
      path('M63 0v7.2L77 3.6Z',P.warm)+path('M71 2.1l6 1.5-6 1.6Z',P.ink,'none',0)+path('M8 2.5h53','none',P.paper,1));
  }
  function lens(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M19 18l8 7-5 6-8-9Z',P.ochre)+path('M25 23q2-2 4 0l23 20q2 2-1 5l-3 3q-2 1-4-1L22 29q-1-2 1-4z',P.berry)+
      circle(0,0,27,P.ochre)+circle(0,0,26,'none',P.ink,2)+circle(0,0,21,P.sky,P.ink,1.4)+
      path('M-13 -6Q-12 -15 -4 -16M-15 0l1 -3M-5 17Q5 20 12 13','none',P.paper,2.1)+
      path('M25 29l19 16','none',P.blush,1.3));
  }
  function book(x,y,scale=1,angle=0,tone=P.berry) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 10L91 0 105 10 104 31 15 41 0 32Z',tone)+
      path('M12 18l90 -10v20L13 38Q8 29 12 18Z',P.paper)+
      path('M15 23l84 -10M15 28l84 -10M16 33l84 -10','none',P.shadow,1.1)+
      path('M0 8L90 -2 104 7 14 18Z',tone)+path('M4 10l8 5M14 11l73 -8','none',P.paper,.8)+
      path('M56 28l12 -1 1 15-7-4-5 5Z',P.ochre,P.ink,1.1));
  }
  function letter(x,y,scale=1,angle=0,fill=P.paper) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      rect(0,0,94,61,3,fill)+path('M0 5l46 31 48-31M2 58l36-28m17 1 36 26','none',P.ink,1.5)+
      path('M45 31l5 1 3 4-1 4-4 2-6-1-2-5Z',P.berry,P.wine,1.2)+path('M46 34l2 3 2-2','none',P.blush,1.1)+
      path('M8 8h15M8 12h8','none',P.shadow,1));
  }
  function spiral(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      rect(3,3,101,81,4,P.blush)+rect(0,0,99,79,3,P.paper)+
      path('M1 17h97V1H1Z',P.berry)+repeat(5,i=>path('M'+(12+i*18)+' 8q-4-9 1-12q4-1 4 6','none',P.ink,2))+
      repeat(4,i=>path('M9 '+(26+i*13)+'h81','none',P.shadow,.8))+repeat(6,i=>path('M'+(12+i*15)+' 22v49','none',P.shadow,.8))+
      path('M26 37h13v9H26Z',P.gold,'none',0)+path('M57 50h13v9H57Z',P.sage,'none',0)+circle(78,31,5,P.berry)+path('M76 31l2 2 3-4','none',P.paper,1.1));
  }
  function dial(x,y,scale=1,filled=P.paper) {
    return group('translate('+x+' '+y+') scale('+scale+')',
      path('M-8 -29h16v5H-8Z',P.ochre)+path('M-3 -32h6v3h-6Z',P.ink)+
      circle(0,0,27,P.ochre,P.ink,1.8)+circle(0,0,22,filled,P.ink,1)+
      repeat(12,i=>group('rotate('+(i*30)+')',path('M0 -20v3','none',P.ink,1.1)))+
      path('M-9 -6L0 0 9 -13','none',P.wine,2)+circle(0,0,2.3,P.berry));
  }
  function tickets(x,y,scale=1,angle=0) {
    const card=(dy,color,offset)=>group('translate('+offset+' '+dy+')',
      path('M0 0h83v11q-6 3 0 7v14H0V20q6-4 0-8Z',color)+path('M17 2v28','none',P.ink,1.1,'stroke-dasharray="2 3"')+
      circle(8,7,2.1,P.paper)+path('M24 10h38m-38 6h28m-28 6h17','none',P.ink,1.1)+repeat(5,i=>path('M'+(69+i*2)+' 8v16','none',P.ink,i%2?1.4:.7)));
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',card(0,P.sky,5)+card(10,P.gold,0));
  }
  function stack(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 5l54 -7 19 14v62l-73 8Z',P.warm)+path('M6 0l46 -5 17 13v61l-63 8Z',P.paper)+
      path('M52 -5L52 11 69 8Z',P.blush)+path('M14 17l29-3m-29 11 41-4m-41 13 48-5m-47 13 46-5m-46 13 32-3','none',P.shadow,1.5)+
      path('M11 60l9 5 16 -16','none',P.moss,2.2));
  }
  function key(x,y,angle=0,scale=1) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M5 7l40-1V1h7v6h7v8H8Z',P.ochre)+circle(0,10,11,P.gold,P.ink,1.7)+circle(0,10,4,P.paper,P.ink,1.2)+path('M12 10h29','none',P.paper,1.1));
  }
  function ledger(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 9Q29 -3 54 6Q77 -5 105 1l1 67q-28 -3-52 9Q27 68 1 78Z',P.moss)+
      path('M2 5Q28 -5 53 3Q80 -8 101 -2l1 66Q77 61 53 73Q27 63 3 73Z',P.paper)+
      path('M53 4v68','none',P.shadow,1.4)+repeat(6,i=>path('M9 '+(13+i*8)+'Q28 '+(7+i*8)+' 46 '+(13+i*8)+'M61 '+(12+i*8)+'Q81 '+(5+i*8)+' 94 '+(7+i*8),'none',P.shadow,.85))+
      path('M71 2l6-1v21l-4-3-3 5Z',P.berry,P.wine,1));
  }
  function stamp(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M-23 15l47-2 4 10-51 3Z',P.berry)+path('M-20 12l40-2 4 7-47 3Z',P.warm)+
      path('M-13 9q8-4 6-13l-3-13q0-9 10-10 9-1 11 8 0 5-3 14-2 9 6 12Z',P.ochre)+path('M-4 -21q5-4 9 0','none',P.paper,1.5));
  }
  function envelopeScene(){
    return sprig(227,138,.84,22)+letter(43,75,.96,-15,P.gold)+letter(81,76,1.37,7,P.paper)+tickets(27,133,.53,-5)+pen(172,155,-20,.78);
  }
  function availabilityScene(){
    return spiral(54,47,1.21,-6)+dial(186,108,1.35,P.paper)+sprig(217,151,.58,18)+pen(38,158,-7,.92);
  }
  function privacyScene(){
    return ledger(42,89,1.22,-8)+lens(169,81,1.08,-17)+key(180,138,-17,.82)+sprig(226,146,.58,16);
  }
  function integrationScene(){
    return stack(43,77,1.02,-9)+spiral(127,67,.98,7)+path('M94 117Q126 94 151 116m-8-10 9 10-13 3','none',P.berry,3)+sprig(231,147,.57,23)+pen(109,158,-3,.81);
  }
  function importScene(){
    return stack(50,65,1.15,-8)+stack(85,59,1.1,4)+stamp(180,113,1.04,-8)+tickets(167,133,.76,4)+sprig(235,153,.54,23);
  }
  function searchScene(){
    return book(44,122,.96,-5,P.moss)+stack(68,62,.85,5)+lens(162,83,1.3,-4)+sprig(218,147,.67,18)+pen(66,158,-5,.73);
  }
  function preferenceScene(){
    return spiral(62,54,1.22,-6)+pen(115,135,-30,1.18)+dial(196,111,.78,P.gold)+sprig(233,148,.56,12);
  }
  function recoverScene(){
    return ledger(49,82,1.31,-7)+stack(150,72,.79,8)+stamp(180,138,.72,-12)+sprig(228,147,.68,20);
  }
  function timeZoneScene(){
    return spiral(60,70,.91,-8)+dial(129,87,1.4,P.paper)+dial(194,110,.98,P.sky)+sprig(232,151,.65,18)+pen(48,152,-10,.73);
  }
  function invitationScene(){
    return letter(39,92,1.11,-11,P.blush)+stack(124,52,.96,10)+dial(185,118,.94,P.paper)+sprig(227,148,.69,18);
  }
  function studyScene(){
    return book(46,121,1.05,-4,P.moss)+ledger(63,68,1.15,-4)+pen(151,139,-34,1.06)+sprig(229,143,.76,17);
  }
  function hourglass(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M-20 -32h42q-1 18-16 29 15 13 16 35h-43q2-22 17-35-16-11-16-29Z',P.sky,P.blue,1.4)+
      path('M-13 -17h28L4 -5H0Z',P.gold,P.ochre,1.1)+path('M-14 26q5-10 16-17 11 6 16 17Z',P.gold,P.ochre,1)+
      path('M2 -5V8','none',P.ochre,1.1)+path('M-24 -36h51v6h-51zM-25 31h52v6h-52z',P.berry)+
      path('M-24 -29v58m50-58v58','none',P.ochre,1.7)+path('M-16 -26q2 9 7 14M17 24q-1-5-6-12','none',P.paper,1.4));
  }
  function globe(x,y,scale=1) {
    return group('translate('+x+' '+y+') scale('+scale+')',
      path('M-26 -36A45 45 0 0 1 25 36m-25-1 5 19m-22 2 38-2','none',P.ochre,4)+
      circle(0,0,35,P.sky,P.ink,1.5)+
      path('M-29 -17l6-8 12-6 12 3 1 8-8 7 1 8-7 2-6-4-3 -9zM-10 5l11-3 8 5-3 8-5 4-2 12-5-3-3-13zM11 -19l9 1 9 7-5 5-7-1-4 6-8-5-1-8zM19 15l10-2 2 5-6 4-7-2z',P.sage,P.moss,.9)+
      path('M-33 -8Q-3 -2 34 -8M-32 12Q-1 17 32 10M-16 -30Q-36 -2 -11 32M9 -33Q-8 -4 16 31M21 -26Q8 -3 26 20','none',P.blue,.8)+
      path('M-32 -30l6 6m50 48 7 7','none',P.ink,1.8)+circle(-26,-25,2.1,P.ochre)+circle(25,23,2.1,P.ochre));
  }
  function feather(x,y,scale=1,angle=0) {
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 0Q14-17 18-42Q35-48 48-79Q18-75 9-50Q-1-27 0 0Z',P.sage,P.moss,1.4)+
      path('M-3 7Q7 -29 44 -74M8 -25l2 -18m7 3 16-11M22-48l1-13m4 7 8-4','none',P.moss,1));
  }
  function tray(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 12l71-11 27 9-2 37-80 14L0 48Z',P.moss)+
      path('M1 13l76-10 18 7-76 13Z',P.sage)+path('M5 10l69-10 12 5-69 11Z',P.paper)+
      path('M9 6l50-9 17 4-49 10Z',P.blush)+path('M20 26l74-12-1 28-73 13Z',P.sage)+
      path('M43 32l25-4-1 9-24 4Z',P.gold)+path('M46 35l17-3','none',P.ink,.8)+
      path('M4 26l9 6m-9 0 9 5m-8 0 8 5','none',P.sage,1.1));
  }
  function ruler(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 0h95v17H0Z',P.gold)+repeat(19,i=>path('M'+(3+i*5)+' 0v'+(i%2?4:8),'none',P.ink,.85))+
      path('M5 13h83','none',P.ochre,.7)+circle(90,12,1.4,P.paper,P.ink,.7));
  }
  function foldedMap(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M0 9L29 0l32 8 25-9 3 61-27 9-31-9-29 10Z',P.paper)+
      path('M29 0l2 60 31 9-1-61Z',P.warm,'none',0)+
      path('M29 0l2 60m30-52 1 61','none',P.shadow,1.3)+
      path('M3 52q15-31 36-17T85 12','none',P.sky,7)+
      path('M10 15l13-3 1 11-14 3zm31 2 12 3 1 10-14-3zm26 27 13-4 1 11-13 4z',P.sage,P.moss,.7)+
      path('M12 45L28 31l15 1 10 9 23-24','none',P.berry,2,'stroke-dasharray="3 3"')+circle(12,45,2.4,P.paper,P.wine,1)+circle(76,17,2.4,P.berry,P.wine,1));
  }
  function ballot(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      rect(0,0,71,86,3,P.paper)+path('M0 0h71v15H0Z',P.blue)+
      repeat(3,i=>{const a=24+i*17;return rect(10,a,9,9,1,i===1?P.sage:P.paper,P.ink,1)+path('M25 '+(a+2)+'h33m-33 4h21','none',P.shadow,1.5);})+
      path('M11 46l4 4 7-9','none',P.moss,2.1)+path('M8 75h54','none',P.shadow,.8));
  }
  function signalBell(x,y,scale=1,angle=0){
    return group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+')',
      path('M-25 20Q-18 9-20-3Q-20-25-2-26Q15-28 18-7Q22 9 29 16Z',P.gold,P.ink,1.6)+
      path('M-27 19l59-6 1 6-58 7Z',P.ochre)+path('M-7 -27q-1-7 5-8 6-1 7 6','none',P.ink,2)+
      path('M-3 23q3 11 10 6 3-2 3-9','none',P.ink,2.1)+path('M-12 -5q0-10 8-14m-14 28 3-9','none',P.paper,2)+
      path('M-32-12q-5 8-3 15m60 -25q8 4 11 14','none',P.berry,1.4));
  }
  function ballotScene(){return letter(43,99,1.03,-12,P.gold)+ballot(99,52,1.05,7)+sprig(225,146,.76,16)+pen(155,144,-30,.98);}
  function topologyScene(){return foldedMap(54,76,1.02,-7)+globe(169,92,1.08)+pen(136,157,-3,.9)+sprig(225,147,.6,18);}
  function reminderScene(){return book(40,119,1.08,-5,P.blue)+spiral(78,56,.93,3)+signalBell(180,109,1.08,-10)+sprig(226,147,.63,20);}
  function rhythmScene(){return ruler(45,138,.92,-7)+spiral(57,56,1.08,-7)+hourglass(182,105,1.08,8)+sprig(230,148,.63,17);}
  function archiveScene(){return stack(61,57,1.01,-8)+tray(97,91,1.16,4)+stamp(192,137,.61,-7)+sprig(229,148,.56,16);}
  function routeScene(){return foldedMap(53,70,1.28,-6)+dial(186,112,1.05,P.paper)+pen(77,154,-8,.81)+sprig(232,147,.61,13);}
  function letterScene(){return letter(48,84,1.42,-6,P.paper)+feather(194,134,1.03,0)+tickets(80,136,.65,4)+sprig(228,150,.48,15);}
  function overlaysScene(){return spiral(44,69,1.08,-12)+spiral(87,67,.96,6)+key(167,130,-12,.91)+sprig(226,147,.67,15);}
  function filingScene(){return tray(46,98,1.22,-5)+stack(94,51,.9,6)+lens(181,106,.86,7)+sprig(228,147,.60,14);}

  const scenes = {ballot:ballotScene,globe:topologyScene,reminder:reminderScene,rhythm:rhythmScene,archive:archiveScene,route:routeScene,letter:letterScene,overlays:overlaysScene,filing:filingScene,availability:availabilityScene,sharing:envelopeScene,privacy:privacyScene,integrations:integrationScene,import:importScene,search:searchScene,preferences:preferenceScene,recovery:recoverScene,zones:timeZoneScene,invite:invitationScene,study:studyScene};
  function draw(name) {
    const body = (scenes[name] || studyScene)();
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 26 252 151" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false" class="experience-illustration"><ellipse cx="139" cy="153" rx="95" ry="7" fill="'+P.shadow+'" opacity=".37"/>'+circle(192,62,25,P.gold,'none')+'<g opacity=".70">'+path('M36 139Q100 138 149 151T240 148','none',P.shadow,1.2)+path('M48 149Q103 149 131 154M187 156q25 1 49-1','none',P.shadow,.9)+'</g>'+body+'</svg>';
  }
  return {draw};
})();

  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const range = (length, callback) => Array.from({length}, (_, index) => callback(index)).join('');
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const sources = {
    googleAvailability:'https://support.google.com/calendar/answer/6294878?hl=en',
    googleBooking:'https://support.google.com/calendar/answer/11423292?hl=en',
    googleZones:'https://support.google.com/calendar/answer/37064?hl=en',
    googleReplies:'https://support.google.com/calendar/answer/37135?hl=en',
    googleAlerts:'https://support.google.com/calendar/answer/37242?hl=en',
    notionScheduling:'https://www.notion.com/help/availability-blocking-and-time-zones',
    notionBlocking:'https://www.notion.com/help/blocking',
    notionSetup:'https://www.notion.com/help/guides/getting-started-with-notion-calendar',
    outlookAssistant:'https://support.microsoft.com/en-us/outlook/use-the-scheduling-assistant-and-room-finder-for-meetings-in-outlook',
    outlookPoll:'https://support.microsoft.com/en-us/outlook/scheduling-poll-voting',
    fantasticalPoll:'https://flexibits.com/fantastical/help/proposals',
    fantasticalTravel:'https://flexibits.com/fantastical/help/travel-time',
    fantasticalSearch:'https://flexibits.com/fantastical/help/editing-events-and-tasks',
    fantasticalReplies:'https://flexibits.com/fantastical/help/invitations',
    morgenZones:'https://www.morgen.so/guides/manage-multiple-time-zones-in-your-calendar',
    googleSync:'https://developers.google.com/workspace/calendar/api/guides/sync',
    appleSync:'https://support.apple.com/en-us/102543',
    accessibility:'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements',
    picker:'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/',
    dates:'https://m3.material.io/components/date-pickers/',
    apple:'https://support.apple.com/guide/calendar/add-modify-or-delete-events-icalwr13-events/27.0/mac/27',
    sharing:'https://developers.google.com/workspace/calendar/api/concepts/sharing',
    ical:'https://www.rfc-editor.org/rfc/rfc5545.html'
  };
  const h = text => '<h2 class="cx-h2">'+escape(text)+'</h2>';
  const label = text => '<div class="cx-label">'+escape(text)+'</div>';
  const p = text => '<p class="cx-copy">'+escape(text)+'</p>';
  const item = (title, desc, trailing='', tone='') => '<div class="cx-item '+tone+'"><div><strong>'+escape(title)+'</strong><small>'+escape(desc)+'</small></div>'+trailing+'</div>';
  const box = (content, cls='') => '<section class="cx-box '+cls+'">'+content+'</section>';
  const action = (text, verb, value='', variant='secondary', extra='') => '<button type="button" class="lc-button is-'+variant+' cx-btn" data-cx="'+escape(verb)+'" data-value="'+escape(value)+'" '+extra+'>'+escape(text)+'</button>';
  const choose = (text, verb, val, active, meta='', accessibleName='') => '<button type="button" class="cx-choice'+(active?' cx-active':'')+
    '" data-cx="'+escape(verb)+'" data-value="'+escape(val)+'" aria-pressed="'+Boolean(active)+'"'+
    (accessibleName?' aria-label="'+escape(accessibleName)+'"':'')+'><span>'+escape(text)+'</span>'+(meta?'<small>'+escape(meta)+'</small>':'')+'</button>';
  const set = (buttons, name='Choices') => '<div class="cx-set" role="group" aria-label="'+escape(name)+'">'+buttons+'</div>';
  const icon = (ctx,key) => ctx.ui.icon(key,17);
  const art = name => '<div class="cx-art">'+ExperienceArt.draw(name)+'</div>';
  const aside = (artName,title,description,extra='') => '<aside class="cx-aside">'+art(artName)+h(title)+p(description)+extra+'</aside>';
  const split = (main, detail) => '<div class="cx-split"><div class="cx-main">'+main+'</div>'+detail+'</div>';
  const note = (ctx, glyph, title, detail) => '<div class="cx-note">'+icon(ctx,glyph)+'<div><strong>'+escape(title)+'</strong><small>'+escape(detail)+'</small></div></div>';
  const tableHints={
    'Participant availability':'Scroll sideways to compare all four candidate times.',
    'Responses by time':'Scroll sideways to compare all three times.',
    'Filtered calendar results':'Scroll sideways to see each study path and kind.',
    'Calendar sharing policies':'Scroll sideways to compare all access levels.',
    'Local times for six Kolkata starts':'Scroll sideways to compare cities and select a start.',
    'Conflicting fields':'Scroll sideways to compare both copies.',
    'Calendar import preview':'Scroll sideways to review times and select records.'
  };
  function table(headers,rows,caption='') {
    const name=caption||headers.join(', '),hintId='cx-hint-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
    const columns=headers.map(text=>'<th scope="col">'+escape(text)+'</th>').join('');
    const content=rows.map(row=>'<tr>'+row.map((value,i)=>i?'<td>'+value+'</td>':'<th scope="row">'+value+'</th>').join('')+'</tr>').join('');
    const hint=tableHints[caption]||'Scroll sideways to see every column.';
    return '<div class="cx-table-container"><div class="cx-table-hint" id="'+hintId+'" hidden><span aria-hidden="true">↔</span><span>'+escape(hint)+'</span></div>'+
      '<div class="cx-table-scroll" tabindex="0" role="region" aria-label="'+escape(name)+'"><table class="cx-table">'+
      (caption?'<caption class="lc-sr">'+escape(caption)+'</caption>':'')+'<thead><tr>'+columns+'</tr></thead><tbody>'+content+'</tbody></table></div></div>';
  }
  const badge = (text,tone='berry') => '<span class="cx-badge cx-'+tone+'">'+escape(text)+'</span>';
  const field = (name,control) => '<label class="cx-field"><span>'+escape(name)+'</span>'+control+'</label>';
  const select = (key,options,value) => '<select data-cx-input="'+key+'">'+options.map(pair=>'<option value="'+escape(pair[0])+'"'+(String(pair[0])===String(value)?' selected':'')+'>'+escape(pair[1])+'</option>').join('')+'</select>';
  const commit = (ctx, text, key='saved') => {const previous=ctx.state[key];ctx.state[key]=true;ctx.redraw();ctx.notify(text,()=>{ctx.state[key]=previous;ctx.redraw();});};
  const pick = (ctx,key,val) => {ctx.state[key]=val;ctx.state.saved=false;ctx.redraw();};
  const receipt = (ctx,title,detail) => '<div class="cx-receipt" role="status">'+icon(ctx,'check')+'<div><strong>'+escape(title)+'</strong><span>'+escape(detail)+'</span></div></div>';
  const clock = min => String(Math.floor((min+1440)%1440/60)).padStart(2,'0')+':'+String((min+1440)%60).padStart(2,'0');
  const rowButtons = (items,key,selected) => set(items.map((item,i)=>choose(item[0],key,i,i===selected,item[1])).join(''));
  const bands = (head,rows,from,to,step=60) => {
    const tickValues=[];
    for(let value=from;value<=to;value+=step)tickValues.push(value);
    if(tickValues.at(-1)!==to)tickValues.push(to);
    const percent=value=>(value-from)*100/(to-from);
    const ticks=tickValues.map((value,i)=>'<time class="cx-tick-'+(i===0?'start':i===tickValues.length-1?'end':'inner')+
      '" style="left:'+percent(value)+'%">'+(value===1440?'24:00':clock(value))+'</time>').join('');
    const axis='<div class="cx-band-axis"><span></span><div>'+ticks+'</div></div>';
    const tracks=rows.map(([title,segments])=>{
      const slots=segments.map(([start,end,tone,title])=>{
        const full=title+', '+clock(start)+'–'+clock(end);
        return '<span class="cx-band-block cx-'+tone+'" style="left:'+percent(start)+'%;width:'+(end-start)*100/(to-from)+
          '%" title="'+escape(full)+'"><i>'+escape(title)+'</i></span>';
      }).join('');
      return '<div class="cx-band-row"><strong>'+escape(title)+'</strong><div class="cx-band-track">'+slots+'</div></div>';
    }).join('');
    return '<div class="cx-bands" style="--cx-band-step:'+step*100/(to-from)+'%" role="group" aria-label="'+escape(head)+'">'+axis+tracks+'</div>';
  };
  const axisLegend = entries => '<div class="cx-legend">'+entries.map(([key,text])=>'<span><i class="cx-'+key+'"></i>'+escape(text)+'</span>').join('')+'</div>';
  const dayStrip = (selected,verb,days=5) => '<div class="cx-daystrip" role="group" aria-label="Week of 9 November 2026">'+range(days,i=>
    '<button type="button" class="'+(i===selected?'cx-day-selected':'')+'" aria-pressed="'+(i===selected)+'" aria-label="'+
    ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][i]+' '+(9+i)+' November 2026" data-cx="'+verb+'" data-value="'+i+'">'+
    '<small>'+weekdays[i]+'</small><strong>'+(9+i)+'</strong></button>')+'</div>';
  const listing = entries => '<ol class="cx-list">'+entries.map(([prefix,title,meta])=>'<li><span>'+escape(prefix)+'</span><div><strong>'+escape(title)+'</strong><small>'+escape(meta)+'</small></div></li>').join('')+'</ol>';
  const footer = (summary,actionHtml) => '<div class="cx-footer"><span>'+escape(summary)+'</span><div>'+actionHtml+'</div></div>';
  function analogFace(minutes, endMinutes=null, tone='berry') {
    const colors={berry:['#a8476d','#f3d7df','#783c55'],gold:['#bd8a3c','#f5deb0','#795823'],sage:['#668c76','#d7e5d9','#496753'],blue:['#6484aa','#d9e5ed','#4b637e']};
    const [ink,wash,edge]=colors[tone]||colors.berry;
    const point=(angle,r)=>[50+r*Math.sin(angle*Math.PI/180),50-r*Math.cos(angle*Math.PI/180)];
    const minuteAngle=minutes%60*6,hourAngle=(minutes%720)/2;
    const hand=(a,r)=>{const [x,y]=point(a,r);return 'M50 50L'+x.toFixed(2)+' '+y.toFixed(2);};
    let wedge='';
    if(endMinutes!==null&&endMinutes>minutes){
      const delta=(endMinutes-minutes)*.5,b=point(hourAngle+delta,32),a=point(hourAngle,32);
      wedge='<path d="M50 50L'+a.join(' ')+'A32 32 0 '+(delta>180?1:0)+' 1 '+b.join(' ')+'Z" fill="'+wash+'" stroke="'+ink+'" stroke-width="1.2"/>';
    }
    const ticks=range(60,i=>'<path d="M50 12v'+(i%5===0?6:2.4)+'" transform="rotate('+(i*6)+' 50 50)" stroke="'+(i%5===0?edge:'#cbbdae')+'" stroke-width="'+(i%5===0?'1.7':'.7')+'"/>');
    return '<svg viewBox="0 0 100 100" class="cx-clockface" aria-hidden="true" focusable="false"><ellipse cx="51" cy="91" rx="36" ry="4" fill="#b8a99b" opacity=".3"/>'+
      '<circle cx="50" cy="50" r="42" fill="'+wash+'" stroke="'+edge+'" stroke-width="2"/><circle cx="50" cy="50" r="37.5" fill="#fffaf0" stroke="'+edge+'" stroke-width=".8"/>'+
      wedge+ticks+'<path d="'+hand(hourAngle,19)+'" fill="none" stroke="'+edge+'" stroke-width="3.5" stroke-linecap="round"/>'+
      '<path d="'+hand(minuteAngle,29)+'" fill="none" stroke="'+ink+'" stroke-width="1.8" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="'+ink+'"/>'+
      '<path d="M22 25q4-5 10-8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
  }
  function seatingFigure(people) {
    const chairs=people.map((yes,i)=>{
      const x=[30,84,138][i],base=yes?'#b6d1be':'#ead39e',line=yes?'#547961':'#8c6d31';
      return '<g transform="translate('+x+' 0)"><path d="M-12 26q0-5 5-5H8q5 0 5 5l-1 13h-23z" fill="'+base+'" stroke="'+line+'" stroke-width="1.5"/>'+
        '<path d="M-13 38h27v5h-27zM-9 43v11m19-11v11" fill="'+base+'" stroke="'+line+'" stroke-width="1.3"/>'+
        '<path d="'+(yes?'M-4 29l3 3 6-7':'M-4 29h8')+'" stroke="'+line+'" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
    }).join('');
    return '<svg class="cx-seats" viewBox="0 0 168 58" aria-hidden="true" focusable="false"><path d="M9 56q77-10 152-1" fill="none" stroke="#d2c5b6" stroke-width="2"/>'+chairs+
      '<path d="M14 34l136-1 6 5-140 2z" fill="#ecdfc9" stroke="#766359" stroke-width="1.2"/><path d="m26 40-2 12m119-12 3 12" stroke="#766359" stroke-width="2"/>'+
      '<path d="m66 30 17-2 9 3-18 2z" fill="#b98399" stroke="#765263" stroke-width=".7"/>'+
      '<path d="M104 33l-2-8 6-1 2 8z" fill="#e5be82" stroke="#8a704b" stroke-width=".7"/></svg>';
  }
  function ballotMark(answer='') {
    const mark=answer==='Yes'?'M32 33l6 7 14-16':answer==='No'?'M32 26l17 17m0-17-17 17':answer==='Maybe'?'M33 34h16':'M33 34h2m6 0h2m6 0h2';
    return '<svg viewBox="0 0 83 60" class="cx-ballot-art" aria-hidden="true"><path d="M11 49l52-8 12 4-51 10z" fill="#d1c2b4" opacity=".5"/>'+
      '<path d="M13 12l50-5 4 37-50 5z" fill="#eecbd0" stroke="#805a66" stroke-width="1.2"/><path d="M20 8l47 1-1 35-47-2Z" fill="#fff9ed" stroke="#766359" stroke-width="1.3"/>'+
      '<path d="M21 9l45 1v7l-46-1z" fill="#788cb0"/><path d="M25 21l12 .3m-12 3 8 .3" stroke="#d0c1b5" stroke-width="1"/>'+
      '<path d="'+mark+'" stroke="#8c4261" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function subjectPlate(pathName) {
    const axes='<path d="M18 47h82M34 55V9" stroke="#a99b92" fill="none" stroke-width="1.1"/>';
    const shapes={
      'Real Analysis':axes+'<path d="M37 42h45v-15H37Z" fill="#e8cfdb"/><path d="M23 51c12-3 19-19 30-18s15 12 30-13 17-9 21-11" stroke="#974368" stroke-width="2.6" fill="none"/><path d="M50 52V31m24 21V29" stroke="#a86b85" stroke-dasharray="2 3"/><circle cx="58" cy="34" r="3" fill="#efc071" stroke="#8d6741"/>',
      'Topology':'<ellipse cx="61" cy="32" rx="35" ry="18" transform="rotate(-12 61 32)" fill="#c9cae1" stroke="#69698c" stroke-width="1.5"/><ellipse cx="61" cy="31" rx="17" ry="6" transform="rotate(-12 61 31)" fill="#fcf8ec" stroke="#69698c"/><path d="M28 34q16-21 36-21m-27 31q-2-8 7-15m14 20q-7-7 0-13m16 9q-6-6-1-14m10 9q-4-8-2-15" stroke="#8389a6" stroke-width=".9" fill="none"/><circle cx="39" cy="24" r="3" fill="#b86887"/>',
      'Linear Algebra':axes+'<path d="M35 46l24-24 34 4-24 23z" fill="#c5d9c5" stroke="#6d8c70"/><path d="M35 46l24-24m-7 3 7-3-2 8M35 46l34 3m-6-4 6 4-7 2" fill="none" stroke="#695b82" stroke-width="2"/><path d="M47 35l35 3m-29 9 24-23" fill="none" stroke="#88a28e" stroke-width="1"/>',
      'Personal':'<path d="M27 12l52 5-3 35-52-5z" fill="#f0d8bc" stroke="#8f7457" stroke-width="1.5"/><path d="M30 9l54 4-3 34-53-3z" fill="#fff8e8" stroke="#8f7457" stroke-width="1.2"/><path d="M30 20l52 4m-38-18-1 10m28-8-1 10" stroke="#9e5772" stroke-width="2.2"/><circle cx="60" cy="33" r="6" fill="#c67d97"/>'};
    return '<svg class="cx-subject-plate" viewBox="0 0 120 62" aria-hidden="true"><rect x="1" y="1" width="118" height="60" rx="6" fill="#faf4e8" stroke="#d5c8bc"/>'+shapes[pathName]+'</svg>';
  }

  function specimen(name, title, detail, setting = '') {
    return '<div class="cx-specimen '+escape(setting)+'"><div class="cx-specimen-copy">'+
      h(title)+p(detail)+'</div>'+art(name)+'</div>';
  }
  function initials(name) {
    return name==='You'?'Y':name.split(' ').map(word=>word[0]).slice(0,2).join('');
  }
  function groupMarks(ctx, available) {
    return '<div class="cx-groupmarks" role="img" aria-label="'+escape(available.map((v,i)=>participants[i]+(v?' available':' busy')).join(', '))+'">'+
      available.map((yes,i)=>'<span class="cx-personmark '+(yes?'is-free':'is-busy')+'" title="'+
        escape(participants[i]+(yes?' available':' busy'))+'">'+ctx.ui.avatar(initials(participants[i]),yes?'sage':'gold')+
        '<i aria-hidden="true">'+(yes?'✓':'–')+'</i></span>').join('')+'</div>';
  }
  function page(ctx,title,eyebrow,description,body) {
    return '<div class="lc-page cx-page cx-device-'+escape(ctx.device)+' cx-screen-'+ctx.v+'">'+ctx.ui.heading(title,eyebrow,description)+body+'</div>';
  }
  function variants(rows) { return rows.map(([name,layout,idea,tradeoff])=>({name,layout,idea,tradeoff})); }
  function register(id, slug, title, summary, refs, variantsList, renderer, behavior) {
    L.register({id,slug,title,group:'Calendar connections',route:'/calendar/'+slug,summary,sources:refs.map(s=>sources[s]),variants:variants(variantsList),
      render(ctx){return renderer(ctx);},
      bind(ctx){
        const restore = fn => {const active=ctx.doc.activeElement;const target=active?.closest?.('[data-cx],[data-cx-input]');const data=target?[target.getAttribute('data-cx'),target.getAttribute('data-cx-input'),target.getAttribute('data-value'),target.localName]:null;fn();if(!data||ctx.doc.activeElement?.closest?.('[role=dialog],dialog'))return;const found=Array.from(ctx.root.querySelectorAll('[data-cx],[data-cx-input]')).find(el=>el.getAttribute('data-cx')===data[0]&&el.getAttribute('data-cx-input')===data[1]&&el.getAttribute('data-value')===data[2]&&el.localName===data[3]);if(!ctx.doc.activeElement||ctx.doc.activeElement===ctx.doc.body){
          const fallback=ctx.root.querySelector('.cx-receipt,[data-cx="reset"],.cx-searchheading h2,.lc-heading h1');
          const focusTarget=found&&!found.disabled?found:fallback;
          if(focusTarget){if(!focusTarget.matches('button,input,select,textarea,a,[tabindex]'))focusTarget.tabIndex=-1;focusTarget.focus({preventScroll:true});}
        }};
        ctx.on(ctx.root,'click',event=>{
          const el=event.target.closest('[data-cx]');if(!el||!ctx.root.contains(el)||el.disabled)return;
          restore(()=>behavior(ctx,el.dataset.cx,el.dataset.value,el));
        });
        if(id===40&&ctx.v===0)ctx.on(ctx.root,'input',event=>{
          const input=event.target.closest('[data-cx-input="firstTitle"]');if(input)behavior(ctx,'firstTitle',input.value,input);
        });
        ctx.on(ctx.root,'change',event=>{
          const el=event.target.closest('[data-cx-input]');if(el)restore(()=>behavior(ctx,el.dataset.cxInput,el.value,el));
        });
        ctx.on(ctx.root,'submit',event=>{
          const el=event.target.closest('form[data-cx-form]');if(!el)return;event.preventDefault();behavior(ctx,el.dataset.cxForm,'',el);
        });
        const scrollTables=Array.from(ctx.root.querySelectorAll('.cx-table-scroll'));
        if(scrollTables.length){
          const updateHints=()=>scrollTables.forEach(region=>{
            const hint=region.previousElementSibling,scrollable=region.scrollWidth>region.clientWidth+1;
            hint.hidden=!scrollable;region.tabIndex=scrollable?0:-1;
            if(scrollable)region.setAttribute('aria-describedby',hint.id);else region.removeAttribute('aria-describedby');
          });
          updateHints();
          if(ctx.win.ResizeObserver){
            const observer=new ctx.win.ResizeObserver(updateHints);
            scrollTables.forEach(region=>observer.observe(region));
            return ()=>observer.disconnect();
          }
          ctx.on(ctx.win,'resize',updateHints);
        }
      }});
  }
  const conflictPlans=[
    {label:'Move project meeting',time:'16:00–16:45',a:[900,960],b:[960,1005],note:'Starts as the other commitment ends.'},
    {label:'Start the commitment earlier',time:'14:15–15:15',a:[855,915],b:[915,960],note:'Keeps the project meeting at 15:15.'},
    {label:'Leave a 15-minute break',time:'16:15–17:00',a:[900,960],b:[975,1020],note:'Adds a quarter hour between both blocks.'}
  ];
  const conflictVariants=[
    ['Overlap ruler','Two timed lanes','Read both blocks against a common time scale and choose where to move one.','Precise when start times are close. The two lanes take vertical space.'],
    ['Block comparison','Side-by-side event briefs','Read the obligations and pick which one can move.','Preserves each title and duration, with less emphasis on the whole day.'],
    ['Replacement windows','Original-to-proposed interval ledger','Compare the old and new times for three compatible moves, then select one.','Fast when the proposed moves fit.'],
    ['Before and after','Paired timeline','Compare the current and proposed sequence before applying a change.','Makes the change explicit and repeats the two source events.'],
    ['Constraint worksheet','Protection choices and revised schedule','Choose a block or break to protect, then inspect and apply the resulting schedule.','Useful for a first conflict and slower for experienced planners.']
  ];
  register(28,'resolve-conflicts','Resolve conflicts','Choose which Tuesday block moves and inspect the resulting schedule.',['fantasticalSearch','accessibility','notionScheduling'],conflictVariants,ctx=>{
    const idx=ctx.state.choice??0,saved=ctx.state.saved,plan=conflictPlans[idx],time=(pair)=>clock(pair[0])+'–'+clock(pair[1]);
    const rows=(changed)=>[['Other commitment',[[...(changed?plan.a:[900,960]),'gold','Busy']]],['Project meeting',[[...(changed?plan.b:[915,960]),'berry','Project']]]];
    const timeline=(changed,preview=false)=>{const lanes=rows(changed);if(preview){const moved=idx===1?plan.a:plan.b;lanes.push(['Proposed move',[[...moved,'proposed',idx===1?'Other commitment':'Project meeting']]]);}return bands('Tuesday blocks',lanes,840,1020,60);};
    const options=conflictPlans.map((v,i)=>choose(v.label,'plan',i,idx===i,v.time));
    const save=action(saved?'Applied in preview':'Apply move','apply','',saved?'secondary':'primary',''+(saved?'disabled':''));
    const result=saved?receipt(ctx,'Overlap resolved',time(plan.a)+' and '+time(plan.b)):'';
    const side=aside('availability','Tuesday, 10 November','Both blocks belong to your personal calendar.',note(ctx,'clock','45 minutes','Original overlap · 15:15–16:00'));
    let body;
    if(ctx.v===0)body=split(box(label(saved?'Revised schedule':'Original schedule')+h('Tuesday afternoon')+timeline(saved,!saved)+axisLegend([['gold','Other commitment'],['berry','Project meeting'],...(!saved?[['proposed','Proposed move']]:[])])+h('Move to')+set(options.join(''))+footer(plan.note,save)),side);
    if(ctx.v===1)body=box('<div class="cx-duet">'+[['Other commitment','15:00–16:00','60 minutes','gold'],['Project meeting','15:15–16:00','45 minutes','berry']].map(([t,tm,m,c])=>'<article class="cx-brief cx-'+c+'">'+analogFace(c==='gold'?900:915,960,c)+badge(m,c)+h(t)+'<div class="cx-bigtime">'+tm+'</div>'+p('Personal · Tuesday 10 November')+'</article>').join('')+'</div>'+h('Which block can move?')+set(options.join(''))+footer(plan.note,save));
    if(ctx.v===2) {
      const replacements=conflictPlans.map((option,i)=>{
        const moved=i===1?option.a:option.b;
        const origin=i===1?[900,960]:[915,960];
        return '<article class="cx-replacement"><div><strong>'+option.label+'</strong><small>'+option.note+'</small></div>'+
          '<div class="cx-changeinterval"><del>'+time(origin)+'</del><span aria-hidden="true">→</span><ins>'+time(moved)+'</ins></div>'+
          choose(i===idx?'Selected':'Use this time','plan',i,i===idx)+'</article>';
      }).join('');
      body=box(specimen('rhythm','Three available moves','Compare the original and replacement times for Tuesday’s two commitments.')+
        '<div class="cx-replacements">'+replacements+'</div>'+footer('Tuesday 10 November · Asia/Kolkata',save),'cx-docket');
    }
    if(ctx.v===3)body=box('<div class="cx-change-head">'+art('rhythm')+'<div>'+h('Compare the revision')+p('Both views use the same Tuesday afternoon scale.')+'</div></div>'+set(options.join(''))+footer(plan.note,save)+'<div class="cx-compare-time"><div>'+label('Before')+timeline(false)+'</div><div>'+label('After')+timeline(true)+'</div></div>');
    if(ctx.v===4) {
      const constraints=[['Keep the other commitment','Move Project meeting'],['Keep the project meeting','Move Other commitment'],['Keep a break','Leave 15 minutes between blocks']];
      const choices=constraints.map(([t,m],i)=>choose(t,'plan',i,i===idx,m)).join('');
      body=box('<div class="cx-workhead">'+art('study')+'<div>'+label('Repair worksheet')+h('What do you want to protect?')+
        p('Select a constraint to build a revised two-block schedule.')+'</div></div>'+
        set(choices,'Scheduling constraint')+h('Revised Tuesday')+
        '<div class="cx-runofshow">'+[[plan.a,'Other commitment','gold'],[plan.b,'Project meeting','berry']].map(([t,n,c])=>
          '<article class="cx-runitem cx-'+c+'"><time>'+time(t)+'</time><strong>'+n+'</strong></article>').join('')+'</div>'+
        footer('The two original durations are preserved.',save),'cx-worksheet');
    }
    return page(ctx,'Resolve a conflict','Tuesday 10 November',saved?'The revised Tuesday schedule preserves the duration of both blocks.':'Other commitment and Project meeting overlap from 15:15 to 16:00.',result+body);
  },(ctx,verb,val)=>{if(verb==='plan')pick(ctx,'choice',+val);if(verb==='apply')commit(ctx,'Moved the block in this preview.');});

  const participants=['You','Mira Sen','Ishan Rao'];
  const slots=[
    {day:'Tue 10 Nov',start:735,end:785,availability:[true,true,true]},
    {day:'Wed 11 Nov',start:840,end:890,availability:[true,true,false]},
    {day:'Thu 12 Nov',start:900,end:950,availability:[true,true,true]},
    {day:'Fri 13 Nov',start:900,end:950,availability:[true,false,true]}
  ];
  const slotName=s=>s.day+' · '+clock(s.start)+'–'+clock(s.end);
  const count=s=>s.availability.filter(Boolean).length;
  const slotChoice=(idx,key='slot')=>set(slots.map((s,i)=>choose(s.day,key,i,i===idx,clock(s.start)+'–'+clock(s.end))).join(''),'Suggested times');
  register(29,'find-shared-time','Find shared time','Compare the study group’s overlapping availability for a 50-minute session.',['googleAvailability','outlookAssistant'],[
    ['Availability matrix','People by proposal','Inspect each member’s availability for four candidate intervals.','Exposes missing availability and requires horizontal comparison.'],
    ['Compatible openings','Ranked interval list','Start with intervals everyone can attend, then inspect exceptions.','Best for a quick shortlist.'],
    ['Week sweep','Date-first day selector','Choose a day, then inspect that day’s group availability.','Suitable when one day is flexible and preferred.'],
    ['Attendee lanes','Required participants and time tracks','Mark study partners as required or optional and find the next candidate that fits the required group.','Shows whose attendance affects the choice.'],
    ['Slot dossier','Candidate briefing card','Step through one proposal at a time and inspect the participants.','Keeps the mobile view focused and serializes comparison.']
  ],ctx=>{
    const idx=ctx.state.slot??0,s=slots[idx],members=s.availability.map((free,i)=>item(participants[i],free?'Available for 50 minutes':'Busy during this window',badge(free?'Free':'Busy',free?'sage':'gold'))).join('');
    const save=action(ctx.state.saved?'Draft saved':'Save meeting draft','apply','',ctx.state.saved?'secondary':'primary',ctx.state.saved?'disabled':'');
    const side=aside('availability','Topology study group','Find a 50-minute block for three people in Asia/Kolkata.',note(ctx,'users','3 participants','You, Mira Sen and Ishan Rao'));
    const foot=footer(slotName(s)+' · '+count(s)+'/3 free',save);
    let body;
    if(ctx.v===0)body=split(box(h('Compare candidate times')+table(['Person',...slots.map(x=>x.day)],participants.map((person,i)=>[escape(person),...slots.map((v,j)=>choose(v.availability[i]?'Free':'Busy','slot',j,j===idx,clock(v.start),person+', '+slotName(v)+', '+(v.availability[i]?'free':'busy')))]),'Participant availability')+foot),side);
    if(ctx.v===1) {
      const card=i=>'<article class="cx-opening"><div class="cx-opening-date"><small>'+slots[i].day.split(' ')[0]+'</small><b>'+slots[i].day.split(' ')[1]+'</b></div>'+
        '<div><strong>'+clock(slots[i].start)+'–'+clock(slots[i].end)+'</strong><small>'+
        (count(slots[i])===3?'All participants are available.':participants[slots[i].availability.indexOf(false)]+' is busy during this window.')+'</small></div>'+
        groupMarks(ctx,slots[i].availability)+choose(idx===i?'Selected':'Select time','slot',i,idx===i)+'</article>';
      body=box(specimen('overlays','Shared openings','Four possible 50-minute study sessions, grouped by the number of free participants.')+
        '<div class="cx-opening-groups"><section>'+label('Everyone free')+card(0)+card(2)+'</section>'+
        '<section>'+label('Two of three free')+card(1)+card(3)+'</section></div>'+foot,'cx-docket');
    }
    if(ctx.v===2)body=box(h('Available days')+'<div class="cx-daycards">'+slots.map((o,i)=>'<button type="button" class="cx-daycard '+(i===idx?'cx-active':'')+'" data-cx="slot" data-value="'+i+'" aria-pressed="'+(i===idx)+'"><small>'+o.day.split(' ')[0]+'</small><b>'+o.day.split(' ')[1]+'</b><span>'+count(o)+' of 3 free</span>'+seatingFigure(o.availability)+'<i style="width:'+count(o)/3*100+'%"></i></button>').join('')+'</div>'+foot+'<div class="cx-decision">'+h(slotName(s))+members+'</div>');
    if(ctx.v===3) {
      const required=ctx.state.required??[true,true,true],n=required.filter(Boolean).length,available=required.filter((yes,i)=>yes&&s.availability[i]).length;
      const people=participants.slice(1).map((name,k)=>choose(name,'required',k+1,required[k+1],required[k+1]?'Required':'Optional')).join('');
      const lanes=participants.map((name,i)=>[name,[[s.start-30,s.start,'mist','Not checked'],[s.start,s.end,s.availability[i]?'sage':'gold',s.availability[i]?'Free':'Busy'],[s.end,s.end+30,'mist','Not checked']]]);
      body=box(specimen('availability','Required attendees','You are included in every proposal. Choose which partners must be free.')+
        '<div class="cx-attendee-filter">'+set(people,'Required study partners')+action('Next matching time','nextMatch')+'</div>'+slotChoice(idx)+
        bands('Availability around the proposed time',lanes,s.start-30,s.end+30,55)+axisLegend([['sage','Free'],['gold','Busy'],['mist','Outside checked window']])+
        footer(available+' of '+n+' required participants available · '+slotName(s),save),'cx-required-lanes');
    }
    if(ctx.v===4) {
      const people=s.availability.map((yes,i)=>'<div class="cx-person-state">'+ctx.ui.avatar(initials(participants[i]),yes?'sage':'gold')+
        '<strong>'+participants[i]+'</strong>'+badge(yes?'Available':'Busy',yes?'sage':'gold')+'</div>').join('');
      body=box('<div class="cx-appointment"><div class="cx-appointment-stub">'+art('availability')+
        label('Topology study group')+h('Candidate '+(idx+1)+' of 4')+'</div>'+
        '<div class="cx-appointment-main">'+label(s.day)+'<div class="cx-hero-time">'+clock(s.start)+'–'+clock(s.end)+'</div>'+
        p('50 minutes · Asia/Kolkata')+'<div class="cx-people-line">'+people+'</div></div></div>'+
        footer(count(s)+' of 3 participants available',action('Previous','slot',(idx+3)%4)+action('Next','slot',(idx+1)%4)+save),'cx-ticketcanvas');
    }
    return page(ctx,'Find shared time','Study together','Compare four openings for the Topology study group.',(ctx.state.saved?receipt(ctx,'Meeting draft saved',slotName(s)+' · local preview'):'')+body);
  },(ctx,verb,val)=>{if(verb==='slot')pick(ctx,'slot',+val);if(verb==='required'){const required=[...(ctx.state.required??[true,true,true])];required[+val]=!required[+val];pick(ctx,'required',required);}
    if(verb==='nextMatch'){const current=ctx.state.slot??0,required=ctx.state.required??[true,true,true];for(let d=1;d<=slots.length;d++){const i=(current+d)%slots.length;if(required.every((yes,n)=>!yes||slots[i].availability[n])){pick(ctx,'slot',i);break;}}}
    if(verb==='apply')commit(ctx,'Saved the proposed study-group time locally.');});

  const pollSlots=slots.slice(0,3), votesBase=[['Yes','Maybe','Yes'],['Yes','Yes','No']];
  const voteOptions=['Yes','Maybe','No'];
  register(30,'scheduling-poll','Scheduling poll','Compare proposed seminar times and record a local ballot.',['fantasticalPoll','outlookPoll'],[
    ['Group ballot','Vote matrix','Compare every participant’s response across three proposed times.','Works best with a small seminar group.'],
    ['Ballot cards','Option cards','Choose a response for each candidate directly on its card.','Larger targets take more room.'],
    ['Candidate inspector','Selected proposal and votes','Select one candidate and review people’s replies.','Good for understanding low availability.'],
    ['Live ranking','Ranked vote bars','See how each reply changes the leading choice.','Prioritizes the group preference over the calendar context.'],
    ['One vote at a time','Sequential voting','Respond to one date at a time and move through the ballot.','Fits narrow screens; users inspect options serially.']
  ],ctx=>{
    const st=ctx.state,idx=st.slot??0,votes=st.votes??['','',''],voteBtns=i=>set(voteOptions.map(v=>choose(v,'vote',i+'|'+v,votes[i]===v)).join(''),'Your response for '+pollSlots[i].day);
    const tally=(i,response)=>[votesBase[0][i],votesBase[1][i],votes[i]].filter(v=>v===response).length;
    const total=votes.filter(Boolean).length,save=action(st.saved?'Ballot saved':'Save my ballot','apply','',st.saved?'secondary':'primary',!total||st.saved?'disabled':'');
    const footerHtml=footer(total+' of 3 options answered',save);
    const side=aside('ballot','Compactness seminar','Mira proposed three times for a 50-minute study session.',note(ctx,'users','3 voters','Mira Sen, Ishan Rao and you'));
    let body;
    if(ctx.v===0)body=split(box(h('Seminar ballot')+table(['Participant',...pollSlots.map(x=>x.day+' '+clock(x.start))],[...['Mira Sen','Ishan Rao'].map((name,k)=>[name,...votesBase[k].map(v=>badge(v,v==='Yes'?'sage':v==='No'?'mist':'gold'))]),['You',...pollSlots.map((_,i)=>voteBtns(i))]],'Responses by time')+footerHtml,'cx-ballot-grid'),side);
    if(ctx.v===1) {
      const activity=st.voteHistory??[];
      const recent=activity.length?'<div class="cx-ballot-history">'+label('Your recent responses')+activity.slice(-3).reverse().map(v=>item(pollSlots[v.index].day,clock(pollSlots[v.index].start),badge(v.before?v.before+' → '+v.answer:v.answer,v.answer==='Yes'?'sage':v.answer==='Maybe'?'gold':'mist'))).join('')+'</div>':'';
      const cards=pollSlots.map((s,i)=>'<article class="cx-optioncard"><div class="cx-ballot-card-head"><div>'+label(s.day)+'<div class="cx-ballot-time">'+clock(s.start)+'–'+clock(s.end)+'</div></div>'+ballotMark(votes[i])+'</div><div class="cx-ballot-card-answer">'+badge(tally(i,'Yes')+' yes','sage')+voteBtns(i)+'</div></article>').join('');
      body=box('<div class="cx-ballot-cards-head"><div>'+h('Your seminar ballot')+p('50-minute session · Asia/Kolkata')+'</div></div><div class="cx-cards3">'+cards+'</div>'+footerHtml+recent,'cx-ballot-cards');
    }
    if(ctx.v===2)body=split(box(h('Candidate time')+set(pollSlots.map((s,i)=>choose(s.day,'slot',i,i===idx,clock(s.start))).join(''))+h(slotName(pollSlots[idx]))+item('Mira Sen','Organizer',badge(votesBase[0][idx]))+item('Ishan Rao','Study partner',badge(votesBase[1][idx]))+h('Your response')+voteBtns(idx)+footerHtml),side);
    if(ctx.v===3) {
      const rank=[0,1,2].sort((a,b)=>tally(b,'Yes')-tally(a,'Yes')||tally(b,'Maybe')-tally(a,'Maybe')||a-b);
      const scores=rank.map(i=>{
        const bands=['Yes','Maybe','No'].map((v,k)=>'<i class="cx-vote-'+k+'" style="width:'+tally(i,v)/3*100+'%"></i>').join('');
        return '<article class="cx-score"><div><strong>'+pollSlots[i].day+'</strong><small>'+clock(pollSlots[i].start)+'–'+clock(pollSlots[i].end)+'</small></div>'+
          '<div class="cx-score-plot"><div class="cx-stackbar">'+bands+'</div><small>'+tally(i,'Yes')+' yes · '+tally(i,'Maybe')+' maybe · '+tally(i,'No')+' no</small></div>'+
          voteBtns(i)+'</article>';
      }).join('');
      body=box(specimen('ballot','Preference ranking','Your ballot updates the ordering. Ties are separated by tentative responses, then date.')+
        '<div class="cx-scores">'+scores+'</div>'+footerHtml,'cx-docket');
    }
    if(ctx.v===4) {
      const progress='<div class="cx-ballot-tabs">'+pollSlots.map((x,i)=>choose(x.day,'slot',i,i===idx,votes[i]||'Unanswered')).join('')+'</div>';
      body=box('<div class="cx-ballot-top">'+art('ballot')+'<div>'+label('Compactness seminar')+
        h('Your ballot')+p('Choose a response for each of the three study-group openings.')+'</div></div>'+
        progress+'<div class="cx-feature-time">'+label('Option '+(idx+1)+' of 3')+
        '<div class="cx-hero-time">'+clock(pollSlots[idx].start)+'–'+clock(pollSlots[idx].end)+'</div>'+
        p(pollSlots[idx].day+' · Asia/Kolkata')+'</div>'+voteBtns(idx)+
        footer(total+' of 3 answered',action('Previous','slot',(idx+2)%3)+action('Next','slot',(idx+1)%3)+save),'cx-ballot-sheet');
    }
    return page(ctx,'Scheduling poll','Topology study group','Choose Yes, Maybe or No for each proposed time.',(st.saved?receipt(ctx,'Ballot saved locally',total+' options answered in this preview'):'')+body);
  },(ctx,verb,val)=>{if(verb==='slot'){ctx.state.slot=+val;ctx.redraw();}if(verb==='vote'){const [i,v]=val.split('|');const a=[...(ctx.state.votes??['','',''])];if(a[+i]===v)return;ctx.state.voteHistory=[...(ctx.state.voteHistory??[]),{index:+i,before:a[+i],answer:v}];a[+i]=v;pick(ctx,'votes',a);}if(verb==='apply')commit(ctx,'Saved your ballot in this preview.');});
  const services=[['Proof clinic',25],['Problem session',50],['Seminar prep',90]];
  const bookTimes=[[660,790,975],[735,805,970],[615,835,990],[630,735,990],[640,900,970]];
  function bookingSelection(state) {
    const day=state.day??0,service=state.service??1,index=state.time??0;
    const start=bookTimes[day][index],end=start+services[service][1];
    return {day,service,index,start,end,id:[day,service,start,end].join('-')};
  }
  function overlappingReservation(records,day,start,end) {
    return records.find(record=>record.day===day&&record.start<end&&start<record.end);
  }
  function bookingRestriction(records,limit,day,start,end) {
    const local=overlappingReservation(records,day,start,end);
    if(local)return {label:'Occupied in preview',detail:'Another sample reservation overlaps this interval.',local};
    const meeting=conflictingBlocks(9+day,start,end)[0];
    if(meeting)return {label:'Your calendar conflict',detail:'Your calendar has '+meeting.title+' ('+clock(meeting.start)+'–'+clock(meeting.end)+') during this opening.'};
    if(records.filter(r=>r.day===day).length>=limit)return {label:'Daily limit reached',detail:'Mira’s sample booking page is limited to '+limit+' appointment'+(limit===1?'':'s')+' on this day.'};
    return null;
  }
  function reservationLabel(record) {
    return weekdays[record.day]+' '+(9+record.day)+' Nov · '+clock(record.start)+'–'+clock(record.end);
  }
  register(31,'booking-availability','Booking availability','Preview the study booking page and reserve an example interval locally.',['notionScheduling','googleBooking','dates'],[
    ['Appointment picker','Day ribbon and available starting times','Choose a date and appointment length, then reserve a locally available time.','Simple for a visitor who knows their desired day.'],
    ['Week of openings','Weekday appointment inventory','Compare exact start and end times across five days. Occupied slots show existing local reservations.','Surfaces many dates at once.'],
    ['Session menu','Duration-led service cards','Select an appointment type before choosing a compatible opening.','Shows what a visitor can book.'],
    ['Page preview','Host restrictions and visitor preview','Change the appointment type or daily limit and inspect which openings remain reservable in the visitor view.','Helps an organizer verify the offering.'],
    ['Booking slip','One booking summary','Assemble the service, date and starting time on a ticket.','Keeps the proposed booking visible as inputs change.']
  ],ctx=>{
    const st=ctx.state,day=st.day??0,service=st.service??1,time=st.time??0,duration=services[service][1],start=bookTimes[day][time],period=clock(start)+'–'+clock(start+duration),date=weekdays[day]+' '+(9+day)+' Nov';
    const selectedBooking=bookingSelection(st),reservations=st.reservations??[];
    const limit=st.dailyLimit??3,conflict=bookingRestriction(reservations,limit,day,start,start+duration);
    const reserved=conflict?.local?.id===selectedBooking.id;
    const status=(d,t)=>bookingRestriction(reservations,limit,d,t,t+duration)?.label??clock(t+duration)+' end';
    const serviceSelect=field('Appointment type',select('service',services.map(([n,d],i)=>[i,n+' · '+d+' min']), service));
    const times=set(bookTimes[day].map((n,i)=>choose(clock(n),'time',i,i===time,status(day,n))).join(''),'Available starts');
    const save=action(reserved?'Reserved in preview':conflict?conflict.label:'Reserve in preview','apply','',conflict?'secondary':'primary',conflict?'disabled':'');
    const foot=footer(conflict&&!reserved?conflict.detail:date+' · '+period,save);
    const side=aside('study',services[service][0],duration+' minutes with Mira Sen. Times are shown in Asia/Kolkata.',note(ctx,'clock','Selected opening',date+' · '+period));
    let body;
    if(ctx.v===0)body=split(box(h('Choose a day')+dayStrip(day,'day')+h('Available times')+times+serviceSelect+foot),side);
    if(ctx.v===1) {
      const week='<div class="cx-booking-week">'+bookTimes.map((openings,i)=>
        '<section><header><span>'+weekdays[i]+'</span><b>'+(9+i)+'</b></header>'+
        openings.map((t,j)=>choose(clock(t)+'–'+clock(t+duration),'datetime',i+'|'+j,i===day&&j===time,
        bookingRestriction(reservations,limit,i,t,t+duration)?.label??'')).join('')+'</section>').join('')+'</div>';
      body=box(specimen('rhythm','Office hours this week','Select a free interval. The appointment type sets the length of each session.')+
        serviceSelect+week+foot,'cx-week-sheet');
    }
    if(ctx.v===2)body=box(h('Choose a study session')+'<div class="cx-cards3">'+services.map(([n,d],i)=>'<button class="cx-service '+(i===service?'cx-active':'')+'" type="button" data-cx="service" data-value="'+i+'" aria-pressed="'+(i===service)+'">'+art(['search','study','ballot'][i])+'<strong>'+n+'</strong><b>'+d+' <small>min</small></b><span>'+['One proof or question','A set of linked exercises','An extended preparation block'][i]+'</span></button>').join('')+'</div>'+dayStrip(day,'day')+times+foot);
    if(ctx.v===3)body=split(box(label('Visitor view')+h(services[service][0])+'<div class="cx-host">'+ctx.ui.avatar('MS','berry')+'<div><strong>Mira Sen</strong><small>Topology study group</small></div></div>'+dayStrip(day,'day')+times+foot),'<aside class="cx-aside">'+art('preferences')+h('Page settings')+serviceSelect+field('Daily booking limit',select('dailyLimit',[1,2,3].map(n=>[n,n+' appointment'+(n===1?'':'s')]),limit))+note(ctx,'calendar',reservations.filter(r=>r.day===day).length+' of '+limit+' appointments used',date+' · local page policy')+'</aside>');
    if(ctx.v===4)body=box('<div class="cx-bookslip"><div>'+label('Booking slip')+h(services[service][0])+'<div class="cx-bigtime">'+period+'</div>'+p(date+' · Asia/Kolkata · '+duration+' min')+'</div>'+art('invite')+'</div><div class="cx-inputgrid">'+serviceSelect+field('Day',select('day',weekdays.slice(0,5).map((w,i)=>[i,w+' '+(9+i)+' Nov']),day))+field('Start time',select('time',bookTimes[day].map((t,i)=>[i,clock(t)]),time))+'</div>'+foot);
    const history=reservations.length?box(h('Reservations in this preview')+reservations.map(r=>
      item(services[r.service][0],reservationLabel(r),action('Release','release',r.id,'quiet'))).join(''),'cx-reservation-history'):'';
    return page(ctx,'Booking availability','Office hours','Choose an opening for an example appointment with Mira.',
      (reserved?receipt(ctx,'Example reservation saved',services[service][0]+' · '+date+' · '+period):'')+body+history);
  },(ctx,verb,val)=>{
    const st=ctx.state;
    if(['day','time','service','dailyLimit'].includes(verb))pick(ctx,verb,+val);
    if(verb==='datetime'){const [day,index]=val.split('|').map(Number);st.day=day;pick(ctx,'time',index);}
    if(verb==='apply'){
      const pick=bookingSelection(st),before=st.saved,records=st.reservations??[];
      if(bookingRestriction(records,st.dailyLimit??3,pick.day,pick.start,pick.end))return;
      st.reservations=[...records,pick];st.saved=true;ctx.redraw();
      ctx.notify('Reserved this sample interval locally.',()=>{
        st.reservations=(st.reservations??[]).filter(r=>r.id!==pick.id);
        st.saved=before;ctx.redraw();
      });
    }
    if(verb==='release'){
      const record=(st.reservations??[]).find(r=>r.id===val);if(!record)return;
      st.reservations=st.reservations.filter(r=>r.id!==val);st.saved=false;ctx.redraw();
      ctx.notify('Released the sample reservation.',()=>{
        if(!overlappingReservation(st.reservations,record.day,record.start,record.end))st.reservations=[...st.reservations,record];
        ctx.redraw();
      });
    }
  });

  const zoneCities=[['Kolkata','Asia/Kolkata','IST',88.36,22.57],['London','Europe/London','GMT',-.13,51.51],['New York','America/New_York','EST',-74.01,40.71],['Singapore','Asia/Singapore','SGT',103.82,1.35],['Sydney','Australia/Sydney','AEDT',151.21,-33.87]];
  const zoneChoices=[840,900,960,1020,1080,1140];
  const zoneFormatters=zoneCities.map(([,zone])=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',weekday:'short',year:'numeric',day:'numeric',month:'numeric',timeZoneName:'shortOffset',hourCycle:'h23'}));
  const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function zoneLocal(idx,minutes,sourceDate='2026-11-09') {
    const anchor=Date.parse(sourceDate+'T00:00:00Z'),instant=anchor+(minutes-330)*60000;
    const parts=Object.fromEntries(zoneFormatters[idx].formatToParts(instant).map(x=>[x.type,x.value]));
    const hour=Number(parts.hour),dayShift=(Date.UTC(+parts.year,+parts.month-1,+parts.day)-anchor)/86400000;
    return {time:parts.hour+':'+parts.minute,date:+parts.day+' '+monthNames[+parts.month-1],weekday:parts.weekday,year:parts.year,offset:parts.timeZoneName.replace('GMT','UTC'),dayShift,
      period:hour>=8&&hour<18?'Working hours':hour>=18&&hour<22?'Evening':'Early / late',
      tone:hour>=8&&hour<18?'sage':hour>=18&&hour<22?'gold':'mist',minutes:hour*60+Number(parts.minute)};
  }
  function zoneTableCell(local) {
    return '<span class="cx-zone-value">'+local.time+'</span>'+(local.dayShift?'<small class="cx-day-crossing">'+local.date+' · '+(local.dayShift>0?'+':'')+local.dayShift+' day</small>':'');
  }
  function meridianMap(cityIds,active,compact=false) {
    const project=([lon,lat])=>[(22+(lon+180)*1.64).toFixed(1),(18+(78-lat)*1.24).toFixed(1)];
    const land=[
      [[-168,65],[-150,72],[-126,69],[-108,71],[-88,67],[-71,61],[-59,58],[-52,47],[-67,45],[-82,26],[-88,20],[-89,15],[-82,9],[-78,8],[-83,7],[-94,16],[-105,22],[-117,31],[-123,41],[-125,50],[-137,57],[-153,61]],
      [[-81,9],[-72,13],[-60,9],[-50,2],[-35,-6],[-41,-21],[-52,-34],[-64,-41],[-69,-54],[-74,-52],[-76,-35],[-70,-18],[-80,-5]],
      [[-55,59],[-47,61],[-30,72],[-21,76],[-25,82],[-47,82],[-60,74]],
      [[-11,36],[-10,43],[-3,48],[2,51],[8,54],[5,58],[11,64],[17,70],[30,71],[31,66],[27,60],[42,66],[63,70],[91,72],[111,76],[139,72],[164,68],[177,63],[168,55],[151,53],[142,47],[133,43],[129,35],[122,34],[119,24],[110,20],[107,10],[103,5],[101,10],[99,17],[93,21],[88,21],[80,8],[76,10],[71,22],[61,25],[57,21],[49,14],[43,12],[38,23],[31,31],[27,35],[23,38],[18,40],[16,37],[11,42],[4,43],[0,38]],
      [[-18,28],[-11,34],[0,37],[13,33],[24,32],[32,31],[35,22],[42,12],[51,12],[48,4],[41,-6],[35,-15],[32,-26],[25,-34],[18,-35],[13,-25],[11,-13],[8,-4],[1,5],[-8,5],[-16,13]],
      [[112,-22],[119,-16],[130,-12],[137,-15],[143,-12],[147,-18],[153,-28],[151,-37],[140,-38],[130,-32],[119,-35],[113,-30]],
      [[-10,51],[-7,58],[-3,59],[1,53],[-3,50]],[[46,-13],[50,-16],[48,-25],[44,-23]],[[130,32],[137,35],[142,43],[146,44],[141,37],[134,32]],[[95,5],[106,-6],[102,-5]],[[108,-7],[116,-8],[114,-9]],[[109,3],[116,7],[119,3],[116,-4],[110,-2]],[[166,-45],[174,-36],[178,-38],[169,-47]]
    ];
    const continents=land.map(r=>'<path d="M'+r.map(project).map(p=>p.join(' ')).join('L')+'Z"/>').join('');
    const graticule=[-150,-120,-90,-60,-30,0,30,60,90,120,150].map(lon=>'<path d="M'+project([lon,78]).join(' ')+'L'+project([lon,-57]).join(' ')+'"/>').join('')+
      [-45,-20,0,20,45,65].map(lat=>'<path d="M'+project([-180,lat]).join(' ')+'L'+project([180,lat]).join(' ')+'"/>').join('');
    const points=cityIds.map(i=>project(zoneCities[i].slice(3)).map(Number));
    const connections=points.slice(1).map(([x,y],i)=>{const [px,py]=points[i];return '<path d="M'+px+' '+py+'Q'+((px+x)/2)+' '+Math.max(6,Math.min(y,py)-27)+' '+x+' '+y+'"/>';}).join('');
    const pins=points.map(([x,y],i)=>'<g data-cx="zoneStop" data-value="'+i+'" class="cx-map-pin'+(i===active?' cx-pin-active':'')+'" transform="translate('+x+' '+y+')"><rect class="cx-map-hit" x="'+(cityIds[i]===3?-14:-62)+'" y="-23" width="77" height="45" rx="8"/>'+
      (i===active?'<circle r="13" class="cx-map-halo"/>':'')+'<circle r="6"/><circle r="2.2" class="cx-map-center"/><text x="'+(cityIds[i]===3?4:-8)+'" y="'+(cityIds[i]===3||cityIds[i]===4?16:-10)+'" text-anchor="'+(cityIds[i]===3?'start':'end')+'">'+zoneCities[cityIds[i]][0]+'</text></g>').join('');
    const focused=points[active],key=cityIds[active];
    const minX=Math.max(0,Math.min(...points.map(p=>p[0]))-82),maxX=Math.min(635,Math.max(...points.map(p=>p[0]))+45);
    const minY=Math.max(0,Math.min(...points.map(p=>p[1]))-40),maxY=Math.min(204,Math.max(...points.map(p=>p[1]))+38);
    const viewBox=compact?[minX,minY,maxX-minX,Math.max(122,maxY-minY)].join(' '):'0 0 635 204';
    return '<svg class="cx-meridian-map" viewBox="'+viewBox+'" role="img" aria-label="Map of '+cityIds.map(i=>zoneCities[i][0]).join(', ')+'. Selected city: '+zoneCities[key][0]+'">'+
      '<rect x="1" y="1" width="633" height="202" rx="11" class="cx-map-ocean"/><g class="cx-map-grid">'+graticule+'</g><g class="cx-map-land">'+continents+'</g>'+
      '<path d="M'+focused[0]+' 9V195" class="cx-map-meridian"/><g class="cx-map-path">'+connections+'</g>'+pins+'</svg>';
  }
  register(32,'time-zones','Time-zone comparison','Compare one study session across three local clocks.',['morgenZones','googleZones'],[
    ['City time cards','Local clock cards','Read a simultaneous local date and time for each city.','Quick to scan across a few cities.'],
    ['Workday overlap','Local-day timeline','Align local working periods and the selected moment on three 24-hour strips.','Clarifies comfort and working hours.'],
    ['Candidate table','Times by city','Compare multiple potential starts in one table.','Good for recurring international study sessions.'],
    ['Time converter','Date-aware source-time editor','Set the source date and time and inspect each city’s civil date and daylight-saving offset.','Useful when a weekly study session crosses a seasonal clock change.'],
    ['Meridian atlas','Interactive city map and local-date inspector','Select a city on the itinerary to inspect its local date, time and relation to the source day.','Reveals date changes across distant time zones.']
  ],ctx=>{
    const idx=ctx.state.slot??2,city=ctx.state.city??2,m=zoneChoices[idx],sourceDate=ctx.state.zoneDate||'2026-11-09';
    const dateHeading=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(Date.parse(sourceDate+'T00:00:00Z'));
    const selectedCities=[0,1,city],locals=selectedCities.map(i=>zoneLocal(i,m,sourceDate));
    const picker=set(zoneChoices.map((t,i)=>choose(clock(t),'slot',i,idx===i)).join(''),'Kolkata start time');
    const cityPicker=field('Third city', select('city',[[2,'New York'],[3,'Singapore'],[4,'Sydney']],city));
    const side=aside('globe','One instant, three cities','The selected start is anchored to Kolkata on 9 November 2026.',cityPicker);
    const cityCards='<div class="cx-citycards">'+selectedCities.map((i,j)=>'<article class="cx-citycard cx-'+locals[j].tone+'">'+label(zoneCities[i][2])+'<strong>'+zoneCities[i][0]+'</strong><b>'+locals[j].time+'</b><small>'+locals[j].date+'</small>'+badge(locals[j].period,locals[j].tone)+'</article>').join('')+'</div>';
    const save=action(ctx.state.saved?'Draft saved':'Save time in draft','apply','',ctx.state.saved?'secondary':'primary',ctx.state.saved?'disabled':'');
    let body;
    if(ctx.v===0)body=split(box(h('Local clocks')+cityCards+h('Kolkata start time')+picker+footer('Mon 9 November · Asia/Kolkata',save)),side);
    if(ctx.v===1) {
      const rows=selectedCities.map((c,i)=>'<div><div class="cx-ranktitle"><strong>'+zoneCities[c][0]+'</strong>'+
        '<span>'+locals[i].time+' · '+locals[i].date+' · '+zoneCities[c][2]+'</span></div>'+
        '<div class="cx-daylightbar"><i></i><b style="left:'+locals[i].minutes/1440*100+'%"></b></div>'+
        '<div class="cx-clockaxis"><small>00:00</small><small>08:00</small><small>18:00</small><small>24:00</small></div></div>').join('');
      body=box(specimen('globe','Daylight across cities','The green window spans 08:00–18:00 in each city. Berry marks the selected instant.')+
        '<div class="cx-daylight">'+rows+'</div><div class="cx-settingsline"><div>'+label('Kolkata start time')+picker+'</div>'+cityPicker+'</div>'+
        footer(locals.filter(local=>local.period==='Working hours').length+' of 3 cities within working hours · '+clock(m)+' Kolkata',save),'cx-observatory');
    }
    if(ctx.v===2)body=split(box(h('Candidate starts')+table(['Kolkata', 'London',zoneCities[city][0],'Time'],zoneChoices.map((t,i)=>[...selectedCities.map(j=>zoneTableCell(zoneLocal(j,t))),choose('Select','slot',i,idx===i,'','Select '+clock(t)+' in Kolkata')]),'Local times for six Kolkata starts')+footer('Selected '+clock(m)+' in Kolkata',save)),side);
    if(ctx.v===3) {
      const sourceDay=field('Date in Kolkata','<input type="date" name="zoneDate" data-cx-input="zoneDate" value="'+sourceDate+'" required>');
      const localRows=selectedCities.slice(1).map((j,i)=>{const local=locals[i+1];return item(zoneCities[j][0],local.weekday+' '+local.date+' '+local.year+' · '+local.offset,badge(local.time,local.tone));}).join('');
      body=box('<div class="cx-converter"><div>'+label('Source time')+h('Kolkata')+analogFace(m,null,'berry')+sourceDay+field('Kolkata start',select('slot',zoneChoices.map((n,i)=>[i,clock(n)]),idx))+p('Asia/Kolkata · UTC+05:30')+'</div><div>'+label('Same moment')+localRows+cityPicker+'</div></div>'+footer('Local dates and UTC offsets follow the selected date.',save));
    }
    if(ctx.v===4) {
      const stop=ctx.state.zoneStop??2,focus=locals[stop],focusCity=zoneCities[selectedCities[stop]];
      const cityTabs=set(selectedCities.map((c,i)=>choose(zoneCities[c][0],'zoneStop',i,stop===i,zoneCities[c][2])).join(''),'City to inspect');
      const dateNote=focus.dayShift>0?'Next calendar day in '+focusCity[0]:focus.dayShift<0?'Previous calendar day in '+focusCity[0]:'Same calendar day as Kolkata';
      body=box('<div class="cx-atlas-head"><div>'+label('Local date atlas')+h('Follow the meeting across cities')+'</div>'+cityPicker+'</div>'+
        meridianMap(selectedCities,stop,ctx.device==='phone')+cityTabs+'<div class="cx-atlas-detail"><div>'+label(focusCity[0]+' · '+focusCity[2])+
        '<div class="cx-hero-time">'+focus.time+'</div></div><div><strong>'+focus.weekday+' '+focus.date+'</strong><span>'+dateNote+'</span>'+badge(focus.period,focus.tone)+'</div></div>'+
        '<div class="cx-atlas-start">'+label('Kolkata start')+picker+'</div>'+footer('Source day · Monday 9 November',save),'cx-atlas');
    }
    return page(ctx,'Compare time zones',dateHeading,'See when the same study block lands for each participant.',(ctx.state.saved?receipt(ctx,'Meeting time saved locally',selectedCities.map((j,i)=>zoneCities[j][0]+' '+locals[i].time+' '+locals[i].date+' '+locals[i].year).join(' · ')):'')+body);
  },(ctx,verb,val)=>{if(['slot','city'].includes(verb))pick(ctx,verb,+val);if(verb==='zoneDate'){if(/^\d{4}-\d{2}-\d{2}$/.test(val)&&Number.isFinite(Date.parse(val+'T00:00:00Z')))pick(ctx,'zoneDate',val);else{ctx.redraw();ctx.notify('Choose a calendar date to convert.');}}if(verb==='zoneStop'){ctx.state.zoneStop=+val;ctx.redraw();}if(verb==='apply')commit(ctx,'Saved the selected time in a local draft.');});

  const travelModes=[['Walk',28],['Tram',18],['Bicycle',12]],buffers=[0,5,10,15];
  function routeGraphic(mode){return '<svg class="cx-route-map" viewBox="0 0 600 160" role="img" aria-label="Illustrated route from the study studio to South Library"><path fill="#efeadb" d="M0 0h600v160H0z"/><path d="M0 125C110 86 108 51 260 76S425 121 600 55" fill="none" stroke="#c7d9d7" stroke-width="30"/><g fill="#dedfc9" stroke="#b5c4ab" stroke-width="1.25"><path d="M18 16l75-3 23 27-43 32-52-9zM353 11l70 0 26 26-25 24-67-15zM388 114l83-14 31 24-22 31h-76z"/></g><g fill="none" stroke="#fffbf1" stroke-width="10"><path d="M-12 31L612 150M-3 142L531-8M81-4l33 174M181-7l36 180M320-10l16 174M517-5l49 170"/></g><g fill="#ddcbb7" stroke="#b4a893" stroke-width="1.1"><path d="m144 21 26-3 5 21-24 4zM237 29l40-9 4 21-40 8zM363 65l26 7-3 14-25-7zM463 39l39-10 4 18-36 8zM47 92l22 2-3 18-22-2z"/></g><path d="'+['M104 122l76-23 54-31 85 18 67-22 122-21','M104 122l114-31 51-9 63-18 75-8 101-13','M104 122l77-47 88 7 80-28 66 6 93-17'][mode]+'" fill="none" stroke="#a8476d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" '+(mode===0?'stroke-dasharray="4 7"':'')+'/><g fill="#fff9ed" stroke="#7e3150" stroke-width="3"><circle cx="104" cy="122" r="8"/><circle cx="508" cy="43" r="8"/></g></svg>';}
  register(33,'travel-buffers','Travel and buffers','Choose a route and reserve enough time to reach the library.',['fantasticalTravel','apple'],[
    ['Campus route','Illustrated route and departure','Compare travel modes along a schematic campus route.','Adds spatial context to a simple timing decision.'],
    ['Leave-by strip','Countdown timeline','Read departure, arrival, buffer and seminar in chronological order.','Best when the appointment is fixed.'],
    ['Mode comparison','Transport alternatives','Compare each mode by journey time and leave-by time.','Fast when duration determines transport choice.'],
    ['Schedule insertion','Before and after insertion','Inspect the day before and after travel time is reserved.','Shows how buffers occupy the calendar.'],
    ['Arrival worksheet','Backward planner','Set the buffer and mode, then read the calculated departure.','Makes the calculation explicit.']
  ],ctx=>{
    const st=ctx.state,mode=st.mode??0,buffer=st.buffer??2,[modeName,moving]=travelModes[mode],padding=buffers[buffer],end=1020,arrive=end-padding,start=arrive-moving;
    const modes=rowButtons(travelModes.map(([n,m])=>[n,m+' min']),'mode',mode),bufferInput=field('Arrival buffer',select('buffer',buffers.map((n,i)=>[i,n+' min']),buffer));
    const save=action(st.saved?'Travel reserved':'Add travel to day','apply','',st.saved?'secondary':'primary',st.saved?'disabled':'');
    const foot=footer('Leave '+clock(start)+' · arrive '+clock(arrive),save);
    const side=aside('route','Compactness seminar','Tuesday 10 November · 17:00–17:50 at South Library.',note(ctx,'pin','From the study studio','Illustrated campus route'));
        let body;
    if(ctx.v===0)body=split(box(h('Study studio to South Library')+routeGraphic(mode)+modes+bufferInput+foot),side);
    if(ctx.v===1) {
      const stops=[[clock(start),'Leave the study studio',modeName+' · '+moving+' min'],[clock(arrive),'Reach South Library',padding+' min arrival buffer'],['17:00','Compactness seminar','South Library · 50 min']];
      body=box('<div class="cx-departure"><div>'+label('Tuesday 10 November')+h('Leave by '+clock(start))+
        p('To reach South Library before the 17:00 seminar.')+'</div>'+art('route')+'</div>'+
        '<div class="cx-travelstops">'+stops.map(([t,n,m])=>'<div><time>'+t+'</time><strong>'+n+'</strong><small>'+m+'</small></div>').join('')+'</div>'+
        '<div class="cx-settingsline"><div>'+label('Travel mode')+modes+'</div>'+bufferInput+'</div>'+foot,'cx-timetable');
    }
    if(ctx.v===2)body=split(box(h('Compare routes')+table(['Mode','Travel','Leave by','Route'],travelModes.map(([n,m],i)=>[n,m+' min',clock(arrive-m),choose('Select','mode',i,i===mode)]),'Transport options')+bufferInput+foot),side);
    if(ctx.v===3)body=box('<div class="cx-change-head">'+art('route')+'<div>'+h('Reserve the approach to the library')+p('Travel and buffer time occupy the period before the seminar.')+'</div></div>'+label('Before')+bands('Before reserving travel',[['Personal',[[1020,1070,'berry','Seminar']]]],960,1080,30)+label('After')+bands('After reserving travel',[['Personal',[[start,arrive,'blue',modeName],...(padding?[[arrive,end,'gold','Buffer']]:[]),[end,1070,'berry','Seminar']]]],960,1080,30)+axisLegend([['blue','Travel'],['gold','Buffer'],['berry','Seminar']])+modes+bufferInput+foot);
    if(ctx.v===4) {
      const parts=[['17:00','Seminar starts','At South Library'],['−'+padding+' min','Arrival buffer','Time at the library'],['−'+moving+' min',modeName+' journey','From the study studio'],[clock(start),'Leave by','Tuesday 10 November']];
      body=box(specimen('route','Work backward from arrival','Reserve enough time for the journey and your chosen arrival buffer.')+
        '<div class="cx-backplan">'+parts.map(([v,k,d],i)=>'<div class="'+(i===3?'cx-answer':'')+'"><small>'+k+'</small><b>'+v+'</b><span>'+d+'</span></div>').join('')+'</div>'+
        '<div class="cx-settingsline"><div>'+label('Travel mode')+modes+'</div>'+bufferInput+'</div>'+foot,'cx-worksheet');
    }
    return page(ctx,'Travel and buffers','Tuesday 10 November','Plan the journey from the study studio to the 17:00 seminar.',(st.saved?receipt(ctx,'Travel added to the preview',modeName+' '+clock(start)+'–'+clock(arrive)+(padding?' · '+padding+' min buffer '+clock(arrive)+'–'+clock(end):' · Arrive at seminar start')):'')+body);
  },(ctx,verb,val)=>{if(['mode','buffer'].includes(verb))pick(ctx,verb,+val);if(verb==='apply')commit(ctx,'Reserved travel and buffer time locally.');});
  const sourceCalendars=[['Study','Real Analysis and Topology','berry'],['Personal','Appointments and busy time','gold'],['Study group','Shared seminars and meetings','sage']];
  const permissions=[['Only me','Private'],['Free / busy','Busy times'],['View details','Block details']];
  register(34,'sources-sharing','Calendar sources and sharing','Choose visible calendars and preview what a study partner can see.',['notionBlocking','sharing'],[
    ['Source directory','Named calendar list','Toggle individual calendars and inspect the access policy.','Suitable for fine-grained visibility.'],
    ['Overlay preview','Live schedule overlay','Show or hide event layers over a common time ruler.','Makes the consequences of a visibility filter clear.'],
    ['Permission matrix','Calendar-by-role table','Compare sharing policies across all source calendars.','Emphasizes access review over scheduling.'],
    ['Partner preview','Viewer perspective','See what detail a study partner receives under the selected role.','Useful for checking privacy before sharing.'],
    ['Visibility presets','Saved source combinations','Compare study-only, personal and combined calendar views.','Fast when switching roles repeatedly.']
  ],ctx=>{
    const st=ctx.state,visible=st.visible??[true,true,true],selected=st.source??0,roles=st.roles??[2,0,1],role=roles[selected],activeCount=visible.filter(Boolean).length;
    const toggles=set(sourceCalendars.map(([n,_,tone],i)=>choose(n,'toggle',i,visible[i],visible[i]?'Shown':'Hidden')).join(''),'Visible calendars');
    const selectSource=field('Calendar',select('source',sourceCalendars.map(([n],i)=>[i,n]),selected));
    const roleSelect=field('Mira’s access',select('role',permissions.map(([r],i)=>[i,r]),role));
    const detail=role===2?['Solve analysis problems','Other commitment','Compactness seminar'][selected]:role===1?'Busy':'Hidden from Mira';
    const sampleTimes=['15:00–15:50','15:00–16:00','17:00–17:50'],samples=['Solve analysis problems','Other commitment','Compactness seminar'];
    const side=aside('privacy','Sharing preview','Mira Sen is the example viewer. Access changes are local to this review.',selectSource+roleSelect);
    const foot=footer(activeCount+' of 3 calendars shown',action(st.saved?'Settings saved':'Save local settings','apply','',st.saved?'secondary':'primary',st.saved?'disabled':''));
    let body;
    if(ctx.v===0)body=split(box(h('Your sources')+sourceCalendars.map(([n,d,t],i)=>item(n,d,choose(visible[i]?'Shown':'Hidden','toggle',i,visible[i]),'cx-line-'+t)).join('')+h('Sharing policy')+item(sourceCalendars[selected][0],permissions[role][0],badge(permissions[role][1],'blue'))+foot),side);
    if(ctx.v===1) {
      const schedule=sourceCalendars.map(([source,_,tone],i)=>[source+' · '+(i?'Tue 10':'Mon 9'),
        visible[i]?[[[900,900,1020][i],[950,960,1070][i],tone,samples[i]]]:[]]);
      body=box(specimen('overlays','Layer your study calendars','Toggle source layers to inspect Monday and Tuesday commitments on a common hour scale.')+
        toggles+bands('Source layers on 9 and 10 November',schedule,840,1080,60)+
        axisLegend(sourceCalendars.filter((_,i)=>visible[i]).map(([n,_,t])=>[t,n]))+
        '<div class="cx-inputgrid">'+selectSource+roleSelect+'</div>'+foot,'cx-overlay-sheet');
    }
    if(ctx.v===2)body=split(box(h('Mira’s access by calendar')+table(['Calendar','Only me','Free / busy','View details'],sourceCalendars.map(([n],i)=>[n,...permissions.map((r,j)=>choose(roles[i]===j?'Selected':'Set access','setrole',i+'|'+j,roles[i]===j,'',n+', Mira’s access: '+r[0]))]),'Calendar sharing policies')+foot),aside('sharing','Access levels','Free / busy shares occupied times. View details also shares block titles.'));
    if(ctx.v===3) {
      const date=selected?'Tue 10 Nov':'Mon 9 Nov';
      const shown=visible[selected];
      const views=[['Your calendar',shown?samples[selected]:'Hidden in your view',shown?sampleTimes[selected]+' · '+date:'Source visibility is off',shown?'Visible to you':'Hidden from you'],
        ['Mira’s calendar',detail,role?sampleTimes[selected]+' · '+date:'Private calendar',permissions[role][1]]];
      body=box('<div class="cx-sharing-head"><div>'+label('Access preview')+h(sourceCalendars[selected][0])+
        p('Compare your view with the information visible to Mira Sen.')+'</div>'+selectSource+'</div>'+
        '<div class="cx-permission-panes">'+views.map(([k,t,m,status],i)=>'<article>'+label(k)+
          '<div class="cx-share-sample">'+(i&&role===0?icon(ctx,'shield'):icon(ctx,'calendar'))+
          '<div><strong>'+escape(t)+'</strong><small>'+escape(m)+'</small></div></div>'+badge(status,i?'gold':'sage')+'</article>').join('')+'</div>'+
        item('Show '+sourceCalendars[selected][0]+' in my calendar','Your display preference is independent of Mira’s access.',choose(shown?'Shown':'Hidden','toggle',selected,shown))+
        '<div class="cx-role-strip">'+art('privacy')+'<div>'+h('Mira’s access')+
        set(permissions.map(([r],i)=>choose(r,'role',i,i===role)).join(''))+'</div></div>'+foot,'cx-role-page');
    }
    if(ctx.v===4) {
      const presets=[['Study only',[true,false,false]],['Study and group',[true,false,true]],['All calendars',[true,true,true]]];
      const samplesView=presets.map(([n,mask],i)=>{
        const picked=mask.every((v,k)=>v===visible[k]);
        return '<button type="button" class="cx-view-option '+(picked?'cx-active':'')+'" data-cx="preset" data-value="'+i+'" aria-pressed="'+picked+'">'+
          '<div class="cx-miniagenda">'+sourceCalendars.map(([nm,_,tone],k)=>'<i class="cx-'+(mask[k]?tone:'mist')+'"><span>'+nm+'</span></i>').join('')+'</div>'+
          '<strong>'+n+'</strong><small>'+mask.filter(Boolean).length+' sources</small></button>';
      }).join('');
      body=box(specimen('filing','Saved calendar views','Select a collection or adjust its individual source calendars.')+
        '<div class="cx-views">'+samplesView+'</div>'+toggles+foot,'cx-collection-sheet');
    }
    return page(ctx,'Sources and sharing','Calendar collection','Control your own calendar view and inspect a partner’s access.',(st.saved?receipt(ctx,'Settings saved in preview',activeCount+' sources visible · access preferences retained'):'')+body);
  },(ctx,verb,val)=>{const s=ctx.state;if(verb==='source'){s.source=+val;ctx.redraw();}if(verb==='toggle'){const a=[...(s.visible??[true,true,true])];a[+val]=!a[+val];pick(ctx,'visible',a);}if(verb==='preset')pick(ctx,'visible',[[true,false,false],[true,false,true],[true,true,true]][+val]);if(verb==='role'||verb==='setrole'){const [i,r]=verb==='role'?[s.source??0,+val]:val.split('|').map(Number);const a=[...(s.roles??[2,0,1])];a[i]=r;pick(ctx,'roles',a);}if(verb==='apply')commit(ctx,'Saved local visibility and sharing preferences.');});

  const syncRows=[['Start','15:15','15:30'],['End','16:00','16:15'],['Location','Study studio','South Library']];
  register(35,'sync-recovery','Sync recovery','Resolve differences between a local study block and its calendar copy.',['googleSync','appleSync'],[
    ['Recovery queue','Status-based queue','Open the one conflicting item and choose the version to keep.','Gives a compact overview of multiple updates.'],
    ['Field comparison','Local and calendar diff','Inspect the three fields and pick the desired value per field.','Precise for partial merges.'],
    ['Change journal','Timestamped audit trail','Read the order of changes before resolving the two copies.','Explains how the conflict arose.'],
    ['Calendar context','Time block comparison','Compare both versions as timed blocks against one ruler.','Shows the scheduling consequences quickly.'],
    ['Merge worksheet','Focused field review and live calendar preview','Inspect one changed field at a time and see the resulting meeting interval against the Tuesday schedule.','Helpful when edits from both copies matter.']
  ],ctx=>{
    const s=ctx.state,choices=s.fields??[0,0,0],vals=syncRows.map((r,i)=>r[choices[i]+1]),valid=vals[1]>vals[0];
    const buttons=set(['Use local copy','Use calendar copy'].map((t,i)=>choose(t,'copy',i,choices.every(n=>n===i))).join(''));
    const save=action(s.saved?'Recovery saved':'Keep merged draft','apply','',s.saved?'secondary':'primary',!valid||s.saved?'disabled':'');
    const foot=footer(valid?'Result · '+vals[0]+'–'+vals[1]+' · '+vals[2]:'End time must follow start time.',save);
    const side=aside('recovery','Local recovery preview','Review the saved copies of Project meeting. Your selection stays in this deck.',note(ctx,'refresh',s.saved?'Resolved locally':'1 conflict to review','Personal · Tue 10 Nov'));
    let body;
    if(ctx.v===0) {
      const queue=s.queueItem??0,records=[['Project meeting','Personal · Tue 10 Nov',s.saved?'Resolved':'Needs review'],['Solve analysis problems','Real Analysis · Mon 9 Nov','In sync'],['Review continuity proofs','Real Analysis · Sun 8 Nov','In sync']];
      const list=records.map(([name,desc,status],i)=>'<button type="button" data-cx="queueItem" data-value="'+i+'" class="cx-queuerow '+(i===queue?'cx-active':'')+'" aria-pressed="'+(queue===i)+'">'+
        '<span><strong>'+name+'</strong><small>'+desc+'</small></span>'+badge(status,i===0&&!s.saved?'gold':'sage')+'</button>').join('');
      const briefs='<div class="cx-merge-alternatives">'+[0,1].map(i=>choose(i?'Calendar copy':'Local copy','copy',i,choices.every(n=>n===i),syncRows[0][i+1]+'–'+syncRows[1][i+1]+' · '+syncRows[2][i+1])).join('')+'</div>';
      const current=queue===0?'<div>'+label('Choose the version to keep')+h('Project meeting')+'</div>'+briefs+foot:
        '<div>'+label('Synchronized block')+h(records[queue][0])+'</div>'+item('Local and calendar copies match',queue===1?'Mon 9 Nov · 15:00–15:50':'Sun 8 Nov · 09:00–09:25',badge('In sync','sage'))+
        footer('Both copies already match.',action(s.saved?'Review merged event':'Review conflict','queueItem',0));
      body=box(specimen('recovery','Synchronization queue','Select an event to inspect the local and calendar copies.')+'<div class="cx-queue-layout"><div class="cx-queue-list">'+list+'</div><div class="cx-queue-detail">'+current+'</div></div>','cx-recovery-queue');
    }
    if(ctx.v===1)body=split(box(h('Compare copies')+table(['Field','Local copy','Calendar copy'],syncRows.map(([k,m,t],i)=>[k,choose(m,'field',i+'|0',choices[i]===0),choose(t,'field',i+'|1',choices[i]===1)]),'Conflicting fields')+foot),side);
    if(ctx.v===2) {
      const changes=[['13:20','Calendar copy downloaded','15:15–16:00'],['14:06','Local edit while offline','Moved to the study studio'],
        ['14:12','Calendar copy updated','15:30–16:15 at South Library'],['14:15','Connection restored','Two copies need review']];
      const journal=changes.map(([t,n,d])=>'<div><time>'+t+'</time><strong>'+n+'</strong><small>'+d+'</small></div>').join('');
      body=box(specimen('archive','Tuesday’s change journal','Project meeting was edited locally and on its calendar before the connection returned.')+
        '<div class="cx-auditsteps">'+journal+'</div>'+h('Choose the starting copy')+buttons+foot,'cx-audit');
    }
    if(ctx.v===3)body=split(box(h('Project meeting · Tue 10 Nov')+bands('Meeting copy preview',[['Local copy',[[915,960,'berry','Study studio']]],['Calendar',[[930,975,'blue','South Library']]]],900,990,30)+axisLegend([['berry','Local copy'],['blue','Calendar copy']])+buttons+foot),side);
    if(ctx.v===4) {
      const index=s.mergeStep??0,[name,local,remote]=syncRows[index];
      const stages=set(syncRows.map(([n],i)=>choose(n,'mergeStep',i,index===i,choices[i]?'Calendar copy':'Local copy')).join(''),'Field under review');
      const alternatives='<div class="cx-merge-alternatives">'+[local,remote].map((v,i)=>choose(v,'field',index+'|'+i,choices[index]===i,i?'Calendar copy':'Local copy')).join('')+'</div>';
      const chosen='<div class="cx-merged-summary"><div>'+label('Merged event')+h('Project meeting')+p('Tuesday 10 November · '+vals[2])+'</div><time>'+vals[0]+'–'+vals[1]+'</time></div>';
      body=box('<div class="cx-workhead">'+art('recovery')+'<div>'+label('Merge fields')+h('Build a merged draft')+p('Choose a field to compare. Each selection updates the calendar preview.')+'</div></div>'+
        stages+'<div class="cx-merge-review">'+label('Review '+name.toLowerCase())+alternatives+'</div>'+chosen+
        bands('Merged event on Tuesday afternoon',[['Other commitment',[[900,960,'gold','Busy']]],['Merged meeting',[[toMinutes(vals[0]),toMinutes(vals[1]),'berry','Meeting']]]],900,990,30)+foot,'cx-merge-sheet');
    }
    return page(ctx,'Recover a calendar change','Personal calendar','Project meeting changed in two places while your calendar was offline.',(s.saved?receipt(ctx,'Merged draft saved',vals[0]+'–'+vals[1]+' · '+vals[2]+' · local preview'):'')+body);
  },(ctx,verb,val)=>{if(verb==='queueItem'||verb==='mergeStep'){ctx.state[verb]=+val;ctx.redraw();}if(verb==='copy')pick(ctx,'fields',[+val,+val,+val]);if(verb==='field'){const [i,v]=val.split('|').map(Number),a=[...(ctx.state.fields??[0,0,0])];a[i]=v;pick(ctx,'fields',a);}if(verb==='apply')commit(ctx,'Saved the merged event in this preview.');});

  // The dated study schedule follows the core calendar week. The seminar and office hours are local collaboration examples.
  const searchData=[
    ["b","Review continuity proofs","Real Analysis",8,"09:00–09:25","Logged"],
    ["warmup","Review continuity proofs","Real Analysis",9,"08:50–09:15","Logged"],
    ["seminar","Topology seminar","Topology",9,"10:00–11:00","Study"],
    ["lunch","Lunch break","Personal",9,"12:00–12:45","Busy"],
    ["a","Solve analysis problems","Real Analysis",9,"15:00–15:50","Study"],
    ["recall","Recall key definitions","Topology",9,"17:00–17:25","Study"],
    ["matrix","Matrix factorization","Linear Algebra",10,"09:35–10:25","Study"],
    ["d","Read topology notes","Topology",10,"11:30–12:10","Study"],
    ["other","Other commitment","Personal",10,"15:00–16:00","Busy"],
    ["g","Project meeting","Personal",10,"15:15–16:00","Busy"],
    ["c","Compactness seminar","Topology",10,"17:00–17:50","Study"],
    ["library","Library study group","Real Analysis",11,"09:15–10:05","Study"],
    ["e","Work on eigenvectors","Linear Algebra",11,"13:00–13:50","Study"],
    ["walk","Walk with Mira","Personal",11,"16:00–16:30","Busy"],
    ["problem","Prove continuity","Real Analysis",12,"09:30–10:20","Study"],
    ["office","Office hours","Topology",12,"14:10–14:55","Study"],
    ["draft","Draft proof outline","Real Analysis",12,"17:00–17:30","Study"],
    ["h","Sketch a proof","Topology",13,"09:45–10:35","Study"],
    ["f","Analysis office hours","Real Analysis",13,"11:00–11:50","Study"],
    ["set","Problem set review","Linear Algebra",13,"13:30–14:20","Study"],
    ["coffee","Coffee with Nia","Personal",14,"11:00–11:40","Busy"],
    ["review","Weekly recall","Real Analysis",15,"16:00–16:25","Study"]
  ];
  const toMinutes=time=>{const [hour,minute]=time.split(':').map(Number);return hour*60+minute;};
  const occupiedBlocks=searchData.map(([,title,path,day,range])=>{const [start,end]=range.split('–').map(toMinutes);return {title,path,day,start,end};});
  const conflictingBlocks=(day,start,end)=>occupiedBlocks.filter(record=>record.day===day&&record.start<end&&start<record.end);
  function calendarQuery(raw) {
    const text=raw.trim().toLowerCase();
    const months='jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
    const numbered='([0-3]?\\d)(?:st|nd|rd|th)?';
    const year='(?:,?\\s+(\\d{4}))?';
    const dayFirst=new RegExp('\\b'+numbered+'\\s+('+months+')'+year+'\\b');
    const monthFirst=new RegExp('\\b('+months+')\\s+'+numbered+year+'\\b');
    const iso=/\b(\d{4})-(\d{2})-(\d{2})\b/.exec(text),a=dayFirst.exec(text),b=monthFirst.exec(text);
    let date=null,rest=text;
    if(iso){date={year:+iso[1],month:+iso[2],day:+iso[3]};rest=text.replace(iso[0],' ');}
    else if(a||b){const hit=a||b,m=a?a[2]:b[1];date={year:+(hit[3]||2026),month:monthNames.findIndex(name=>name.toLowerCase()===m.slice(0,3))+1,day:+(a?a[1]:b[2])};rest=text.replace(hit[0],' ');}
    else if(/^\d{1,2}$/.test(text)){date={year:2026,month:11,day:+text};rest='';}
    return {date,tokens:rest.trim().split(/\s+/).filter(Boolean)};
  }
  register(36,'calendar-search','Calendar search','Retrieve a study block by title, path, date or kind.',['fantasticalSearch','picker'],[
    ['Date results','Date ledger with event details','Search titles, dates and paths. Choose a dated match to open its event details.','Efficient for a known phrase.'],
    ['Faceted results','Filter and result table','Limit results by calendar path or item kind.','Useful with larger search results.'],
    ['Date strip','Match-count date strip and block inspector','Compare the number of results on each date, then select a day and open a matching study block.','Helps when a date is more memorable than a title.'],
    ['Path index','Path-grouped matches','Browse matching items grouped by study path.','Keeps academic context visible.'],
    ['Search inspector','Indexed event dossier','Step between matching dates to inspect one event’s time, path and kind in detail.','Best when similar titles need disambiguation.']
  ],ctx=>{
    const st=ctx.state,q=st.query??'Real Analysis',path=st.path??'All paths',kind=st.kind??'All kinds',day=st.day??'All dates';
    const {date:exactDate,tokens}=calendarQuery(q);
    const searchable=r=>[...r.slice(1),r[3]+' Nov',r[3]+' November 2026',
      new Intl.DateTimeFormat('en-GB',{weekday:'long',timeZone:'UTC'}).format(Date.UTC(2026,10,r[3]))].join(' ').toLowerCase();
    const matches=searchData.filter(r=>(!exactDate||(exactDate.year===2026&&exactDate.month===11&&exactDate.day===r[3]))&&tokens.every(token=>searchable(r).includes(token))&&(path==='All paths'||r[2]===path)&&(kind==='All kinds'||r[5]===kind));
    const results=matches.filter(r=>day==='All dates'||String(r[3])===String(day));
    const current=results.find(r=>r[0]===(st.selected??'a'))??results[0];
    const currentIndex=results.indexOf(current);
    const paths=['All paths','Real Analysis','Topology','Linear Algebra','Personal'],kinds=['All kinds','Study','Busy','Logged'];
    const searchForm='<form class="cx-search-form" data-cx-form="search"><label class="lc-sr" for="cx-cal-q">Search calendar</label>'+icon(ctx,'search')+'<input id="cx-cal-q" name="query" type="search" value="'+escape(q)+'" placeholder="Search blocks, dates or paths"><button type="submit" class="lc-button is-primary">Search</button></form>';
    const countText=results.length+' '+(results.length===1?'match':'matches');
    const resultRows=results.map(r=>'<button class="cx-result '+(current?.[0]===r[0]?'cx-current':'')+'" type="button" data-cx="result" data-value="'+r[0]+'"><time>'+r[3]+' Nov</time><span><strong>'+r[1]+'</strong><small>'+r[4]+' · '+r[2]+'</small></span>'+badge(r[5],r[5]==='Busy'?'gold':'sage')+'</button>').join('');
    const pathsInput=field('Study path',select('path',paths.map(t=>[t,t]),path));
    const kindsInput=field('Kind',select('kind',kinds.map(t=>[t,t]),kind));
    const none=box(h('No matching blocks')+p('Try another word or clear the filters to see the full schedule.')+action('Clear filters','clear'));
    let body;
    if(ctx.v===0) {
      const dates=[...new Set(results.map(r=>r[3]))];
      const groups=dates.map(date=>'<section class="cx-dategroup"><header><strong>'+date+'</strong><small>Nov</small></header><div>'+
        results.filter(r=>r[3]===date).map(r=>'<button type="button" class="cx-date-result" data-cx="details" data-value="'+r[0]+'">'+
        '<time>'+r[4]+'</time><span><strong>'+r[1]+'</strong><small>'+r[2]+' · '+r[5]+'</small></span>'+icon(ctx,'right')+'</button>').join('')+'</div></section>').join('');
      body=box(searchForm+'<div class="cx-searchheading">'+h('Calendar matches')+'<div class="cx-search-count">'+art('filing')+badge(countText,'sage')+'</div>'+'</div>'+
        (results.length?groups:none)+footer('Search includes block titles, dates, paths and kinds.',action('Clear search','clear')),'cx-query-ledger');
    }
    if(ctx.v===1) {
      const comparison=results.length?table(['Block','Date','Path','Kind'],results.map(r=>[choose(r[1],'result',r[0],current?.[0]===r[0]),r[3]+' Nov',r[2],badge(r[5])]),'Filtered calendar results'):none;
      const selectedResult=current?item(current[1],current[3]+' Nov · '+current[4],action('Open details','details',current[0])):'';
      const heading=ctx.device==='phone'?'<div class="cx-facet-count">'+label(countText)+art('search')+'</div>':label(countText);
      const rows=heading+comparison+selectedResult;
      if(ctx.device==='phone')body=box(searchForm+'<div class="cx-phone-facets">'+pathsInput+kindsInput+'</div>'+rows+footer('Filter by study path or calendar record kind.',action('Clear filters','clear')),'cx-facet-table');
      else body=split(box(searchForm+rows),'<aside class="cx-aside">'+art('search')+h('Filter results')+pathsInput+kindsInput+action('Clear filters','clear')+'</aside>');
    }
    if(ctx.v===2) {
      const strip=[8,9,10,11,12,13,14,15].map(n=>{
        const items=matches.filter(r=>r[3]===n),shortDay=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][(n+6)%7];
        return '<button class="cx-matchday '+(String(n)===String(day)?'cx-active':'')+'" type="button" data-cx="day" data-value="'+n+'" aria-pressed="'+(String(n)===String(day))+'" aria-label="'+shortDay+' '+n+' November, '+items.length+' matches">'+
          '<small>'+shortDay+'</small><strong>'+n+'</strong><span>'+items.length+' '+(items.length===1?'match':'matches')+'</span></button>';
      }).join('');
      const summary=current?'<div class="cx-date-result-foot"><div>'+label('Selected block')+h(current[1])+p(current[3]+' November · '+current[4]+' · '+current[2])+'</div>'+action('Open details','details',current[0])+'</div>':'';
      body=box(searchForm+'<div class="cx-searchheading"><div>'+h('Find a date')+p('November 2026 · Asia/Kolkata')+'</div>'+art('filing')+'</div>'+
        '<div class="cx-dateindex">'+strip+'</div><div class="cx-searchheading">'+badge(countText,'sage')+choose('All dates','day','All dates',day==='All dates')+'</div>'+
        (resultRows||none)+summary,'cx-dated-search');
    }
    if(ctx.v===3) {
      const groups=paths.slice(1).filter(v=>results.some(r=>r[2]===v)).map((v,i)=>{
        const group=results.filter(r=>r[2]===v);
        return '<article class="cx-path-folder">'+subjectPlate(v)+'<h3>'+v+'</h3><small>'+group.length+' '+(group.length===1?'match':'matches')+'</small>'+
          group.map(r=>choose(r[1],'result',r[0],current?.[0]===r[0],r[3]+' Nov · '+r[4])).join('')+'</article>';
      }).join('');
      body=box(searchForm+'<div class="cx-searchheading">'+h('Matches by path')+badge(countText,'sage')+'</div>'+
        (results.length?'<div class="cx-folders">'+groups+'</div>':none)+
        (current?item(current[1],current[3]+' Nov · '+current[4]+' · '+current[2],action('View block','details',current[0])):'')+
        footer('Search across all four sample paths.',action('Clear search','clear')),'cx-path-index');
    }
    if(ctx.v===4) {
      const dossier=current?'<div class="cx-searchdossier"><div class="cx-dossier-art">'+art('search')+'</div><div>'+
        label('Match '+(currentIndex+1)+' of '+results.length)+h(current[1])+'<div class="cx-bigtime">'+current[4]+'</div>'+
        p(current[3]+' November 2026 · '+current[2])+'<div>'+badge(current[5],'sage')+'</div></div></div>':none;
      const nav=results.length>1?'<div class="cx-dossier-index">'+results.map((r,i)=>choose(String(i+1),'result',r[0],current?.[0]===r[0],r[3]+' Nov')).join('')+'</div>':'';
      body=box(searchForm+dossier+nav+
        footer(countText,action('Clear search','clear')+(current? action('View block','details',current[0],'primary'):'')),'cx-inspector');
    }
    return page(ctx,'Search your calendar','Calendar search','Find a planned block, a busy commitment or a logged study session.',body);
  },(ctx,verb,val,el)=>{const s=ctx.state;if(verb==='search'){
      s.query=el.elements.query.value;s.selected='';ctx.redraw();
      const resultHeading=ctx.root.querySelector('.cx-searchheading h2,.cx-searchdossier h2,.cx-box>.cx-label,.cx-box>.cx-h2');
      if(resultHeading){resultHeading.tabIndex=-1;resultHeading.focus({preventScroll:true});}
    }if(['path','kind','day'].includes(verb)){s[verb]=val;ctx.redraw();}if(verb==='result'){s.selected=val;ctx.redraw();}
    if(verb==='details'){
      const row=searchData.find(item=>item[0]===val);
      if(row)ctx.modal(row[1],'<div class="cx-page cx-detail-modal">'+art('study')+
        listing([['When',row[3]+' November 2026',row[4]+' · Asia/Kolkata'],['Path',row[2],row[5]+' block']])+'</div>');
    }
    if(verb==='clear'){Object.assign(s,{query:'',path:'All paths',kind:'All kinds',day:'All dates',selected:''});ctx.redraw();}});
  const workProfiles=[['Study week',540,1080],['Early hours',480,960],['Evening study',780,1200]];
  const defaultDays=()=>[true,true,true,true,true,false,false].map(on=>({on,start:540,end:1080}));
  const hourInput=(key,start)=>'<input type="time" data-cx-input="'+key+'" value="'+clock(start)+'" step="900" required>';
  register(37,'working-hours','Working hours and preferences','Set regular study availability and inspect its effect on the week.',['googleBooking','notionScheduling'],[
    ['Weekly timetable','Weekly hour bands','Set each day’s active range and inspect the resulting week.','Directly shows variations across days.'],
    ['Day editor','One-day form','Edit one weekday at a time using explicit start and end inputs.','Comfortable on a phone.'],
    ['Schedule presets','Work-pattern chooser','Apply a study, early or evening schedule and inspect its hours.','Fast when all weekdays share similar hours.'],
    ['Exception preview','Regular hours and one-date override','Select a date and compare its exception with the regular weekday schedule.','Highlights nonstandard schedules.'],
    ['Week digest','Weekly ledger with inline day editing','Review a readable work-hour digest and adjust the selected weekday directly in its own row.','Provides accessible text for the full week.']
  ],ctx=>{
    const s=ctx.state,regular=s.days??defaultDays(),overrides=s.overrides??{},idx=s.day??0;
    const days=ctx.v===3?regular.map((d,i)=>overrides[i]??d):regular;
    const d=days[idx],active=days.filter(x=>x.on),minutes=active.reduce((n,x)=>n+Math.max(0,x.end-x.start),0),valid=days.every(x=>!x.on||x.end>x.start);
    const editor='<div class="cx-hours-editor">'+(ctx.v===4?'':field('Day',select('day',weekdays.map((v,i)=>[i,v]),idx)))+set([choose(d.on?'Available':'Day off','toggle',idx,d.on)])+(d.on?'<div class="cx-inputgrid">'+field('Start time',hourInput('start',d.start))+field('End time',hourInput('end',d.end))+'</div>':'')+'</div>';
    const digest=days.map((o,i)=>'<div class="cx-digestday">'+item(weekdays[i],o.on?clock(o.start)+'–'+clock(o.end):'Unavailable',choose(i===idx?'Editing':'Edit','day',i,i===idx))+(i===idx?editor:'')+'</div>').join('');
    const foot=footer(valid?active.length+' available days · '+Math.floor(minutes/60)+' h '+(minutes%60?minutes%60+' min ':'')+'per week':'End time must follow start time on every available day.',action(s.saved?'Preferences saved':'Save preferences','apply','',s.saved?'secondary':'primary',!valid||s.saved?'disabled':''));
    const side=aside('preferences','Working hours','The availability preview uses Asia/Kolkata and the week beginning 9 November.',note(ctx,'clock',active.length+' days available',Math.floor(minutes/60)+' hours '+minutes%60+' minutes per week'));
    const periodBands=bands('Working hours in Asia/Kolkata',days.map((o,i)=>[weekdays[i],o.on&&o.end>o.start?[[o.start,o.end,'sage',clock(o.start)+'–'+clock(o.end)]]:[]]),0,1440,360);
    let body;
    if(ctx.v===0)body=split(box(h('Your regular week')+periodBands+editor+foot),side);
    if(ctx.v===1)body=split(box(h('Choose a weekday')+dayStrip(idx,'day',7)+h(weekdays[idx]+' availability')+editor+foot),side);
    if(ctx.v===2) {
      const tiles=workProfiles.map(([name,a,b],i)=>{
        const on=days.slice(0,5).every(x=>x.on&&x.start===a&&x.end===b)&&days.slice(5).every(x=>!x.on);
        return '<button type="button" data-cx="profile" data-value="'+i+'" class="cx-profile '+(on?'cx-active':'')+'" aria-pressed="'+on+'">'+
          '<strong>'+name+'</strong><span>'+clock(a)+'–'+clock(b)+'</span><div class="cx-profileweek">'+
          range(7,j=>'<i class="'+(j<5?'cx-on':'')+'">'+weekdays[j][0]+'</i>')+'</div></button>';
      }).join('');
      body=box(specimen('rhythm','Working patterns','Apply one weekly rhythm, then inspect its active days and opening hours.')+
        '<div class="cx-profiles">'+tiles+'</div>'+foot+periodBands,'cx-profile-sheet');
    }
    if(ctx.v===3) {
      const fixed=regular[idx],normal=fixed.on?clock(fixed.start)+'–'+clock(fixed.end):'Day off';
      const override=d.on?clock(d.start)+'–'+clock(d.end):'Unavailable';
      body=box(specimen('preferences','Adjust one date','Change availability for one date in the week of 9 November. Your recurring hours stay in the regular schedule.')+
        dayStrip(idx,'day',7)+'<div class="cx-override"><div>'+label('Regular '+weekdays[idx])+h(normal)+'</div>'+
        '<div>'+label(weekdays[idx]+' '+(9+idx)+' Nov override')+h(override)+'</div></div>'+editor+
        footer(valid?'One-date override · '+weekdays[idx]+' '+(9+idx)+' November':'The end must follow the start.',
          action(s.saved?'Override saved':'Save date override','apply','',s.saved?'secondary':'primary',!valid||s.saved?'disabled':'')),'cx-exception-sheet');
    }
    if(ctx.v===4)body=box(specimen('preferences','Weekly availability','Choose a weekday to edit its hours directly in the schedule.')+foot+'<div class="cx-weekdigest">'+digest+'</div>','cx-ledger-hours');
    return page(ctx,'Working hours','Calendar preferences','Set the hours you want to offer for study and shared appointments.',(s.saved?receipt(ctx,ctx.v===3?'Date override saved locally':'Working hours saved locally',ctx.v===3?weekdays[idx]+' '+(9+idx)+' November · Asia/Kolkata':active.length+' available days in Asia/Kolkata'):'')+body);
  },(ctx,verb,val)=>{const s=ctx.state,idx=s.day??0;if(verb==='day'){s.day=+val;ctx.redraw();}if(verb==='profile'){const [,a,b]=workProfiles[+val];pick(ctx,'days',defaultDays().map((d,i)=>({on:i<5,start:a,end:b})));}if(['toggle','start','end'].includes(verb)){const regular=s.days??defaultDays(),overrides=s.overrides??{};
      const target=verb==='toggle'?+val:idx,value={...(ctx.v===3?(overrides[target]??regular[target]):regular[target])};
      if(verb==='toggle')value.on=!value.on;else{if(!val)return;const [h,m]=val.split(':').map(Number);value[verb]=h*60+m;}
      if(ctx.v===3)pick(ctx,'overrides',{...overrides,[target]:value});else pick(ctx,'days',regular.map((d,i)=>i===target?value:d));}if(verb==='apply')commit(ctx,'Saved the working-hours preference locally.');});

  const invites=[['Topology reading circle','Mira Sen','Tue 10 Nov','15:30–16:00','South Library'],['Linear Algebra clinic','Ishan Rao','Thu 12 Nov','10:00–10:50','Study studio'],['Seminar preparation','Mira Sen','Fri 13 Nov','14:00–14:50','Study studio']].map(row=>{
    const [start,end]=row[3].split('–').map(toMinutes),match=conflictingBlocks(Number(row[2].split(' ')[1]),start,end);
    const status=match.length===2?'Overlaps two personal blocks':match.length?'Overlaps '+match[0].title:'No overlapping blocks';
    return [...row,status,match.length?'gold':'sage'];
  });
  const rsvpChoices=['Accept','Maybe','Decline'];
  const initialReplies=['','Accept','Maybe'];
  function replySignature(state,index) {
    const proposal=state.proposals?.[index];
    return proposal?JSON.stringify([proposal.date,proposal.start,proposal.end]):(state.answers??initialReplies)[index];
  }
  function replySaved(state,index) {
    const signature=replySignature(state,index);return Boolean(signature&&state.replyDrafts?.[index]===signature);
  }
  register(38,'invitation-rsvp','Invitation RSVP','Review a study invitation, see its scheduling context and draft a reply.',['googleReplies','fantasticalReplies'],[
    ['Invitation inbox','Selected invitation and replies','Switch invitations while retaining each draft response.','Convenient for triage.'],
    ['Invitation letter','Organizer’s invitation card','Read meeting details together, then choose a response.','Gives context priority over speed.'],
    ['Time check','Conflict ruler with a replacement-time editor','Inspect the proposed interval beside existing commitments, then reply or suggest a conflict-free time.','Essential when commitments overlap.'],
    ['Response board','Reply-state groups','Group the invitations by their current draft response.','Makes outstanding decisions visible.'],
    ['Triage queue','Sequential review','Review one invitation, record a reply and advance.','Designed for a compact or keyboard-driven review.']
  ],ctx=>{
    const s=ctx.state,idx=s.invite??0,r=invites[idx],answers=s.answers??initialReplies,answer=answers[idx];
    const proposed=s.proposals?.[idx],responseLabel=proposed?'Suggested '+proposed.date+' · '+proposed.start+'–'+proposed.end:answer;
    const ready=Boolean(responseLabel);
    const responses=set(rsvpChoices.map(v=>choose(v,'response',v,answer===v)).join(''),'Draft a reply');
    const offer=action(s.saved?'Reply saved':'Save reply draft','apply','',s.saved?'secondary':'primary',!ready||s.saved?'disabled':'');
    const summary=listing([['When',r[2],r[3]+' · Asia/Kolkata'],['Where',r[4],'Study group'],['From',r[1],'Organizer']]);
    const side=aside('invite',r[1]+' invited you',r[0]+' · '+r[2],note(ctx,'calendar',r[3],r[5]));
    const foot=footer(responseLabel?'Draft response · '+responseLabel:'Choose a response for your draft.',offer);
    let body;
    if(ctx.v===0)body=split(box(h('Invitations')+invites.map((v,i)=>'<button type="button" class="cx-result '+(i===idx?'cx-current':'')+'" data-cx="invite" data-value="'+i+'"><time>'+v[2]+'</time><span><strong>'+v[0]+'</strong><small>'+v[1]+' · '+v[3]+'</small></span>'+badge(answers[i]||'Pending',answers[i]?'sage':'gold')+'</button>').join('')+h('Reply to '+r[1])+responses+foot),side);
    if(ctx.v===1)body=box('<div class="cx-letterhead"><div>'+label('Study invitation')+h(r[0])+p('From '+r[1])+'</div>'+art('invite')+'</div>'+summary+note(ctx,'clock',r[5],r[2]+' · '+r[3])+responses+foot);
    if(ctx.v===2)body=split(box(h('Tuesday afternoon')+bands('Invitation and existing commitments',[['Other commitment',[[900,960,'gold','Personal']]],['Project meeting',[[915,960,'blue','Personal']]],['Invitation',[[930,960,'berry','Reading circle']]]],870,990,30)+axisLegend([['gold','Other commitment'],['blue','Project meeting'],['berry','Invitation']])+note(ctx,'clock','30 minutes overlap','15:30–16:00 overlaps both existing blocks.')+responses+
        '<div class="cx-propose">'+(proposed?item('Proposed time',proposed.date+' · '+proposed.start+'–'+proposed.end):'')+
        action(proposed?'Edit proposed time':'Suggest another time','propose')+'</div>'+foot),side);
    if(ctx.v===3) {
      const board=['Pending',...rsvpChoices].map(bucket=>{
        const group=invites.map((v,i)=>[v,i]).filter(([,i])=>(answers[i]||'Pending')===bucket);
        return '<section><h3>'+bucket+' <small>'+group.length+'</small></h3>'+
          (group.length?group.map(([v,i])=>choose(v[0],'invite',i,i===idx,v[2])).join(''):p('No invitations'))+'</section>';
      }).join('');
      body=box(specimen('letter','Study-group replies','Move an invitation between response groups by selecting a draft response.')+
        '<div class="cx-board">'+board+'</div><div class="cx-invite-reply"><div>'+label('Selected invitation')+h(r[0])+p(r[2]+' · '+r[3]+' · '+r[1])+'</div>'+
        responses+'</div>'+foot,'cx-reply-board');
    }
    if(ctx.v===4) {
      const nav=action('Previous','invite',(idx+2)%3)+action('Next','invite',(idx+1)%3);
      body=box('<div class="cx-appointment"><div class="cx-appointment-stub">'+art('invite')+
        label('Invitation '+(idx+1)+' of 3')+h(r[2])+'</div><div class="cx-appointment-main">'+label('From '+r[1])+
        h(r[0])+'<div class="cx-hero-time">'+r[3]+'</div>'+p(r[4]+' · Asia/Kolkata')+
        badge(r[5],r[6])+'</div></div>'+responses+footer(answers.filter(Boolean).length+' of 3 have replies',nav+offer),'cx-triage');
    }
    return page(ctx,'Invitation RSVP','Study group','Inspect the requested time before saving a sample reply.',(s.saved?receipt(ctx,'Reply draft saved',r[0]+' · '+responseLabel+' · local preview'):'')+body);
  },(ctx,verb,val)=>{const s=ctx.state;if(verb==='invite'){s.invite=+val;s.saved=replySaved(s,+val);ctx.redraw();}if(verb==='response'){
      const index=s.invite??0,answers=[...(s.answers??initialReplies)];answers[index]=val;
      if(s.proposals)delete s.proposals[index];s.answers=answers;s.saved=replySaved(s,index);ctx.redraw();
    }
    if(verb==='propose'){
      const index=s.invite??0,existing=s.proposals?.[index];
      const form='<form class="cx-proposal-form"><p class="cx-copy">Suggest a 30-minute replacement for the reading circle. Times are shown in Asia/Kolkata.</p>'+
        field('Available date','<select name="date">'+['Tue 10 Nov','Wed 11 Nov','Thu 12 Nov'].map(d=>'<option'+(d===existing?.date?' selected':'')+'>'+d+'</option>').join('')+'</select>')+
        field('Start time','<input type="time" name="start" value="'+escape(existing?.start||'16:15')+'" min="08:00" max="19:30" required>')+
        '<p class="cx-proposal-error" role="status"></p><button type="submit" class="lc-button is-primary">Use proposed time</button></form>';
      ctx.modal('Suggest another time',form,(dialog,close)=>{
        const editor=dialog.querySelector('form');
        editor.addEventListener('submit',event=>{
          event.preventDefault();const date=editor.elements.date.value,start=editor.elements.start.value;
          const [hr,min]=start.split(':').map(Number),from=hr*60+min,end=from+30;
          const conflicts=conflictingBlocks(Number(date.split(' ')[1]),from,end);
          if(conflicts.length){editor.querySelector('.cx-proposal-error').textContent='That interval overlaps '+conflicts.map(r=>r.title+' ('+clock(r.start)+'–'+clock(r.end)+')').join(' and ')+'.';return;}
          const answers=[...(s.answers??initialReplies)];answers[index]='';s.answers=answers;
          s.proposals={...(s.proposals??{}),[index]:{date,start,end:clock(end)}};s.saved=false;
          close();ctx.redraw();
          const trigger=ctx.root.querySelector('[data-cx="propose"]');trigger?.focus({preventScroll:true});
        });
      });
    }
    if(verb==='apply') {
      const index=s.invite??0,signature=replySignature(s,index);if(!signature)return;
      const previous=s.replyDrafts?.[index],previousSaved=s.saved;
      s.replyDrafts={...(s.replyDrafts??{}),[index]:signature};s.saved=true;ctx.redraw();
      ctx.notify('Saved an invitation reply draft locally.',()=>{
        if(previous===undefined)delete s.replyDrafts[index];else s.replyDrafts[index]=previous;
        s.saved=(s.invite??0)===index?previousSaved:replySaved(s,s.invite);ctx.redraw();
      });
    }});

  const reminderLeads=[0,5,10,15,30,60],channels=['In app','Email preview'];
  function notificationSample(ctx,channel,minute,lead) {
    const message=lead===0?'Your Real Analysis block starts now.':'Your Real Analysis block starts in '+lead+' minutes.';
    if(channel===1)return '<div class="cx-email-sample"><div>'+label('Email preview')+'<time>'+clock(minute)+'</time></div>'+item('From','Lemma Calendar')+item('Subject','Reminder · Solve analysis problems')+'<p>'+message+'</p><strong>Monday 9 November · 15:00–15:50</strong></div>';
    return '<div class="cx-notification">'+icon(ctx,'bell')+'<div>'+label('Lemma Calendar · '+clock(minute))+h('Solve analysis problems')+p(message)+'</div></div>';
  }
  register(39,'calendar-reminders','Reminders','Set a reminder for the 15:00 Real Analysis block and preview when it appears.',['googleAlerts','notionSetup'],[
    ['Reminder timeline','Event-relative notification line','Locate the reminder along a countdown to the study block.','Emphasizes timing.'],
    ['Delivery card','In-app or email notification preview','Inspect the notice as an in-app notification or a local email preview while editing its delivery time.','Helpful for checking the user-facing message.'],
    ['Lead-time presets','Time-offset chooser and alert preview','Compare exact local alert times for every preset and open the resulting notification preview.','Fast for a known lead time.'],
    ['Quiet-hour check','Policy and delivery comparison','Inspect how the chosen time falls inside or outside a quiet period.','Clarifies why an alert may be held.'],
    ['Reminder ledger','Ordered notification list','Manage a primary and optional second alert for the same block.','Useful for two-stage preparation.']
  ],ctx=>{
    const s=ctx.state,lead=s.lead??3,channel=s.channel??0,minute=900-reminderLeads[lead],quiet=s.quiet??false,muted=quiet&&minute>=840&&minute<900,second=s.second??false;
    const leadSelect=field('Notify me',select('lead',reminderLeads.map((m,i)=>[i,m===0?'At start':m+' minutes before']),lead));
    const channelSelect=field('Channel',select('channel',channels.map((c,i)=>[i,c]),channel));
    const controls='<div class="cx-inputgrid">'+leadSelect+channelSelect+'</div>';
    const foot=footer(clock(minute)+' · '+channels[channel],action(s.saved?'Reminder saved':'Save reminder','apply','',s.saved?'secondary':'primary',s.saved?'disabled':''));
    let body;
    if(ctx.v===0) {
      const minutes=reminderLeads[lead],mark=(minute-840)/110*100;
      const chronometer='<div class="cx-alert-timeline"><div class="cx-alert-track">'+
        '<span class="cx-alert-marker" style="left:'+mark+'%"></span><span class="cx-study-interval"></span></div>'+
        '<div class="cx-alert-labels"><time>14:00</time><time>15:00</time><time>15:50</time></div></div>';
      body=box(specimen('reminder','Reminder at '+clock(minute),minutes===0?'Your alert coincides with the start of the Real Analysis block.':
        'Your reminder arrives '+minutes+' minutes before Solve analysis problems.')+chronometer+
        axisLegend([['berry','Scheduled reminder'],['sage','Real Analysis block']])+controls+foot,'cx-reminder-sheet');
    }
    if(ctx.v===1)body=box('<div class="cx-delivery-head">'+art('reminder')+'<div>'+label('Monday 9 November')+h('Delivery preview')+p('Inspect the notice for your chosen reminder channel.')+'</div></div>'+notificationSample(ctx,channel,minute,reminderLeads[lead])+controls+foot,'cx-delivery-sheet');
    if(ctx.v===2)body=split(box(h('When should the reminder appear?')+'<div class="cx-leads">'+reminderLeads.map((m,i)=>choose(m===0?'At start':m+' min before','lead',i,lead===i,clock(900-m))).join('')+'</div>'+channelSelect+foot),aside('reminder','Preview your alert',clock(minute)+' · '+channels[channel]+' · Monday 9 November',action('Open notification preview','previewAlert')));
    if(ctx.v===3) {
      const estimated=muted?'15:00':clock(minute);
      body=box(specimen('reminder','Quiet-hour delivery','Check whether the planned reminder falls during Monday’s 14:00–15:00 quiet period.')+
        item('Quiet hours','Monday 14:00–15:00',choose(quiet?'Enabled':'Off','quiet',0,quiet))+
        '<div class="cx-override"><div>'+label('Scheduled time')+h(clock(minute))+p(reminderLeads[lead]===0?'At the block start':reminderLeads[lead]+' minutes before the study block')+'</div>'+
        '<div>'+label('Expected delivery')+h(estimated)+p(muted?'Held until quiet hours end.':'Delivers at its scheduled time.')+'</div></div>'+
        controls+foot,'cx-quiet-check');
    }
    if(ctx.v===4) {
      const alerts=[];
      if(second)alerts.push(['13:30','Preparation reminder','90 minutes before','sage']);
      alerts.push([clock(minute),'Primary reminder',channels[channel],'berry'],['15:00','Solve analysis problems','Real Analysis block','blue']);
      const agenda='<div class="cx-alert-ledger">'+alerts.map(([time,name,m,t])=>'<article><time>'+time+'</time><strong>'+name+'</strong>'+
        badge(m,t)+'</article>').join('')+'</div>';
      body=box(specimen('rhythm','Alerts for this block','Plan a preparation alert and a final reminder for the same study session.')+
        agenda+item('Preparation reminder','90 minutes before the block',choose(second?'Remove':'Add','second',0,second))+controls+foot,'cx-reminder-ledger');
    }
    return page(ctx,'Block reminders','Monday 9 November','Choose a local reminder for Solve analysis problems.',(s.saved?receipt(ctx,'Reminder saved locally',(muted?'15:00 after quiet hours':clock(minute))+' · '+channels[channel]):'')+body);
  },(ctx,verb,val)=>{if(verb==='previewAlert'){const lead=reminderLeads[ctx.state.lead??3],channel=ctx.state.channel??0;ctx.modal('Notification preview','<div class="cx-page cx-alert-sample">'+notificationSample(ctx,channel,900-lead,lead)+'</div>');}if(['lead','channel'].includes(verb))pick(ctx,verb,+val);if(verb==='quiet'||verb==='second')pick(ctx,verb,!ctx.state[verb]);if(verb==='apply')commit(ctx,'Saved the reminder configuration in this preview.');});

  const blankStates=[
    ['Your first study block','Start with a short block for one task.','Add sample block','first','study'],
    ['All sources are hidden','Choose the calendars you want in your schedule.','Show selected calendars','filters','privacy'],
    ['An opening on Wednesday','Choose a free 50-minute study interval between Wednesday’s commitments.','Reserve selected time','gap','availability'],
    ['Set up your study week','Choose the days you want to protect before creating a block.','Create sample schedule','start','preferences'],
    ['Bring in a first calendar','Preview three sample study records before adding them to your calendar.','Add selected records','import','import']
  ];
  register(40,'empty-calendar','First-use and empty calendar','Recover from a blank view by creating, showing, scheduling or importing relevant blocks.',['notionSetup','apple','ical'],[
    ['First block','Editable first-block form','Enter a block title, choose its duration and place it on the empty calendar.','Good for a newly empty calendar.'],
    ['Filtered calendar','Hidden-source recovery','Recover existing records by selecting previously hidden sources.','Explains an apparently empty calendar.'],
    ['Free afternoon','Open-interval picker with nearby commitments','Read the available Wednesday gaps beside existing study and personal events and reserve a new 50-minute interval.','Turns unallocated time into a scheduling decision.'],
    ['First-week setup','Day and template selection','Select study days and fill the first week with sample blocks.','Useful when a routine is the goal.'],
    ['Import preview','Selectable sample records','Review sample events and add only the desired rows.','Supports a calendar with existing external records.']
  ],ctx=>{
    const s=ctx.state,[title,desc,cta,form,artName]=blankStates[ctx.v],idx=s.slot??0,selected=s.selected??(ctx.v===1?[true,true,true]:ctx.v===3?[true,false,true,false,true]:[true,true,true]),start=[840,900,990][idx],rec=ctx.v===4?['a','d','e'].map(id=>searchData.find(row=>row[0]===id)):[],checked=selected.filter(Boolean).length;
    const titleValue=s.firstTitle??'Solve analysis problems',firstMinutes=s.firstMinutes??50;
    const primary=action(s.saved?'Added to preview':cta,'apply','','primary',s.saved||
      (ctx.v===0&&!titleValue.trim())||([1,3,4].includes(ctx.v)&&!checked)?'disabled':'');
    let body,details=[];
    if(ctx.v===0) {
      const interval='15:00–'+clock(900+firstMinutes);
      details=[[interval,titleValue.trim(),'Monday 9 Nov · Real Analysis']];
      const blockName=field('Block title','<input type="text" name="firstTitle" data-cx-input="firstTitle" maxlength="100" value="'+escape(titleValue)+'" required>');
      const duration=field('Duration',select('firstMinutes',[25,50,90,120].map(n=>[n,n+' minutes']),firstMinutes));
      body=box('<div class="cx-firstuse">'+art(artName)+'<div>'+h(title)+p(desc)+
        '<div class="cx-firstfields">'+blockName+duration+'</div>'+item('Monday 9 November',interval+' · Real Analysis')+primary+'</div></div>');
    }
    if(ctx.v===1){details=sourceCalendars.flatMap((r,i)=>selected[i]?[[['15:00','15:00','17:00'][i],['Solve analysis problems','Other commitment','Compactness seminar'][i],r[0]+' · '+(i?'Tue 10 Nov':'Mon 9 Nov')]]:[]);body=split(box(h(title)+p(desc)+sourceCalendars.map(([n,d],i)=>item(n,d,choose(selected[i]?'Selected':'Select','check',i,selected[i]))).join('')+footer(checked+' calendars selected',primary)),aside(artName,'Visibility filter','The source calendars still contain events. Select one or more to repopulate this view.'));}
    if(ctx.v===2) {
      details=[[clock(start)+'–'+clock(start+50),'Topology reading','Wednesday 11 Nov · 50 min']];
      const nearby=occupiedBlocks.filter(r=>r.day===11&&r.end>750&&r.start<1080);
      const line=bands('Wednesday afternoon openings',[['Scheduled',nearby.map(r=>[r.start,r.end,r.path==='Personal'?'gold':'blue',r.title])],['Open time',[[830,960,'sage','Free'],[990,1080,'sage','Free']]],['New block',[[start,start+50,'berry','Topology']]]],780,1080,60);
      const context=nearby.map(r=>item(r.title,clock(r.start)+'–'+clock(r.end)+' · '+r.path,badge(r.path==='Personal'?'Personal':'Study',r.path==='Personal'?'gold':'blue'))).join('');
      body=box(specimen('availability',title,desc)+line+rowButtons([['14:00','14:50 end'],['15:00','15:50 end'],['16:30','17:20 end']],'slot',idx)+
        footer('Topology reading · '+clock(start)+'–'+clock(start+50),primary)+'<div class="cx-nearby"><div>'+label('Also on 11 November')+'</div>'+context+'</div>','cx-open-afternoon');
    }
    if(ctx.v===3) {
      details=selected.flatMap((v,i)=>v?[[weekdays[i]+' '+(9+i)+' Nov','Study practice','09:00–09:25 · Topology']]:[]);
      const days='<div class="cx-firstweek">'+weekdays.slice(0,5).map((n,i)=>
        '<button class="'+(selected[i]?'cx-active':'')+'" type="button" data-cx="check" data-value="'+i+'" aria-pressed="'+selected[i]+'">'+
        '<span>'+n+'</span><b>'+(9+i)+'</b><small>'+(selected[i]?'09:00 block':'Day off')+'</small></button>').join('')+'</div>';
      body=box(specimen('rhythm','Build your first study week','Select dates for 25 minutes of Topology practice at 09:00.')+
        days+footer(checked+' study days selected',primary),'cx-firstweek-sheet');
    }
    if(ctx.v===4) {
      details=rec.flatMap((r,i)=>selected[i]?[[r[3]+' Nov',r[1],r[4]+' · '+r[2]]]:[]);
      body=box('<div class="cx-import-head">'+art('import')+'<div>'+label('Sample calendar file')+h('Study schedule.ics')+
        p('Preview three prepared records and select the ones to include.')+'</div></div>'+
        table(['Study record','Date','Time','Include'],rec.map((r,i)=>[r[1],r[3]+' Nov',r[4],
          choose(selected[i]?'Included':'Skipped','check',i,selected[i])]),'Calendar import preview')+
        footer(checked+' of 3 records selected',primary),'cx-import-sheet');
    }
    if(s.saved)body=split(box(h('Your calendar')+listing(details)+footer(details.length+' '+(details.length===1?'entry':'entries')+' in preview',action('Review setup','reset'))),aside(artName,ctx.v===1?'Sources visible':'Calendar updated','Your selected calendar entries are ready for review.'));
    return page(ctx,ctx.v===1?'Restore your calendar view':'An open calendar','Calendar setup',ctx.v===1?'Bring hidden calendars back into view.':'Choose what belongs on your schedule.',body);
  },(ctx,verb,val)=>{const s=ctx.state;
    if(verb==='firstTitle'){
      s.firstTitle=val;const submit=ctx.root.querySelector('[data-cx="apply"]');if(submit)submit.disabled=!val.trim();return;
    }
    if(verb==='firstMinutes')pick(ctx,'firstMinutes',+val);
    if(verb==='check'){const a=[...(s.selected??(ctx.v===3?[true,false,true,false,true]:[true,true,true]))];a[+val]=!a[+val];pick(ctx,'selected',a);}if(verb==='slot')pick(ctx,'slot',+val);if(verb==='apply'&&(ctx.v!==0||(s.firstTitle??'Solve analysis problems').trim()))commit(ctx,'Updated the example calendar locally.');if(verb==='reset')pick(ctx,'saved',false);});
})(globalThis.LemmaCalendar10);

LemmaCalendar10.recommendations=new Map([[1,{"id":1,"variant":"A","name":"Time marks","reason":"A timed grid shows the length and position of each commitment. Empty-space creation, event movement and an exact-time editor all work from the same day."}],[2,{"id":2,"variant":"A","name":"Three columns","reason":"Three aligned dates expose whether a study block fits around fixed commitments. A single scale makes the Tuesday overlap and the next day’s openings comparable."}],[3,{"id":3,"variant":"A","name":"Weekly grid","reason":"The week grid retains familiar time geometry and concurrent events. On a phone, the seven-date rail controls an enlarged three-day slice."}],[4,{"id":4,"variant":"A","name":"Month pages","reason":"A named-event month offers a quick route from a date to its agenda. The preview keeps the selected date when the reader switches into Day."}],[5,{"id":5,"variant":"C","name":"Free intervals","reason":"Scheduled blocks alternate with genuinely available intervals. A learner can place a short study session directly into an opening and undo the change."}],[6,{"id":6,"variant":"A","name":"Month picker","reason":"The Monday-first month picker supports arrow keys, Home, End and month paging. Its selected date has an explicit destination preview."}],[7,{"id":7,"variant":"A","name":"Paint time","reason":"Dragging a timed interval gives a proportional preview before saving. A short phone tap or typed time fields support precise entry."}],[8,{"id":8,"variant":"A","name":"Ghost and drop","reason":"The original and proposed positions share a calendar surface. Moving by touch requires a deliberate hold and the saved change can be undone."}],[9,{"id":9,"variant":"A","name":"Edge handles","reason":"Separate start and end handles make duration a spatial decision. Precise time controls retain the opposite endpoint and provide a keyboard route."}],[10,{"id":10,"variant":"B","name":"Copy to dates","reason":"A month picker creates independent copies on one or more selected dates. The original block and its optional study links remain visible."}],[11,{"id":11,"variant":"A","name":"Review sheet","reason":"A confirmation names the exact occurrence and shows how much time it releases. The linked task remains available and Undo restores the block."}],[12,{"id":12,"variant":"D","name":"Term planner","reason":"A term calendar shows actual scheduled dates, boundaries and individually skipped sessions before saving the finite series."}],[13,{"id":13,"variant":"B","name":"Series timeline","reason":"A per-date propagation diagram shows current and proposed times for every occurrence as the replacement scope changes."}],[14,{"id":14,"variant":"B","name":"Study dossier","reason":"A study dossier presents the block’s timing, path, checkpoint and linked task together. The original study context remains available while editing."}],[15,{"id":15,"variant":"A","name":"Dock and drop","reason":"The task tray and Monday schedule keep estimates, commitments and residual openings together. Both dragging and the Place task button reserve the exact duration."}],[16,{"id":16,"variant":"B","name":"Working sheet","reason":"Choosing or removing a task immediately updates the remaining two-hour allowance. The fixed 15:00 session stays in the calculation."}],[17,{"id":17,"variant":"A","name":"Tracing paper","reason":"The fixed and proposed time layers share a clock scale. Moving the proof and pinning it make a tentative reservation easy to distinguish from a commitment."}],[18,{"id":18,"variant":"C","name":"Sequence ribbon","reason":"The sequence shows when each task starts inside the reserved hour. Reordering a step updates subsequent times, while overfilling prevents reservation."}],[19,{"id":19,"variant":"E","name":"Piece by piece","reason":"An adjustable divider redistributes a fixed two hours between two dated sessions. Both time intervals update together before the pair is reserved."}],[20,{"id":20,"variant":"A","name":"Week canvas","reason":"The seven-day bars expose the current distribution and remaining target. A half-hour adjustment changes both the chosen day and weekly balance."}],[21,{"id":21,"variant":"A","name":"Effort account","reason":"Existing work, optional costs and the personal allowance remain independently legible. Changing the allowance or adding a task exposes an overload immediately."}],[22,{"id":22,"variant":"A","name":"Weekly footprint","reason":"The week preview and occurrence list show exactly where protection will land. The applied receipt and individual locks let the user verify and preserve specific appointments."}],[23,{"id":23,"variant":"C","name":"Recovery note","reason":"A saved proof note preserves where to resume, alongside the completed 20 minutes and the 30-minute replacement. This connects the time decision to the interrupted work."}],[24,{"id":24,"variant":"B","name":"Problem sheet","reason":"A live timer and a short proof checklist let the student track both elapsed time and the current mathematical step without leaving the session."}],[25,{"id":25,"variant":"B","name":"Carryover ledger","reason":"Each unfinished task has its own destination control, with live totals and an explicit close action. A reviewer can correct an earlier choice before closing."}],[26,{"id":26,"variant":"A","name":"Paired measures","reason":"Paired bars expose the direction and size of each timing difference, and the missing record stays visible. The next estimate can be updated from a matched record."}],[27,{"id":27,"variant":"E","name":"Rehearsal route","reason":"Each dated milestone opens its study prompt and leads toward the fixed Friday exam. Switching cadence changes the sequence while preserving 100 preparation minutes."}],[28,{"id":28,"variant":"D","name":"Before and after","reason":"The original 45-minute conflict and the proposed move share a time scale, so the reviewer can verify both durations before applying."}],[29,{"id":29,"variant":"B","name":"Compatible openings","reason":"B names the one unavailable participant and separates full from partial attendance. D is the alternative when some partners are optional."}],[30,{"id":30,"variant":"A","name":"Group ballot","reason":"The organizer can inspect every participant’s response to each proposed time and see how their own ballot affects the group."}],[31,{"id":31,"variant":"B","name":"Week of openings","reason":"The five-day inventory reveals available sessions, calendar conflicts and existing reservations. D is for the organizer who needs to change the daily booking limit."}],[32,{"id":32,"variant":"B","name":"Workday overlap","reason":"Local working-hour strips show which cities can meet comfortably and display each city’s local date when a start crosses midnight."}],[33,{"id":33,"variant":"B","name":"Leave-by strip","reason":"Departure, arrival and seminar start remain in chronological order while transport and buffer controls recalculate each interval."}],[34,{"id":34,"variant":"D","name":"Partner preview","reason":"A side-by-side view shows what a partner sees under each share policy, independently of whether the owner displays the calendar."}],[35,{"id":35,"variant":"B","name":"Field comparison","reason":"For each changed field, both versions remain visible while the reviewer chooses the start, end and location to retain."}],[36,{"id":36,"variant":"A","name":"Date results","reason":"Dated results preserve time and study path, and opening a result gives event details with keyboard focus returned afterward."}],[37,{"id":37,"variant":"A","name":"Weekly timetable","reason":"The weekly timetable shows how an edit affects the entire recurring schedule. The date-exception alternative handles individual overrides."}],[38,{"id":38,"variant":"C","name":"Time check","reason":"The timing view shows both Tuesday conflicts and checks any proposed replacement against named calendar commitments."}],[39,{"id":39,"variant":"A","name":"Reminder timeline","reason":"The alert and the 15:00 study block share a timeline, so changes to the lead time are immediately visible."}],[40,{"id":40,"variant":"A","name":"First block","reason":"A new calendar needs a real first block with a title and duration. Use 40B, Filtered calendar, when existing records are hidden by source filters."}]]);