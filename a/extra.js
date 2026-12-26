/* Biyografi: pota + kariyer durakları, canlı sayaç; uçuş göstergesi */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* --- pota --- */
var hp=document.getElementById('hoop');
if(hp){var ball=hp.querySelector('.hp-ball'),net=hp.querySelector('.hp-net'),bd=hp.querySelector('.hp-bd'),ch=[].slice.call(hp.querySelectorAll('.hp-chips span')),busy=0,mb=document.createElement('i');mb.className='hp-mb';hp.appendChild(mb);
 function put(x,y,r){ball.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+r.toFixed(0)+')')}
 function seg(a,b,ms,fn){return new Promise(function(ok){var t0=performance.now();(function st(t){var q=Math.min(1,(t-t0)/ms);fn(q,a,b);if(q<1)requestAnimationFrame(st);else ok()})(t0)})}
 function play(){if(busy)return;busy=1;hp.classList.remove('sw','done');ball.style.opacity=1;mb.style.opacity=0;ch.forEach(function(c){c.classList.remove('on','lit')});
  if(RM){hp.classList.add('done');ch.forEach(function(c){c.classList.add('on')});ch[ch.length-1].classList.add('lit');busy=0;return}
  put(30,210,0);
  seg(0,0,1050,function(q){var x=30+170*q,y=210-210*q+190*q*q-150*q+150*q*q*0,yy=210-(330*q)+(170*q*q);put(x,yy,q*540)})
  .then(function(){return seg(0,0,420,function(q){put(200,50+q*q*110,540+q*90)})})
  .then(function(){hp.classList.add('sw');bd.classList.add('fl');setTimeout(function(){bd.classList.remove('fl')},500);return seg(0,0,520,function(q){put(200+q*0,160+Math.sin(q*Math.PI)*-30+q*40,630+q*200)})})
  .then(function(){ball.style.opacity=0;var hr=hp.getBoundingClientRect(),sv=hp.querySelector('svg').getBoundingClientRect(),sx=sv.left-hr.left+sv.width*.5,sy=sv.top-hr.top+sv.height*(200/220);
  mb.style.opacity=1;mb.style.transform='translate('+sx+'px,'+sy+'px)';var i=0,px=sx,py=sy;
  function nx(){if(i>=ch.length){ch[ch.length-1].classList.add('lit');hp.classList.add('done');busy=0;setTimeout(function(){mb.style.opacity=0},900);return}
   var c=ch[i],cr=c.getBoundingClientRect();c.style.setProperty('--fx',(sx-(cr.left-hr.left+cr.width/2))+'px');c.style.setProperty('--fy',(sy-(cr.top-hr.top))+'px');c.classList.add('on');if(i>0)ch[i-1].classList.add('lit');
   var tx=cr.left-hr.left+cr.width/2,ty=cr.top-hr.top-16,ax=px,ay=py;i++;
   seg(0,0,i===1?380:420,function(q){var x=ax+(tx-ax)*q,y=ay+(ty-ay)*q-Math.sin(q*Math.PI)*46;mb.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+(q*360)+'deg)'}).then(function(){px=tx;py=ty;nx()})}
  nx()})}
 new IntersectionObserver(function(es){if(es[0].isIntersecting)play()},{threshold:.55}).observe(hp)}
/* --- canlı sayaç --- */
var lc=document.getElementById('lc');
if(lc){var T0=Date.parse('2026-11-19T15:02:46+03:00'),U={};lc.querySelectorAll('[data-u]').forEach(function(b){U[b.dataset.u]=b});
 function z(n){return n<10?'0'+n:''+n}
 function tk(){var s=Math.max(0,Math.floor((Date.now()-T0)/1000));U.d.textContent=Math.floor(s/86400);U.h.textContent=z(Math.floor(s%86400/3600));U.m.textContent=z(Math.floor(s%3600/60));var nv=z(s%60);if(U.s.textContent!==nv){U.s.textContent=nv;if(!RM){U.s.classList.remove('tk');void U.s.offsetWidth;U.s.classList.add('tk')}}}
 tk();setInterval(tk,1000)}
/* --- uçuş göstergesi --- */
var f=document.getElementById('flt'),sky=document.getElementById('sky'),hu=document.getElementById('fhud');
if(f&&sky&&hu){var CT=['İstanbul','Atlanta','Miami','New York'],TZ=['Europe/Istanbul','America/New_York','America/New_York','America/New_York'],LEG=[0,9247,10206,11963],
 fc=document.getElementById('fhc'),ft=document.getElementById('fht'),fd=document.getElementById('fhd'),lk=-1;
 function tm(z){try{return new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'}).format(new Date())}catch(e){return '--:--'}}
 function up(){var r=f.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var q=parseFloat(sky.style.getPropertyValue('--q'))||0,k=Math.max(0,Math.min(3,+sky.dataset.k||0));
  var u=q*3,km=u<1?LEG[1]*u:u<2?LEG[1]+(LEG[2]-LEG[1])*(u-1):LEG[2]+(LEG[3]-LEG[2])*Math.min(1,u-2);fd.textContent=Math.round(km).toLocaleString('en-US');
  if(k!==lk){lk=k;fc.textContent=CT[k];ft.textContent=tm(TZ[k]);hu.classList.remove('pop');void hu.offsetWidth;hu.classList.add('pop')}
  hu.classList.toggle('belt',q<.04||q>.985);hu.classList.toggle('show',-r.top>innerHeight*.15)}
 (function lp(){up();requestAnimationFrame(lp)})();setInterval(function(){if(lk>=0)ft.textContent=tm(TZ[lk])},20000)}
})();
