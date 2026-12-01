(function(){
  var d=null;
  function ready(){ return document.body.classList.contains('dsk') && (d=document.getElementById('dsk')) && d.querySelector('.mz') }
  if(!ready()){ var iv=setInterval(function(){ if(ready()){clearInterval(iv);run()} },400); return }
  function run(){
    var mz=d.querySelector('.mz'); if(!mz||d.querySelector('.gbar')) return;
    var map=[['td','اعمله النهارده','✓'],['al','التنبيهات العاجلة','!'],['bk','طلبات حجز الاستشارات','◷'],['vb','الزوار','◎']];
    var ALCHIP=true;
    var secs={};
    map.forEach(function(m){ var s=mz.querySelector('section.pn.'+m[0]); if(s) secs[m[0]]=s; });
    if(!Object.keys(secs).length) return;
    var bar=document.createElement('div'); bar.className='gbar';
    map.forEach(function(m){ var sec=secs[m[0]]; if(!sec&&m[0]!=='al')return;
      var b=document.createElement('button'); b.type='button'; b.className='gb2'; b.dataset.g=m[0];
      var n='0';
      if(m[0]==='td'){n=String(sec.querySelectorAll('.chk').length)}
      else if(m[0]==='al'){n=String((window.__unseenAlerts?window.__unseenAlerts():0))}
      else if(m[0]==='bk'){n=String(sec.querySelectorAll('tbody tr').length)}
      else if(m[0]==='vb'){var g=sec.querySelectorAll('.vsg b'); n=g.length?g[g.length-1].textContent.trim():'—'}
      b.innerHTML='<span class="gi">'+m[2]+'</span>'+m[1]+' <b>'+n+'</b>';
      if(m[0]==='al'&&+n>0)b.className+=' bad';
      bar.appendChild(b);
    });
    mz.parentNode.insertBefore(bar,mz);
    var st=document.createElement('style');
    st.textContent='.gbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 12px}'+'body.dsk #dsk .gbar .gb2{display:inline-flex;align-items:center;gap:8px;background:#fffdf6!important;color:#221f18!important;border:1px solid #d8cfb2!important;border-radius:99px!important;padding:8px 14px!important;font-family:inherit!important;font-size:12.5px!important;font-weight:400!important;cursor:pointer!important;box-shadow:none!important;min-height:0!important;line-height:1.4!important}'+'body.dsk #dsk .gbar .gb2:hover{border-color:#c9a227!important;background:#fdf8e8!important}'+'body.dsk #dsk .gbar .gb2.on{background:#0d0c09!important;border-color:#0d0c09!important;color:#f3e7bd!important}'+'body.dsk #dsk .gbar .gb2 b{font-weight:900!important;color:#a8811a!important}'+'body.dsk #dsk .gbar .gb2.on b{color:#e6c65c!important}'+'body.dsk #dsk .gbar .gb2.bad{border-color:#e6b8b3!important}'+'body.dsk #dsk .gbar .gb2.bad b{color:#b3261e!important}'+'body.dsk #dsk .gbar .gi{width:18px!important;height:18px!important;border-radius:50%!important;background:#0d0c09!important;color:#e6c65c!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:11px!important;flex:none!important}';
    st.textContent+='body.dsk #dsk .mz.gsolo{column-count:1!important;column-width:auto!important}body.dsk #dsk .mz.gsolo section.pn{display:block!important;width:auto!important;max-width:none!important;float:none!important;break-inside:auto!important}';document.head.appendChild(st);
    function pick(k){
      bar.querySelectorAll('.gb2').forEach(function(b){b.classList.toggle('on',b.dataset.g===k)});
      Object.keys(secs).forEach(function(id){secs[id].style.display=(id===k)?'':'none'});if(mz)mz.classList.add('gsolo');
    }
    bar.addEventListener('click',function(e){var b=e.target.closest('.gb2');if(!b)return;if(b.dataset.g==='al'){if(window.__openAlerts)window.__openAlerts();var nb=b.querySelector('b');if(nb)nb.textContent='0';b.classList.remove('bad');return}pick(b.dataset.g);});
    pick('td');
  }
  run();
  setInterval(function(){ if(d && !d.querySelector('.gbar')) run() },1500);
})();
