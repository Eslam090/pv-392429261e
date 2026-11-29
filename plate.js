/* plate preview: ?plate=1..5 */
(function(){var m=location.search.match(/[?&]plate=([0-5])/);if(m&&m[1]=='0')return;var n=m?+m[1]:2;
function ld(src,cb){var s=document.createElement('script');s.src=src+'?v=20261129a';s.onload=cb;document.head.appendChild(s)}
var CFG={
1:{px:19,tx:52,tw:40,patch:1,tone:'l',sx:3,mbx:'50%'},
2:{px:16,tx:50,tw:40,patch:0,tone:'l',sx:3,mbx:'20%'},
3:{px:19,tx:52,tw:40,patch:1,tone:'l',sx:3,mbx:'50%'},
4:{px:21,tx:53,tw:40,patch:1,tone:'l',sx:3,mbx:'50%'},
5:{px:17,tx:51,tw:40,patch:1,tone:'d',sx:3,mbx:'50%'}};
var C=CFG[n];
var T1='polygon(2% 6%,12% 0,26% 5%,42% 1%,58% 6%,74% 0,90% 4%,100% 10%,97% 34%,100% 56%,96% 80%,100% 100%,80% 97%,60% 100%,40% 96%,22% 100%,6% 97%,0 74%,3% 50%,0 28%)';
var css='html.pv .hero2,html.pv .hm2{display:none!important}'+
'html.pv body{background:transparent!important}'+
'html.pv body::before{content:"";position:fixed;inset:0;z-index:-1;background:linear-gradient(rgba(10,10,10,'+(C.tone=='d'?'.5':'.58')+'),rgba(10,10,10,'+(C.tone=='d'?'.5':'.58')+')),var(--plate) center/cover no-repeat}'+
'.pvh{position:relative;height:clamp(640px,55vw,830px);overflow:hidden;margin:0;isolation:isolate;clip-path:polygon(0 0,100% 0,100% 98.4%,96% 100%,90% 98.6%,82% 100%,72% 98.4%,62% 100%,52% 98.6%,42% 100%,32% 98.4%,22% 100%,12% 98.6%,5% 100%,0 98.6%);margin-bottom:-6px}'+
'.pvh-bg{position:absolute;inset:0;background-size:cover;background-position:center;background-repeat:no-repeat;z-index:0}'+
'.pvh-person{position:absolute;bottom:0;left:'+C.px+'%;height:93%;width:auto;z-index:3;filter:drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(8px 8px 0 rgba(17,17,17,.75));pointer-events:none}'+
'.pvh-star{position:absolute;left:'+C.sx+'%;top:3%;width:clamp(130px,15vw,210px);aspect-ratio:1;z-index:4;transform:rotate(-8deg)}'+
'.pvh-star svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}'+
'.pvh-star div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Cairo,sans-serif;font-weight:900;color:#111;line-height:1}'+
'.pvh-star .o1{font-size:clamp(1rem,1.9vw,1.7rem)}.pvh-star .o2{font-size:clamp(2.2rem,4.6vw,4rem)}'+
'.pvh-txt{position:absolute;left:'+C.tx+'%;width:'+C.tw+'%;top:50%;transform:translateY(-50%);z-index:5;display:flex;flex-direction:column;align-items:flex-start;gap:16px;padding:'+(C.patch?'38px 40px':'0')+';direction:rtl;font-family:Cairo,sans-serif;color:'+(C.tone=='d'?'#FFF4E0':'#111')+'}'+
(C.patch?'.pvh-txt::before,.pvh-txt::after{content:"";position:absolute;inset:0;z-index:-1;clip-path:'+T1+'}.pvh-txt::before{background:'+(C.tone=='d'?'#C8FF2E':'#111')+';transform:translate(7px,7px)}.pvh-txt::after{background:'+(C.tone=='d'?'#17181a':'#FFF4E0')+'}':'')+
'.pvh h1{margin:0;font-weight:900;font-size:clamp(2.1rem,4vw,3.9rem);line-height:1.2;color:inherit}'+
'.pvh h1 span,.pvh h1 em,.pvh .psub,.pvh .pb span{-webkit-text-fill-color:currentColor!important}.pvh h1 span{display:block;'+(C.tone=='d'?'':'text-shadow:0 0 14px rgba(255,244,224,.9)')+'}'+
'.pvh h1 em{font-style:normal;display:inline-block;background:#C8FF2E;color:#111;padding:0 .3em .05em;box-shadow:5px 5px 0 #111;transform:rotate(-1.5deg);margin-top:6px}'+
'.pvh .psub{margin:0;font-weight:700;font-size:clamp(.9rem,1.25vw,1.1rem);line-height:1.8;color:inherit;'+(C.tone=='d'?'':'text-shadow:0 0 10px rgba(255,244,224,.95)')+'}'+
'.pvh .pcta{display:flex;gap:14px;flex-wrap:wrap}'+
'.pvh .pb{display:inline-flex;align-items:center;gap:8px;border:4px solid #111;border-radius:999px;padding:12px 26px;font-weight:900;font-size:1.05rem;text-decoration:none;box-shadow:5px 5px 0 #111;color:#111;white-space:nowrap}'+
'.pvh .pb1{background:#FF5A1F}.pvh .pb2{background:#fff}'+
'@media(max-width:799px){.pvh{height:auto;min-height:820px;display:flex;flex-direction:column;justify-content:flex-end}'+
'.pvh-bg{background-position:'+C.mbx+' center}'+
'.pvh-person{left:50%;transform:translateX(-50%);height:50%;bottom:auto;top:56px}'+
'.pvh-star{left:auto;right:4%;top:14px;width:118px}.pvh-star .o1{font-size:.95rem}.pvh-star .o2{font-size:2rem}'+
'.pvh-txt{position:relative;left:auto;top:auto;transform:none;width:auto;margin:0 14px 40px;padding:30px 24px;gap:12px;color:#111}'+
'.pvh-txt::before{content:"";position:absolute;inset:0;z-index:-1;clip-path:'+T1+';background:#111;transform:translate(6px,6px)}.pvh-txt::after{content:"";position:absolute;inset:0;z-index:-1;clip-path:'+T1+';background:'+(C.tone=='d'?'#17181a':'#FFF4E0')+'}'+
'.pvh-txt{color:'+(C.tone=='d'?'#FFF4E0':'#111')+'}.pvh h1{font-size:2rem}.pvh h1 span,.pvh .psub{text-shadow:none}.pvh .psub{font-size:.88rem;line-height:1.7}.pvh .pb{padding:10px 18px;font-size:.95rem}}';
function go(){
var h=document.querySelector('.hero2');if(!h)return;
var h1=h.querySelector('h1'),sub=h.querySelector('.sub'),as=h.querySelectorAll('.ctas a');
var spans=h1.querySelector('span'),em=h1.querySelector('em');
function t(e,c){return '<'+c+' data-ar="'+e.getAttribute('data-ar')+'" data-en="'+e.getAttribute('data-en')+'">'+e.textContent+'</'+c+'>'}
var a1=as[0],a2=as[1];
var wa=a1.querySelector('span');
var burst='';var p=[],i,a,r;for(i=0;i<24;i++){a=i*Math.PI/12;r=i%2?36:49;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}
burst='<svg viewBox="0 0 100 100"><polygon points="'+p.join(' ')+'" fill="#111" transform="translate(2.5 3)"/><polygon points="'+p.join(' ')+'" fill="#FFF4E0" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/></svg>';
var el=document.createElement('section');el.className='pvh';
el.innerHTML='<div class="pvh-bg"></div><img class="pvh-person" alt="د. إسلام راشد" src="'+window.__PERSON+'"><div class="pvh-star">'+burst+'<div><span class="o1" data-ar="خصم" data-en="Save">خصم</span><span class="o2">20%</span></div></div>'+
'<div class="pvh-txt"><h1>'+t(spans,'span')+t(em,'em')+'</h1>'+t(sub,'p').replace('<p ','<p class="psub" ')+
'<div class="pcta"><a class="pb pb1" href="'+a1.getAttribute('href')+'" target="_blank" rel="noopener">'+t(wa,'span')+'</a><a class="pb pb2" href="'+a2.getAttribute('href')+'">'+t(a2,'span')+'</a></div></div>';
el.querySelector('.pvh-bg').style.backgroundImage='url('+window.__PLATE+')';
var st=document.createElement('style');st.textContent='html.pv{--plate:url('+window.__PLATE+')}'+css;document.head.appendChild(st);
document.documentElement.classList.add('pv');
h.parentNode.insertBefore(el,h);
setTimeout(function(){window.dispatchEvent(new Event('resize'))},800)}
ld('pl'+n+'.js',function(){ld('plperson.js',function(){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})});
})();

(function(){var q=document.createElement("script");q.src="cp.js?v=20261129a";document.head.appendChild(q)})();
