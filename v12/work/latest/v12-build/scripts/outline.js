(args) => {
  const lines = [];
  const lab = el => {
    const c = (typeof el.className === 'string' ? el.className : (el.getAttribute('class')||'')).trim().split(/\s+/).filter(Boolean).slice(0,4).join('.');
    const r = el.getBoundingClientRect();
    let s = el.tagName.toLowerCase() + (c ? '.'+c : '');
    for (const a of ['role','aria-label','aria-current','aria-selected','id']) { const v = el.getAttribute(a); if (v) s += ` [${a}=${v.slice(0,30)}]`; }
    const t = Array.from(el.childNodes).filter(n => n.nodeType===3).map(n=>n.textContent.trim()).join(' ').trim();
    if (t) s += ` "${t.slice(0,40)}"`;
    s += ` @${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`;
    return s;
  };
  const walk = (el, d) => {
    if (d > (args.depth||5)) return;
    const kids = Array.from(el.children).filter(k => !['SCRIPT','STYLE','svg','path','LINK'].includes(k.tagName) && k.tagName.toLowerCase()!=='svg');
    kids.slice(0, args.max||12).forEach(k => { lines.push('  '.repeat(d) + lab(k)); walk(k, d+1); });
    if (kids.length > (args.max||12)) lines.push('  '.repeat(d) + `... +${kids.length-(args.max||12)}`);
  };
  walk(document.body, 0);
  return { outline: lines.join('\n') };
}
