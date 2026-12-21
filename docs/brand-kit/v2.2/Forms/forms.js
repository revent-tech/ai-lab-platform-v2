// Progressive enhancement for Revent form controls. No form values are stored.
(()=>{
 const tr=(n,en,ar)=>n.closest('[lang]')?.lang==='ar'?ar:en
 function check(n){
  const field=n.closest('.rf-field'),error=field?.querySelector('.rf-error')
  if(!error||!n.validity||n.disabled||n.readOnly)return true
  const v=n.validity
  let msg=''
  if(v.valueMissing || (n.required && n.type==='text' && !n.value.trim()))msg=tr(n,'Complete this field.','أكمل هذا الحقل.')
  else if(v.typeMismatch)msg=n.type==='email'?tr(n,'Enter an email such as name@example.com.','أدخل بريدًا مثل name@example.com.'):tr(n,'Include https:// in the address.','أضف https:// إلى الرابط.')
  else if(v.patternMismatch)msg=tr(n,'Use 7 to 14 digits without spaces.','أدخل من 7 إلى 14 رقمًا دون مسافات.')
  else if(v.tooShort)msg=tr(n,'Use at least '+n.minLength+' characters.','استخدم '+n.minLength+' أحرف على الأقل.')
  else if(v.rangeUnderflow||v.rangeOverflow||v.stepMismatch)msg=tr(n,'Enter a whole number between '+n.min+' and '+n.max+'.','أدخل عددًا صحيحًا بين '+n.min+' و'+n.max+'.')
  else if(!v.valid)msg=n.validationMessage
  if(msg)n.setAttribute('aria-invalid','true');else n.removeAttribute('aria-invalid')
  error.textContent=msg
  return !msg
 }
 document.addEventListener('focusout',e=>{if(e.target.matches('.rf :is(input,select,textarea)'))check(e.target)})
 document.addEventListener('input',e=>{
  const n=e.target
  if(!n.closest('.rf'))return
  const msg=n.form?.querySelector('[role=status]')
  if(msg)msg.textContent=''
  if(n.getAttribute('aria-invalid')==='true'||n.closest('.rf-field')?.querySelector('.rf-error')?.textContent)check(n)
  const count=n.closest('.rf-field')?.querySelector('[data-count]')
  if(count)count.textContent=n.value.length+' / '+n.maxLength
 })
 document.addEventListener('click',e=>{
  const b=e.target.closest('.rf [data-reveal]')
  if(!b)return
  const n=b.closest('.rf-line').querySelector('input')
  n.type=n.type==='password'?'text':'password'
  b.textContent=n.type==='password'?tr(n,'Show','إظهار'):tr(n,'Hide','إخفاء')
 })
 document.addEventListener('submit',e=>{
  const form=e.target
  if(!form.matches('form.rf'))return
  const invalid=[...form.elements].filter(n=>n.matches('input,textarea,select')&&!check(n))
  if(invalid.length||form.hasAttribute('data-demo'))e.preventDefault()
  if(invalid.length){invalid[0].focus();return}
  if(form.hasAttribute('data-demo'))form.querySelector('[role=status]').textContent=tr(form,'Validation passed. No data was sent.','تم التحقق من الحقول. لم تُرسل أي بيانات.')
 })
})()
