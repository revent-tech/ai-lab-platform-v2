const $=s=>document.querySelector(s)
let tab=0,serial=0,timer
const choices=['Text','Email','Password','Search','Phone','URL','Number','Date','Select','Textarea','File upload','Checkbox','Radio group','Switch']
const t=(en,ar)=>$('#lang').value==='ar'?ar:en
const fields={
 text:['Full name','الاسم الكامل','Samira Ali','سميرة علي'],
 email:['Work email','البريد الإلكتروني للعمل','name@example.com','name@example.com'],
 password:['Password','كلمة المرور','Enter your password','أدخل كلمة المرور'],
 search:['Search agents','البحث عن وكيل','Search by name','ابحث بالاسم'],
 tel:['Phone number','رقم الهاتف','501234567','501234567'],
 url:['Website','الموقع الإلكتروني','https://example.com','https://example.com'],
 number:['Team size','عدد أفراد الفريق','10','10'],
 date:['Preferred date','التاريخ المفضل','',''],
 select:['Department','القسم','',''],
 textarea:['What would you like to automate?','ما المهمة التي تريد أتمتتها؟','Describe your workflow','صف سير العمل'],
 file:['Attach a brief','أرفق موجزًا','',''],
 checkbox:['Send me product news','أرسل لي أخبار المنتج','',''],
 radio:['Preferred language','اللغة المفضلة','',''],
 switch:['Email notifications','إشعارات البريد الإلكتروني','','']
}
function field(type,state=''){
 const id='rv-'+type+'-'+(++serial),v=fields[type],label=t(v[0],v[1]),ph=t(v[2],v[3])
 const common='id="'+id+'" name="'+type+'" aria-describedby="'+id+'-help '+id+'-error"'
 const optional=['file','switch','search','checkbox','textarea'].includes(type)
 const required=optional?'':' required'
 let hint=optional?t('Optional','اختياري'):'',error='',attrs=''
 if(type==='password'){attrs=' autocomplete="current-password"';hint=t('Use a sample password only.','استخدم كلمة مرور تجريبية فقط.')}
 if(type==='tel'){attrs=' inputmode="tel" pattern="[0-9]{7,14}"';hint=t('Enter 7–14 digits without the country code.','أدخل من 7 إلى 14 رقمًا دون مفتاح الدولة.')}
 if(type==='email'){attrs=' autocomplete="email"';hint=t('Use your company email.','استخدم بريدك الإلكتروني للعمل.')}
 if(type==='number')attrs=' min="1" max="5000" step="1"'
 if(type==='file'){attrs=' accept=".pdf,.doc,.docx"';hint=t('Optional · PDF, DOC or DOCX','اختياري · PDF أو DOC أو DOCX')}
 if(['email','tel','url'].includes(type))attrs+=' dir="ltr"'
 if(state==='filled')attrs+=' value="samira@example.com"'
 if(state==='readonly')attrs+=' value="team@example.com" readonly'
 if(state==='disabled')attrs+=' disabled'
 if(state==='error'){attrs+=' value="samira@" aria-invalid="true"';error=t('Enter a complete email address.','أدخل عنوان بريد إلكتروني كاملًا.')}
 if(state==='success'){attrs+=' value="samira@example.com"';hint='<span style="color:var(--ok)">'+t('✓ Valid email format','✓ صيغة البريد صحيحة')+'</span>'}
 if(state==='focus')hint=t('Click or tab into this field to see focus.','انقر داخل الحقل لإظهار إطار التركيز.')
 let input='<input type="'+type+'" '+common+required+attrs+' placeholder="'+ph+'">'
 let title='<label for="'+id+'">'+label+'</label>'
 if(type==='password')input='<div class="rf-line">'+input+'<button type="button" data-reveal aria-controls="'+id+'">'+t('Show','إظهار')+'</button></div>'
 if(type==='tel')input='<div class="rf-line" dir="ltr"><select aria-label="'+t('Calling code','مفتاح الدولة')+'" name="country">'+['971','966','965','973','974','968','91','44','1'].map(n=>'<option>+'+n+'</option>').join('')+'</select>'+input+'</div>'
 if(type==='textarea'){input='<textarea '+common+' maxlength="300" placeholder="'+ph+'"></textarea>';hint+=' · <span data-count>0 / 300</span>'}
 if(type==='select')input='<select '+common+' required><option value="">'+t('Choose a department','اختر القسم')+'</option>'+[['marketing','Marketing','التسويق'],['sales','Sales','المبيعات'],['operations','Operations','العمليات'],['hr','HR','الموارد البشرية'],['other','Other','أخرى']].map(([k,en,ar])=>'<option value="'+k+'">'+t(en,ar)+'</option>').join('')+'</select>'
 if(type==='checkbox'||type==='switch'){
 title='';input='<label class="rf-choice"><input type="checkbox" '+common+(type==='switch'?' role="switch"':'')+'>'+label+'</label>'
 }
 if(type==='radio'){
 title='';input='<fieldset><legend>'+label+'</legend><div class="rf-line">'+['English','العربية'].map((l,i)=>'<label class="rf-choice"><input type="radio" name="'+id+'" value="'+(i?'ar':'en')+'" '+(i?'':'checked')+'>'+l+'</label>').join('')+'</div></fieldset>'
 }
 return '<div class="rf-field">\n'+title+'\n'+input+'\n<small id="'+id+'-help">'+hint+'</small>\n<small class="rf-error" id="'+id+'-error" aria-live="polite">'+error+'</small>\n</div>'
}
function block(body,form=false){
 const attr='class="rf" lang="'+t('en','ar')+'" dir="'+t('ltr','rtl')+'" data-theme="'+(document.body.classList.contains('dark')?'dark':'light')+'"'
 return form?'<form '+attr+' method="post" data-demo novalidate onsubmit="return false">\n'+body+'\n<div role="status"></div>\n</form>':'<div '+attr+'>\n'+body+'\n</div>'
}
function render(){
 serial=0
 document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===tab))
 const samples=tab===0?Object.keys(fields).map((k,i)=>[choices[i],block(field(k))]):tab===1?['Default','Filled','Focus','Error','Success','Read only','Disabled'].map(s=>[s,block(field('email',s.toLowerCase().replace(' ','')))]):[
 ['Request a demo','اطلب عرضًا توضيحيًا',['text','email','select','textarea'],'Check request','تحقق من الطلب'],
 ['Sign in','تسجيل الدخول',['email','password'],'Check sign-in fields','تحقق من الحقول'],
 ['Newsletter','النشرة البريدية',['email','radio'],'Check subscription','تحقق من الاشتراك']
 ].map(([en,ar,keys,cta,ctaAr])=>[en,block('<h3>'+t(en,ar)+'</h3>\n'+keys.map(k=>field(k)).join('\n')+'\n<button class="rf-primary" type="submit">'+t(cta,ctaAr)+'</button>',true)])
 $('#grid').dataset.tab=tab
 $('#total').textContent=samples.length+' examples'
 $('#grid').replaceChildren()
 for(const [name,code] of samples){
  const item=document.createElement('article')
  item.innerHTML='<div class="title row"><b>'+name+'</b><span><button aria-expanded="false">Code</button><button>Copy HTML</button></span></div>'+code+'<pre hidden dir="ltr"></pre>'
  const [view,copy]=item.querySelectorAll('.title button'),pre=item.querySelector('pre')
  pre.textContent=code
  view.onclick=()=>{pre.hidden=!pre.hidden;view.setAttribute('aria-expanded',!pre.hidden)}
  copy.onclick=async()=>{
   const prefix='rv-'+Math.random().toString(36).slice(2,9)+'-'
   const snippet=pre.textContent.replace(/rv-/g,prefix)
   try{await navigator.clipboard.writeText(snippet)}catch{
    const tmp=document.createElement('textarea');tmp.value=snippet;document.body.append(tmp);tmp.select();const ok=document.execCommand('copy');tmp.remove()
    if(!ok){prompt('Copy this HTML',snippet);return}
   }
   $('#toast').textContent='Copied '+name;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',1700)
  }
  $('#grid').append(item)
 }
}
document.querySelectorAll('nav button').forEach((button,i)=>button.onclick=()=>{tab=i;render()})
$('#theme').onclick=()=>{
 const dark=document.body.classList.toggle('dark')
 $('#theme').textContent=dark?'Light mode':'Dark mode'
 document.querySelectorAll('.rf').forEach(n=>n.dataset.theme=dark?'dark':'light')
 document.querySelectorAll('.title button:last-child').forEach(b=>b.closest('article').querySelector('pre').textContent=b.closest('article').querySelector('pre').textContent.replace(/data-theme="(light|dark)"/,'data-theme="'+(dark?'dark':'light')+'"'))
}
$('#lang').onchange=render
render()
