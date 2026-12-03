(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,NOW=Date.now();
const dts=d=>new Date(String(d).length<=10?d+'T00:00:00':d).getTime();
const age=d=>Math.floor((NOW-dts(d))/DAY);
const nm=p=>p.full_name||'بدون اسم';
const ini=n=>{const a=String(n||'?').trim().split(/\s+/);return (a[0][0]||'?')+(a[1]?a[1][0]:'')};
const tdKey=()=>{const d=new Date();return 'dsk_td_'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const tdSet=()=>{try{return new Set(JSON.parse(localStorage.getItem(tdKey())||'[]'))}catch(e){return new Set()}};
const tdSave=s=>{try{localStorage.setItem(tdKey(),JSON.stringify([...s]))}catch(e){}};
const ago=d=>{if(d==null)return 'لسه ما بدأ';const a=age(d);return a<=0?'النهاردة':a===1?'امبارح':a===2?'من يومين':a+' يوم'};
const tm=t=>new Date(t).toLocaleTimeString('ar-EG-u-nu-latn',{hour:'numeric',minute:'2-digit'});
const dl=t=>new Date(t).toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'short'});
let P=[],C=[],W=[],K=[],N=[],A=[],DP=[],WP=[],B=[],V=[],me=null,uid=null,ready=false,sel=null;
const IC={
 home:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5a3.5 3.5 0 010 7M18 14c2.5.6 3.5 2.6 3.5 6"/>',
 chk:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
 wk:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
 dt:'<path d="M5 11h14a7 7 0 01-14 0zM12 4c1 2-1 3 0 5M8 11V9M16 11V9"/>',
 msg:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 an:'<path d="M5 20V12M12 20V5M19 20v-9"/>',
 set:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 logo:'<path d="M3 9.6C6.8 5.4 17.2 5.4 21 9.6"/><path d="M5.2 13.1c2.9-3.4 10.7-3.4 13.6 0-2.9 3.4-10.7 3.4-13.6 0z"/><circle cx="12" cy="13.1" r="1.5"/><path d="M8.6 16.2v4.4"/><path d="M14.2 16.6c1.3 1.7 1.4 3.2-.3 3.6-1.2.3-1.9-.4-2.1-1.2"/>',
 out:'<path d="M9 4H5a1 1 0 00-1 1v14a1 1 0 001 1h4M16 8l4 4-4 4M20 12H9"/>',
 bell:'<path d="M6 17V11a6 6 0 0112 0v6l1.5 2h-15zM10 21h4"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 srch:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.3-4.3"/>',
 alr:'<path d="M12 3l10 18H2zM12 10v5M12 18v.5"/>',
 wa:'<path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z"/>'
};
const arN=(n,one,two,few,many)=>{n=+n||0;return n===1?one:n===2?two:(n>=3&&n<=10?few:many)};
const svg=(k,s)=>`<svg class="ic" viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const NAV=[['home','home','لوحة التحكم'],['users','clients','المتدربين'],['chk','checkins','المتابعات'],['wk','plans','خطط التمارين'],['dt','diets','خطط التغذية'],['msg','msgs','الرسائل'],['an','analytics','التحليلات'],['set','set','الإعدادات']];
function stat(p){const cs=C.filter(r=>r.user_id===p.id).sort((a,b)=>a.week_date<b.week_date?1:-1),w=wts(p.id),ks=K.filter(r=>r.user_id===p.id);
 const acts=[...cs.map(r=>r.week_date),...ks.map(r=>r.log_date),...w.map(x=>x.d)].filter(Boolean).sort(),la=acts[acts.length-1]||null;
 const ad=cs.find(r=>r.adherence!=null);return {p,cs,w,la,ad:ad?ad.adherence:null,lw:w.length?w[w.length-1].v:null,late:!la||age(la)>=7,fresh:!la,days:la?age(la):null}}
function wts(id){const m={};C.filter(r=>r.user_id===id&&r.weight!=null).forEach(r=>m[r.week_date]=+r.weight);W.filter(r=>r.user_id===id).forEach(r=>m[r.log_date]=+r.weight);return Object.keys(m).sort().map(d=>({d,v:m[d]}))}
function spark(vals,cls){vals=vals.filter(v=>v!=null);if(vals.length<2)return '<svg class="sp '+(cls||'')+'" viewBox="0 0 120 44"><path d="M2 38H118" class="fl"/></svg>';
 const mn=Math.min(...vals),mx=Math.max(...vals),r=mx-mn||1,pt=vals.map((v,i)=>[2+i*116/(vals.length-1),38-(v-mn)/r*32]);
 const d=pt.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
 return `<svg class="sp ${cls||''}" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="${d}L118 44L2 44Z" class="ar"/><path d="${d}" class="ln"/><circle cx="${pt[pt.length-1][0]}" cy="${pt[pt.length-1][1]}" r="2.6" class="dt"/></svg>`}
function ring(pc,sz){const r=15.9,c=2*Math.PI*r,v=pc==null?0:Math.max(0,Math.min(100,pc));return `<span class="rg" style="width:${sz||44}px;height:${sz||44}px"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="${r}" class="b"/><circle cx="20" cy="20" r="${r}" class="v" stroke-dasharray="${(v/100*c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 20 20)"/></svg><b>${pc==null?'—':Math.round(pc)+'%'}</b></span>`}
const weeks=n=>{const o=[];for(let i=n-1;i>=0;i--)o.push(NOW-i*7*DAY);return o};
function kpis(){const all=P.map(stat),late=all.filter(s=>s.late&&!s.fresh),ads=all.filter(s=>s.ad!=null).map(s=>s.ad),wkc=C.filter(r=>age(r.week_date)<7).length;
 const ws=weeks(8);
 const tot=ws.map(t=>P.filter(p=>!p.created_at||new Date(p.created_at).getTime()<=t).length);
 const lateS=ws.map(t=>P.filter(p=>{const acts=[...C.filter(r=>r.user_id===p.id).map(r=>r.week_date),...K.filter(r=>r.user_id===p.id).map(r=>r.log_date),...W.filter(r=>r.user_id===p.id).map(r=>r.log_date)].filter(d=>dts(d)<=t).sort();const la=acts.pop();return la&&(t-dts(la))/DAY>=7}).length);
 const wkS=ws.map(t=>C.filter(r=>{const x=dts(r.week_date);return x<=t&&t-x<7*DAY}).length);
 const adS=ws.map(t=>{const a=C.filter(r=>r.adherence!=null&&dts(r.week_date)<=t&&t-dts(r.week_date)<28*DAY).map(r=>+r.adherence);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null});
 return {all,late,tot:P.length,act:all.filter(s=>!s.late).length,totS:tot,lateS,wkc,wkS,ad:ads.length?Math.round(ads.reduce((a,b)=>a+b,0)/ads.length):null,adS}}
function today(){return new Date().toLocaleDateString('ar-EG-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
function side(){const ci=me?ini(me.full_name):'DR';
 return `<aside id="dsb"><div class="lg"><b class="lgn lt">Dr Eslam</b><small class="wtg">Online Coaching</small></div>
 <nav>${NAV.map(n=>`<a href="#${n[1]}" data-n="${n[1]}">${svg(n[0],20)}<span>${n[2]}</span></a>`).join('')}<a href="posts.html">${svg('chk',20)}<span>بوستات الشهر</span></a><a href="live.html">${svg('chk',20)}<span>المتابعة المباشرة</span></a></nav>
 <div class="uc"><button id="dlo" aria-label="تسجيل خروج" title="تسجيل خروج">${svg('out',20)}</button><div><b>${esc(me?me.full_name:'')}</b><small>كوتش</small></div><span class="uav">${esc(ci)}</span></div></aside>`}
function seenKey(){return 'pv_seen_'+(uid||'x')}
function seenAll(){try{return JSON.parse(localStorage.getItem(seenKey())||'{}')}catch(e){return {}}}
function seenHas(kind,key){const s=seenAll();return !!(s[kind]&&s[kind].indexOf(key)>=0)}
function seenMark(kind,keys){try{const s=seenAll();s[kind]=keys.slice();localStorage.setItem(seenKey(),JSON.stringify(s))}catch(e){}}
function alertsData(){const k=window.__k;const a=[];if(!k)return a;
 (k.late||[]).slice().sort(function(x,y){return (y.days||0)-(x.days||0)}).forEach(function(s){a.push({key:'late:'+s.p.id,cls:'',href:'#c='+s.p.id,txt:'تأخر "'+nm(s.p)+'" عن المتابعة، آخر نشاط من '+s.days+' يوم'})});
 (k.all||[]).filter(function(s){return s.fresh}).forEach(function(s){a.push({key:'fresh:'+s.p.id,cls:'y',href:'#c='+s.p.id,txt:'"'+nm(s.p)+'" لسه ما سجّل أي نشاط'})});
 P.filter(function(p){return !WP.some(function(w){return w.client_id===p.id})}).forEach(function(p){a.push({key:'plan:'+p.id,cls:'y',href:'#c='+p.id,txt:'"'+nm(p)+'" مفيش له برنامج تمرين'})});
 return a}
function unseenAlerts(){return alertsData().filter(function(x){return !seenHas('al',x.key)})}
function top(){const k=window.__k;const un=unseenAlerts().length;window.__unseenAlerts=function(){return unseenAlerts().length};window.__openAlerts=function(){var b=document.getElementById('dbl');if(b)b.click()};return `<div class="dtb"><div class="tw"><h2>أهلاً بك، د. إسلام</h2><small>${today()}</small></div>
 <div class="dtt"><button class="gb" id="dad">${svg('plus',18)} إضافة متدرب</button><div class="bl"><button id="dbl" aria-label="التنبيهات">${svg('bell',20)}${un?`<i>${un}</i>`:''}</button></div><label class="se">${svg('srch',18)}<input id="dsr" placeholder="البحث عن متدرب" autocomplete="off"><div id="dsrr" class="srr hide"></div></label></div></div>`}
function kcard(t,v,sub,sp,cls){return `<div class="kc ${cls||''}"><div class="kh">${t}</div><div class="kb"><div><b>${v}</b><small>${sub}</small></div>${sp}</div></div>`}
function pays(){return (N||[]).map(function(r){var m=/^PAY\|([0-9.]+)\|(\d{4}-\d{2}-\d{2})\|(\d+)\|?(.*)$/.exec(String(r.note||''));return m?{amt:+m[1],date:m[2],months:+m[3],name:m[4]||'',cid:r.client_id}:null}).filter(Boolean)}
function monthCollected(){var p=pays(),d=new Date(NOW),y=d.getFullYear(),mo=d.getMonth(),s=new Date(y,mo,1).getTime(),e=new Date(y,mo+1,1).getTime();return p.filter(function(x){var t=dts(x.date);return t>=s&&t<e}).reduce(function(a,b){return a+b.amt},0)}
function home(){const k=window.__k;const lateN=k.late.length;const TGT=10000;const COL=monthCollected();const COLPC=Math.min(100,Math.round(COL/TGT*100));
 const rows=k.all.slice().sort((a,b)=>(a.days??9999)-(b.days??9999)).map(s=>{
   const cl=s.fresh?'dt3':s.late?'dt2':'dt1', tx=s.fresh?'جديد':s.late?'متأخر':'نشط';
   return `<tr data-go="${esc(s.p.id)}"><td><span class="tn"><span class="av">${esc(ini(nm(s.p)))}</span><b>${esc(nm(s.p))}</b></span></td><td>${s.la?ago(s.la):'لسه ما بدأ'}</td><td><span class="dot ${cl}"></span>${tx}${waI(s)}</td></tr>`}).join('')||'<tr><td colspan="3" class="em">لسه مفيش متدربين مسجلين.</td></tr>';
 const al=[];
 k.late.slice().sort((a,b)=>(b.days??0)-(a.days??0)).forEach(s=>al.push(`<a href="#c=${esc(s.p.id)}" class="ao"><i></i>تأخر "${esc(nm(s.p))}" عن المتابعة، آخر نشاط من ${s.days} يوم</a>`));
 k.all.filter(s=>s.fresh).forEach(s=>al.push(`<a href="#c=${esc(s.p.id)}" class="ao y"><i></i>"${esc(nm(s.p))}" لسه ما سجّل أي نشاط</a>`));
 const noPlan=P.filter(p=>!WP.some(w=>w.client_id===p.id));noPlan.forEach(p=>al.push(`<a href="#c=${esc(p.id)}" class="ao y"><i></i>"${esc(nm(p))}" مفيش له برنامج تمرين</a>`));
 const todo=[],tdDone=tdSet();
 const mkt=(id,html)=>todo.push(`<button type="button" class="chk${tdDone.has(id)?' done':''}" data-td="${esc(id)}"><span class="bx"></span><div>${html}</div></button>`);
 k.late.slice().sort((a,b)=>(b.days??0)-(a.days??0)).forEach(s=>mkt('late:'+s.p.id,`كلّم <b>${esc(nm(s.p))}</b> — متأخر ${s.days} يوم`));
 k.all.filter(s=>s.fresh).forEach(s=>mkt('fresh:'+s.p.id,`<b>${esc(nm(s.p))}</b> لسه ما سجّل أي نشاط`));
 noPlan.forEach(p=>mkt('plan:'+p.id,`اعمل برنامج تمرين لـ<b>${esc(nm(p))}</b>`));
 const tdl=todo.slice(0,5).join('')||'<div class="em">مفيش حاجة مستعجلة النهاردة ✓</div>';
 const vs=V||[],vt0=NOW-DAY,vt7=NOW-7*DAY;
 const vToday=vs.length?vs.filter(r=>dts(r.created_at)>=vt0).length:null;
 const vUniq=vs.length?new Set(vs.filter(r=>dts(r.created_at)>=vt7).map(r=>r.vid)).size:null;
 const ev=[];C.forEach(r=>ev.push({t:r.created_at||r.week_date,n:r.user_id,a:'أرسل متابعة'}));W.forEach(r=>ev.push({t:r.created_at||r.log_date,n:r.user_id,a:'حدّث الوزن'}));K.forEach(r=>ev.push({t:r.created_at||r.log_date,n:r.user_id,a:'سجّل تمرين'}));
 ev.sort((a,b)=>dts(a.t)<dts(b.t)?1:-1);const tl=ev.slice(0,4).map(e=>{const p=P.find(x=>x.id===e.n);return `<li><i></i><div><small>${String(e.t).length>10?dl(e.t)+' · '+tm(e.t):dl(e.t)}</small><b>${esc(p?nm(p):'—')} · ${e.a}</b></div></li>`}).join('')||'<li class="em">لسه مفيش متابعات.</li>';
 return `<div class="hero">
 <div class="gc gcard">
 <div class="gtag">الهدف الشهري</div><div class="gtape gt1"></div><div class="gtape gt2"></div>
 <div class="gin">
  <div class="gframe"><div class="ght"></div><div class="gdisc"></div>
   <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="41" fill="none" stroke="#17120D" stroke-width="13" opacity=".10"/><circle cx="50" cy="50" r="41" fill="none" stroke="#C8FF2E" stroke-width="13" stroke-linecap="round" stroke-dasharray="${Math.max(1,Math.round(COL/TGT*258))} 300" transform="rotate(-90 50 50)"/></svg>
   <div class="gpct"><b>${COLPC}%</b><s>من الهدف</s></div></div>
  <div class="gtx"><h3>هدف الشهر</h3>
   <div class="gnum">${TGT.toLocaleString("en-US")} <span>جنيه</span></div>
   <div class="gsub">أونلاين كوتشينج · المحقق ${COL.toLocaleString("en-US")}</div>
   <div class="gbrand">معيد بجامعة الأزهر · محاضر</div>
   <button type="button" class="gpb" id="gpb">+ سجّل دفعة</button></div>
 </div>
 <div class="gfoot"><div class="gmn">فاضل ${Math.max(0,TGT-COL).toLocaleString("en-US")} جنيه على الهدف</div><div class="gstamp">${COLPC}% خلصوا</div></div>
</div>
 <div class="mini" style="grid-template-columns:repeat(2,minmax(0,1fr))">
  <div class="mc"><div class="ml">${arN(k.act,'متدرب نشط','متدربين نشطين','متدربين نشطين','متدرب نشط')}</div><div class="mv">${k.act}</div><div class="ms">${k.tot?(k.tot===1?'من متدرب واحد':k.tot===2?'من متدربين':'من '+k.tot+(k.tot<=10?' متدربين':' متدرب')):'مفيش متدربين'}</div></div>
  <div class="mc"><div class="ml">زيارات النهاردة</div><div class="mv">${vToday==null?'—':vToday}</div><div class="ms">${vUniq==null?'مفيش زيارات مسجلة':arN(vUniq,'زائر واحد مميز','زائرين مميزين',vUniq+' زوار مميزين',vUniq+' زائر مميز')+' (٧ أيام)'}</div></div>
 </div></div>
 <div class="mz">
 <section class="pn tr2 mzs"><h3>المتدربين</h3><table><thead><tr><th>المتدرب</th><th>آخر نشاط</th><th>الحالة</th></tr></thead><tbody>${rows}</tbody></table></section>
 <section class="pn td"><h3>اعمله النهاردة</h3>${tdl}</section>
 
 ${bkBox()}${vsBox()}
 <section class="pn tl"><h3>الخط الزمني للمتابعات اليومية</h3><ul>${tl}</ul></section>
 <section class="pn cv mzc"><h3>منحنى الوزن والالتزام</h3>${chartBox()}</section></div>`}
function waI(s){if(s.fresh||!s.late)return '';const n=waNum(s.p.id);if(!n)return '';
 const t=encodeURIComponent('أهلاً '+nm(s.p)+'، وحشتنا في المتابعة 😊 آخر نشاط كان من '+(s.days??0)+' يوم. لو محتاج أي تعديل في الخطة قولي.');
 return `<a class="wai" data-ink4 target="_blank" rel="noopener" href="https://wa.me/${n}?text=${t}" title="يفتح واتساب برسالة تذكير جاهزة، وأنت اللي بتبعتها">${svg('wa',14)}</a>`}
function waB(s){if(s.fresh||!s.late)return '';const n=waNum(s.p.id);if(!n)return '<span class="wab off" data-ink4 title="مفيش رقم تليفون مسجل للمتدرب ده">واتساب</span>';
 const t=encodeURIComponent('أهلاً '+nm(s.p)+'، وحشتنا في المتابعة 😊 آخر نشاط كان من '+(s.days??0)+' يوم. لو محتاج أي تعديل في الخطة قولي.');
 return `<a class="wab" data-ink4 target="_blank" rel="noopener" href="https://wa.me/${n}?text=${t}" title="يفتح واتساب برسالة تذكير جاهزة، وأنت اللي بتبعتها بنفسك">واتساب</a>`}
function bkBox(){const rows=B.map(r=>{const p=P.find(x=>x.id===r.client_id);return `<tr><td>${esc(p?nm(p):'—')}</td><td>${esc(r.kind||'استشارة')}</td><td>${r.preferred_at?dl(r.preferred_at):'—'}</td><td>${dl(r.created_at)}</td><td><span class="ch ${r.status==='pending'?'ld':'ok'}">${r.status==='pending'?'معلّق':esc(r.status)}</span></td></tr>`}).join('');
 return `<section class="pn bk"><h3>طلبات حجز الاستشارات</h3>${B.length?`<table><thead><tr><th>المتدرب</th><th>النوع</th><th>الوقت المفضل</th><th>أُرسل</th><th>الحالة</th></tr></thead><tbody>${rows}</tbody></table>`:'<div class="em">مفيش طلبات حجز لسه.</div>'}</section>`}
function vsBox(){const vs=V||[],t0=NOW-DAY,t7=NOW-7*DAY;
 if(!vs.length)return `<section class="pn vb"><h3>الزوار</h3><div class="em">لسه مفيش زيارات مسجّلة. العدّاد شغال من وقت التحديث، وبيسجّل الصفحة ومصدر الزيارة بس من غير أي بيانات شخصية، ومبيحددش هوية الزائر إلا لو سجّل حساب.</div></section>`;
 const today=vs.filter(r=>dts(r.created_at)>=t0).length,week=vs.filter(r=>dts(r.created_at)>=t7).length;
 const uniq=new Set(vs.filter(r=>dts(r.created_at)>=t7).map(r=>r.vid)).size;
 const cnt={};vs.forEach(r=>{cnt[r.path]=(cnt[r.path]||0)+1});
 const tops=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).slice(0,3).map(p=>`<div class="br"><span dir="ltr">${esc(p)}</span><b>${cnt[p]}</b></div>`).join('');
 const src={};vs.forEach(r=>{const h=String(r.referrer||"").toLowerCase();let k="مباشر";if(/bing/.test(h))k="Bing";else if(/facebook|fb\.|fbclid/.test(h))k="فيسبوك";else if(/instagram/.test(h))k="إنستجرام";else if(/google/.test(h))k="جوجل";else if(/dr-eslam\.de5\.net/.test(h))k="داخلي";else if(h)k="أخرى";src[k]=(src[k]||0)+1});
 const srcT=vs.length||1;
 const srt=Object.keys(src).sort(function(a,b){return src[b]-src[a]});
 const mx=Math.max.apply(null,srt.map(function(k){return src[k]}).concat([1]));
 const rowsHtml=srt.map(function(k){var pc=Math.round(src[k]/srcT*100);return '<div class="vxr"><span class="vxn">'+esc(k)+'</span><span class="vxt"><i style="width:'+Math.max(2,Math.round(src[k]/mx*100))+'%"></i></span><span class="vxv"><b>'+src[k]+'</b><small>'+pc+'%</small></span></div>'}).join('');
 const colsHtml=srt.map(function(k){var pc=Math.round(src[k]/mx*100);return '<div class="vxc"><span class="vxcv">'+src[k]+'</span><span class="vxcb"><i style="height:'+Math.max(3,pc)+'%"></i></span><span class="vxcl">'+esc(k)+'</span></div>'}).join('');
 const srcs='<div class="vsx"><input type="radio" name="vsor" id="vsh" checked><label for="vsh">أفقي</label><input type="radio" name="vsor" id="vsv2"><label for="vsv2">رأسي</label><div class="vxrw">'+rowsHtml+'</div><div class="vxcols">'+colsHtml+'</div></div>';
 const vbBucket=function(mode){const arr=[],d0=new Date(NOW);if(mode==='d'){for(let i=13;i>=0;i--){const s=NOW-i*DAY,e=s+DAY;arr.push({k:String(new Date(s).getDate()),n:vs.filter(function(r){var t=dts(r.created_at);return t>=s&&t<e}).length})}}else if(mode==='w'){for(let i=7;i>=0;i--){const s=NOW-i*7*DAY,e=s+7*DAY;arr.push({k:String(8-i),n:vs.filter(function(r){var t=dts(r.created_at);return t>=s&&t<e}).length})}}else{for(let i=5;i>=0;i--){const s=new Date(d0.getFullYear(),d0.getMonth()-i,1).getTime(),e=new Date(d0.getFullYear(),d0.getMonth()-i+1,1).getTime();arr.push({k:String(new Date(s).getMonth()+1),n:vs.filter(function(r){var t=dts(r.created_at);return t>=s&&t<e}).length})}}return arr};
const vbBars=function(mode){const a=vbBucket(mode),mx=Math.max.apply(null,a.map(function(x){return x.n}).concat([1]));return '<div class="vgr v'+mode+'">'+a.map(function(x){return '<i title="'+x.k+': '+x.n+'" style="height:'+Math.max(3,Math.round(x.n/mx*100))+'%"></i>'}).join('')+'</div>'+'<div class="vxl v'+mode+'">'+a.map(function(x){return '<span>'+x.k+'</span>'}).join('')+'</div>'};
const recent=vs.slice(0,3).map(r=>`<li><i></i><div><small>${dl(r.created_at)} · ${tm(r.created_at)}</small><b dir="ltr">${esc(r.path)}</b>${r.referrer?`<small class="mut">من ${esc(r.referrer)}</small>`:''}</div></li>`).join('');
 return `<section class="pn vb"><h3>الزوار</h3><div class="vsg"><div><b>${today}</b><span>زيارات النهاردة</span></div><div><b>${week}</b><span>آخر ٧ أيام</span></div><div><b>${uniq}</b><span>زائر مميز (٧ أيام)</span></div></div><h4>مصادر الزيارات</h4>${srcs}<h4>الزيارات</h4><div class="vch"><input type="radio" name="vper" id="vpd" checked><label for="vpd">يومي</label><input type="radio" name="vper" id="vpw"><label for="vpw">أسبوعي</label><input type="radio" name="vper" id="vpm"><label for="vpm">شهري</label>${vbBars('d')}${vbBars('w')}${vbBars('m')}</div><button type="button" class="vrb" id="vrbtn"><span class="vi">▤</span>آخر الزيارات</button><ul class="vsl hide" id="vrlist">${recent}</ul></section>`}
function qe(){const o=P.map(p=>`<option value="${esc(p.id)}">${esc(nm(p))}</option>`).join('');
 return `<div class="qf"><select id="qc"><option value="">اختر المتدرب</option>${o}</select><select id="qk"><option value="kcal">السعرات (kcal)</option><option value="protein_g">البروتين (جم)</option><option value="carbs_g">الكارب (جم)</option><option value="fat_g">الدهون (جم)</option><option value="water_l">المياه (لتر)</option></select><input id="qv" type="number" step="0.1" min="0" placeholder="القيمة الجديدة"><button class="gb" id="qs">تحديث</button><div class="m" id="qm"></div><a href="coach-diet.html" class="lk">فتح محرر الدايت الكامل</a></div>`}
function chartBox(){const best=P.map(p=>({p,n:wts(p.id).length})).sort((a,b)=>b.n-a.n)[0];const o=P.map(p=>`<option value="${esc(p.id)}"${best&&p.id===best.p.id?" selected":""}>${esc(nm(p))}</option>`).join('');
 return `<div class="cvh"><select id="cc">${o}</select><div class="sg"><button data-r="6" class="on">٦ أسابيع</button><button data-r="0">الكل</button></div></div><div id="cvs"></div><div class="lgd"><span id="lgw"><i class="g"></i>الوزن (كجم)</span><span id="lga"><i class="o"></i>الالتزام (٪)</span></div>`}
function drawChart(){const el=$('cvs');if(!el)return;
 const id=$('cc').value,rg=+document.querySelector('.sg .on').dataset.r;
 let w=wts(id),a=C.filter(r=>r.user_id===id&&r.adherence!=null).map(r=>({d:r.week_date,v:+r.adherence})).sort((x,y)=>x.d<y.d?-1:1);
 if(rg){const lim=NOW-rg*7*DAY;w=w.filter(x=>dts(x.d)>=lim);a=a.filter(x=>dts(x.d)>=lim)}
 const hasW=w.length>=1,hasA=a.length>=1;
 if(!hasW&&!hasA){el.innerHTML='<div class="em">'+(rg?'مفيش قياسين على الأقل في آخر ٦ أسابيع. جرّب "الكل".':'محتاج قياسين على الأقل عشان الرسم.')+'</div>';return}
 const pts=[...(hasW?w:[]),...(hasA?a:[])].map(x=>dts(x.d));const t0=Math.min(...pts),t1=Math.max(...pts);
 const W=760,L=54,R=26,px=d=>R+((dts(d)-t0)/((t1-t0)||1))*(W-L-R);
 const plot=(arr,mn,mx,cls,H,showX)=>{const top=18,bot=showX?40:12;const one=arr.length===1;const PX=d=>one?(W+R)/2:px(d);
  const py=v=>H-bot-((v-mn)/((mx-mn)||1))*(H-top-bot);
  const grid=[0,1,2,3].map(i=>{const v=mn+(mx-mn)*(3-i)/3,y=top+(H-top-bot)*i/3;
   return `<path d="M${L} ${y.toFixed(1)}H${W-R}" class="gr"/><text x="${L-9}" y="${(y+3.5).toFixed(1)}" class="tx" text-anchor="end">${Math.round(v*10)/10}</text>`}).join('');
  const d=one?"":arr.map((q,i)=>(i?'L':'M')+PX(q.d).toFixed(1)+' '+py(q.v).toFixed(1)).join('');
  const dots=arr.map(q=>`<circle cx="${PX(q.d).toFixed(1)}" cy="${py(q.v).toFixed(1)}" r="${one?6.5:3.4}" class="${cls}d"/>`).join('');
  let lastX=-99;const vals=arr.map(q=>{const x=PX(q.d);if(x-lastX<44)return '';lastX=x;
   return `<text x="${x.toFixed(1)}" y="${(py(q.v)-(one?14:10)).toFixed(1)}" class="tx${one?" big":""}" text-anchor="middle">${q.v}</text>`}).join('');
  const step=arr.length>8?2:1;
  const xl=showX?arr.map((q,i)=>{if(i%step)return '';const x=PX(q.d);
   return `<text x="${x.toFixed(1)}" y="${H-10}" class="tx xlb" text-anchor="end" transform="rotate(-42 ${x.toFixed(1)} ${H-10})">${dl(q.d)}</text>`}).join(''):'';
  return `<svg viewBox="0 0 ${W} ${H}" class="cs">${grid}<path d="${d}" class="${cls}"/>${dots}${vals}${xl}</svg>`};
 const wv=w.map(x=>x.v);let html='';
 if(hasW){const mn=Math.min(...wv),mx=Math.max(...wv);html+=`<div class="csb"><b>الوزن (كجم)</b>${plot(w,mn-1,mx+1,'cw',190,!hasA)}${w.length===1?'<div style="font-size:12px;opacity:.8;text-align:center;margin-top:6px">قياس واحد — محتاج قياسين على الأقل للخط</div>':''}</div>`}
 if(hasA){html+=`<div class="csb"><b>الالتزام (٪)</b>${plot(a,0,100,'ca',150,true)}${a.length===1?'<div style="font-size:12px;opacity:.8;text-align:center;margin-top:6px">قياس واحد — محتاج قياسين على الأقل للخط</div>':''}</div>`}
 if(!document.getElementById('cvbig')){const st=document.createElement('style');st.id='cvbig';st.textContent='.cs text.big{font-size:15px;font-weight:700}';document.head.appendChild(st)}el.innerHTML=html;const lw=$('lgw'),la=$('lga');if(lw)lw.style.display=hasW?'':'none';if(la)la.style.display=hasA?'':'none'}
function listView(title,sub,html){return `<div class="vh"><h2>${title}</h2><small>${sub}</small></div>${html}`}
function trainees(){return P.map(stat).sort((a,b)=>(a.days??9999)-(b.days??9999))}
function plansView(){const rows=P.map(p=>{const w=WP.filter(x=>x.client_id===p.id).sort((a,b)=>a.created_at<b.created_at?1:-1)[0];return `<tr><td><span class="tn"><span class="av">${esc(ini(nm(p)))}</span><b>${esc(nm(p))}</b></span></td><td>${w?esc(w.title):'<span class="mut">مفيش برنامج</span>'}</td><td>${w?dl(w.created_at):'—'}</td><td><a class="gb sm" href="#c=${esc(p.id)}">فتح الملف</a></td></tr>`}).join('');
 return listView('خطط التمارين','برنامج كل متدرب الحالي',`<section class="pn"><table><thead><tr><th>المتدرب</th><th>البرنامج</th><th>تاريخه</th><th></th></tr></thead><tbody>${rows||'<tr><td colspan="4" class="em">لسه مفيش متدربين.</td></tr>'}</tbody></table></section><p class="mut" style="margin-top:12px">تعديل تمارين البرنامج نفسه: غير متاح من الواجهة حالياً (بيتم من قاعدة البيانات).</p>`)}
function dietsView(){const rows=P.map(p=>{const d=DP.filter(x=>x.client_id===p.id).sort((a,b)=>a.created_at<b.created_at?1:-1)[0];return `<tr><td><span class="tn"><span class="av">${esc(ini(nm(p)))}</span><b>${esc(nm(p))}</b></span></td><td>${d?esc(d.kcal)+' سعر':'<span class="mut">مفيش دايت</span>'}</td><td>${d?`ب ${esc(d.protein_g)} · ك ${esc(d.carbs_g)} · د ${esc(d.fat_g)}`:'—'}</td><td>${d&&d.water_l?esc(d.water_l)+' لتر':'—'}</td><td><a class="gb sm" href="coach-diet.html?client=${esc(p.id)}">تعديل الدايت</a></td></tr>`}).join('');
 return listView('خطط التغذية','أهداف الدايت لكل متدرب',`<section class="pn"><table><thead><tr><th>المتدرب</th><th>السعرات</th><th>الماكروز</th><th>المياه</th><th></th></tr></thead><tbody>${rows||'<tr><td colspan="5" class="em">لسه مفيش متدربين.</td></tr>'}</tbody></table></section>`)}
function waNum(id){const a=A.find(x=>x.user_id===id);let d=String((a&&a.phone)||'').replace(/[^0-9]/g,'');if(!d)return '';if(d.startsWith('00'))d=d.slice(2);else if(d.startsWith('0'))d='20'+d.slice(1);return d.length>=10&&d.length<=15?d:''}
function msgsView(){const rows=P.map(p=>{const n=waNum(p.id),l=N.filter(x=>x.client_id===p.id).sort((a,b)=>a.created_at<b.created_at?1:-1)[0];return `<div class="mr"><span class="av">${esc(ini(nm(p)))}</span><div class="mi"><b>${esc(nm(p))}</b><small>${l?'آخر ملاحظة: '+esc(String(l.note).slice(0,80)):'مفيش ملاحظات'}</small></div>${n?`<a class="gb sm" target="_blank" rel="noopener" href="https://wa.me/${n}">${svg('wa',16)} واتساب</a>`:'<span class="mut">مفيش رقم</span>'}<a class="gb sm o" href="#c=${esc(p.id)}&n=1">ملاحظة</a></div>`}).join('');
 return listView('الرسائل','التواصل مع المتدربين على واتساب وملاحظاتك عليهم',`<section class="pn">${rows||'<div class="em">لسه مفيش متدربين.</div>'}</section>`)}
(function(){var c='.ig .iglead{font-size:15px;font-weight:700;color:#221f18;margin:0 0 10px}.ig .igslots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0 0 18px}.ig .igslot{background:#fffdf6;border:1px solid #e4ddc8;border-radius:14px;padding:14px 16px;position:relative}.ig .igsk{position:absolute;inset-inline-end:12px;top:10px;width:22px;height:22px;border-radius:50%;background:#0d0c09;color:#e6c65c;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center}.ig .igsd{font-size:16px;font-weight:800;color:#221f18}.ig .igsh{font-size:26px;font-weight:900;color:#221f18;margin:2px 0 4px}.ig .igsa{font-size:14px;color:#221f18}.ig .igsc{font-size:12.5px;color:#8b8676;margin-top:2px}.ig .igct{font-size:14px;font-weight:700;color:#221f18;margin:0 0 4px}.ig .igsvg{width:100%;height:auto;display:block}.ig .igleg{display:flex;gap:18px;flex-wrap:wrap;margin:10px 0 6px;font-size:13px;color:#221f18}.ig .igleg span{display:inline-flex;align-items:center;gap:7px}.ig .igd{width:13px;height:13px;border-radius:50%;display:inline-block}.ig .igd.g1{background:#c9a227}.ig .igd.g2{background:#c0392b;border-radius:2px}.ig .igd.g3{background:#0f7b6c;border-radius:3px}.ig .ign{font-size:12.5px;font-weight:400;color:#6b6455;margin-inline-start:10px}.ig .iglim{margin:8px 0 0;padding-inline-start:18px;font-size:13px;line-height:1.9;color:#3a352b}.ig .igcl{color:#6b6455}.dy .dyn{font-size:12.5px;font-weight:400;color:#6b6455;margin-inline-start:8px}.dy .dyl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.dy .dyi{display:flex;align-items:center;gap:10px;background:#fffdf6;border:1px solid #e4ddc8;border-radius:12px;padding:11px 14px;cursor:pointer;font-size:14px;color:#221f18}.dy .dyi:hover{border-color:#c9a227}.dy .dyb{width:22px;height:22px;border-radius:6px;border:1.5px solid #c9b98a;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:#fffdf6;flex:none;background:#fffdf6}.dy .dyi.on .dyb{background:#0d0c09;border-color:#0d0c09;color:#e6c65c}.dy .dyi.on .dyt{text-decoration:line-through;color:#6b6455}.dy .dyt{flex:1}.dy .dyh{font-size:12.5px;color:#8b8676}';var st=document.createElement('style');st.id='igx1';st.textContent=c;document.head.appendChild(st)})();
function pubBlocks(){
 const sw=(id,l,act)=>'<button type="button" class="pubb'+(act?' on':'')+'" data-pub="'+id+'">'+l+'</button>';
 setTimeout(function(){const bs=document.querySelectorAll('button[data-pub]');bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.toggle('on',x===b)});['ig','tt'].forEach(function(k){const e=document.getElementById('pub-'+k);if(e)e.style.display=(k===b.dataset.pub)?'':'none'})}})},0);
 return '<style>body #pubsw .pubb{font:900 14px Cairo,sans-serif!important;border:2px solid #17120D!important;border-radius:999px!important;padding:6px 20px!important;cursor:pointer;margin-inline-start:8px;background:#fff!important;background-image:none!important;color:#17120D!important;box-shadow:none!important}body #pubsw .pubb.on{background:#17120D!important;background-image:none!important;color:#E6C65C!important}</style><div id="pubsw" class="pubsw" style="margin:0 0 10px">'+sw('ig','إنستجرام',1)+sw('tt','تيك توك',0)+'</div><div id="pub-ig">'+igBlock()+'</div><div id="pub-tt" style="display:none">'+igBlock(window.__TT,'تيك توك','مفيش بيانات تيك توك لسه. أول ما يتحط ملف tt-posts.json بيظهر الرسم هنا.',true)+'</div>'}
function igBlock(d,nm0,empty,isTT){
 d=d===undefined?window.__IG:d;nm0=nm0||'إنستجرام';
 const sec='<section class="pn ig"><h3>مواعيد النشر — '+nm0+'</h3>';
 if(!d||!d.hours||!d.hours.length)return sec+'<div class="em">'+(empty||'مفيش ملف تصدير محمّل (ig-posts.json).')+'</div></section>';
 const M=d.meta||{},H=d.hours;
 const h12=function(h){var m=(+h)<12?'ص':'م',x=(+h)%12;if(x===0)x=12;return x+':00 '+m};
 const strong=H.filter(function(x){return x[2]>=5}).map(function(x){return {h:x[0],n:x[2],s:x[1],a:x[1]/x[2]}});
 const pool=strong.length?strong:H.map(function(x){return {h:x[0],n:x[2],s:x[1],a:x[1]/x[2]}});
 const slots=pool.slice().sort(function(a,b){return b.a-a.a}).slice(0,3);
 const maxS=Math.max.apply(null,H.map(function(x){return x[1]}).concat([1]));
 const yMax=Math.ceil(maxS/50)*50;
 const W=840,H2=420,pl=56,pr=30,pt=118,pb=116;
 const plotW=W-pl-pr,plotH=H2-pt-pb;
 const xh=function(h){return pl+(23.5-h)*(plotW/24)};
 const yv=function(v){return pt+(1-v/yMax)*plotH};
 var g='';
 [0,Math.round(yMax/2),yMax].forEach(function(v){var y=yv(v);
   g+='<line x1="'+pl+'" y1="'+y+'" x2="'+(W-pr)+'" y2="'+y+'" stroke="#e4ddc8" stroke-width="1"/>';
   g+='<text x="'+(W-pr+6)+'" y="'+(y+4)+'" font-size="13" fill="#6b6455" text-anchor="start">'+v+'</text>'});
 var bw=plotW/24*0.52;
 H.forEach(function(x){var h=x[0],v=x[1],c=x[2],px=xh(h),py=yv(v);
   g+='<rect x="'+(px-bw/2).toFixed(1)+'" y="'+py.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(pt+plotH-py).toFixed(1)+'" rx="4" fill="#c9a227"/>';
   g+='<text x="'+px.toFixed(1)+'" y="'+(py-8).toFixed(1)+'" font-size="13" font-weight="700" fill="#221f18" text-anchor="middle">'+v+'</text>';
   g+='<text x="'+px.toFixed(1)+'" y="'+(pt+plotH+22)+'" font-size="12" fill="#6b6455" text-anchor="middle">'+(h<12?h+'ص':(h===12?'12م':(h-12)+'م'))+'</text>';
   g+='<text x="'+px.toFixed(1)+'" y="'+(pt+plotH+40)+'" font-size="11" fill="#8b8676" text-anchor="middle">('+c+')</text>';
 });
 var sl=slots.map(function(s){return {s:s,x:xh(s.h)}}).sort(function(a,b){return a.x-b.x});
 var lastX=-999,lvl=0;
 sl.forEach(function(o){var x=o.x,s=o.s;
   if(x-lastX<80)lvl++;else lvl=0;lastX=x;
   g+='<line x1="'+x+'" y1="'+(pt-10)+'" x2="'+x+'" y2="'+(pt+plotH)+'" stroke="#c0392b" stroke-width="2.5" stroke-dasharray="7 5"/>';
   g+='<text x="'+x+'" y="'+(pt-22-lvl*20)+'" font-size="14" font-weight="700" fill="#c0392b" text-anchor="middle">'+esc(h12(s.h))+'</text>';
   g+='<rect x="'+(x-10)+'" y="'+(pt+plotH+62)+'" width="20" height="20" rx="4" fill="#0f7b6c"/>';
 });
 const svg='<svg class="igsvg" viewBox="0 0 '+W+' '+H2+'" role="img" aria-label="تفاعل بوستاتك حسب ساعة النشر بتوقيت القاهرة">'+g+'</svg>';
 const cards=slots.map(function(s,i){
   return '<div class="igslot"><div class="igsk">'+(i+1)+'</div><div class="igsh">'+esc(h12(s.h))+'</div><div class="igsa">متوسط '+Math.round(s.a)+' تفاعل</div><div class="igsc">'+s.n+' بوست</div></div>'}).join('');
 const total=M.total||'—',rows=M.rows||'—';
 return sec
 +'<div class="igtop"><div class="iglead">انشر في الأوقات دي — بتوقيت القاهرة:</div><div class="igslots">'+cards+'</div></div>'
 +'<div class="igchart"><div class="igct">تفاعل بوستاتك على مدار اليوم <span class="ign">'+rows+' بوست عندهم أرقام · من إجمالي '+total+' بوست</span></div>'+svg+'</div>'
 +'<div class="igleg"><span><i class="igd g1"></i>التفاعل (لايكات + كومنتات + شير + سيفز)</span><span><i class="igd g2"></i>موعد مقترح</span><span><i class="igd g3"></i>مخطط — لسه ما اتنشرش</span><span class="igcl">الرقم اللي تحت الساعة = عدد البوستات في الساعة دي</span></div>'
 +'<ul class="iglim">'
 +(isTT?'':'<li>مش بنرسم الريتش ولا الامبريشنز: في '+(M.flag||77)+' بوست الريتش أقل من اللايكات وده مستحيل، والفوتو بيقيس امبريشنز والريلز بلايز فمش على نفس المحور. التفاعل هو المقياس الوحيد المتسق من 2020 لحد 2026.</li><li>ساعات النشر استرشادية: من 1 لـ16 بوست في الساعة، وأغلبها بين 12 الضهر و8 بالليل.</li>')
 +'<li>التوقيت كله بتوقيت القاهرة زي ما ميتا مسجّلة، مش متحوّل.</li>'
 +'</ul>'
 +'</section>';
}
function dayKey(){var d=new Date();return 'pv_day_'+(uid||'x')+'_'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dayState(){try{return JSON.parse(localStorage.getItem(dayKey())||'[]')}catch(e){return []}}
function daySave(a){try{localStorage.setItem(dayKey(),JSON.stringify(a))}catch(e){}}
function dayCard(){
 var T=[['ساعة المذاكرة','12:30 م'],['تسجيل CPT','2:00 م'],['بوست الريلز','6:00 م'],['القراءة بعد المغرب','بعد المغرب']];
 var st=dayState();
 var done=T.filter(function(t,i){return st[i]}).length;
 var rows=T.map(function(t,i){var on=!!st[i];
   return '<li class="dyi'+(on?' on':'')+'" data-i="'+i+'"><span class="dyb">'+(on?'✓':'')+'</span><span class="dyt">'+esc(t[0])+'</span><span class="dyh">'+esc(t[1])+'</span></li>'}).join('');
 if(!window.__dyBound){window.__dyBound=1;document.addEventListener('click',function(e){
   var li=e.target.closest?e.target.closest('.dyi'):null;if(!li)return;
   var i=+li.dataset.i,a=dayState();a[i]=!a[i];daySave(a);
   li.classList.toggle('on',!!a[i]);var b=li.querySelector('.dyb');if(b)b.textContent=a[i]?'✓':'';
   var w=document.querySelector('.dy .dyn');if(w){var n=dayState().filter(Boolean).length;w.textContent=n+' من 4 خلصوا'}
 })}
 return '<section class="pn dy"><h3>خطة اليوم <span class="dyn">'+done+' من 4 خلصوا</span></h3><ul class="dyl">'+rows+'</ul></section>'
}
function anView(){const k=window.__k,all=k.all,wl=[];
 all.forEach(s=>{if(s.w.length>1)wl.push({n:nm(s.p),d:+(s.w[s.w.length-1].v-s.w[0].v).toFixed(1)})});
 const bars=all.filter(s=>s.ad!=null).map(s=>`<div class="br"><span>${esc(nm(s.p))}</span><div><i style="width:${Math.min(100,s.ad)}%"></i></div><b>${s.ad}%</b></div>`).join('')||'<div class="em">محتاج متابعات فيها نسبة التزام.</div>';
 return listView('التحليلات','أرقام حقيقية من متابعات المتدربين',`${pubBlocks()}<div class="kr">${kcard('إجمالي المتدربين',k.tot,'',spark(k.totS))}${kcard('متابعات الأسبوع',k.wkc,'',spark(k.wkS))}${kcard('الالتزام العام',k.ad!=null?k.ad+'%':'—','',spark(k.adS))}${kcard('متأخرين',k.late.length,'',spark(k.lateS,'or'),'or')}</div>
 <div class="g2b"><section class="pn"><h3>الالتزام لكل متدرب</h3>${bars}</section><section class="pn"><h3>تغيّر الوزن من أول قياس</h3>${wl.length?wl.map(x=>`<div class="br"><span>${esc(x.n)}</span><b dir="ltr">${x.d>0?'+':''}${x.d} كجم</b></div>`).join(''):'<div class="em">محتاج قياسين وزن لكل متدرب.</div>'}</section></div>${dayCard()}`)}
function clientsView(){return listView('المتدربين','كل المتدربين المسجلين',`<section class="pn"><table><thead><tr><th>المتدرب</th><th>الوزن</th><th>الالتزام</th><th>آخر نشاط</th><th>الحالة</th><th></th></tr></thead><tbody>${trainees().map(s=>`<tr data-go="${esc(s.p.id)}"><td><span class="tn"><span class="av">${esc(ini(nm(s.p)))}</span><b>${esc(nm(s.p))}</b></span></td><td><span class="wc">${s.lw!=null?s.lw+' كجم':'—'}${spark((s.w||[]).map(x=>x.v),'wt')}</span></td><td>${ring(s.ad,38)}</td><td>${s.la?ago(s.la):'لسه ما بدأ'}</td><td><span class="ch ${s.fresh?'nw':s.late?'ld':'ok'}">${s.fresh?'جديد':s.late?'متأخر':'نشط'}</span></td><td><a class="gb sm" href="#c=${esc(s.p.id)}">فتح الملف</a></td></tr>`).join('')||'<tr><td colspan="6" class="em">لسه مفيش متدربين.</td></tr>'}</tbody></table></section>`)}
function curView(){const h=location.hash.replace('#','');if(h===''||h==='home'||h==='dash')return 'home';if(['clients','plans','diets','msgs','analytics'].includes(h))return h;return 'other'}
function render(){if(!ready)return;const v=curView();document.body.dataset.dv=v;
 document.querySelectorAll('#dsb nav a').forEach(a=>{const h=location.hash.replace('#','')||'home',n=a.dataset.n;a.classList.toggle('on',n===h||(n==='clients'&&h.startsWith('c='))||(n==='home'&&h==='dash'))});
 const m=$('dm');if(!m)return;
 if(v==='other'){m.innerHTML='';return}
 window.__k=kpis();
 const body=v==='home'?home():v==='clients'?clientsView():v==='plans'?plansView():v==='diets'?dietsView():v==='msgs'?msgsView():anView();
 m.innerHTML=top()+body;wire();window.scrollTo(0,0)}
function wire(){
 const sr=$('dsr'),rr=$('dsrr');if(sr){sr.oninput=()=>{const q=sr.value.trim().toLowerCase();if(!q){rr.classList.add('hide');return}const hit=P.filter(p=>nm(p).toLowerCase().includes(q)).slice(0,6);rr.innerHTML=hit.length?hit.map(p=>`<a href="#c=${esc(p.id)}">${esc(nm(p))}</a>`).join(''):'<span class="mut">مفيش نتيجة</span>';rr.classList.remove('hide')}}
 document.querySelectorAll('tr[data-go]').forEach(r=>r.onclick=e=>{if(e.target.closest('a,button'))return;location.hash='#c='+r.dataset.go});
 document.querySelectorAll('.dts').forEach(b=>b.onclick=e=>{e.stopPropagation();location.hash='#c='+b.dataset.m});
 document.querySelectorAll('[data-td]').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();const s=tdSet(),id=b.dataset.td;if(s.has(id)){s.delete(id);b.classList.remove('done')}else{s.add(id);b.classList.add('done')}tdSave(s)});
 const dad=$('dad');if(dad)dad.onclick=()=>{const u=location.origin+'/account.html';navigator.clipboard.writeText(u).then(()=>alert('اتنسخ لينك التسجيل. ابعته للمتدرب وهو يعمل حسابه بنفسه:\n'+u),()=>prompt('لينك التسجيل للمتدرب:',u))};
 const dbl=$('dbl');if(dbl)dbl.onclick=()=>{const old=document.getElementById('aldd');if(old){old.remove();return}const a=alertsData();const box=document.createElement('div');box.id='aldd';box.className='aldd';box.innerHTML='<div class="ah">التنبيهات</div>'+(a.length?a.slice(0,12).map(function(x){return '<a href="'+x.href+'" class="ao '+(x.cls||'')+'"><i></i>'+esc(x.txt)+'</a>'}).join(''):'<div class="em">مفيش تنبيهات دلوقتي ✓</div>');const w=dbl.parentNode;w.style.position='relative';w.appendChild(box);seenMark('al',a.map(function(x){return x.key}));const bd=dbl.querySelector('i');if(bd)bd.remove();const cg=document.querySelector('.gbar .gb2[data-g="al"]');if(cg){const nb=cg.querySelector('b');if(nb)nb.textContent='0';cg.classList.remove('bad')}document.addEventListener('click',function h(e){if(!box.contains(e.target)&&!dbl.contains(e.target)){box.remove();document.removeEventListener('click',h)}});};
 const vrb=$('vrbtn');if(vrb)vrb.onclick=()=>{const l=$('vrlist');if(l)l.classList.toggle('hide');vrb.classList.toggle('on')};
 const gpb=$('gpb');if(gpb)gpb.onclick=function(){
  if(document.getElementById('gpf'))return;
  const card=gpb.closest('.gc');if(!card)return;
  const f=document.createElement('div');f.id='gpf';f.className='gpf';
  const opts=P.map(function(p){return '<option value="'+esc(p.id)+'">'+esc(nm(p))+'</option>'}).join('');
  const tdy=new Date(NOW).toISOString().slice(0,10);
  f.innerHTML='<div class="gr"><select id="gpc"><option value="">— متدرب مسجّل —</option>'+opts+'</select><input id="gpn" placeholder="أو اكتب الاسم"></div>'
   +'<div class="gr"><input id="gpa" type="number" min="1" placeholder="المبلغ (جنيه)"><input id="gpd" type="date" value="'+tdy+'"><input id="gpm" type="number" min="1" value="1" title="عدد الشهور"></div>'
   +'<div class="gr"><button type="button" id="gps">حفظ الدفعة</button><span id="gpm2" class="gm"></span></div>';
  card.appendChild(f);
  $('gps').onclick=async function(){
    const cid=$('gpc').value,txt=($('gpn').value||'').trim(),amt=+$('gpa').value,dt=$('gpd').value,mn=+($('gpm').value||1),msg=$('gpm2');
    if(!amt||!dt){msg.textContent='اكتب المبلغ والتاريخ.';return}
    const p=P.find(function(x){return x.id===cid});
    const nmn=p?nm(p):txt;
    if(!nmn){msg.textContent='اختار المتدرب أو اكتب الاسم.';return}
    msg.textContent='بيتحفظ...';
    const row={note:'PAY|'+amt+'|'+dt+'|'+mn+'|'+nmn};if(p)row.client_id=p.id;
    const r=await sb.from('coach_notes').insert(row).select().single();
    if(r.error){msg.textContent='ما اتحفظش: '+r.error.message;return}
    N.push(r.data);render(location.hash.replace('#','')||'home');
  };
 };
 const qs=$('qs');if(qs)qs.onclick=async()=>{const c=$('qc').value,k=$('qk').value,v=$('qv').value,m=$('qm');m.className='m';if(!c||v===''){m.textContent='اختار المتدرب واكتب القيمة.';m.classList.add('er');return}
  const d=DP.filter(x=>x.client_id===c).sort((a,b)=>a.created_at<b.created_at?1:-1)[0];if(!d){m.textContent='المتدرب ده مفيش له دايت. افتح محرر الدايت.';m.classList.add('er');return}
  qs.disabled=true;const r=await sb.from('diet_plans').update({[k]:+v,updated_at:new Date().toISOString()}).eq('id',d.id).select().single();qs.disabled=false;
  if(r.error){m.textContent='ما اتحفظش: '+r.error.message;m.classList.add('er');return}Object.assign(d,r.data);m.textContent='اتحدّث ✓';m.classList.add('ok')};
 const cc=$('cc');if(cc){cc.onchange=drawChart;document.querySelectorAll('.sg button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.sg button').forEach(x=>x.classList.remove('on'));b.classList.add('on');drawChart()});drawChart()}
 const lo=$('dlo');if(lo)lo.onclick=async()=>{try{localStorage.removeItem('pvrole')}catch(e){}await sb.auth.signOut();location.href='account.html'}}
async function boot(){
 const {data}=await sb.auth.getSession();if(!data.session)return;uid=data.session.user.id;
 const mr=(await sb.from('profiles').select('role,full_name').eq('id',uid).single()).data;if(!mr||mr.role!=='coach')return;me=mr;
 document.body.classList.add('dsk');
 const root=document.createElement('div');root.id='dsk';root.innerHTML=side()+'<main id="dm"><div class="kr"><div class="kc sk"><i></i><i></i></div><div class="kc sk"><i></i><i></i></div><div class="kc sk"><i></i><i></i></div><div class="kc sk"><i></i><i></i></div></div><div class="g2"><section class="pn sk2"></section><section class="pn sk2"></section></div></main>';document.body.appendChild(root);
 const [p,c,w,k,n,as,dp,wp,b,pv,ig,tt]=await Promise.all([sb.from('profiles').select('id,full_name,role,created_at').eq('role','trainee'),sb.from('checkins').select('*').order('week_date',{ascending:false}).limit(2000),sb.from('weight_logs').select('*').order('log_date').limit(5000),sb.from('workout_logs').select('*').order('log_date',{ascending:false}).limit(5000),sb.from('coach_notes').select('*').limit(2000),sb.from('assessments').select('user_id,phone').limit(500),sb.from('diet_plans').select('*').limit(500),sb.from('workout_plans').select('id,client_id,title,created_at').limit(500),sb.from('booking_requests').select('*').order('created_at',{ascending:false}).limit(200),sb.from('page_views').select('*').order('created_at',{ascending:false}).limit(5000),fetch('ig-posts.json?v=2',{cache:'no-store'}).then(function(r){return r.json()}).catch(function(){return null}),fetch('tt-posts.json?v=1',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})]);
 window.__IG=ig;window.__TT=tt;
 P=(p.data||[]).filter(x=>!/تجريب/.test(String(x.full_name||'')));C=c.data||[];W=w.data||[];K=k.data||[];N=n.data||[];A=as.data||[];DP=dp.data||[];WP=wp.data||[];B=(b&&b.data)||[];V=(pv&&pv.data)||[];
 ready=true;render();window.addEventListener('hashchange',render)}
if(matchMedia('(min-width:1100px)').matches)boot().catch(e=>console.warn(e));
})();
