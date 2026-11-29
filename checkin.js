(function(){
const $=id=>document.getElementById(id),sb=supabase.createClient(SB.url,SB.key);let signup=false;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function msg(el,t,ok){el.textContent=t;el.className='m '+(ok?'ok':'er')}
$('su').onclick=async()=>{if(!signup){signup=true;['nl','nm','cl'].forEach(i=>$(i).classList.remove('hide'));$('li').classList.add('hide');return}
 if(!$('cs').checked)return msg($('am'),'لازم توافق على الشرط',0);
 const {error}=await sb.auth.signUp({email:$('em').value,password:$('pw').value,options:{data:{full_name:$('nm').value}}});
 error?msg($('am'),error.message,0):msg($('am'),'تم. لو طُلب منك تأكيد الايميل افتح الرسالة وبعدها ادخل.',1);init()};
$('li').onclick=async()=>{const {error}=await sb.auth.signInWithPassword({email:$('em').value,password:$('pw').value});error?msg($('am'),'بيانات الدخول غلط',0):(sessionStorage.setItem('goCoach','1'),init())};
$('lo').onclick=async()=>{await sb.auth.signOut();location.reload()};
$('f').onsubmit=async e=>{e.preventDefault();const u=(await sb.auth.getUser()).data.user,fd=new FormData(e.target),row={};
 for(const [k,v] of fd.entries())if(v!=='')row[k]=k==='notes'?v:Number(v);
 const files=[...$('ph').files].slice(0,3),paths=[];
 for(const f of files){if(f.size>8e6)return msg($('fm'),'الصورة أكبر من 8MB',0);const p=u.id+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.jpg';
  const r=await sb.storage.from('checkin-photos').upload(p,f,{contentType:f.type});if(r.error)return msg($('fm'),r.error.message,0);paths.push(p)}
 row.photos=paths;const {error}=await sb.from('checkins').insert(row);
 if(error)return msg($('fm'),error.message,0);msg($('fm'),'تم إرسال المتابعة ✔',1);e.target.reset();load()};
async function load(){const u=(await sb.auth.getUser()).data.user;
 const {data}=await sb.from('checkins').select('*').eq('user_id',u.id).order('week_date',{ascending:false}).limit(30);
 $('h').innerHTML='<tr><th>التاريخ</th><th>الوزن</th><th>الخصر</th><th>الالتزام</th></tr>'+(data||[]).map(r=>`<tr><td>${esc(r.week_date)}</td><td>${esc(r.weight)}</td><td>${esc(r.waist)}</td><td>${esc(r.adherence)}٪</td></tr>`).join('');
 const p=(await sb.from('profiles').select('role,full_name').eq('id',u.id).single()).data||{};$('who').textContent=p.full_name||u.email;
 const go=sessionStorage.getItem('goCoach');sessionStorage.removeItem('goCoach');if(p.role==='coach'){$('cb').classList.remove('hide');if(go){location.href='coach.html';return}$('coach').classList.remove('hide');const all=await sb.from('checkins').select('*,profiles(full_name)').order('created_at',{ascending:false}).limit(60);
  $('ct').innerHTML='<tr><th>المتدرب</th><th>التاريخ</th><th>الوزن</th><th>الالتزام</th><th>ملاحظات</th><th>صور</th></tr>'+(all.data||[]).map(r=>`<tr><td>${esc(r.profiles?.full_name)}</td><td>${esc(r.week_date)}</td><td>${esc(r.weight)}</td><td>${esc(r.adherence)}٪</td><td>${esc(r.notes)}</td><td>${(r.photos||[]).map((x,i)=>`<a href="#" data-p="${esc(x)}">${i+1}</a>`).join(' ')}</td></tr>`).join('')}}
document.addEventListener('click',async e=>{const p=e.target.dataset&&e.target.dataset.p;if(!p)return;e.preventDefault();
 const r=await sb.storage.from('checkin-photos').createSignedUrl(p,120);if(r.data)open(r.data.signedUrl)});
async function init(){const {data}=await sb.auth.getSession();if(!data.session)return;$('auth').classList.add('hide');$('app').classList.remove('hide');load()}
init();})();
