/* Biyografi: pota + kariyer durakları, canlı sayaç; uçuş göstergesi */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* --- kalkış tablosu (split-flap) + ses + biniş kartı --- */
var sb=document.getElementById('sfb');
if(sb){var R=[['01','ANADOLU EFES','DONE','d'],['02','YKS','DONE','d'],['03','DEU-SUNY IZMIR','NOW','n'],['04','BEVIBOME.COM','LIVE','l'],['05','RUZGARUYSAL.ME','LIVE','l'],['06','25 CERTIFICATES','DONE','d'],['07','ROVANS APP','BUILD','b'],['08','RUZGAR PANEL','BUILD','b'],['09','KROMA APP','BUILD','b'],['10','ALBANY, NY','NEXT','x']],
 RT={DONE:'BITTI',NOW:'SIMDI',NEXT:'SIRADA',LIVE:'CANLI',BUILD:'YAPIMDA'},DT={'25 CERTIFICATES':'25 SERTIFIKA'},W=[2,15,7],AB='ABCDEFGHIJKLMNOPRSTUVYZ0123456789-.',rows=document.getElementById('sfbr'),cells=[];
 function tr(){return (document.documentElement.lang||'en').slice(0,2)==='tr'}
 R.forEach(function(r){var row=document.createElement('div');row.className='sfb-r '+r[3];[0,1,2].forEach(function(k){var g=document.createElement('div');g.className='sfb-g g'+k;for(var n=0;n<W[k];n++){var c=document.createElement('i');c.textContent=' ';g.appendChild(c);cells.push({el:c,row:r,k:k,n:n})}row.appendChild(g)});rows.appendChild(row)});
 function target(c){var t=c.k===2?(tr()?RT[c.row[2]]:c.row[2]):c.k===1&&tr()&&DT[c.row[1]]?DT[c.row[1]]:c.row[c.k];return (t[c.n]||' ').toUpperCase()}
 /* ses: Web Audio ile kısa mekanik tık; tarayıcı izni için ilk dokunuşta açılır */
 var AC=null,snd=false,lastT=0,bt=document.getElementById('sfbs');
 function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
 function tick(){if(!snd||!AC||AC.state!=='running')return;var t=AC.currentTime;if(t-lastT<.018)return;lastT=t;var len=.022,buf=AC.createBuffer(1,Math.floor(AC.sampleRate*len),AC.sampleRate),d=buf.getChannelData(0);for(var q=0;q<d.length;q++){d[q]=(Math.random()*2-1)*Math.pow(1-q/d.length,6)}
  var src=AC.createBufferSource();src.buffer=buf;var f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1800+Math.random()*1400;f.Q.value=1.4;var g=AC.createGain();g.gain.value=.22;src.connect(f);f.connect(g);g.connect(AC.destination);src.start(t)}
 function setSnd(v){snd=v;bt.classList.toggle('on',v);bt.dataset.en=v?'SOUND OFF':'SOUND ON';bt.dataset.tr=v?'SES KAPAT':'SES AÇ';bt.textContent=tr()?bt.dataset.tr:bt.dataset.en}
 bt.addEventListener('click',function(e){e.preventDefault();if(!snd){ac();setSnd(true);run()}else setSnd(false)});
 ['pointerdown','keydown'].forEach(function(ev){addEventListener(ev,function(){if(!AC){ac();if(!snd)setSnd(true)}},{once:true,passive:true})});
 function flip(c,ch){c.el.classList.remove('f');void c.el.offsetWidth;c.el.classList.add('f');c.el.textContent=ch;tick()}
 var runId=0;function run(){var my=++runId;sb.classList.remove('done');var last=0;cells.forEach(function(c){var tg=target(c);if(RM){c.el.textContent=tg;return}var ri=R.indexOf(c.row),steps=4+Math.floor(Math.random()*6),k=0,st=ri*220+c.n*24;last=Math.max(last,st+steps*70);
  setTimeout(function tk(){if(my!==runId)return;if(k<steps&&tg!==' '){flip(c,AB[Math.floor(Math.random()*AB.length)]);k++;setTimeout(tk,70)}else{flip(c,tg)}},st)});setTimeout(function(){if(my===runId)sb.classList.add('done')},last+400)}
 new IntersectionObserver(function(es){if(es[0].isIntersecting)run()},{threshold:.45}).observe(sb);
 var ck=document.getElementById('sfbc');function dt(){var d=new Date(),M=tr()?['OCA','ŞUB','MAR','NİS','MAY','HAZ','TEM','AĞU','EYL','EKİ','KAS','ARA']:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',day:'2-digit',month:'numeric',year:'numeric'}).formatToParts(d),o={};p.forEach(function(x){o[x.type]=x.value});ck.textContent=o.day+' '+M[+o.month-1]+' '+o.year}dt();setInterval(dt,60000);
 new MutationObserver(function(){dt();setSnd(snd);cells.forEach(function(c){if(c.k!==0)c.el.textContent=target(c)})}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 /* biniş kartı barkodu */
 var bc=document.getElementById('bpbc');if(bc){var y=4,o='',seed=19;while(y<116){seed=(seed*9301+49297)%233280;var hgt=1+Math.floor(seed/233280*4);o+='<rect x="4" y="'+y+'" width="52" height="'+hgt+'"/>';y+=hgt+1+((seed>>3)%3)}bc.innerHTML=o}}
/* --- canlı sayaç --- */
var lc=document.getElementById('lc');
if(lc){var T0=Date.parse('2026-08-17T00:00:00+03:00'),U={};lc.querySelectorAll('[data-u]').forEach(function(b){U[b.dataset.u]=b});
 function z(n){return n<10?'0'+n:''+n}
 function tk(){var s=Math.max(0,Math.floor((Date.now()-T0)/1000));U.d.textContent=Math.floor(s/86400);U.h.textContent=z(Math.floor(s%86400/3600));U.m.textContent=z(Math.floor(s%3600/60));var nv=z(s%60);if(U.s.textContent!==nv){U.s.textContent=nv;if(!RM){U.s.classList.remove('tk');void U.s.offsetWidth;U.s.classList.add('tk')}}}
 tk();setInterval(tk,1000)}
/* --- uçuş göstergesi --- */
var f=document.getElementById('flt'),sky=document.getElementById('sky'),hu=document.getElementById('fhud');
if(f&&sky&&hu){var CT=['İstanbul','Atlanta','Miami','New York'],TZ=['Europe/Istanbul','America/New_York','America/New_York','America/New_York'],LEG=[0,9247,10206,11963],
 fc=document.getElementById('fhc'),ft=document.getElementById('fht'),fd=document.getElementById('fhd'),lk=-1,pq=0,fs=f.querySelector('.flt-s'),win=f.querySelector('.win'),ST=[];
 var sl=document.createElement('i');sl.className='strobe';win&&win.appendChild(sl);
 function stamp(k){if(ST[k]||RM&&false)return;var cap=f.querySelectorAll('#ft2 .fx b')[k],d=document.createElement('div');d.className='pstamp k'+k+' s'+(k%2?'r':'l');d.style.setProperty('--r',(k%2?8:-8)+(Math.random()*6-3)+'deg');d.style.top=(18+((k-1)%2)*0+(k>2?36:0))+'%';
  d.innerHTML='<small>'+((document.documentElement.lang||'en').slice(0,2)==='tr'?'VARIŞ':'ARRIVED')+'</small><b></b><em>BEVIBOME · RU</em>';d.querySelector('b').textContent=cap?cap.textContent:CT[k];ST.forEach(function(x){x&&x.classList.remove('last')});d.classList.add('last');fs.appendChild(d);ST[k]=d;if(!RM){win.classList.remove('thud');void win.offsetWidth;win.classList.add('thud')}}
 function unstamp(k){for(var n=k+1;n<ST.length;n++){if(ST[n]){ST[n].remove();ST[n]=null}}if(ST[k])ST[k].classList.add('last')}
 function tm(z){try{return new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'}).format(new Date())}catch(e){return '--:--'}}
 function up(){var r=f.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var q=parseFloat(sky.style.getPropertyValue('--q'))||0,k=Math.max(0,Math.min(3,+sky.dataset.k||0));
  var u=q*3,km=u<1?LEG[1]*u:u<2?LEG[1]+(LEG[2]-LEG[1])*(u-1):LEG[2]+(LEG[3]-LEG[2])*Math.min(1,u-2);fd.textContent=Math.round(km).toLocaleString('en-US');
  if(k!==lk){if(lk>=0&&k>lk&&q>.02)stamp(k);if(k<lk)unstamp(k);lk=k;fc.textContent=CT[k];ft.textContent=tm(TZ[k]);hu.classList.remove('pop');void hu.offsetWidth;hu.classList.add('pop')}
  var dq=Math.abs(q-pq);pq=q;win.classList.toggle('turb',dq>.0015&&q>.02&&q<.98)
  hu.classList.toggle('belt',q<.04||q>.985);hu.classList.toggle('show',-r.top>innerHeight*.15)}
 (function lp(){up();requestAnimationFrame(lp)})();setInterval(function(){if(lk>=0)ft.textContent=tm(TZ[lk])},20000)}
})();
