(function(){if(document.getElementById('anatomy'))return;
var G={
chest:{x:[49],y:[29],ar:['التمرين','خطة تمرين على هدفك','بتتبني حسب هدفك ومستواك والأدوات المتاحة عندك.'],en:['Training','A plan built for your goal','Built around your goal, your level and the equipment you have.']},
shoulders:{x:[24,76],y:[19,19],ar:['التمرين','خطة تمرين على هدفك','بتتبني حسب هدفك ومستواك والأدوات المتاحة عندك.'],en:['Training','A plan built for your goal','Built around your goal, your level and the equipment you have.']},
biceps:{x:[8.5,91.5],y:[16,16],ar:['القياسات','بيانات جسمك','وزن، طول، ونسبة دهون لو متاحة. الحاسبة في الموقع بتساعدك تبدأ.'],en:['Measurements','Your body data','Weight, height and body fat if known. The calculator on this page helps you start.']},
abs:{x:[49],y:[37.5],ar:['التغذية','دايت مرن على ميزانيتك','وصفات سهلة، وتبدّل أي وجبة بأخرى بنفس السعرات.'],en:['Nutrition','A flexible diet for your budget','Easy recipes, and you can swap any meal for one with similar calories.']},
quads:{x:[40,60],y:[55,55],ar:['المتابعة','خطة بتتعدل مع تقدمك','متابعة مع د. إسلام والخطة بتتعدل مع تقدمك، حسب الباقة.'],en:['Follow-up','A plan that adjusts to you','Follow-up with Dr. Eslam and a plan that adjusts to your progress, depending on the plan.']},
calves:{x:[36.5,62.5],y:[78,78],ar:['المتابعة','خطة بتتعدل مع تقدمك','متابعة مع د. إسلام والخطة بتتعدل مع تقدمك، حسب الباقة.'],en:['Follow-up','A plan that adjusts to you','Follow-up with Dr. Eslam and a plan that adjusts to your progress, depending on the plan.']}};
var N={chest:['الصدر','Chest'],shoulders:['الكتف','Shoulders'],biceps:['الدراع','Arms'],abs:['البطن','Abs'],quads:['الفخذ','Thighs'],calves:['السمانة','Calves']};
var sec=document.createElement('section');sec.id='anatomy';sec.className='anat';
var dots='';Object.keys(G).forEach(function(k){G[k].x.forEach(function(x,i){dots+='<button type="button" class="hs" data-k="'+k+'" style="left:'+x+'%;top:'+G[k].y[i]+'%" aria-label="'+N[k][1]+'"></button>'})});
var list=Object.keys(N).map(function(k){return '<button type="button" data-k="'+k+'" data-ar="'+N[k][0]+'" data-en="'+N[k][1]+'">'+N[k][0]+'</button>'}).join('');
sec.innerHTML='<div class="agrid"><div><h2 data-ar="اتعرف على <em>جسمك</em>" data-en="Get to know <em>your body</em>">اتعرف على <em>جسمك</em></h2><p class="lead" data-ar="دوس على أي نقطة في الجسم وشوف الخدمة المرتبطة بيها." data-en="Tap any point on the figure to see the matching service.">دوس على أي نقطة في الجسم وشوف الخدمة المرتبطة بيها.</p><div class="alist">'+list+'</div></div><div class="fig" role="img" aria-label="anatomy figure">'+dots+'</div><div class="acard" id="acard" aria-live="polite"></div></div>';
var f=document.getElementById('focus');if(f&&f.parentNode)f.parentNode.insertBefore(sec,f.nextSibling);else return;
var card=sec.querySelector('#acard');
function lang(){return document.documentElement.lang==='en'?1:0}
function show(k){var g=G[k],L=lang(),t=L?g.en:g.ar;
card.innerHTML='<small>'+(L?N[k][1]:N[k][0]).toUpperCase()+'</small><h3>'+t[0]+': '+t[1]+'</h3><p>'+t[2]+'</p><a class="btn ghost" href="#plans">'+(L?'See the plans':'شوف الباقات')+'</a>';
card.classList.remove('sw');void card.offsetWidth;card.classList.add('sw');
sec.querySelectorAll('.hs,.alist button').forEach(function(e){e.classList.toggle('on',e.dataset.k===k)});card.dataset.k=k}
sec.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(b)show(b.dataset.k)});
sec.addEventListener('mouseover',function(e){var b=e.target.closest('.hs');if(b&&card.dataset.k!==b.dataset.k)show(b.dataset.k)});
new MutationObserver(function(){if(card.dataset.k)show(card.dataset.k)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
show('chest');})();
