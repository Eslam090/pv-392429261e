/* Feature flags + lightweight first-party visitors beacon.
   Flags hide unfinished pages WITHOUT deleting them: flip a flag to true to re-enable. */
window.FEATURES={store:false,blog:false,dashboard:false,visitors:true};
(function(){
 "use strict";
 /* 1) hide links to flagged-off pages */
 function hide(){
  var F=window.FEATURES,map={'store.html':'store','blog.html':'blog','dashboard.html':'dashboard'};
  var as=document.querySelectorAll('a[href]');
  for(var i=0;i<as.length;i++){var h=as[i].getAttribute('href')||'';
   for(var k in map){if(h.indexOf(k)>-1&&F[map[k]]===false){as[i].style.display='none'}}}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hide);else hide();
 var n=0,iv=setInterval(function(){hide();if(++n>25)clearInterval(iv)},400); // nav builders that clone links later get caught too

 /* 2) visitors beacon: anonymous, no personal data. vid = random id in localStorage, path + referrer host only. */
 function beacon(){
  try{
   if(!window.FEATURES.visitors||!window.SB||!SB.url)return;
   if(/coach/.test(location.pathname))return; // coach's own browsing is not a visitor stat
   var vid=null;
   try{vid=localStorage.getItem('pv_vid');if(!vid){vid=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('pv_vid',vid)}}catch(e){vid='na-'+Math.random().toString(36).slice(2)}
   var ref='';try{ref=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
   fetch(SB.url+'/rest/v1/page_views',{method:'POST',keepalive:true,
    headers:{'apikey':SB.key,'Authorization':'Bearer '+SB.key,'Content-Type':'application/json','Prefer':'return=minimal'},
    body:JSON.stringify({vid:vid,path:location.pathname,referrer:ref||null})}).catch(function(){});
  }catch(e){}
 }
 if(window.SB)beacon();
 else{var s=document.createElement('script');s.src='config.js';s.onload=beacon;document.head.appendChild(s)}
})();
