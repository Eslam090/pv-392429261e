(function(){
const SEL=window.PAPER_SEL||'.mn .bx:not(.pp):not(.c-wk), .mn .wc, .pl .c';
let n=0;
function paper(c){
 if(c.nodeType!==1||c.classList.contains('pshed'))return;
 const cs=getComputedStyle(c);
 if(cs.clipPath&&cs.clipPath!=='none')return;
 if(cs.position==='static')c.style.position='relative';
 const f=document.createElement('i'),b=document.createElement('i');
 f.className='psf';b.className='psb';
 f.style.backgroundColor=cs.backgroundColor;
 f.style.backgroundImage=cs.backgroundImage;
 f.style.backgroundSize=cs.backgroundSize;
 f.style.border=cs.border||('3px solid '+cs.color);
 f.style.borderRadius=cs.borderRadius;
 f.style.boxShadow=cs.boxShadow;
 b.style.transform='rotate('+((n++%2)?-1.1:1.1)+'deg)';
 if(c.classList.contains('wc'))b.style.background='#FFFDF6';
 if(c.classList.contains('k'))b.style.background='#EFE3C2';
 c.prepend(b);c.prepend(f);
 c.classList.add('pshed');
}
function scan(r){if(!r||r.nodeType!==1)return;if(r.matches&&r.matches(SEL))paper(r);if(r.querySelectorAll)r.querySelectorAll(SEL).forEach(paper)}
function boot(){scan(document.documentElement);new MutationObserver(ms=>{for(const m of ms)for(const a of m.addedNodes)scan(a)}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
