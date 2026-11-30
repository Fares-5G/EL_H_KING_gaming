(() => {
'use strict';
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const cfg=window.ELHK_CONFIG||{}, grid=$('#videoGrid'), rail=$('#homeVideoRail'), latest=$('#latestVideo'), modal=$('#videoModal'), slot=$('#modalContent');
const labels={youtube:'YouTube',tiktok:'TikTok',facebook:'Facebook',instagram:'Instagram',other:'منصة أخرى'};
const state={videos:[],filter:'all',query:'',focus:null};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeURL(value){try{const u=new URL(String(value||''),location.href);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}}
function normalize(v,i){const p=String(v.platform||'other').toLowerCase();return{id:String(v.id??('video-'+i)),title:String(v.title||'فيديو من EL H KING GAMING'),description:String(v.description||''),platform:labels[p]?p:'other',url:safeURL(v.url),thumbnail:safeURL(v.thumbnail),date:v.published_at||v.created_at||''}}
function fallback(){return[normalize({id:'youtube-jxZMQUNQn4A',title:'فيديو من EL H KING GAMING',description:'شاهد الفيديو على قناة EL H KING GAMING.',platform:'youtube',url:'https://www.youtube.com/watch?v=jxZMQUNQn4A',thumbnail:'https://i.ytimg.com/vi/jxZMQUNQn4A/hqdefault.jpg'},0)]}
function card(v){let date='';if(v.date){const d=new Date(v.date);if(!Number.isNaN(d.getTime()))date=d.toLocaleDateString('ar-EG')}
return '<article class="video-card" tabindex="0" role="button" aria-label="تشغيل '+esc(v.title)+'" data-video-id="'+esc(v.id)+'"><div class="thumb">'+(v.thumbnail?'<img src="'+esc(v.thumbnail)+'" alt="" width="640" height="360" loading="lazy" decoding="async">':'')+'<span class="play" aria-hidden="true">▶</span><span class="badge video-platform">'+esc(labels[v.platform])+'</span></div><div class="video-info"><h3>'+esc(v.title)+'</h3><p>'+esc(v.description)+'</p><div class="video-foot"><span>'+esc(labels[v.platform])+'</span><span>'+esc(date)+'</span></div></div></article>'}
function bind(scope){$$('.video-card[data-video-id]',scope).forEach(el=>{const run=()=>{const v=state.videos.find(x=>x.id===el.dataset.videoId);if(v)open(v,el)};el.addEventListener('click',run);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();run()}})})}
function render(){const list=state.videos.filter(v=>(state.filter==='all'||v.platform===state.filter)&&(v.title+' '+v.description+' '+labels[v.platform]).toLocaleLowerCase().includes(state.query));
if(grid){grid.innerHTML=list.length?list.map(card).join(''):'<div class="empty-note"><h3>لا توجد فيديوهات مطابقة</h3><p>جرّب منصة أخرى أو غيّر كلمة البحث.</p></div>';bind(grid);const c=$('#videoCount'),live=$('#resultLive');if(c)c.textContent=list.length+' فيديو';if(live)live.textContent='عدد النتائج: '+list.length}
if(rail){const recent=state.videos.slice(0,6);rail.innerHTML=recent.length?recent.map(card).join(''):'<div class="empty-note">لا توجد فيديوهات منشورة حالياً.</div>';bind(rail)}
$$('[data-video-count]').forEach(el=>el.textContent=state.videos.length)}
function embedURL(v){if(!v.url)return'';let m;if(v.platform==='youtube'){m=v.url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{6,})/i);return m?'https://www.youtube-nocookie.com/embed/'+m[1]+'?autoplay=1&rel=0':''}
let host='';try{host=new URL(v.url).hostname.replace(/^www\./,'')}catch{return''}
if(v.platform==='facebook'&&host==='facebook.com')return'https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(v.url)+'&show_text=0';
if(v.platform==='tiktok'){m=v.url.match(/\/video\/(\d+)/);return m?'https://www.tiktok.com/embed/v2/'+m[1]:''}
if(v.platform==='instagram'&&host==='instagram.com')return v.url.replace(/\/+$/,'')+'/embed';
return''}
function open(v,trigger){if(!modal||!slot)return;state.focus=trigger||document.activeElement;const src=embedURL(v);slot.innerHTML=src?'<iframe title="'+esc(v.title)+'" src="'+esc(src)+'" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>':'<div class="external">لا يمكن تشغيل هذا الفيديو داخل الموقع.<br>'+(v.url?'<a href="'+esc(v.url)+'" target="_blank" rel="noopener noreferrer">فتح الفيديو على '+esc(labels[v.platform])+' ↗</a>':'<span>رابط الفيديو غير متاح.</span>')+'</div>';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#modalClose',modal)?.focus()}
function close(){if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');slot?.replaceChildren();document.body.style.overflow='';state.focus?.focus?.()}
$('#modalClose')?.addEventListener('click',close);modal?.addEventListener('click',e=>{if(e.target===modal)close()});
document.addEventListener('keydown',e=>{if(!modal?.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=$$('button,a[href],iframe,[tabindex]:not([tabindex="-1"])',modal);if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
latest?.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault();if(state.videos[0])open(state.videos[0],latest)});
$('#filters')?.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;state.filter=b.dataset.filter||'all';$$('#filters .filter').forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});render()});
$('#searchInput')?.addEventListener('input',e=>{state.query=e.target.value.trim().toLocaleLowerCase();render()});
$('#clearSearch')?.addEventListener('click',()=>{const s=$('#searchInput');if(s)s.value='';state.query='';render();s?.focus()});
async function load(){if(grid)grid.innerHTML='<div class="loading" aria-label="جارٍ تحميل الفيديوهات"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>';
const base=String(cfg.SUPABASE_URL||'').replace(/\/+$/,''),key=String(cfg.SUPABASE_ANON_KEY||''),configured=base.startsWith('https://')&&key&&!/YOUR_|CHANGE_ME/i.test(base+key);
if(configured){try{const r=await fetch(base+'/rest/v1/videos?select=id,title,description,platform,url,thumbnail,published_at,created_at&status=eq.published&order=created_at.desc',{headers:{apikey:key,Authorization:'Bearer '+key},cache:'no-store'});if(!r.ok)throw Error('Supabase HTTP '+r.status);const data=await r.json();if(!Array.isArray(data))throw Error('Invalid videos response');state.videos=data.map(normalize).filter(v=>v.url)}catch(err){console.error('[EL H KING] Supabase:',err);state.videos=fallback()}}else{console.warn('[EL H KING] Supabase config is not set; showing fallback video.');state.videos=fallback()}render()}
if(grid||rail)load();
})();