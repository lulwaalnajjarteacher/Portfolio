{
const $=i=>document.getElementById(i),s=STARS.list.find(x=>x.id===document.body.dataset.id),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=x;return e};let n=0;
const show=()=>{$('pic').innerHTML=STARS.art(s.id,n);$('tx').replaceChildren(...(n===0?[el('p','','قصتنا اليوم'),el('h1','',s.name),el('p','',(s.girl?'بطلة القصة: ':'بطل القصة: ')+s.hero),el('p','by','تأليف معلمة المبادرة أستاذة لولوة النجار')]
 :n===4?[el('h1','',s.girl?'أحسنتِ يا '+s.hero+'، أنتِ بطلة القراءة!':'أحسنت يا '+s.hero+'، أنت بطل القراءة!'),el('p','',s.girl?'واصلي القراءة في المنزل مع أسرتكِ، واجعلي كل يومٍ قصةً جديدةً.':'واصل القراءة في المنزل مع أسرتك، واجعل كل يومٍ قصةً جديدةً.'),el('p','by','مع تحيات معلمتكم لولوة النجار')]
 :[el('p','',s.p[n-1])]));$('pv').disabled=n===0;$('nx').textContent=n===4?'من البداية':'التالي';$('dt').textContent=String(n+1).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+' من ٥'};
$('nx').onclick=()=>{n=n===4?0:n+1;show()};$('pv').onclick=()=>{n--;show()};addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&n<4){n++;show()}if(e.key==='ArrowRight'&&n){n--;show()}});show();
}
