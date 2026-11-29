(function(){
const $=id=>document.getElementById(id),sb=supabase.createClient(SB.url,SB.key);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DAY=864e5,now=Date.now(),age=d=>Math.floor((now-new Date(d).getTime())/DAY);
let P=[],C=[],W=[],K=[],N=[],late=false,cur=null;
function chart(pts){if(pts.length<2)return '<div class="m">لسه مفيش بيانات كفاية للرسم</div>';
 const Wd=600,H=200,p=34,t=x=>new Date(x).getTime(),x0=t(pts[0].d),x1=t(pts[pts.length-1].d),vs=pts.map(a=>a.v),mn=Math.min(...vs)-1,mx=Math.max(...vs)+1;
 const X=d=>p+(Wd-2*p)*((t(d)-x0)/((x1-x0)||1)),Y=v=>H-p-(H-2*p)*((v-mn)/((mx-mn)||1));
 return `<svg viewBox="0 0 ${Wd} ${H}" direction="ltr"><rect width="${Wd}" height="${H}" fill="#fff" stroke="#000" stroke-width="2"/><text x="6" y="${Y(mx)}" font-size="12">${mx.toFixed(1)}</text><text x="6" y="${Y(mn)}" font-size="12">${mn.toFixed(1)}</text>
 <path d="${pts.map((a,i)=>(i?'L':'M')+X(a.d).toFixed(1)+' '+Y(a.v).toFixed(1)).join(' ')}" fill="none" stroke="#FF5A1F" stroke-width="4"/>${pts.map(a=>`<circle cx="${X(a.d).toFixed(1)}" cy="${Y(a.v).toFixed(1)}" r="5" fill="#C8FF2E" stroke="#000" stroke-width="2"/>`).join('')}
 <text x="${p}" y="${H-8}" font-size="12">${esc(pts[0].d)}</text><text x="${Wd-p}" y="${H-8}" font-size="12" text-anchor="end">${esc(pts[pts.length-1].d)}</text></svg>`}
function weights(id){const m={};C.filter(r=>r.user_id===id&&r.weight!=null).forEach(r=>m[r.week_date]=+r.weight);W.filter(r=>r.user_id===id).forEach(r=>m[r.log_date]=+r.weight);return Object.keys(m).sort().map(d=>({d,v:m[d]}))}
function stats(p){const cs=C.filter(r=>r.user_id===p.id).sort((a,b)=>a.week_date<b.week_date?1:-1),w=weights(p.id),last=cs[0],ks=K.filter(r=>r.user_id===p.id);
 const lastAct=[last&&last.week_date,...W.filter(r=>r.user_id===p.id).map(r=>r.log_date)].filter(Boolean).sort().pop();
 return {p,cs,w,last,lw:w.length?w[w.length-1].v:null,tr:w.length>1?+(w[w.length-1].v-w[0].v).toFixed(1):null,ad:last?last.adherence:null,lc:last?last.week_date:null,wk7:ks.filter(r=>age(r.log_date)<7).length,lateF:!last||age(last.week_date)>=7}}
function render(){const q=$('q').value.trim().toLowerCase();let S=P.map(stats);
 $('s1').textContent=S.length;$('s2').textContent=S.filter(s=>s.lateF).length;
 const ads=S.filter(s=>s.ad!=null).map(s=>s.ad);$('s3').textContent=ads.length?Math.round(ads.reduce((a,b)=>a+b,0)/ads.length)+'٪':'-';
 S=S.filter(s=>(!q||(s.p.full_name||'').toLowerCase().includes(q))&&(!late||s.lateF)).sort((a,b)=>(b.lateF-a.lateF)||((a.p.full_name||'')>(b.p.full_name||'')?1:-1));
 $('cl').innerHTML=S.map(s=>`<button class="cl ${s.lateF?'late':''}" data-id="${esc(s.p.id)}"><span class="n">${esc(s.p.full_name||'بدون اسم')}</span>
 <div class="r">${s.lateF?'<span class="flag">ما تابعش هذا الأسبوع</span>':''}<span>الوزن ${s.lw??'-'}</span>${s.tr!=null?`<span dir="ltr" class="${s.tr>0?'up':'dn'}">${s.tr>0?'+':''}${s.tr}</span>`:''}
 <span>الالتزام ${s.ad!=null?s.ad+'٪':'-'}</span><span>آخر متابعة ${s.lc?esc(s.lc):'لا يوجد'}</span><span>تمارين ٧ أيام: ${s.wk7}</span></div></button>`).join('')||'<div class="c">مفيش نتائج</div>'}
async function photos(el,paths){const out=[];for(const p of paths){const r=await sb.storage.from('checkin-photos').createSignedUrl(p,600);if(r.data)out.push(`<a href="${esc(r.data.signedUrl)}" target="_blank"><img class="ph" src="${esc(r.data.signedUrl)}" alt=""></a>`)}el.innerHTML=out.join('')}
function open(id){const s=stats(P.find(p=>p.id===id));cur=id;$('list').classList.add('hide');$('det').classList.remove('hide');window.scrollTo(0,0);
 $('dn').textContent=s.p.full_name||'بدون اسم';
 $('dk').innerHTML=`<span>آخر وزن ${s.lw??'-'}</span>${s.tr!=null?`<span dir="ltr">التغيير ${s.tr>0?'+':''}${s.tr}</span>`:''}<span>الالتزام ${s.ad!=null?s.ad+'٪':'-'}</span><span>متابعات ${s.cs.length}</span>`;
 $('dc').innerHTML=chart(s.w);
 $('dh').innerHTML=s.cs.length?s.cs.map(r=>`<div style="border-bottom:2px dashed #0003;padding:6px 0"><b>${esc(r.week_date)}</b> · ${[['وزن',r.weight],['خصر',r.waist],['صدر',r.chest],['أرداف',r.hips],['ذراع',r.arm],['فخذ',r.thigh],['نوم',r.sleep_hours]].filter(x=>x[1]!=null).map(x=>x[0]+' '+esc(x[1])).join(' · ')} · التزام ${esc(r.adherence)}٪ · طاقة ${esc(r.energy)}/5<div>${esc(r.notes)}</div><div data-ph="${r.id}"></div></div>`).join(''):'<div class="m">لا توجد متابعات</div>';
 s.cs.forEach(r=>{if(r.photos&&r.photos.length)photos(document.querySelector(`[data-ph="${r.id}"]`),r.photos)});
 const ks=K.filter(r=>r.user_id===id).sort((a,b)=>a.log_date<b.log_date?1:-1).slice(0,40);
 $('dw').innerHTML='<tr><th>التاريخ</th><th>التمرين</th><th>م×ت</th><th>كجم</th></tr>'+ks.map(r=>`<tr><td>${esc(r.log_date)}</td><td>${esc(r.exercise)}</td><td>${esc(r.sets)}×${esc(r.reps)}</td><td>${esc(r.load_kg)}</td></tr>`).join('');
 notes()}
function notes(){$('nl').innerHTML=N.filter(n=>n.client_id===cur).sort((a,b)=>a.created_at<b.created_at?1:-1).map(n=>`<div style="border-bottom:2px dashed #0003;padding:6px 0"><small>${esc(n.created_at.slice(0,10))}</small> ${esc(n.note)}</div>`).join('')}
document.addEventListener('click',e=>{const b=e.target.closest('.cl');if(b)open(b.dataset.id)});
$('bk').onclick=()=>{$('det').classList.add('hide');$('list').classList.remove('hide')};
$('q').oninput=render;$('lt').onclick=()=>{late=!late;$('lt').style.background=late?'#C8FF2E':'#fff';render()};
$('ns').onclick=async()=>{const v=$('nt').value.trim();if(!v)return;const {data,error}=await sb.from('coach_notes').insert({client_id:cur,note:v}).select().single();if(!error){N.push(data);$('nt').value='';notes()}};
(async()=>{const {data}=await sb.auth.getSession();if(!data.session){$('need').classList.remove('hide');return}
 const me=(await sb.from('profiles').select('role').eq('id',data.session.user.id).single()).data;
 if(!me||me.role!=='coach'){$('need').textContent='هذه الصفحة للكوتش فقط.';$('need').classList.remove('hide');return}
 $('app').classList.remove('hide');
 const [p,c,w,k,n]=await Promise.all([sb.from('profiles').select('id,full_name,role').eq('role','trainee'),sb.from('checkins').select('*').order('week_date',{ascending:false}).limit(2000),sb.from('weight_logs').select('*').order('log_date').limit(5000),sb.from('workout_logs').select('*').order('log_date',{ascending:false}).limit(5000),sb.from('coach_notes').select('*').limit(2000)]);
 P=p.data||[];C=c.data||[];W=w.data||[];K=k.data||[];N=n.data||[];render()})();
})();
