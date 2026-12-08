const bar=$('bar'),b=document.body,root=document.documentElement,navEl=document.querySelector('nav');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const IC={home:'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',lib:'M12 3v10.55A4 4 0 1 0 14 17V7h4V3z',search:'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
set:'M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z'};
document.querySelectorAll('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="${IC[e.dataset.ic]}"/></svg>`));
let pg='home',pgRaf=0;const pill=$('pill'),spring='cubic-bezier(.34,1.3,.64,1)';
// The nav pill + highlight update first (so its animation starts on a clean frame);
// the heavy part (swapping the page content) runs two frames later.
function page(p){pg=p;
 $('title').textContent=t({home:'hHome',lib:'hLib',search:'hSearch',settings:'hSet'}[p]);
 document.querySelectorAll('nav button,#sbtn').forEach(x=>x.classList.toggle('on',x.dataset.p===p));
 const n=['home','lib','settings'].indexOf(p);pill.style.setProperty('--n',Math.max(n,0));navEl.classList.toggle('x',n<0);
 cancelAnimationFrame(pgRaf);
 pgRaf=requestAnimationFrame(()=>pgRaf=requestAnimationFrame(()=>{b.dataset.p=p;if(p!=='search'&&$('q').value){$('q').value='';render()}enter()}))}
// replay the entrance animation of everything visible on the current page
function enter(){const els=[...document.querySelectorAll('header,body>.row,#tabs,#q,#settings>*')].filter(e=>e.offsetParent);
 els.forEach((e,i)=>{e.classList.remove('in');e.style.setProperty('--d',i*55)});const l=$('list');l.classList.remove('anim');void b.offsetWidth;
 els.forEach(e=>e.classList.add('in'));l.classList.add('anim')}
// tapping the tab you are already on: only a little press animation, no reload of the page
function bump(x){if(reduce.matches)return;const s=x.querySelector('svg'),o={duration:520,easing:spring,composite:'add'};
 (s||x).animate([{transform:'scale(1)'},{transform:'scale(.74)',offset:.3},{transform:'scale(1.2)',offset:.65},{transform:'scale(1)'}],o);
 if(x.id==='gear'&&s)s.animate([{transform:'rotate(0)'},{transform:'rotate(90deg)'}],{duration:520,easing:spring,composite:'add'})}
document.querySelectorAll('button[data-p]').forEach(x=>x.onclick=()=>x.dataset.p===pg?bump(x):page(x.dataset.p));
// language buttons: one set in Settings, one in the welcome screen (generated from LANGS in langs.js)
for(const box of [$('langs'),$('obLangs')])for(const L of LANGS){const x=el('button',{className:'chip',textContent:L.n,lang:L.h||L.c,onclick:()=>setLang(L.c)});x.dataset.lang=L.c;box.append(x)}
function setLang(l){if(!T[l])l='en';lang=localStorage.lang=l;const d=document.documentElement;d.lang=(LANGS.find(x=>x.c===l)||{}).h||l;d.dir=RTL.includes(l)?'rtl':'ltr';document.title=t('app');
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
 document.querySelectorAll('[data-lang]').forEach(e=>e.classList.toggle('on',e.dataset.lang===l));
 page(pg);render();nowUI();devRefresh()}
// ---- themes: colour templates only (the colours themselves live in style3.css) ----
const THEMES=['classic','ocean','emerald','violet','rose','gold','crimson','mono'];
function setTheme(id){if(!THEMES.includes(id))id='mono';root.dataset.theme=id;try{localStorage.theme=id}catch{}
 document.querySelectorAll('.th').forEach(x=>{const on=x.dataset.theme===id;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})}
for(const box of [$('themes'),$('obThemes')])THEMES.forEach((id,k)=>{const x=el('button',{className:'th',innerHTML:'<span class="pv"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d2"></i></span><span class="nm" data-t="th_'+id+'"></span><svg class="ck" viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',onclick:()=>{setTheme(id);applyIcon(THEME_ICON[id],true)}});
 x.dataset.theme=id;x.style.setProperty('--k',k);box.append(x)});
setTheme(root.dataset.theme);
// ---- app icons: logo colours (drawn as SVG, so no image files are needed) ----
const ICONS=[
 {id:'orange',a:'#ff6a1a',b:'#ff6a1a',c:'#ffffff',d:'#ffffff',t:'rgb(153,64,16)'},
 {id:'purple',a:'#2a1250',b:'#07020f',c:'#d2b0ff',d:'#8a4dff',t:'rgb(75,38,130)'},
 {id:'pink',a:'#38091f',b:'#0b0207',c:'#ff9cc2',d:'#ff3f84',t:'rgb(122,26,66)'},
 {id:'mono',a:'#1c1c1e',b:'#000000',c:'#ffffff',d:'#bdbdc2',t:'rgb(58,58,58)'},
 {id:'light',a:'#fafafc',b:'#d9d9df',c:'#2a2a30',d:'#000000',t:'rgb(90,90,98)'},
 {id:'blue',a:'#2f8cff',b:'#5b3df5',c:'#ffffff',d:'#ffffff',t:'rgb(42,63,156)'},
 {id:'green',a:'#0a3322',b:'#010806',c:'#6ff5bb',d:'#1fb878',t:'rgb(20,90,61)'},
 {id:'red',a:'#3a0808',b:'#0a0101',c:'#ff9d9d',d:'#ff3b3b',t:'rgb(110,20,20)'},
 {id:'gold',a:'#2a1c04',b:'#000000',c:'#ffdb7a',d:'#ff9f1a',t:'rgb(122,82,16)'}];
// iPhone-style continuous corner (superellipse)
const SQ=(()=>{const p=[];for(let k=0;k<160;k++){const a=k/160*2*Math.PI,c=Math.cos(a),s=Math.sin(a);
 p.push((256+256*Math.sign(c)*Math.abs(c)**.4).toFixed(1)+' '+(256+256*Math.sign(s)*Math.abs(s)**.4).toFixed(1))}return'M'+p.join('L')+'Z'})();
// each theme has a matching icon (picking a theme switches the icon too; you can still change the icon on its own afterwards)
const THEME_ICON={classic:'orange',ocean:'blue',emerald:'green',violet:'purple',rose:'pink',gold:'gold',crimson:'red',mono:'mono'};
const BARS=[[115,92],[162,174],[209,288],[256,215],[303,317],[350,154],[397,82]];
const iconSVG=(o,round=true)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>'
 +'<linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+o.a+'"/><stop offset="1" stop-color="'+o.b+'"/></linearGradient>'
 +'<linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+o.c+'"/><stop offset="1" stop-color="'+o.d+'"/></linearGradient></defs>'
 +(round?'<path d="'+SQ+'" fill="url(#a)"/>':'<rect width="512" height="512" fill="url(#a)"/>')
 +'<g fill="url(#b)">'+BARS.map(([x,h])=>'<rect x="'+(x-14)+'" y="'+(256-h/2)+'" width="28" height="'+h+'" rx="14"/>').join('')+'</g></svg>';
const svgURL=s=>'data:image/svg+xml,'+encodeURIComponent(s);
const icPNG=(svg,px)=>new Promise(ok=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=px;c.getContext('2d').drawImage(i,0,0,px,px);ok(c.toDataURL('image/png'))};i.onerror=()=>ok('');i.src=svgURL(svg)});
let IC_CUR=ICONS[0],ICON_URL='icon-192.png',ART_URL='icon-square-512.png';
function applyIcon(id,save){const o=ICONS.find(x=>x.id===id)||ICONS[0];IC_CUR=o;ICON_URL=svgURL(iconSVG(o,false));ART_URL=svgURL(iconSVG(o,false));
 if(save)try{localStorage.icon=o.id}catch{}
 document.querySelectorAll('[data-logo]').forEach(i=>i.src=ICON_URL);
 const k=byId.get(cur);if(!k||!k.cover){$('art').src=ART_URL;if(k)root.style.setProperty('--cover',o.t)}
 document.querySelectorAll('#icons .ic').forEach(x=>{const on=x.dataset.ic===o.id;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 if(save||o.id!=='orange')(window.requestIdleCallback||setTimeout)(async()=>{ // browser tab / share-to-home icons need PNG
  const f=await icPNG(iconSVG(o),64),a=await icPNG(iconSVG(o,false),180);
  if(f)document.querySelector('link[rel=icon]').href=f;if(a)document.querySelector('link[rel=apple-touch-icon]').href=a})}
{const box=$('icons');ICONS.forEach((o,k)=>{const x=el('button',{className:'ic',onclick:()=>applyIcon(o.id,true)},
  el('img',{src:svgURL(iconSVG(o)),alt:'',draggable:false}),el('span',{className:'nm'}),SV(P.chk,'ck'));
 x.dataset.ic=o.id;x.querySelector('.nm').dataset.t='ic_'+o.id;x.style.setProperty('--k',k);box.append(x)})}
{let s;try{s=localStorage.icon}catch{}applyIcon(s)}

// ---- connected audio device: name under the controls (like the system player) ----
// A web app cannot read the Bluetooth name on its own. Chrome only shows device names after the microphone
// permission was granted once (used only to read the names, nothing is recorded). Names can also be typed in by hand.
const devB=$('dev'),devN=$('devn'),devI=$('devi');
const HEAD='<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="7" rx="1.6"/><rect x="16.5" y="14" width="4" height="7" rx="1.6"/>',
 PHONE='<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>';
const PHONE_LABEL=/^(default|communications|speakerphone|speaker|telephone earpiece|headset earpiece|earpiece|microphone|built-?in.*)$/i;
let btName='';try{btName=localStorage.btName||''}catch{}
async function devRefresh(){let name='',ask=false;
 try{const ds=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.label&&/^audio(in|out)put$/.test(d.kind));
  if(!ds.length)ask=true;
  else{const l=ds.map(d=>d.label.replace(/^(default|communications)\s*-\s*/i,'').trim()).find(x=>x&&!PHONE_LABEL.test(x));
   if(l)name=/^bluetooth/i.test(l)&&btName?btName:l}}
 catch{ask=true}
 devB.classList.toggle('ask',ask);
 devI.innerHTML=name||ask?HEAD:PHONE;
 devN.textContent=ask?t('devAsk'):name||t('devSpk')}
async function devDetect(){try{(await navigator.mediaDevices.getUserMedia({audio:true})).getTracks().forEach(x=>x.stop())}catch{}devRefresh()}
devB.onclick=()=>{const m=$('menu'),bt=(text,fn)=>el('button',{textContent:text,onclick:async()=>{m.close();await fn()}});
 m.replaceChildren(bt(t('devDetect'),devDetect),
  bt(t('devSet'),()=>{const n=prompt(t('devName'),btName);if(n!=null){btName=n.trim();try{localStorage.btName=btName}catch{}devRefresh()}}),
  bt(t('close'),()=>{}));m.showModal()};
try{navigator.mediaDevices.addEventListener('devicechange',devRefresh)}catch{}
setLang(lang);

// ---- full player: iOS-style sheet (transform + opacity only, so it stays smooth) ----
let closing=false;
function full(on){const isFull=bar.classList.contains('full');
 if(on){if(isFull||closing)return;bar.style.transform='';bar.style.transition='';
  if(reduce.matches)return bar.classList.add('full');
  bar.classList.add('full','opening');setTimeout(()=>bar.classList.remove('opening'),600);return}
 if(!isFull||closing)return;
 const done=()=>{bar.classList.remove('full');bar.style.transition=bar.style.transform='';closing=false;
  bar.classList.add('back');setTimeout(()=>bar.classList.remove('back'),500)};
 if(reduce.matches)return done();
 closing=true;bar.classList.remove('opening');bar.style.transition='transform .45s cubic-bezier(.32,.72,0,1)';
 void bar.offsetWidth;bar.style.transform='translateY(100%)';setTimeout(done,430)}
$('now').onclick=$('art').onclick=()=>{full(true);kickSeek();devRefresh()};$('down').onclick=()=>full(false);
// drag the sheet down with a finger to close it (from anywhere on the player, except the seek bar and the buttons)
$('art').draggable=false;$('art').addEventListener('dragstart',e=>e.preventDefault());
{let sy=0,dy=0,t0=0,on=0,pid=0;// on: 0 idle, 1 pressed, 2 dragging
 bar.addEventListener('pointerdown',e=>{if(!bar.classList.contains('full')||closing||e.target.closest('#seek,#ctl'))return;on=1;sy=e.clientY;dy=0;pid=e.pointerId});
 bar.addEventListener('pointermove',e=>{if(!on||e.pointerId!==pid)return;
  if(on===1){if(e.clientY-sy<8)return;on=2;t0=performance.now();bar.classList.remove('opening');bar.style.transition='none';try{bar.setPointerCapture(pid)}catch{}}
  dy=Math.max(0,e.clientY-sy);bar.style.transform=`translateY(${dy}px)`});
 const end=()=>{const was=on;on=0;if(was!==2)return;const v=dy/(performance.now()-t0||1);
  if(dy>140||(v>.6&&dy>40)){bar.style.transition='transform .35s cubic-bezier(.32,.72,0,1)';closing=true;bar.style.transform='translateY(100%)';
   setTimeout(()=>{bar.classList.remove('full');bar.style.transition=bar.style.transform='';closing=false;bar.classList.add('back');setTimeout(()=>bar.classList.remove('back'),500)},340)}
  else{bar.style.transition='transform .5s cubic-bezier(.34,1.3,.64,1)';bar.style.transform=''}};
 bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end)}

// ---- cover art: pop-in + adaptive tint (the tint is mixed with the theme colour in style3.css) ----
au.addEventListener('loadstart',()=>{const k=byId.get(cur);if(!k)return;
 const src=k.cover?(k.coverURL||=URL.createObjectURL(k.cover)):ART_URL;$('art').src=src;
 $('art').classList.remove('swap');void $('art').offsetWidth;$('art').classList.add('swap');
 if(!k.cover){root.style.setProperty('--cover',IC_CUR.t);return}
 const i=new Image();i.onload=()=>{const c=document.createElement('canvas').getContext('2d');c.drawImage(i,0,0,1,1);
  const[r,g,l]=c.getImageData(0,0,1,1).data;root.style.setProperty('--cover',`rgb(${r*.6|0},${g*.6|0},${l*.6|0})`)};i.src=src});

// ---- seek bar: smooth fill (60fps while the full player is open) ----
const sk=$('seek');let drag=false;
const fillSeek=()=>sk.style.setProperty('--p',(sk.value-sk.min)/(sk.max-sk.min));
sk.addEventListener('input',fillSeek);au.addEventListener('timeupdate',fillSeek);au.addEventListener('loadstart',()=>setTimeout(fillSeek));
sk.addEventListener('pointerdown',()=>drag=true);addEventListener('pointerup',()=>drag=false);addEventListener('pointercancel',()=>drag=false);
// the 60fps seek-bar loop only runs while the full player is open AND playing (no idle work)
let seekRaf=0;
function seekTick(){if(au.paused||!bar.classList.contains('full')){seekRaf=0;return}
 if(!drag&&au.duration){sk.value=au.currentTime/au.duration*100;fillSeek()}seekRaf=requestAnimationFrame(seekTick)}
function kickSeek(){if(!seekRaf&&!au.paused&&bar.classList.contains('full'))seekRaf=requestAnimationFrame(seekTick)}
au.addEventListener('playing',kickSeek);

// ---- status message: re-play the entrance every time the text changes ----
new MutationObserver(()=>{const m=$('msg');m.classList.remove('flash');void m.offsetWidth;m.classList.add('flash')}).observe($('msg'),{childList:true,characterData:true,subtree:true});

// launch animation only plays once
setTimeout(()=>root.classList.add('ready'),1800);

// ---- keep playing when the app goes to the background ----
// Some browsers pause the <audio> the moment the page is hidden; resume if that pause was not the user's.
let hiddenAt=-1e9,resumes=0;
// Only a pause that happens the instant the page is hidden is the browser's own; resume that ONE time.
// A later pause (TikTok / another app taking the audio) is left alone so the two apps never fight over the sound.
const quickResume=()=>{if(document.hidden&&au.paused&&!au.ended&&resumes<1&&performance.now()-hiddenAt<400){resumes++;au.play().catch(()=>{})}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=performance.now();resumes=0;if(!au.paused)setTimeout(quickResume,150)}});
au.addEventListener('pause',()=>{quickResume();
 if('mediaSession'in navigator)navigator.mediaSession.playbackState='paused'});
au.addEventListener('play',()=>{if('mediaSession'in navigator)navigator.mediaSession.playbackState='playing'});
if('mediaSession'in navigator)try{navigator.mediaSession.setActionHandler('seekto',e=>{if(e.seekTime!=null)au.currentTime=e.seekTime})}catch{}

// ---- tab bar: press & hold the pill, drag it between tabs, release to settle (iOS style) ----
// The pill is driven by small spring simulations, updated on every display frame (60/90/120Hz).
{const tabs=[...navEl.querySelectorAll('button')],names=['home','lib','settings'];
 const S={n:{x:0,v:0},sx:{x:1,v:0},sy:{x:1,v:0}},T={n:0,sx:1,sy:1};
 let down=false,drag=false,held=false,x0=0,last=-1,pid=0,sup=false,raf=0,tm=0,L=0,W=1,rtl=false;
 const spr=(s,t,k,z,dt)=>{const a=k*(t-s.x)-2*z*Math.sqrt(k)*s.v;s.v+=a*dt;s.x+=s.v*dt};
 const put=()=>{pill.style.setProperty('--n',S.n.x.toFixed(4));pill.style.setProperty('--sx',S.sx.x.toFixed(4));pill.style.setProperty('--sy',S.sy.x.toFixed(4))};
 function frame(now){const dt=Math.min((now-tm)/1000,1/30);tm=now;
  for(let i=0;i<3;i++){const h=dt/3;spr(S.n,T.n,drag?1400:340,drag?1:.64,h);spr(S.sx,T.sx,520,.62,h);spr(S.sy,T.sy,520,.62,h)}
  put();
  const rest=['n','sx','sy'].every(k=>Math.abs(S[k].x-T[k])<.0006&&Math.abs(S[k].v)<.012);
  if(rest&&!down){S.n.x=T.n;S.sx.x=T.sx;S.sy.x=T.sy;put();navEl.classList.remove('js');raf=0;return}
  raf=requestAnimationFrame(frame)}
 const kick=()=>{if(raf)return;tm=performance.now();navEl.classList.add('js');raf=requestAnimationFrame(frame)};
 const sync=()=>{const r=navEl.getBoundingClientRect();L=r.left;W=(r.width-10)/3;rtl=getComputedStyle(navEl).direction==='rtl';
  if(!raf){const n=Math.max(0,names.indexOf(pg));S.n.x=T.n=n;S.n.v=0;S.sx.x=S.sy.x=T.sx=T.sy=1;S.sx.v=S.sy.v=0}};
 const nAt=x=>{const c=(x-L-5)/W;return Math.max(0,Math.min(2,rtl?2.5-c:c-.5))};
 navEl.addEventListener('pointerdown',e=>{if(navEl.classList.contains('x'))return;sync();down=true;drag=false;held=false;x0=e.clientX;pid=e.pointerId;
  if(e.target.closest('button.on')){held=true;navEl.classList.add('hold');T.sx=1.14;T.sy=1.1;kick()}});
 navEl.addEventListener('pointermove',e=>{if(!down)return;
  if(!drag&&Math.abs(e.clientX-x0)>6){drag=true;held=true;navEl.classList.add('hold');T.sx=1.14;T.sy=1.1;kick();try{navEl.setPointerCapture(pid)}catch{}}
  if(!drag)return;T.n=nAt(e.clientX);const i=Math.round(T.n);
  if(i!==last){last=i;tabs.forEach((x,k)=>x.classList.toggle('pv',k===i));navigator.vibrate?.(5)}});
 const end=()=>{if(!down)return;down=false;const was=drag;drag=false;last=-1;
  navEl.classList.remove('hold');tabs.forEach(x=>x.classList.remove('pv'));T.sx=T.sy=1;
  if(!was&&!held)return;
  if(was){sup=true;setTimeout(()=>sup=false,60);const p=names[Math.round(T.n)];T.n=Math.round(T.n);if(p!==pg)page(p)}else T.n=Math.max(0,names.indexOf(pg));
  kick()};
 navEl.addEventListener('pointerup',end);navEl.addEventListener('pointercancel',end);
 navEl.addEventListener('click',e=>{if(sup){e.stopPropagation();e.preventDefault()}},true)}

// ---- first-run welcome: features -> features -> features -> theme -> language -> start ----
{const ob=$('ob'),steps=[...ob.querySelectorAll('.ob-step')],dots=$('obDots'),nx=$('obNext'),bk=$('obBack');
 let i=0,seen;try{seen=localStorage.onboarded}catch{seen='1'}
 if(!seen){
  steps.forEach(()=>dots.append(el('i')));
  const go=n=>{const d=n<i?-1:1,last=n===steps.length-1;i=n;
   ob.style.setProperty('--od',d);
   steps.forEach((x,k)=>{x.hidden=k!==i;x.classList.remove('show');if(k===i){void x.offsetWidth;x.classList.add('show')}});
   [...dots.children].forEach((x,k)=>x.classList.toggle('on',k===i));
   bk.style.visibility=i?'visible':'hidden';
   nx.dataset.t=last?'obStart':'obNext';nx.textContent=t(nx.dataset.t);
   ob.querySelector('.ob-main').scrollTop=0};
  const finish=()=>{try{localStorage.onboarded='1'}catch{}
   ob.classList.add('out');b.classList.remove('ob-on');
   setTimeout(()=>{ob.hidden=true;ob.classList.remove('out');page('home')},reduce.matches?0:450)};
  nx.onclick=()=>i<steps.length-1?go(i+1):finish();
  bk.onclick=()=>i&&go(i-1);
  ob.hidden=false;b.classList.add('ob-on');go(0)}}
