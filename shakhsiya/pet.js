// الشخصية الكرتونية: تتمشى بروحها أسفل الصفحة، وتروح توقف عند البطاقة التي يضغطها الزائر. الزائر لا يتحكم فيها.
// داخل الألعاب (data-stand) تقف صغيرة في الزاوية، ولا تمنع الضغط على أزرار اللعبة.
// لإزالتها من صفحة احذف سطر pet.js منها.
(()=>{
const STAND=document.currentScript?.hasAttribute('data-stand'),SS0=innerWidth<600?84:+document.currentScript?.dataset.size||84;
const K='#2b1c14',H='#f6eedd',HS='#dccdae',S='#efbd94',SS='#dc9d73',C='#c9a272',CS='#a98150';
const head=m=>`<g stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M4 -98C62 -98 88 -52 85 4C83 54 72 88 44 110H-46C-76 88 -88 50 -86 2C-88 -54 -58 -98 4 -98Z" fill="${H}"/>
<path d="M2 -62C40 -62 58 -30 57 10C55 48 30 74 2 74C-28 74 -54 48 -56 10C-58 -30 -38 -62 2 -62Z" fill="${S}"/>
<path d="M-40 -42C-18 -66 24 -68 44 -40C24 -54 -14 -54 -40 -42Z" fill="${K}" stroke="none"/>
<path d="M-72 42C-52 84 -24 92 2 92C32 92 54 78 70 40C82 78 76 112 50 126C10 142 -44 134 -66 112C-80 96 -80 66 -72 42Z" fill="${H}"/>
<path d="M-58 74C-30 108 24 112 60 82M-50 100C-20 122 22 124 50 108M-70 -40C-76 -10 -74 14 -68 34M60 -60C72 -38 74 -14 72 10" fill="none" stroke="${HS}" stroke-width="5"/>
<g fill="#ee8d76" stroke="none" opacity=".55"><ellipse cx="-34" cy="28" rx="11" ry="7"/><ellipse cx="37" cy="28" rx="11" ry="7"/></g>
<path d="M-1 10C-5 20 -7 26 0 28" fill="none" stroke="${SS}"/>
${m==='sleep'?`<path d="M-12 50Q2 58 15 48" fill="none" stroke="#9c3b33" stroke-width="5"/>
<path d="M-84 -18L-52 -14M84 -18L56 -14" stroke-width="7"/><path d="M-52 -20C-30 -32 -12 -24 2 -16C16 -24 36 -32 56 -20C64 0 52 24 30 22C14 20 10 8 2 8C-6 8 -10 20 -26 22C-50 24 -60 0 -52 -20Z" fill="#3a3f9e"/>
<path d="M-40 -2Q-27 10 -14 -2M-36 4L-40 11M-27 7V14M-18 4L-14 11M18 -2Q31 10 44 -2M22 4L18 11M31 7V14M40 4L44 11" fill="none" stroke="#fff" stroke-width="3.500"/>`
:`<path d="M-44 -20C-36 -32 -22 -32 -12 -24M16 -24C26 -32 40 -32 48 -20" fill="none" stroke-width="8"/>
<g stroke-width="3"><path d="M-42 2C-36 -12 -18 -12 -12 2C-18 12 -36 12 -42 2Z" fill="#fff"/><path d="M16 2C22 -12 40 -12 46 2C40 12 22 12 16 2Z" fill="#fff"/></g>
<g fill="#5a341d" stroke="none" ${m==='work'?'transform="translate(0 3)"':''}><circle cx="-27" cy="0" r="8.500"/><circle cx="31" cy="0" r="8.500"/><circle cx="-27" cy="0" r="4.500" fill="${K}"/><circle cx="31" cy="0" r="4.500" fill="${K}"/><circle cx="-24" cy="-3" r="2.500" fill="#fff"/><circle cx="34" cy="-3" r="2.500" fill="#fff"/></g>
<path d="M-43 0C-36 -14 -18 -14 -11 1M-43 0L-50 -6M15 1C22 -14 40 -14 47 0M47 0L54 -6" fill="none" stroke-width="5"/>
<g class="lid"><path d="M-44 2C-36 -14 -18 -14 -10 2C-18 14 -36 14 -44 2ZM14 2C22 -14 40 -14 48 2C40 14 22 14 14 2Z" fill="${S}" stroke="${S}"/><path d="M-43 3Q-27 13 -11 3M15 3Q31 13 47 3" fill="none"/></g>
<g class="mo"><path d="M-22 40C-8 46 12 46 27 38C22 60 -12 64 -22 40Z" fill="#c9473f"/><path d="M-15 43C-4 47 10 47 20 42C16 50 -8 52 -15 43Z" fill="#fff" stroke="none"/></g>`}</g>`;

const arm=(c,x)=>`<g class="${c}"><path d="M${x} -96L${x*1.35} -52" stroke="${K}" stroke-width="21" stroke-linecap="round"/><path d="M${x} -96L${x*1.35} -52" stroke="${C}" stroke-width="15" stroke-linecap="round"/><circle cx="${x*1.4}" cy="-44" r="8" fill="${S}" stroke="${K}" stroke-width="3"/>${c==='a2'?`<g class="ph"><rect x="32" y="-42" width="17" height="29" rx="3" fill="#222" stroke="${K}" stroke-width="2"/></g>`:''}</g>`;
const leg=(c,x)=>`<g class="${c}"><path d="M${x-9} -54H${x+9}V-10H${x-9}Z" fill="#3b4a6b" stroke="${K}" stroke-width="3"/><path d="M${x-12} 0C${x-13} -12 ${x-6} -14 ${x+4} -13C${x+14} -12 ${x+17} -6 ${x+16} 0Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`;
const hw=head('hi');
const her=`<ellipse cx="0" cy="1" rx="40" ry="7" opacity=".22"/>${leg('l1',-13)}${leg('l2',13)}<g class="bd">${arm('a1',-29)}<g stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M-27 -108C-40 -84 -45 -54 -43 -30H43C45 -54 40 -84 27 -108Z" fill="${C}"/><path d="M-15 -108L0 -72L15 -108Z" fill="${H}"/><path d="M0 -72V-30M-27 -104L-22 -84L-14 -88L0 -72L14 -88L22 -84L27 -104" fill="none"/></g>${arm('a2',29)}<g transform="translate(0 -152) scale(.54)">${hw}</g></g><g class="nt" fill="#fff3b0" stroke="${K}" stroke-width="1" font-size="30" font-family="sans-serif"><text x="-78" y="-170">♪</text><text x="60" y="-180">♫</text><text x="-62" y="-120">♫</text></g>`;

const Z=innerWidth<600?96:150;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const box=document.createElement('div');box.setAttribute('aria-hidden','true');
box.style.cssText=`position:fixed;left:0;bottom:0;width:${Z}px;height:${Math.round(Z*1.133)}px;z-index:4;pointer-events:none;will-change:transform;user-select:none;-webkit-user-select:none`;
box.innerHTML=`<svg viewBox="-95 -222 190 226" width="${Z}" height="${Math.round(Z*1.133)}" style="display:block;overflow:visible"><g class="up" style="pointer-events:none">${her}</g>
<g class="tag" transform="translate(${STAND?-60:60} -28)"><path d="M0 -17V-27" stroke="${K}" stroke-width="3"/><circle cy="-28" r="3.500" fill="#ffc83d" stroke="${K}" stroke-width="2"/><rect x="-38" y="-18" width="76" height="37" rx="9" fill="#fff" stroke="${K}" stroke-width="3.500"/><text y="9" font-size="27" font-weight="800" font-family="Cairo,Tajawal,system-ui,sans-serif" text-anchor="middle" direction="rtl" fill="#1f4aa8">لؤلؤة</text></g>
<g class="ly" transform="translate(-112 -210) scale(.6)" style="display:none;pointer-events:none"><path d="M14 352C6 330 18 312 46 312H170C196 312 200 336 192 352Z" fill="#fff" stroke="${K}" stroke-width="5"/><g transform="translate(112 246) rotate(-78)">${head('sleep')}</g><g stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M178 352C168 300 180 254 216 244C290 226 356 276 364 352Z" fill="#c9d05c"/><path d="M178 352C168 300 180 254 216 244C232 240 240 246 234 258C216 286 214 322 220 352Z" fill="#fff8e6"/></g><g fill="#1f4aa8" font-weight="700" font-family="sans-serif"><text class="z" x="176" y="170" font-size="40">z</text><text class="z" x="176" y="170" font-size="52">z</text></g></g></svg>`;
if(STAND){box.style.left='auto';box.style.right='0';box.style.zIndex=9999;box.style.width=SS0+'px';box.style.height=Math.round(SS0*1.133)+'px';const v=box.querySelector('svg');v.setAttribute('width',SS0);v.setAttribute('height',Math.round(SS0*1.133));box.querySelectorAll('.up,.ly').forEach(e=>e.style.pointerEvents='none')}
document.body.append(box);{const s=document.createElement('style');s.textContent='@media print{.petx{display:none!important}}';document.head.append(s);box.className='petx'}
const bub=document.createElement('div');let quiet=0;
const q=c=>box.querySelector(c),vis=(e,v)=>{e.style.display=v?'':'none'},up=q('.up'),ly=q('.ly'),tag=q('.tag'),P={a1:q('.a1'),a2:q('.a2'),l1:q('.l1'),l2:q('.l2'),bd:q('.bd'),ph:q('.ph'),nt:q('.nt'),mo:q('.mo')},lids=box.querySelectorAll('.lid'),notes=[...P.nt.children],zs=box.querySelectorAll('.z');
const rot=(e,a,x,y)=>e.setAttribute('transform',`rotate(${a.toFixed(1)} ${x} ${y})`),W=()=>document.documentElement.clientWidth;
let y=0,gy=0,fast=1,done=null,x=Math.min(W()-Z,40),goal=null,mode='wave',until=performance.now()+2800,last=0,touch=performance.now(),face=1,hop=-1e4;
const set=(m,ms)=>{mode=m;goal=null;fast=1;until=performance.now()+(ms||0);vis(up,m!=='sleep');vis(ly,m==='sleep');vis(tag,m!=='sleep')};
const walk=()=>{goal=Math.random()*Math.max(0,W()-Z);gy=0;face=goal<x?-1:1;mode='walk'};
function draw(t){const s=Math.sin(t/115),m=mode;let a1=0,a2=0,l=0,bx=0,by=Math.sin(t/600)*1.5,br=0;
 if(m==='walk'){l=24*s;a1=-24*s;a2=24*s;by=-3*Math.abs(s);br=2*s}if(m==='wave')a2=-145+20*Math.sin(t/90);
 if(m==='dance'){a1=134+16*s;a2=-134+16*s;l=12*s;bx=5*s;by=-5*Math.abs(s);br=5*s}if(m==='selfie'){a2=-118;br=-4}if(m==='talk'){a1=14+10*Math.sin(t/420);a2=-30+16*Math.sin(t/520);br=1.5*Math.sin(t/700)}
 const mk=m==='talk'?.55+.75*Math.abs(Math.sin(t/95)*Math.sin(t/260)):1;P.mo.setAttribute('transform',`translate(0 ${(40-40*mk).toFixed(1)}) scale(1 ${mk.toFixed(2)})`);
 const h=(t-hop)/620,up2=h>0&&h<1?-46*Math.sin(h*Math.PI):0;if(up2){a1=70;a2=-70;l=16}
 rot(P.a1,a1,-29,-96);rot(P.a2,a2,29,-96);rot(P.l1,l,-13,-52);rot(P.l2,-l,13,-52);P.bd.setAttribute('transform',`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${br.toFixed(1)})`);
 up.setAttribute('transform',`translate(0 ${up2.toFixed(1)}) scale(${m==='walk'?face:1} 1)`);vis(P.ph,m==='selfie');vis(P.nt,m==='dance');lids.forEach(e=>e.setAttribute('opacity',t%4200>4040?1:0));
 if(m==='dance')notes.forEach((e,i)=>{const k=(t/1300+i/3)%1;e.setAttribute('transform',`translate(0 ${-46*k})`);e.setAttribute('opacity',1-k)});
 if(m==='sleep')zs.forEach((e,i)=>{const k=(t/3600+i/2)%1;e.setAttribute('transform',`translate(${34*k} ${-80*k})`);e.setAttribute('opacity',Math.min(1,k*4)*(1-k))});
 if(!STAND)box.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}
function tick(t){if(!box.isConnected)return;const d=Math.min(50,t-last);last=t;x=Math.min(x,Math.max(0,W()-Z));
 if(goal!==null){const a=goal-x,b=gy-y,n=Math.hypot(a,b),v=d*.06*fast;if(n<=v){x=goal;y=gy;const f=done;done=null;set(y?'wave':'idle',y?2600:900+Math.random()*2600);if(f)f()}else{x+=a/n*v;y+=b/n*v;if(fast===1&&!y&&t-hop>5000&&Math.random()<.003)hop=t}}
 else if(mode!=='sleep'&&t>until){if(t-touch>45000&&!STAND)set('sleep');else if(mode!=='idle')set('idle',900);else if(!calm){const u=Math.random();u<(STAND?.3:.12)?set('dance',4500):u<(STAND?.45:.2)?set('selfie',2800):STAND?set('idle',5000+Math.random()*6000):walk()}}
 draw(t);if(t>quiet)bub.style.opacity=0;else if(!STAND){const w=bub.offsetWidth;bub.style.transform=`translate(${Math.max(6,Math.min(W()-w-6,x+Z/2-w/2)).toFixed(1)}px,${(y-Z*1.1).toFixed(1)}px)`}requestAnimationFrame(tick)}
// تتجه إلى المكان الذي يضغطه الزائر وتوقف عنده
const go=(tx,ty,f)=>{touch=performance.now();goal=Math.max(0,Math.min(W()-Z,tx));gy=Math.max(-innerHeight+Z*1.3,Math.min(0,ty));face=goal<x?-1:1;vis(up,1);vis(ly,0);vis(tag,1);mode='walk';done=f||null;fast=f?Math.max(8,Math.hypot(goal-x,gy-y)/(600*.06)):6};
if(!STAND){addEventListener('click',e=>{const c=e.target.closest?.('.card');if(!c)return go(e.clientX-Z/2,0);
 const k=c.getBoundingClientRect(),a=e.target.closest('a[href]'),open=a&&!a.target&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0;
 if(!open||calm)return go(k.left+k.width/2-Z/2,k.bottom-innerHeight);
 e.preventDefault();let sent=0;const nav=()=>{if(!sent++)location.href=a.href};go(k.left+k.width/2-Z/2,k.bottom-innerHeight,()=>setTimeout(nav,250));setTimeout(nav,1200)});
addEventListener('scroll',()=>{touch=performance.now();if(mode==='sleep')set('wave',2200);if(y&&!done){goal=x;gy=0;fast=8;mode='walk'}},{passive:true});
addEventListener('pageshow',e=>{if(e.persisted){done=null;y=gy=0;set('wave',2600)}})}
// فقاعة الترحيب
const SAY={top:'أهلاً وسهلاً، أنا لؤلؤة!',about:'تشرّفت بكم، أنا لؤلؤة!',games:'أهلاً بكم في الألعاب!',calendar:'هنا مواعيد قصصنا!',mubadara:'هذه إنجازاتنا!',apps:'جرّبوا تطبيقنا!',stars:'هؤلاء نجومي!',stories:'أهلاً بكم في القصص!',songs:'هيا ننشد معاً!',art:'ما أجمل أعمالكم!',certs:'مبروك لأبطالنا!',files:'تفضّلوا بالملفات!',contact:'يسعدني تواصلكم!'};
const PAGE={'injazat-2026':'أهلاً بكم في إنجازاتي!',mubadara:'أهلاً بكم في إنجازات مبادرتنا!','star-':'أهلاً بكم مع نجومي!','sun-friend':'أهلاً بكم مع صديقة الشمس!','ali-jaber-hospital':'أهلاً بكم مع علي ولمعة!','naughty-idea':'أهلاً بكم مع الفكرة الشقية!','two-fishermen-numbers':'أهلاً بكم يا صيادين!','old-kuwaiti-house':'حيّاكم في بيتنا القديم!',rznama:'أهلاً بكم في رزنامتنا!'};
bub.setAttribute('aria-hidden','true');bub.dir='rtl';
bub.style.cssText='position:fixed;z-index:'+(STAND?9999:4)+';pointer-events:none;max-width:210px;background:#fff;color:#1f2a44;border:3px solid #1f2a44;border-radius:18px;padding:6px 14px;font:800 '+(STAND?15:17)+'px/1.5 Cairo,Tajawal,system-ui,sans-serif;text-align:center;opacity:0;transition:opacity .25s'+(STAND?';right:8px;bottom:'+Math.round(SS0*1.133+7)+'px':';left:0;bottom:0');
bub.className='petx';document.body.append(bub);
const say=(t,ms)=>{if(!t)return;bub.textContent=t;bub.style.opacity=1;quiet=performance.now()+(ms||4200)};
// تناديها الألعاب عند الإجابة: petSay(true) صحيحة، petSay(false) خاطئة
// petSay(ok,1) بلا صوت، لأن اللعبة نفسها تنطق الكلمة
const syn=window.speechSynthesis;let voice=null,keep=null;
const pick=()=>{try{const v=syn.getVoices().filter(v=>/^ar/i.test(v.lang));voice=v.find(x=>/laila|lila|mariam|salma|zariyah|hoda|amira|noura|amina|female|ليلى|مريم/i.test(x.name))||v.find(x=>/ar-SA/i.test(x.lang))||v[0]||null}catch(e){}};
if(syn){pick();try{syn.onvoiceschanged=pick}catch(e){}
// الآيباد لا يسمح بالصوت إلا بعد أول ضغطة
addEventListener('click',()=>{try{if(syn.speaking||syn.pending)return;const u=new SpeechSynthesisUtterance(' ');u.volume=0;syn.speak(u)}catch(e){}},{once:true,capture:true});
addEventListener('pagehide',()=>syn.cancel())}
window.petTalk=(t,on={})=>{if(!syn)return false;try{syn.cancel();if(!voice)pick();const u=keep=new SpeechSynthesisUtterance(t);u.lang=voice?voice.lang:'ar-SA';if(voice)u.voice=voice;u.rate=on.rate||.9;u.pitch=1.15;
u.onstart=()=>{if(keep!==u)return;quiet=0;set('talk',9e5);on.start?.()};u.onboundary=e=>{if(keep===u)on.word?.(e.charIndex)};
const end=e=>{if(keep!==u)return;keep=null;if(mode==='talk')set('idle',900);on.end?.(e)};u.onend=()=>end(true);u.onerror=()=>end(false);syn.speak(u);return true}catch(e){return false}};
window.petHush=()=>{keep=null;if(syn)syn.cancel();if(mode==='talk')set('idle',900)};
window.petSay=(ok,mute)=>{if(!mute&&syn&&!syn.speaking){const t=ok?'أحسنت!':'حاول مرة أخرى!';try{if(!voice)pick();const u=keep=new SpeechSynthesisUtterance(t);u.lang=voice?voice.lang:'ar-SA';if(voice)u.voice=voice;u.rate=.95;u.pitch=1.15;syn.speak(u)}catch(e){}}
say(ok?'أحسنت!':'حاول مرة أخرى!',2600);set(ok?'dance':'wave',ok?2400:1800)};
const here=Object.keys(PAGE).find(k=>location.pathname.includes(k));
setTimeout(()=>say(here?PAGE[here]:SAY.top,5000),700);
if(!here){let now='top',wait=0;const spot=()=>{let id='top';for(const k of Object.keys(SAY)){const e=document.getElementById(k);if(e&&e.getBoundingClientRect().top<innerHeight*.55)id=k}if(id!==now){now=id;say(SAY[id]);if(!goal&&goal!==0&&mode==='idle')set('wave',2400)}};
addEventListener('scroll',()=>{clearTimeout(wait);wait=setTimeout(spot,220)},{passive:true});
addEventListener('click',e=>{const c=e.target.closest?.('.card');if(c)say({star:'هيا نقرأ!',story:'هيا نقرأ!',song:'هيا ننشد!',app:'هيا نتعلّم!',art:'هيا نصنع!',cert:'مبروك!',file:'تفضّلوا!',cal:'هيا نرى المواعيد!'}[[...c.classList].find(x=>x!=='card')]||'هيا نلعب!',2600)},true)}
requestAnimationFrame(tick)})();
