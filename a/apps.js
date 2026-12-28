/* Uygulamalar vitrini: tek telefon, kaydırdıkça merdivenden iner gibi sağa sola düşer, her basamakta başka uygulama */
(function(){
var S=document.getElementById('apps');if(!S)return;
var run=S.querySelector('.ap-run'),pin=S.querySelector('.ap-pin'),ph=S.querySelector('.ap-ph'),A=[].slice.call(S.querySelectorAll('.ap-a')),TX=S.querySelectorAll('.ap-tx'),ST=S.querySelectorAll('.ap-st b'),gl=S.querySelector('.ap-glow'),pf=S.querySelector('.ap-pf'),pv=S.querySelector('.ap-vs'),pk=S.querySelector('.ap-hl'),cv=S.querySelector('.ap-fw'),cx=cv.getContext('2d'),IO=S.querySelector('.ap-in-o'),IC3=[].slice.call(S.querySelectorAll('.ap-ic')),inI=false;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,GL=['#C2410C','#16a34a','#2F4FC9','#f2664a','#c98a1b','#8b4fd1','#d9b400','#2a8fcc','#ffcf4a','#ff4f7b'],N=A.length,WR=[].slice.call(S.querySelectorAll('.ap-w')),PX=0,landed=-1,landT=0;
var cur=-1,vis=false,tick=null,TO=[],sc=0,raf=0;
function clamp(v){return v<0?0:v>1?1:v}
function ss(a,b,x){x=clamp((x-a)/(b-a));return x*x*(3-2*x)}
function later(f,ms){TO.push(setTimeout(f,ms))}
function clearLater(){TO.forEach(clearTimeout);TO=[]}
function count(el,a,b,ms,dec,pre,suf){if(!el)return;var t0=performance.now();(function st(t){var q=clamp((t-t0)/ms);q=1-Math.pow(1-q,3);el.textContent=(pre||'')+(a+(b-a)*q).toFixed(dec||0)+(suf||'');if(q<1)requestAnimationFrame(st)})(t0)}
function restart(el,c){el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}

/* her sahnenin canlı hareketleri */
var HOOK=[
 [function(a){var l=a.querySelector('[data-live]');l.textContent='6';a.querySelectorAll('.r-pin,.r-sheet').forEach(function(p){p.style.animation='none';void p.offsetWidth;p.style.animation=''});later(function(){l.textContent='7'},1700)},
  function(a){var A1=a.querySelector('[data-sa]'),B1=a.querySelector('[data-sb]'),o1=a.querySelector('[data-o1]'),o2=a.querySelector('[data-o2]'),ac=a.querySelector('[data-acc]');o1.classList.remove('y');o2.classList.remove('y');ac.classList.remove('pr');count(A1,0,21,1300);count(B1,0,17,1300);later(function(){o1.classList.add('y')},1400);later(function(){o2.classList.add('y')},1900);later(function(){ac.classList.add('pr')},2500)},
  function(a){var R={},pt=a.querySelector('[data-pt]'),up=a.querySelector('.r-up');a.querySelectorAll('.r-row').forEach(function(r){R[r.dataset.r]=r});function pos(o){Object.keys(o).forEach(function(k){R[k].style.top=(o[k]*54)+'px';R[k].querySelector('span').textContent=o[k]+1})}pos({mert:0,ece:1,me:2,can:3});pt.textContent='1490';up.classList.remove('go');later(function(){count(pt,1490,1548,900);restart(up,'go')},900);later(function(){pos({mert:0,me:1,ece:2,can:3})},1600)}],
 [function(a){var ln=a.querySelector('.b-ch .ln'),ch=a.querySelector('.b-ch'),al=a.parentNode.querySelector('.b-al'),L=ln.getTotalLength();ch.classList.remove('go');al.classList.remove('on');ln.style.transition='none';ln.style.strokeDasharray=L;ln.style.strokeDashoffset=L;void ln.offsetWidth;ln.style.transition='stroke-dashoffset 1.7s cubic-bezier(.4,0,.2,1)';ln.style.strokeDashoffset=0;ch.classList.add('go');count(a.querySelector('[data-big]'),0,25,1700,1,'+','%');later(function(){al.classList.add('on')},2100);later(function(){al.classList.remove('on')},3300)},
  function(){},function(){}],
 [function(a){var c=a.querySelector('.k-card'),y=a.querySelector('.k-act .y');c.classList.remove('fl');y.classList.remove('pr');later(function(){c.classList.add('fl')},1100);later(function(){y.classList.add('pr')},2300);later(function(){y.classList.remove('pr')},2700)},
  function(a){var o=a.querySelector('[data-ok]'),all=a.querySelectorAll('.k-op span'),xp=a.querySelector('.k-xp');all.forEach(function(s){s.classList.remove('ok','dim')});xp.classList.remove('go');later(function(){o.classList.add('ok');all.forEach(function(s){if(s!==o)s.classList.add('dim')});restart(xp,'go')},1300)},
  function(a){var st=a.querySelectorAll('.k-line span'),bg=a.querySelector('.k-bag');st.forEach(function(s){s.classList.remove('d')});bg.classList.remove('op');st.forEach(function(s,i){later(function(){s.classList.add('d')},150+i*380)});later(function(){bg.classList.add('op')},2500)}]
];
var TABMAP=[[0,2,3],[0,1,2],[0,1,2]];

function cap(ai,i){var t=TX[ai];if(!t)return;t.querySelectorAll('.ap-cap p').forEach(function(p,k){p.classList.toggle('on',k===i)});t.querySelectorAll('.ap-dots .apd').forEach(function(d,k){d.classList.toggle('on',k===i)})}
var slT=[];function slStop(){slT.forEach(clearTimeout);slT=[]}
function slides(ai){slStop();var a=A[ai],S=a.querySelectorAll('.ap-sl'),tp=a.querySelector('.ap-tap'),i=0;var op=a.querySelector('.ap-op');
 function show(k){S.forEach(function(s,n){s.classList.toggle('on',n===k);s.classList.toggle('out',n<k)});cap(ai,k);tp.classList.remove('go');var s=S[k];
  if(s.dataset.tx&&!RM){slT.push(setTimeout(function(){tp.style.left=s.dataset.tx+'%';tp.style.top=s.dataset.ty+'%';restart(tp,'go')},1700))}
  slT.push(setTimeout(function(){if(vis&&cur===ai)show((k+1)%S.length)},S[k].dataset.tx?2900:3300))}
 if(op&&!RM){S.forEach(function(s){s.classList.remove('on','out')});op.classList.remove('git','oyna');void op.offsetWidth;op.classList.add('oyna');slT.push(setTimeout(function(){op.classList.add('git');if(vis&&cur===ai)show(0)},2500));slT.push(setTimeout(function(){op.classList.remove('oyna','git')},3100))}else show(0)}
function scene(ai,si){if(A[ai].classList.contains('ap-real'))return;cap(ai,si);var a=A[ai],C=a.querySelectorAll('.ap-c'),T=a.querySelectorAll('.ap-tab>span');clearLater();C.forEach(function(c,i){c.classList.toggle('on',i===si);c.classList.toggle('out',i<si)});T.forEach(function(t,i){t.classList.toggle('on',i===TABMAP[ai][si])});if(!RM)HOOK[ai][si](C[si])}
function startTick(){stopTick();if(cur>=0&&A[cur].classList.contains('ap-real'))return;tick=setInterval(function(){if(!vis||cur<0)return;sc=(sc+1)%3;scene(cur,sc)},3600)}
function stopTick(){if(tick)clearInterval(tick);tick=null}
function setStage(s){cur=s;sc=0;landed=-1;A.forEach(function(a,i){a.classList.toggle('on',i===s)});TX.forEach(function(t,i){t.classList.toggle('on',i===s)});ST.forEach(function(b,i){b.classList.toggle('on',i<=s)});gl.style.setProperty('--gc',GL[s]);slStop();if(A[s].classList.contains('ap-real'))slides(s);else scene(s,0);startTick();fxStop()}
var fxd=-1,OP=[];function fxStop(){[pf,pv,pk].concat(WR).forEach(function(e){e&&e.classList.remove('go')});fwEnd=0;P.length=0;fxd=-1}
/* telefon yere değince o uygulamanın kendi açılışı oynar */
function fx(s){if(inI&&s===0)return;if(!vis){fxStop();return}if(fxd===s)return;fxStop();fxd=s;[rematch,party,hola,crash,objection,play,grade,fill,meow,hey][s]()}

/* havai fişek + PROFIT */
var P=[],fwEnd=0,fwOn=0;
function W0(){return pin.offsetWidth}
function fsz(){var d=Math.min(2,devicePixelRatio||1);cv.width=pin.offsetWidth*d;cv.height=pin.offsetHeight*d;cx.setTransform(d,0,0,d,0,0)}
function burst(x,y){var C=['#F5C451','#4ADE80','#ffffff','#ff8a65','#7dd3fc'],c=C[Math.floor(Math.random()*C.length)],n=46;for(var i=0;i<n;i++){var g=Math.PI*2*i/n,v=2.2+Math.random()*2.6;P.push({x:x,y:y,vx:Math.cos(g)*v,vy:Math.sin(g)*v,l:1,c:Math.random()<.25?'#fff':c})}}
var MODE=1,WD=['Hola','Bonjour','Ciao','Olá','Hallo','Merhaba','Hello','Salut','Gracias','Grazie'];
function fw(t){var W=pin.offsetWidth,H=pin.offsetHeight;cx.clearRect(0,0,W,H);
 if(t<fwEnd){if(MODE===1&&Math.random()<.08){var side=Math.random()<.5?.18:.82;burst(W*(side+(Math.random()-.5)*.24),H*(.14+Math.random()*.36))}
  else if(MODE===2&&Math.random()<(W<=820?.06:.11)){var mb=W<=820,sd=Math.random()<.5?(mb?.1:.16):(mb?.9:.84);P.push({t:'w',x:W*(sd+(Math.random()-.5)*(mb?.06:.18)),y:H*(mb?.5:.92),vx:(Math.random()-.5)*.3,vy:-(1.1+Math.random()*.9),l:1,c:Math.random()<.5?'#ffffff':'#9fc1ff',s:(W<=820?12:16)+Math.random()*(W<=820?6:14),w:WD[Math.floor(Math.random()*WD.length)]})}
  else if(MODE===5&&Math.random()<.13){var qs=Math.random()<.5?-1:1;P.push({t:'q',x:cxP()+qs*(phW()*.5+20+Math.random()*(W<=820?26:120)),y:H*(.5+Math.random()*.3),vy:-(1.3+Math.random()*1.1),l:1,s:Math.random()*6,n:Math.random()<.5,c:VC[Math.floor(Math.random()*4)]})}
  else if(MODE===7&&Math.random()<.4)P.push({t:'o',x:Math.random()*W,y:H*(.75+Math.random()*.25),vy:-(1.5+Math.random()*2.4),r:3+Math.random()*8,l:1,s:Math.random()*6,c:'#bfe7ff'})
  else if(MODE===9&&Math.random()<.14){var ws=Math.random()<.5?-1:1,wn=Math.random()<.55;P.push({t:'m',x:Math.max(34,Math.min(W-34,cxP()+ws*(phW()*.5+(W<=820?22:60)+Math.random()*(W<=820?10:90)))),y:H*(.35+Math.random()*.35),vy:-(1+Math.random()*1.1),r:W<=820?24:32,l:1,n:wn,c:wn?'#ff4f7b':'#ffffff'})}
  else if(MODE===6&&Math.random()<.09)sheet(W*Math.random(),-30,(Math.random()-.5)*2,1,'#ffe14a',1)
  else if(MODE===0&&Math.random()<.05){spark(W*(Math.random()<.5?.2:.8),H*(.2+Math.random()*.3),18)}}
 for(var i=P.length-1;i>=0;i--){var p=P[i];
  if(p.t==='r'){p.r+=p.v;p.v*=.97;p.l-=.022;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=p.l;cx.strokeStyle=p.c;cx.lineWidth=4*p.l+1;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.stroke();continue}
  if(p.t==='w'){p.x+=p.vx;p.y+=p.vy;p.l-=.0055;if(p.l<=0||p.y<-20){P.splice(i,1);continue}cx.globalAlpha=Math.min(1,p.l*1.6);cx.fillStyle=p.c;cx.font='800 '+p.s.toFixed(0)+'px Inter,Arial,sans-serif';cx.textAlign='center';cx.fillText(p.w,p.x,p.y);continue}
  if(p.t==='b'){p.s+=.05;p.a+=p.va;p.x+=Math.sin(p.s)*1.2;p.y+=p.vy;if(p.y>pin.offsetHeight+40){P.splice(i,1);continue}cx.globalAlpha=1;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.scale(1,Math.abs(Math.cos(p.s*.7))*.8+.2);cx.fillStyle='#3d8b4f';cx.fillRect(-18,-9,36,18);cx.strokeStyle='#cfe8c8';cx.lineWidth=1.5;cx.strokeRect(-15,-6,30,12);cx.fillStyle='#cfe8c8';cx.font='800 10px Inter,Arial';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('$',0,0);cx.restore();continue}
  if(p.t==='s'){p.vx*=.94;p.vy=p.vy*.94+.06;var ox=p.x,oy=p.y;p.x+=p.vx;p.y+=p.vy;p.l-=.028;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=p.l;cx.strokeStyle=p.c;cx.lineWidth=2.4;cx.beginPath();cx.moveTo(ox-p.vx*2,oy-p.vy*2);cx.lineTo(p.x,p.y);cx.stroke();continue}
  if(p.t==='c'){p.vy+=.34;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;if(p.y>pin.offsetHeight+60){P.splice(i,1);continue}cx.globalAlpha=1;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.beginPath();p.g.forEach(function(q,k){k?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])});cx.closePath();cx.fill();if(p.b){cx.strokeStyle='#2f5fc4';cx.lineWidth=3;cx.beginPath();cx.moveTo(p.g[0][0]*.7,p.g[0][1]*.7);cx.lineTo(p.g[1][0]*.7,p.g[1][1]*.7);cx.stroke()}cx.restore();continue}
  if(p.t==='k'){p.l-=.014;if(p.l<=0){P.splice(i,1);continue}var kq=Math.min(1,(1-p.l)*9);cx.globalAlpha=Math.min(1,p.l*1.6);cx.strokeStyle='#f8f4e8';cx.lineWidth=3;cx.lineJoin='miter';cx.beginPath();cx.moveTo(p.g[0][0],p.g[0][1]);for(var kk=1;kk<=Math.ceil(kq*(p.g.length-1));kk++)cx.lineTo(p.g[kk][0],p.g[kk][1]);cx.stroke();continue}
  if(p.t==='p'){p.s+=.06;p.vx*=.985;p.vy=p.vy<1.5?p.vy+.22:1.5;p.x+=p.vx+Math.sin(p.s)*1.3;p.y+=p.vy;p.a+=p.va;if(p.y>pin.offsetHeight+50){P.splice(i,1);continue}cx.globalAlpha=1;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.scale(1,Math.abs(Math.cos(p.s*.6))*.75+.25);cx.fillStyle='#ffffff';cx.fillRect(-15,-20,30,40);cx.fillStyle=p.c;cx.fillRect(-10,-13,20,4);cx.fillRect(-10,-5,20,4);if(p.n){cx.strokeStyle='#1e8a5a';cx.lineWidth=4;cx.beginPath();cx.moveTo(-7,8);cx.lineTo(-1,14);cx.lineTo(9,2);cx.stroke()}else cx.fillRect(-10,3,12,4);cx.restore();continue}
  if(p.t==='v'){p.r+=p.v;p.a+=p.va;p.l-=.0085;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=Math.min(1,p.l*1.8);cx.strokeStyle=p.c;cx.lineWidth=11;cx.lineCap='butt';for(var vk=0;vk<6;vk++){cx.beginPath();cx.arc(p.x,p.y,p.r,p.a+vk*1.0472,p.a+vk*1.0472+.72);cx.stroke()}continue}
  if(p.t==='f'){p.l-=.0062;if(p.l<=0){P.splice(i,1);continue}var fk=p.l>.35?ss(1,.55,p.l):ss(0,.35,p.l),fy=pin.offsetHeight*(1-.62*fk),fw0=pin.offsetWidth;[['#14527e',18,0],['#2a8fcc',0,2]].forEach(function(z){cx.globalAlpha=1;cx.fillStyle=z[0];cx.beginPath();cx.moveTo(0,pin.offsetHeight);for(var q=0;q<=30;q++)cx.lineTo(q/30*fw0,fy-z[1]+Math.sin(q*.55+p.l*42+z[2])*11);cx.lineTo(fw0,pin.offsetHeight);cx.fill()});continue}
  if(p.t==='o'){p.s+=.06;p.x+=Math.sin(p.s)*.8;p.y+=p.vy;p.l-=.008;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=Math.min(1,p.l*2);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();continue}
  if(p.t==='m'){p.y+=p.vy;p.l-=.0075;if(p.l<=0){P.splice(i,1);continue}var mk=Math.min(1,(1-p.l)*14);cx.globalAlpha=Math.min(1,p.l*2);cx.save();cx.translate(p.x,p.y);cx.scale(mk,mk);cx.fillStyle=p.c;cx.beginPath();cx.roundRect(-p.r,-15,p.r*2,30,15);cx.fill();if(p.n){cx.fillStyle='#fff';cx.beginPath();cx.moveTo(0,9);cx.bezierCurveTo(-16,-3,-8,-13,0,-5);cx.bezierCurveTo(8,-13,16,-3,0,9);cx.fill()}else{cx.fillStyle='#24102b';for(var md=-1;md<2;md++){cx.beginPath();cx.arc(md*10,0,3.4,0,7);cx.fill()}}cx.restore();continue}
  if(p.t==='q'){p.s+=.07;p.x+=Math.sin(p.s)*1.1;p.y+=p.vy;p.l-=.006;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=Math.min(1,p.l*1.8);cx.save();cx.translate(p.x,p.y);cx.rotate(Math.sin(p.s)*.22);cx.fillStyle=cx.strokeStyle=p.c;cx.lineWidth=4;cx.beginPath();cx.ellipse(-8,12,7,5,-.3,0,7);cx.fill();cx.beginPath();cx.moveTo(-2,12);cx.lineTo(-2,-14);if(p.n){cx.lineTo(16,-18);cx.lineTo(16,8);cx.stroke();cx.beginPath();cx.ellipse(10,8,7,5,-.3,0,7);cx.fill()}else{cx.lineTo(8,-6);cx.stroke()}cx.restore();continue}
  p.vx*=.985;p.vy=p.vy*.985+.045;p.x+=p.vx;p.y+=p.vy;p.l-=.012;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=p.l;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,2.1,0,7);cx.fill()}
 cx.globalAlpha=1;if(P.length||t<fwEnd)requestAnimationFrame(fw);else fwOn=0}
function spark(x,y,n){var C=['#ff8a65','#C2410C','#ffffff','#F5C451'];for(var i=0;i<n;i++){var g=Math.random()*Math.PI*2,v=4+Math.random()*7;P.push({t:'s',x:x,y:y,vx:Math.cos(g)*v,vy:Math.sin(g)*v,l:1,c:C[Math.floor(Math.random()*C.length)]})}}
function go(){if(!fwOn){fwOn=1;requestAnimationFrame(fw)}}
function rematch(){restart(pv,'go');if(RM)return;MODE=0;fsz();var W=pin.offsetWidth,H=pin.offsetHeight;setTimeout(function(){if(cur!==0)return;var x=cxP(),y=H*.2;P.push({t:'r',x:x,y:y,r:20,v:14,l:1,c:'#ff8a65'});P.push({t:'r',x:x,y:y,r:10,v:9,l:1,c:'#ffffff'});spark(x,y,60);go()},260);fwEnd=performance.now()+2400;go()}
function hola(){restart(pk,'go');if(RM)return;MODE=2;fsz();fwEnd=performance.now()+3200;go()}
var VC=['#ffc42e','#4fd18b','#5ab8f0','#ff9ac0'];
function cxP(){return pin.offsetWidth/2+PX}
function phW(){return pin.offsetWidth<=820?290*Math.min(1,(innerHeight*.5)/620):290*Math.min(1,(innerHeight*.84)/620)}
function topY(){return pin.offsetHeight*(pin.offsetWidth<=820?.16:.2)}
function sheet(x,y,vx,vy,c,n){P.push({t:'p',x:x,y:y,vx:vx,vy:vy,a:Math.random()*6,va:(Math.random()-.5)*.12,s:Math.random()*6,l:1,c:c,n:n})}
/* Krasho: ekran çatlar, porselen saçılır, harfler tek tek düşer */
function crash(){restart(WR[0],'go');if(RM)return;MODE=3;fsz();setTimeout(function(){if(cur!==3)return;var x=cxP(),y=topY(),m=pin.offsetWidth<=820,i,k;for(i=0;i<11;i++){var a=i/11*6.283+Math.random()*.3,L=[[x,y]],r=0;for(k=0;k<7;k++){r+=(m?16:30)+Math.random()*(m?16:34);a+=(Math.random()-.5)*.7;L.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}P.push({t:'k',l:1,g:L})}
 for(i=0;i<(m?26:46);i++){var n=3+Math.floor(Math.random()*3),g=[],R=(m?8:11)+Math.random()*(m?12:20);for(k=0;k<n;k++){var h=k/n*6.283+Math.random()*.6;g.push([Math.cos(h)*R,Math.sin(h)*R])}var w=Math.random()*6.283,v=3+Math.random()*9;P.push({t:'c',x:x,y:y,vx:Math.cos(w)*v*(m?.7:1.2),vy:Math.sin(w)*v-4,a:0,va:(Math.random()-.5)*.3,g:g,b:Math.random()<.4,c:Math.random()<.75?'#f8f4e8':'#ffc42e',l:1})}go()},330);fwEnd=performance.now()+1200;go()}
/* Verdikto: tokmak iner, salon sarsılır, dosyalar uçar */
function objection(){restart(WR[1],'go');if(RM)return;MODE=4;fsz();setTimeout(function(){if(cur!==4)return;var x=cxP(),y=topY(),m=pin.offsetWidth<=820;landT=performance.now();P.push({t:'r',x:x,y:y,r:20,v:15,l:1,c:'#ffcf3f'});P.push({t:'r',x:x,y:y,r:8,v:9,l:1,c:'#ffffff'});spark(x,y,30);for(var i=0;i<(m?16:30);i++){var a=-Math.PI*Math.random(),v=5+Math.random()*(m?6:10);sheet(x,y,Math.cos(a)*v*1.5,Math.sin(a)*v,'#c9ced8',0)}req();go()},470);fwEnd=performance.now()+1500;go()}
/* RecordIt: plak halkaları telefondan döne döne açılır, notalar yükselir */
function play(){restart(WR[2],'go');if(RM)return;MODE=5;fsz();var x=cxP(),y=pin.offsetHeight*.42,w=phW();for(var i=0;i<4;i++)P.push({t:'v',x:x,y:y,r:w*(.35+i*.14),v:1.5+i*.5,a:i,va:(i%2?-1:1)*(.03+i*.006),l:1,c:VC[i]});fwEnd=performance.now()+3000;go()}
/* Nottan: not kağıtları yağar, üstlerinde tik; A+ kırmızı kalemle çevrelenir */
function grade(){restart(WR[3],'go');if(RM)return;MODE=6;fsz();var W=pin.offsetWidth,n=W<=820?9:18;for(var i=0;i<n;i++)sheet(Math.random()*W,-30-Math.random()*320,0,1,'#ffe14a',1);fwEnd=performance.now()+2600;go()}
/* Brimm: ekranın dibinden su yükselir, sonra çekilir */
function fill(){restart(WR[4],'go');if(RM)return;MODE=7;fsz();P.push({t:'f',l:1});fwEnd=performance.now()+2300;go()}
/* Blindo: ışık söner, iki göz açılır, sonra ışık patlar */
function meow(){restart(WR[5],'go');if(RM)return;MODE=8;fsz();setTimeout(function(){if(cur!==8)return;var x=cxP(),y=topY();['#ffcf4a','#ffffff','#ff9f87'].forEach(function(c,i){P.push({t:'r',x:x,y:y,r:14+i*10,v:16-i*4,l:1,c:c})});spark(x,y,44);go()},1160)}
/* Wingo: yazıyor noktaları, sonra balonlar ve kalpler */
function hey(){restart(WR[6],'go');if(RM)return;MODE=9;fsz();setTimeout(function(){if(cur!==9)return;fwEnd=performance.now()+2300;go()},900)}
function bills(n){var W=pin.offsetWidth;for(var i=0;i<n;i++)P.push({t:'b',x:Math.random()*W,y:-30-Math.random()*260,vx:0,vy:1.4+Math.random()*1.6,l:1,a:Math.random()*6,va:(Math.random()-.5)*.08,s:Math.random()*6})}
function party(){restart(pf,'go');if(RM)return;MODE=1;fsz();bills(W0()<=820?10:18);var W=pin.offsetWidth,H=pin.offsetHeight;burst(W*.2,H*.25);burst(W*.8,H*.22);fwEnd=performance.now()+2600;if(!fwOn){fwOn=1;requestAnimationFrame(fw)}}

/* telefonun yolu: her uygulamada bir basamak aşağı düşer, sağdan sola soldan sağa. Ekran düşerken değişir, yere değince kendi açılışı oynar. */
var INT=.06,ME=!/[?&](ilk|kaydirak)/.test(location.search),SL=ME||/[?&]kaydirak/.test(location.search),HT=SL?.36:.23,sd=null,sx=null;
if(SL){S.classList.add(ME?'ap-mer':'ap-slide');sd=document.createElement('canvas');sd.className='ap-sd';sd.setAttribute('aria-hidden','true');pin.insertBefore(sd,pin.firstChild);sx=sd.getContext('2d')}
/* merdiven: sol, orta, sağ, orta, sol... her basamak dolu bir blok, telefon üstüne zıplaya zıplaya iner */
function col(j){return j%2?0:(j%4?-1:1)}
function stairs(lv,by0,sw,dy,press){var d=Math.min(2,devicePixelRatio||1),W=pin.offsetWidth,H=pin.offsetHeight,j;if(sd.width!==Math.round(W*d)||sd.height!==Math.round(H*d)){sd.width=Math.round(W*d);sd.height=Math.round(H*d)}sx.setTransform(d,0,0,d,0,0);sx.clearRect(0,0,W,H);
 for(j=0;j<=2*N-2;j++){var y=by0+(j-lv)*dy;if(y>H||y<-dy*2)continue;if(j===Math.round(lv))y+=press;var a=Math.ceil(j/2),x=W/2+col(j)*sw-sw/2,cap=Math.max(9,dy*.13);
  sx.fillStyle='#060a18';sx.fillRect(x-4,y-4,sw+8,dy+8);sx.fillStyle=GL[a];sx.fillRect(x,y+cap,sw,dy-cap);sx.fillStyle='#ffffff';sx.fillRect(x,y,sw,cap);
  if(j%2===0){sx.fillStyle=a===6||a===8?'#060a18':'#ffffff';sx.font='900 '+(dy*.5).toFixed(0)+'px Inter,Arial,sans-serif';sx.textAlign='center';sx.textBaseline='middle';sx.fillText(a+1,x+sw/2,y+cap+(dy-cap)*.54)}}}
/* kıvrılarak inen kaydırak: telefon üstünde kayar, kaydırak altından akar */
function track(t,cy,X,V,w){var d=Math.min(2,devicePixelRatio||1),W=pin.offsetWidth,H=pin.offsetHeight,i,q;if(sd.width!==Math.round(W*d)||sd.height!==Math.round(H*d)){sd.width=Math.round(W*d);sd.height=Math.round(H*d)}sx.setTransform(d,0,0,d,0,0);sx.clearRect(0,0,W,H);
 var a=Math.max(-.02,t-1),b=Math.min(N-.98,t+1),px=function(q){return W/2+Math.cos(Math.PI*q)*X},py=function(q){return cy+(q-t)*V};
 function line(f,g,lw,c,cap){if(g<=f)return;sx.lineWidth=lw;sx.strokeStyle=c;sx.lineCap=cap||'butt';sx.lineJoin='round';sx.beginPath();for(q=f;q<g;q+=.012)sx.lineTo(px(q),py(q));sx.lineTo(px(g),py(g));sx.stroke()}
 line(a,b,w+26,'#060a18','round');line(a,b,w+14,'#ffffff','round');
 for(i=Math.max(0,Math.floor(a));i<N;i++){var f=Math.max(a,i-.5),g=Math.min(b,i+.503);if(f<g)line(f,g,w,GL[i],i===0||i===N-1?'round':'butt')}
 for(q=Math.ceil(a/.07)*.07;q<b;q+=.07)line(q,Math.min(b,q+.026),w*.1,'#ffffff','round')}
function spot(n,mob,W){ /* girişte simgelerin dizilişi */
 if(mob){var rw=n<3?0:n<7?1:2,cl=rw===1?n-4.5:rw===0?n-1:n-8;return [cl*Math.min(92,(W-16)/4),(rw-1)*122]}
 var g=Math.min(148,(Math.min(W,1160)-30)/N);return [(n-(N-1)/2)*g,0]}
function frame(){raf=0;var r=run.getBoundingClientRect(),H=innerHeight,W=innerWidth,mob=W<=820,p=clamp(-r.top/Math.max(1,r.height-H));
 var P0=clamp(p/INT),ip=RM?1:ss(0,.62,P0),ex=RM?1:ss(.7,1,P0);p=clamp((p-INT)/(1-INT));
 if(IO){IC3.forEach(function(el,n){var d=ss(n*.045,n*.045+.2,P0),pop=Math.sin(Math.min(1,d)*Math.PI)*.18,q=spot(n,mob,W),s0=mob?.9:.64;
   var Xp=mob?Math.min(70,W*.17):Math.min(250,(Math.min(W,1000)-44)/4),Yp=mob?(70+620*Math.min(1,(H*.5)/620)/2)-H/2:0,tx=q[0]*(1-ex)+Xp*ex,ty=(1-d)*-(H*.7)+q[1]*(1-ex)+ex*Yp,sc=(s0+pop*(1-ex))*(1-.75*ex);el.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+sc.toFixed(3)+') rotate('+((1-d)*(n-(N-1)/2)*-9).toFixed(1)+'deg)';el.style.opacity=((d>0?1:0)*(1-(SL?Math.min(1,ex*3):ex))).toFixed(3)});
  IO.style.visibility=ex>=1?'hidden':'visible';IO.classList.toggle('lb',P0>.6&&ex<.2)}
 inI=ex<1;S.classList.toggle('ap-in',inI);
 var u=p*N,t=0,g=0,i;for(i=1;i<N;i++){t+=ss(i-HT,i+HT,u);if(u>i+HT)g=i}
 var f=t%1,fall=f>.0005,k=1,X,by=0;
 if(mob){k=Math.min(1,(H*.5)/620);X=Math.min(70,W*.17);by=(70+620*k/2)-H/2}else{k=Math.min(1,(H*.84)/620);X=Math.min(250,(Math.min(W,1000)-44)/4)}
 var s=Math.min(N-1,Math.floor(t+.5)),x=Math.cos(Math.PI*t)*X,dir=Math.floor(t)%2?1:-1,A1=mob?12:30,hop=Math.sin(Math.PI*f),y=0,rot=0;
 if(!RM){if(fall){var q=clamp((f-.12)/.88);y=-A1-Math.sin(Math.PI*Math.min(1,f/.45))*(mob?16:34)*(f<.45?1:0)+2*A1*q*q;rot=hop*13*dir}
  else{var lo=g===0?0:g+HT,hi=g===N-1?N:g+1-HT,m=clamp((u-lo)/(hi-lo));y=g===0?-A1*m:g===N-1?A1*(1-m):A1-2*A1*m}}
 var lv=0,sw3=0,dy3=0,bt3=0;if(ME){k*=mob?.74:.64;sw3=mob?W/3-3:Math.min(230,(Math.min(W,1000)-44)/4);dy3=H*(mob?.15:.2);bt3=mob?92+620*k:H*.74;by=bt3-310*k-H/2;X=sw3;lv=2*t;var j3=Math.min(2*N-3,Math.floor(lv)),g3=RM?lv-j3:clamp((lv-j3-.1)/.8),xa=col(j3),xb=col(j3+1);x=(xa+(xb-xa)*g3)*sw3;y=(j3+(RM?g3:g3*(2.9*g3-1.9))-lv)*dy3-(RM?0:(1-ex)*(1-ex)*H*1.15);rot=RM||ex<1?0:Math.sin(Math.PI*g3)*(xb-xa)*11}
 else if(SL){if(mob){k*=.86;by=(70+620*k/2)-H/2}var V=H*(mob?.92:1.5),sw=mob?Math.min(W*.21,90):X,kk=RM?1:ex,off2=RM?0:Math.sin(Math.PI*f)*(mob?26:70);X=sw;x=Math.cos(Math.PI*t)*X;y=off2-(1-kk)*(1-kk)*H*1.15;rot=RM?0:Math.atan(Math.PI*X*Math.sin(Math.PI*t)/V)*57.3*(mob?.72:.85)*(ex<1?0:1)}
 if(s!==cur)setStage(s);
 if(!fall&&!inI&&vis&&landed!==s){landed=s;PX=x;S.style.setProperty('--wx',(mob?0:x*.8).toFixed(0)+'px');if(ME||(SL?!s:(s||fxd<0)))landT=performance.now();fx(s)}
 var sy=1,bt=(performance.now()-landT)/1000;if(!RM&&landT&&bt<.7){var e=Math.exp(-6*bt);y-=Math.abs(Math.sin(bt*11))*e*(mob?14:24);sy=1-.045*e*Math.cos(bt*22);req()}
 y+=by;var ke=k*(.2+.8*ex);if(SL){if(ME)stairs(lv,bt3+(RM?0:(1-ex)*(1-ex)*H*.7),sw3,dy3,landT&&bt<.7?Math.sin(bt*16)*Math.exp(-6*bt)*(mob?9:14):0);else track(t,H/2+y+(1-ex)*(1-ex)*H*1.15*(RM?0:1),X,H*(mob?.92:1.5),290*k*(mob?1.02:.62));sd.style.opacity=ex>.02?1:0;ph.style.opacity=1;ph.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+rot.toFixed(2)+'deg) scale('+k.toFixed(3)+','+(k*sy).toFixed(3)+')'}else{ph.style.opacity=ex.toFixed(3)}if(!SL)ph.style.transform='translate('+x.toFixed(1)+'px,'+(y+(1-ex)*120).toFixed(1)+'px) rotate('+(rot+(1-ex)*-18).toFixed(2)+'deg) scale('+ke.toFixed(3)+','+(ke*sy).toFixed(3)+')';
 gl.style.transform='translateX('+(x*.9).toFixed(0)+'px)'}
function req(){if(!raf)raf=requestAnimationFrame(frame)}
addEventListener('scroll',req,{passive:true});addEventListener('resize',function(){req();if(fwOn)fsz()});
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis){landed=-1;req();startTick();if(cur>=0&&A[cur].classList.contains('ap-real')&&!slT.length)slides(cur)}else{stopTick();clearLater();slStop();fxStop()}}).observe(run);
frame();
})();

/* mıknatıs düğme: imlece ya da parmağa doğru esner, bırakınca yaylanıp yerine döner */
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var y=null;function birak(){if(y){y.style.transition='translate .4s cubic-bezier(.2,1.7,.4,1)';y.style.translate='';y=null}}
function cek(e){var b=e.target.closest&&e.target.closest('.cta,.ghost,.ln-go,.bpass');if(b!==y){birak();y=b}if(!y)return;var r=y.getBoundingClientRect(),k=function(a,w){return Math.max(-1,Math.min(1,a/w*2))};y.style.transition='translate .09s linear';y.style.translate=k(e.clientX-r.left-r.width/2,r.width)*10+'px '+k(e.clientY-r.top-r.height/2,r.height)*7+'px'}
addEventListener('pointermove',cek,{passive:true});addEventListener('pointerdown',cek,{passive:true});addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')birak()});addEventListener('pointercancel',birak);document.addEventListener('pointerleave',birak)})();
