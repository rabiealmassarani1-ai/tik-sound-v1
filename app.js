const T={en:{app:'Tik Sound',hHome:'Listen Now',hLib:'Library',hSearch:'Search',hSet:'Settings',navHome:'Home',navLib:'Library',navSet:'Settings',
paste:'Paste TikTok link',download:'Download',pick:'+ File from device',search:'Search',all:'All',newList:'+ Playlist',delList:'Delete playlist',confirmDel:'Delete this playlist?',
empty:'Nothing here yet',listName:'Playlist name',addTo:'Add to ',removeFrom:'Remove from ',newListM:'New playlist',rename:'Rename',name:'Name',delTrack:'Delete track',sure:'Are you sure?',close:'Close',
device:'From device',noLink:'No TikTok link found',fetching:'Fetching info…',downloading:'Downloading…',saving:'Saving…',done:'Done',saved:'Works offline now',failed:'Download failed',retry:'Tap Download to try again',
badResp:'Invalid response from service',noConn:'no connection',cantDl:'Could not download the file',clip:'TikTok clip',idle:'Nothing playing',lang:'Language',added:'Added',checkNet:'Check your connection',themes:'Themes',th_classic:'Classic',th_ocean:'Ocean',th_emerald:'Emerald',th_violet:'Violet',th_rose:'Rose',th_gold:'Gold',th_crimson:'Crimson',th_mono:'Mono',
obNext:'Next',obBack:'Back',obStart:'Get started',
ob1t:'Save TikTok sounds',ob1d:'Paste any TikTok link and download it straight to your library.',
ob2t:'Listen anywhere',ob2d:'Everything works offline. Build playlists, shuffle and keep listening in the background.',
ob3t:'Share & import',ob3d:'Share links straight from TikTok, or add audio and video files from your device.',
obThemeT:'Pick your theme',obThemeD:'Choose a look you like. You can change it anytime in Settings.',obLangT:'Choose your language',obLangD:'You can change it anytime in Settings.'},
ar:{app:'تك ساوند',hHome:'استمع الآن',hLib:'المكتبة',hSearch:'بحث',hSet:'الإعدادات',navHome:'الرئيسية',navLib:'المكتبة',navSet:'الإعدادات',
paste:'الصق رابط تيك توك',download:'تحميل',pick:'+ ملف من الجهاز',search:'بحث',all:'الكل',newList:'+ قائمة',delList:'حذف القائمة',confirmDel:'تحذف القائمة؟',
empty:'ما فيه مقاطع هنا للحين',listName:'اسم القائمة',addTo:'إضافة إلى ',removeFrom:'إزالة من ',newListM:'قائمة جديدة',rename:'تغيير الاسم',name:'الاسم',delTrack:'حذف المقطع',sure:'متأكد؟',close:'إغلاق',
device:'من الجهاز',noLink:'ما لقيت رابط تيك توك',fetching:'جاري جلب المعلومات…',downloading:'جاري التحميل…',saving:'جاري الحفظ…',done:'تم',saved:'صار يشتغل بدون نت',failed:'فشل التحميل',retry:'اضغط تحميل مرة ثانية',
badResp:'رد غير صالح من الخدمة',noConn:'لا اتصال',cantDl:'تعذر تنزيل الملف',clip:'مقطع تيك توك',idle:'ما فيه شي شغال',lang:'اللغة',added:'تمت الإضافة',checkNet:'تأكد من النت',themes:'التيمات',th_classic:'كلاسيك',th_ocean:'محيط',th_emerald:'زمردي',th_violet:'بنفسجي',th_rose:'وردي',th_gold:'ذهبي',th_crimson:'قرمزي',th_mono:'رمادي',
obNext:'التالي',obBack:'رجوع',obStart:'ابدأ الاستخدام',
ob1t:'احفظ أصوات تيك توك',ob1d:'الصق أي رابط من تيك توك وحمّله مباشرة إلى مكتبتك.',
ob2t:'استمع في أي مكان',ob2d:'كل شيء يعمل بدون إنترنت. أنشئ قوائم تشغيل، شغّل عشوائياً، وواصل الاستماع في الخلفية.',
ob3t:'شارك واستورد',ob3d:'شارك الروابط مباشرة من تيك توك، أو أضف ملفات صوت وفيديو من جهازك.',
obThemeT:'اختر الثيم',obThemeD:'اختر الشكل الذي يعجبك. تقدر تغيّره في أي وقت من الإعدادات.',obLangT:'اختر اللغة',obLangD:'تقدر تغيّرها في أي وقت من الإعدادات.'}};
Object.assign(T,X); // extra languages from langs.js
// ---- new strings (any language not listed here falls back to English) ----
const NK={
en:{fav:'Favorites',favAdd:'Add to Favorites',favDel:'Remove from Favorites',icons:'Icons',iconsD:'Pick the logo colours. It changes inside the app.',
 ic_orange:'Classic',ic_purple:'Black & Purple',ic_pink:'Black & Pink',ic_mono:'Black & White',ic_light:'White & Black',ic_blue:'Blue',ic_green:'Black & Green',ic_gold:'Black & Gold',ic_red:'Black & Red',
 devAsk:'Show connected device',devSpk:'Phone speaker',devDetect:'Detect device name',devSet:'Set name manually',devName:'Device name'},
ar:{fav:'المفضلة',favAdd:'إضافة إلى المفضلة',favDel:'إزالة من المفضلة',icons:'الأيقونات',iconsD:'اختر ألوان الشعار. يتغيّر داخل التطبيق.',
 ic_orange:'كلاسيك',ic_purple:'أسود وبنفسجي',ic_pink:'أسود ووردي',ic_mono:'أسود وأبيض',ic_light:'أبيض وأسود',ic_blue:'أزرق',ic_green:'أسود وأخضر',ic_gold:'أسود وذهبي',ic_red:'أسود وأحمر',
 devAsk:'إظهار الجهاز المتصل',devSpk:'سماعة الجوال',devDetect:'اكتشاف اسم الجهاز',devSet:'كتابة الاسم يدويًا',devName:'اسم الجهاز'},
zh:{fav:'收藏'},es:{fav:'Favoritos'},fr:{fav:'Favoris'},de:{fav:'Favoriten'},ja:{fav:'お気に入り'},ko:{fav:'즐겨찾기'},pt:{fav:'Favoritos'},ru:{fav:'Избранное'},hi:{fav:'पसंदीदा'}};
for(const k in NK)Object.assign(T[k],NK[k]);
let lang=T[localStorage.lang]?localStorage.lang:'en';const t=k=>T[lang][k]??T.en[k]??k;
const $=s=>document.querySelector('#'+s),au=$('au'),b_=document.body;
let db,tracks=[],byId=new Map(),lists=[],view=null,queue=[],cur=null,url,shuffle=false,repeat='all',lastView=0,lastN=-1;
const req=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const store=(s,m='readonly')=>db.transaction(s,m).objectStore(s);
const put=(s,v)=>req(store(s,'readwrite').put(v)),del=(s,k)=>req(store(s,'readwrite').delete(k));
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
// small line icons (drawn as SVG, never as text characters)
const P={chk:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 trash:'<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l.8 12a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-12"/><path d="M10 11v5M14 11v5"/>',
 note:'<path d="M9 18V6.5l10-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
 heart:'<path d="M12 20.5s-7-4.4-9.4-9.1C1 8.2 2.9 4.5 6.5 4.5c2 0 3.6 1.1 5.5 3.3 1.9-2.2 3.5-3.3 5.5-3.3 3.6 0 5.5 3.7 3.9 6.9-2.4 4.7-9.4 9.1-9.4 9.1z"/>'};
const SV=(d,c='')=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ln '+c);s.innerHTML=d;return s};
const say=(s,ok)=>$('msg').replaceChildren(...(ok?[SV(P.chk)]:[]),s); // ok=true -> real check icon before the text
// favourites = a built-in list with the fixed id 'fav'
const FAV='fav',isFav=i=>!!lists.find(l=>l.id===FAV)?.ids.includes(i);
async function favPut(i){let l=lists.find(x=>x.id===FAV);if(!l){l={id:FAV,name:'Favorites',ids:[]};lists.push(l)}
 l.ids=l.ids.includes(i)?l.ids.filter(x=>x!==i):[i,...l.ids];await put('lists',l)}
function favUI(){const f=$('fav');if(!f)return;const on=!!cur&&isFav(cur);f.classList.toggle('on',on);f.setAttribute('aria-pressed',on)}
function markCur(){document.querySelectorAll('#list .t.on').forEach(x=>x.classList.remove('on'));
 if(cur){const r=$('list').querySelector('[data-id="'+cur+'"]');if(r)r.classList.add('on')}favUI()}
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

async function load(){tracks=(await req(store('tracks').getAll())).sort((a,b)=>b.added-a.added);lists=await req(store('lists').getAll());byId=new Map(tracks.map(x=>[x.id,x]));render()}
function shown(){const l=lists.find(x=>x.id===view),q=$('q').value.trim().toLowerCase();
 const a=view?(l?l.ids:[]).map(i=>byId.get(i)).filter(Boolean):tracks;
 return a.filter(t=>(t.title+t.artist).toLowerCase().includes(q))}
function render(){
 const chip=(name,v,ic)=>el('button',{className:'chip'+(ic?' ico':'')+(view===v?' on':''),onclick:()=>{view=v;render()}},...(ic?[SV(P[ic])]:[]),name);
 $('tabs').replaceChildren(chip(t('all'),null),chip(t('fav'),FAV,'heart'),...lists.filter(l=>l.id!==FAV).map(l=>chip(l.name,l.id)),el('button',{className:'chip',textContent:t('newList'),onclick:()=>newList()}));
 if(view&&view!==FAV)$('tabs').append(el('button',{className:'chip ico',onclick:async()=>{if(confirm(t('confirmDel'))){await del('lists',view);view=null;load()}}},SV(P.trash),t('delList')));
 const a=shown();
 $('list').classList.toggle('anim',view!==lastView||tracks.length!==lastN);$('tabs').classList.toggle('anim',view!==lastView);lastView=view;lastN=tracks.length;
 $('list').replaceChildren(...a.map((tr,n)=>{const r=el('div',{className:'t'+(tr.id===cur?' on':''),style:'--i:'+Math.min(n,10)},
  tr.cover?el('img',{src:tr.coverURL||(tr.coverURL=URL.createObjectURL(tr.cover)),alt:'',loading:'lazy',decoding:'async'}):el('div',{className:'ph'},SV(P.note)),
  el('div',{className:'i',onclick:()=>{queue=a.map(x=>x.id);play(tr.id)}},el('b',{textContent:tr.title}),el('small',{textContent:tr.artist})),
  el('div',{className:'eq',innerHTML:'<i></i><i></i><i></i>'}),
  el('button',{className:'d',innerHTML:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',onclick:()=>menu(tr)}));
  r.dataset.id=tr.id;return r}));
 if(!a.length)$('list').append(el('p',{textContent:t('empty'),style:'color:#aaa;padding:30px;text-align:center'}));
 favUI()}
async function newList(x){const name=prompt(t('listName'));if(!name)return;await put('lists',{id:id(),name,ids:x?[x.id]:[]});load()}
function menu(tr){const m=$('menu'),b=(text,fn)=>el('button',{textContent:text,onclick:async()=>{m.close();await fn();load()}});
 m.replaceChildren(b(isFav(tr.id)?t('favDel'):t('favAdd'),()=>favPut(tr.id)),...lists.filter(l=>l.id!==FAV).map(l=>{const has=l.ids.includes(tr.id);return b((has?t('removeFrom'):t('addTo'))+l.name,()=>{l.ids=has?l.ids.filter(i=>i!==tr.id):[...l.ids,tr.id];return put('lists',l)})}),
  b(t('newListM'),()=>newList(tr)),
  b(t('rename'),()=>{const n=prompt(t('name'),tr.title);if(n){const{coverURL,...x}=tr;return put('tracks',{...x,title:n})}}),
  b(t('delTrack'),async()=>{if(!confirm(t('sure')))return;await del('tracks',tr.id);for(const l of lists){l.ids=l.ids.filter(i=>i!==tr.id);await put('lists',l)}}),
  b(t('close'),()=>{}));m.showModal()}

function play(i){const tr=byId.get(i);if(!tr)return;cur=i;URL.revokeObjectURL(url);url=URL.createObjectURL(tr.blob);au.src=url;au.play().catch(()=>au.addEventListener('canplay',()=>au.play().catch(()=>{}),{once:true}));
 nowUI();
 if('mediaSession'in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:tr.title,artist:tr.artist,artwork:tr.cover?[{src:tr.coverURL||(tr.coverURL=URL.createObjectURL(tr.cover))}]:[]});
 markCur()}
function nowUI(){const k=byId.get(cur);$('now').replaceChildren(...(k?[el('b',{textContent:k.title}),el('small',{textContent:k.artist})]:[el('b',{textContent:t('idle')})]))}
function step(d,auto){let q=queue.filter(i=>byId.has(i));if(!q.length)return;let n=q.indexOf(cur)+d;
 if(shuffle&&q.length>1){do n=Math.floor(Math.random()*q.length);while(q[n]===cur)}
 else if(auto&&repeat==='off'&&n>=q.length)return;
 const nx=q[(n+q.length)%q.length];if(auto&&nx===cur&&au.src){restart();return}
 play(nx)}
function restart(){au.currentTime=0;au.play().catch(()=>{})}
au.onended=()=>{if(repeat==='one')restart();else step(1,true)};
au.onplay=au.onpause=()=>{$('play').classList.toggle('pl',!au.paused);b_.classList.toggle('playing',!au.paused)};
const fmt=s=>isFinite(s)?(s/60|0)+':'+String(s%60|0).padStart(2,'0'):'0:00';
au.ontimeupdate=()=>{if(document.hidden)return;$('seek').value=au.currentTime/au.duration*100||0;$('t1').textContent=fmt(au.currentTime);$('t2').textContent=fmt(au.duration)};
$('seek').oninput=e=>{if(au.duration)au.currentTime=e.target.value/100*au.duration};
$('play').onclick=()=>{if(!cur){queue=shown().map(t=>t.id);if(queue[0])play(queue[0])}else au.paused?au.play():au.pause()};
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
$('shuf').onclick=e=>{shuffle=!shuffle;e.currentTarget.classList.toggle('on-ctl',shuffle);e.currentTarget.style.opacity=shuffle?1:.4};$('shuf').style.opacity=.4;
const repUI=()=>{au.loop=repeat==='one';$('rep').dataset.m=repeat;$('rep').style.opacity=repeat==='off'?.4:1};
$('rep').onclick=()=>{repeat={all:'one',one:'off',off:'all'}[repeat];localStorage.repeat=repeat;repUI()};
if('mediaSession'in navigator)for(const[a,f]of Object.entries({play:()=>au.play(),pause:()=>au.pause(),nexttrack:()=>step(1),previoustrack:()=>step(-1)}))navigator.mediaSession.setActionHandler(a,f);

async function save(blob,title,artist,cover){await put('tracks',{id:id(),blob,title,artist,cover,added:Date.now()});navigator.storage?.persist?.();await load()}
async function grab(u,on){const full=new URL(u,'https://www.tikwm.com'),tries=[full.href];
 if(full.hostname.endsWith('tikwm.com'))tries.push('tikwm'+full.pathname+full.search);
 for(const x of tries)try{const r=await fetch(x,{referrerPolicy:'no-referrer'});if(!r.ok)continue;
  const len=+r.headers.get('content-length')||0,type=r.headers.get('content-type')||'',rd=on&&r.body?.getReader();let b;
  if(rd){const ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;on(len?Math.min(n/len,1):null)}b=new Blob(ch,{type})}else b=await r.blob();
  if(b.size>1000&&!/text|json/.test(b.type))return b}catch{}
 throw Error()}
async function info(link){let why='';
 for(let n=0;n<4;n++){
  const body=new URLSearchParams({url:link});
  const r=await fetch(n%2?'tikwm/api/':'https://www.tikwm.com/api/',{method:'POST',body,referrerPolicy:'no-referrer'}).catch(()=>null);
  const tx=r?await r.text():'';
  try{const j=JSON.parse(tx);if(j.data)return j;why=j.msg}catch{why=t('badResp')+' ('+(r?r.status:t('noConn'))+')'}
  await new Promise(ok=>setTimeout(ok,1500))}
 throw Error(why)}
const CIR=2*Math.PI*26;
function ring(p,txt){const g=$('prog');g.hidden=false;g.classList.toggle('spin',p==null);
 $('fg').style.strokeDashoffset=CIR*(1-(p==null?.25:p));$('pct').textContent=p==null?'':Math.round(p*100)+'%';$('pmsg').textContent=txt}
let busy=false;
async function fromLink(text){
 const link=(text.match(/https?:\/\/\S*tiktok\.com\/\S+/)||[])[0];
 if(!link)return say(t('noLink'));
 if(busy)return;busy=true;$('add').disabled=true;say('');ring(null,t('fetching'));
 try{const j=await info(link),d=j.data;
  if(!d)throw Error(j.msg);
  let blob;for(const u of [d.play,d.music]){if(!u)continue;try{ring(0,t('downloading'));blob=await grab(u,p=>ring(p,t('downloading')));break}catch{}}
  if(!blob)throw Error(t('cantDl'));
  ring(1,t('saving'));
  let cover;try{cover=await grab(d.cover)}catch{}
  await save(blob,d.title||t('clip'),d.author?.nickname||'TikTok',cover);
  $('link').value='';ring(1,t('done'));say(t('saved'),1);setTimeout(()=>$('prog').hidden=true,1500);
 }catch(e){$('prog').hidden=true;$('link').value=link;say(t('failed')+': '+(e.message||t('checkNet'))+'. '+t('retry'))}
 busy=false;$('add').disabled=false}
async function files(list){for(const f of list)await save(f,f.name.replace(/\.\w+$/,''),t('device'));say(t('added'),1)}
$('add').onclick=()=>fromLink($('link').value);
$('pick').onclick=()=>$('file').click();$('file').onchange=e=>files([...e.target.files]);
{let qt;$('q').oninput=()=>{clearTimeout(qt);qt=setTimeout(render,120)}}

(async()=>{
 repeat=localStorage.repeat||'all';repUI();
 if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
 const o=indexedDB.open('sawti',1);o.onupgradeneeded=()=>{o.result.createObjectStore('tracks',{keyPath:'id'});o.result.createObjectStore('lists',{keyPath:'id'})};
 db=await req(o);await load();
 if(location.search.includes('shared')){history.replaceState(null,'','./');
  const box=await caches.open('inbox'),got=[];let text='';
  for(const k of await box.keys()){const r=await box.match(k);
   if(k.url.endsWith('/text'))text=await r.text();else got.push(new File([await r.blob()],decodeURIComponent(r.headers.get('x-name')),{type:r.headers.get('content-type')}));
   await box.delete(k)}
  if(got.length)files(got);else fromLink(text)}
})();

$('fav').onclick=async()=>{if(!cur)return;await favPut(cur);await load()};
$('more').onclick=()=>{const k=byId.get(cur);if(k)menu(k)};
// tap anywhere outside the menu (on the dark backdrop) closes it
$('menu').addEventListener('click',e=>{const m=e.currentTarget,r=m.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)m.close()});
