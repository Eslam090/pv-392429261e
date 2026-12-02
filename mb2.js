/* Dr Eslam — mobile dashboard (rebuild). Data only, brand shell new. */
(function(){
const $=id=>document.getElementById(id);
const sb=window.__sb||(window.__sb=supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,NOW=Date.now();
const dts=d=>new Date(String(d).length<=10?d+'T00:00:00':d).getTime();
const age=d=>Math.floor((NOW-dts(d))/DAY);
const nm=p=>p.full_name||'بدون اسم';
const ini=n=>{const a=String(n||'?').trim().split(/\s+/);return (a[0][0]||'?')+(a[1]?a[1][0]:'')};
const ago=d=>{if(d==null)return 'لسه ما بدأ';const a=age(d);return a<=0?'النهاردة':a===1?'امبارح':a===2?'من يومين':a+' يوم'};
const fd=(d,o)=>new Date(d+(String(d).length<=10?'T00:00:00':'')).toLocaleDateString('ar-EG-u-nu-latn',o||{day:'numeric',month:'short'});
const num=n=>Number(n||0).toLocaleString('en-US');
const TGT=10000;

let P=[],C=[],W=[],K=[],N=[],A=[],DP=[],WP=[],PX=[],MSG=[],me=null,uid=null;
let V={v:'home',tid:null,pay:false,msg:''};

/* ---------- data helpers ---------- */
function wts(id){return W.filter(r=>r.user_id===id).map(r=>({d:r.log_date,v:(r.weight!=null?r.weight:r.kg)})).filter(x=>x.v!=null).sort((a,b)=>a.d<b.d?-1:1)}
function stat(p){const cs=C.filter(r=>r.user_id===p.id).sort((a,b)=>a.week_date<b.week_date?1:-1),w=wts(p.id),ks=K.filter(r=>r.user_id===p.id);
 const acts=[...cs.map(r=>r.week_date),...ks.map(r=>r.log_date),...w.map(x=>x.d)].filter(Boolean).sort(),la=acts[acts.length-1]||null;
 const ad=cs.find(r=>r.adherence!=null);
 return {p,cs,w,ks,la,ad:ad?ad.adherence:null,lw:w.length?w[w.length-1].v:null,late:!la||age(la)>=7,fresh:!la,days:la?age(la):null}}
function mSpk(id){const m={};C.filter(r=>r.user_id===id&&r.weight!=null).forEach(r=>m[r.week_date]=+r.weight);W.filter(r=>r.user_id===id).forEach(r=>{const v=(r.weight!=null?r.weight:r.kg);if(v!=null)m[r.log_date]=+v});const vs=Object.keys(m).sort().map(d=>m[d]);
 if(vs.length<2)return '<svg class="mb-sp" viewBox="0 0 96 30"><path d="M2 24H94" fill="none" stroke="#C9BFA4" stroke-width="2.5"/></svg>';
 const mn=Math.min(...vs),mx=Math.max(...vs),r=mx-mn||1,pt=vs.map((v,i)=>[2+i*92/(vs.length-1),24-(v-mn)/r*20]);
 const d=pt.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
 return `<svg class="mb-sp" viewBox="0 0 96 30" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#17120D" stroke-width="2.5" vector-effect="non-scaling-stroke"/><circle cx="${pt[pt.length-1][0].toFixed(1)}" cy="${pt[pt.length-1][1].toFixed(1)}" r="2.4" fill="#B3261E"/></svg>`}
function planOf(id){return WP.filter(x=>x.client_id===id).sort((a,b)=>a.created_at<b.created_at?1:-1)[0]||null}
function waNum(id){const a=A.find(x=>x.user_id===id);let d=String((a&&a.phone)||'').replace(/[^0-9]/g,'');if(!d)return '';if(d.startsWith('00'))d=d.slice(2);else if(d.startsWith('0'))d='20'+d.slice(1);return d.length>=10&&d.length<=15?d:''}
function pays(){return N.map(r=>{const m=/^PAY\|([0-9.]+)\|(\d{4}-\d{2}-\d{2})\|(\d+)\|?(.*)$/.exec(String(r.note||''));return m?{amt:+m[1],date:m[2],months:+m[3],name:m[4]||'',cid:r.client_id}:null}).filter(Boolean)}
function monthCollected(){const p=pays(),d=new Date(),y=d.getFullYear(),mo=d.getMonth(),s=new Date(y,mo,1).getTime(),e=new Date(y,mo+1,1).getTime();return p.filter(x=>{const t=dts(x.date);return t>=s&&t<e}).reduce((a,b)=>a+b.amt,0)}
const unread=()=>MSG.filter(m=>m.recipient_id===uid&&!m.read_at).length;

/* ---------- icons ---------- */
const I={
 home:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17.5" cy="9.5" r="2.6"/><path d="M16 14.6c3 .3 5 2.4 5 5.4"/>',
 bell:'<path d="M12 3a5.5 5.5 0 0 0-5.5 5.5v3.2L4.5 16h15l-2-4.3V8.5A5.5 5.5 0 0 0 12 3z"/><path d="M9.5 19a2.5 2.5 0 0 0 5 0"/>',
 user:'<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20.5c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
 back:'<path d="M9 6l6 6-6 6"/>',
 wa:'<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path d="M8.6 8.8c.3 2.6 3 5.3 5.6 5.6l1-1.4 1.8.9c-.2 1.6-1.7 2.4-3.3 2.1-2.7-.5-5.2-3-5.7-5.7-.3-1.6.5-3.1 2.1-3.3l.9 1.8z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 chk:'<path d="M5 12.5l4.5 4.5L19 7"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>'
};
const ic=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||22}" height="${s||22}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${I[k]||''}</svg>`;

/* ---------- pieces ---------- */
function ring(pc,sz){const r=15.9,c=2*Math.PI*r,v=Math.max(0,Math.min(100,pc||0));
 return `<span class="mb-ring" style="width:${sz}px;height:${sz}px"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="${r}" class="rb"/><circle cx="20" cy="20" r="${r}" class="rv" stroke-dasharray="${(v/100*c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 20 20)"/></svg><span class="rn">${Math.round(v)}%</span></span>`}

function goalCard(){
 const COL=monthCollected(),PC=Math.min(100,Math.round(COL/TGT*100)),REM=Math.max(0,TGT-COL);
 return `<section class="gc">
  <div class="gc-tag">هدف الشهر</div>
  <div class="gc-row">
   <div class="gc-txt">
    <div class="gc-amt"><b>${num(TGT)}</b><span>جنيه</span></div>
    <div class="gc-sub">المحقق <b>${num(COL)}</b> جنيه</div>
    <div class="gc-bar"><i style="width:${PC}%"></i></div>
    <div class="gc-rem">فاضل ${num(REM)} جنيه على الهدف</div>
   </div>
   ${ring(PC,86)}
  </div>
  <button class="gc-btn" data-act="pay">+ سجّل دفعة</button>
 </section>`}

function tiles(){
 const all=P.map(stat),late=all.filter(s=>s.late&&!s.fresh),act=all.filter(s=>!s.late),wkc=C.filter(r=>age(r.week_date)<7).length,withPlan=P.filter(p=>planOf(p.id)).length;
 return `<div class="mb-tiles">
  <div class="mb-tile hi"><span>المتدربون النشطون</span><b>${act.length}</b></div>
  <div class="mb-tile"><span>المتابعات المعلقة</span><b>${late.length}</b></div>
  <div class="mb-tile"><span>خطط التمرين</span><b>${withPlan}</b></div>
  <div class="mb-tile"><span>متابعات الأسبوع</span><b>${wkc}</b></div>
 </div>`}

function tCard(s){
 const st=s.fresh?'new':s.late?'late':'ok',lbl=s.fresh?'جديد':s.late?'متأخر':'نشط';
 return `<button class="mb-tc" data-go="profile" data-id="${esc(s.p.id)}">
  <span class="mb-av">${esc(ini(nm(s.p)))}</span>
  <span class="mb-tcn"><b>${esc(nm(s.p))}</b><small>آخر نشاط: ${s.la?ago(s.la):'—'}${s.lw!=null?' · '+s.lw+' كجم':''}</small></span>
  ${mSpk(s.p.id)}<span class="mb-ch ${st}">${lbl}</span>
  ${ic('back',18)}
 </button>`}

/* ---------- views ---------- */
function vHome(){const all=P.map(stat),late=all.filter(s=>s.late&&!s.fresh),list=all.slice().sort((a,b)=>(a.days??9999)-(b.days??9999));
 return `${top()}
 <main class="mb-main">
  <h1 class="mb-hi">أهلاً بك، د. إسلام</h1>
  <div class="mb-date">${fd(new Date().toISOString(),{weekday:'long',day:'numeric',month:'long'})}</div>
  ${goalCard()}
  ${tiles()}
  ${late.length?`<div class="mb-alert"><b>${late.length===1?'متدرب واحد ما أرسلش المتابعة':late.length+' متدربين ما أرسلوش المتابعة'}</b><button data-go="alerts">اعرض</button></div>`:''}
  <div class="mb-sec"><h2>المتدربون</h2><small>${all.length} مسجل</small></div>
  ${list.map(tCard).join('')||'<div class="mb-em">لسه مفيش متدربين.</div>'}
 </main>${tabs('home')}${sheet()}`}

function vTrainees(){const all=P.map(stat).sort((a,b)=>(a.days??9999)-(b.days??9999));
 return `${top()}<main class="mb-main"><div class="mb-sec first"><h2>المتدربون</h2><small>${all.length} مسجل</small></div>
 ${all.map(tCard).join('')||'<div class="mb-em">لسه مفيش متدربين.</div>'}</main>${tabs('trainees')}${sheet()}`}

function vAlerts(){const all=P.map(stat),late=all.filter(s=>s.late&&!s.fresh).sort((a,b)=>(b.days??0)-(a.days??0)),fresh=all.filter(s=>s.fresh),noPlan=P.filter(p=>!planOf(p.id));
 const row=(s,t,c)=>`<button class="mb-tc" data-go="profile" data-id="${esc(s.p.id)}"><span class="mb-av">${esc(ini(nm(s.p)))}</span><span class="mb-tcn"><b>${esc(nm(s.p))}</b><small>${t}</small></span><span class="mb-ch ${c}">${c==='late'?'متأخر':c==='new'?'جديد':'ناقص'}</span>${ic('back',18)}</button>`;
 return `${top()}<main class="mb-main"><div class="mb-sec first"><h2>التنبيهات</h2><small>${late.length+fresh.length+noPlan.length} بند</small></div>
 ${late.map(s=>row(s,'آخر نشاط من '+s.days+' يوم','late')).join('')}
 ${fresh.map(s=>row(s,'لسه ما سجّل أي نشاط','new')).join('')}
 ${noPlan.map(p=>row({p},'مفيش له برنامج تمرين','no')).join('')}
 ${(!late.length&&!fresh.length&&!noPlan.length)?'<div class="mb-em">مفيش تنبيهات دلوقتي ✓</div>':''}</main>${tabs('alerts')}${sheet()}`}

function vMe(){const all=P.map(stat),act=all.filter(s=>!s.late).length;
 return `${top()}<main class="mb-main">
 <div class="mb-me"><span class="mb-av lg">ER</span><h2>${esc(me&&me.full_name||'Eslam Rashed')}</h2><small>كوتش · ONLINE COACHING</small></div>
 <div class="mb-tiles"><div class="mb-tile hi"><span>المتدربون النشطون</span><b>${act}</b></div><div class="mb-tile"><span>إجمالي المتدربين</span><b>${P.length}</b></div></div>
 <div class="mb-sec"><h2>إجراءات</h2></div>
 <button class="mb-tc" data-go="desk"><span class="mb-tcn"><b>لوحة التحكم الكاملة</b><small>نسخة الديسكتوب</small></span>${ic('back',18)}</button>
 <button class="mb-tc" data-act="out"><span class="mb-tcn"><b>خروج</b><small>تسجيل الخروج من الحساب</small></span>${ic('back',18)}</button>
 </main>${tabs('me')}${sheet()}`}

function vProfile(){const p=P.find(x=>x.id===V.tid);if(!p)return vHome();
 const s=stat(p),w=waNum(p.id),pl=planOf(p.id),hist=s.cs.slice(0,6);
 const st=s.fresh?'new':s.late?'late':'ok',lbl=s.fresh?'جديد':s.late?'متأخر':'نشط';
 return `${top()}<main class="mb-main">
 <button class="mb-back" data-go="home">${ic('back',18)} رجوع</button>
 <div class="mb-me"><span class="mb-av lg">${esc(ini(nm(p)))}</span><h2>${esc(nm(p))}</h2><small>${lbl} · آخر نشاط ${s.la?ago(s.la):'—'}</small></div>
 <div class="mb-tiles">
  <div class="mb-tile hi"><span>الوزن الحالي</span><b>${s.lw!=null?s.lw:'—'}</b></div>
  <div class="mb-tile"><span>الالتزام</span><b>${s.ad!=null?s.ad+'%':'—'}</b></div>
  <div class="mb-tile"><span>خطة التمرين</span><b>${pl?'✓':'—'}</b></div>
  <div class="mb-tile"><span>المتابعات</span><b>${s.cs.length}</b></div>
 </div>
 ${w?`<a class="mb-cta" href="https://wa.me/${w}" target="_blank" rel="noopener">${ic('wa',20)} واتساب</a>`:''}
 <div class="mb-sec"><h2>سجل المتابعات</h2><small>${s.cs.length}</small></div>
 ${hist.length?hist.map(r=>`<div class="mb-row"><b>${fd(r.week_date)}</b><span>${r.weight!=null?r.weight+' كجم':'—'}</span><span>${r.adherence!=null?r.adherence+'%':'—'}</span></div>`).join(''):'<div class="mb-em">لسه مفيش متابعات.</div>'}
 </main>${tabs('trainees')}${sheet()}`}

function top(){const u=unread();
 return `<div class="mb-top"><div class="mb-brand"><b>Dr Eslam</b><small>ONLINE COACHING</small></div>
 <button class="mb-bell" data-go="alerts" aria-label="التنبيهات">${ic('bell',20)}${u?`<i>${u}</i>`:''}</button></div>`}

function tabs(cur){const t=(k,lbl,icon)=>`<button class="mb-tab ${cur===k?'on':''}" data-go="${k}">${ic(icon,21)}<small>${lbl}</small></button>`;
 return `<nav class="mb-tabs">${t('home','الرئيسية','home')}${t('trainees','المتدربين','users')}${t('alerts','التنبيهات','bell')}${t('me','حسابي','user')}</nav>`}

function sheet(){if(!V.pay)return '';
 const opts=P.map(p=>`<option value="${esc(p.id)}">${esc(nm(p))}</option>`).join('');
 return `<div class="mb-ov" data-act="closepay"></div>
 <div class="mb-sh">
  <div class="mb-shh"><h3>سجّل دفعة</h3><button class="mb-x" data-act="closepay">${ic('x',18)}</button></div>
  <label>المتدرب</label><select id="pWho">${opts||'<option>—</option>'}</select>
  <label>المبلغ (جنيه)</label><input id="pAmt" type="number" inputmode="numeric" placeholder="1000">
  <label>التاريخ</label><input id="pDate" type="date" value="${new Date().toISOString().slice(0,10)}">
  <button class="gc-btn wide" data-act="savepay">حفظ الدفعة</button>
  ${V.msg?`<div class="mb-msg">${esc(V.msg)}</div>`:''}
 </div>`}

/* ---------- render + events ---------- */
function render(){const root=$('mbl');if(!root)return;
 const v=V.v==='profile'?vProfile():V.v==='trainees'?vTrainees():V.v==='alerts'?vAlerts():V.v==='me'?vMe():vHome();
 root.innerHTML=v;window.scrollTo(0,0)}

async function savePay(){
 const who=$('pWho'),amt=$('pAmt'),dt=$('pDate');
 const a=Math.max(0,Math.round(+(amt&&amt.value)||0));
 if(!a){V.msg='اكتب المبلغ';render();return}
 const id=who&&who.value,date=(dt&&dt.value)||new Date().toISOString().slice(0,10);
 const p=P.find(x=>x.id===id);
 const note='PAY|'+a+'|'+date+'|1|'+(p?nm(p):'');
 const r=await sb.from('coach_notes').insert({client_id:id||null,note:note}).select().single();
 if(r.error){V.msg='ماحصلش حفظ: '+r.error.message;render();return}
 N=N.concat([r.data||{client_id:id,note:note}]);V.pay=false;V.msg='';render();
 setTimeout(()=>{V.msg='';},0);
}

document.addEventListener('click',async e=>{
 const t=e.target.closest('[data-go],[data-act]');if(!t)return;
 const go=t.getAttribute('data-go'),act=t.getAttribute('data-act');
 if(go){e.preventDefault();
  if(go==='desk'){location.href='coach.html?desk=1';return}
  if(go==='profile'){V.tid=t.getAttribute('data-id');V.v='profile';render();return}
  V.v=go;render();return}
 if(act==='pay'){V.pay=true;V.msg='';render();return}
 if(act==='closepay'){V.pay=false;V.msg='';render();return}
 if(act==='savepay'){await savePay();return}
 if(act==='out'){await sb.auth.signOut();location.href='coach.html';return}
});

async function boot(){
 const {data}=await sb.auth.getSession();if(!data.session)return;uid=data.session.user.id;
 const mr=(await sb.from('profiles').select('role,full_name').eq('id',uid).single()).data;
 if(!mr||mr.role!=='coach')return;me=mr;
 const [p,c,w,k,n,as,dp,wp,px,ms]=await Promise.all([
  sb.from('profiles').select('id,full_name,role,created_at').eq('role','trainee'),
  sb.from('checkins').select('*').order('week_date',{ascending:false}).limit(2000),
  sb.from('weight_logs').select('*').order('log_date').limit(5000),
  sb.from('workout_logs').select('*').order('log_date',{ascending:false}).limit(5000),
  sb.from('coach_notes').select('*').limit(2000),
  sb.from('assessments').select('user_id,phone').limit(500),
  sb.from('diet_plans').select('*').limit(500),
  sb.from('workout_plans').select('id,client_id,title,created_at').limit(500),
  sb.from('plan_exercises').select('*').order('position').limit(5000),
  sb.from('messages').select('*').order('created_at',{ascending:false}).limit(2000)]);
 P=(p.data||[]).filter(x=>!/تجريب/.test(String(x.full_name||'')));
 C=c.data||[];W=w.data||[];K=k.data||[];N=n.data||[];A=as.data||[];DP=dp.data||[];WP=wp.data||[];PX=px.data||[];MSG=ms.error?[]:(ms.data||[]);
 document.body.classList.add('mob');
 const root=document.createElement('div');root.id='mbl';document.body.appendChild(root);
 render();
}

if(matchMedia('(max-width:1099px)').matches)boot().catch(e=>console.warn(e));
})();
