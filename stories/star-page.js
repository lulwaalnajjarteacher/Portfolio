{
const $=i=>document.getElementById(i),s=STARS.list.find(x=>x.id===document.body.dataset.id);let n=0,reading=false,timer=0;
const words=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;x.split(' ').forEach((w,i)=>{if(i)e.append(' ');const b=document.createElement('span');b.className='w';b.textContent=w;e.append(b)});return e};
const show=()=>{$('pic').innerHTML=STARS.art(s.id,n);$('tx').replaceChildren(...(n===0?[words('p','','قصتنا اليوم'),words('h1','',s.name),words('p','',(s.girl?'بطلة القصة: ':'بطل القصة: ')+s.hero),words('p','by','تأليف معلمة المبادرة أستاذة لولوة النجار')]
 :n===4?[words('h1','',s.girl?'أحسنتِ يا '+s.hero+'، أنتِ بطلة القراءة!':'أحسنت يا '+s.hero+'، أنت بطل القراءة!'),words('p','',s.girl?'واصلي القراءة في المنزل مع أسرتكِ، واجعلي كل يومٍ قصةً جديدةً.':'واصل القراءة في المنزل مع أسرتك، واجعل كل يومٍ قصةً جديدةً.'),words('p','by','مع تحيات معلمتكم لولوة النجار')]
 :[words('p','',s.p[n-1])]));$('pv').disabled=n===0;$('nx').textContent=n===4?'من البداية':'التالي';$('dt').textContent=String(n+1).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+' من ٥'};
const mark=i=>[...$('tx').querySelectorAll('.w')].forEach((e,k)=>e.classList.toggle('on',k===i));
const label=()=>{$('rd').textContent=reading?'⏹ توقفي':'🔊 اقرئي لي القصة';$('rd').classList.toggle('stop',reading)};
const stop=()=>{reading=false;clearTimeout(timer);window.petHush?.();mark(-1);label()};
// تقرأ الصفحة وتلوّن الكلمة. إذا لم يرسل الجهاز مواضع الكلمات تُقدَّر بالوقت.
const read=()=>{clearTimeout(timer);const at=[];let t='';for(const b of $('tx').children){for(const w of b.querySelectorAll('.w')){at.push(t.length);t+=w.textContent+' '}t=t.trimEnd()+(/[.!؟،:»]$/.test(t.trimEnd())?' ':'. ')}
 let real=false,page=n;const guess=i=>{if(real||!reading||n!==page||i>=at.length)return;mark(i);timer=setTimeout(()=>guess(i+1),Math.max(230,((at[i+1]??t.length)-at[i])*88))};
 const ok=window.petTalk?.(t,{rate:.85,start:()=>guess(0),word:c=>{real=true;clearTimeout(timer);let i=0;while(i+1<at.length&&at[i+1]<=c)i++;mark(i)},
  end:good=>{clearTimeout(timer);mark(-1);if(!reading||n!==page)return;if(!good||n===4)return stop();timer=setTimeout(()=>{n++;show();read()},700)}});if(!ok)stop()};
const turn=k=>{n=k;show();if(reading)read()};
$('nx').onclick=()=>turn(n===4?0:n+1);$('pv').onclick=()=>turn(n-1);$('rd').onclick=()=>{if(reading)return stop();reading=true;label();read()};
if(!('speechSynthesis' in window))$('rd').hidden=true;
addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&n<4)turn(n+1);if(e.key==='ArrowRight'&&n)turn(n-1)});show();
}
