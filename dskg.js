(function(){
  var d=null;
  function ready(){ return document.body.classList.contains('dsk') && (d=document.getElementById('dsk')) && d.querySelector('.mz') }
  if(!ready()){ var iv=setInterval(function(){ if(ready()){clearInterval(iv);run()} },400); return }
  function skey(){
    try{ for(var i=0;i<localStorage.length;i++){ var x=localStorage.key(i); if(/^pv_seen_/.test(String(x))) return x } }catch(e){}
    return 'pv_seen_x';
  }
  function sall(){ try{ return JSON.parse(localStorage.getItem(skey())||'{}') }catch(e){ return {} } }
  function ssave(o){ try{ localStorage.setItem(skey(),JSON.stringify(o)) }catch(e){} }
  function run(){
    var mz=d.querySelector('.mz'); if(!mz||d.querySelector('.gbar')) return;
    var map=[['td','اعمله النهارده','\u2713'],['al','التنبيهات العاجلة','!'],['bk','طلبات حجز الاستشارات','\u25f7'],['vb','الزوار','\u25ce']];
    var secs={};
    map.forEach(function(m){ var s=mz.querySelector('section.pn.'+m[0]); if(s) secs[m[0]]=s; });
    if(!Object.keys(secs).length) return;
    var seen=sall();
    function keysOf(g){
      var sec=secs[g]; if(!sec) return [];
      if(g==='vb'){ var v=sec.querySelectorAll('.vsg b'); return ['v:'+(v.length?v[v.length-1].textContent.trim():'')] }
      if(g==='td') return [].map.call(sec.querySelectorAll('.chk'),function(e,i){ return 't'+i+':'+String(e.textContent||'').trim().slice(0,60) });
      return [].map.call(sec.querySelectorAll('tbody tr'),function(e,i){ return 'b'+i+':'+String(e.textContent||'').trim().slice(0,60) });
    }
    function unseen(g){
      var ks=keysOf(g), old=seen['c_'+g]||[];
      return ks.filter(function(k){ return old.indexOf(k)<0 }).length;
    }
    function paint(b,g){
      var n, lbl='', gi='';
      map.forEach(function(m){ if(m[0]===g){ lbl=m[1]; gi=m[2] } });
      if(g==='al'){ n=String((window.__unseenAlerts?window.__unseenAlerts():0)) }
      else if(g==='vb'){ var u=unseen(g); var kv=keysOf('vb')[0]||'v:'; n=u>0?kv.replace(/^v:/,''):'0' }
      else { n=String(unseen(g)) }
      b.innerHTML='<span class="gi">'+gi+'</span>'+lbl+(+n>0?' <b>'+n+'</b>':'');
      b.classList.toggle('bad', g==='al' && +n>0);
      b.dataset.n=n;
    }
    var bar=document.createElement('div'); bar.className='gbar';
    map.forEach(function(m){ var sec=secs[m[0]]; if(!sec&&m[0]!=='al')return;
      var b=document.createElement('button'); b.type='button'; b.className='gb2'; b.dataset.g=m[0];
      paint(b,m[0]);
      bar.appendChild(b);
    });
    mz.parentNode.insertBefore(bar,mz);
    var st=document.createElement('style');
    st.textContent='.gbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 12px}'+'body.dsk #dsk .gbar .gb2{display:inline-flex;align-items:center;gap:8px;background:#fffdf6!important;color:#221f18!important;border:1px solid #d8cfb2!important;border-radius:99px!important;padding:8px 14px!important;font-family:inherit!important;font-size:12.5px!important;font-weight:400!important;cursor:pointer!important;box-shadow:none!important;min-height:0!important;line-height:1.4!important}'+'body.dsk #dsk .gbar .gb2:hover{border-color:#c9a227!important;background:#fdf8e8!important}'+'body.dsk #dsk .gbar .gb2.on{background:#0d0c09!important;border-color:#0d0c09!important;color:#f3e7bd!important}'+'body.dsk #dsk .gbar .gb2 b{font-weight:900!important;color:#a8811a!important}'+'body.dsk #dsk .gbar .gb2.on b{color:#e6c65c!important}'+'body.dsk #dsk .gbar .gb2.bad{border-color:#e6b8b3!important}'+'body.dsk #dsk .gbar .gb2.bad b{color:#b3261e!important}'+'body.dsk #dsk .gbar .gi{width:18px!important;height:18px!important;border-radius:50%!important;background:#0d0c09!important;color:#e6c65c!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:11px!important;flex:none!important}';
    st.textContent+='body.dsk #dsk .mz.gsolo{column-count:1!important;column-width:auto!important}body.dsk #dsk .mz.gsolo section.pn{display:block!important;width:auto!important;max-width:none!important;float:none!important;break-inside:auto!important}';document.head.appendChild(st);
    function markSeen(g){ if(g==='al')return; seen=sall(); seen['c_'+g]=keysOf(g); ssave(seen) }
    function pick(k,byUser){
      if(byUser) markSeen(k);
      bar.querySelectorAll('.gb2').forEach(function(b){b.classList.toggle('on',b.dataset.g===k)});
      Object.keys(secs).forEach(function(id){secs[id].style.display=(id===k)?'':'none'});if(mz)mz.classList.add('gsolo');
      if(byUser){ var cb=bar.querySelector('.gb2[data-g="'+k+'"]'); if(cb) paint(cb,k) }
    }
    bar.addEventListener('click',function(e){var b=e.target.closest('.gb2');if(!b)return;if(b.dataset.g==='al'){if(window.__openAlerts)window.__openAlerts();var nb=b.querySelector('b');if(nb)nb.remove();b.classList.remove('bad');return}pick(b.dataset.g,true);});
    pick('td',false);
  }
  run();
  setInterval(function(){ if(d && !d.querySelector('.gbar')) run() },1500);
})();
