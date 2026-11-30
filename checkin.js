(function(){
const $=id=>document.getElementById(id),sb=supabase.createClient(SB.url,SB.key);let signup=false;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function msg(el,t,ok){el.textContent=t;el.className='m '+(ok?'ok':'er')}
let mode='su';
function setMode(m){mode=m;const su=m==='su';document.querySelectorAll('.sf').forEach(e=>e.classList.toggle('hide',!su));
 $('ah1').textContent=su?'ابدأ رحلتك الآن!':'أهلا بعودتك!';$('ah2').textContent=su?'سجّل حسابك الجديد':'سجّل دخولك';$('go').textContent=su?'سجّل الآن':'دخول';
 $('swt').textContent=su?'عندك حساب؟':'لسه ما عندكش حساب؟';$('swl').textContent=su?'تسجيل الدخول':'إنشاء حساب جديد';$('pw').autocomplete=su?'new-password':'current-password';$('am').textContent=''}
$('swl').onclick=e=>{e.preventDefault();setMode(mode==='su'?'li':'su')};
if(/mode=login/.test(location.search))setMode('li');
$('go').onclick=async()=>{if(mode==='li'){const {error}=await sb.auth.signInWithPassword({email:$('em').value,password:$('pw').value});if(error)return msg($('am'),'بيانات الدخول غلط',0);sessionStorage.setItem('goCoach','1');return init()}
 if(!$('nm').value.trim())return msg($('am'),'اكتب اسمك',0);if($('pw').value.length<8)return msg($('am'),'كلمة المرور 8 حروف على الأقل',0);
 if(!$('cs').checked)return msg($('am'),'لازم توافق على الشرط',0);
 const md={full_name:$('nm').value.trim()};if($('ph0').value.trim())md.phone=$('ph0').value.trim();if($('ht').value)md.height_cm=Number($('ht').value);if($('gl').value.trim())md.goal=$('gl').value.trim();
 const {error}=await sb.auth.signUp({email:$('em').value,password:$('pw').value,options:{data:md}});
 error?msg($('am'),error.message,0):msg($('am'),'تم. لو طُلب منك تأكيد الإيميل افتح الرسالة وبعدها ادخل.',1);init()};
$('lo').onclick=async()=>{try{localStorage.removeItem('pvrole')}catch(e){};await sb.auth.signOut();location.reload()};
$('f').onsubmit=async e=>{e.preventDefault();const u=(await sb.auth.getUser()).data.user,fd=new FormData(e.target),row={};
 for(const [k,v] of fd.entries())if(v!=='')row[k]=k==='notes'?v:Number(v);
 const files=[...$('ph').files].slice(0,3),paths=[];
 for(const f of files){if(f.size>8e6)return msg($('fm'),'الصورة أكبر من 8MB',0);const p=u.id+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.jpg';
  const r=await sb.storage.from('checkin-photos').upload(p,f,{contentType:f.type});if(r.error)return msg($('fm'),r.error.message,0);paths.push(p)}
 row.photos=paths;const {error}=await sb.from('checkins').insert(row);
 if(error)return msg($('fm'),error.message,0);msg($('fm'),'تم إرسال المتابعة ✔',1);e.target.reset();load()};
function stats(d){const DAY=864e5,t=new Date(),dt=d.map(r=>new Date(r.week_date+'T00:00:00')).sort((a,b)=>b-a);let n=0;
 if(dt.length&&(t-dt[0])/DAY<=10){n=1;for(let i=1;i<dt.length;i++){const g=(dt[i-1]-dt[i])/DAY;if(g<1)continue;if(g<=10)n++;else break}}
 $('sk').textContent=n;$('skd').innerHTML=Array.from({length:8},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('');
 const done=dt.length&&(t-dt[0])/DAY<7;$('skm').textContent=dt.length?(done?'متابعة هذا الأسبوع اتسجلت ✔':'سجّل متابعة الأسبوع عشان تكمل السلسلة'):'ابدأ بأول متابعة';
 const w=d.filter(r=>r.weight!=null);let bt=dt.length?(done?'هذا الأسبوع: تم ✔':'هذا الأسبوع: لسه'):'ابدأ أول متابعة';
 if(w.length>1){const df=w[0].weight-w[w.length-1].weight;bt+=' | الوزن '+(df>0?'+':'')+df.toFixed(1)+' كجم';}
 $('bt').textContent=bt;$('bar').classList.remove('hide')}
let asv=null;
$('svb').onclick=()=>{$('sv').classList.toggle('hide');if(!$('sv').classList.contains('hide'))$('sv').scrollIntoView({behavior:'smooth'})};
function fillSv(a){asv=a;$('svt').textContent=a?'اتملّى ✔ تقدر تعدّله':'بيانات جسمك وأكلك وتمرينك، بتتحفظ على حسابك بس.';$('svb').textContent=a?'عدّل الاستبيان':'املأ الاستبيان';if(a)for(const k in a){const el=$('sv').elements[k];if(el&&a[k]!=null)el.value=a[k]}}
$('sv').onsubmit=async e=>{e.preventDefault();if(!$('svc2').checked)return msg($('svm'),'لازم توافق على الشرط',0);const fd=new FormData(e.target),row={},nums=['age','height_cm','weight_kg','training_years','training_days','meals_per_day','sleep_hours','water_liters'];
 for(const [k,v] of fd.entries()){const t=String(v).trim();row[k]=t===''?null:(nums.includes(k)?Number(t):t)}
 const {error}=await sb.from('assessments').upsert(row,{onConflict:'user_id'});if(error)return msg($('svm'),'ما اتحفظش، راجع الأرقام وحاول تاني.',0);
 msg($('svm'),'اتحفظ ✔',1);fillSv(row);$('sv').classList.add('hide');window.scrollTo({top:0,behavior:'smooth'})};

const MT=[['weight','الوزن','كجم'],['waist','الخصر','سم'],['chest','الصدر','سم'],['arm','الذراع','سم'],['hips','الأرداف','سم'],['thigh','الفخذ','سم']];let dm='weight';
function goalOf(){const g=asv&&asv.goal?String(asv.goal):'';if(/نزول|تنشيف|خسار|دهون|رشاقة|تخسيس/.test(g))return 'lose';if(/زياد|عضل|تضخيم|بناء|ضخامة/.test(g))return 'gain';return null}
function good(goal,m,d){if(!goal||d===0)return null;const up=d>0;if(goal==='lose')return (m==='chest'||m==='arm'||m==='thigh')?up:!up;return m==='waist'?!up:up}
let DD=null;
async function dash(u,ck){const wl=await sb.from('weight_logs').select('log_date,weight').eq('user_id',u.id).limit(500);let tg=[];try{const t=await sb.from('coach_targets').select('*').eq('client_id',u.id);if(!t.error)tg=t.data||[]}catch(e){}
 DD={ck:(ck||[]).slice().sort((a,b)=>a.week_date<b.week_date?-1:1),wl:wl.data||[],tg};drawDash()}
function ser(m){const o={};DD.ck.forEach(r=>{if(r[m]!=null)o[r.week_date]=+r[m]});if(m==='weight')DD.wl.forEach(r=>{if(r.weight!=null)o[r.log_date]=+r.weight});return Object.keys(o).sort().map(d=>({d,v:o[d]}))}
function drawDash(){const el=$('dash');if(!DD)return;const goal=goalOf();
 const S={};MT.forEach(([m])=>S[m]=ser(m));if(!MT.some(([m])=>S[m].length)){el.classList.add('hide');return}
 el.classList.remove('hide');const w=S.weight,lw=w.length?w[w.length-1].v:null;
 const tw=(DD.tg.find(x=>x.metric==='weight')||{}).target;
 const sb2=`<div class="sbw"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="98.0,50.0 89.6,55.7 96.1,63.5 86.4,66.6 90.4,76.0 80.2,76.2 81.4,86.3 71.6,83.7 69.9,93.7 61.3,88.4 56.8,97.5 50.0,90.0 43.2,97.5 38.7,88.4 30.1,93.7 28.4,83.7 18.6,86.3 19.8,76.2 9.6,76.0 13.6,66.6 3.9,63.5 10.4,55.7 2.0,50.0 10.4,44.3 3.9,36.5 13.6,33.4 9.6,24.0 19.8,23.8 18.6,13.7 28.4,16.3 30.1,6.3 38.7,11.6 43.2,2.5 50.0,10.0 56.8,2.5 61.3,11.6 69.9,6.3 71.6,16.3 81.4,13.7 80.2,23.8 90.4,24.0 86.4,33.4 96.1,36.5 89.6,44.3" fill="#FFF4E0" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/></svg><div class="sbt"><small>الوزن الحالي</small><b>${lw!=null?lw:'-'}<u> كجم</u></b>${w.length>1?(()=>{const d=+(lw-w[0].v).toFixed(1),g=good(goal,'weight',d);return `<span class="dl ${g===true?'gd':g===false?'bd':'nd'}" dir="ltr">${d>0?'▲':d<0?'▼':''} ${Math.abs(d)} منذ البداية</span>`})():''}</div></div>`;
 const cards=MT.filter(x=>x[0]!=='weight').map(([m,l,u2])=>{const s=S[m];if(!s.length)return `<div class="mc"><small>${l}</small><b>-</b></div>`;const a=s[0].v,b=s[s.length-1].v,d=+(b-a).toFixed(1),g=good(goal,m,d);return `<div class="mc"><small>${l} (${u2})</small><b>${b}</b>${s.length>1?`<span class="dl ${g===true?'gd':g===false?'bd':'nd'}" dir="ltr">${d>0?'▲':d<0?'▼':''} ${Math.abs(d)}</span>`:''}</div>`}).join('');
 const tabs=MT.map(([m,l])=>`<button type="button" class="tb${m===dm?' on':''}" data-m="${m}">${l}</button>`).join('');
 const s=S[dm],t=(DD.tg.find(x=>x.metric===dm)||{}).target,tn=t!=null?+t:null;
 let ch='<div class="m" style="color:#555">محتاج قياسين على الأقل عشان الرسم.</div>',pg='';
 if(s.length>1){const P=s.slice(-10),Wd=600,H=220,p=40,tm=x=>new Date(x).getTime(),x0=tm(P[0].d),x1=tm(P[P.length-1].d),vs=P.map(a=>a.v).concat(tn!=null?[tn]:[]),mn=Math.min(...vs)-1,mx=Math.max(...vs)+1,X=d=>p+(Wd-2*p)*((tm(d)-x0)/((x1-x0)||1)),Y=v=>H-p-(H-2*p)*((v-mn)/((mx-mn)||1)),pa=P.map((a,i)=>(i?'L':'M')+X(a.d).toFixed(1)+' '+Y(a.v).toFixed(1)).join(' '),lp=P[P.length-1];
  ch=`<svg class="chs" viewBox="0 0 ${Wd} ${H}" direction="ltr"><text x="8" y="${Y(mx)+4}" font-size="13" font-weight="700">${mx.toFixed(1)}</text><text x="8" y="${Y(mn)+4}" font-size="13" font-weight="700">${mn.toFixed(1)}</text>${tn!=null?`<line x1="${p}" x2="${Wd-p}" y1="${Y(tn)}" y2="${Y(tn)}" stroke="#FF5A1F" stroke-width="3" stroke-dasharray="8 6"/><text x="${Wd-p}" y="${Y(tn)-6}" font-size="13" font-weight="900" text-anchor="end" fill="#c43e00">هدف ${tn}</text>`:''}<path d="${pa}" fill="none" stroke="#C8FF2E" stroke-width="6" stroke-linejoin="round"/><path d="${pa}" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round"/>${P.map(a=>`<circle cx="${X(a.d).toFixed(1)}" cy="${Y(a.v).toFixed(1)}" r="5" fill="#fff" stroke="#111" stroke-width="2.5"/>`).join('')}<circle cx="${X(lp.d).toFixed(1)}" cy="${Y(lp.v).toFixed(1)}" r="8" fill="#FF5A1F" stroke="#111" stroke-width="3"/><text x="${p}" y="${H-8}" font-size="13" font-weight="700">${P[0].d}</text><text x="${Wd-p}" y="${H-8}" font-size="13" font-weight="700" text-anchor="end">${lp.d}</text></svg>`}
 if(tn!=null&&s.length){const a=s[0].v,b=s[s.length-1].v,den=a-tn,pc=den===0?100:Math.max(0,Math.min(100,Math.round((a-b)/den*100)));pg=`<div class="pg"><div class="pl"><span>التقدم نحو هدف الكوتش</span><b>${pc}%</b></div><div class="pbar"><i style="width:${pc}%"></i></div><div class="pl" style="font-size:13px;color:#555"><span>البداية ${a}</span><span>الآن ${b}</span><span>الهدف ${tn}</span></div></div>`}
 const V=m=>{const q=S[m];return q.length?q[q.length-1].v:null},zc=m=>{const q=S[m];if(q.length<2)return '#FFF4E0';const g=good(goal,m,+(q[q.length-1].v-q[0].v).toFixed(1));return g===true?'#C8FF2E':g===false?'#FF5A1F':'#FFF4E0'};
 const body=(back)=>`<svg class="fg" viewBox="0 0 200 330"><g fill="#FFF4E0" stroke="#111" stroke-width="3" stroke-linejoin="round"><circle cx="100" cy="28" r="19"/><path d="M76 56h48l22 14 6 62-14 4-6-40-8 78 6 14-10 90h-22l-4-84h-0l-4 84h-22l-10-90 6-14-8-78-6 40-14-4 6-62z"/></g>${back?'':`<g stroke="#111" stroke-width="2"><path d="M80 70h40l8 28H72z" fill="${zc('chest')}"/><path d="M78 104h44l-2 56H80z" fill="${zc('waist')}"/><path d="M54 76l16-4 4 50-14 2z M146 76l-16-4-4 50 14 2z" fill="${zc('arm')}"/><path d="M76 166h22v78H80z M102 166h22l-2 78h-20z" fill="${zc('thigh')}"/><path d="M76 150h48v18H76z" fill="${zc('hips')}"/></g>`}</svg>`;
 const lab=MT.filter(x=>x[0]!=='weight').map(([m,l,u2])=>{const v=V(m),t=(DD.tg.find(x=>x.metric===m)||{}).target,s2=S[m];let pc=0;if(t!=null&&s2.length){const a=s2[0].v,den=a-t,b=s2[s2.length-1].v;pc=den===0?100:Math.max(0,Math.min(100,Math.round((a-b)/den*100)))}return `<div class="tp"><div><span>${l}</span><b>${v!=null?v+' '+u2:'-'}</b></div><div class="pbar sm"><i style="width:${pc}%"></i></div></div>`}).join('');
 el.innerHTML=`<div class="dh">لوحتي</div>${sb2}${goal?'':'<div class="m" style="color:#cfc;text-align:center">لما تملا الاستبيان بهدفك، الأسهم تتلون أخضر/أحمر.</div>'}
 <div class="bub">قياساتي</div><div class="mg">${cards}</div>
 <div class="bub">رسم التقدم</div><div class="c" style="margin-top:6px"><div class="tbs">${tabs}</div>${ch}${pg}</div>
 <div class="bub">جسمي</div><div class="c" style="margin-top:6px"><div class="figs">${body(0)}${body(1)}</div><div class="tps">${lab}</div><div class="m" style="color:#555;text-align:center">رسم توضيحي عام. الأخضر = ماشي مع هدفك، البرتقالي = محتاج انتباه، والشريط بيتملا لما الكوتش يحدد هدف.</div></div>`;
 el.querySelectorAll('.tb').forEach(b=>b.onclick=()=>{dm=b.dataset.m;drawDash()})}
async function load(){const u=(await sb.auth.getUser()).data.user;
 const {data}=await sb.from('checkins').select('*').eq('user_id',u.id).order('week_date',{ascending:false}).limit(30);
 $('h').innerHTML='<tr><th>التاريخ</th><th>الوزن</th><th>الخصر</th><th>الالتزام</th></tr>'+(data&&data.length?(data).map(r=>`<tr><td>${esc(r.week_date)}</td><td>${esc(r.weight)}</td><td>${esc(r.waist)}</td><td>${esc(r.adherence)}٪</td></tr>`).join(''):'<tr><td colspan="4">لسه ما سجلتش أي متابعة. ابدأ بأول واحدة تحت.</td></tr>');
 stats(data||[]);
 try{const ar=await sb.from('assessments').select('*').eq('user_id',u.id).maybeSingle();fillSv(ar.data||null);if(!ar.data){const md=u.user_metadata||{};if(md.height_cm)$('sv').elements.height_cm.value=md.height_cm;if(md.goal)$('sv').elements.goal.value=md.goal}}catch(e){}
 try{await dash(u,data||[])}catch(e){}
 const p=(await sb.from('profiles').select('role,full_name').eq('id',u.id).single()).data||{};$('who').textContent=p.full_name||u.email;
 try{localStorage.setItem('pvrole',p.role||'')}catch(e){}const go=sessionStorage.getItem('goCoach');sessionStorage.removeItem('goCoach');if(p.role==='coach'){$('cb').classList.remove('hide');$('who').insertAdjacentHTML('beforeend',' <span class="pb">♛ PRO</span>');if(go){location.href='coach.html';return}$('coach').classList.remove('hide');const all=await sb.from('checkins').select('*,profiles(full_name)').order('created_at',{ascending:false}).limit(60);
  $('ct').innerHTML='<tr><th>المتدرب</th><th>التاريخ</th><th>الوزن</th><th>الالتزام</th><th>ملاحظات</th><th>صور</th></tr>'+(all.data||[]).map(r=>`<tr><td>${esc(r.profiles?.full_name)}</td><td>${esc(r.week_date)}</td><td>${esc(r.weight)}</td><td>${esc(r.adherence)}٪</td><td>${esc(r.notes)}</td><td>${(r.photos||[]).map((x,i)=>`<a href="#" data-p="${esc(x)}">${i+1}</a>`).join(' ')}</td></tr>`).join('')}}
document.addEventListener('click',async e=>{const p=e.target.dataset&&e.target.dataset.p;if(!p)return;e.preventDefault();
 const r=await sb.storage.from('checkin-photos').createSignedUrl(p,120);if(r.data)open(r.data.signedUrl)});
async function init(){const {data}=await sb.auth.getSession();if(!data.session)return;$('auth').classList.add('hide');document.body.classList.remove('au');$('app').classList.remove('hide');load()}
init();})();
