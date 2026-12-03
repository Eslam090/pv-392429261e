(function(){
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sheet(title,html){const s=document.createElement('div');s.className='sh';s.innerHTML='<div><h3>'+title+'</h3>'+html+'<button class="li x" data-x>إغلاق</button></div>';s.addEventListener('click',e=>{if(e.target===s||e.target.dataset.x!==undefined)s.remove()});document.body.appendChild(s);return s}
window.tvSheet=sheet;
const more=()=>sheet('المزيد','<a class="li" href="track.html"><svg viewBox="0 0 40 40"><rect x="5" y="5" width="30" height="30" rx="8" fill="#8A8F96" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="17" r="9" fill="#fff" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 17l4-5" stroke="#D3341F" stroke-width="2.8" stroke-linecap="round"/></svg>تتبّعي (الوزن والمياه)</a><a class="li" href="account-classic.html?classic=1"><svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="8" fill="#F4C9A0" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 36c0-9 7-13 15-13s15 4 15 13z" fill="#C8FF2E" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>حسابي الكامل (المتابعة الأسبوعية، الاستبيان، كلمة المرور)</a><a class="li" href="terms.html"><svg viewBox="0 0 40 40"><path d="M9 4h16l8 8v24H9z" fill="#fff" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 4v8h8M14 20h14M14 27h14" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>الشروط والسياسات</a><button class="li" id="tvlo" type="button"><svg viewBox="0 0 40 40"><path d="M8 4h18v32H8z" fill="#fff" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="20" r="2" fill="#17120D"/><path d="M28 20h10M34 15l5 5-5 5" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>تسجيل خروج</button>');
function wire(sb){const m=()=>{more();$('tvlo').onclick=async()=>{try{localStorage.removeItem('pvrole')}catch(e){}await sb.auth.signOut();location.href='account.html'}};
 ['sMore','bMore'].forEach(i=>{const b=$(i);if(b)b.onclick=m});
 const bell=$('bBell');if(bell)bell.onclick=()=>{const b=document.getElementById('tchb');if(b)b.click();else window.open('https://wa.me/201094042817','_blank','noopener')};
 sb.auth.getSession().then(async r=>{const u=r.data&&r.data.session&&r.data.session.user;if(!u)return;
  const p=(await sb.from('profiles').select('*').eq('id',u.id).maybeSingle()).data,n=(p&&p.full_name)||'';
  if($('nm2'))$('nm2').textContent=n;if($('av2'))$('av2').textContent=n?n.trim()[0]:'؟';
  const pk=(p&&(p.package_label||p.package||p.plan_name))||'٣ شهور';if($('pkg'))$('pkg').textContent=pk;
  const s=document.createElement('script');s.src='tchat.js?v=2';document.body.appendChild(s)})}
window.tvWire=wire;
})();
(function(){
const M='٠١٢٣٤٥٦٧٨٩';let busy=false;
function conv(root){if(busy)return;busy=true;try{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode&&n.parentNode.nodeName;return p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA'||!/\d/.test(n.nodeValue)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});const a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(n=>{n.nodeValue=n.nodeValue.replace(/\d/g,d=>M[d])})}finally{busy=false}}
window.tvArabic=function(){const t=document.querySelector('main')||document.body;conv(t);let q;new MutationObserver(ms=>{let go=false;for(const m of ms){if(m.type==='characterData')continue;for(const a of m.addedNodes){if(a.nodeType===1&&a.classList&&(a.classList.contains('psf')||a.classList.contains('psb')))continue;go=true;break}if(go)break}if(!go)return;clearTimeout(q);q=setTimeout(()=>conv(t),120)}).observe(t,{childList:true,subtree:true})};
})();
(function(){
const $=id=>document.getElementById(id),M='٠١٢٣٤٥٦٧٨٩';
const toast=t=>{let e=document.querySelector('.ts');if(e)e.remove();e=document.createElement('div');e.className='ts';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)};
window.tvTop=function(sb){
 const sh=$('bShr');if(sh)sh.onclick=async()=>{const u='https://dr-eslam.de5.net/',t='د. إسلام راشد: تدريب أونلاين';try{if(navigator.share){await navigator.share({title:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(u);toast('اتنسخ لينك الموقع')}catch(e){tvSheet('مشاركة','<a class="li" href="https://wa.me/?text='+encodeURIComponent(t+' '+u)+'" target="_blank" rel="noopener">إرسال على واتساب</a>')}};
 const st=$('bSet');if(st)st.onclick=()=>tvSheet('الإعدادات','<a class="li" href="account-classic.html?classic=1"><svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="8" fill="#F4C9A0" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 36c0-9 7-13 15-13s15 4 15 13z" fill="#C8FF2E" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>حسابي الكامل (المتابعة الأسبوعية، الاستبيان، كلمة المرور)</a><a class="li" href="terms.html"><svg viewBox="0 0 40 40"><path d="M9 4h16l8 8v24H9z" fill="#fff" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 4v8h8M14 20h14M14 27h14" stroke="#17120D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>الشروط والسياسات</a>');
 const q=$('q'),box=$('sres');if(q&&box){let t;const PAGES=[['الرئيسية','account.html'],['التمارين','plan.html'],['التغذية','diet.html'],['التقدم','progress.html'],['تسجيل قياس','track.html']];
  q.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(async()=>{const k=q.value.trim();if(!k){box.classList.add('hide');return}
   let h=PAGES.filter(a=>a[0].includes(k)).map(a=>'<a href="'+a[1]+'">'+a[0]+'<small>صفحة</small></a>').join('');
   const e=(await sb.from('plan_exercises').select('name').ilike('name','%'+k.replace(/[%,]/g,'')+'%').limit(6)).data||[];const seen={};
   h+=e.filter(x=>!seen[x.name]&&(seen[x.name]=1)).map(x=>'<a href="plan.html">'+String(x.name).replace(/[<>&"]/g,'')+'<small>تمرين</small></a>').join('');
   box.innerHTML=h||'<a href="#" onclick="return false">مفيش نتيجة</a>';box.classList.remove('hide')},250)});
  document.addEventListener('click',ev=>{if(!ev.target.closest('.srch'))box.classList.add('hide')})}
 sb.auth.getSession().then(async r=>{const u=r.data&&r.data.session&&r.data.session.user;if(!u)return;const p=(await sb.from('profiles').select('full_name').eq('id',u.id).maybeSingle()).data,n=((p&&p.full_name)||'').trim();if($('av')&&n)$('av').textContent=n[0]})};
 /* arabic digits while typing in set inputs */
 document.addEventListener('input',e=>{const i=e.target;if(!(i&&i.tagName==='INPUT'&&i.dataset&&i.dataset.f&&i.dataset.f!=='d'))return;const p=i.selectionStart,v=i.value.replace(/\d/g,d=>M[d]).replace(/[^٠-٩.٫,]/g,'').replace(/,/g,'٫');if(v!==i.value){i.value=v;try{i.setSelectionRange(p,p)}catch(x){}}});
 /* date label in arabic digits */
 window.tvDate=function(id){const d=$(id);if(!d)return;const w=document.createElement('label');w.className='dtw';d.parentNode.insertBefore(w,d);const s=document.createElement('span');w.appendChild(s);w.appendChild(d);
  const up=()=>{const v=d.value;s.textContent=v?new Date(v+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'اختار التاريخ'};
  d.addEventListener('change',up);d.addEventListener('input',up);up();setTimeout(up,800);setTimeout(up,2500);d.addEventListener('click',()=>{try{d.showPicker()}catch(e){}})};
 /* keep active tab visible */
 window.tvTabs=function(id){const t=$(id);if(!t)return;new MutationObserver(()=>{const a=t.querySelector('.on');if(!a)return;const tr=t.getBoundingClientRect(),ar=a.getBoundingClientRect();if(ar.left<tr.left||ar.right>tr.right)t.scrollLeft+=(ar.left+ar.right)/2-(tr.left+tr.right)/2})
  .observe(t,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})};
})();
