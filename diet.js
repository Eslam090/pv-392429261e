(function(){
const $=id=>document.getElementById(id),sb=supabase.createClient(SB.url,SB.key);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r1=x=>Math.round((+x||0)*10)/10;
let me,cid,own=true,plan,meals=[],logs=[],water=0;
const LS=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}},SS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const swKey=()=>'dsw:'+cid+':'+$('dt').value,shKey=()=>'dshop:'+cid;
const eff=m=>{const u=LS(swKey())[m.id]||[];return m.items.map((i,x)=>u.includes(x)&&i.swap?{...i.swap,icon:i.icon,swap:{name:i.name,qty:i.qty,kcal:i.kcal,est:i.est},_swapped:1}:i)};
const say=(t,ok)=>{$('msg').textContent=t;$('msg').className='m '+(ok?'ok':'er')};
const mt=its=>its.reduce((a,i)=>({kcal:a.kcal+(+i.kcal||0),p:a.p+(+i.p||0),c:a.c+(+i.c||0),f:a.f+(+i.f||0),fib:a.fib+(+i.fib||0),uf:a.uf+(+i.uf||0)}),{kcal:0,p:0,c:0,f:0,fib:0,uf:0});
const mi=n=>/فطار/.test(n)?'🍳':/قبل/.test(n)?'⚡':/غداء/.test(n)?'🍗':/عشاء/.test(n)?'🌙':/سناك|سناكس/.test(n)?'🥜':'🍽️';
const anyEst=its=>its.some(i=>i.est||(i.swap&&i.swap.est));
function macBox(t,tg){const row=(ic,l,v,g,u)=>`<div><b><span class="ic">${ic}</span>${r1(v)}${u}</b><span>${l}${g?' / '+r1(g):''}</span>${g?`<div class="bar"><i style="width:${Math.min(100,v/g*100)}%"></i></div>`:''}</div>`;
 return `<div class="mac">${row('🔥','سعرات',t.kcal,tg&&tg.kcal,'')}${row('🥩','بروتين',t.p,tg&&tg.p,'g')}${row('🍞','كارب',t.c,tg&&tg.c,'g')}${row('🌿','ألياف',t.fib,tg&&tg.fib,'g')}${row('🥑','دهون صحية',t.uf,tg&&tg.uf,'g')}</div>`}
function render(){
 const d=$('dt').value,all=mt(meals.flatMap(eff)),done=meals.filter(m=>logs.some(l=>l.meal_id===m.id&&l.log_date===d&&l.done));
 const tg={kcal:plan.kcal??all.kcal,p:plan.protein_g??all.p,c:plan.carbs_g??all.c,fib:plan.fiber_g??all.fib,uf:plan.healthy_fat_g??all.uf};
 const eaten=mt(done.flatMap(eff));
 $('top').innerHTML=`<div class="c k"><h2>${esc(plan.title)}${plan.diet_type?' · '+esc(plan.diet_type):''}</h2><div style="font-size:13px;opacity:.8">${plan.kcal==null?'هدف اليوم = مجموع الخطة (تقديري)':'هدف اليوم من الكوتش'}</div>${macBox(eaten,tg)}<div style="font-size:13px;margin-top:6px;opacity:.85">اللي اتأكل النهاردة من الهدف</div>${plan.notes?`<div style="margin-top:8px">${esc(plan.notes)}</div>`:''}</div>`;
 const wt=+plan.water_l||0,sl=plan.salt_g;
 $('wat').innerHTML=`<h2><span class="ic">💧</span>الميّه</h2><div class="mac"><div><b>${r1(water/1000)} L</b><span>${wt?'من '+r1(wt)+' L':'النهاردة'}</span>${wt?`<div class="bar"><i style="width:${Math.min(100,water/10/wt)}%"></i></div>`:''}</div></div>${own?`<div class="row" style="margin-top:8px"><button data-w="250">+ كوب 250 مل</button><button data-w="500">+ زجاجة 500 مل</button><button class="s" data-w="-250">- كوب</button></div>`:''}<div class="est" style="margin-top:6px">${wt?'الهدف تقدير عام (حوالي 35 مل لكل كجم من وزنك).':''}</div>${sl!=null?`<div class="it"><div class="n"><span class="ic">🧂</span>الملح</div><div class="m2" style="direction:rtl">حد أقصى ${r1(sl)} جم في اليوم (معلقة شاي مستوية) · تقدير عام</div></div>`:''}`;
 $('meals').innerHTML=meals.map(m=>{const E=eff(m),t=mt(E),dn=done.includes(m);
  return `<div class="c"><div class="mh"><h3><span class="ic">${mi(m.name)}</span>${esc(m.name)}</h3><small>${esc(m.time_label||'')}</small></div>
  ${E.map((i,x)=>`<div class="it"><div><div class="n"><span class="ic">${esc(i.icon||'🍴')}</span>${esc(i.name)}</div><div class="q">${esc(i.qty||'')}</div>${i.swap?`<div class="sw">${i._swapped?'الأصلي':'بديل'}: ${esc(i.swap.name)}${i.swap.qty?' ('+esc(i.swap.qty)+')':''} <span dir="ltr">🔥${r1(i.swap.kcal)}</span> <button class="s" style="min-height:34px;padding:2px 10px;margin:0" data-sw="${m.id}:${x}">${i._swapped?'ارجع للأصلي':'استخدم البديل'}</button></div>`:''}</div><div class="m2">${r1(i.kcal)} kcal<br>🥩${r1(i.p)} 🍞${r1(i.c)} 🌿${r1(i.fib)} 🥑${r1(i.uf)}</div></div>`).join('')}
  <div style="margin-top:6px"><b>إجمالي الوجبة:</b> <span dir="ltr">🔥${r1(t.kcal)} | 🥩${r1(t.p)} | 🍞${r1(t.c)} | 🌿${r1(t.fib)} | 🥑${r1(t.uf)}</span> ${anyEst(E)?'<span class="est">تقديري</span>':''}</div>
  <label class="chk"><input type="checkbox" data-m="${m.id}" ${dn?'checked':''} ${own?'':'disabled'}> اتأكلت</label></div>`}).join('');
 const seen=new Map();meals.flatMap(eff).forEach(i=>{const k=i.name.trim();if(!seen.has(k))seen.set(k,[]);if(i.qty)seen.get(k).push(i.qty)});
 const ck=LS(shKey());
 $('shop').innerHTML=`<h2>🛒 قايمة المشتريات</h2><div class="q" style="font-size:13px">الكميات ليوم واحد. اضرب في عدد الأيام. علّم اللي اشتريته.</div><div>${[...seen].map(([n,q])=>`<label class="chk" style="font-weight:500"><input type="checkbox" data-sh="${esc(n)}" ${ck[n]?'checked':''}> <span style="${ck[n]?'text-decoration:line-through;opacity:.6':''}">${esc(n)}${q.length?' - '+esc(q.join(' + ')):''}</span></label>`).join('')}</div>`}
document.addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.sw;if(!k)return;const [mid,x]=k.split(':'),key=swKey(),st=LS(key),a=st[mid]||[],n=+x;st[mid]=a.includes(n)?a.filter(v=>v!==n):a.concat(n);SS(key,st);render()});
document.addEventListener('click',async e=>{const t=e.target,d=t.dataset&&t.dataset.w;if(!d||!own)return;const day=$('dt').value,nv=Math.max(0,Math.min(20000,water+ +d));
 const {error}=await sb.from('diet_water').upsert({client_id:me,log_date:day,ml:nv},{onConflict:'client_id,log_date'});if(error)return say('الحفظ ما تمش. حاول تاني بعد شوية.',0);water=nv;say('تم الحفظ ✔',1);render()});
async function loadWater(){const d=$('dt').value;const r=await sb.from('diet_water').select('ml').eq('client_id',cid).eq('log_date',d).limit(1);water=r.data&&r.data[0]?r.data[0].ml:0}
document.addEventListener('change',async e=>{const t=e.target;if(t.dataset&&t.dataset.sh!==undefined){const st=LS(shKey());st[t.dataset.sh]=t.checked;SS(shKey(),st);return render()}if(!t.dataset||!t.dataset.m||!own)return;
 const row={client_id:me,meal_id:t.dataset.m,log_date:$('dt').value,done:t.checked};
 const {data,error}=await sb.from('diet_logs').upsert(row,{onConflict:'client_id,meal_id,log_date'}).select().single();
 if(error){t.checked=!t.checked;return say('الحفظ ما تمش. حاول تاني بعد شوية.',0)}
 logs=logs.filter(l=>!(l.meal_id===row.meal_id&&l.log_date===row.log_date));logs.push(data);say('تم الحفظ ✔',1);render()});
(async()=>{const {data}=await sb.auth.getSession();if(!data.session){$('need').classList.remove('hide');return}
 me=data.session.user.id;cid=new URLSearchParams(location.search).get('client')||me;own=cid===me;$('app').classList.remove('hide');
 const p=(await sb.from('diet_plans').select('*').eq('client_id',cid).order('created_at',{ascending:false}).limit(1)).data||[];
 if(!p.length){$('app').innerHTML='<div class="c">مفيش خطة تغذية متسجّلة على الحساب ده لسه.</div>';return}
 plan=p[0];$('ttl').textContent=plan.title;if(!own)$('who').textContent='عرض المدرّب (قراءة فقط)';
 meals=((await sb.from('diet_meals').select('*').eq('plan_id',plan.id).order('position')).data||[]).map(m=>({...m,items:Array.isArray(m.items)?m.items:[]}));
 logs=(await sb.from('diet_logs').select('*').eq('client_id',cid).limit(5000)).data||[];
 $('dt').value=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);$('dt').onchange=async()=>{await loadWater();render()};await loadWater();render()})();
})();
