(function(){const colors=['#A73E33','#346354','#3C587A','#A26A24','#70518B','#AF5636','#547744','#9B4D69','#327C81','#82713C','#5D6293','#8D6047'];function paint(){
 if(document.documentElement.classList.contains('ct'))return;const ink='#FFF8E8';
 let st=document.getElementById('ink3css');if(!st){st=document.createElement('style');st.id='ink3css';document.head.appendChild(st)}st.textContent=`
 body .btn:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .cta:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .hm2-ctas a:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .tb:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .tb.on:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body .b:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body button:not(#mbl *):not(#tch *):not(#dsk *):not(header *),body a.b:not(#mbl *):not(#tch *):not(#dsk *):not(header *){background:var(--btn-color,#624F39)!important;color:${ink}!important;border-color:#17120d!important;text-shadow:none!important}
 body.gold .card .nm,body.gold .card .sub,body.gold .kpi>div *{color:#17120d!important}body.gold .card button,body.gold .box button{color:#fff8e8!important}body .tb.on{outline:2px solid #17120d!important;outline-offset:2px}
 body button:disabled{opacity:1;color:#17120D!important;-webkit-text-fill-color:#17120D!important;filter:saturate(.5)}
 body .pot h2,body .bub{background:var(--accent-color,#346354)!important;color:${ink}!important}
 body a[style*="--btn-color"]:not(#mbl *):not(#tch *):not(#dsk *):not(header *):not(.wab){background:var(--btn-color)!important;color:${ink}!important}
 `;
 const groups=[...document.querySelectorAll('button,a.b,.tb,input[type=submit],.ac a,.btn,.cta,.nav a,.hm2-ctas a')].filter(e=>!(e.closest&&e.closest('#mbl,#tch,#dsk,header')));let k=0;
 for(const e of groups){e.style.setProperty('--btn-color',colors[k++%colors.length]);}
 const headings=[...document.querySelectorAll('.pot h2,.bub')];headings.forEach((e,i)=>e.style.setProperty('--accent-color',colors[(i+1)%colors.length]));
 const lightSets=[['#EFE2CB','#DEE9DF','#DFE7ED','#F0E6CC','#E9DFE8','#F1DFD2','#E4E8D5','#EEDDE3'],['#F2E2D7','#E0EBE5','#E1E9F1','#F2EBD5','#ECE2ED','#F3E3CF','#E7ECD8','#EFE1E7'],['#EBDAC2','#D9E5D6','#DCE5EC','#F0E3BA','#E3D9E9','#EDD9C8','#DDE5CC','#EAD8DF']];
 const tints=lightSets[2];
 const boxes=[...document.querySelectorAll('.po,.c,.mg,.qk,.wk,.pot,.tbp,.ac,.mb,.ckc,.mcd,.mc,.np,.box,.card,.plan,.cz-card,.kpi>div')].filter(e=>e.getBoundingClientRect().width>20&&!(e.closest&&e.closest('#mbl,#tch,#dsk,header'))&&!(e.closest&&e.closest('a.sig,.pvi')));
 boxes.forEach((e,i)=>{e.style.setProperty('background',tints[i%tints.length],'important');e.style.setProperty('color','#17120D','important');e.style.setProperty('border-bottom-color',colors[i%colors.length],'important')});
 // Cover styled links and navigation controls not covered by the shared button class.
 const extra=[...document.querySelectorAll('a')].filter(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>40&&r.height>25&&(c.borderTopStyle==='solid'||c.backgroundColor!=='rgba(0, 0, 0, 0)')&&!e.closest('.pot')&&!(e.closest&&e.closest('#mbl,#tch,#dsk,header,a.sig,.wab,[data-ink4]'))});
 for(const e of extra){if(!e.style.getPropertyValue('--btn-color'))e.style.setProperty('--btn-color',colors[k++%colors.length]);}

}let timer;const ob=new MutationObserver(ms=>{if(ms.some(m=>m.target.nodeName!=='STYLE'&&m.target.id!=='ink3css')){clearTimeout(timer);timer=setTimeout(paint,100)}});ob.observe(document.body,{childList:true,subtree:true});paint()
 /* --- readable-ink pass: text always contrasts with the surface it sits on --- */
 const INK='#17120D', PAPER='#FFF8E8';
 function _p(c){const m=(c||'').match(/[\d.]+/g);return m&&m.length>=3?m.slice(0,3).map(Number):null}
 function _lum(c){const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])}
 function _bg(el){let e=el;while(e&&e!==document.documentElement){const cs=getComputedStyle(e);
   const p=(cs.backgroundColor||'').match(/[\d.]+/g);
   if(p&&p.length>=3&&(p.length<4||parseFloat(p[3])>.6))return {c:p.slice(0,3).map(Number),stop:e};
   e=e.parentElement}
   const p=((getComputedStyle(document.body).backgroundColor)||'').match(/[\d.]+/g);
   return {c:p&&p.length>=3?p.slice(0,3).map(Number):[255,255,255],stop:document.body};}
 function _ratio(a,b){const L1=_lum(a),L2=_lum(b);return (Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05)}
 function _imgBehind(e,stop){
   const r=e.getBoundingClientRect(); if(r.width<2||r.height<2)return false;
   let a=e.parentElement,d=0;
   while(a&&a!==stop&&d<4){
     for(const im of a.querySelectorAll('img,picture,video,canvas')){
       const q=im.getBoundingClientRect(); if(q.width<40)continue;
       const ix=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left));
       const iy=Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top));
       if(ix*iy>0.4*r.width*r.height)return true;
     }
     a=a.parentElement;d++;
   }
   return false;
 }
 function tokens(){
   if(document.getElementById('rd4tokens'))return;
   const st=document.createElement('style');st.id='rd4tokens';
   st.textContent='';
   document.head.appendChild(st);
   document.querySelectorAll('.psub,#pfn4 h2.t,.pfx2 .sub,#plans .plan.hot h3,#plans .plan.hot li,#plans .plan.hot .pfm,#plans .plan.vip .pfm,section#calc #calc-res .cph span,section#calc #calc-res .mg.mgf,section#calc #calc-res .mg.mgf *').forEach(function(e){e.setAttribute('data-ink4','1');e.style.setProperty('color','#17120D','important');e.style.setProperty('-webkit-text-fill-color','#17120D','important');e.style.setProperty('text-shadow','none','important')});
 }
 function ink(){
   tokens();
   document.querySelectorAll('a.sig').forEach(a=>{a.style.setProperty('background','transparent','important');a.style.setProperty('box-shadow','none','important')});
   const els=document.querySelectorAll('body *');
   for(const e of els){
     if(e.closest('#mbl,#tch,#dsk,a.sig,.pvi,.pvh,[data-ink4]'))continue;
     let own=false;for(const n of e.childNodes){if(n.nodeType===3&&n.textContent.trim()){own=true;break}}
     if(!own)continue;
     const cs=getComputedStyle(e);
     if(cs.display==='none'||cs.visibility==='hidden'||parseFloat(cs.opacity)<.25)continue;
     const bg=_bg(e);if(!bg)continue;
     const b=bg.c;
     if(_imgBehind(e,bg.stop))continue;
     const cur=_p(cs.color);if(!cur)continue;
     if(_ratio(cur,b)>=4.2)continue;
     const want=_lum(b)>.42?INK:PAPER;
     e.style.setProperty('color',want,'important');
     e.style.setProperty('-webkit-text-fill-color',want,'important');
   }
 }
 let _t;const _run=()=>{clearTimeout(_t);_t=setTimeout(ink,240)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',_run);else _run();
 new MutationObserver(ms=>{if(ms.some(m=>m.target.nodeName!=='STYLE'))_run()}).observe(document.documentElement,{childList:true,subtree:true});
 addEventListener('load',_run);setTimeout(_run,1200);setTimeout(_run,3000);
})();
