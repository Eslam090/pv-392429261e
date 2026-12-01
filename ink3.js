(function(){const colors=['#A73E33','#346354','#3C587A','#A26A24','#70518B','#AF5636','#547744','#9B4D69','#327C81','#82713C','#5D6293','#8D6047'];function paint(){
 const ink='#FFF8E8';
 let st=document.getElementById('ink3css');if(!st){st=document.createElement('style');st.id='ink3css';document.head.appendChild(st)}st.textContent=`
 body .btn:not(#mbl *):not(#tch *),body .cta:not(#mbl *):not(#tch *),body .hm2-ctas a:not(#mbl *):not(#tch *),body .tb:not(#mbl *):not(#tch *),body .tb.on:not(#mbl *):not(#tch *),body .b:not(#mbl *):not(#tch *),body button:not(#mbl *):not(#tch *),body a.b:not(#mbl *):not(#tch *){background:var(--btn-color,#624F39)!important;color:${ink}!important;border-color:#17120d!important;text-shadow:none!important}
 body.gold .card .nm,body.gold .card .sub,body.gold .kpi>div *{color:#17120d!important}body.gold .card button,body.gold .box button{color:#fff8e8!important}body .tb.on{outline:2px solid #17120d!important;outline-offset:2px}
 body button:disabled{opacity:.58}
 body .pot h2,body .bub{background:var(--accent-color,#346354)!important;color:${ink}!important}
 body a[style*="--btn-color"]:not(#mbl *):not(#tch *){background:var(--btn-color)!important;color:${ink}!important}
 `;
 const groups=[...document.querySelectorAll('button,a.b,.tb,input[type=submit],.ac a,.btn,.cta,.nav a,.hm2-ctas a')].filter(e=>!(e.closest&&e.closest('#mbl,#tch')));let k=0;
 for(const e of groups){e.style.setProperty('--btn-color',colors[k++%colors.length]);}
 const headings=[...document.querySelectorAll('.pot h2,.bub')];headings.forEach((e,i)=>e.style.setProperty('--accent-color',colors[(i+1)%colors.length]));
 const lightSets=[['#EFE2CB','#DEE9DF','#DFE7ED','#F0E6CC','#E9DFE8','#F1DFD2','#E4E8D5','#EEDDE3'],['#F2E2D7','#E0EBE5','#E1E9F1','#F2EBD5','#ECE2ED','#F3E3CF','#E7ECD8','#EFE1E7'],['#EBDAC2','#D9E5D6','#DCE5EC','#F0E3BA','#E3D9E9','#EDD9C8','#DDE5CC','#EAD8DF']];
 const tints=lightSets[2];
 const boxes=[...document.querySelectorAll('.po,.c,.mg,.qk,.wk,.pot,.tbp,.ac,.mb,.ckc,.mcd,.mc,.np,.box,.card,.plan,.cz-card,.kpi>div')].filter(e=>e.getBoundingClientRect().width>20&&!(e.closest&&e.closest('#mbl,#tch')));
 boxes.forEach((e,i)=>{e.style.setProperty('background',tints[i%tints.length],'important');e.style.setProperty('color','#17120D','important');e.style.setProperty('border-bottom-color',colors[i%colors.length],'important')});
 // Cover styled links and navigation controls not covered by the shared button class.
 const extra=[...document.querySelectorAll('a')].filter(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>40&&r.height>25&&(c.borderTopStyle==='solid'||c.backgroundColor!=='rgba(0, 0, 0, 0)')&&!e.closest('.pot')&&!(e.closest&&e.closest('#mbl,#tch'))});
 for(const e of extra){if(!e.style.getPropertyValue('--btn-color'))e.style.setProperty('--btn-color',colors[k++%colors.length]);}

}let timer;const ob=new MutationObserver(ms=>{if(ms.some(m=>m.target.nodeName!=='STYLE'&&m.target.id!=='ink3css')){clearTimeout(timer);timer=setTimeout(paint,100)}});ob.observe(document.body,{childList:true,subtree:true});paint()})();