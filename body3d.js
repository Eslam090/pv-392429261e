/* الجسم: قياسات + شارتات + المجسم 3D — بيانات حقيقية من جدول checkins */
(function(){
const $=id=>document.getElementById(id);
const MT=[['weight','الوزن','كجم'],['waist','الخصر','سم'],['abdomen_cm','البطن','سم'],['chest','الصدر','سم'],['shoulder_cm','عرض الكتف','سم'],['arm','الذراع','سم'],['forearm_cm','الساعد','سم'],['hips','الأرداف','سم'],['thigh','الفخذ','سم'],['calf_cm','السمانة','سم'],['body_fat','الدهون','٪'],['skeletal_muscle_kg','العضلات','كجم']];let dm='all';
const ZF=[["arm", ["M102,184 C84,181 64,196 56,226 L58,262 C74,262 90,254 102,238 C98,222 98,202 102,184Z"]], ["chest", ["M104,200 C128,190 160,196 179,208 L179,282 C152,296 122,290 102,270 C98,245 100,220 104,200Z"]], ["arm", ["M62,266 C74,262 88,262 96,266 L93,322 C82,328 70,326 63,320 C58,300 58,282 62,266Z"]], ["arm", ["M50,338 C62,332 90,334 96,340 L88,420 C76,426 62,426 55,420 C50,392 48,364 50,338Z"]], ["waist", ["M164,300 H179 V322 H164Z", "M164,326 H179 V348 H164Z", "M164,352 H179 V376 H164Z"]], ["waist", ["M104,296 C124,308 148,318 161,330 L161,380 C132,384 112,376 101,360 C98,335 100,314 104,296Z"]], ["thigh", ["M108,442 C130,432 164,436 176,446 L173,542 C150,550 126,547 110,538 C104,505 104,470 108,442Z"]], [null, ["M108,592 C124,586 144,590 150,606 L143,692 C131,696 120,694 114,688 C106,660 104,620 108,592Z"]]],ZB=[[null, ["M181,144 C165,145 150,150 135,158 C120,165 108,172 104,178 C125,190 150,215 181,266Z"]], [null, ["M101,180 C86,178 66,195 58,225 L60,256 C75,253 92,246 102,232 C98,214 98,196 101,180Z"]], [null, ["M178,200 L152,208 C149,224 152,240 160,252 L178,240Z"]], [null, ["M104,238 C108,270 125,300 150,326 L180,326 L180,290 C166,272 156,258 152,250 C130,252 115,248 104,238Z"]], ["arm", ["M62,258 C76,255 92,253 100,257 L97,318 C85,324 71,322 63,314 C58,295 59,276 62,258Z"]], [null, ["M171,290 C177,302 180,330 180,354 L166,354 C160,326 160,306 163,290Z"]], ["hips", ["M114,428 C130,418 170,420 181,432 L181,484 C160,496 128,492 112,474 C108,460 108,442 114,428Z"]], ["thigh", ["M116,506 C140,500 172,504 177,512 L171,586 C150,594 128,592 118,584 C112,556 112,530 116,506Z"]], [null, ["M110,612 C126,604 158,606 168,622 L161,696 C149,701 129,699 121,691 C110,664 108,634 110,612Z"]]];
function zsvg(Z,vw,ax,zc){return `<svg class="zs" viewBox="0 0 ${vw} 768">`+Z.map(([m,ps])=>{const c=m?zc(m):'#B9B9B9',d=ps.join(' ');return `<g fill="${c}" fill-opacity=".72" stroke="#111" stroke-width="1.5" stroke-linejoin="round" style="mix-blend-mode:multiply"><path d="${d}"/><path d="${d}" transform="translate(${2*ax} 0) scale(-1 1)"/></g>`}).join('')+'</svg>'}

const EN={chest:'Pectoralis Major',arm:'Biceps / Triceps Brachii',waist:'Rectus Abdominis / Obliques',hips:'Gluteus Maximus',thigh:'Quadriceps / Hamstrings'};
function goalOf(g){g=String(g||'');if(/نزول|تنشيف|خسار|دهون|رشاقة|تخسيس/.test(g))return 'lose';if(/زياد|عضل|تضخيم|بناء|ضخامة/.test(g))return 'gain';return null}
function good(goal,m,d){if(!goal||d===0)return null;const up=d>0;if(m==='skeletal_muscle_kg')return up;if(m==='body_fat')return !up;if(goal==='lose')return (m==='chest'||m==='arm'||m==='thigh')?up:!up;return m==='waist'?!up:up}
function chart(ser,lbl,color){
  const q=ser;if(!q.length)return '<div class="bno">لسه مفيش قياس لـ'+lbl+'.</div>';
  const Wd=520,H=190,p=34;
  if(q.length===1)return '<div class="bno">'+lbl+': قياس واحد ('+q[0].v+') — محتاج قياس تاني عشان الرسم.</div>';
  const tm=x=>new Date(x).getTime(),x0=tm(q[0].d),x1=tm(q[q.length-1].d),vs=q.map(a=>+a.v),mn=Math.min(...vs),mx=Math.max(...vs);
  const X=d=>p+((Wd-2*p)*(tm(d)-x0)/((x1-x0)||1)),Y=v=>H-p-((H-2*p)*((v-mn)/((mx-mn)||1)));
  const pa=q.map((a,i)=>(i?'L':'M')+X(a.d).toFixed(1)+' '+Y(+a.v).toFixed(1)).join(' ');
  const dots=q.map(a=>'<circle cx="'+X(a.d).toFixed(1)+'" cy="'+Y(+a.v).toFixed(1)+'" r="4.5" fill="#fff" stroke="'+color+'" stroke-width="3"><title>'+a.d+' · '+a.v+'</title></circle>').join('');
  const lb=q.map((a,i)=>(i===0||i===q.length-1)?'<text x="'+X(a.d).toFixed(1)+'" y="'+(Y(+a.v)-11).toFixed(1)+'" font-size="14" font-weight="700" text-anchor="middle" fill="'+color+'" stroke="#F4E9D2" stroke-width="5" paint-order="stroke" dir="ltr">'+a.v+'</text>':'').join('');
  return '<div class="bch"><div class="bchl"><b>'+lbl+'</b><span dir="ltr">'+q[0].d+' → '+q[q.length-1].d+'</span></div>'+
    '<svg viewBox="0 0 '+Wd+' '+H+'" class="bsv" direction="ltr"><line x1="'+p+'" x2="'+(Wd-p)+'" y1="'+(H-p)+'" y2="'+(H-p)+'" stroke="#17120D" stroke-opacity=".35" stroke-width="2"/><path d="'+pa+'" fill="none" stroke="'+color+'" stroke-width="3.5" stroke-linejoin="round"/>'+dots+lb+'</svg></div>';
}
async function run(){
  const box=$('bodyin');if(!box)return;
  const sb=window.__sb||window.supabase.createClient(SB.url,SB.key);
  const {data}=await sb.auth.getSession();if(!data||!data.session)return;
  const u=data.session.user.id;
  let ck=[],goal='';
  try{const r=await sb.from('checkins').select('*').eq('user_id',u).order('week_date');ck=r.data||[]}catch(e){}
  try{const r=await sb.from('profiles').select('goal').eq('id',u).maybeSingle();goal=(r.data&&r.data.goal)||''}catch(e){}
  const S={};MT.forEach(([m])=>{S[m]=ck.filter(r=>r[m]!=null).map(r=>({d:r.week_date,v:+r[m]}))});
  if(!MT.some(([m])=>S[m].length)){
    box.innerHTML='<div class="bno">لسه مفيش قياسات مسجّلة. الكوتش بيسجّل قياساتك في المتابعة الأسبوعية وهتظهر هنا.</div>';return;
  }
  const g=goalOf(goal);
  const zc=m=>{const q=S[m];if(!q||q.length<2)return '#B9B9B9';const d=+(q[q.length-1].v-q[0].v).toFixed(1),ok=good(g,m,d);return ok===true?'#3BB54A':ok===false?'#D3341F':'#B9B9B9'};
  const V=m=>{const q=S[m];return q.length?q[q.length-1].v:null};
  const cards=MT.filter(x=>x[0]!=='weight').map(([m,l,u2])=>{
    const q=S[m];if(!q.length)return '<div class="bmc em"><small>'+l+'</small><b>لسه مفيش قياس</b></div>';
    const a=q[0].v,b=q[q.length-1].v,d=+(b-a).toFixed(1),ok=good(g,m,d);
    return '<div class="bmc"><small>'+l+' ('+u2+')</small><b>'+b+'</b>'+(q.length>1?'<span class="bdl '+(ok===true?'gd':ok===false?'bd':'nd')+'" dir="ltr">'+(d>0?'▲':d<0?'▼':'')+' '+Math.abs(d)+'</span>':'')+'</div>';
  }).join('');
  box.innerHTML='<div class="bmg">'+cards+'</div>'+
    '<div class="bchs">'+chart(S.weight,'الوزن (كجم)','#D9391F')+chart(S.body_fat,'الدهون (٪)','#2457C5')+'</div>'+
    '<div class="bfig" id="bfig"></div>'+
    '<div class="bnote" id="bfn"></div>';
  box.classList.remove('hide');
  try{
    const pr=ck.filter(r=>r.photos&&r.photos.length).pop();
    const find=n=>pr&&pr.photos.find(x=>x.split('/').pop().indexOf(n)===0);
    const pf=find('front'),pb=find('back'),fg=$('bfig'),fn=$('bfn');
    const urls=[];
    for(const [pa,lb] of [[pf,'قدام'],[pb,'ضهر']]){
      if(!pa)continue;
      const r=await sb.storage.from('checkin-photos').createSignedUrl(pa,600);
      if(r.data&&r.data.signedUrl)urls.push([r.data.signedUrl,lb]);
    }
    if(urls.length){
      fg.innerHTML=urls.map(u=>'<div class="bfw"><img src="'+u[0]+'" alt="'+u[1]+'" style="width:100%;height:auto;display:block"></div>').join('');
      fn.textContent='الصور دي صورك إنت من آخر متابعة فيها صور، وبتظهرلك إنت بس.';
    }else{
      fg.innerHTML='<div class="bno">لسه مفيش صور جسم مرفوعة. لما ترفع صور قدام وضهر في المتابعة هتظهر هنا.</div>';
    }
  }catch(e){const fg=$('bfig');if(fg)fg.innerHTML='<div class="bno">لسه مفيش صور جسم مرفوعة.</div>'}
}
let P=null;
function go(){return P||(P=run().catch(()=>{}))}
document.addEventListener('click',async e=>{
  const b=e.target.closest&&e.target.closest('#sBody,#bBody');if(!b)return;
  e.preventDefault();
  const sh=window.sheet;if(typeof sh!=='function')return;
  const m=sh('الجسم','<div id="bsheet"><div class="bno">لحظة، بيتحمّل...</div></div>');
  await go();
  const src=$('bodyin'),dst=m.querySelector('#bsheet');
  if(dst)dst.innerHTML=(src&&src.innerHTML)||'<div class="bno">لسه مفيش بيانات للجسم.</div>';
});
addEventListener('load',()=>setTimeout(()=>go(),1500));
})();
