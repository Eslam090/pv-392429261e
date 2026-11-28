/* pricing + FAQ torn-paper look (design from user's image). rollback: ?pf=0 */
(function(){if(/[?&]pf=0/.test(location.search))return;
var S=window.CPS||{};if(!document.getElementById('pf-font')){var fl=document.createElement('link');fl.id='pf-font';fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Rubik:wght@500;700;800;900&display=swap';document.head.appendChild(fl)}
function ar(){return document.documentElement.lang!=='en'}
var O='stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
var A={
brocc:'<svg viewBox="0 0 120 120"><path d="M50 60h20l6 52H44Z" fill="#8FBF3A" '+O+'/><g fill="#2E7D1E" '+O+'><circle cx="34" cy="52" r="24"/><circle cx="62" cy="34" r="28"/><circle cx="88" cy="54" r="24"/><circle cx="60" cy="62" r="22"/></g><g fill="#58A92E"><circle cx="30" cy="46" r="7"/><circle cx="58" cy="26" r="8"/><circle cx="86" cy="48" r="7"/><circle cx="62" cy="58" r="6"/></g></svg>',
egg:'<svg viewBox="0 0 80 100"><path d="M40 4C64 4 76 44 76 66c0 20-14 30-36 30S4 86 4 66C4 44 16 4 40 4Z" fill="#E9A66B" '+O+'/><path d="M22 40c4-14 10-24 18-26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></svg>',
half:'<svg viewBox="0 0 120 160"><path d="M60 6C84 6 90 40 104 80c14 44-6 74-44 74S2 124 16 80C30 40 36 6 60 6Z" fill="#2F6B1A" '+O+'/><path d="M60 20C78 20 83 46 94 80c10 34-5 58-34 58S16 114 26 80C37 46 42 20 60 20Z" fill="#D8EB8A" stroke="#111" stroke-width="3"/><circle cx="60" cy="102" r="27" fill="#8A4B22" '+O+'/><ellipse cx="51" cy="94" rx="9" ry="13" fill="#B0652E" transform="rotate(20 51 94)"/></svg>',
arrow:'<svg viewBox="0 0 120 120"><path d="M14 12C50 6 94 34 92 98" fill="none" stroke="#C8FF2E" stroke-width="7" stroke-linecap="round"/><path d="M68 84l24 22 22-26" fill="none" stroke="#C8FF2E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
cheese:'<svg viewBox="0 0 140 100"><path d="M6 40 70 6l64 30-10 40-60 18L10 76Z" fill="#F5D547" '+O+'/><path d="M10 76 66 62l58 14M66 62 70 6" fill="none" stroke="#111" stroke-width="3"/><circle cx="50" cy="42" r="6" fill="#D9B22A"/><circle cx="92" cy="52" r="5" fill="#D9B22A"/></svg>',
burst:function(c){var p=[],i,a,r,n=14;for(i=0;i<n*2;i++){a=Math.PI*i/n;r=i%2?36:50;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return '<svg viewBox="0 0 100 100"><polygon points="'+p.join(' ')+'" fill="'+c+'" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>'}
};
var css=
'html body #pfpage{position:relative;overflow:hidden;background:#0b0b0b;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:46px 46px}html body #pfpage #plans,html body #pfpage #faq{position:relative;overflow:visible;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important}'+
'html body #plans .bg-food-collage-layer,html body #faq .bg-food-collage-layer,html body #plans>img.pt,html body #faq>img.pt,html body #plans .sh .plate,html body #faq .sh .plate,html body #plans .sh .num,html body #faq .sh .num,html body #plans .plan .ntape,html body #plans .plan .fall,html body #plans .plan .stb,html body #plans .plan .paybtn,html body #plans .plan .badge,html body #faq .qa .ar-i,html body #plans .sh p{display:none!important}'+
'html body #plans .sh,html body #faq .sh{display:flex!important;justify-content:center!important;text-align:center;margin:0 0 34px!important;position:relative}'+
'html body #plans .sh h2,html body #faq .sh h2{display:flex!important;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important;transform:none!important;clip-path:none!important;text-shadow:none!important;color:#111!important;-webkit-text-fill-color:#111!important}'+
'.pfp{display:inline-block;font:900 clamp(1.9rem,4.4vw,3.3rem)/1.2 Rubik,Cairo,sans-serif;color:#111;-webkit-text-fill-color:#111;padding:4px 22px 8px}'+
'.pfp.a{background:#E9E5DA;transform:rotate(-2deg);clip-path:polygon(0 10%,8% 0,24% 7%,44% 0,66% 6%,88% 0,100% 8%,98% 50%,100% 92%,80% 100%,58% 94%,36% 100%,14% 94%,0 100%,2% 50%)}'+
'.pfp.b{background:#C8FF2E;transform:rotate(2deg);padding:4px 12px 8px;clip-path:polygon(0 6%,30% 0,70% 6%,100% 0,100% 94%,60% 100%,30% 94%,0 100%)}'+
'.pfp.c{background:#FF3EA5;transform:rotate(-1deg);box-shadow:inset 0 -10px 0 -2px #F2DE4B;clip-path:polygon(0 8%,12% 0,34% 6%,60% 0,84% 6%,100% 0,99% 52%,100% 100%,76% 94%,50% 100%,24% 94%,8% 100%,0 92%,1% 50%)}'+
'html body #plans .sh>div:not(.plate),html body #faq .sh>div:not(.plate){position:relative}'+
'.pft{position:absolute;top:-22px;left:-36px;z-index:3;padding:2px 12px;background:#FF3EA5;color:#fff;font:900 1rem Rubik,Cairo,sans-serif;transform:rotate(-5deg);border:0;box-shadow:3px 3px 0 #111;-webkit-text-stroke:.5px #111}'+
'html body #plans .plans{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:30px!important;align-items:stretch;max-width:900px;margin:0 auto!important;padding:10px 0 24px}'+
'html body #plans .plan{position:relative;display:flex!important;flex-direction:column;align-items:stretch;text-align:center;padding:30px 26px 28px!important;border:0!important;border-radius:0!important;min-height:0;transform:none!important;background:#ECE8DD!important;color:#111!important;box-shadow:none!important}'+
'html body #plans .plan h3{display:block;margin:0 0 14px!important;font:900 1.35rem/1.25 Rubik,Cairo,sans-serif!important;color:#111!important;-webkit-text-fill-color:#111!important;background:none!important;padding:0!important;transform:none!important}'+
'html body #plans .plan ul{list-style:none;margin:0 0 16px!important;padding:0!important;text-align:start;display:grid;gap:8px;flex:1}'+
'html body #plans .plan li{position:relative;padding:0 18px 0 0!important;font:700 1rem/1.5 Rubik,Cairo,sans-serif;color:#222!important}'+
'html[dir=ltr] body #plans .plan li{padding:0 0 0 18px!important}'+
'html body #plans .plan li::before{content:"";position:absolute;top:.62em;right:2px;width:8px;height:8px;border-radius:50%;background:#7bc20a;border:0;left:auto;transform:none;opacity:1}'+
'html[dir=ltr] body #plans .plan li::before{right:auto;left:2px}'+
'html body #plans .plan li::after{display:none}'+
'html body #plans .plan .price{display:block;text-align:center!important;line-height:1.1!important;margin:0 0 10px!important;padding:10px 8px 10px!important;background:#111!important;color:#C8FF2E!important;transform:rotate(-1deg);box-shadow:none!important;border:0!important;border-radius:0!important;clip-path:polygon(0 6%,10% 0,30% 5%,55% 0,80% 5%,100% 0,99% 50%,100% 100%,76% 95%,50% 100%,24% 95%,6% 100%,0 90%)}'+
'html body #plans .plan .price span{font:900 2.8rem/1 Rubik,Cairo,sans-serif!important;color:#C8FF2E!important;-webkit-text-fill-color:#C8FF2E!important;text-shadow:none!important}'+
'html body #plans .plan .price small{display:block;line-height:1.2;font:800 1rem Rubik,Cairo,sans-serif!important;color:#fff!important;margin-top:4px}'+
'html body #plans .plan .price s.was{display:block;font:800 1.1rem Rubik,Cairo,sans-serif;color:#ff8a5c!important;opacity:.95;text-decoration:line-through;margin-bottom:2px}'+
'html body #plans .plan .est{display:block;margin:0 0 10px;font:700 .72rem Rubik,Cairo,sans-serif;color:#555!important;background:none!important;border:0!important;opacity:.85}'+
'html body #plans .plan .offend{display:block;margin:0 0 10px;font:900 .85rem Rubik,Cairo,sans-serif;color:#111!important;background:#C8FF2E!important;padding:3px 10px;border:2px solid #111!important;align-self:center;transform:rotate(-1.5deg)}'+
'html body #plans .plan .btn{align-self:center;margin:6px 0 0!important;padding:11px 26px!important;border:0!important;border-radius:0!important;background:#F2DE4B!important;color:#111!important;font:900 1.15rem Rubik,Cairo,sans-serif!important;box-shadow:3px 3px 0 #111!important;transform:rotate(-1deg);text-decoration:none}'+
'html body #plans .plan:nth-child(1){background:#ECE8DD repeating-linear-gradient(0deg,rgba(0,0,0,.07) 0 2px,transparent 2px 9px)!important}'+
'html body #plans .plan.hot{background:#0d0d0d!important;color:#fff!important;border:6px solid #FF5A1F!important;box-shadow:0 0 0 2px #111,0 0 28px 6px rgba(255,90,31,.65),inset 0 0 22px rgba(255,90,31,.25)!important;padding-top:34px!important;margin-top:-14px;margin-bottom:-14px;clip-path:none}'+
'html body #plans .plan.hot h3{color:#fff!important;-webkit-text-fill-color:#fff!important;font-size:1.45rem!important}'+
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
'html body #plans .pfb b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:900 1.05rem/1.05 Rubik,Cairo,sans-serif;color:#111;text-align:center}'+
'html body #plans .pfb b i{font:900 1.7rem/1 Rubik,Cairo,sans-serif;font-style:normal}'+
'html body #faq .faq{display:block!important;column-count:2;column-gap:30px;max-width:900px;margin:0 auto!important;align-items:start}'+
'html body #faq .qa{break-inside:avoid;margin-bottom:20px!important;position:relative;background:#F6F4EC!important;border:3px solid #111!important;border-radius:0!important;box-shadow:5px 5px 0 #C8FF2E!important;padding:0!important;margin:0 0 20px!important;color:#111!important}'+
'html body #faq .qa:nth-child(even){transform:rotate(.6deg)}html body #faq .qa:nth-child(odd){transform:rotate(-.5deg)}'+
'html body #faq .qa summary{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px!important;font:900 1.1rem/1.4 Rubik,Cairo,sans-serif!important;color:#111!important;cursor:pointer;list-style:none;background:none!important}'+
'html body #faq .qa summary::-webkit-details-marker{display:none}'+
'html body #faq .qa summary::before{content:"";display:none}'+
'html body #faq .qa summary::after{content:"+"!important;position:static!important;flex:none;width:auto!important;height:auto!important;border:0!important;background:none!important;box-shadow:none!important;font:900 1.9rem/1 Rubik,Cairo,sans-serif!important;color:#111!important;order:2;transform:none!important}'+
'html body #faq .qa[open] summary::after{content:"\\2212"!important}'+
'html body #faq .qa[open] summary{background:linear-gradient(transparent 55%,#C8FF2E 55%,#C8FF2E 92%,transparent 92%) 0 0/100% 100% no-repeat!important;background-clip:padding-box}'+
'html body #faq .qa p{margin:0!important;padding:0 18px 18px!important;font:700 1rem/1.7 Rubik,Cairo,sans-serif!important;color:#222!important;background:none!important;border:0!important}'+
'html body #faq .faq .qa[open]{background:#F6F4EC!important;border:3px solid #111!important;border-radius:0!important;box-shadow:5px 5px 0 #C8FF2E!important}'+
'html body #faq .faq .qa summary::after,html body #faq .faq .qa[open] summary::after{position:static!important;inset:auto!important;width:auto!important;height:auto!important;min-width:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:#111!important;margin:0!important}'+
'html body #faq .faq .qa[open] p{color:#222!important;background:none!important}'+
'html body #pfpage img.sdiv,html body #pfpage .sdiv{display:none!important}html body #pfpage #plans::before,html body #pfpage #plans::after,html body #pfpage #faq::before,html body #pfpage #faq::after{display:none!important;content:none!important}html body #pfpage #plans{padding-top:70px!important}html body #plans{padding-bottom:0!important}html body #faq{padding-top:30px!important;padding-bottom:70px!important}'+
'html body #plans .plan .pfm{display:block;margin:0 0 8px;font:800 .95rem Rubik,Cairo,sans-serif;color:#C8FF2E;text-align:center}html body #plans .plan:not(.hot):not(.vip) .pfm{color:#111}html body #plans .plan .pfsv{display:block;align-self:center;margin:0 0 10px;padding:3px 14px;font:900 .9rem Rubik,Cairo,sans-serif;color:#111;background:#F2DE4B;transform:rotate(-2deg);clip-path:polygon(0 12%,10% 0,35% 8%,62% 0,90% 8%,100% 0,98% 55%,100% 100%,70% 92%,40% 100%,12% 92%,0 100%,2% 50%)}'+
'html body #plans .plan.hot .pfrib{position:absolute;top:-20px;right:50%;transform:translateX(50%) rotate(-1.5deg);z-index:6;padding:5px 22px 8px;font:900 1.05rem Rubik,Cairo,sans-serif;color:#111;background:#C8FF2E;white-space:nowrap;clip-path:polygon(0 10%,8% 0,28% 8%,52% 0,76% 8%,100% 0,98% 52%,100% 92%,74% 100%,50% 92%,26% 100%,6% 92%,0 100%,2% 50%)}'+
'html body #plans .plan .btn.wa{font-size:1.08rem!important}html body #plans .plan.hot .btn.wa{padding:13px 30px!important;animation:pfpulse 2.4s ease-in-out infinite}@keyframes pfpulse{0%,100%{box-shadow:0 0 0 0 rgba(200,255,46,.0)}50%{box-shadow:0 0 0 8px rgba(200,255,46,.28)}}'+
'.pfscr{position:absolute;pointer-events:none;z-index:0;opacity:.95}.pfscr.n{background:#E9E5DA repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 2px,transparent 2px 9px);clip-path:polygon(0 6%,14% 0,38% 7%,60% 0,86% 6%,100% 0,97% 40%,100% 74%,92% 100%,66% 93%,40% 100%,16% 94%,0 100%,3% 55%)}.pfscr.l{background:#C8FF2E;clip-path:polygon(0 0,30% 8%,62% 0,100% 6%,96% 50%,100% 100%,64% 92%,30% 100%,0 94%,4% 48%)}.pfscr.p{background:#FF3EA5;clip-path:polygon(2% 0,36% 7%,70% 0,100% 8%,95% 52%,100% 96%,66% 100%,34% 92%,0 100%,5% 50%)}.pfscr.k{background:#1c1c1c repeating-radial-gradient(circle at 30% 30%,rgba(255,255,255,.14) 0 1px,transparent 1px 5px);clip-path:polygon(0 8%,22% 0,50% 8%,78% 0,100% 10%,96% 50%,100% 92%,70% 100%,40% 93%,12% 100%,0 90%,3% 50%)}'+
'html body #pfpage .pfcta{position:relative;z-index:2;max-width:860px;margin:44px auto 0;padding:26px 28px;display:flex;align-items:center;justify-content:space-between;gap:22px;flex-wrap:wrap;background:#E9E5DA;color:#111;transform:rotate(-.8deg);clip-path:polygon(0 6%,6% 0,24% 5%,46% 0,70% 6%,92% 0,100% 6%,98% 50%,100% 94%,80% 100%,54% 94%,30% 100%,8% 95%,0 100%,2% 50%)}html body #pfpage .pfcta b{font:900 clamp(1.3rem,3vw,1.9rem)/1.3 Rubik,Cairo,sans-serif;color:#111}html body #pfpage .pfcta a{display:inline-block;padding:14px 30px;font:900 1.15rem Rubik,Cairo,sans-serif;color:#111;background:#C8FF2E;border:3px solid #111;box-shadow:5px 6px 0 #111;text-decoration:none;transition:transform .2s,box-shadow .2s}html body #pfpage .pfcta a:hover{transform:translate(-2px,-3px) rotate(-1.5deg);box-shadow:8px 9px 0 #111}'+
'@media(max-width:860px){html body #pfpage .pfcta{flex-direction:column;text-align:center;margin:10px 14px 0}.pfscr.hm{display:none}}'+
'html body #plans .sh h2,html body #faq .sh h2{width:100%!important;max-width:none!important;flex-wrap:nowrap!important;gap:0!important}html body #plans .sh h2 .pfp.a{margin:0 -6px;z-index:2}html body #plans .sh h2 .pfp.c{margin-top:34px;margin-inline-start:-18px}html body #plans .sh,html body #faq .sh{margin-bottom:46px!important;text-align:center}html body #plans .plans{margin-bottom:0!important;gap:34px!important}html body #pfpage #faq{padding-top:64px!important}html body #faq .faq{gap:18px 28px!important}'+
'html body #plans .plan{transition:transform .35s cubic-bezier(.2,.9,.3,1.2),filter .3s,box-shadow .3s}html body #plans .plan:hover{transform:translateY(-8px) rotate(-.6deg);filter:brightness(1.05)}html body #plans .plan.hot:hover{transform:translateY(-10px) scale(1.02)}html body #plans .plan .btn{transition:transform .2s,box-shadow .2s,background .2s}html body #plans .plan .btn:hover{transform:translate(-2px,-3px) rotate(-1.5deg);box-shadow:5px 6px 0 #111}html body #plans .plan .btn:active{transform:translate(1px,1px);box-shadow:none}'+
'html body #faq .qa{transition:transform .25s,box-shadow .25s,background .25s}html body #faq .qa:hover{transform:translate(-2px,-3px)}html body #faq .qa summary{cursor:pointer;transition:background .25s}html body #faq .qa summary::after{transition:transform .35s}html body #faq .qa[open] summary::after{transform:rotate(180deg)}html body #faq .qa[open] p{animation:pfopen .4s ease both}@keyframes pfopen{from{opacity:0;transform:translateY(-10px);max-height:0}to{opacity:1;transform:none;max-height:300px}}'+
'html body #pfpage .pfrv{opacity:0;transform:translateY(28px) scale(.97);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.9,.3,1.2)}html body #pfpage .pfrv.in{opacity:1;transform:none}'+
'@media(max-width:860px){html body #plans .sh h2,html body #faq .sh h2{flex-wrap:wrap!important;gap:4px!important}html body #plans .sh h2 .pfp.c{margin-top:0;margin-inline-start:0}html body #plans .plan:hover{transform:none}}@media(prefers-reduced-motion:reduce){html body #pfpage *{animation:none!important;transition:none!important}html body #pfpage .pfrv{opacity:1;transform:none}}'+
'html body #plans .plan:nth-child(1)::after,html body #plans .plan:nth-child(3)::after{content:"";position:absolute;top:2px;width:64px;height:22px;transform:rotate(-3deg)}'+
'html body #plans .plan:nth-child(1)::after{right:10px;background:#F2DE4B}html body #plans .plan:nth-child(3)::after{left:10px;background:#C8FF2E}'+
'html body #faq .faq .qa summary::before{content:""!important;display:block!important;order:3;width:9px;height:9px;border:solid #111;border-width:0 3px 3px 0;transform:rotate(45deg) translateY(-3px);margin-inline-start:6px;flex:none}'+
'html body #faq .faq .qa summary{justify-content:flex-start!important}html body #faq .faq .qa summary>*,html body #faq .faq .qa summary{text-align:start}'+
'html body #faq .faq .qa summary::after{margin-inline-start:auto!important}'+
'html body #faq .faq .qa.pfm summary{background:linear-gradient(transparent 58%,#C8FF2E 58%,#C8FF2E 94%,transparent 94%) 0 0/70% 100% no-repeat!important}'+
'.pfd{position:absolute;pointer-events:none;z-index:0;filter:drop-shadow(3px 4px 0 rgba(0,0,0,.6))}.pfd svg{display:block;width:100%;height:100%}'+
'#plans .wrap,#faq .wrap{position:relative;z-index:2}'+
'@media(max-width:860px){html body #plans .plans{grid-template-columns:1fr!important;gap:34px!important;max-width:420px}html body #plans .plan.hot{margin:0;order:-1}html body #plans .pfb{width:84px;height:84px;top:-34px;left:6px}html body #plans .plan.hot h3{margin-top:14px!important}html body #faq .faq{column-count:1}.pft{left:0!important;top:-26px!important}html body #faq .qa{transform:none!important}html body #plans .sh h2,html body #faq .sh h2{padding:8px 16px 10px!important}.pfd.m-h{display:none}}';
function jag(seed){var r=seed,pts=[],i;function rnd(){r=(r*9301+49297)%233280;return r/233280}
var N=16;for(i=0;i<=N;i++)pts.push((i*100/N).toFixed(1)+'% '+(rnd()*1.4).toFixed(1)+'%');
for(i=1;i<=7;i++)pts.push((100-rnd()*1.3).toFixed(1)+'% '+(i*100/8).toFixed(1)+'%');
for(i=N;i>=0;i--)pts.push((i*100/N).toFixed(1)+'% '+(100-rnd()*1.4).toFixed(1)+'%');
for(i=7;i>=1;i--)pts.push((rnd()*1.3).toFixed(1)+'% '+(i*100/8).toFixed(1)+'%');return 'polygon('+pts.join(',')+')'}
function put(sec,svg,st,cls){var d=document.createElement('i');d.className='pfd pfx '+(cls||'');d.setAttribute('aria-hidden','true');d.style.cssText=st;d.innerHTML=svg;sec.appendChild(d)}
function go(t){var pl=document.getElementById('plans'),fq=document.getElementById('faq');
if(!pl||!fq||!pl.querySelector('.plan')||!fq.querySelector('.qa')){if(t<80)setTimeout(function(){go(t+1)},200);return}
if(document.getElementById('pf-css'))return;
if(!document.getElementById('pfpage')){var pg=document.createElement('div');pg.id='pfpage';pl.parentNode.insertBefore(pg,pl);pg.appendChild(pl);pg.appendChild(fq)}var st=document.createElement('style');st.id='pf-css';st.textContent=css;document.head.appendChild(st);
[[pl,'Pricing'],[fq,'FAQ']].forEach(function(a){var d=a[0].querySelector('.sh>div:not(.plate)');if(d&&!d.querySelector('.pft')){var l=document.createElement('span');l.className='pft';l.textContent=a[1];d.appendChild(l)}});function ttl(sec,parts){var h=sec.querySelector('.sh h2');if(!h||h.querySelector('.pfp'))return;h.removeAttribute('data-ar');h.removeAttribute('data-en');h.innerHTML=parts.map(function(x){return '<span class="pfp '+x[0]+'">'+x[1]+'</span>'}).join('')}
if(ar()){ttl(pl,[['b','الأسعار'],['a','و'],['c','الاشتراكات']]);ttl(fq,[['a','الأسئلة'],['b','الشائعة']])}else{ttl(pl,[['a','Pricing'],['c','& Plans']]);ttl(fq,[['a','Common'],['b','questions']])}
var P=pl.querySelectorAll('.plan');
[1,3].forEach(function(i){if(P[i-1]&&i!==2)P[i-1].style.clipPath=jag(i*7919)});
var hot=pl.querySelector('.plan.hot');
if(hot&&!hot.querySelector('.pfb')){var b=document.createElement('div');b.className='pfb';b.innerHTML=A.burst('#FF3EA5')+'<b><span>'+(ar()?'خصم':'Off')+'</span><i dir="ltr">20%</i></b>';hot.appendChild(b)}
/* sanitize FAQ draft wording (no bracket text public) */
var ans=[
['المتابعة الأسبوعية فيها متابعة أسبوعية مع د. إسلام، وباقة VIP فيها متابعة يومية مباشرة. الجداول الجاهزة من غير متابعة.','The weekly plan has a weekly check-in with Dr. Eslam, and VIP has direct daily follow-up. Ready plans come without follow-up.'],
['هتلاقي جدولك في لوحة المتدرب بعد الاشتراك.','You will find your plan in the client dashboard after subscribing.'],
['بيتظبط حسب مستواك وإصاباتك.','It is adjusted to your level and injuries.'],
['دلوقتي الاشتراك بيتم عبر واتساب.','For now, subscribing is done through WhatsApp.']];
var box=fq.querySelector('.faq'),base=box.querySelectorAll('.qa');
var ext=[['ما الفرق بين الباقات؟','What is the difference between the plans?','الجداول الجاهزة: خطة تمرين وتغذية لـ 3 شهور من غير متابعة. المتابعة الأسبوعية: متابعة أسبوعية وخطة بتتعدل مع تقدمك. VIP: متابعة يومية مباشرة ومكالمة عند كل تعديل في الدايت.','Ready plans: a 3-month training and nutrition plan with no follow-up. Weekly follow-up: a weekly check-in and a plan that adjusts to your progress. VIP: direct daily follow-up and a call at every diet change.'],['هل يمكنني إلغاء أو تغيير الاشتراك؟','Can I cancel or change my subscription?','تواصل مع د. إسلام على واتساب لتفاصيل تغيير الاشتراك.','Message Dr. Eslam on WhatsApp for subscription change details.']];
if(box&&base.length<6){ext.forEach(function(e){var c=base[base.length-1].cloneNode(true);var sm=c.querySelector('summary');sm.setAttribute('data-ar',e[0]);sm.setAttribute('data-en',e[1]);sm.textContent=ar()?e[0]:e[1];var p=c.querySelector('p');p.setAttribute('data-ar',e[2]);p.setAttribute('data-en',e[3]);p.textContent=ar()?e[2]:e[3];c.removeAttribute('open');box.appendChild(c)})}
var qs=fq.querySelectorAll('.qa');
qs.forEach(function(q,i){var p=q.querySelector('p');if(p&&ans[i]){p.className='';p.setAttribute('data-ar',ans[i][0]);p.setAttribute('data-en',ans[i][1]);p.textContent=ar()?ans[i][0]:ans[i][1]}});
if(qs[0])qs[0].open=true;
/* stickers */
var half=A.half,br=A.brocc,eg=A.egg,bn=S.banana||'',ch=A.cheese,bs=A.burst;
put(pl,half,'width:150px;height:200px;top:30px;left:1%;transform:rotate(-14deg)');
put(pl,bs('#C8FF2E'),'width:60px;height:60px;top:44px;left:13%;transform:rotate(10deg)','m-h');
put(pl,bs('#FF5A1F'),'width:64px;height:64px;top:230px;left:3%;transform:rotate(-8deg)','m-h');
put(pl,br,'width:130px;height:130px;top:150px;left:0;transform:rotate(-8deg)','m-h');
put(pl,ch,'width:140px;height:100px;top:430px;left:0;transform:rotate(-8deg)','m-h');
put(pl,br,'width:120px;height:120px;top:20px;right:1%;transform:rotate(12deg)');
put(pl,bs('#FF3EA5'),'width:64px;height:64px;top:110px;right:6%;transform:rotate(10deg)','m-h');
put(pl,eg,'width:52px;height:66px;top:60px;right:13%;transform:rotate(14deg)','m-h');
put(pl,bs('#FF5A1F'),'width:60px;height:60px;top:190px;right:1%;transform:rotate(-8deg)','m-h');
if(bn){put(pl,bn,'width:170px;height:120px;top:300px;right:-10px;transform:rotate(-70deg)','m-h');put(pl,bn,'width:150px;height:105px;top:360px;right:-8px;transform:rotate(-60deg)','m-h')}
put(pl,half,'width:130px;height:174px;bottom:-30px;left:1%;transform:rotate(20deg)','m-h');
put(fq,A.arrow,'width:100px;height:100px;top:20px;right:18%;transform:rotate(30deg) scaleX(-1)');
put(fq,half,'width:130px;height:174px;bottom:10px;left:0;transform:rotate(16deg)');
put(fq,br,'width:130px;height:130px;top:10px;right:0;transform:rotate(14deg)','m-h');
put(fq,A.egg,'width:56px;height:70px;bottom:90px;right:2%;transform:rotate(-12deg)','m-h');
put(fq,bs('#C8FF2E'),'width:60px;height:60px;top:150px;left:2%;transform:rotate(10deg)','m-h');
put(fq,bs('#FF3EA5'),'width:60px;height:60px;bottom:30px;right:3%;transform:rotate(10deg)','m-h');
put(fq,br,'width:120px;height:120px;bottom:20px;right:9%;transform:rotate(8deg)','m-h');
var fb=fq.querySelector('.faq');if(fb&&!fb.querySelector('.pfa')){var q3=fb.querySelectorAll('.qa')[2];if(q3){var ad=document.createElement('i');ad.className='pfa';ad.setAttribute('aria-hidden','true');ad.style.cssText='position:absolute;top:-14px;left:50%;width:70px;height:34px;pointer-events:none;z-index:3';ad.innerHTML='<svg viewBox="0 0 120 60"><path d="M6 36C40 22 78 20 108 34M92 18l18 16-20 14" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';q3.style.position='relative';q3.appendChild(ad)}}}
try{var rv=document.querySelectorAll('#pfpage .plan,#pfpage .qa');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});rv.forEach(function(x,i){x.classList.add('pfrv');x.style.transitionDelay=(i%3)*90+'ms';io.observe(x)});setTimeout(function(){rv.forEach(function(x){x.classList.add('in')})},6000)}}catch(e){}
go(0);try{var AR=ar();var M=[['333',null,'≈ '],['1,200','وفّر 900 جنيه','≈ '],['2,250','وفّر 2,250 جنيه','≈ ']];var pl=document.getElementById('plans');var PP=pl.querySelectorAll('.plan');PP.forEach(function(p,i){if(p.querySelector('.pfm')||!M[i])return;var pr=p.querySelector('.price');if(!pr)return;var m=document.createElement('span');m.className='pfm';m.textContent=AR?('حوالي '+M[i][0]+' جنيه / شهر'):('≈ '+M[i][0]+' EGP / month');pr.insertAdjacentElement('afterend',m);if(M[i][1]){var v=document.createElement('span');v.className='pfsv';v.textContent=AR?M[i][1]:('Save '+(i==1?'900':'2,250')+' EGP');m.insertAdjacentElement('afterend',v)}if(p.classList.contains('hot')){var r=document.createElement('span');r.className='pfrib';r.textContent=AR?'الباقة المميزة':'Featured plan';p.appendChild(r)}});
var pg=document.getElementById('pfpage');if(pg&&!pg.querySelector('.pfscr')){[['n',150,90,'8%','-2%',-8,''],['l',200,60,'30%','4%',5,''],['p',130,54,'14%','88%',-6,''],['k',170,110,'44%','-3%',7,'hm'],['n',140,100,'52%','92%',-5,'hm'],['l',160,50,'72%','90%',4,'hm'],['p',150,56,'80%','2%',-5,'hm'],['n',120,80,'92%','8%',6,'hm']].forEach(function(a){var d=document.createElement('i');d.className='pfscr '+a[0]+' '+a[6];d.style.cssText='width:'+a[1]+'px;height:'+a[2]+'px;top:'+a[3]+';left:'+a[4]+';transform:rotate('+a[5]+'deg)';pg.insertBefore(d,pg.firstChild)})}
if(pg&&!pg.querySelector('.pfcta')){var c=document.createElement('div');c.className='pfcta';var q=AR?'مش متأكد أنهي باقة تناسبك؟ كلّم د. إسلام على واتساب':'Not sure which plan fits you? Message Dr. Eslam on WhatsApp';var tx=AR?'عايز أعرف أنهي باقة تناسبني':'I want help choosing a plan';c.innerHTML='<b>'+q+'</b><a target="_blank" rel="noopener" href="https://wa.me/201094042817?text='+encodeURIComponent(tx)+'">'+(AR?'ابعت رسالة واتساب':'Send a WhatsApp message')+'</a>';var fl=document.querySelector('#faq .faq');if(fl)fl.insertAdjacentElement('afterend',c);else pg.appendChild(c)}}catch(e){}
})();
