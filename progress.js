(function(){
const $=id=>document.getElementById(id),sb=(window.__sb=window.__sb||supabase.createClient(SB.url,SB.key));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
(function(){let p=[],n=18;for(let i=0;i<n*2;i++){const a=Math.PI*2*i/(n*2),r=i%2?[44,16]:[50,20];p.push((50+r[0]*Math.cos(a)).toFixed(1)+','+(20+r[1]*Math.sin(a)).toFixed(1))}$('sp').setAttribute('points',p.join(' '))})();
const MT=[['weight','الوزن','كجم'],['waist','الخصر','سم'],['abdomen_cm','البطن','سم'],['chest','الصدر','سم'],['shoulder_cm','عرض الكتف','سم'],['arm','الذراع','سم'],['forearm_cm','الساعد','سم'],['thigh','الفخذ','سم'],['calf_cm','السمانة','سم'],['hips','الأرداف','سم'],['body_fat','نسبة الدهون','%'],['skeletal_muscle_kg','العضلات','كجم']],COL=['#FF5A1F','#7BC61E'];
let act=['weight','waist'],D=null,goal=null;
function goalOf(g){g=g?String(g):'';if(/نزول|تنشيف|خسار|دهون|رشاقة|تخسيس/.test(g))return 'lose';if(/زياد|عضل|تضخيم|بناء|ضخامة/.test(g))return 'gain';return null}
function good(m,d){if(!goal||d===0)return null;const up=d>0;if(goal==='lose')return (m==='chest'||m==='arm'||m==='thigh')?up:!up;return m==='waist'?!up:up}
function ser(m){const o={};D.ck.forEach(r=>{if(r[m]!=null&&r[m]!=='')o[r.week_date]=+r[m]});if(m==='weight')D.wl.forEach(r=>{if(r.weight!=null)o[r.log_date]=+r.weight});return Object.keys(o).sort().map(d=>({d,v:o[d]}))}
const f1=v=>String(+(+v).toFixed(1));
function draw(){const S={};MT.forEach(([m])=>S[m]=ser(m));
 const ib=(()=>{let d=null;D.ck.forEach(r=>{if((r.body_fat!=null&&r.body_fat!=='')||(r.skeletal_muscle_kg!=null&&r.skeletal_muscle_kg!==''))if(!d||r.week_date>d)d=r.week_date});return d})();
 if(!MT.some(([m])=>S[m].length)){$('main').innerHTML='<div class="em">لسه مفيش قياسات مسجلة. سجّل متابعتك الأسبوعية وهتظهر هنا.</div><a class="up" href="account.html">تحديث البيانات</a>';return}
 const W=640,H=300,pl=30,pr=30,pt=24,pb=34;let lines='',lg='';
 const wk=new Set();act.forEach(m=>S[m].forEach(p=>wk.add(p.d)));const ds=[...wk].sort();
 const X=d=>ds.length<2?W/2:pl+(W-pl-pr)*ds.indexOf(d)/(ds.length-1);
 act.forEach((m,k)=>{const P=S[m].filter(p=>ds.includes(p.d));if(!P.length)return;const vs=P.map(p=>p.v),mn=Math.min(...vs),mx=Math.max(...vs),Y=v=>mx===mn?H/2:H-pb-(H-pt-pb)*((v-mn)/(mx-mn)),c=COL[k];
  const d=P.map((p,i)=>(i?'L':'M')+X(p.d).toFixed(1)+' '+Y(p.v).toFixed(1)).join(' ');
  lines+=`<path d="${d}" fill="none" stroke="#000" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>`+(ib&&ds.includes(ib)?(()=>{const p=P.find(q=>q.d===ib);if(!p)return '';const cx=X(p.d),cy=Y(p.v);const tag=k===0?`<text x="${Math.min(Math.max(cx,pl+14),W-pr-14)}" y="${Math.max(cy-16,pt-2)}" font-size="12" font-weight="900" text-anchor="middle" fill="#17120D">انبدي</text>`:'';return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10" fill="#C8FF2E" stroke="#000" stroke-width="4"/>${tag}`})():'');
  const all=S[m],a=all[0].v,b=all[all.length-1].v,lab=MT.find(x=>x[0]===m);lg+=`<span><i style="background:${c}"></i>${lab[1]}: <em>${f1(a)} ← ${f1(b)} ${lab[2]}</em></span>`});
 const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],arD=t=>String(t).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
 const ml=[];{let lm='';ds.forEach(d=>{const k=String(d).slice(0,7);if(k.length>=7&&k!==lm){lm=k;ml.push({d,k})}})}
 const mstep=Math.max(1,Math.ceil(ml.length/7)),estW=t=>t.length*7.8;
 const cand=ml.map((o,i)=>{if(i!==0&&i!==ml.length-1&&i%mstep)return null;const t=MN[+o.k.slice(5)-1]+' '+arD(o.k.slice(0,4)),w=estW(t);let x,anc,l,r;if(i===0){x=pl;anc='end';l=pl;r=pl+w}else if(i===ml.length-1){x=W-pr;anc='start';l=W-pr-w;r=W-pr}else{x=X(o.d);anc='middle';l=x-w/2;r=x+w/2}return {x,anc,l,r,t}}).filter(Boolean);
 const keep=[];cand.forEach((c,ci)=>{const p=keep[keep.length-1];if(!p||c.l>p.r+12){keep.push(c)}else if(ci===cand.length-1){keep[keep.length-1]=c}});
 const xl=keep.map(c=>`<text x="${c.x}" y="${H-8}" font-size="15" font-weight="700" text-anchor="${c.anc}">${c.t}</text>`).join('');
 const ch=`<svg class="ch" viewBox="0 0 ${W} ${H}"><line x1="${pl}" y1="${H-pb}" x2="${W-pr}" y2="${H-pb}" stroke="#000" stroke-width="3"/><line x1="${pl}" y1="${pt-8}" x2="${pl}" y2="${H-pb}" stroke="#000" stroke-width="3"/>${[.33,.66].map(t=>`<line x1="${pl}" x2="${W-pr}" y1="${(pt+(H-pb-pt)*t).toFixed(0)}" y2="${(pt+(H-pb-pt)*t).toFixed(0)}" stroke="#0003" stroke-dasharray="6 6"/>`).join('')}${lines}${xl}</svg>`;
 const EST={abdomen_cm:['waist',1.05],shoulder_cm:['chest',1.15],forearm_cm:['arm',0.78],calf_cm:['thigh',0.68]};
 const rb=MT.map(([m,l,u])=>{const s=S[m];if(!s.length){const e=EST[m];if(e&&S[e[0]]&&S[e[0]].length){const ev=+(S[e[0]][S[e[0]].length-1].v*e[1]).toFixed(1);return `<button class="rb" type="button" data-m="${m}" disabled style="opacity:.8"><b>${l}</b><span dir="ltr">~${f1(ev)} <u>${u}</u></span><i class="bl">تقديري</i></button>`}return `<button class="rb" type="button" data-m="${m}" disabled style="opacity:.5"><b>${l}</b><span>-</span></button>`}const a=s[0].v,b=s[s.length-1].v,d=+(b-a).toFixed(1),g=good(m,d);const bl=s.length<2?'<i class="bl">خط الأساس</i>':'';const pm=s.length>1&&d!==0?`<i class="pm ${g===true?'gd':g===false?'bd':''}">${d>0?'+':'−'}</i>`:'';return `<button class="rb${act.includes(m)?' on':''}" type="button" data-m="${m}"><b>${l}</b><span dir="ltr">${f1(b)} <u>${u}</u></span>${bl}${pm}</button>`}).join('');
 $('main').innerHTML=`<div class="dk"><div class="cd"><i class="tp1"></i><i class="tp2"></i>${ch}<div class="lg">${lg}</div><p class="nt">كل خط على مقياسه الخاص. اضغط على قياسين من الدواير عشان تقارنهم. الدايرة الخضرا على الخط بتوضّح تاريخ آخر قياس انبدي.</p></div><div><div class="rg">${rb}</div><a class="up" href="account.html">تحديث البيانات</a></div></div>`;
 document.querySelectorAll('.rb[data-m]:not([disabled])').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(act.includes(m)){if(act.length>1)act=act.filter(x=>x!==m)}else{act=act.concat(m).slice(-2)}draw()})}
(async function(){const u=(await sb.auth.getUser()).data.user;if(!u){location.replace('account.html');return}
 const ck=await sb.from('checkins').select('*').eq('user_id',u.id).order('week_date',{ascending:true}).limit(200),wl=await sb.from('weight_logs').select('log_date,weight').eq('user_id',u.id).limit(500);
 let a=null;try{a=(await sb.from('assessments').select('goal').eq('user_id',u.id).maybeSingle()).data}catch(e){}goal=goalOf(a&&a.goal);
 try{const p=(await sb.from('profiles').select('full_name').eq('id',u.id).single()).data||{};const n=p.full_name||u.email||'';$('nm').textContent=n;$('ini').textContent=(n.trim().charAt(0)||'؟').toUpperCase()}catch(e){}
 D={ck:ck.data||[],wl:wl.data||[]};draw()})();
})();
