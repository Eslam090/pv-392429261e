(function(){
var __L='ar';try{__L=localStorage.getItem('lang')||'ar'}catch(e){}
document.documentElement.lang=__L;document.documentElement.dir=__L==='ar'?'rtl':'ltr';
function T(a,e){return __L==='ar'?a:e}
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var IMG=window.__IMG||{};
var SV={apple:'<svg viewBox="0 0 100 110"><path d="M50 30C30 14 8 30 14 62c5 26 24 44 36 38 12 6 31-12 36-38 6-32-16-48-36-32Z" fill="#7ed321" stroke="#000" stroke-width="4"/><path d="M50 30c0-12 6-20 14-24" stroke="#000" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
pepper:'<svg viewBox="0 0 100 120"><path d="M40 20c26-4 50 20 40 52-8 26-30 40-46 44 10-30-6-52-14-62 4-12 10-30 20-34Z" fill="#FF5A1F" stroke="#000" stroke-width="4"/><path d="M40 20c0-8 8-14 14-12" stroke="#000" stroke-width="5" fill="#2f9e3a" stroke-linecap="round"/></svg>',
steak:'<svg viewBox="0 0 140 100"><path d="M10 50C8 22 44 8 80 12c36 4 58 22 52 48-6 28-44 34-76 30C26 86 12 76 10 50Z" fill="#c8453a" stroke="#000" stroke-width="4"/><ellipse cx="86" cy="48" rx="18" ry="13" fill="#fbe2d0" stroke="#000" stroke-width="3"/></svg>',
bottle:'<svg viewBox="0 0 70 130"><rect x="22" y="4" width="26" height="16" rx="4" fill="#111"/><path d="M18 22h34c8 10 10 20 10 34v60c0 8-6 12-12 12H20c-6 0-12-4-12-12V56c0-14 2-24 10-34Z" fill="#35e0ff" stroke="#000" stroke-width="4"/><rect x="14" y="60" width="42" height="30" fill="#fff" opacity=".55"/></svg>',
nuts:'<svg viewBox="0 0 120 90"><path d="M20 50c0-24 24-34 34-28 8 6 4 30-10 40-10 6-24 2-24-12Z" fill="#c68642" stroke="#000" stroke-width="4"/><path d="M60 30c0-20 22-26 30-20 8 8 2 28-10 36-10 6-20 2-20-16Z" fill="#a8672a" stroke="#000" stroke-width="4"/></svg>',
banana:'<svg viewBox="0 0 120 100"><path d="M10 30C30 80 80 95 112 58c-4-6-10-8-14-6C74 74 40 66 22 24Z" fill="#ffd52e" stroke="#000" stroke-width="4" stroke-linejoin="round"/></svg>',
strawberry:'<svg viewBox="0 0 100 110"><path d="M50 100C20 80 10 50 18 32c14-8 50-8 64 0 8 18-2 48-32 68Z" fill="#e8281c" stroke="#000" stroke-width="4"/><path d="M30 28c8-12 32-12 40 0" fill="#2f9e3a" stroke="#000" stroke-width="4"/></svg>',
broccoli:'<svg viewBox="0 0 100 100"><rect x="42" y="56" width="16" height="40" rx="6" fill="#9bd14a" stroke="#000" stroke-width="4"/><circle cx="30" cy="46" r="20" fill="#2f9e3a" stroke="#000" stroke-width="4"/><circle cx="70" cy="46" r="20" fill="#2f9e3a" stroke="#000" stroke-width="4"/><circle cx="50" cy="28" r="22" fill="#38b24a" stroke="#000" stroke-width="4"/></svg>'};
function food(k){return IMG[k]?'<img alt="" width="256" height="256" src="'+IMG[k]+'">':(SV[k]||'')}
function stk(k,t){var d=document.createElement('span');d.className='popart-food-sticker';d.style.setProperty('--t',(t||12)+'deg');d.innerHTML=food(k);return d}
function fx(k,t){return stk(k,t).outerHTML}
window.__stk=stk;window.__fx=fx;
var pg=document.body.dataset.page;
var nav=[['index.html',T('الرئيسية','Home'),'home'],['store.html',T('المتجر','Store'),'store'],['blog.html',T('المدونة','Blog'),'blog'],['dashboard.html',T('لوحتي','My board'),'dash'],['client.html',T('منطقة المتدرب','Client area'),'client']];
var h=document.createElement('header');h.innerHTML='<div class="wrap nav"><a class="logo" href="index.html">د. إسلام راشد</a><ul>'+nav.map(function(n){return '<li><a href="'+n[0]+'"'+(n[2]===pg?' class="on"':'')+'>'+n[1]+'</a></li>'}).join('')+'</ul><div class="tools"><button class="thbtn" id="pgth" type="button" aria-label="Theme"></button><button class="thbtn" id="pglang" type="button">'+(__L==='ar'?'EN':'عربي')+'</button></div></div>';
document.body.insertBefore(h,document.body.firstChild);
var thb=document.getElementById('pgth');
var MOON='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';var SUN='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>';
function paintTh(){if(!thb)return;thb.innerHTML=document.documentElement.dataset.theme==='dark'?SUN:MOON}
paintTh();if(thb)thb.onclick=function(){var v=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=v;try{localStorage.setItem('theme',v)}catch(e){}paintTh()};
document.getElementById('pglang').onclick=function(){try{localStorage.setItem('lang',__L==='ar'?'en':'ar')}catch(e){}location.reload()};
var f=document.createElement('div');f.innerHTML='<a class="wabig" href="https://wa.me/201094042817" target="_blank" rel="noopener">'+T('تواصل معي الآن على واتساب','Message me now on WhatsApp')+'</a><footer>'+T('© د. إسلام راشد. نسخة تجريبية، البيانات في الصفحة شكلية.','© Dr. Eslam Rashed. Demo version, page data is placeholder.')+'</footer>';
while(f.firstChild)document.body.appendChild(f.firstChild);
var s=document.createElement('script');s.src='trans.js';document.body.appendChild(s);
/* background foods with parallax */
var bg=$('.bgfood');
if(bg){var items=bg.dataset.f.split(',').map(function(x,i){var p=x.split(':');var e=stk(p[0],+p[3]||12);e.style.cssText+=';left:'+p[1]+'%;top:'+p[2]+'%;width:'+(p[4]||100)+'px;--sp:'+(.4+i*.15);bg.appendChild(e);return e});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){var q=0;function u(){q=0;items.forEach(function(e){var r=e.getBoundingClientRect();e.style.setProperty('--par',((r.top+r.height/2-innerHeight/2)*parseFloat(e.style.getPropertyValue('--sp'))*-.3).toFixed(1)+'px')})}
addEventListener('scroll',function(){if(!q){q=1;requestAnimationFrame(u)}},{passive:true});u()}}
/* STORE */
var sg=$('#sgrid');
if(sg){var P=[[T('واي بروتين','Whey protein'),T('(مثال)','(demo)'),['banana','strawberry','nuts']],[T('كرياتين','Creatine'),T('(مثال)','(demo)'),['apple','pepper','nuts']],[T('أوميجا 3','Omega 3'),T('(مثال)','(demo)'),['salmon','broccoli','eggs']],[T('سناك بروتين','Protein snack'),T('(مثال)','(demo)'),['nuts','banana','apple']],[T('مولتي فيتامين','Multivitamin'),T('(مثال)','(demo)'),['pepper','apple','avocado']],[T('شيكر','Shaker'),T('(مثال)','(demo)'),['banana','strawberry','apple']]];
sg.innerHTML=P.map(function(p,i){return '<article class="prod"><i class="ntape"></i>'+p[2].map(function(k,j){return '<span class="burst b'+(j+1)+'">'+fx(k,[-12,14,4][j])+'</span>'}).join('')+'<div class="tub"><b>'+p[0]+'</b></div><h3>'+p[0]+'</h3><div class="price">'+T('سعر تجريبي','demo price')+' <small>'+T('مثال','demo')+'</small></div><a class="btn" target="_blank" rel="noopener" href="https://wa.me/201094042817?text='+encodeURIComponent(T('عايز أسأل عن ','I want to ask about ')+p[0])+'">'+T('اسأل عبر واتساب','Ask on WhatsApp')+'</a></article>'}).join('')}
/* BLOG */
var cg=$('#cards');
if(cg){var A=[[T('تغذية','Nutrition'),T('مثال: كام بروتين أحتاج؟','Demo: how much protein do I need?'),T('نص تجريبي قصير يظهر هنا في الكارت.','Short demo text appears here on the card.')],[T('تمرين','Training'),T('مثال: ترتيب أسبوع التمرين','Demo: structuring a training week'),T('نص تجريبي قصير يظهر هنا في الكارت.','Short demo text appears here on the card.')],[T('أسلوب حياة','Lifestyle'),T('مثال: النوم والتعافي','Demo: sleep and recovery'),T('نص تجريبي قصير يظهر هنا في الكارت.','Short demo text appears here on the card.')]];
cg.innerHTML=A.map(function(a,i){return '<button class="post" data-i="'+i+'"><span class="tg">'+a[0]+'</span><h3>'+a[1]+'</h3><p>'+a[2]+'</p></button>'}).join('');
cg.addEventListener('click',function(e){var b=e.target.closest('.post');if(!b)return;var i=+b.dataset.i,r=b.getBoundingClientRect();
var bgd=document.createElement('div');bgd.className='nbg';document.body.appendChild(bgd);requestAnimationFrame(function(){bgd.style.opacity='.9'});
var nb=document.createElement('article');nb.className='nb';nb.innerHTML='<button class="btn x" type="button">'+T('إغلاق ✕','Close ✕')+'</button><span class="tg" style="display:inline-block;background:#FF5A1F;border:2px solid #111;padding:0 10px;font-weight:900">'+A[i][0]+'</span><h2>'+A[i][1]+'</h2><p>'+T('[نص المقال: يتأكد]. ده مقال تجريبي لتجربة شكل الصفحة، والمحتوى الحقيقي هيتكتب بعد موافقة د. إسلام.','Article text: TBC. This is a demo article to preview the page design; real content is written after Dr. Eslam approves.')+'</p><p>'+T('فقرة تجريبية','Demo paragraph')+'</p>';
nb.style.cssText+=';top:'+r.top+'px;left:'+r.left+'px;width:'+r.width+'px;height:'+r.height+'px';document.body.appendChild(nb);
var to={top:'4vh',left:'4vw',width:'92vw',height:'92vh'};var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function close(){var a=nb.animate([{top:to.top,left:to.left,width:to.width,height:to.height},{top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px'}],{duration:rm?1:380,easing:'cubic-bezier(.7,0,.3,1)',fill:'forwards'});bgd.style.opacity=0;a.onfinish=function(){nb.remove();bgd.remove()}}
nb.animate([{top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px'},{top:to.top,left:to.left,width:to.width,height:to.height}],{duration:rm?1:420,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
$('.x',nb).onclick=close;bgd.onclick=close;document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){document.removeEventListener('keydown',esc);close()}})})}
/* DASHBOARD */
var st=$('#stage');
if(st){var W=[[T('اليوم 1: جزء علوي','Day 1: upper body'),[T('تمرين 1 (مثال)','Exercise 1 (demo)'),T('تمرين 2 (مثال)','Exercise 2 (demo)'),T('تمرين 3 (مثال)','Exercise 3 (demo)')]],[T('اليوم 2: جزء سفلي','Day 2: lower body'),[T('تمرين 1 (مثال)','Exercise 1 (demo)'),T('تمرين 2 (مثال)','Exercise 2 (demo)'),T('تمرين 3 (مثال)','Exercise 3 (demo)')]],[T('اليوم 3: راحة','Day 3: rest'),[T('مشي خفيف (مثال)','Light walk (demo)')]]];
var key='dash-w',done=+(localStorage.getItem(key)||0);
function render(){st.innerHTML='';if(done>=W.length){st.innerHTML='<div class="sticky s1"><i class="tape"></i><h3>'+T('خلصت كل التمارين 🎉','All workouts done 🎉')+'</h3><p>'+T('مثال تجريبي. البيانات على جهازك بس.','Demo only. Data stays on your device.')+'</p><button class="btn" id="rs">'+T('من الأول','Start over')+'</button></div>';$('#rs').onclick=function(){done=0;localStorage.setItem(key,0);render()};return}
W.slice(done).forEach(function(w,i){var d=document.createElement('div');d.className='sticky s'+(i%3+1);d.style.zIndex=10-i;d.innerHTML='<i class="tape"></i><h3>'+w[0]+'</h3><ul>'+w[1].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+(i===0?'<button class="btn dn" type="button">'+T('تم ✓','Done ✓')+'</button>':'');st.appendChild(d)});
var b=$('.dn',st);if(b)b.onclick=function(){var n=st.firstElementChild;var a=n.animate([{transform:getComputedStyle(n).transform},{transform:'translate(-130vw,-20vh) rotate(-40deg)',opacity:.4}],{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?1:520,easing:'cubic-bezier(.6,0,.9,.4)',fill:'forwards'});a.onfinish=function(){done++;localStorage.setItem(key,done);render();var nx=st.firstElementChild;if(nx)nx.animate([{transform:'translateX(80vw) rotate(10deg)',opacity:0},{transform:getComputedStyle(nx).transform,opacity:1}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})}}}
render();
/* nutrition notes */
$('#meals').innerHTML=[[T('وجبة 1','Meal 1'),T('مثال يتحدد','demo TBC')],[T('وجبة 2','Meal 2'),T('مثال يتحدد','demo TBC')],[T('وجبة 3','Meal 3'),T('مثال يتحدد','demo TBC')],[T('وجبة 4','Meal 4'),T('مثال يتحدد','demo TBC')]].map(function(m){return '<div class="mini"><i class="tape"></i><b>'+m[0]+'</b><br>'+m[1]+'</div>'}).join('');
/* water */
var wk='dash-water',wc=+(localStorage.getItem(wk)||0),cups=$('#cups'),goal=8;
for(var c=0;c<goal;c++){var bt=document.createElement('button');bt.type='button';bt.setAttribute('aria-label',T('كوب ','Cup ')+(c+1));bt.dataset.i=c;cups.appendChild(bt)}
function wr(){$$('button',cups).forEach(function(b,i){b.className=i<wc?'f':''});$('#wct').textContent=wc+' / '+goal;var td=$('#today');if(td){td.innerHTML=wc>=goal?fx('bottle',-8):'—'}}
cups.onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.i;wc=(wc===i+1)?i:i+1;localStorage.setItem(wk,wc);wr();if(wc>=goal){var td=$('#today');var a=$('#bottle').animate([{transform:'translate(0,0) scale(1)'},{transform:'translate('+(td.getBoundingClientRect().left-$('#bottle').getBoundingClientRect().left)+'px,'+(td.getBoundingClientRect().top-$('#bottle').getBoundingClientRect().top)+'px) scale(.5)'}],{duration:600,easing:'ease-in'})}};
$('#bottle').innerHTML=fx('bottle',-6);wr();
/* cheat */
var ch=$('#cheat'),rest=new Date().getDay()===5;if(rest)ch.classList.add('open');
$('#peek').onclick=function(){ch.classList.toggle('open')};
$('#cheatimg').innerHTML=fx('steak',-8)}
/* static strings */
if(__L==='en'){document.querySelectorAll('[data-en]').forEach(function(e){e.innerHTML=e.dataset.en});var __te=document.documentElement.getAttribute('data-title-en');if(__te)document.title=__te}
})();
