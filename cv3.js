/* calculator creative previews: ?calc=11..15 */
(function(){var m=location.search.match(/[?&]calc=(1[1-5])\b/);if(!m)return;var n=+m[1];
function go(t){var s=document.getElementById('calc'),res=document.getElementById('calc-res');if(!s||!res||!s.querySelector('.cps')||!document.querySelector('#cf .calc-go')||!res.querySelector('.cpi')){if(t<100)setTimeout(function(){go(t+1)},200);return}
if(s.classList.contains('cv'+n))return;s.classList.add('cv'+n);
var calc=s.querySelector('.calc'),cf=document.getElementById('cf');
var wf=document.getElementById('w').closest('.f'),hf=document.getElementById('h').closest('.f');if(wf&&hf)hf.parentNode.insertBefore(wf,hf);
var gt=document.getElementById('gt');
var ar=function(){return document.documentElement.lang!=='en'};
var dg=function(x){x=String(x);return ar()?x.replace(/\d/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[c]}):x};
var IC={p:res.querySelector('.mgp .cpi').innerHTML,c:res.querySelector('.mgc .cpi').innerHTML,f:res.querySelector('.mgf .cpi').innerHTML};
var NM={p:['بروتين','Protein'],c:['كربوهيدرات','Carbs'],f:['دهون','Fat']};
var nm=function(k){return '<span data-ar="'+NM[k][0]+'" data-en="'+NM[k][1]+'">'+NM[k][ar()?0:1]+'</span>'};
function burst(c,k){var p=[],i,a,r;for(i=0;i<k*2;i++){a=Math.PI*i/k;r=i%2?30:48;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="'+p.join(' ')+'" fill="'+c+'" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>'}
var KC='<span data-ar="سعرة حرارية" data-en="kcal">سعرة حرارية</span>',TT='<span data-ar="نتائجك اليومية" data-en="Your daily results">نتائجك اليومية</span>';
var P='html body #calc.cv'+n+' ',C=P+'.calc>#cf',R=P+'.calc>#calc-res',W=P+'.calc>#calc-wa',G=P+'.calc',X=P+'.calc>.cx';
var css=P+'.cps{display:none!important}'+R+'{display:none!important}'+P+'#cf>.f{order:0!important}'+P+'#cf>.calc-go{order:20!important;grid-row:auto!important}'+P+'#cf::before,'+P+'#cf::after{display:none!important}'+
G+'{display:grid!important;grid-template-rows:none!important;border:0!important;background:none!important;box-shadow:none!important;transform:none!important;padding:0!important;margin:0 auto!important;direction:rtl}'+
X+'{position:relative;z-index:2}'+C+'{margin:0!important;width:100%!important;transform:none!important}'+
P+'#cf .cptg,'+P+'#cf .f{box-sizing:border-box}'+W+'{grid-column:1/-1!important}';
var cx=document.createElement('div');cx.className='cx cx'+n;var h='';
var tk=function(k){return '<i class="ic">'+IC[k]+'</i><b data-g="'+k+'"></b>'+nm(k)};

var COL={f:'#C8FF2E',c:'#FFD21F',p:'#FF5A1F'};
var wrapcss=G+'{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)!important;gap:36px!important;max-width:1100px!important;align-items:center}'+X+'{grid-column:2;grid-row:1}'+C+'{grid-column:1!important;grid-row:1!important;background:#FFF4E0!important;padding:34px 22px 22px!important}'+W+'{grid-row:2!important}';
var mob='@media(max-width:860px){'+G+'{grid-template-columns:minmax(0,1fr)!important;gap:28px!important}'+X+'{grid-column:1;grid-row:1}'+C+'{grid-column:1!important;grid-row:2!important}'+W+'{grid-row:3!important}';
var capcss=P+'.cap{position:absolute;top:-20px;right:18px;background:#111;color:#C8FF2E;padding:4px 18px;font:900 1.15rem Cairo,sans-serif;text-decoration:none;transform:rotate(-2deg);border:3px solid #C8FF2E;z-index:3}'+P+'.cap span{color:#C8FF2E}';
var inkcss=P+'.cx b,'+P+'.cx span,'+P+'.cx em{color:#111;white-space:nowrap}'+P+'.ic{display:block}'+P+'.ic svg{width:100%;height:100%}'+P+'.cx .cap span{color:#C8FF2E}';
css+=wrapcss+capcss+inkcss;
var sticker='background:#fff;border:4px solid #111;box-shadow:4px 4px 0 #111;';
if(n==11){
/* bowl */
var heap=function(k,x,y){return '<g transform="translate('+x+' '+y+')"><g data-sc="'+k+'" class="hp'+k+'" style="transform-box:fill-box;transform-origin:50% 100%"><circle r="46" fill="'+COL[k]+'" stroke="#111" stroke-width="5"/><circle cx="-16" cy="-14" r="7" fill="#fff" opacity=".6"/><circle cx="14" cy="8" r="5" fill="#111" opacity=".25"/><circle cx="-8" cy="20" r="4" fill="#111" opacity=".25"/></g></g>'};
h='<div class="tbl"><u class="cap">'+TT+'</u><svg class="bowl" viewBox="0 0 400 300">'+heap('c',140,100)+heap('f',265,105)+heap('p',203,62)+'<path d="M30 140 Q200 120 370 140 L340 230 Q200 300 60 230 Z" fill="#FFF4E0" stroke="#111" stroke-width="7" stroke-linejoin="round"/><path d="M52 175 Q200 205 348 175" fill="none" stroke="#FF5A1F" stroke-width="10"/><ellipse cx="200" cy="270" rx="90" ry="10" fill="#111" opacity=".25"/></svg><div class="bn"><b data-k></b><span>'+KC+'</span></div><div class="tgs">'+['f','c','p'].map(function(k){return '<div class="tg">'+'<i class="ic">'+IC[k]+'</i><b data-g="'+k+'"></b>'+nm(k)+'</div>'}).join('')+'</div></div>';
css+=P+'.tbl{position:relative;padding:50px 24px 28px;background:repeating-linear-gradient(90deg,#E9B56A 0 46px,#DCA45A 46px 50px);border:6px solid #111;box-shadow:10px 10px 0 #C8FF2E;transform:rotate(-1deg)}'+P+'.bowl{display:block;width:100%;max-width:420px;margin:0 auto;overflow:visible}'+P+'.bowl g[data-sc]{transition:transform .4s}'+
P+'.bn{text-align:center;margin-top:-10px;'+sticker+'padding:6px 14px;max-width:300px;margin-inline:auto;position:relative}'+P+'.bn b{display:block;font:900 clamp(2rem,4.5vw,3rem)/1.1 Cairo,sans-serif}'+P+'.bn span{font:900 .95rem Cairo,sans-serif}'+
P+'.tgs{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}'+P+'.tg{display:flex;align-items:center;gap:6px;'+sticker+'padding:4px 12px 4px 8px;font:900 .95rem Cairo,sans-serif}'+P+'.tg .ic{width:26px;height:23px}'+mob+'}';
}
if(n==12){
/* pizza */
h='<div class="tbl"><u class="cap">'+TT+'</u><div class="pz"><svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="192" fill="#E0A458" stroke="#111" stroke-width="7"/><circle cx="200" cy="200" r="170" fill="#FFF4E0" stroke="#111" stroke-width="3"/><g transform="rotate(-90 200 200)"><circle class="sg sgf" cx="200" cy="200" r="85" fill="none" stroke-width="170"/><circle class="sg sgc" cx="200" cy="200" r="85" fill="none" stroke-width="170"/><circle class="sg sgp" cx="200" cy="200" r="85" fill="none" stroke-width="170"/></g><circle cx="200" cy="200" r="170" fill="none" stroke="#111" stroke-width="5"/><circle cx="120" cy="130" r="14" fill="#B3261E" stroke="#111" stroke-width="3" opacity=".9"/><circle cx="270" cy="110" r="14" fill="#B3261E" stroke="#111" stroke-width="3" opacity=".9"/><circle cx="300" cy="250" r="14" fill="#B3261E" stroke="#111" stroke-width="3" opacity=".9"/><circle cx="150" cy="290" r="14" fill="#B3261E" stroke="#111" stroke-width="3" opacity=".9"/></svg></div><div class="bn"><b data-k></b><span>'+KC+'</span></div><div class="tgs">'+['f','c','p'].map(function(k){return '<div class="tg" style="background:'+COL[k]+'">'+'<i class="ic">'+IC[k]+'</i><b data-g="'+k+'"></b>'+nm(k)+'</div>'}).join('')+'</div></div>';
css+=P+'.tbl{position:relative;padding:50px 28px 26px;background:#C9A878;background-image:radial-gradient(rgba(0,0,0,.18) 1.5px,transparent 2px);background-size:12px 12px;border:6px solid #111;box-shadow:10px 10px 0 #C8FF2E;transform:rotate(1deg)}'+P+'.pz{max-width:340px;margin:0 auto;filter:drop-shadow(8px 8px 0 rgba(0,0,0,.4))}'+P+'.pz svg{display:block;width:100%}'+P+'.sgf{stroke:#C8FF2E;opacity:1}'+P+'.sgc{stroke:#FFD21F;opacity:1}'+P+'.sgp{stroke:#FF5A1F;opacity:1}'+
P+'.bn{text-align:center;margin-top:16px;'+sticker+'padding:6px 14px;max-width:300px;margin-inline:auto}'+P+'.bn b{display:block;font:900 clamp(2rem,4.5vw,3rem)/1.1 Cairo,sans-serif}'+P+'.bn span{font:900 .95rem Cairo,sans-serif}'+
P+'.tgs{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px}'+P+'.tg{display:flex;align-items:center;gap:6px;border:4px solid #111;box-shadow:4px 4px 0 #111;padding:4px 12px 4px 8px;font:900 .95rem Cairo,sans-serif}'+P+'.tg .ic{width:26px;height:23px}'+mob+P+'.tbl{padding:44px 18px 22px}}';
}
if(n==13){
/* bento */
var cmp=function(k,cls){return '<div class="cm '+cls+'" style="background:'+COL[k]+'"><i class="ic">'+IC[k]+'</i><b data-g="'+k+'"></b>'+nm(k)+'<u><s data-bar="'+k+'"></s></u></div>'};
h='<div class="bx"><u class="cap">'+TT+'</u><div class="cm rice"><b data-k></b><span>'+KC+'</span><em class="gr"></em></div>'+cmp('c','c1')+cmp('p','c2')+cmp('f','c3')+'<i class="chop"></i><i class="chop ch2"></i></div>';
css+=P+'.bx{position:relative;display:grid;grid-template-columns:1.25fr 1fr;grid-template-rows:auto auto auto;gap:12px;padding:40px 16px 18px;background:#2A2A2A;border:6px solid #111;border-radius:30px;box-shadow:10px 10px 0 #C8FF2E;transform:rotate(-1deg)}'+P+'.bx .cap{top:-18px}'+
P+'.cm{position:relative;border:4px solid #111;border-radius:18px;padding:12px 12px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.15;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35)}'+P+'.rice{grid-row:1/4;background:#FFF4E0;background-image:radial-gradient(#e6d7b5 3px,transparent 4px);background-size:16px 16px}'+P+'.cm.rice b{font:900 clamp(2.8rem,6vw,4.6rem)/1.05 Cairo,sans-serif}'+P+'.cm.rice span{font:900 1.2rem Cairo,sans-serif}'+
P+'.cm b{font:900 1.5rem Cairo,sans-serif}'+P+'.cm span{font:900 .95rem Cairo,sans-serif}'+P+'.cm .ic{width:34px;height:30px}'+P+'.cm u{display:block;width:84%;height:12px;border:3px solid #111;background:#fff;margin-top:6px;text-decoration:none;overflow:hidden}'+P+'.cm u s{display:block;height:100%;background:#111;text-decoration:none;transition:width .5s}'+
P+'.chop{position:absolute;left:-30px;bottom:-18px;width:150px;height:8px;background:#E9B56A;border:3px solid #111;border-radius:5px;transform:rotate(-12deg)}'+P+'.ch2{left:-18px;bottom:-30px;transform:rotate(-6deg)}'+
mob+P+'.bx{grid-template-columns:1fr 1fr}'+P+'.rice{grid-row:auto;grid-column:1/-1}'+P+'.c3{grid-column:1/-1}'+P+'.cm b{font-size:1.2rem}'+'}';
}
if(n==14){
/* jars */
var jar=function(k){return '<div class="jr"><div class="jgl"><div class="jfl" data-fill="'+k+'" style="background:'+COL[k]+'"></div><i class="ic">'+IC[k]+'</i></div><div class="lid"></div><div class="lb2"><b data-g="'+k+'"></b>'+nm(k)+'</div></div>'};
h='<div class="shelf"><u class="cap">'+TT+'</u><div class="bn"><b data-k></b><span>'+KC+'</span></div><div class="jrs">'+jar('f')+jar('c')+jar('p')+'</div><div class="plank"></div></div>';
css+=P+'.shelf{position:relative;padding:54px 18px 0;background:#FFF4E0;background-image:repeating-linear-gradient(0deg,transparent 0 38px,rgba(0,0,0,.06) 38px 40px);border:6px solid #111;box-shadow:10px 10px 0 #C8FF2E;transform:rotate(1deg)}'+
P+'.bn{text-align:center;'+sticker+'padding:6px 14px;max-width:300px;margin:0 auto 22px}'+P+'.bn b{display:block;font:900 clamp(2rem,4.5vw,3rem)/1.1 Cairo,sans-serif}'+P+'.bn span{font:900 .95rem Cairo,sans-serif}'+
P+'.jrs{display:flex;justify-content:space-around;gap:10px;align-items:flex-end}'+P+'.jr{width:30%;display:flex;flex-direction:column;align-items:center}'+P+'.jgl{position:relative;width:100%;aspect-ratio:3/4;border:5px solid #111;border-radius:12px 12px 28px 28px;background:rgba(255,255,255,.55);overflow:hidden;display:flex;align-items:flex-end}'+P+'.jfl{width:100%;transition:height .5s;border-top:4px solid #111;position:absolute;bottom:0;left:0}'+P+'.jgl .ic{position:absolute;top:8px;left:50%;margin-left:-17px;width:34px;height:30px;z-index:2}'+P+'.lid{order:-1;width:80%;height:14px;background:#111;border-radius:6px 6px 0 0;margin-bottom:-2px}'+
P+'.lb2{margin:10px 0 12px;text-align:center;line-height:1.15;'+sticker+'padding:2px 8px}'+P+'.lb2 b{display:block;font:900 1.25rem Cairo,sans-serif}'+P+'.lb2 span{font:900 .85rem Cairo,sans-serif}'+P+'.plank{height:26px;margin:0 -18px;background:#B97C3E;border-top:6px solid #111}'+mob+P+'.lb2 b{font-size:1rem}}';
}
if(n==15){
/* sushi board */
var roll=function(k){return '<div class="rl"><div class="rr" data-sc="'+k+'"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#111"/><circle cx="50" cy="50" r="38" fill="#FFF4E0"/><circle cx="50" cy="50" r="20" fill="'+COL[k]+'" stroke="#111" stroke-width="3"/></svg></div><div class="lb2"><b data-g="'+k+'"></b>'+nm(k)+'</div></div>'};
h='<div class="brd"><u class="cap">'+TT+'</u><div class="bn"><b data-k></b><span>'+KC+'</span></div><div class="rls">'+roll('f')+roll('c')+roll('p')+'</div><i class="chop"></i><i class="chop ch2"></i></div>';
css+=P+'.brd{position:relative;padding:54px 22px 30px;background:repeating-linear-gradient(90deg,#D9A25E 0 70px,#CC9450 70px 74px);border:6px solid #111;border-radius:16px;box-shadow:10px 10px 0 #C8FF2E;transform:rotate(-1deg)}'+
P+'.bn{text-align:center;'+sticker+'padding:6px 14px;max-width:300px;margin:0 auto 18px;transform:rotate(1deg)}'+P+'.bn b{display:block;font:900 clamp(2rem,4.5vw,3rem)/1.1 Cairo,sans-serif}'+P+'.bn span{font:900 .95rem Cairo,sans-serif}'+
P+'.rls{display:flex;justify-content:space-around;align-items:flex-end;gap:8px;min-height:170px}'+P+'.rl{width:31%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}'+P+'.rr{width:100%;aspect-ratio:1;transition:transform .4s;transform-origin:50% 100%;filter:drop-shadow(5px 6px 0 rgba(0,0,0,.35))}'+P+'.rr svg{display:block;width:100%;height:100%}'+
P+'.lb2{margin-top:12px;text-align:center;line-height:1.15;'+sticker+'padding:2px 8px}'+P+'.lb2 b{display:block;font:900 1.25rem Cairo,sans-serif}'+P+'.lb2 span{font:900 .85rem Cairo,sans-serif}'+
P+'.chop{position:absolute;right:-22px;bottom:-16px;width:170px;height:8px;background:#111;border-radius:5px;transform:rotate(8deg)}'+P+'.ch2{bottom:-28px;right:-10px;transform:rotate(3deg)}'+mob+P+'.brd{padding:50px 12px 26px}'+P+'.lb2 b{font-size:1rem}}';
}

cx.innerHTML=h;calc.appendChild(cx);
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function val(id){return +(document.getElementById(id).textContent.replace(/[^\d.]/g,''))||0}
function upd(){var k=Math.round(val('gt')),p=val('m-p'),c=val('m-c'),f=val('m-f'),g={p:p,c:c,f:f};
cx.querySelectorAll('[data-k]').forEach(function(e){e.textContent=dg(k.toLocaleString('en-US'))});
cx.querySelectorAll('[data-g]').forEach(function(e){e.textContent=dg(g[e.getAttribute('data-g')])+' '+(ar()?'جم':'g')});
var kp=p*4,kc=c*4,kf=f*9,tot=(kp+kc+kf)||1;
cx.querySelectorAll('[data-bar]').forEach(function(e){var q=e.getAttribute('data-bar');e.style.width=Math.round(({p:kp,c:kc,f:kf})[q]/tot*100)+'%'});
if(n==12){var C0=2*Math.PI*100,cum=0;[['f',kf],['c',kc],['p',kp]].forEach(function(a){var sh=a[1]/tot,len=Math.max(sh*C0-6,1),el=cx.querySelector('.sg'+a[0]);el.setAttribute('stroke-dasharray',len+' '+(C0-len));el.setAttribute('stroke-dashoffset',-(cum*C0+3));cum+=sh})}
cx.querySelectorAll('[data-sc]').forEach(function(e){var q=e.getAttribute('data-sc');e.style.transform='scale('+(0.55+0.9*({p:kp,c:kc,f:kf})[q]/tot).toFixed(2)+')'});cx.querySelectorAll('[data-fill]').forEach(function(e){var q=e.getAttribute('data-fill');e.style.height=Math.round(18+70*({p:kp,c:kc,f:kf})[q]/tot)+'%'})}
[gt,document.getElementById('m-p'),document.getElementById('m-c'),document.getElementById('m-f')].forEach(function(e){new MutationObserver(function(){setTimeout(upd,0)}).observe(e,{childList:true,characterData:true,subtree:true})});
document.addEventListener('click',function(){setTimeout(upd,150)});upd();setTimeout(upd,600)}
if(document.readyState=='complete')go(0);else addEventListener('load',function(){go(0)})})();
