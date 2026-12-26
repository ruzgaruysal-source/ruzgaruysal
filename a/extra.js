/* Biyografi: pota + kariyer durakları, canlı sayaç; uçuş göstergesi */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* --- kalkış tablosu (split-flap) --- */
var sb=document.getElementById('sfb');
if(sb){var R=[['01','ANADOLU EFES','DONE','d'],['02','YKS','DONE','d'],['03','DEU-SUNY IZMIR','NOW','n'],['04','BEVIBOME','NOW','n'],['05','ALBANY, NY','NEXT','x']],
 RT={DONE:'BİTTİ',NOW:'ŞİMDİ',NEXT:'SIRADA'},W=[2,14,6],AB='ABCDEFGHIJKLMNOPRSTUVYZ0123456789-',rows=document.getElementById('sfbr'),cells=[],played=0;
 function tr(){return (document.documentElement.lang||'en').slice(0,2)==='tr'}
 R.forEach(function(r){var row=document.createElement('div');row.className='sfb-r '+r[3];[0,1,2].forEach(function(k){var g=document.createElement('div');g.className='sfb-g g'+k;for(var n=0;n<W[k];n++){var c=document.createElement('i');c.textContent=' ';g.appendChild(c);cells.push({el:c,row:r,k:k,n:n})}row.appendChild(g)});rows.appendChild(row)});
 function target(c){var t=c.k===2?(tr()?RT[c.row[2]]:c.row[2]):c.row[c.k];return (t[c.n]||' ').toUpperCase()}
 function flip(c,ch){c.el.classList.remove('f');void c.el.offsetWidth;c.el.classList.add('f');c.el.textContent=ch}
 function run(){cells.forEach(function(c,idx){var tg=target(c);if(RM){c.el.textContent=tg;return}var ri=R.indexOf(c.row),steps=4+Math.floor(Math.random()*7)+ri*2,k=0;
  setTimeout(function tk(){if(k<steps&&tg!==' '){flip(c,AB[Math.floor(Math.random()*AB.length)]);k++;setTimeout(tk,70)}else{flip(c,tg)}},ri*260+c.n*22)})}
 new IntersectionObserver(function(es){if(es[0].isIntersecting){run()}},{threshold:.5}).observe(sb);
 var ck=document.getElementById('sfbc');function clk(){ck.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit'}).format(new Date())}clk();setInterval(clk,15000);
 new MutationObserver(function(){cells.forEach(function(c){if(c.k===2)c.el.textContent=target(c)})}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
/* --- canlı sayaç --- */
var lc=document.getElementById('lc');
if(lc){var T0=Date.parse('2026-08-17T00:00:00+03:00'),U={};lc.querySelectorAll('[data-u]').forEach(function(b){U[b.dataset.u]=b});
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
