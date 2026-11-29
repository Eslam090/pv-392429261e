(function(){
const $=id=>document.getElementById(id),sb=supabase.createClient(SB.url,SB.key);let signup=false;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function msg(el,t,ok){el.textContent=t;el.className='m '+(ok?'ok':'er')}
$('su').onclick=async()=>{if(!signup){signup=true;['nl','nm','cl'].forEach(i=>$(i).classList.remove('hide'));$('li').classList.add('hide');return}
 if(!$('cs').checked)return msg($('am'),'لازم توافق على الشرط',0);
 const {error}=await sb.auth.signUp({email:$('em').value,password:$('pw').value,options:{data:{full_name:$('nm').value}}});
 error?msg($('am'),error.message,0):msg($('am'),'تم. لو طُلب منك تأكيد الايميل افتح الرسالة وبعدها ادخل.',1);init()};
$('li').onclick=async()=>{const {error}=await sb.auth.signInWithPassword({email:$('em').value,password:$('pw').value});error?msg($('am'),'بيانات الدخول غلط',0):(sessionStorage.setItem('goCoach','1'),init())};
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
async function load(){const u=(await sb.auth.getUser()).data.user;
 const {data}=await sb.from('checkins').select('*').eq('user_id',u.id).order('week_date',{ascending:false}).limit(30);
 $('h').innerHTML='<tr><th>التاريخ</th><th>الوزن</th><th>الخصر</th><th>الالتزام</th></tr>'+(data&&data.length?(data).map(r=>`<tr><td>${esc(r.week_date)}</td><td>${esc(r.weight)}</td><td>${esc(r.waist)}</td><td>${esc(r.adherence)}٪</td></tr>`).join(''):'<tr><td colspan="4">لسه ما سجلتش أي متابعة. ابدأ بأول واحدة تحت.</td></tr>');
 stats(data||[]);
 try{const ar=await sb.from('assessments').select('*').eq('user_id',u.id).maybeSingle();fillSv(ar.data||null)}catch(e){}
 const p=(await sb.from('profiles').select('role,full_name').eq('id',u.id).single()).data||{};$('who').textContent=p.full_name||u.email;
 try{localStorage.setItem('pvrole',p.role||'')}catch(e){}const go=sessionStorage.getItem('goCoach');sessionStorage.removeItem('goCoach');if(p.role==='coach'){$('cb').classList.remove('hide');document.documentElement.classList.add('pro');$('who').insertAdjacentHTML('beforeend',' <span class="pb">♛ PRO</span>');if(go){location.href='coach.html';return}$('coach').classList.remove('hide');const all=await sb.from('checkins').select('*,profiles(full_name)').order('created_at',{ascending:false}).limit(60);
  $('ct').innerHTML='<tr><th>المتدرب</th><th>التاريخ</th><th>الوزن</th><th>الالتزام</th><th>ملاحظات</th><th>صور</th></tr>'+(all.data||[]).map(r=>`<tr><td>${esc(r.profiles?.full_name)}</td><td>${esc(r.week_date)}</td><td>${esc(r.weight)}</td><td>${esc(r.adherence)}٪</td><td>${esc(r.notes)}</td><td>${(r.photos||[]).map((x,i)=>`<a href="#" data-p="${esc(x)}">${i+1}</a>`).join(' ')}</td></tr>`).join('')}}
document.addEventListener('click',async e=>{const p=e.target.dataset&&e.target.dataset.p;if(!p)return;e.preventDefault();
 const r=await sb.storage.from('checkin-photos').createSignedUrl(p,120);if(r.data)open(r.data.signedUrl)});
async function init(){const {data}=await sb.auth.getSession();if(!data.session)return;$('auth').classList.add('hide');$('app').classList.remove('hide');load()}
init();})();
