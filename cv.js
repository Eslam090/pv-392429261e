/* calculator layout previews: ?calc=1..5 */
(function(){var m=location.search.match(/[?&]calc=([1-5])\b/);if(!m)return;var n=+m[1];
function go(t){var s=document.getElementById('calc'),res=document.getElementById('calc-res');if(!s||!res||!s.querySelector('.cps')||!document.querySelector('#cf .calc-go')){if(t<100)setTimeout(function(){go(t+1)},200);return}
if(s.classList.contains('cv'+n))return;s.classList.add('cv'+n);
var P='html body #calc.cv'+n+' ',C=P+'.calc>#cf',R=P+'.calc>#calc-res',W=P+'.calc>#calc-wa',G=P+'.calc';
var wf=document.getElementById('w').closest('.f'),hf=document.getElementById('h').closest('.f');if(wf&&hf)hf.parentNode.insertBefore(wf,hf);
var D='@media(min-width:861px){',E='}',css='';
var card=function(){return P+'#cf>.f{background:#fff!important;border:3px solid #111!important;border-radius:10px!important;box-shadow:4px 4px 0 #FF5A1F!important;margin:0!important;position:relative}'+
P+'#cf{counter-reset:st}'+P+'#cf>.f:not(.cpx){counter-increment:st}'+
P+'#cf>.f:not(.cpx)::before{content:counter(st);position:absolute;top:-14px;right:-10px;width:34px;height:34px;border-radius:50%;background:#FF5A1F;color:#111;border:3px solid #111;font:900 1.1rem/28px Cairo,sans-serif;text-align:center;z-index:3}'+
P+'#cf .f:has(input[type=range]){grid-template-columns:1fr auto!important;gap:12px 10px!important;padding:16px 16px 14px!important}'+
P+'#cf .f:has(input[type=range]) input{grid-column:1/-1!important;grid-row:2!important}'+
P+'#cf .f:has(.cptg),'+P+'#cf .f:has(select){grid-template-columns:1fr!important;gap:10px!important;padding:16px!important}'+
P+'#cf .f:has(.cptg) .cptg{justify-self:start}'};
var rows=function(){return P+'#calc-res .mac-g{grid-template-columns:1fr!important;gap:10px!important}'+
P+'#calc-res .mg{flex-direction:row!important;justify-content:space-between!important;min-height:0!important;padding:10px 18px!important;gap:12px!important}'+
P+'#calc-res .mg .cpv{margin-inline-start:auto}'+P+'#calc-res .mg .cpi{width:40px;height:36px}'};
if(n==1){
css+=G+'{grid-template-columns:1fr!important;grid-template-rows:auto!important;max-width:780px!important;gap:30px!important}'+R+'{grid-column:1!important;grid-row:1!important;width:100%!important}'+C+'{grid-column:1!important;grid-row:2!important;width:100%!important;display:grid!important;grid-template-columns:1fr 1fr;gap:12px 14px}'+W+'{grid-column:1!important;grid-row:3!important}'+
P+'#cf>.f{margin:0!important}'+P+'#cf>.f:nth-of-type(1),'+P+'#cf>.calc-go{grid-column:1/-1!important}'+
'@media(max-width:860px){'+C+'{grid-template-columns:1fr}'+E;
}
if(n==2){
css+=D+G+'{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)!important;grid-template-rows:auto auto!important}'+R+'{grid-column:1!important;grid-row:1/3!important}'+C+'{grid-column:2!important;grid-row:1/3!important}'+W+'{grid-column:1/-1!important;grid-row:3!important}'+E+
P+'#calc-res{background:#C8FF2E!important;transform:rotate(1deg)!important}'+C+'{transform:rotate(-1deg)!important}'+
P+'#calc-res .cph span{background:#FFF4E0;border:3px solid #111;padding:2px 22px}'+
P+'#calc-res .cpk{background:#111!important;box-shadow:6px 6px 0 #FF5A1F!important}'+P+'#calc-res .cpk b{color:#C8FF2E!important;-webkit-text-fill-color:#C8FF2E!important;text-shadow:4px 4px 0 #FF5A1F!important}'+P+'#calc-res .cpk span{color:#FFF4E0!important}'+
rows()+P+'#calc-res .mg{background:#fff!important;border-radius:4px!important}'+P+'#calc-res .mgp{background:#FF5A1F!important}'+P+'#calc-res .mgc{background:#FFF4E0!important}';
}
if(n==3){
css+=G+'{grid-template-columns:1fr!important;grid-template-rows:auto!important;max-width:860px!important;gap:34px!important}'+C+'{grid-column:1!important;grid-row:1!important;display:grid!important;grid-template-columns:1fr 1fr;gap:26px 22px;background:none!important;border:0!important;box-shadow:none!important;padding:14px 0!important;transform:none!important}'+
P+'#cf::before,'+P+'#cf::after{display:none!important}'+C.replace('>#cf','>#cf')+'{}'+
card()+P+'#cf>.calc-go{grid-column:1/-1!important}'+P+'#cf>.f:nth-of-type(5){grid-column:1/-1}'+
R+'{grid-column:1!important;grid-row:2!important;width:100%!important;max-width:600px!important;justify-self:center;background:#FFF4E0!important;border:4px dashed #111!important;box-shadow:8px 8px 0 #C8FF2E!important;transform:rotate(-.6deg)!important}'+
P+'#calc-res::before{background:rgba(200,255,46,.9)!important}'+
P+'#calc-res .cpk{background:none!important;border:0!important;box-shadow:none!important;border-bottom:4px dashed #111!important;border-top:4px dashed #111!important;border-radius:0}'+
rows()+P+'#calc-res .mg{background:none!important;border:0!important;box-shadow:none!important;border-bottom:3px dotted #111!important;border-radius:0!important}'+
W+'{grid-column:1!important;grid-row:3!important}'+
'@media(max-width:860px){'+C+'{grid-template-columns:1fr}'+P+'#cf>.f:nth-of-type(5){grid-column:1}'+E;
}
if(n==4){
var b=document.createElement('button');b.type='button';b.className='cvb';b.innerHTML='<span style="color:#C8FF2E!important;font:900 1rem Cairo,sans-serif" data-ar="رجوع للبيانات" data-en="Back to inputs">رجوع للبيانات</span>';res.appendChild(b);
b.addEventListener('click',function(){s.querySelector('.calc').classList.remove('flip')});
document.getElementById('calc-go').addEventListener('click',function(){s.querySelector('.calc').classList.add('flip')});
css+=G+'{display:block!important;position:relative!important;max-width:520px!important;height:740px;perspective:1800px}'+
C+','+R+'{position:absolute!important;top:0!important;left:0!important;width:100%!important;height:600px!important;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;transition:transform .8s cubic-bezier(.3,1.3,.5,1);transform-style:preserve-3d;display:block!important;grid-column:auto!important;grid-row:auto!important}'+
C+'{transform:rotateY(0)!important;display:flex!important;justify-content:center}'+R+'{transform:rotateY(180deg)!important;display:flex!important;flex-direction:column;justify-content:center}'+
P+'.flip>#cf{transform:rotateY(-180deg)!important}'+P+'.flip>#calc-res{transform:rotateY(0)!important}'+
P+'#cf>.f{margin:0 0 10px!important}'+W+'{position:absolute!important;left:0;right:0;bottom:0;margin:0!important}'+
P+'.cvb{margin:16px auto 0;background:#111;color:#C8FF2E;border:3px solid #fff;font:900 1rem Cairo,sans-serif;padding:8px 22px;border-radius:30px;cursor:pointer}'+P+'.cvb span{color:#C8FF2E}'+
P+'#cf::before,'+P+'#cf::after{display:none}'+
P+'#cpt,'+P+'.cpt{margin-bottom:60px!important}';
}
if(n==5){
css+=G+'{grid-template-columns:1fr!important;grid-template-rows:auto!important;max-width:1120px!important;gap:34px!important}'+R+'{grid-column:1!important;grid-row:1!important;width:100%!important;text-align:center;background:#111!important;border:4px solid #C8FF2E!important;box-shadow:8px 8px 0 #FF5A1F!important;transform:rotate(-.5deg)!important}'+
C+'{grid-column:1!important;grid-row:2!important;width:100%!important;display:grid!important;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:26px 18px;transform:rotate(.4deg)!important}'+W+'{grid-column:1!important;grid-row:3!important}'+
card()+P+'#cf>.calc-go{grid-column:1/-1!important}'+
P+'#calc-res .cph span{background:#C8FF2E;border:3px solid #111;padding:2px 22px}'+
P+'#calc-res .cpk{background:none!important;border:0!important;box-shadow:none!important;margin:0 0 10px!important}'+P+'#calc-res .cpk b{font-size:clamp(4.5rem,13vw,9.5rem)!important;color:#C8FF2E!important;-webkit-text-fill-color:#C8FF2E!important;text-shadow:5px 5px 0 #FF5A1F!important}'+P+'#calc-res .cpk span{color:#FFF4E0!important;font-size:clamp(1.6rem,3.4vw,2.6rem)!important}'+
P+'#calc-res .mac-g{max-width:720px;margin:0 auto;gap:16px!important}'+P+'#calc-res .mg{border-radius:50%!important;aspect-ratio:1/1;min-height:0!important;padding:6px!important;justify-content:center}'+P+'#calc-res .mg span{font-size:1rem!important}'+P+'#calc-res .mg .cpv{font-size:1.2rem!important}'+P+'#calc-res .mg .cpi{width:38px;height:34px}'+
'@media(max-width:600px){'+P+'#calc-res .mg span{font-size:.75rem!important}'+P+'#calc-res .mg .cpv{font-size:.85rem!important}'+P+'#calc-res .mg .cpi{display:none}'+P+'#calc-res .mac-g{gap:8px!important}'+E;
}
css+=P+'#cf>.f{order:0!important}'+P+'#cf>.calc-go{order:20!important;grid-row:auto!important}';var st=document.createElement('style');st.textContent=css;document.head.appendChild(st)}
if(document.readyState=='complete')go(0);else addEventListener('load',function(){go(0)})})();
