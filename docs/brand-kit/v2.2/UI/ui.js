// Each .rv.ui root owns its controls. Call ReventUI.mount(host) after inserting new examples.
(()=>{
 const mounted=new WeakMap()
 function init(root){
  if(mounted.has(root))return
  const controller=new AbortController()
  mounted.set(root,controller)
  const listen=(key,fn)=>document.addEventListener(key,fn,{signal:controller.signal})
  const one=s=>root.querySelector(s),many=s=>[...root.querySelectorAll(s)]
  const ar=root.lang==='ar',t=(a,b)=>ar?b:a
  const emit=(action,value)=>root.dispatchEvent(new CustomEvent('revent:change',{bubbles:true,detail:{action,value}}))
  const pages=one('.pages')
  if(pages){
   const table=one('table'), rows=many('tbody tr'),find=one('.find'),filter=one('[data-filter]')
   const per=Number(root.dataset.size)||4
   let page=1,by=-1,dir=1
   function update(focus){
    const term=find?.value.trim().toLowerCase()||''
    const selection=rows.filter(r=>r.textContent.toLowerCase().includes(term)&&(!filter?.value||filter.value===r.dataset.status))
    if(by>=0)selection.sort((a,b)=>dir*a.cells[by].textContent.trim().localeCompare(b.cells[by].textContent.trim(),root.lang,{numeric:true}))
    const length=table?selection.length:Number(root.dataset.count)
    const last=Math.max(1,Math.ceil(length/per))
    page=Math.min(Math.max(1,page),last)
    const start=(page-1)*per,end=Math.min(start+per,length)
    if(table){
     rows.forEach(r=>r.hidden=true)
     for(const r of selection.slice(start,end)){r.hidden=false;table.tBodies[0].append(r)}
     one('[data-nothing]').hidden=!!length
    }
    one('output').textContent=length?(start+1)+'–'+end+t(' of ',' من ')+length:t('No results','لا توجد نتائج')
    pages.replaceChildren()
    function add(label,n,attr,off=false){
     const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=off
     if(attr){b.className='arrow';b.setAttribute('aria-label',attr)}
     else{b.setAttribute('aria-label',t('Page ','الصفحة ')+n);if(page===n)b.setAttribute('aria-current','page')}
     b.onclick=()=>{page=n;update(true);emit('page',page)}
     pages.append(b)
    }
    add('‹',page-1,t('Previous page','الصفحة السابقة'),page===1)
    const first=Math.max(1,Math.min(page-1,last-3))
    for(let j=first;j<=Math.min(first+3,last);j++)add(j,j)
    add('›',page+1,t('Next page','الصفحة التالية'),page===last)
    if(focus)pages.querySelector('[aria-current]')?.focus({preventScroll:true})
   }
   many('thead button').forEach(b=>b.onclick=()=>{
    const th=b.closest('th'),i=th.cellIndex
    dir=by===i?-dir:1;by=i;page=1
    many('th').forEach(h=>h.removeAttribute('aria-sort'))
    th.setAttribute('aria-sort',dir===1?'ascending':'descending');update()
   })
   for(const n of [filter,find])if(n)n.oninput=()=>{page=1;update()}
   update()
  }
  const tabs=many('[role=tab]')
  tabs.forEach((tab,i)=>{
   tab.onclick=()=>{
    tabs.forEach((b,j)=>{b.tabIndex=i===j?0:-1;b.setAttribute('aria-selected',i===j);many('[role=tabpanel]')[j].hidden=i!==j})
    emit('tab',i)
   }
   tab.onkeydown=e=>{
    let next={Home:0,End:tabs.length-1,ArrowRight:i+(ar?-1:1),ArrowLeft:i+(ar?1:-1)}[e.key]
    if(next==null)return
    e.preventDefault();const b=tabs[(next+tabs.length)%tabs.length];b.focus();b.click()
   }
  })
  const dialog=one('dialog')
  if(dialog){
   const opener=one('[data-open]')
   opener.onclick=()=>{dialog.returnValue='';dialog.showModal()}
   dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()}
   dialog.onclose=()=>{
    if(dialog.returnValue==='confirm'){one('output').textContent=dialog.dataset.done;emit('confirm',true)}
    opener.focus({preventScroll:true})
   }
  }
  const tooltip=one('[role=tooltip]')
  if(tooltip){
   const b=one('button'),wrap=one('.tipbox')
   let pin=false
   function show(){tooltip.hidden=false}
   function hide(){pin=false;tooltip.hidden=true}
   b.onfocus=show;b.onblur=hide
   b.onclick=()=>{if(pin)hide();else{pin=true;show()}}
   wrap.onpointerenter=e=>{if(e.pointerType==='mouse')show()}
   wrap.onpointerleave=()=>{if(!pin&&document.activeElement!==b)hide()}
   listen('keydown',e=>{if(e.key==='Escape')hide()})
   listen('pointerdown',e=>{if(!wrap.contains(e.target))hide()})
  }
  const menu=one('.choices')
  if(menu){
   const toggle=one('[aria-expanded]')
   function open(v){menu.hidden=!v;toggle.setAttribute('aria-expanded',v)}
   toggle.onclick=()=>open(menu.hidden)
   const items=many('.choices button')
   items.forEach(b=>b.onclick=()=>{toggle.textContent=b.textContent+' ▾';open(false);toggle.focus();emit('select',b.value)})
   root.onkeydown=e=>{
    if(e.key==='Escape'){open(false);toggle.focus()}
    if(['ArrowDown','ArrowUp'].includes(e.key)){
     e.preventDefault();open(true);const i=items.indexOf(document.activeElement)
     items[i<0?(e.key==='ArrowUp'?items.length-1:0):(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
    }
   }
   listen('pointerdown',e=>{if(!root.contains(e.target))open(false)})
   root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))open(false)})
  }
  const toast=one('.popup')
  if(toast){
   let timer,trigger
   function close(){clearTimeout(timer);toast.hidden=true;one('[role=status]').textContent='';if(toast.contains(document.activeElement))trigger?.focus()}
   function schedule(){clearTimeout(timer);if(!toast.matches(':hover,:focus-within'))timer=setTimeout(close,6000)}
   many('[data-notify]').forEach(b=>b.onclick=()=>{
    trigger=b;toast.dataset.tone=b.dataset.notify;toast.hidden=false;one('[role=status]').textContent=b.dataset.message;schedule()
   })
   toast.onpointerenter=()=>clearTimeout(timer);toast.addEventListener('focusin',()=>clearTimeout(timer))
   toast.onpointerleave=schedule;toast.addEventListener('focusout',()=>setTimeout(schedule,0))
   toast.querySelector('button').onclick=close
   listen('keydown',e=>{if(!toast.hidden&&e.key==='Escape')close()})
  }
  many('.segment button').forEach(b=>b.onclick=()=>{
   many('.segment button').forEach(a=>a.setAttribute('aria-pressed',a===b))
   one('output').textContent=b.dataset.summary;emit('period',b.value)
  })
  many('[data-step]').forEach(b=>b.onclick=()=>{
   const bar=one('progress');bar.value=Math.max(0,Math.min(bar.max,bar.value+Number(b.dataset.step)))
   one('output').textContent=bar.value+'%';emit('progress',bar.value)
  })
  const flip=one('[data-flip]')
  if(flip)flip.onclick=()=>{
   const first=one('[data-first]'),second=one('[data-second]')
   first.hidden=!first.hidden;second.hidden=!first.hidden;flip.textContent=first.hidden?flip.dataset.back:flip.dataset.flip
   emit('toggle',first.hidden)
  }
 }
 function mount(host=document){
  if(host.matches?.('.rv.ui'))init(host)
  host.querySelectorAll('.rv.ui').forEach(init)
 }
 function unmount(host){
  const nodes=host.matches?.('.rv.ui')?[host]:host.querySelectorAll('.rv.ui')
  for(const node of nodes){mounted.get(node)?.abort();mounted.delete(node)}
 }
 window.ReventUI={mount,unmount}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>mount())
 else mount()
})()
