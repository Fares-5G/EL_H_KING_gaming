(() => {
'use strict';
const items=[...document.querySelectorAll('.gallery-item')],box=document.querySelector('#lightbox');
if(!items.length||!box)return;
const img=box.querySelector('img'),count=box.querySelector('.lightbox-count'),closeBtn=box.querySelector('.lb-close'),prev=box.querySelector('.lb-prev'),next=box.querySelector('.lb-next');
let index=0,startX=0,lastFocus=null;
function show(i){index=(i+items.length)%items.length;const source=items[index].querySelector('img');if(!source||!img)return;img.src=source.currentSrc||source.src;img.alt=source.alt||'صورة من معرض EL H KING GAMING';if(count)count.textContent=(index+1)+' / '+items.length;const upcoming=items[(index+1)%items.length].querySelector('img');if(upcoming){const preload=new Image();preload.src=upcoming.currentSrc||upcoming.src}}
function open(i,trigger){lastFocus=trigger||document.activeElement;show(i);box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';closeBtn?.focus()}
function close(){box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.style.overflow='';lastFocus?.focus?.()}
items.forEach((item,i)=>{item.tabIndex=0;item.setAttribute('role','button');item.setAttribute('aria-label','فتح الصورة '+(i+1));item.addEventListener('click',()=>open(i,item));item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i,item)}})});
closeBtn?.addEventListener('click',close);prev?.addEventListener('click',()=>show(index-1));next?.addEventListener('click',()=>show(index+1));box.addEventListener('click',e=>{if(e.target===box)close()});
document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(index+1);if(e.key==='ArrowRight')show(index-1)});
box.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX},{passive:true});box.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>45)show(index+(dx<0?1:-1))},{passive:true});
})();