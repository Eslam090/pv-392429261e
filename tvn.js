(function(){
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sheet(title,html){const s=document.createElement('div');s.className='sh';s.innerHTML='<div><h3>'+title+'</h3>'+html+'<button class="li x" data-x>إغلاق</button></div>';s.addEventListener('click',e=>{if(e.target===s||e.target.dataset.x!==undefined)s.remove()});document.body.appendChild(s);return s}
window.tvSheet=sheet;
const more=()=>sheet('المزيد','<a class="li" href="track.html">تتبّعي (الوزن والمياه)</a><a class="li" href="account-classic.html?classic=1">حسابي الكامل (المتابعة الأسبوعية، الاستبيان، كلمة المرور)</a><a class="li" href="terms.html">الشروط والسياسات</a><button class="li" id="tvlo" type="button">تسجيل خروج</button>');
function wire(sb){const m=()=>{more();$('tvlo').onclick=async()=>{try{localStorage.removeItem('pvrole')}catch(e){}await sb.auth.signOut();location.href='account.html'}};
 ['sMore','bMore'].forEach(i=>{const b=$(i);if(b)b.onclick=m});
 const bell=$('bBell');if(bell)bell.onclick=()=>{const b=document.getElementById('tchb');if(b)b.click();else window.open('https://wa.me/201094042817','_blank','noopener')};
 sb.auth.getSession().then(async r=>{const u=r.data&&r.data.session&&r.data.session.user;if(!u)return;
  const p=(await sb.from('profiles').select('*').eq('id',u.id).maybeSingle()).data,n=(p&&p.full_name)||'';
  if($('nm2'))$('nm2').textContent=n;if($('av2'))$('av2').textContent=n?n.trim()[0]:'؟';
  const pk=(p&&(p.package_label||p.package||p.plan_name))||'٣ شهور';if($('pkg'))$('pkg').textContent=pk;
  const s=document.createElement('script');s.src='tchat.js?v=1';document.body.appendChild(s)})}
window.tvWire=wire;
})();
(function(){
const M='٠١٢٣٤٥٦٧٨٩';let busy=false;
function conv(root){if(busy)return;busy=true;try{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode&&n.parentNode.nodeName;return p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA'||!/\d/.test(n.nodeValue)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});const a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(n=>{n.nodeValue=n.nodeValue.replace(/\d/g,d=>M[d])})}finally{busy=false}}
window.tvArabic=function(){const t=document.querySelector('main')||document.body;conv(t);let q;new MutationObserver(()=>{clearTimeout(q);q=setTimeout(()=>conv(t),30)}).observe(t,{childList:true,subtree:true,characterData:true})};
})();
