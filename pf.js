/* pricing + FAQ torn-paper look (design from user's image). rollback: ?pf=0 */
(function(){if(/[?&]pf=0/.test(location.search))return;
var S=window.CPS||{};
function ar(){return document.documentElement.lang!=='en'}
var O='stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
var A={
brocc:'<svg viewBox="0 0 120 120"><path d="M50 60h20l6 52H44Z" fill="#8FBF3A" '+O+'/><g fill="#2E7D1E" '+O+'><circle cx="34" cy="52" r="24"/><circle cx="62" cy="34" r="28"/><circle cx="88" cy="54" r="24"/><circle cx="60" cy="62" r="22"/></g><g fill="#58A92E"><circle cx="30" cy="46" r="7"/><circle cx="58" cy="26" r="8"/><circle cx="86" cy="48" r="7"/><circle cx="62" cy="58" r="6"/></g></svg>',
egg:'<svg viewBox="0 0 80 100"><path d="M40 4C64 4 76 44 76 66c0 20-14 30-36 30S4 86 4 66C4 44 16 4 40 4Z" fill="#E9A66B" '+O+'/><path d="M22 40c4-14 10-24 18-26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></svg>',
half:'<svg viewBox="0 0 120 160"><path d="M60 6C84 6 90 40 104 80c14 44-6 74-44 74S2 124 16 80C30 40 36 6 60 6Z" fill="#2F6B1A" '+O+'/><path d="M60 20C78 20 83 46 94 80c10 34-5 58-34 58S16 114 26 80C37 46 42 20 60 20Z" fill="#D8EB8A" stroke="#111" stroke-width="3"/><circle cx="60" cy="102" r="27" fill="#8A4B22" '+O+'/><ellipse cx="51" cy="94" rx="9" ry="13" fill="#B0652E" transform="rotate(20 51 94)"/></svg>',
arrow:'<svg viewBox="0 0 120 120"><path d="M14 12C50 6 94 34 92 98" fill="none" stroke="#C8FF2E" stroke-width="7" stroke-linecap="round"/><path d="M68 84l24 22 22-26" fill="none" stroke="#C8FF2E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
burst:function(c){var p=[],i,a,r,n=14;for(i=0;i<n*2;i++){a=Math.PI*i/n;r=i%2?36:50;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return '<svg viewBox="0 0 100 100"><polygon points="'+p.join(' ')+'" fill="'+c+'" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>'}
};
var css=
'html body #plans,html body #faq{position:relative;overflow:hidden;background:#0b0b0b!important;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)!important;background-size:46px 46px!important}'+
'html body #plans .bg-food-collage-layer,html body #faq .bg-food-collage-layer,html body #plans>img.pt,html body #faq>img.pt,html body #plans .sh .plate,html body #faq .sh .plate,html body #plans .sh .num,html body #faq .sh .num,html body #plans .plan .ntape,html body #plans .plan .fall,html body #plans .plan .stb,html body #plans .plan .paybtn,html body #plans .plan .badge,html body #faq .qa .ar-i,html body #plans .sh p{display:none!important}'+
'html body #plans .sh,html body #faq .sh{display:flex!important;justify-content:center!important;text-align:center;margin:0 0 34px!important;position:relative}'+
'html body #plans .sh h2,html body #faq .sh h2{position:relative;display:inline-block;margin:0!important;padding:10px 26px 12px!important;font:900 clamp(2rem,5.2vw,3.6rem)/1.15 Cairo,sans-serif!important;color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important;background:#ECE8DD!important;transform:rotate(-1.5deg);box-shadow:5px 5px 0 #FF3EA5;clip-path:polygon(0 8%,6% 0,20% 6%,36% 0,52% 5%,70% 0,86% 6%,100% 0,99% 50%,100% 94%,84% 100%,66% 94%,48% 100%,30% 95%,12% 100%,0 92%,1% 50%);filter:none}'+
'html body #plans .sh h2 em,html body #faq .sh h2 em{display:inline-block;font-style:normal;margin-inline-start:.2em;padding:0 .35em;background:#C8FF2E!important;color:#111!important;-webkit-text-fill-color:#111!important;transform:rotate(1.5deg);text-shadow:none!important}'+
'html body #plans .sh>div:not(.plate),html body #faq .sh>div:not(.plate){position:relative}'+
'.pft{position:absolute;top:-18px;left:-22px;z-index:3;padding:2px 12px;background:#FF3EA5;color:#111;font:900 .95rem Cairo,sans-serif;transform:rotate(-6deg);border:2px solid #111}'+
'html body #plans .plans{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:34px!important;align-items:stretch;max-width:1060px;margin:0 auto!important;padding:10px 0 24px}'+
'html body #plans .plan{position:relative;display:flex!important;flex-direction:column;align-items:stretch;text-align:center;padding:30px 26px 28px!important;border:0!important;border-radius:0!important;min-height:0;transform:none!important;background:#ECE8DD!important;color:#111!important;box-shadow:none!important}'+
'html body #plans .plan h3{display:block;margin:0 0 14px!important;font:900 1.55rem/1.2 Cairo,sans-serif!important;color:#111!important;-webkit-text-fill-color:#111!important;background:none!important;padding:0!important;transform:none!important}'+
'html body #plans .plan ul{list-style:none;margin:0 0 16px!important;padding:0!important;text-align:start;display:grid;gap:8px;flex:1}'+
'html body #plans .plan li{position:relative;padding:0 18px 0 0!important;font:700 1rem/1.5 Cairo,sans-serif;color:#222!important}'+
'html[dir=ltr] body #plans .plan li{padding:0 0 0 18px!important}'+
'html body #plans .plan li::before{content:"";position:absolute;top:.62em;right:2px;width:8px;height:8px;border-radius:50%;background:#7bc20a;border:0;left:auto;transform:none;opacity:1}'+
'html[dir=ltr] body #plans .plan li::before{right:auto;left:2px}'+
'html body #plans .plan li::after{display:none}'+
'html body #plans .plan .price{display:block;text-align:center!important;line-height:1.1!important;margin:0 0 10px!important;padding:10px 8px 10px!important;background:#111!important;color:#C8FF2E!important;transform:rotate(-1deg);box-shadow:none!important;border:0!important;border-radius:0!important;clip-path:polygon(0 6%,10% 0,30% 5%,55% 0,80% 5%,100% 0,99% 50%,100% 100%,76% 95%,50% 100%,24% 95%,6% 100%,0 90%)}'+
'html body #plans .plan .price span{font:900 2.8rem/1 Cairo,sans-serif!important;color:#C8FF2E!important;-webkit-text-fill-color:#C8FF2E!important;text-shadow:none!important}'+
'html body #plans .plan .price small{display:block;line-height:1.2;font:800 1rem Cairo,sans-serif!important;color:#fff!important;margin-top:4px}'+
'html body #plans .plan .price s.was{display:block;font:800 1.1rem Cairo,sans-serif;color:#ff8a5c!important;opacity:.95;text-decoration:line-through;margin-bottom:2px}'+
'html body #plans .plan .est{display:block;margin:0 0 10px;font:700 .72rem Cairo,sans-serif;color:#555!important;background:none!important;border:0!important;opacity:.85}'+
'html body #plans .plan .offend{display:block;margin:0 0 10px;font:900 .85rem Cairo,sans-serif;color:#111!important;background:#C8FF2E!important;padding:3px 10px;border:2px solid #111!important;align-self:center;transform:rotate(-1.5deg)}'+
'html body #plans .plan .btn{align-self:center;margin:6px 0 0!important;padding:11px 26px!important;border:0!important;border-radius:0!important;background:#F2DE4B!important;color:#111!important;font:900 1.15rem Cairo,sans-serif!important;box-shadow:3px 3px 0 #111!important;transform:rotate(-1deg);text-decoration:none}'+
'html body #plans .plan:nth-child(1){background:#ECE8DD repeating-linear-gradient(0deg,rgba(0,0,0,.07) 0 2px,transparent 2px 9px)!important}'+
'html body #plans .plan.hot{background:#0d0d0d!important;color:#fff!important;border:6px solid #FF5A1F!important;box-shadow:0 0 0 2px #111,0 0 28px 6px rgba(255,90,31,.65),inset 0 0 22px rgba(255,90,31,.25)!important;padding-top:34px!important;margin-top:-14px;margin-bottom:-14px;clip-path:none}'+
'html body #plans .plan.hot h3{color:#fff!important;-webkit-text-fill-color:#fff!important;font-size:1.6rem!important}'+
'html body #plans .plan.hot li{color:#f2f2f2!important}'+
'html body #plans .plan.hot li::before{background:#C8FF2E}'+
'html body #plans .plan.hot .price{background:transparent!important;clip-path:none}'+
'html body #plans .plan.hot .est{color:#aaa!important}'+
'html body #plans .plan.hot .offend{background:#C8FF2E!important}'+
'html body #plans .plan.hot .btn{background:#C8FF2E!important;box-shadow:3px 3px 0 #FF5A1F!important}'+
'html body #plans .plan:nth-child(3){background:#1c1c1c radial-gradient(rgba(255,255,255,.16) 1px,transparent 1.4px) 0 0/7px 7px!important;color:#fff!important}'+
'html body #plans .plan:nth-child(3) h3{color:#C8FF2E!important;-webkit-text-fill-color:#C8FF2E!important}'+
'html body #plans .plan:nth-child(3) li{color:#eee!important}'+
'html body #plans .plan:nth-child(3) li::before{background:#C8FF2E}'+
'html body #plans .plan:nth-child(3) .price{background:#0a0a0a!important}'+
'html body #plans .plan:nth-child(3) .est{color:#aaa!important}'+
'html body #plans .pfb{position:absolute;top:-48px;inset-inline-end:auto;left:-46px;width:104px;height:104px;z-index:3;transform:rotate(-12deg);pointer-events:none}'+
'html body #plans .pfb svg{position:absolute;inset:0;width:100%;height:100%}'+
'html body #plans .pfb b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:900 1.05rem/1.05 Cairo,sans-serif;color:#111;text-align:center}'+
'html body #plans .pfb b i{font:900 1.7rem/1 Cairo,sans-serif;font-style:normal}'+
'html body #faq .faq{display:grid!important;grid-template-columns:1fr 1fr!important;gap:18px 26px!important;max-width:1060px;margin:0 auto!important;align-items:start}'+
'html body #faq .qa{position:relative;background:#F6F4EC!important;border:3px solid #111!important;border-radius:0!important;box-shadow:5px 5px 0 #C8FF2E!important;padding:0!important;margin:0!important;color:#111!important}'+
'html body #faq .qa:nth-child(even){transform:rotate(.6deg)}html body #faq .qa:nth-child(odd){transform:rotate(-.5deg)}'+
'html body #faq .qa summary{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px!important;font:900 1.1rem/1.4 Cairo,sans-serif!important;color:#111!important;cursor:pointer;list-style:none;background:none!important}'+
'html body #faq .qa summary::-webkit-details-marker{display:none}'+
'html body #faq .qa summary::before{content:"";display:none}'+
'html body #faq .qa summary::after{content:"+"!important;position:static!important;flex:none;width:auto!important;height:auto!important;border:0!important;background:none!important;box-shadow:none!important;font:900 1.9rem/1 Cairo,sans-serif!important;color:#111!important;order:2;transform:none!important}'+
'html body #faq .qa[open] summary::after{content:"\\2212"!important}'+
'html body #faq .qa[open] summary{background:linear-gradient(transparent 55%,#C8FF2E 55%,#C8FF2E 92%,transparent 92%) 0 0/100% 100% no-repeat!important;background-clip:padding-box}'+
'html body #faq .qa p{margin:0!important;padding:0 18px 18px!important;font:700 1rem/1.7 Cairo,sans-serif!important;color:#222!important;background:none!important;border:0!important}'+
'html body #faq .faq .qa[open]{background:#F6F4EC!important;border:3px solid #111!important;border-radius:0!important;box-shadow:5px 5px 0 #C8FF2E!important}'+
'html body #faq .faq .qa summary::after,html body #faq .faq .qa[open] summary::after{position:static!important;inset:auto!important;width:auto!important;height:auto!important;min-width:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:#111!important;margin:0!important}'+
'html body #faq .faq .qa[open] p{color:#222!important;background:none!important}'+
'.pfd{position:absolute;pointer-events:none;z-index:0;filter:drop-shadow(3px 4px 0 rgba(0,0,0,.6))}.pfd svg{display:block;width:100%;height:100%}'+
'#plans .wrap,#faq .wrap{position:relative;z-index:2}'+
'@media(max-width:860px){html body #plans .plans{grid-template-columns:1fr!important;gap:34px!important;max-width:420px}html body #plans .plan.hot{margin:0;order:-1}html body #plans .pfb{width:84px;height:84px;top:-34px;left:-12px}html body #plans .plan.hot h3{margin-top:14px!important}html body #faq .faq{grid-template-columns:1fr!important}html body #faq .qa{transform:none!important}html body #plans .sh h2,html body #faq .sh h2{padding:8px 16px 10px!important}.pfd.m-h{display:none}}';
function jag(seed){var r=seed,pts=[],i;function rnd(){r=(r*9301+49297)%233280;return r/233280}
var N=16;for(i=0;i<=N;i++)pts.push((i*100/N).toFixed(1)+'% '+(rnd()*1.4).toFixed(1)+'%');
for(i=1;i<=7;i++)pts.push((100-rnd()*1.3).toFixed(1)+'% '+(i*100/8).toFixed(1)+'%');
for(i=N;i>=0;i--)pts.push((i*100/N).toFixed(1)+'% '+(100-rnd()*1.4).toFixed(1)+'%');
for(i=7;i>=1;i--)pts.push((rnd()*1.3).toFixed(1)+'% '+(i*100/8).toFixed(1)+'%');return 'polygon('+pts.join(',')+')'}
function put(sec,svg,st,cls){var d=document.createElement('i');d.className='pfd pfx '+(cls||'');d.setAttribute('aria-hidden','true');d.style.cssText=st;d.innerHTML=svg;sec.appendChild(d)}
function go(t){var pl=document.getElementById('plans'),fq=document.getElementById('faq');
if(!pl||!fq||!pl.querySelector('.plan')||!fq.querySelector('.qa')){if(t<80)setTimeout(function(){go(t+1)},200);return}
if(document.getElementById('pf-css'))return;
var st=document.createElement('style');st.id='pf-css';st.textContent=css;document.head.appendChild(st);
[[pl,'Pricing'],[fq,'FAQ']].forEach(function(a){var d=a[0].querySelector('.sh>div:not(.plate)');if(d&&!d.querySelector('.pft')){var l=document.createElement('span');l.className='pft';l.textContent=a[1];d.appendChild(l)}});var P=pl.querySelectorAll('.plan');
[1,3].forEach(function(i){if(P[i-1]&&i!==2)P[i-1].style.clipPath=jag(i*7919)});
var hot=pl.querySelector('.plan.hot');
if(hot&&!hot.querySelector('.pfb')){var b=document.createElement('div');b.className='pfb';b.innerHTML=A.burst('#FF3EA5')+'<b><span>'+(ar()?'خصم':'Off')+'</span><i dir="ltr">20%</i></b>';hot.appendChild(b)}
/* sanitize FAQ draft wording (no bracket text public) */
var ans=[
['المتابعة الأسبوعية فيها متابعة أسبوعية مع د. إسلام، وباقة VIP فيها متابعة يومية مباشرة. الجداول الجاهزة من غير متابعة.','The weekly plan has a weekly check-in with Dr. Eslam, and VIP has direct daily follow-up. Ready plans come without follow-up.'],
['هتلاقي جدولك في لوحة المتدرب بعد الاشتراك.','You will find your plan in the client dashboard after subscribing.'],
['بيتظبط حسب مستواك وإصاباتك.','It is adjusted to your level and injuries.'],
['دلوقتي الاشتراك بيتم عبر واتساب.','For now, subscribing is done through WhatsApp.']];
var qs=fq.querySelectorAll('.qa');
qs.forEach(function(q,i){var p=q.querySelector('p');if(p&&ans[i]){p.className='';p.setAttribute('data-ar',ans[i][0]);p.setAttribute('data-en',ans[i][1]);p.textContent=ar()?ans[i][0]:ans[i][1]}});
if(qs[0])qs[0].open=true;
/* stickers */
var half=A.half,br=A.brocc,eg=A.egg,bn=S.banana||'';
put(pl,half,'width:110px;height:146px;top:20px;left:2%;transform:rotate(-14deg)');
put(pl,br,'width:90px;height:90px;top:210px;left:1%;transform:rotate(-8deg)','m-h');
put(pl,br,'width:100px;height:100px;top:24px;right:1.5%;transform:rotate(12deg)');
put(pl,eg,'width:46px;height:58px;top:150px;right:3%;transform:rotate(14deg)','m-h');
if(bn)put(pl,bn,'width:150px;height:105px;bottom:70px;right:0;transform:rotate(-70deg)','m-h');
put(pl,half,'width:120px;height:160px;bottom:-30px;left:1%;transform:rotate(20deg)','m-h');
put(fq,'<i></i>'.replace('<i></i>',A.arrow),'width:90px;height:90px;top:30px;right:16%;transform:rotate(30deg) scaleX(-1)');
put(fq,half,'width:100px;height:134px;bottom:20px;left:1.5%;transform:rotate(16deg)');
put(fq,br,'width:100px;height:100px;top:90px;left:1.5%;transform:rotate(-10deg)','m-h');
put(fq,br,'width:100px;height:100px;bottom:30px;right:1.5%;transform:rotate(8deg)','m-h');
put(fq,eg,'width:50px;height:62px;top:60px;right:2%;transform:rotate(-12deg)');
put(fq,eg,'width:48px;height:60px;bottom:100px;right:5%;transform:rotate(18deg)','m-h')}
go(0)})();
