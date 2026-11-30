(function(){
const $=id=>document.getElementById(id),sb=supabase.createClient(SB.url,SB.key);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let me,cid,own=true,plan,exs=[],logs=[],sec;
function say(t,ok){$('msg').textContent=t;$('msg').className='m '+(ok?'ok':'er')}
function chart(pts,unit){
 if(pts.length<2)return '<div class="m">سجّل في يومين على الأقل عشان يظهر الرسم</div>';
 const W=600,H=200,p=36,t=x=>new Date(x).getTime(),x0=t(pts[0].d),x1=t(pts[pts.length-1].d);
 const vs=pts.map(a=>a.v),mn=Math.min(...vs),mx=Math.max(...vs),lo=mn-(mx-mn||1)*.15,hi=mx+(mx-mn||1)*.15;
 const X=d=>p+(W-2*p)*((t(d)-x0)/((x1-x0)||1)),Y=v=>H-p-(H-2*p)*((v-lo)/((hi-lo)||1));
 const ln=pts.map((a,i)=>(i?'L':'M')+X(a.d).toFixed(1)+' '+Y(a.v).toFixed(1)).join(' ');
 const dots=pts.map(a=>`<circle cx="${X(a.d).toFixed(1)}" cy="${Y(a.v).toFixed(1)}" r="5" fill="#fff" stroke="#000" stroke-width="3"/>`).join('');
 return `<svg viewBox="0 0 ${W} ${H}" direction="ltr"><rect width="${W}" height="${H}" fill="#fff" stroke="#000" stroke-width="2"/>
 <text x="4" y="${Y(mx)+4}" font-size="12">${+mx.toFixed(1)}</text><text x="4" y="${Y(mn)+4}" font-size="12">${+mn.toFixed(1)}</text>
 <path d="${ln}" fill="none" stroke="#D9391F" stroke-width="4"/>${dots}
 <text x="${p}" y="${H-8}" font-size="12">${esc(pts[0].d)}</text><text x="${W-p}" y="${H-8}" font-size="12" text-anchor="end">${esc(pts[pts.length-1].d)}</text></svg>`}
function exImgs(e){
 const na='<div class="tg" style="margin:8px 0 10px;border:2px dashed #17120D;padding:8px;border-radius:3px">لا توجد صورة توضيحية متاحة لهذا التمرين</div>';
 const ok=p=>typeof p==='string'&&/^assets\/exercises\/[a-z0-9][a-z0-9_-]*\.(png|webp|jpg)$/i.test(p);
 const src=p=>ok(p)&&window.EXIMG&&window.EXIMG[p];
 const f=(p,l)=>src(p)?`<figure style="margin:0;flex:1 1 0;min-width:0;text-align:center"><img src="${window.EXIMG[p]}" alt="${l}" loading="lazy" decoding="async" style="width:auto;height:auto;max-width:100%;max-height:220px;object-fit:contain;background:#fff;border:2.5px solid #17120D;border-radius:3px;display:block;margin:0 auto"><figcaption class="tg" style="margin-top:4px">${l}</figcaption></figure>`:'';
 const h=f(e.image_start,'الوضع 1')+f(e.image_end,'الوضع 2');
 return h?`<div class="exi" style="display:flex;gap:10px;margin:8px 0 10px">${h}</div><div class="tg" style="margin:-4px 0 8px;font-size:11px">رسم توضيحي عام للحركة، مش صورة العميل.</div>`:na}
function exSum(e){const st=Array.isArray(e.sets)?e.sets:[];const rp=[...new Set(st.map(x=>x&&x.reps).filter(v=>v!=null&&v!==''))];
 const fr=v=>{if(v==null||v==='')return null;if(typeof v==='number'||/^\d+(\.\d+)?$/.test(String(v))){const n=+v;return n<60?n+' ثانية':(n%60?+(n/60).toFixed(1):n/60)+' دقيقة'}return String(v)};
 const rv=[e.rest_text,e.rest_seconds,e.rest,st[0]&&st[0].rest_seconds,st[0]&&st[0].rest].find(v=>v!=null&&v!=='');const rest=fr(rv);
 const ch=(l,v,m)=>`<span style="border:2px solid #17120D;background:${m?'#FBF3DF':'#F6C9BD'};padding:2px 10px;font-size:13px;font-weight:800;border-radius:2px">${l}: ${v}</span>`;
 return `<div class="exs" style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px">${ch('المجموعات',st.length||'-',1)}${ch('العدّات',rp.length?esc(rp.join(' / ')):'-',1)}${ch('الراحة',rest?esc(rest):'غير محددة في البرنامج',!!rest)}</div>`}
function logOf(eid,d,n){return logs.find(l=>l.exercise_id===eid&&l.log_date===d&&l.set_no===n)}
function restSec(e){const st=Array.isArray(e.sets)?e.sets:[];
 const n=[e.rest_seconds,e.rest,st[0]&&st[0].rest_seconds,st[0]&&st[0].rest].find(v=>typeof v==='number'||/^\d+(\.\d+)?$/.test(String(v??'')));
 if(n!=null&&n!=='')return +n;
 const t=e.rest_text;if(!t)return null;
 const m=String(t).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/\d+(\.\d+)?/);
 if(!m)return null;const v=+m[0];return /\u062f\u0642/.test(t)?v*60:v}
function prog(){const d=$('dt').value,tot=exs.reduce((a,e)=>a+(Array.isArray(e.sets)?e.sets.length:0),0),dn=logs.filter(l=>l.done&&l.log_date===d).length;
 const pc=tot?Math.min(100,Math.round(dn/tot*100)):0;
 $('prg').innerHTML=`<div style="display:flex;justify-content:space-between;font-weight:900;font-size:14px"><span>المجموعات المكتملة</span><span>${ar(dn)} من ${ar(tot)}</span></div><div style="height:14px;border:2.5px solid #17120D;background:#fff;border-radius:3px;overflow:hidden;margin-top:4px"><div style="height:100%;width:${pc}%;background:#D9391F"></div></div>`}
function render(){
 const d=$('dt').value,secs=[...new Set(exs.map(e=>e.section))];
 $('tabs').innerHTML=secs.map(s=>`<button data-s="${esc(s)}" class="${s===sec?'on':''}">${esc(exs.find(e=>e.section===s).section_label||s)}</button>`).join('');
 $('ex').innerHTML=exs.filter(e=>e.section===sec).map(e=>{
  const rs=restSec(e),rt=rs?`<div style="display:flex;gap:10px;align-items:center;margin-top:8px;flex-wrap:wrap"><button type="button" data-rt="${rs}" style="background:#D9391F;color:#fff">مؤقت الراحة</button><b data-rd style="font-size:20px;min-width:52px;direction:ltr;display:inline-block;text-align:center"></b></div>`:'<div class="tg" style="margin-top:8px">مؤقت الراحة: قريبًا</div>';
  const rows=e.sets.map((s,i)=>{const l=logOf(e.id,d,i+1),w=l?l.weight:s.weight,r=l?l.reps:s.reps,dn=l&&l.done;
   return `<div class="sr ${dn?'d':''}"><b>${i+1}</b><div><div class="tg">كجم (الهدف ${s.weight??'-'})</div><input type="number" step="0.5" min="0" inputmode="decimal" data-e="${e.id}" data-n="${i+1}" data-f="w" value="${w??''}" ${own?'':'disabled'}></div><div><div class="tg">عدّات (الهدف ${s.reps??'-'})</div><input type="number" min="0" inputmode="numeric" data-e="${e.id}" data-n="${i+1}" data-f="r" value="${r??''}" ${own?'':'disabled'}></div><input type="checkbox" data-e="${e.id}" data-n="${i+1}" data-f="d" ${dn?'checked':''} ${own?'':'disabled'}></div>`}).join('');
  return `<div class="c"><h3>${esc(e.name)}${/negative/i.test(e.note||'')?'<span class="neg" title="نزّل الوزن ببطء 3-4 ثواني في آخر مجموعة" data-neg="1">NEGATIVE ؟</span><div class="tg hide" data-hint="1">Negative: في آخر مجموعة نزّل الوزن ببطء 3-4 ثواني.</div>':''}</h3>${exImgs(e)}${exSum(e)}${rows}${e.note&&e.note.replace(/negative\s*\|?\s*/i,'')?`<div class="warn"><b>ملاحظة الكوتش:</b> ${esc(e.note.replace(/negative\s*\|?\s*/i,''))}</div>`:'<div class="tg" style="margin-top:6px">ملاحظة الكوتش: مفيش ملاحظة</div>'}${rt}<button data-ch="${e.id}" style="margin-top:8px">رسم التقدّم</button><div id="ch${e.id}"></div></div>`}).join('');
 prog();
 const by={};logs.filter(l=>l.done).forEach(l=>by[l.log_date]=(by[l.log_date]||0)+(+l.weight||0)*(+l.reps||0));
 $('tot').innerHTML=chart(Object.keys(by).sort().map(k=>({d:k,v:by[k]})))}
function exChart(id){const by={};logs.filter(l=>l.exercise_id===id&&l.done&&l.weight!=null).forEach(l=>by[l.log_date]=Math.max(by[l.log_date]||0,+l.weight));
 $('ch'+id).innerHTML='<div class="tg">أعلى وزن في اليوم (كجم)</div>'+chart(Object.keys(by).sort().map(k=>({d:k,v:by[k]})))}
async function save(inp){const e=inp.dataset.e,n=+inp.dataset.n,d=$('dt').value,box=inp.closest('.sr');
 const g=f=>box.querySelector(`[data-f=${f}]`),w=g('w').value,r=g('r').value,dn=g('d').checked;
 const row={client_id:me,exercise_id:e,log_date:d,set_no:n,weight:w===''?null:+w,reps:r===''?null:+r,done:dn};
 const {data,error}=await sb.from('set_logs').upsert(row,{onConflict:'client_id,exercise_id,log_date,set_no'}).select().single();
 if(error)return say(error.message,0);
 logs=logs.filter(l=>!(l.exercise_id===e&&l.log_date===d&&l.set_no===n));logs.push(data);box.classList.toggle('d',dn);say('تم الحفظ ✔',1);prog();
 const by={};logs.filter(l=>l.done).forEach(l=>by[l.log_date]=(by[l.log_date]||0)+(+l.weight||0)*(+l.reps||0));$('tot').innerHTML=chart(Object.keys(by).sort().map(k=>({d:k,v:by[k]})))}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.e)save(e.target)});
document.addEventListener('click',e=>{const t=e.target;if(t.dataset.neg){const h=t.parentNode.querySelector('[data-hint]');h.classList.toggle('hide')}else if(t.dataset.s){sec=t.dataset.s;render()}else if(t.dataset.ch)exChart(t.dataset.ch)
 else if(t.dataset.rt){const out=t.parentNode.querySelector('[data-rd]');let n=+t.dataset.rt;clearInterval(out._i);const tick=()=>{const m=Math.floor(n/60),s=n%60;out.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s;if(n<=0){clearInterval(out._i);out.textContent='';say('خلصت الراحة! يلا المجموعة الجاية',1);return}n--};tick();out._i=setInterval(tick,1000)}});
(async()=>{const {data}=await sb.auth.getSession();if(!data.session){$('need').classList.remove('hide');return}
 me=data.session.user.id;cid=new URLSearchParams(location.search).get('client')||me;own=cid===me;
 const p=(await sb.from('workout_plans').select('*').eq('client_id',cid).order('created_at',{ascending:false}).limit(1)).data||[];
 $('app').classList.remove('hide');
 if(!p.length){$('app').innerHTML='<div class="c">مفيش خطة تمرين متسجّلة على الحساب ده لسه.</div>';return}
 plan=p[0];$('ttl').textContent=plan.title;if(!own)$('who').textContent='عرض المدرّب (قراءة فقط)';
 const cr=(plan.cardio||[]).map(c=>`<div class="c k"><h2>${esc(c.title)}</h2><ol>${(c.steps||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>`).join('');$('cardio').innerHTML=cr;
 exs=(await sb.from('plan_exercises').select('*').eq('plan_id',plan.id).order('position')).data||[];
 logs=(await sb.from('set_logs').select('*').eq('client_id',cid).order('log_date').limit(5000)).data||[];
 $('dt').value=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);$('dt').onchange=render;
 {const need=new Set();exs.forEach(e=>[e.image_start,e.image_end].forEach(p=>{if(p&&window.EXIDX&&window.EXIDX[p])need.add(window.EXIDX[p])}));
 await Promise.all([...need].map(i=>new Promise(r=>{const s=document.createElement('script');s.src='exassets'+i+'.js?v=1';s.onload=s.onerror=r;document.head.appendChild(s)})))}
 sec=exs[0]&&exs[0].section;render()})();
})();
