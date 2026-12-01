(function(){
const $=id=>document.getElementById(id),sb=window.__sb||(window.__sb=supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,NOW=Date.now();
const dts=d=>new Date(String(d).length<=10?d+'T00:00:00':d).getTime();
const age=d=>Math.floor((NOW-dts(d))/DAY);
const nm=p=>p.full_name||'بدون اسم';
const ini=n=>{const a=String(n||'?').trim().split(/\s+/);return (a[0][0]||'?')+(a[1]?a[1][0]:'')};
const ago=d=>{if(d==null)return 'لسه ما بدأ';const a=age(d);return a<=0?'النهاردة':a===1?'امبارح':a===2?'من يومين':a+' يوم'};
const fd=(d,o)=>new Date(d+(String(d).length<=10?'T00:00:00':'')).toLocaleDateString('ar-EG-u-nu-latn',o||{day:'numeric',month:'short'});
const tm=t=>new Date(t).toLocaleTimeString('ar-EG-u-nu-latn',{hour:'numeric',minute:'2-digit'});
let P=[],C=[],W=[],K=[],N=[],A=[],DP=[],WP=[],PX=[],TG=[],MSG=[],me=null,uid=null,ready=false;
let V={v:'home',tid:null,sec:null,al:false,note:false,hist:false,open:{},ed:{},saveMsg:'',chatMsg:''};
const IC={
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/>',
 chat:'<path d="M21 12a8 8 0 01-8 8H4l2-3a8 8 0 1115-5z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 plan:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
 me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
 bell:'<path d="M6 17V11a6 6 0 0112 0v6l1.5 2h-15zM10 21h4"/>',
 back:'<path d="M9 6l6 6-6 6"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 wa:'<path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z"/>',
 chk:'<path d="M4 12l5 5 11-11"/>',
 chev:'<path d="M6 9l6 6 6-6"/>',
 out:'<path d="M9 4H5a1 1 0 00-1 1v14a1 1 0 001 1h4M16 8l4 4-4 4M20 12H9"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
 edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
 flame:'<path d="M12 2c1 4-4 6-4 10a4 4 0 008 0c0-1-.5-2-.5-2s2.5 1 2.5 4a6 6 0 11-12 0C6 8 11 6 12 2z"/>'
};
const svg=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
function wts(id){const m={};C.filter(r=>r.user_id===id&&r.weight!=null).forEach(r=>m[r.week_date]=+r.weight);W.filter(r=>r.user_id===id).forEach(r=>m[r.log_date]=+r.weight);return Object.keys(m).sort().map(d=>({d,v:m[d]}))}
function stat(p){const cs=C.filter(r=>r.user_id===p.id).sort((a,b)=>a.week_date<b.week_date?1:-1),w=wts(p.id),ks=K.filter(r=>r.user_id===p.id);
 const acts=[...cs.map(r=>r.week_date),...ks.map(r=>r.log_date),...w.map(x=>x.d)].filter(Boolean).sort(),la=acts[acts.length-1]||null;
 const ad=cs.find(r=>r.adherence!=null);
 return {p,cs,w,ks,la,ad:ad?ad.adherence:null,lw:w.length?w[w.length-1].v:null,late:!la||age(la)>=7,fresh:!la,days:la?age(la):null}}
function planOf(id){return WP.filter(x=>x.client_id===id).sort((a,b)=>a.created_at<b.created_at?1:-1)[0]||null}
function dietOf(id){return DP.filter(x=>x.client_id===id).sort((a,b)=>a.created_at<b.created_at?1:-1)[0]||null}
function waNum(id){const a=A.find(x=>x.user_id===id);let d=String((a&&a.phone)||'').replace(/[^0-9]/g,'');if(!d)return '';if(d.startsWith('00'))d=d.slice(2);else if(d.startsWith('0'))d='20'+d.slice(1);return d.length>=10&&d.length<=15?d:''}
function ring(pc,sz,label,val){const r=15.9,c=2*Math.PI*r,v=pc==null?0:Math.max(0,Math.min(100,pc));
 return `<span class="mbr" style="width:${sz||64}px;height:${sz||64}px"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="${r}" class="b"/><circle cx="20" cy="20" r="${r}" class="v" stroke-dasharray="${(v/100*c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 20 20)"/></svg><span class="n">${val!=null?val:(pc==null?'—':Math.round(pc)+'%')}</span></span>${label?`<small>${label}</small>`:''}`}
const unread=tid=>MSG.filter(m=>m.sender_id===tid&&m.recipient_id===uid&&!m.read_at).length;
const allUnread=()=>MSG.filter(m=>m.recipient_id===uid&&!m.read_at).length;
/* ---------- views ---------- */
function vHome(){const all=P.map(stat),late=all.filter(s=>s.late&&!s.fresh),act=all.filter(s=>!s.late),wkc=C.filter(r=>age(r.week_date)<7).length,withPlan=P.filter(p=>planOf(p.id)).length;
 const dis=sessionStorage.getItem('mbAlHide')==='1';
 const cards=all.slice().sort((a,b)=>(a.days??9999)-(b.days??9999)).map(s=>`<button class="mbtc" data-go="profile" data-id="${esc(s.p.id)}"><span class="mbwrap">${ring(s.ad,64)}<span class="tav">${esc(ini(nm(s.p)))}</span></span><b>${esc(nm(s.p))}</b><small class="${s.late?'lt':''}">${s.fresh?'جديد':s.late?'متأخر':'نشط'}</small></button>`).join('');
 return `<div class="mbtop"><button class="mbico" data-go="alerts" aria-label="التنبيهات">${svg('bell',22)}${late.length?`<i>${late.length}</i>`:''}</button><div class="mbbrand"><span class="mg"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.6C6.8 5.4 17.2 5.4 21 9.6"/><path d="M5.2 13.1c2.9-3.4 10.7-3.4 13.6 0-2.9 3.4-10.7 3.4-13.6 0z"/><circle cx="12" cy="13.1" r="1.5"/><path d="M8.6 16.2v4.4"/><path d="M14.2 16.6c1.3 1.7 1.4 3.2-.3 3.6-1.2.3-1.9-.4-2.1-1.2"/></svg></span><div><b class="lt">Dr Eslam</b><small>مدرب لياقة بدنية</small></div></div></div>
 <h1 class="mbgr">أهلاً بك، د. إسلام</h1><div class="mbdate">${fd(new Date().toISOString(),{weekday:'long',day:'numeric',month:'long'})}</div>
 <div class="mbkp">
  <div class="mbk on"><span>المتدربون النشطون</span><b>${act.length}</b></div>
  <div class="mbk"><span>المتابعات المعلقة</span><b>${late.length}</b></div>
  <div class="mbk"><span>خطط التمرين</span><b>${withPlan}</b></div>
  <div class="mbk"><span>متابعات الأسبوع</span><b>${wkc}</b></div>
 </div>
 <div class="mbsec"><h2>المتدربون</h2><small>${all.length} مسجل</small></div>
 <div class="mbtrow">${cards||'<div class="mbem">لسه مفيش متدربين.</div>'}</div>
 ${late.length&&!dis?`<div class="mbal"><button class="x" data-x="al">✕</button><b>${late.length===1?'متدرب واحد ما أرسلش المتابعة!':late.length===2?'متدربان لم يرسلا المتابعة!':late.length+' متدربين لم يرسلوا المتابعة!'}</b></div>`:''}`}
function vAlerts(){const all=P.map(stat),late=all.filter(s=>s.late&&!s.fresh).sort((a,b)=>(b.days??0)-(a.days??0)),fresh=all.filter(s=>s.fresh),noPlan=P.filter(p=>!planOf(p.id));
 const it=(s,t,c)=>`<button class="mbait ${c||''}" data-go="profile" data-id="${esc(s.p.id)}"><span class="tav">${esc(ini(nm(s.p)))}</span><div><b>${esc(nm(s.p))}</b><small>${t}</small></div>${svg('back',18)}</button>`;
 return `<div class="mbh"><button class="mbico" data-go="home">${svg('back',22)}</button><h2>التنبيهات</h2><span></span></div>
 ${late.map(s=>it(s,'آخر نشاط من '+s.days+' يوم','r')).join('')}${fresh.map(s=>it(s,'لسه ما سجّل أي نشاط','y')).join('')}${noPlan.map(p=>it({p},'مفيش له برنامج تمرين','y')).join('')||''}
 ${!late.length&&!fresh.length&&!noPlan.length?'<div class="mbem">مفيش تنبيهات دلوقتي ✓</div>':''}`}
function vProfile(){const p=P.find(x=>x.id===V.tid);if(!p)return vHome();const s=stat(p),last=s.cs[0]||null,d=dietOf(p.id),pl=planOf(p.id);
 const fat=last&&last.body_fat!=null?last.body_fat:null,mus=last&&last.skeletal_muscle_kg!=null?last.skeletal_muscle_kg:null;
 const planned=pl?PX.filter(e=>e.plan_id===pl.id).reduce((a,e)=>a+(Array.isArray(e.sets)?e.sets.length:0),0):0;
 const doneW=K.filter(r=>r.user_id===p.id&&age(r.log_date)<7&&r.done).length;
 const exIds=new Set(pl?PX.filter(e=>e.plan_id===pl.id).map(e=>e.id):[]);
 const wkPlanned=planned,doneSets=K.filter(r=>r.user_id===p.id&&age(r.log_date)<7&&r.done&&exIds.has(r.exercise_id)).length;
 const exPc=wkPlanned?Math.min(100,Math.round(doneSets/wkPlanned*100)):null;
 const sleep=last&&last.sleep_hours!=null?last.sleep_hours:null;
 const wa=waNum(p.id);
 const notes=N.filter(n=>n.client_id===p.id).sort((a,b)=>a.created_at<b.created_at?1:-1);
 const hist=s.cs.slice(0,8);
 return `<div class="mbh"><button class="mbico" data-go="home">${svg('back',22)}</button><h2>ملف المتدرب</h2><span class="mbchip ${s.fresh?'y':s.late?'r':'g'}">${s.fresh?'جديد':s.late?'متأخر':'نشط'}</span></div>
 <div class="mbpc"><span class="mbwrap">${ring(s.ad,88)}<span class="tav lg">${esc(ini(nm(p)))}</span></span><h3>${esc(nm(p))}</h3>
 <div class="mbps">${s.lw!=null?`<span>الوزن <b>${s.lw}</b> كغ</span>`:''}${fat!=null?`<span>الدهون <b>${fat}</b>٪</span>`:''}${mus!=null?`<span>العضل <b>${mus}</b> كغ</span>`:''}</div></div>
 <div class="mbkpr">
  <div class="mbkr">${ring(s.ad,64)}<small>الالتزام</small></div>
  <div class="mbkr">${ring(exPc,64)}<small>تمارين الأسبوع</small></div>
  <div class="mbkr">${ring(sleep!=null?Math.round(sleep/8*100):null,64,sleep!=null?sleep:'—')}<small>النوم (س)</small></div>
 </div>
 ${s.late&&!s.fresh?`<div class="mbalarm">تأخر في تحديث بياناته — آخر نشاط من ${s.days} يوم!</div>`:''}
 <div class="mbsec"><h2>إجراءات سريعة</h2></div>
 <div class="mbqa">
  ${wa?`<a class="mbq" href="https://wa.me/${wa}" target="_blank" rel="noopener">${svg('wa',20)} واتساب</a>`:''}
  <button class="mbq" data-act="copy">${svg('copy',20)} نسخ الملخص</button>
  <button class="mbq" data-act="note">${svg('edit',20)} ملاحظة للكوتش</button>
  <button class="mbq" data-act="hist">${svg('chk',20)} سجل المتابعات</button>
  <button class="mbq" data-go="editor" data-id="${esc(p.id)}">${svg('plan',20)} تعديل الخطة</button>
  <a class="mbq" href="coach-diet.html?client=${esc(p.id)}">${svg('flame',20)} تعديل الدايت</a>
 </div><div class="mbm" id="mbmm"></div>
 ${V.note?`<div class="mbnote"><textarea id="mbnt" maxlength="500" placeholder="اكتب ملاحظة خاصة بيك عن المتدرب"></textarea><button class="mbbtn" data-act="savenote">حفظ الملاحظة</button>${notes.length?`<div class="mbnl">${notes.slice(0,3).map(n=>`<div class="mbn"><small>${fd(n.created_at)}</small>${esc(n.note)}</div>`).join('')}</div>`:''}</div>`:''}
 ${V.hist?`<div class="mbhist">${hist.length?hist.map(r=>`<div class="mbhrow"><b>${fd(r.week_date)}</b><span>${r.weight!=null?r.weight+' كغ':'—'}</span><span>${r.adherence!=null?r.adherence+'٪':'—'}</span></div>`).join(''):'<div class="mbem">لسه مفيش متابعات.</div>'}</div>`:''}`}
function vPlans(){const rows=P.map(p=>{const pl=planOf(p.id);const n=pl?PX.filter(e=>e.plan_id===pl.id).length:0;
 return `<button class="mbait" data-go="editor" data-id="${esc(p.id)}"><span class="tav">${esc(ini(nm(p)))}</span><div><b>${esc(nm(p))}</b><small>${pl?esc(pl.title||'برنامج التمرين')+' · '+n+' تمرين':'مفيش برنامج — اضغط للإنشاء'}</small></div>${svg('back',18)}</button>`}).join('');
 return `<div class="mbh"><button class="mbico" data-go="home">${svg('back',22)}</button><h2>خطط التمرين</h2><span></span></div>${rows||'<div class="mbem">لسه مفيش متدربين.</div>'}`}
function secsOf(pl){if(!pl)return [];const m=new Map();PX.filter(e=>e.plan_id===pl.id).forEach(e=>{if(!m.has(e.section))m.set(e.section,{s:e.section,l:e.section_label||e.section,p:e.position})});
 return [...m.values()].sort((a,b)=>a.p-b.p)}
function exSum(e){const st=Array.isArray(e.sets)?e.sets:[];const rp=[...new Set(st.map(x=>x&&x.reps).filter(v=>v!=null&&v!==''))];
 return st.length+' جولات'+(rp.length?' × '+rp.join('/')+' تكرارات':'')}
function vEditor(){const p=P.find(x=>x.id===V.tid);if(!p)return vPlans();const pl=planOf(p.id);
 if(!pl)return `<div class="mbh"><button class="mbico" data-go="plans">${svg('back',22)}</button><h2>تعديل الخطة - ${esc(nm(p))}</h2><span></span></div>
 <div class="mbem" style="margin-top:30px">مفيش خطة تمرين لـ"${esc(nm(p))}" لسه.</div><button class="mbbtn gold" data-act="newplan" style="margin-top:16px">+ إنشاء خطة جديدة</button><div class="mbm" id="mbmm"></div>`;
 let secs=secsOf(pl);Object.keys(V.ed).forEach(k=>{const e=V.ed[k];if(e._new&&!secs.some(s=>s.s===e._sec))secs.push({s:e._sec,l:e._label,p:900+secs.length})});
 if(!secs.length)secs=[{s:'A',l:'يوم 1',p:0}];
 if(!V.sec||!secs.some(s=>s.s===V.sec))V.sec=secs[0].s;
 const chips=secs.map(s=>`<button class="mbchip2 ${s.s===V.sec?'on':''}" data-sec="${esc(s.s)}">${esc(s.l)}</button>`).join('')+`<button class="mbchip2 add" data-act="addday">+ يوم</button>`;
 const exs=PX.filter(e=>e.plan_id===pl.id&&e.section===V.sec).sort((a,b)=>a.position-b.position);
 const news=Object.keys(V.ed).filter(k=>V.ed[k]._new&&V.ed[k]._sec===V.sec).map(k=>({id:k,_new:true,name:V.ed[k].name,sets:V.ed[k].sets,note:V.ed[k].note,position:V.ed[k]._pos}));
 const cards=[...exs,...news].map(e=>{
  const ed=V.ed[e.id]||{name:e.name,sets:Array.isArray(e.sets)?e.sets.map(x=>({...x})):[],note:e.note||''};
  const open=V.open[e.id];
  return `<div class="mbex"><button class="mbexh" data-tgl="${esc(e.id)}"><span class="ar ${open?'on':''}">${svg('chev',18)}</span><div><b>${esc(ed.name)||'<i>تمرين جديد</i>'}</b><small>${exSum({sets:ed.sets})}</small></div></button>
  ${open?`<div class="mbexb"><label>اسم التمرين</label><input class="mbin" data-f="name" data-id="${esc(e.id)}" value="${esc(ed.name)}" placeholder="مثال: ضغط بار">
   <label>الجولات</label>${ed.sets.map((s,i)=>`<div class="mbset"><span>${i+1}</span><input class="mbin" type="number" min="0" step="any" data-f="w" data-i="${i}" data-id="${esc(e.id)}" value="${s.weight??''}" placeholder="الوزن"><input class="mbin" type="text" inputmode="decimal" data-f="r" data-i="${i}" data-id="${esc(e.id)}" value="${s.reps??''}" placeholder="تكرارات"><button class="mbxs" data-act="rmset" data-id="${esc(e.id)}" data-i="${i}">✕</button></div>`).join('')}
   <button class="mbq sm" data-act="addset" data-id="${esc(e.id)}">+ جولة</button>
   <label>ملاحظة</label><input class="mbin" data-f="note" data-id="${esc(e.id)}" value="${esc(ed.note)}" placeholder="اختياري"></div>`:''}</div>`}).join('');
 return `<div class="mbh"><button class="mbico" data-go="plans">${svg('back',22)}</button><h2>تعديل الخطة - ${esc(nm(p))}</h2><button class="mbsave" data-act="saveplan">حفظ الخطة</button></div>
 <div class="mbchips">${chips}</div>
 <div class="mbday">تمارين: <b>${esc((secs.find(s=>s.s===V.sec)||{}).l||'')}</b></div>
 ${cards||'<div class="mbem">مفيش تمارين في اليوم ده لسه.</div>'}
 <button class="mbbtn gold" data-act="addex">+ إضافة تمرين</button><div class="mbm" id="mbmm">${V.saveMsg||''}</div>`}
function vChats(){const rows=P.map(p=>{const ms=MSG.filter(m=>(m.sender_id===p.id&&m.recipient_id===uid)||(m.sender_id===uid&&m.recipient_id===p.id)).sort((a,b)=>a.created_at<b.created_at?1:-1);
 const l=ms[0],u=unread(p.id);
 return `<button class="mbait" data-go="chat" data-id="${esc(p.id)}"><span class="tav">${esc(ini(nm(p)))}</span><div><b>${esc(nm(p))}</b><small>${l?esc(String(l.body).slice(0,60)):'ابدأ المحادثة'}</small></div>${u?`<i class="mbu">${u}</i>`:''}${l?`<small class="mbt">${tm(l.created_at)}</small>`:''}</button>`}).join('');
 return `<div class="mbh"><button class="mbico" data-go="home">${svg('back',22)}</button><h2>المحادثات</h2><span></span></div>${rows||'<div class="mbem">لسه مفيش متدربين.</div>'}`}
function vChat(){const p=P.find(x=>x.id===V.tid);if(!p)return vChats();
 const ms=MSG.filter(m=>(m.sender_id===p.id&&m.recipient_id===uid)||(m.sender_id===uid&&m.recipient_id===p.id)).sort((a,b)=>a.created_at<b.created_at?-1:1);
 const rows=ms.map(m=>`<div class="mbbub ${m.sender_id===uid?'me':''}"><div>${esc(m.body)}</div><small>${fd(m.created_at)} · ${tm(m.created_at)}</small></div>`).join('');
 return `<div class="mbh"><button class="mbico" data-go="chats">${svg('back',22)}</button><h2>${esc(nm(p))}</h2><span class="tav sm">${esc(ini(nm(p)))}</span></div>
 <div class="mbchat" id="mbchat">${rows||'<div class="mbem">لسه مفيش رسائل. ابعت أول رسالة.</div>'}</div>
 <div class="mbcomposer"><input class="mbin" id="mbcin" maxlength="2000" placeholder="اكتب رسالة..." autocomplete="off"><button class="mbsend" data-act="send" aria-label="إرسال">${svg('send',20)}</button></div><div class="mbm" id="mbmm"></div>`}
function vMe(){return `<div class="mbh"><button class="mbico" data-go="home">${svg('back',22)}</button><h2>حسابي</h2><span></span></div>
 <div class="mbpc"><span class="tav lg">${esc(ini(me?me.full_name:'DR'))}</span><h3>${esc(me?me.full_name:'')}</h3><div class="mbps"><span>كوتش</span></div></div>
 <div class="mbqa" style="grid-template-columns:1fr">
 <button class="mbq" data-act="copylink">${svg('copy',20)} نسخ لينك تسجيل متدرب جديد</button>
 <a class="mbq" href="coach-diet.html">${svg('flame',20)} محرر خطط الدايت</a>
 <a class="mbq" href="/">${svg('home',20)} فتح الموقع</a>
 <button class="mbq r" data-act="logout">${svg('out',20)} تسجيل خروج</button>
 </div><div class="mbm" id="mbmm"></div>`}
function nav(){const u=allUnread();const it=(v,k,l)=>`<button class="${V.v===v||(v==='chats'&&V.v==='chat')?'on':''}" data-go="${v}">${svg(k,22)}<span>${l}</span></button>`;
 return `<nav class="mbnav">${it('home','home','الرئيسية')}${it('chats','chat','المحادثات')}<button class="mbplus" data-act="copylink" aria-label="إضافة متدرب">${svg('plus',26)}</button>${it('plans','plan','الخطط')}${it('me','me','حسابي')}${u?`<i class="mbu nv">${u}</i>`:''}</nav>`}
function render(){if(!ready)return;const m=$('mbl');if(!m)return;
 const body=V.v==='home'?vHome():V.v==='alerts'?vAlerts():V.v==='profile'?vProfile():V.v==='plans'?vPlans():V.v==='editor'?vEditor():V.v==='chats'?vChats():V.v==='chat'?vChat():vMe();
 m.innerHTML=`<div class="mbscr">${body}</div>${nav()}`;wire();
 const ch=$('mbchat');if(ch)ch.scrollTop=ch.scrollHeight;
 if(V.v!=='editor')V.saveMsg=''}
function flash(t,er){const el=$('mbmm');if(el){el.textContent=t;el.className='mbm'+(er?' er':' ok')}}
function wire(){const m=$('mbl');
 m.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go;if(b.dataset.id)V.tid=b.dataset.id;V.v=g;V.note=false;V.hist=false;render();window.scrollTo(0,0);if(g==='chat')markRead()});
 m.querySelectorAll('[data-x=al]').forEach(b=>b.onclick=()=>{sessionStorage.setItem('mbAlHide','1');render()});
 m.querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>{V.sec=b.dataset.sec;render()});
 m.querySelectorAll('[data-tgl]').forEach(b=>b.onclick=()=>{const k=b.dataset.tgl;V.open[k]=!V.open[k];render()});
 m.querySelectorAll('.mbin[data-f]').forEach(inp=>inp.oninput=()=>{const id=inp.dataset.id,f=inp.dataset.f;const e=V.ed[id]||(V.ed[id]=curEd(id));
  if(f==='name')e.name=inp.value;else if(f==='note')e.note=inp.value;else if(f==='w')e.sets[+inp.dataset.i].weight=inp.value===''?null:+inp.value;else if(f==='r'){const v=inp.value.trim();e.sets[+inp.dataset.i].reps=v===''?null:(isNaN(+v)?v:+v)}});
 m.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>act(b.dataset.act,b));
 const ci=$('mbcin');if(ci)ci.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();act('send')}}}
function curEd(id){const e=PX.find(x=>x.id===id);return e?{name:e.name,sets:(Array.isArray(e.sets)?e.sets:[]).map(x=>({...x})),note:e.note||''}:{name:'',sets:[{weight:null,reps:null},{weight:null,reps:null},{weight:null,reps:null}],note:''}}
async function act(a,b){const m=$('mbmm');
 if(a==='copy'){const p=P.find(x=>x.id===V.tid);if(!p)return;const s=stat(p);
  const t=[nm(p),s.lw!=null?'الوزن الآن: '+s.lw+' كجم':'',s.ad!=null?'الالتزام: '+s.ad+'٪':'',s.la?'آخر نشاط: '+ago(s.la):'لسه ما سجلش نشاط'].filter(Boolean).join('\n');
  try{await navigator.clipboard.writeText(t);flash('الملخص اتنسخ ✓')}catch(e){flash('النسخ مش متاح في المتصفح ده',1)}}
 else if(a==='note'){V.note=!V.note;V.hist=false;render()}
 else if(a==='hist'){V.hist=!V.hist;V.note=false;render()}
 else if(a==='savenote'){const v=$('mbnt').value.trim();if(!v){flash('اكتب الملاحظة الأول.',1);return}
  const r=await sb.from('coach_notes').insert({client_id:V.tid,note:v}).select().single();
  if(r.error){flash('ما اتحفظتش، حاول تاني.',1);return}N.push(r.data);render();setTimeout(()=>flash('اتحفظت ✓'),50)}
 else if(a==='copylink'){const u=location.origin+'/account.html';
  try{await navigator.clipboard.writeText(u);alert('اتنسخ لينك التسجيل. ابعته للمتدرب وهو يعمل حسابه بنفسه:\n'+u)}catch(e){prompt('لينك التسجيل للمتدرب:',u)}}
 else if(a==='logout'){try{localStorage.removeItem('pvrole')}catch(e){}await sb.auth.signOut();location.href='account.html'}
 else if(a==='newplan'){const r=await sb.from('workout_plans').insert({client_id:V.tid,title:'برنامج التمرين'}).select().single();
  if(r.error){flash('ما اتعملش: '+r.error.message,1);return}WP.push(r.data);V.sec=null;render()}
 else if(a==='addday'){const pl=planOf(V.tid);if(!pl)return;const secs=secsOf(pl);
  const used=new Set(secs.map(s=>s.s));let code='A';while(used.has(code))code=String.fromCharCode(code.charCodeAt(0)+1);
  const nl='يوم '+(secs.length+1);const k='new-'+Date.now();
  V.ed[k]={_new:true,_sec:code,_label:nl,_pos:900,name:'',sets:[{weight:null,reps:null},{weight:null,reps:null},{weight:null,reps:null}],note:''};
  V.sec=code;V.open[k]=true;render()}
 else if(a==='addex'){const pl=planOf(V.tid);if(!pl)return;const k='new-'+Date.now();
  const cur=secsOf(pl).find(s=>s.s===V.sec);const mx=Math.max(0,...PX.filter(e=>e.plan_id===pl.id&&e.section===V.sec).map(e=>e.position));
  V.ed[k]={_new:true,_sec:V.sec,_label:cur?cur.l:V.sec,_pos:mx+1,name:'',sets:[{weight:null,reps:null},{weight:null,reps:null},{weight:null,reps:null}],note:''};
  V.open[k]=true;render()}
 else if(a==='addset'){const id=b.dataset.id;const e=V.ed[id]||(V.ed[id]=curEd(id));e.sets.push({weight:null,reps:null});V.open[id]=true;render()}
 else if(a==='rmset'){const id=b.dataset.id;const e=V.ed[id]||(V.ed[id]=curEd(id));e.sets.splice(+b.dataset.i,1);if(!e.sets.length)e.sets.push({weight:null,reps:null});V.open[id]=true;render()}
 else if(a==='saveplan'){savePlan()}
 else if(a==='send'){const inp=$('mbcin');const v=inp?inp.value.trim():'';if(!v)return;
  const r=await sb.from('messages').insert({sender_id:uid,recipient_id:V.tid,body:v}).select().single();
  if(r.error){flash('ما اتبعتش: '+r.error.message,1);return}MSG.push(r.data);render()}}
async function savePlan(){const pl=planOf(V.tid);if(!pl)return;const el=$('mbmm');if(el){el.textContent='بيحفظ...';el.className='mbm'}
 const jobs=[];Object.keys(V.ed).forEach(k=>{const e=V.ed[k];
  if(e._new){if(!e.name.trim())return;jobs.push(sb.from('plan_exercises').insert({plan_id:pl.id,client_id:V.tid,section:e._sec,section_label:e._label,position:e._pos,name:e.name.trim(),sets:e.sets,note:e.note||''}))}
  else{const o=PX.find(x=>x.id===k);if(!o)return;
   if(o.name!==e.name||JSON.stringify(o.sets)!==JSON.stringify(e.sets)||(o.note||'')!==(e.note||''))jobs.push(sb.from('plan_exercises').update({name:e.name,sets:e.sets,note:e.note||''}).eq('id',k))}});
 if(!jobs.length){V.saveMsg='مفيش تغييرات تتحفظ.';render();return}
 const rs=await Promise.all(jobs);const bad=rs.find(r=>r.error);
 if(bad){V.saveMsg='فيه حاجة ما اتحفظتش: '+bad.error.message}
 else{const r=await sb.from('plan_exercises').select('*').eq('plan_id',pl.id).order('position');PX=PX.filter(e=>e.plan_id!==pl.id).concat(r.data||[]);V.ed={};V.open={};V.saveMsg='اتحفظ ✓'}
 render()}
async function markRead(){const ids=MSG.filter(m=>m.sender_id===V.tid&&m.recipient_id===uid&&!m.read_at).map(m=>m.id);
 if(!ids.length)return;const now=new Date().toISOString();
 await sb.from('messages').update({read_at:now}).in('id',ids);
 MSG.forEach(m=>{if(ids.includes(m.id))m.read_at=now})}
async function boot(){
 const {data}=await sb.auth.getSession();if(!data.session)return;uid=data.session.user.id;
 const mr=(await sb.from('profiles').select('role,full_name').eq('id',uid).single()).data;if(!mr||mr.role!=='coach')return;me=mr;
 const [p,c,w,k,n,as,dp,wp,px,tg,ms]=await Promise.all([
  sb.from('profiles').select('id,full_name,role,created_at').eq('role','trainee'),
  sb.from('checkins').select('*').order('week_date',{ascending:false}).limit(2000),
  sb.from('weight_logs').select('*').order('log_date').limit(5000),
  sb.from('workout_logs').select('*').order('log_date',{ascending:false}).limit(5000),
  sb.from('coach_notes').select('*').limit(2000),
  sb.from('assessments').select('user_id,phone').limit(500),
  sb.from('diet_plans').select('*').limit(500),
  sb.from('workout_plans').select('id,client_id,title,created_at').limit(500),
  sb.from('plan_exercises').select('*').order('position').limit(5000),
  sb.from('coach_targets').select('*').limit(2000),
  sb.from('messages').select('*').order('created_at',{ascending:false}).limit(2000)]);
 P=p.data||[];C=c.data||[];W=w.data||[];K=k.data||[];N=n.data||[];A=as.data||[];DP=dp.data||[];WP=wp.data||[];PX=px.data||[];TG=tg.data||[];MSG=ms.error?[]:(ms.data||[]);
 document.body.classList.add('mob');
 const root=document.createElement('div');root.id='mbl';document.body.appendChild(root);
 ready=true;render()}
if(matchMedia('(max-width:1099px)').matches)boot().catch(e=>console.warn(e));
})();
