/* Uygulamalar vitrini: tek telefon, kaydırdıkça sağ-sol-sağ merdiven gibi iner, uygulama değiştirir */
(function(){
var S=document.getElementById('apps');if(!S)return;
var run=S.querySelector('.ap-run'),pin=S.querySelector('.ap-pin'),ph=S.querySelector('.ap-ph'),A=[].slice.call(S.querySelectorAll('.ap-a')),TX=S.querySelectorAll('.ap-tx'),ST=S.querySelectorAll('.ap-st b'),gl=S.querySelector('.ap-glow'),pf=S.querySelector('.ap-pf'),pv=S.querySelector('.ap-vs'),pk=S.querySelector('.ap-hl'),cv=S.querySelector('.ap-fw'),cx=cv.getContext('2d'),IO=S.querySelector('.ap-in-o'),IL=S.querySelector('.ap-in-l'),IG=S.querySelector('.ap-in-g'),IN=S.querySelector('.ap-in-n b'),ID=S.querySelector('.ap-in-d'),IT=S.querySelector('.ap-in-t'),IC=S.querySelector('.ap-in-c'),ILL=IL?IL.getTotalLength():1,inI=false;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,GL=['#C2410C','#16a34a','#2F4FC9'];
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
function setStage(s){cur=s;sc=0;A.forEach(function(a,i){a.classList.toggle('on',i===s)});TX.forEach(function(t,i){t.classList.toggle('on',i===s)});ST.forEach(function(b,i){b.classList.toggle('on',i<=s)});gl.style.setProperty('--gc',GL[s]);slStop();if(A[s].classList.contains('ap-real'))slides(s);else scene(s,0);startTick();fx(s)}
var fxd=-1;function fx(s){if(inI&&s===0)return;[pf,pv,pk].forEach(function(e){e&&e.classList.remove('go')});fwEnd=0;P.length=0;if(!vis){fxd=-1;return}if(fxd===s)return;fxd=s;if(s===0)rematch();else if(s===1)party();else hola()}

/* havai fişek + PROFIT */
var P=[],fwEnd=0,fwOn=0;
function W0(){return pin.offsetWidth}
function fsz(){var d=Math.min(2,devicePixelRatio||1);cv.width=pin.offsetWidth*d;cv.height=pin.offsetHeight*d;cx.setTransform(d,0,0,d,0,0)}
function burst(x,y){var C=['#F5C451','#4ADE80','#ffffff','#ff8a65','#7dd3fc'],c=C[Math.floor(Math.random()*C.length)],n=46;for(var i=0;i<n;i++){var g=Math.PI*2*i/n,v=2.2+Math.random()*2.6;P.push({x:x,y:y,vx:Math.cos(g)*v,vy:Math.sin(g)*v,l:1,c:Math.random()<.25?'#fff':c})}}
var MODE=1,WD=['Hola','Bonjour','Ciao','Olá','Hallo','Merhaba','Hello','Salut','Gracias','Grazie'];
function fw(t){var W=pin.offsetWidth,H=pin.offsetHeight;cx.clearRect(0,0,W,H);
 if(t<fwEnd){if(MODE===1&&Math.random()<.08){var side=Math.random()<.5?.18:.82;burst(W*(side+(Math.random()-.5)*.24),H*(.14+Math.random()*.36))}
  else if(MODE===2&&Math.random()<(W<=820?.06:.11)){var mb=W<=820,sd=Math.random()<.5?(mb?.1:.16):(mb?.9:.84);P.push({t:'w',x:W*(sd+(Math.random()-.5)*(mb?.06:.18)),y:H*(mb?.5:.92),vx:(Math.random()-.5)*.3,vy:-(1.1+Math.random()*.9),l:1,c:Math.random()<.5?'#ffffff':'#9fc1ff',s:(W<=820?12:16)+Math.random()*(W<=820?6:14),w:WD[Math.floor(Math.random()*WD.length)]})}
  else if(MODE===0&&Math.random()<.05){spark(W*(Math.random()<.5?.2:.8),H*(.2+Math.random()*.3),18)}}
 for(var i=P.length-1;i>=0;i--){var p=P[i];
  if(p.t==='r'){p.r+=p.v;p.v*=.97;p.l-=.022;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=p.l;cx.strokeStyle=p.c;cx.lineWidth=4*p.l+1;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.stroke();continue}
  if(p.t==='w'){p.x+=p.vx;p.y+=p.vy;p.l-=.0055;if(p.l<=0||p.y<-20){P.splice(i,1);continue}cx.globalAlpha=Math.min(1,p.l*1.6);cx.fillStyle=p.c;cx.font='800 '+p.s.toFixed(0)+'px Inter,Arial,sans-serif';cx.textAlign='center';cx.fillText(p.w,p.x,p.y);continue}
  if(p.t==='b'){p.s+=.05;p.a+=p.va;p.x+=Math.sin(p.s)*1.2;p.y+=p.vy;if(p.y>pin.offsetHeight+40){P.splice(i,1);continue}cx.globalAlpha=1;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.scale(1,Math.abs(Math.cos(p.s*.7))*.8+.2);cx.fillStyle='#3d8b4f';cx.fillRect(-18,-9,36,18);cx.strokeStyle='#cfe8c8';cx.lineWidth=1.5;cx.strokeRect(-15,-6,30,12);cx.fillStyle='#cfe8c8';cx.font='800 10px Inter,Arial';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('$',0,0);cx.restore();continue}
  if(p.t==='s'){p.vx*=.94;p.vy=p.vy*.94+.06;var ox=p.x,oy=p.y;p.x+=p.vx;p.y+=p.vy;p.l-=.028;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=p.l;cx.strokeStyle=p.c;cx.lineWidth=2.4;cx.beginPath();cx.moveTo(ox-p.vx*2,oy-p.vy*2);cx.lineTo(p.x,p.y);cx.stroke();continue}
  p.vx*=.985;p.vy=p.vy*.985+.045;p.x+=p.vx;p.y+=p.vy;p.l-=.012;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=p.l;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,2.1,0,7);cx.fill()}
 cx.globalAlpha=1;if(P.length||t<fwEnd)requestAnimationFrame(fw);else fwOn=0}
function spark(x,y,n){var C=['#ff8a65','#C2410C','#ffffff','#F5C451'];for(var i=0;i<n;i++){var g=Math.random()*Math.PI*2,v=4+Math.random()*7;P.push({t:'s',x:x,y:y,vx:Math.cos(g)*v,vy:Math.sin(g)*v,l:1,c:C[Math.floor(Math.random()*C.length)]})}}
function go(){if(!fwOn){fwOn=1;requestAnimationFrame(fw)}}
function rematch(){restart(pv,'go');if(RM)return;MODE=0;fsz();var W=pin.offsetWidth,H=pin.offsetHeight;setTimeout(function(){if(cur!==0)return;var x=W/2,y=H*.2;P.push({t:'r',x:x,y:y,r:20,v:14,l:1,c:'#ff8a65'});P.push({t:'r',x:x,y:y,r:10,v:9,l:1,c:'#ffffff'});spark(x,y,60);go()},260);fwEnd=performance.now()+2400;go()}
function hola(){restart(pk,'go');if(RM)return;MODE=2;fsz();fwEnd=performance.now()+3200;go()}
function bills(n){var W=pin.offsetWidth;for(var i=0;i<n;i++)P.push({t:'b',x:Math.random()*W,y:-30-Math.random()*260,vx:0,vy:1.4+Math.random()*1.6,l:1,a:Math.random()*6,va:(Math.random()-.5)*.08,s:Math.random()*6})}
function party(){restart(pf,'go');if(RM)return;MODE=1;fsz();bills(W0()<=820?10:18);var W=pin.offsetWidth,H=pin.offsetHeight;burst(W*.2,H*.25);burst(W*.8,H*.22);fwEnd=performance.now()+2600;if(!fwOn){fwOn=1;requestAnimationFrame(fw)}}

/* telefonun yolu: sağ -> sol -> sağ, her geçişte bir basamak iner gibi zıplar */
function frame(){raf=0;var r=run.getBoundingClientRect(),H=innerHeight,W=innerWidth,mob=W<=820,p=clamp(-r.top/Math.max(1,r.height-H));
 var P0=clamp(p/.17),ip=RM?1:ss(0,.62,P0),ex=RM?1:ss(.66,1,P0);p=clamp((p-.17)/.83);
 if(IO){IG.style.opacity=.9;IC.setAttribute('width',(4+400*ip).toFixed(1));IN.textContent='+'+(25*ip).toFixed(1)+'%';
  var pt=(function(){var lo=0,hi=ILL,X=400*ip;for(var n=0;n<18;n++){var md=(lo+hi)/2;if(IL.getPointAtLength(md).x<X)lo=md;else hi=md}return IL.getPointAtLength(lo)})(),sv=IL.ownerSVGElement.getBoundingClientRect(),pr=pin.getBoundingClientRect();ID.style.transform='translate('+(sv.left-pr.left+(pt.x+4)/408*sv.width).toFixed(1)+'px,'+(sv.top-pr.top+pt.y/160*sv.height).toFixed(1)+'px)';ID.style.opacity=ip>.01?1:0;
  IT.style.opacity=ss(.5,.62,P0)*(1-ex);IO.style.opacity=(1-ex).toFixed(3);IO.style.transform='scale('+(1-.55*ex).toFixed(3)+')';IO.style.visibility=ex>=1?'hidden':'visible'}
 var was=inI;inI=ex<1;S.classList.toggle('ap-in',inI);if(was&&!inI&&cur>=0)fx(cur);
 var t=ss(.24,.40,p)+ss(.58,.74,p),f=t%1,k=1,X,by=0;
 if(mob){k=Math.min(1,(H*.5)/620);X=Math.min(70,W*.17);by=(70+620*k/2)-H/2}else{k=Math.min(1,(H*.84)/620);X=Math.min(250,(Math.min(W,1000)-44)/4)}
 var x=Math.cos(Math.PI*t)*X,dir=t<1?-1:1,hop=Math.sin(Math.PI*f),y=by+(RM?0:hop*(mob?26:46)),rot=RM?0:hop*7*dir;
 var ke=k*(.2+.8*ex);ph.style.opacity=ex.toFixed(3);ph.style.transform='translate('+x.toFixed(1)+'px,'+(y+(1-ex)*120).toFixed(1)+'px) rotate('+(rot+(1-ex)*-18).toFixed(2)+'deg) scale('+ke.toFixed(3)+')';
 gl.style.transform='translateX('+(x*.9).toFixed(0)+'px)';
 var s=t<.5?0:t<1.5?1:2;if(s!==cur)setStage(s)}
function req(){if(!raf)raf=requestAnimationFrame(frame)}
addEventListener('scroll',req,{passive:true});addEventListener('resize',function(){req();if(fwOn)fsz()});
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis){req();startTick();if(cur>=0)fx(cur);if(cur>=0&&A[cur].classList.contains('ap-real')&&!slT.length)slides(cur)}else{stopTick();clearLater();slStop();fxd=-1}}).observe(run);
frame();
})();
