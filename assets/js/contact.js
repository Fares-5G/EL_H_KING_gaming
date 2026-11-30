(() => {
'use strict';
const form=document.querySelector('#contactForm');if(!form)return;
const toast=document.querySelector('#toast');let timer;
function notify(message){if(!toast){alert(message);return}toast.textContent=message;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),3500)}
form.querySelectorAll('[required]').forEach(field=>field.addEventListener('input',()=>{const error=field.closest('.field')?.querySelector('.field-error');if(error)error.textContent=field.validity.valid?'':(field.validationMessage||'راجع البيانات المدخلة');field.setAttribute('aria-invalid',String(!field.validity.valid))}));
form.addEventListener('submit',async e=>{e.preventDefault();if(form.querySelector('[name="website"]')?.value.trim())return;if(!form.reportValidity()){notify('راجع الحقول المطلوبة قبل الإرسال.');return}
const data=new FormData(form),cfg=window.ELHK_CONFIG||{},endpoint=String(cfg.CONTACT_ENDPOINT||'').trim(),email=String(cfg.CONTACT_EMAIL||'').trim(),button=form.querySelector('button[type="submit"]');
if(endpoint){if(button){button.disabled=true;button.dataset.oldText=button.textContent;button.textContent='جارٍ الإرسال...'}try{const response=await fetch(endpoint,{method:'POST',body:data,headers:{Accept:'application/json'}});if(!response.ok)throw Error('HTTP '+response.status);form.reset();form.querySelectorAll('.field-error').forEach(x=>x.textContent='');form.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));notify('تم إرسال رسالتك بنجاح.')}catch(error){console.error('[EL H KING] Contact form:',error);notify('تعذر إرسال الرسالة حالياً. حاول مرة أخرى لاحقاً.')}finally{if(button){button.disabled=false;button.textContent=button.dataset.oldText||'إرسال الرسالة'}}return}
if(email){const subject=encodeURIComponent(data.get('subject')||'رسالة من موقع EL H KING GAMING'),body=encodeURIComponent('الاسم: '+data.get('name')+'\nالبريد: '+data.get('email')+'\n\n'+data.get('message'));location.href='mailto:'+email+'?subject='+subject+'&body='+body;notify('تم فتح تطبيق البريد لإكمال إرسال الرسالة.');return}
notify('نموذج التواصل غير مفعّل بعد. أضف CONTACT_ENDPOINT أو CONTACT_EMAIL في إعدادات الموقع.');
});
})();