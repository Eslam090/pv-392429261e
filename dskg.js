(function(){
  if(!document.body.classList.contains('dsk')) return;
  var d=document.getElementById('dsk'); if(!d) return;
  function run(){
    var mz=d.querySelector('.mz'); if(!mz||d.querySelector('.gbar')) return;
    var map=[['td','اعمله النهارده','✓'],['al','التنبيهات العاجلة','!'],['bk','طلبات حجز الاستشارات','◷'],['vb','الزوار','◎']];
    var secs={};
    mz.querySelectorAll('section.pn').forEach(function(s){var h=s.querySelector('h3');if(!h)return;var t=h.textContent.trim();
      map.forEach(function(m){if(t.indexOf(m[1])>-1)secs[m[0]]=s});});
    if(!Object.keys(secs).length) return;
    var bar=document.createElement('div'); bar.className='gbar';
    map.forEach(function(m){ if(!secs[m[0]])return;
      var b=document.createElement('button'); b.type='button'; b.className='gb2'; b.dataset.g=m[0];
      var n='0';
      if(m[0]==='td'){n=String(secs.td.querySelectorAll('.chk').length)}
      else if(m[0]==='al'){n=String(secs.al.querySelectorAll('.ao').length)}
      else if(m[0]==='bk'){n=String(secs.bk.querySelectorAll('tbody tr').length)}
      else if(m[0]==='vb'){var t2=secs.vb.querySelector('.vsg b');n=t2?t2.textContent.trim():'—'}
      b.innerHTML='<span class="gi">'+m[2]+'</span>'+m[1]+' <b>'+n+'</b>';
      if(m[0]==='al'&&+n>0)b.className+=' bad';
      bar.appendChild(b);
    });
    mz.parentNode.insertBefore(bar,mz);
    var st=document.createElement('style');
    st.textContent='.gbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 12px}'+
      '.gbar .gb2{display:inline-flex;align-items:center;gap:8px;border:1px solid #d8cfb2;background:#fffdf6;border-radius:99px;padding:8px 14px;font-family:inherit;font-size:12.5px;cursor:pointer;color:#221f18}'+
      '.gbar .gb2:hover{border-color:#c9a227;background:#fdf8e8}'+
      '.gbar .gb2.on{background:#0d0c09;border-color:#0d0c09;color:#f3e7bd}'+
      '.gbar .gb2.on b{color:#e6c65c}'+
      '.gbar .gb2 b{font-weight:900;color:#a8811a}'+
      '.gbar .gb2.bad{border-color:#e6b8b3}.gbar .gb2.bad b{color:#b3261e}'+
      '.gbar .gi{width:18px;height:18px;border-radius:50%;background:#0d0c09;color:#e6c65c;display:inline-flex;align-items:center;justify-content:center;font-size:11px}';
    document.head.appendChild(st);
    function pick(k){
      bar.querySelectorAll('.gb2').forEach(function(b){b.classList.toggle('on',b.dataset.g===k)});
      Object.keys(secs).forEach(function(id){secs[id].style.display=(id===k)?'':'none'});
    }
    bar.addEventListener('click',function(e){var b=e.target.closest('.gb2');if(!b)return;pick(b.dataset.g);});
    pick('td');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run); else run();
  var obs=new MutationObserver(function(){if(!d.querySelector('.gbar'))run()});
  obs.observe(d,{childList:true,subtree:false});
})();
