// Each project has a seat in one stadium. Moving between URLs keeps the same camera and GPU context.
(()=>{
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)],body=document.body;
const canvas=$('#bowl'),fx=$('#shine'),ctx=fx.getContext('2d'),map=$('#map'),doors=all('.door'),pins=all('.pin'),arrival=$('.arrival');
const places=[[-56,-48],[-20,-54],[20,-54],[56,-48],[82,0],[56,48],[20,54],[-20,54],[-56,48],[-82,0]];
const rooms=doors.map((e,i)=>({room:e.querySelector('strong').textContent,title:e.querySelector('small').textContent,year:e.dataset.year,url:e.href,
   yaw:Math.atan2(-places[i][0],places[i][1]),r:Math.hypot(...places[i])}));
const quiet=matchMedia('(prefers-reduced-motion:reduce)'),clamp=n=>Math.min(1,Math.max(n,0)),mix=(a,b,t)=>a+(b-a)*t,
  ease=t=>clamp(t)**2*(3-2*clamp(t)),part=(t,a,b)=>ease((t-a)/(b-a)),rad=Math.PI/180;
const blend=(a,b,t)=>a.map((n,j)=>mix(n,b[j],t)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
let chapter=null;
let here=+body.dataset.room,board,stadium,w,h,ratio,narrow,head,deck,ledge,pageWidth,extent,read=0,
    raf=0,last=0,clock=0,busy=false,paused=quiet.matches,anim,air=0,roof=0,goal=0,px=0,py=0;
const moving=()=>!paused&&!document.hidden&&!map.open;
const nonPrimary=e=>e.button>0||e.altKey||e.shiftKey||e.metaKey||e.ctrlKey;
function request(){if(!raf&&stadium)raf=requestAnimationFrame(draw)}
function measure(){
 const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;
 if(!w||!h)return;
 narrow=matchMedia('(max-width:850px),(max-aspect-ratio:11/10)').matches&&!(h<=580&&w>h);
 ratio=Math.min(1.7,devicePixelRatio||1,Math.sqrt(2290000/(w*h)));
 for(const c of [canvas,fx]){
   if(c.width!==Math.round(w*ratio)||c.height!==Math.round(h*ratio)){c.width=Math.round(w*ratio);c.height=Math.round(h*ratio)}
 }
 ctx.setTransform(ratio,0,0,ratio,0,0);
 head=$('.mast').offsetHeight;deck=$('.sill').offsetHeight;
 pageWidth=$('main').offsetWidth;ledge=parseFloat(getComputedStyle($('.binding')).top);
 extent=Math.max(1,parseFloat(getComputedStyle($('main')).marginTop)-ledge);
 document.documentElement.style.setProperty('--actual',deck+'px');
 onScroll()
}
function onScroll(){
 if(busy||map.open)return;
 const t=clamp(scrollY/extent);
 read=quiet.matches?(t>.48?1:0):ease(t);
 body.style.setProperty('--show',1-part(t,0,.25));
 body.style.setProperty('--window',part(t,.74,1));
 body.classList.toggle('reading',t>.46);
 body.classList.toggle('docked',t>.995);
 $('.words').inert=t>.27;
 chapter=null;
 if(t>.93){
   const sections=all('article .content h2');
   for(let n=0;n<sections.length;n++){
     if(sections[n].getBoundingClientRect().top>ledge+72+(h-ledge)*.22)break;
     chapter={name:sections[n].textContent.trim(),n:n+1,count:sections.length}
   }
 }
 request()
}
const roomPos=(i=here)=>{
 const dest=rooms[i],r=dest.r;
 const fieldWidth=read&&!narrow?w-pageWidth:w,cut=mix(w,fieldWidth,read);
 const top=mix(head+6,narrow?head*.93:head+20,read);
 const bottom=mix(h-deck-5,narrow?ledge-4:h*.88,read);
 const center=mix(top,bottom,narrow?.663:.65),mid=cut*.5;
 const eye=mix(narrow?42:39,narrow?43:50,read),dz=mix(eye,eye+4,Math.abs(Math.sin(dest.yaw))),
   radius=r*.98+1,d=Math.hypot(radius,dz),el=Math.atan2(dz,radius),sn=Math.sin(el),cs=Math.cos(el);
 const R=r*.76,sy=narrow?1.08:1,peak=17+31.2*sy;
 const fHeight=(center-top)*(d+R*cs-peak*sn)/(R*sn+peak*cs);
 const f=Math.min(fHeight,cut*d/(narrow?79:read&&cut<720?99:106));
 const half=Math.min(1.15,Math.max(.69,(cut*(narrow?.9:.53))*(d+R*cs-33*sn)/(f*80)));
 const cylinder=dest.yaw+px*.018;
 // Angle, elevation, distance, lens, center, scoreboard bearing, radius and size.
 return [cylinder,el+py*.009,d,f,mid,center,dest.yaw,R,half,sy,1]
}
function high(i=here){
 const l=narrow?0:read*pageWidth,x=(w-l)*.5,mid=narrow?mix((head+h-deck)/2,(head+ledge)/2,read):mix((head+h-deck)/2,h*.5,read);
 const avail=narrow?mix(h-deck-head,ledge-head,read):mix(h-deck-head,h-head*2,read);
 const d=150,span=Math.max(126,(w-l)*66/avail);
 return [0,Math.PI*.5,d,d*(w-l)/span,x,mid,rooms[i].yaw,rooms[i].r,1,0,1]
}
function atlas(full=false){
 const offset=full?.5:narrow?.5:.701,cy=full?.5:narrow?.226:.51;
 const span=full?Math.max(243,194*w/h):narrow?Math.max(258,155*w/(h*.36)):Math.max(409,204*w/h);
 return [-6*rad,(narrow?65:58)*rad,470,w*470/span,w*offset,h*cy,0,55,1,0,0]
}
function interpolate(a,b,k){
 const c=blend(a,b,k);
 for(const j of [0,6])c[j]=a[j]+wrap(b[j]-a[j])*k;
 return c
}
function shot(){
 const a=interpolate(roomPos(),high(),roof);
 return interpolate(a,atlas(),air)
}
function project(camera,i){
 const [yaw,el,d,f,u,v,angle,R,sx,sy,ink]=camera;
 const score={c:Math.cos(angle),s:Math.sin(angle),radius:R,width:sx,height:sy};
 const c={x:0,y:0,z:0,d,w,h,c:Math.cos(yaw),s:Math.sin(yaw),ce:Math.cos(el),se:Math.sin(el),u,v,f,score,ink,ribbon:clock*.037};
 board.label(i,busy||i!==here?null:chapter);
 if(ink>.001)board.paint(i,clock,roof);
 stadium.draw(c);
 ctx.clearRect(0,0,w,h);
 const P=stadium.project;
 ctx.save();ctx.globalCompositeOperation='lighter';
 function glow(x,y,size,power){
   if(x<-size||x>w+size||y<-size||y>h+size||size<1)return;
   const g=ctx.createRadialGradient(x,y,0,x,y,size);
   g.addColorStop(0,'#effbffe4');g.addColorStop(.19,'#c6e5ff85');g.addColorStop(.45,'#9ecfff36');g.addColorStop(1,'#9ecfff00');
   ctx.globalAlpha=clamp(power);ctx.fillStyle=g;ctx.fillRect(x-size,y-size,2*size,2*size);
   ctx.save();ctx.translate(x,y);ctx.scale(2,.045);ctx.translate(-x,-y);ctx.fillRect(x-size,y-size,2*size,2*size);ctx.restore()
 }
 for(const [x,y,z,s] of stadium.lights){
   const [X,Y,k,D]=P(x,y,z);
   if(D<Math.max(2,d*.46-32)||k>35)continue;
   if(sy>.1&&Math.abs(X-u)<f*(43*sx)/(d+R*c.ce-41*c.se)&&D>d)continue;
   const intensity=clamp(.23+.74*s*(y-c.c*c.ce*d)/D+.4*c.se);
   glow(X,Y,Math.min(w*.24,k*27),.78*intensity)
 }
 if(sy>.1)for(const j of [-35,-24,24,35]){
   const [X,Y,k]=P(j*sx*score.c+score.s*R,j*sx*score.s-score.c*R,17+29.55*sy);
   glow(X,Y,k*14,sy*.67)
 }
 ctx.restore();
 if(i===2&&ink>.02){
   const path=window.flightArc(clock).map(p=>P(...p)),tip=path.at(-1);
   ctx.save();ctx.globalAlpha=ink;ctx.lineCap='round';
   ctx.beginPath();for(const p of path)ctx.lineTo(p[0],p[1]);
   ctx.lineWidth=Math.max(1.8,tip[2]*.5);ctx.strokeStyle='#ffd558';ctx.shadowBlur=10;ctx.shadowColor='#ffac18';ctx.stroke();
   ctx.beginPath();ctx.ellipse(tip[0],tip[1],tip[2]*1.4,tip[2]*.83,Math.atan2(tip[1]-path.at(-3)[1],tip[0]-path.at(-3)[0]),0,Math.PI*2);
   ctx.fillStyle='#682d15';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();ctx.restore()
 }
 if(map.open){
   for(let j=0;j<pins.length;j++){
     const [x,y]=P(...places[j],20);
     pins[j].style.cssText='left:'+x+'px;top:'+y+'px;opacity:'+part(air,.65,1)
   }
   map.classList.add('mapped')
 }
}
function draw(now){
 raf=0;
 if(document.hidden)return;
 const delta=last?Math.max(0,now-last):0;
 if(last&&delta<40&&moving()&&!anim){request();return}
 last=now;
 if(moving()&&!busy)clock+=Math.min(110,delta)*.001;
 if(anim){
    const a=anim,t=clamp((now-a.start)/a.duration);
    a.paint(t);
    if(t>=1&&a===anim){anim=null;a.finish()}
 }else{
    project(shot(),here)
 }
 if(anim||moving())request()
}
function tween(ms,paint,finish=()=>{}){
 if(!stadium||quiet.matches){anim=null;paint(1);finish();return}
 anim={start:performance.now(),duration:ms,paint,finish};request()
}
const cam=$('.camera'),motion=$('.motion');
function sync(){
 motion.classList.toggle('off',paused);
 motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');
 body.classList.toggle('overhead',!!goal);cam.setAttribute('aria-pressed',String(!!goal));cam.querySelector('span').textContent=goal?'Suite view':'Overhead';
 cam.setAttribute('aria-label',goal?'Return to suite view':'See the field from overhead')
}
motion.onclick=()=>{paused=!paused;sync();last=0;request()};
cam.onclick=()=>{
 if(busy||map.open)return;
 goal=1-goal;sync();const from=roof;
 tween(790,t=>{roof=mix(from,goal,ease(t));if(stadium)project(shot(),here)})
};
sync();
function highlight(n){for(const el of [...pins,...doors])el.classList.toggle('active',+el.dataset.to===n)}
for(const el of [...doors,...pins]){
 for(const ev of ['focus','pointerenter'])el.addEventListener(ev,()=>highlight(+el.dataset.to));
 el.addEventListener('pointerleave',()=>highlight(here))
}
function showMap(){
 if(map.open||busy)return;
 map.showModal();body.classList.add('map-active');
 const current=doors[here];
 current.focus({preventScroll:true});current.scrollIntoView({block:'nearest',behavior:'instant'});highlight(here);
 const from=air;
 tween(740,t=>{air=mix(from,1,ease(t));if(stadium)project(shot(),here)})
}
let goTop=false;
function hideMap(){
 if(!map.open)return;
 map.close();body.classList.remove('map-active');
 if(goTop){scrollTo({top:0,behavior:'instant'});goTop=false}
 onScroll();const from=air;
 tween(870,t=>{air=mix(from,0,ease(t));if(stadium)project(shot(),here)});
 $('.open-map').focus({preventScroll:true})
}
function dismiss(e){
 e?.preventDefault();
 if(history.state?.mapOpen)history.back();
 else {history.replaceState(null,'',location.pathname+location.search);hideMap()}
}
map.oncancel=dismiss;map.querySelector('.exit').onclick=dismiss;
function routeHash(){if(location.hash==='#map')showMap();else hideMap()}
const dependencies=new Map();
function script(url){
 if(!dependencies.has(url))dependencies.set(url,new Promise((resolve,reject)=>{
   const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=reject;document.head.append(s)
 }));
 return dependencies.get(url)
}
async function renderArticle(){
 const el=$('article');
 if(here===3){
   try{await Promise.all([script('https://cdn.plot.ly/plotly-2.35.2.min.js'),script('rooms/replays.js')]);
     if(el.isConnected)window.startReplays()
   }catch{el.querySelectorAll('.plotly-graph-div').forEach(chart=>chart.textContent='The replay could not load. Open NGSAnimation above for the source code.')}
 }
 if(here===0||here===2){
   if(!window.MathJax)window.MathJax={tex:{inlineMath:[['\\(','\\)']],displayMath:[['$$','$$']]},startup:{typeset:false}};
   try{await script('https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js');await MathJax.startup.promise;if(el.isConnected)await MathJax.typesetPromise([el])}catch{}
 }
}
const loaded=new Map();
function getPage(n){
 if(!loaded.has(n))loaded.set(n,fetch(rooms[n].url).then(r=>{if(!r.ok)throw Error('Navigation');return r.text()}).then(s=>{
   const doc=new DOMParser().parseFromString(s,'text/html');
   if(!doc.querySelector('.experience main')||+doc.body.dataset.room!==n)throw Error('Stale page');
   return doc
 }));
 return loaded.get(n)
}
function swap(n,doc){
 if(window.Plotly)all('.plotly-graph-div').forEach(c=>Plotly.purge(c));
 window.MathJax?.typesetClear?.([$('article')]);
 $('.experience').replaceWith(document.importNode(doc.querySelector('.experience'),true));
 document.title=doc.title;$('meta[name=description]').content=doc.querySelector('meta[name=description]').content;
 here=n;body.dataset.room=n;
 for(const a of [...pins,...doors]){
    if(+a.dataset.to===n)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
 clock=0;roof=air=goal=px=py=0;sync();highlight(n);
 measure();renderArticle()
}
async function travel(n,pop=false){
 if(busy)return;
 if(n===here){
    if(map.open){goTop=true;dismiss()}else scrollTo({top:0,behavior:'smooth'});
    return
 }
 if(!stadium){location.assign(rooms[n].url);return}
 const from=shot(),above=map.open,prev=here,next=rooms[n],src=rooms[prev];
 const ready=getPage(n).catch(()=>null);
 busy=true;anim=null;
 if(above){map.close();body.classList.remove('map-active')}
 body.classList.add('flying');
 arrival.textContent=next.room;arrival.dataset.stop='Room '+String(n+1).padStart(2,'0');
 read=goal=roof=air=px=py=0;
 const to=roomPos(n),highShot=atlas(true);
 highShot[0]=src.yaw+wrap(next.yaw-src.yaw)*.5;highShot[1]=54*rad;highShot[2]=262;highShot[3]=w*262/Math.max(narrow?185:242,w/h*189);
 const finish=async()=>{
    const doc=await ready;
    if(!doc){location.assign(next.url);return}
    if(!pop)history.pushState(null,'',next.url);
    body.classList.remove('flying');busy=false;
    scrollTo({top:0,behavior:'instant'});arrival.style.opacity=0;
    swap(n,doc);$('.read').focus({preventScroll:true});onScroll();request();
    if(pop){routeHash();const hash=location.hash.slice(1);if(hash&&hash!=='map')document.getElementById(hash)?.scrollIntoView({behavior:'instant'})}
 };
 tween(above?1180:1690,t=>{
   let view;
   if(above)view=interpolate(from,to,ease(t));
   else if(t<.46)view=interpolate(from,highShot,ease(t/.46));
   else view=interpolate(highShot,to,ease((t-.46)/.54));
   const mid=above?0:.46,unfurl=part(t,mid+.04,mid+.35);
   view[9]=t<mid?from[9]*(1-part(t,.07,.37)):to[9]*unfurl;
   view[10]=t<mid?1-part(t,.18,.45):part(t,mid+.04,mid+.33);
   arrival.style.opacity=part(t,0,.29)*(1-part(t,.55,.8));
   project(view,t<mid?prev:n)
 },finish)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a||nonPrimary(e)||e.defaultPrevented)return;
 if(a.matches('.open-map,.counter')){
   e.preventDefault();if(busy)return;
   history.pushState({mapOpen:true},'','#map');showMap()
 }else if(a.hasAttribute('data-to')){
   e.preventDefault();travel(+a.dataset.to)
 }
});
window.addEventListener('hashchange',routeHash);
window.addEventListener('popstate',()=>{
 const n=rooms.findIndex(r=>new URL(r.url).pathname===location.pathname);
 if(n>=0&&n!==here){if(busy){location.reload();return}travel(n,true)}else routeHash()
});
window.addEventListener('resize',measure);
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('pageshow',()=>{measure();request()});
window.addEventListener('load',measure);
window.addEventListener('pagehide',()=>{cancelAnimationFrame(raf);raf=0});
document.addEventListener('visibilitychange',()=>{last=0;request()});
window.addEventListener('pointermove',e=>{
 if(!paused&&!quiet.matches&&e.pointerType==='mouse'&&!busy&&!map.open){
   px=e.clientX/w-.5;py=e.clientY/h-.5;request()
 }
},{passive:true});
quiet.addEventListener('change',()=>{paused=quiet.matches;sync();request()});
measure();routeHash();renderArticle();
async function setup(){
 try{
   await Promise.allSettled([$('#speaker').decode(),document.fonts.load('700 42px Space'),document.fonts.load('800 24px Manrope'),document.fonts.load('400 50px Lineup')]);
   board=window.scoreSystem(rooms);
   stadium=window.createGround(canvas,null,board);measure();
   project(shot(),here);body.classList.add('live');
   if(!map.open&&scrollY<5&&!location.hash&&!quiet.matches){
     const dst=roomPos(),begin=atlas(true);
     begin[0]=dst[0]-.27;begin[2]=245;begin[3]=w*245/Math.max(216,161*w/h);
     tween(1250,t=>{
        const k=1-(1-t)**3;
        project(interpolate(begin,roomPos(),k),here)
     })
   }
 }catch(err){console.error('Stadium unavailable',err);body.classList.add('fallback');stadium=null}
}
setup();
})();
