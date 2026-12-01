(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
(async()=>{
const {data}=await sb.auth.getSession();
if(!data.session){$('need').classList.remove('hide');$('bar').style.display='none';return}
const me=data.session.user.id;
$('app').classList.remove('hide');
const prof=(await sb.from('profiles').select('full_name').eq('id',me).maybeSingle()).data||{};
const fn=(prof.full_name||'').trim().split(/\s+/)[0];
if(fn){$('gname').textContent='يا '+fn;$('who').textContent=prof.full_name}
const logs=(await sb.from('set_logs').select('exercise_id,log_date,done').eq('client_id',me).order('log_date').limit(5000)).data||[];
const days=new Set(logs.filter(l=>l.done).map(l=>l.log_date));
let streak=0,cur=iso(new Date());
if(!days.has(cur))cur=iso(new Date(Date.now()-864e5));
while(days.has(cur)){streak++;cur=iso(new Date(new Date(cur+'T12:00:00').getTime()-864e5))}
$('streak').textContent=streak>0?('إنت واصل: '+ar(streak)+(streak>2?' أيام':streak===2?' يومين':' يوم')+' ورا بعض'):'لسه مسجلتش';
const p=(await sb.from('workout_plans').select('*').eq('client_id',me).order('created_at',{ascending:false}).limit(1)).data||[];
if(!p.length){$('tlist').innerHTML='<div class="tg">مفيش خطة تمرين متسجّلة على الحساب ده لسه.</div>';return}
const plan=p[0];
const exs=(await sb.from('plan_exercises').select('id,section,section_label,sets,name').eq('plan_id',plan.id).order('position')).data||[];
const today=iso(new Date());
const doneToday={};logs.filter(l=>l.done&&l.log_date===today).forEach(l=>doneToday[l.exercise_id]=(doneToday[l.exercise_id]||0)+1);
const secs=[...new Set(exs.map(e=>e.section))];
const lbl=s=>{const e=exs.find(x=>x.section===s);return e&&(e.section_label||s)};
const ck='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5 5L20 7"/></svg>';
const cardio=(plan.cardio||[]).map(c=>`<div class="ti"><span class="ck"></span><span class="cn">${esc(c.title)}</span><span class="ct">كارديو</span></div>`).join('');
const anchor=(plan.start_date||plan.created_at||'').slice(0,10);
if(secs.length===8&&anchor){
 const diff=Math.floor((new Date(today+'T12:00:00')-new Date(anchor+'T12:00:00'))/864e5);
 const cd=((diff%12)+12)%12+1;
 const map=[0,1,2,3,-1,-1,4,5,6,7,-1,-1],si=map[cd-1];
 let html='';
 if(si<0){html=`<div class="ti done"><span class="ck"></span><span class="cn">اليوم ${ar(cd)} من ١٢: راحة</span><span class="ct"></span></div><div class="tg" style="margin:6px 2px">يوم راحة، مفيش تمارين النهارده حسب الجدول.</div>`}
 else{
  const list=exs.filter(e=>e.section===secs[si]);
  const tot=list.reduce((a,e)=>a+(Array.isArray(e.sets)?e.sets.length:0),0);
  const dn=list.reduce((a,e)=>a+Math.min(doneToday[e.id]||0,Array.isArray(e.sets)?e.sets.length:0),0);
  html=`<div class="ti${tot>0&&dn>=tot?' done':''}"><span class="ck">${tot>0&&dn>=tot?ck:''}</span><span class="cn">اليوم ${ar(cd)} من ١٢: ${esc(lbl(secs[si]))}</span><span class="ct">${ar(dn)}/${ar(tot)} مجموعة</span></div>`;
  html+=list.map(e=>{const t=Array.isArray(e.sets)?e.sets.length:0,n=Math.min(doneToday[e.id]||0,t),f=t>0&&n>=t;
   return `<div class="ti${f?' done':''}"><span class="ck">${f?ck:''}</span><span class="cn">${esc(e.name)}</span><span class="ct">${ar(n)}/${ar(t)} مجموعة</span></div>`}).join('');
 }
 $('tlist').innerHTML=html+cardio;
}else{
 const rows=secs.map(s=>{
  const list=exs.filter(e=>e.section===s);
  const tot=list.reduce((a,e)=>a+(Array.isArray(e.sets)?e.sets.length:0),0);
  const dn=list.reduce((a,e)=>a+Math.min(doneToday[e.id]||0,Array.isArray(e.sets)?e.sets.length:0),0);
  const full=tot>0&&dn>=tot;
  return `<div class="ti${full?' done':''}"><span class="ck">${full?ck:''}</span><span class="cn">${esc(lbl(s))}</span><span class="ct">${ar(dn)}/${ar(tot)} مجموعة</span></div>`});
 $('tlist').innerHTML=rows.join('')+cardio||'<div class="tg">مفيش تمارين متسجّلة في الخطة لسه.</div>';
}
})();
})();

;(function __tiles(){try{
 const F={tcal:'calories',tsteps:'steps',twater:'water'};
 const L={calories:'سعرات',steps:'خطوة',water:'كوبايات'};
 const ar0=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 (async()=>{
  const sb=window.__sb||(window.supabase&&window.SB?(window.__sb=supabase.createClient(SB.url,SB.key)):null);
  if(!sb)return;
  const ses=await sb.auth.getSession();if(!ses.data.session)return;
  const me=ses.data.session.user.id;
  const iso0=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const U={calories:'سعر',steps:'خطوة',water:'كوبايات'};
  (async()=>{
   const tr=(await sb.from('coach_targets').select('metric,target').eq('client_id',me).in('metric',['calories','steps','water'])).data||[];
   const T={};tr.forEach(t=>T[t.metric]=t.target);
   for(const [id,f] of Object.entries(F)){const el=document.getElementById(id);if(!el)continue;const tv=el.closest('.tile').querySelector('.tgoal');if(tv){if(T[f]!=null){tv.textContent='الهدف: '+ar0(T[f])+' '+U[f]}else{tv.style.display='none'}}}
  })();
  async function fill(){
   const r=(await sb.from('checkins').select('id,water,steps,calories').eq('user_id',me).eq('week_date',iso0).limit(1)).data||[];
   const c=r[0];
   for(const [id,f] of Object.entries(F)){const el=document.getElementById(id);if(el)el.textContent=c&&c[f]!=null?('النهارده: '+ar0(c[f])+' '+L[f]):'اضغط للتسجيل'}
   return c;
  }
  for(const [id,f] of Object.entries(F)){
   const el=document.getElementById(id);if(!el)continue;
   const tile=el.closest('.tile')||el;tile.style.cursor='pointer';tile.title='اضغط للتسجيل';
   tile.addEventListener('click',async()=>{
    const cur=await fill();
    const v=prompt('سجّل '+L[f]+' النهارده (رقم):',cur&&cur[f]!=null?cur[f]:'');
    if(v===null)return;
    const n=parseInt(v,10);
    if(!(n>=0&&n<1000000)){alert('قيمة مش صحيحة');return}
    let er;
    if(cur){er=(await sb.from('checkins').update({[f]:n}).eq('id',cur.id)).error}
    else{er=(await sb.from('checkins').insert({user_id:me,week_date:iso0,[f]:n})).error}
    if(er)alert('مقدرتش أحفظ: '+er.message);else fill();
   });
  }
  fill();
 })();
}catch(e){}})();
