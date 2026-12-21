const $=s=>document.querySelector(s)
const titles=['All','Data','Navigation','Overlays','Feedback']
let ar=false,group=0,timer
const t=(a,b)=>ar?b:a
const img=a=>'<img src="../Artwork/Web/'+a.slug+'.webp" alt="">'
const name=a=>ar?a.arabic:a.name
const btn=(text,attrs='')=>'<button type="button" '+attrs+'>'+text+'</button>'
const token=(label,tone)=>'<span class="token" data-tone="'+tone+'">'+label+'</span>'
const close=()=>btn('×','aria-label="'+t('Dismiss','إغلاق')+'"')
const safe=s=>s.replace(/[^a-z0-9]+/gi,'-').toLowerCase()
function build(){
 const agents=window.REVENT_AGENTS
 const states=[t('Active','نشط'),t('In review','قيد المراجعة'),t('Paused','متوقف')]
 const state=i=>token(states[i],['success','warning','neutral'][i])
 const boxes=[]
 const add=(category,title,markup,attrs='')=>boxes.push({category,title,markup,attrs})
 const pages='<div class="spread"><output class="hint" aria-live="polite"></output><nav class="pages" aria-label="'+t('Pagination','التنقل بين الصفحات')+'"></nav></div>'
 const rows=agents.map((a,i)=>`<tr data-status="${i%3}"><td>${img(a)}${name(a)}</td><td>${state(i%3)}</td><td>${[38,21,12,34,46,19,51,24,15,27,11,17,32,18][i]}</td><td>${[4,8,2,6,12,3,5,9,7,20,14,1,11,10][i]} ${t('min ago','د قبل')}</td></tr>`).join('\n')
 add(1,'Data table',`<div class="spread">
<input type="search" class="find" aria-label="${t('Search agents','البحث عن وكيل')}" placeholder="${t('Search agents…','ابحث عن وكيل…')}">
<select data-filter aria-label="${t('Filter by status','التصفية حسب الحالة')}"><option value="">${t('All statuses','كل الحالات')}</option>${states.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')}</select>
</div>
<div class="scrollbox" tabindex="0" role="region" aria-label="${t('Agent activity','نشاط الوكلاء')}">
<table aria-label="${t('Sample agent activity','مثال على نشاط الوكلاء')}"><thead><tr>${[t('Agent','الوكيل'),t('Status','الحالة'),t('Runs','مرات التشغيل'),t('Last run','آخر تشغيل')].map(v=>'<th scope="col">'+btn(v)+'</th>').join('')}</tr></thead>
<tbody>${rows}</tbody></table></div>
<p data-nothing hidden>${t('No agents match. Clear the search or change the status.','لا توجد نتائج. امسح البحث أو غيّر الحالة.')}</p>
${pages}`,'data-size="4"')
 add(1,'Status badges','<div class="flow">'+[0,1,2].map(state).join('')+token(t('Failed','فشل'),'error')+'</div>')
 add(1,'Progress indicator',`<div class="spread"><strong>${t('Import progress','تقدم الاستيراد')}</strong><output>50%</output></div>
<progress value="50" max="100" aria-label="${t('Import progress','تقدم الاستيراد')}"></progress>
<div class="flow">${btn('− 10%','data-step="-10"')}${btn('+ 10%','data-step="10"')}</div>`)
 const tabs=[[t('Overview','نظرة عامة'),t('Campaign brief','موجز الحملة'),t('Prepare a week of launch posts in English and Arabic.','أنشئ منشورات أسبوع الإطلاق باللغتين العربية والإنجليزية.')],[t('Activity','النشاط'),t('Draft saved','تم حفظ المسودة'),t('Growth Officer prepared three drafts for review.','أعدّ مدير النمو ثلاث مسودات للمراجعة.')],[t('Sources','المصادر'),t('Brand library','مكتبة الهوية'),t('The agent used the campaign guide and product notes.','استخدم الوكيل دليل الحملة وملاحظات المنتج.')]]
 add(2,'Tabs','<div role="tablist" aria-label="'+t('Campaign','الحملة')+'">'+tabs.map(([n],i)=>btn(n,`role="tab" id="rvx-tab${i}" aria-controls="rvx-panel${i}" aria-selected="${i===0}" tabindex="${i?-1:0}"`)).join('')+'</div>\n'+tabs.map(([,n,c],i)=>`<div id="rvx-panel${i}" role="tabpanel" tabindex="0" aria-labelledby="rvx-tab${i}" ${i?'hidden':''}><strong>${n}</strong><p>${c}</p></div>`).join('\n'))
 add(2,'Pagination',pages,'data-size="10" data-count="68"')
 add(2,'Breadcrumbs',`<nav class="flow crumbs" aria-label="${t('Breadcrumb','مسار الصفحة')}"><a href="https://ailab.revent.store/">${t('Home','الرئيسية')}</a> / <a href="https://ailab.revent.store/explore">${t('Agents','الوكلاء')}</a> / <span aria-current="page">${name(agents[0])}</span></nav>`)
 add(2,'Segmented control',`<div role="group" aria-label="${t('Reporting period','فترة التقرير')}" class="segment">${[t('Day','يوم'),t('Week','أسبوع'),t('Month','شهر')].map((n,i)=>btn(n,`aria-pressed="${!i}" value="${['day','week','month'][i]}" data-summary="${[8,42,136][i]} ${t('agent runs','مرات تشغيل')}"`)).join('')}</div><output class="result">8 ${t('agent runs','مرات تشغيل')}</output>`)
 add(3,'Dropdown',`<div class="disclose">${btn(t('Choose a team','اختر فريقًا')+' ▾','aria-expanded="false" aria-controls="rvx-options"')}<div id="rvx-options" class="choices" hidden>${[t('Marketing','التسويق'),t('Sales','المبيعات'),t('Operations','العمليات')].map((n,i)=>btn(n,'value="'+['marketing','sales','operations'][i]+'"')).join('')}</div></div>`)
 for(const drawer of [false,true]){
  const label=drawer?t('View agent details','عرض تفاصيل الوكيل'):t('Review draft','راجع المسودة')
  add(3,drawer?'Side drawer':'Modal dialog',`${btn(label,'class="solid" data-open aria-haspopup="dialog"')}
<dialog class="${drawer?'drawer':'modal'}" aria-labelledby="rvx-title" data-done="${t('Draft approved in this demo.','تم اعتماد المسودة في هذا المثال.')}">
${drawer?img(agents[6]):''}
<h3 id="rvx-title">${drawer?name(agents[6]):t('Approve this draft?','هل توافق على هذه المسودة؟')}</h3>
<p>${drawer?(ar?agents[6].arSummary:agents[6].summary):t('This sample approval stays on this page. Nothing will be published.','هذه الموافقة للتجربة فقط. لن يُنشر أي محتوى.')}</p>
<form method="dialog" class="flow"><button value="cancel" autofocus>${drawer?t('Close','إغلاق'):t('Cancel','إلغاء')}</button>${drawer?'':'<button value="confirm" class="solid">'+t('Approve','موافقة')+'</button>'}</form>
</dialog><output class="result"></output>`)
 }
 add(3,'Tooltip',`<div class="tipbox">${btn(t('Paid seats ⓘ','المقاعد المدفوعة ⓘ'),'aria-describedby="rvx-hint"')}<span role="tooltip" id="rvx-hint" hidden>${t('The number of team members covered by this plan.','عدد أعضاء الفريق المشمولين في هذه الخطة.')}</span></div>`)
 add(4,'Toast notifications','<div class="flow">'+[[t('Success','نجاح'),'success',t('Changes saved.','تم حفظ التغييرات.')],[t('Warning','تنبيه'),'warning',t('Your draft has unsaved changes.','لديك تغييرات غير محفوظة.')],[t('Error','خطأ'),'error',t('Upload failed. Try again.','تعذر الرفع. حاول مرة أخرى.')]].map(([n,tone,msg])=>btn(n,'data-notify="'+tone+'" data-message="'+msg+'"')).join('')+'</div><div class="noticebox popup" hidden><span role="status" aria-live="polite"></span>'+close()+'</div>')
 const flip=(a,b,f,r)=>'<div data-first>'+a+'</div><div data-second hidden>'+b+'</div>'+btn(f,'class="result" data-flip="'+f+'" data-back="'+r+'"')
 add(4,'Inline alert',flip('<div class="noticebox" data-tone="warning">'+t('Reconnect your calendar to resume daily briefs.','أعد ربط التقويم لاستئناف الملخصات اليومية.')+'</div>','',t('Dismiss','إغلاق'),t('Show alert','عرض التنبيه')))
 add(4,'Loading skeleton',flip('<div class="bones" aria-busy="true" aria-label="'+t('Loading','جارٍ التحميل')+'"><i></i><i></i><i></i></div>','<strong>'+name(agents[0])+'</strong><p>'+(ar?agents[0].arSummary:agents[0].summary)+'</p>',t('Show loaded content','عرض المحتوى'),t('Show loading state','عرض حالة التحميل')))
 add(4,'Empty state',flip('<div class="empty">'+img(agents[1])+'<h3>'+t('No proposals yet','لا توجد عروض بعد')+'</h3><p>'+t('Start with a sample proposal.','ابدأ بعرض تجريبي.')+'</p></div>','<strong>'+t('Spring campaign proposal','عرض حملة الربيع')+'</strong> '+state(1),t('Add sample','إضافة مثال'),t('Reset','إعادة الضبط')))
 add(1,'Accordion',[[t('What can I connect?','ما الأدوات التي يمكنني ربطها؟'),t('Available sources depend on the agent you choose.','تعتمد المصادر المتاحة على الوكيل الذي تختاره.')],[t('Who approves the work?','من يعتمد العمل؟'),t('Your team reviews drafts before publishing.','يراجع فريقك المسودات قبل النشر.')]].map(([q,a])=>'<details class="fold"><summary>'+q+'</summary><p>'+a+'</p></details>').join(''))
 return boxes
}
function filter(){
 let n=0
 document.querySelectorAll('#grid article').forEach(a=>{a.hidden=!!group&&Number(a.dataset.group)!==group;if(!a.hidden)n++})
 $('#total').textContent=n+' components'
 document.querySelectorAll('#groups button').forEach((b,i)=>b.setAttribute('aria-pressed',group===i))
}
function render(){
 window.ReventUI.unmount?.($('#grid'))
 $('#grid').replaceChildren()
 for(const {category,title,markup,attrs} of build()){
  const card=document.createElement('article')
  card.dataset.group=category;card.id=safe(title)
  card.innerHTML='<div class="title row"><b>'+title+'</b><span><button aria-expanded="false">Code</button><button>Copy HTML</button></span></div><div class="stage"></div><pre hidden dir="ltr"></pre>'
  const prefix='rvx-'+safe(title)+'-'
  const snippet=()=>'<div class="rv ui" data-theme="'+(document.body.classList.contains('dark')?'dark':'light')+'" lang="'+t('en','ar')+'" dir="'+t('ltr','rtl')+'" '+attrs+'>\n'+markup.replaceAll('rvx-',prefix)+'\n</div>'
  card.querySelector('.stage').innerHTML=snippet()
  const [view,copy]=card.querySelectorAll('.title button'),pre=card.querySelector('pre')
  view.onclick=()=>{pre.textContent=snippet();pre.hidden=!pre.hidden;view.setAttribute('aria-expanded',!pre.hidden)}
  copy.onclick=async()=>{
   const text=snippet().replaceAll(prefix,prefix+Math.random().toString(36).slice(2,10)+'-')
   try{await navigator.clipboard.writeText(text)}catch{
    const field=document.createElement('textarea');field.value=text;document.body.append(field);field.select()
    const ok=document.execCommand('copy');field.remove();copy.focus();if(!ok){prompt('Copy HTML',text);return}
   }
   $('#toast').textContent='Copied '+title;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',1600)
  }
  $('#grid').append(card)
 }
 window.ReventUI.mount($('#grid'));filter()
}
titles.forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{group=i;filter()};$('#groups').append(b)})
$('#theme').onclick=()=>{
 const dark=document.body.classList.toggle('dark')
 $('#theme').textContent=dark?'Light mode':'Dark mode'
 document.querySelectorAll('.rv.ui').forEach(n=>n.dataset.theme=dark?'dark':'light')
 document.querySelectorAll('pre').forEach(p=>p.textContent=p.textContent.replace(/data-theme="(light|dark)"/,'data-theme="'+(dark?'dark':'light')+'"'))
}
$('#lang').onchange=()=>{ar=$('#lang').value==='ar';render()}
render()
