/* الكروت المقطوعة الحواف (mask) كانت بتقص الدبوس والتاج والشريط اللي طالعين برا الكارت.
   بنزوّد للماسك مستطيلات صغيرة بس حوالين العناصر دي (من غير ما نكشف حواف الورق). */
(function(){
function px(v,base){v=String(v||'');if(v.endsWith('%'))return parseFloat(v)/100*base;return parseFloat(v)||0}
function fix(){
  document.querySelectorAll('.mn .hg>.bx, .mn .hg>.wc').forEach(c=>{
    const cs=getComputedStyle(c),mi=cs.webkitMaskImage||cs.maskImage;
    if(!mi||mi==='none')return;
    const W=c.offsetWidth,R=c.getBoundingClientRect();
    const boxes=[];
    c.querySelectorAll(':scope>.pin, :scope>.wkc, :scope>.newb').forEach(e=>{
      const r=e.getBoundingClientRect();if(!r.width||r.top>=R.top+2)return;
      boxes.push([r.left-R.left-6,r.top-R.top-6,r.width+12,R.top-r.top+16]);
    });
    ['::before','::after'].forEach(p=>{
      const s=getComputedStyle(c,p);
      if(s.content==='none'||s.position!=='absolute')return;
      const t=px(s.top,c.offsetHeight);if(!(t<0))return;
      let l=s.left==='auto'?(W-px(s.right,W)-px(s.width,W)):px(s.left,W);
      boxes.push([l-8,t-8,px(s.width,W)+16,-t+14]);
    });
    const key=JSON.stringify(boxes.map(b=>b.map(Math.round)));
    if(c.dataset.pfx===key)return;
    c.dataset.pfx=key;
    const base=c.dataset.pfb||(c.dataset.pfb=mi);
    const sz=c.dataset.pfs||(c.dataset.pfs=cs.getPropertyValue('mask-size')||'100% 100%');
    const ps=c.dataset.pfp||(c.dataset.pfp=cs.getPropertyValue('mask-position')||'0% 0%');
    const rp=c.dataset.pfr||(c.dataset.pfr=cs.getPropertyValue('mask-repeat')||'no-repeat');
    if(!boxes.length)return;
    const g='linear-gradient(#000,#000)';
    const mk=(arr,v)=>arr.join(', ');
    const img=[base].concat(boxes.map(()=>g)).join(', ');
    const size=[sz].concat(boxes.map(b=>Math.max(1,Math.round(b[2]))+'px '+Math.max(1,Math.round(b[3]))+'px')).join(', ');
    const pos=[ps].concat(boxes.map(b=>Math.round(b[0])+'px '+Math.round(b[1])+'px')).join(', ');
    const rep=[rp].concat(boxes.map(()=>'no-repeat')).join(', ');
    const clip=['border-box'].concat(boxes.map(()=>'no-clip')).join(', ');
    for(const pre of ['-webkit-','']){
      c.style.setProperty(pre+'mask-image',img);c.style.setProperty(pre+'mask-size',size);
      c.style.setProperty(pre+'mask-position',pos);c.style.setProperty(pre+'mask-repeat',rep);
    }
    c.style.setProperty('mask-clip',clip);c.style.setProperty('-webkit-mask-clip',clip);
  });
}
addEventListener('load',()=>{fix();setTimeout(fix,800);setTimeout(fix,2500)});
addEventListener('resize',()=>setTimeout(fix,200));
})();
