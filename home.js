(function(){
const $=id=>document.getElementById(id),sb=supabase.createClient(SB.url,SB.key);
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
const exs=(await sb.from('plan_exercises').select('id,section,section_label,sets').eq('plan_id',plan.id).order('position')).data||[];
const today=iso(new Date());
const doneToday={};logs.filter(l=>l.done&&l.log_date===today).forEach(l=>doneToday[l.exercise_id]=(doneToday[l.exercise_id]||0)+1);
const secs=[...new Set(exs.map(e=>e.section))];
const rows=secs.map(s=>{
 const list=exs.filter(e=>e.section===s);
 const tot=list.reduce((a,e)=>a+(Array.isArray(e.sets)?e.sets.length:0),0);
 const dn=list.reduce((a,e)=>a+Math.min(doneToday[e.id]||0,Array.isArray(e.sets)?e.sets.length:0),0);
 const full=tot>0&&dn>=tot;
 const lbl=list[0]&&(list[0].section_label||s);
 return `<div class="ti${full?' done':''}"><span class="ck">${full?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l5 5L20 7"/></svg>':''}</span><span class="cn">${esc(lbl)}</span><span class="ct">${ar(dn)}/${ar(tot)} مجموعة</span></div>`});
const cardio=(plan.cardio||[]).map(c=>`<div class="ti"><span class="ck"></span><span class="cn">${esc(c.title)}</span><span class="ct">كارديو</span></div>`);
$('tlist').innerHTML=rows.join('')+cardio.join('')||'<div class="tg">مفيش تمارين متسجّلة في الخطة لسه.</div>';
})();
})();
