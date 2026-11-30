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
const ZF=[["arm", ["M102,184 C84,181 64,196 56,226 L58,262 C74,262 90,254 102,238 C98,222 98,202 102,184Z"]], ["chest", ["M104,200 C128,190 160,196 179,208 L179,282 C152,296 122,290 102,270 C98,245 100,220 104,200Z"]], ["arm", ["M62,266 C74,262 88,262 96,266 L93,322 C82,328 70,326 63,320 C58,300 58,282 62,266Z"]], ["arm", ["M50,338 C62,332 90,334 96,340 L88,420 C76,426 62,426 55,420 C50,392 48,364 50,338Z"]], ["waist", ["M164,300 H179 V322 H164Z", "M164,326 H179 V348 H164Z", "M164,352 H179 V376 H164Z"]], ["waist", ["M104,296 C124,308 148,318 161,330 L161,380 C132,384 112,376 101,360 C98,335 100,314 104,296Z"]], ["thigh", ["M108,442 C130,432 164,436 176,446 L173,542 C150,550 126,547 110,538 C104,505 104,470 108,442Z"]], [null, ["M108,592 C124,586 144,590 150,606 L143,692 C131,696 120,694 114,688 C106,660 104,620 108,592Z"]]],ZB=[[null, ["M181,144 C165,145 150,150 135,158 C120,165 108,172 104,178 C125,190 150,215 181,266Z"]], [null, ["M101,180 C86,178 66,195 58,225 L60,256 C75,253 92,246 102,232 C98,214 98,196 101,180Z"]], [null, ["M178,200 L152,208 C149,224 152,240 160,252 L178,240Z"]], [null, ["M104,238 C108,270 125,300 150,326 L180,326 L180,290 C166,272 156,258 152,250 C130,252 115,248 104,238Z"]], ["arm", ["M62,258 C76,255 92,253 100,257 L97,318 C85,324 71,322 63,314 C58,295 59,276 62,258Z"]], [null, ["M171,290 C177,302 180,330 180,354 L166,354 C160,326 160,306 163,290Z"]], ["hips", ["M114,428 C130,418 170,420 181,432 L181,484 C160,496 128,492 112,474 C108,460 108,442 114,428Z"]], ["thigh", ["M116,506 C140,500 172,504 177,512 L171,586 C150,594 128,592 118,584 C112,556 112,530 116,506Z"]], [null, ["M110,612 C126,604 158,606 168,622 L161,696 C149,701 129,699 121,691 C110,664 108,634 110,612Z"]]];
function zsvg(Z,vw,ax,zc){return `<svg class="zs" viewBox="0 0 ${vw} 768">`+Z.map(([m,ps])=>{const c=m?zc(m):'#B9B9B9',d=ps.join(' ');return `<g fill="${c}" fill-opacity=".72" stroke="#111" stroke-width="1.5" stroke-linejoin="round" style="mix-blend-mode:multiply"><path d="${d}"/><path d="${d}" transform="translate(${2*ax} 0) scale(-1 1)"/></g>`}).join('')+'</svg>'}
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
 const V=m=>{const q=S[m];return q.length?q[q.length-1].v:null},zc=m=>{const q=S[m];if(q.length<2)return '#B9B9B9';const g=good(goal,m,+(q[q.length-1].v-q[0].v).toFixed(1));return g===true?'#C8FF2E':g===false?'#FF5A1F':'#B9B9B9'};
 const body=(back)=>`<div class="fw"><img src="fig-${back?'back':'front'}.jpg" alt="" loading="lazy">${back?zsvg(ZB,366,183,zc):zsvg(ZF,359,181,zc)}</div>`;
 const lab=MT.filter(x=>x[0]!=='weight').map(([m,l,u2])=>{const v=V(m),t=(DD.tg.find(x=>x.metric===m)||{}).target,s2=S[m];let pc=0;if(t!=null&&s2.length){const a=s2[0].v,den=a-t,b=s2[s2.length-1].v;pc=den===0?100:Math.max(0,Math.min(100,Math.round((a-b)/den*100)))}return `<div class="tp"><div><span>${l}</span><b>${v!=null?v+' '+u2:'-'}</b></div><small class="en" dir="ltr">${({chest:'Pectoralis Major',arm:'Biceps / Triceps Brachii',waist:'Rectus Abdominis / Obliques',hips:'Gluteus Maximus',thigh:'Quadriceps / Hamstrings'})[m]||''}</small><div class="pbar sm"><i style="width:${pc}%"></i></div></div>`}).join('');
 el.innerHTML=`<div class="dh">لوحتي</div>${sb2}${goal?'':'<div class="m" style="color:#cfc;text-align:center">لما تملا الاستبيان بهدفك، الأسهم تتلون أخضر/أحمر.</div>'}
 <div class="dg"><div class="dc"><div class="bub">قياساتي</div><div class="mg">${cards}</div>
 <div class="bub">رسم التقدم</div><div class="c" style="margin-top:6px"><div class="tbs">${tabs}</div>${ch}${pg}</div></div>
 <div class="dc"><div class="bub">جسمي</div><div class="c" style="margin-top:6px"><div class="figs"><div>${body(0)}<div class="fc">أمامي</div></div><div>${body(1)}<div class="fc">خلفي</div></div></div><div class="tps">${lab}</div><a class="up2" href="progress.html">التقدم الأسبوعي ←</a><div class="m" style="color:#555;text-align:center">رسم توضيحي عام. الأخضر = ماشي مع هدفك، البرتقالي = محتاج انتباه، والشريط بيتملا لما الكوتش يحدد هدف.</div></div></div></div>`;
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
