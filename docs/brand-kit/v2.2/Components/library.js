const all=window.REVENT_AGENTS, el=id=>document.getElementById(id)
const photo=a=>'<img src="Artwork/Web/'+a.slug+'.webp" alt="">'
function listAgents(){
 const matches=all.filter(a=>[a.name,a.slug,a.team,a.arabic,a.form].join(' ').toLowerCase().includes(el('search').value.toLowerCase().trim()))
 el('cards').innerHTML=matches.map(a=>`<article class="agent" style="--accent:${a.accent}"><div class="plate">${photo(a)}</div><h3>${a.name}</h3><p lang="ar" dir="rtl">${a.arabic}</p><small>${a.scene} · ${a.form} · ${a.team}</small><div class="links"><a download href="${a.file}">PNG ↓</a><a download href="Artwork/Web/${a.slug}.webp">WebP ↓</a><a href="Campaign Studio.html#${a.slug}">Create ↗</a></div></article>`).join('')||'<p>No matching agent.</p>'
}
function show(){
 const a=all[el('pick').selectedIndex],theme=el('theme').value,logo='<img src="Identity/revent-lab-logo'+(theme==='dark'?'-dark':'')+'.svg" alt="Revent Lab">'
 const primary='<a class="cta" href="'+a.url+'">Explore agent ↗</a>'
 const parts=[
 ['Agent card',`<article class="tile"><div class="stage">${photo(a)}</div><h3>${a.name}</h3><p>${a.summary}</p><div>${primary}</div></article>`],
 ['Arabic card',`<article class="tile" dir="rtl" lang="ar"><div class="stage">${photo(a)}</div><h3>${a.arabic}</h3><p>${a.arSummary}</p><div><a class="cta" href="${a.url}">استكشف الوكيل ↖</a></div></article>`],
 ['Agent badge',`<div class="identity">${photo(a)}<div><b>${a.name}</b><small>${a.team}</small></div></div>`],
 ['Calls to action',`<div class="row">${primary}<a class="ghost" href="https://ailab.revent.store/#tour">Watch the tour</a></div>`],
 ['Category and language',`<div class="row"><span class="tag">${a.team}</span><span class="chip">English</span><span class="chip" lang="ar">العربية</span></div>`],
 ['Review notice','<div class="notice"><span>✓</span><div><strong>Ready for review</strong><p>Check the draft before approving it.</p></div></div>'],
 ['Metric','<div class="metric"><b>14</b><p>Agents in one workspace</p></div>'],
 ['Campaign callout',`<div class="pull"><small>${a.team}</small><h3>${a.summary}</h3><p>${a.name}</p></div>`],
 ['Feature banner',`<div class="strip"><div><h3>${a.name}</h3><p>${a.summary}</p>${primary}</div>${photo(a)}</div>`],
 ['FAQ','<details open><summary>Who approves the work?</summary><p>Your team approves publishing and spending.</p></details>'],
 ['Email signature',`<div class="signature">${logo}<strong>Revent AI Lab Team</strong><a href="https://ailab.revent.store/">ailab.revent.store ↗</a></div>`],
 ['Lower third',`<div class="lower">${photo(a)}<div><strong>${a.name}</strong><p>${a.team} · Revent AI Lab</p></div></div>`],
 ['Caption style','<div class="caption">Start with one note.</div>'],
 ['Video end card',`<div class="closing">${logo}<span>ailab.revent.store</span></div>`]]
 el('examples').innerHTML=parts.map(([name,body])=>`<div class="cell"><div class="preview"><div class="rv" data-theme="${theme}" style="--accent:${a.accent}">${body}</div></div><div class="actions"><b>${name}</b><button>Copy HTML</button></div></div>`).join('')
 document.querySelectorAll('.cell button').forEach(b=>b.onclick=()=>copy(b.closest('.cell').querySelector('.rv').outerHTML))
}
let timeout
async function copy(text){
 let ok=false
 try{await navigator.clipboard.writeText(text);ok=true}catch{
 const t=document.createElement('textarea');document.body.append(t);t.value=text;t.select();ok=document.execCommand('copy');t.remove()
 }
 if(!ok)prompt('Copy the selected text',text)
 clearTimeout(timeout);el('feedback').textContent=ok?'Copied':'Copy manually';timeout=setTimeout(()=>el('feedback').textContent='',1600)
}
for(const a of all)el('pick').add(new Option(a.name,a.slug))
for(const v of ['#11c5ce','#5986d8','#895cdf','#e40eeb','#263b8c','#0b0c1a','#161837','#eef0f7']){
 const b=document.createElement('button');b.innerHTML='<span style="background:'+v+'"></span>'+v;b.onclick=()=>copy(v);document.querySelector('.swatches').append(b)
}
el('search').oninput=listAgents;el('theme').onchange=el('pick').onchange=show;listAgents();show()
