/* الكروت المقطوعة الحواف (mask) كانت بتقص الدبوس والتاج اللي طالعين برا الكارت. بنزوّد للماسك شريط فوق الكارت. */
(function(){
function fix(){
  document.querySelectorAll('.mn .hg>.bx, .mn .hg>.wc').forEach(c=>{
    if(c.dataset.pfx)return;
    const cs=getComputedStyle(c),mi=cs.webkitMaskImage||cs.maskImage;
    if(!mi||mi==='none')return;
    c.dataset.pfx='1';
    const L=(p,a)=>{const v=cs.getPropertyValue(p)||'';return v?v+', '+a:a};
    const set=(pre)=>{
      c.style.setProperty(pre+'mask-image',mi+', linear-gradient(#000,#000)');
      c.style.setProperty(pre+'mask-size',L(pre+'mask-size','100% 100%').replace(/^, /,'')+'');
    };
    const sz=cs.getPropertyValue('-webkit-mask-size')||'100% 100%',ps=cs.getPropertyValue('-webkit-mask-position')||'0% 0%',rp=cs.getPropertyValue('-webkit-mask-repeat')||'no-repeat';
    const apply=pre=>{
      c.style.setProperty(pre+'mask-image',mi+', linear-gradient(#000,#000)');
      c.style.setProperty(pre+'mask-size',sz+', calc(100% + 60px) 44px');
      c.style.setProperty(pre+'mask-position',ps+', -30px -44px');
      c.style.setProperty(pre+'mask-repeat',rp+', no-repeat');
    };
    apply('-webkit-');apply('');
    c.style.setProperty('mask-clip','border-box, no-clip');c.style.setProperty('-webkit-mask-clip','border-box, no-clip');
  });
}
addEventListener('load',()=>{fix();setTimeout(fix,800);setTimeout(fix,2500)});
new MutationObserver(()=>fix()).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
})();
