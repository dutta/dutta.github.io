// Each project has a seat in one stadium. Moving between URLs keeps the same camera and GPU context.
(()=>{
'use strict';
const dependencies=new Map();
window.blendStadium=function(change,out=false){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return change();
 if(!document.startViewTransition){
   change();document.body.animate?.([{opacity:.4},{opacity:1}],{duration:350,easing:'ease-out'});return
 }
 const root=document.documentElement;
 root.dataset.glide=out?'out':'in';
 const transition=document.startViewTransition(change);
 const clear=()=>{delete root.dataset.glide};
 transition.finished.then(clear,clear)
};
window.startVisit=function(shared){
const controller=new AbortController(),{signal}=controller;
const listen=(node,event,fn,options={})=>node.addEventListener(event,fn,{...options,signal});
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)],body=document.body;
const canvas=$('#bowl'),fx=$('#shine'),ctx=fx.getContext('2d'),map=$('#map'),doors=all('.door'),pins=all('.pin'),arrival=$('.arrival');
const places=[[-56,-48],[-20,-54],[20,-54],[56,-48],[82,0],[56,48],[20,54],[-20,54],[-56,48],[-82,0]];
const rooms=doors.map((e,i)=>({room:e.querySelector('strong').textContent,title:e.querySelector('small').textContent,year:e.dataset.year,url:e.href,
   yaw:Math.atan2(-places[i][0],places[i][1]),r:Math.hypot(...places[i])}));
const quiet=matchMedia('(prefers-reduced-motion:reduce)'),clamp=n=>Math.min(1,Math.max(n,0)),mix=(a,b,t)=>a+(b-a)*t,
  ease=t=>clamp(t)**2*(3-2*clamp(t)),part=(t,a,b)=>ease((t-a)/(b-a)),rad=Math.PI/180;
const blend=(a,b,t)=>a.map((n,j)=>mix(n,b[j],t)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
let chapter=null,lastShot=null,dirty=true,painted=0;
const rest=()=>quiet.matches||shared?.still;
const simplified=()=>rest()||stadium?.limited;
const changeView=(action,out=false)=>{
 if(!rest()&&stadium?.limited){
   body.classList.add('composited');
   window.blendStadium(()=>{if(!signal.aborted)action()},out)
 }
 else action()
};
const smooth=t=>t*t*t*(10+t*(-15+6*t));
let here=+body.dataset.room,board,stadium,w,h,ratio,narrow,head,deck,ledge,pageWidth,extent,read=0,
    raf=0,last=0,clock=0,busy=false,paused=!!rest(),anim,air=0,roof=0,goal=0,px=0,py=0;
const moving=()=>!paused&&!document.hidden&&!map.open&&!busy;
const nonPrimary=e=>e.button>0||e.altKey||e.shiftKey||e.metaKey||e.ctrlKey;
function request(changed=true){
 if(changed)dirty=true;
 if(!raf&&stadium&&!signal.aborted)raf=requestAnimationFrame(draw)
}
function measure(){
 const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;
 if(!w||!h)return;
 narrow=matchMedia('(max-width:850px),(max-aspect-ratio:11/10)').matches&&!(h<=580&&w>h);
 ratio=Math.min(1.7,devicePixelRatio||1,Math.sqrt(2150000/(w*h)));
 for(const c of [fx]){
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
 read=rest()?(t>.48?1:0):ease(t);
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
 const f=Math.min(Math.max(1,fHeight),cut*d/(narrow?79:read&&cut<720?99:106));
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
 // Interpolate the apparent size of the field, not just raw lens distance.
 // This gives the same change in screen scale at both ends of a long zoom.
 const c=blend(a.slice(0,11),b,k);
 for(const j of [2,3])c[j]=a[j]*(b[j]/a[j])**k;
 for(let j=11;j<14;j++)c[j]=mix(a[j]||0,b[j]||0,k);
 for(const j of [0,6])c[j]=a[j]+wrap(b[j]-a[j])*k;
 return c
}
function shot(){
 const a=interpolate(roomPos(),high(),roof);
 return interpolate(a,atlas(),air)
}
function project(camera,i,time=clock){
 lastShot=camera;
 const [yaw,el,d,f,u,v,angle,R,sx,sy,ink]=camera;
 const score={c:Math.cos(angle),s:Math.sin(angle),radius:R,width:sx,height:sy};
 const c={x:camera[11]||0,y:camera[12]||0,z:camera[13]||0,d,w,h,c:Math.cos(yaw),s:Math.sin(yaw),ce:Math.cos(el),se:Math.sin(el),u,v,f,score,ink,ribbon:time*.037};
 if(sy>.001)board.label(i,i!==here?null:chapter);
 if(ink>.001)board.paint(i,time,roof);
 c.moving=!!anim&&anim.elapsed<anim.duration;
 c.ratio=ratio;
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
   const path=window.flightArc(time).map(p=>P(...p)),tip=path.at(-1);
   ctx.save();ctx.globalAlpha=ink;ctx.lineCap='round';
   ctx.beginPath();for(const p of path)ctx.lineTo(p[0],p[1]);
   ctx.lineWidth=Math.max(1.8,tip[2]*.5);ctx.strokeStyle='#ffd558';ctx.shadowBlur=10;ctx.shadowColor='#ffac18';ctx.stroke();
   ctx.beginPath();ctx.ellipse(tip[0],tip[1],tip[2]*1.4,tip[2]*.83,Math.atan2(tip[1]-path.at(-3)[1],tip[0]-path.at(-3)[0]),0,Math.PI*2);
   ctx.fillStyle='#682d15';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();ctx.restore()
 }
 if(map.open&&air>.60){
   for(let j=0;j<pins.length;j++){
     const [x,y]=P(...places[j],20);
     pins[j].style.cssText='left:'+x+'px;top:'+y+'px;opacity:'+part(air,.65,1)
   }
   map.classList.add('mapped')
 }
}
function draw(now){
 raf=0;
 if(document.hidden||signal.aborted||!stadium)return;
 if(busy&&!anim)return; // A slow article fetch must not repaint the room we just left.
 const delta=last?Math.max(0,now-last):0;
 last=now;
 if(!anim&&moving())clock+=Math.min(80,delta)*.001;
 // Use every available frame for camera movement. Only the idle play is capped.
 if(!anim&&!dirty&&moving()&&now-painted<31){request(false);return}
 dirty=false;painted=now;
 if(anim){
   const a=anim;
   if(a.blending)return;
   if(stadium.limited&&a.elapsed<a.duration*.68&&!rest()&&document.startViewTransition){
     // An underpowered renderer can first reveal itself during a cold entry.
     // Finish that same move using the last presented frame as the source.
     a.blending=true;body.classList.add('composited');
     window.blendStadium(()=>{
        if(a!==anim||signal.aborted)return;
        anim=null;a.paint(1);a.finish();request()
     },map.open);
     return
   }
   a.start??=now;
   if(a.last!=null)a.elapsed=Math.max((now-a.start)*.77,a.elapsed+Math.min(54,Math.max(0,now-a.last)));
   a.last=now;
   const t=clamp(a.elapsed/a.duration);
   a.paint(t);
   if(t>=1&&a===anim){anim=null;a.finish()}
 }else project(shot(),here);
 if(anim||moving())request(false)
}
function tween(ms,paint,finish=()=>{}){
 if(!stadium||simplified()){anim=null;paint(1);finish();return}
 anim={elapsed:0,last:null,duration:ms,paint,finish};request()
}
function flightDuration(from,to,base){
 return base+Math.abs(wrap(to[0]-from[0]))*220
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
 changeView(()=>{
 body.classList.remove('approaching');goal=1-goal;sync();const from=roof,pose=lastShot||shot();
 tween(990,t=>{
    const k=smooth(t);roof=mix(from,goal,k);
    if(stadium)project(interpolate(pose,goal?high():roomPos(),k),here)
 })
 },!goal)
};
sync();
function highlight(n){for(const el of [...pins,...doors])el.classList.toggle('active',+el.dataset.to===n)}
for(const el of [...doors,...pins]){
 for(const ev of ['focus','pointerenter'])el.addEventListener(ev,()=>highlight(+el.dataset.to));
 el.addEventListener('pointerleave',()=>highlight(here))
}
function showMap(start){
 body.classList.remove('approaching');const pose=start||lastShot||shot();
 if(map.open||busy)return;
 map.classList.remove('mapped');map.showModal();body.classList.add('map-active');
 const current=doors[here];
 current.focus({preventScroll:true});current.scrollIntoView({block:'nearest',behavior:'instant'});highlight(here);
 const from=air;
 const drawMap=t=>{
    const k=smooth(t);air=mix(from,1,k);
    if(stadium){
      const view=interpolate(pose,atlas(),k);
      // Rise clear of the floodlights before crossing the edge of the upper deck.
      view[1]+=Math.min(.25,Math.max(0,1.06-pose[1]))*Math.sin(Math.PI*k);
      project(view,here)
    }
 };

 tween(flightDuration(pose,atlas(),1240)*(start?1:Math.max(.4,1-from)),drawMap);
 if(start&&anim)drawMap(0)
}
let goTop=false;
function hideMap(){
 if(!map.open)return;
 map.close();body.classList.remove('map-active','from-booth');
 if(goTop){scrollTo({top:0,behavior:'instant'});goTop=false}
 onScroll();const from=air,pose=lastShot||shot(),goalView=interpolate(roomPos(),high(),roof);
 tween(flightDuration(pose,goalView,1220)*Math.max(.42,from),t=>{
   const k=smooth(t);air=from*(1-k);
   if(stadium)project(interpolate(pose,interpolate(roomPos(),high(),roof),k),here)
 },prepareArticle);
 $('.open-map').focus({preventScroll:true})
}
function dismiss(e){
 e?.preventDefault();
 if(history.state?.mapOpen)history.back();
 else {history.replaceState(null,'',location.pathname+location.search);changeView(hideMap)}
}
map.oncancel=dismiss;map.querySelector('.exit').onclick=dismiss;
function routeHash(){
 if(!stadium&&!body.classList.contains('fallback'))return;
 if(location.hash==='#map'){if(!map.open&&!busy)showMap()}
 else if(map.open)hideMap()
}
let prepared;
function prepareArticle(){
 const el=$('article');
 if(signal.aborted||busy||map.open||!el||prepared===el)return;
 prepared=el;
 renderArticle()
}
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
 measure();prepareArticle()
}
async function travel(n,pop=false){
 if(busy)return;
 if(n===here){
    if(map.open){goTop=true;dismiss()}else scrollTo({top:0,behavior:'smooth'});
    return
 }
 if(!stadium){location.assign(rooms[n].url);return}
 const from=lastShot||shot(),above=map.open,prev=here,next=rooms[n];
 const direct=simplified();
 const ready=getPage(n).catch(()=>null);
 busy=true;anim=null;
 const hideDirectory=()=>{
    if(map.open){map.close();body.classList.remove('map-active','from-booth')}
 };
 const finish=async()=>{
    const doc=await ready;
    if(signal.aborted)return;
    if(!doc){location.assign(next.url);return}
    const land=()=>{
      hideDirectory();
      if(!pop)history.pushState(null,'',next.url);
      body.classList.remove('flying','approaching');busy=false;
      scrollTo({top:0,behavior:'instant'});arrival.style.opacity=0;
      swap(n,doc);
      if(direct)project(shot(),here);
      $('.read').focus({preventScroll:true});
      if(pop){
        routeHash();const hash=location.hash.slice(1);
        if(hash&&hash!=='map')document.getElementById(hash)?.scrollIntoView({behavior:'instant'})
      }
    };
    if(direct)changeView(land);else land()
 };
 if(direct){finish();return}
 hideDirectory();
 body.classList.remove('approaching');body.classList.add('flying');
 arrival.textContent=next.room;arrival.dataset.stop='Room '+String(n+1).padStart(2,'0');
 read=goal=roof=air=px=py=0;
 const to=roomPos(n);
 // One continuous orbit. A gentle rise at midfield keeps angular speed
 // uninterrupted while the old and new graphics change out of view.
 const arc=above?0:Math.min(1,.55+Math.abs(wrap(to[0]-from[0]))*.42);
 const duration=flightDuration(from,to,above?1340:1470);
 tween(duration,t=>{
   const k=smooth(t),lift=arc*4*k*(1-k);
   const view=interpolate(from,roomPos(n),k);
   view[1]+=lift*(Math.PI*.34-view[1])*.67;
   view[2]*=1+lift*.89;
   view[3]*=1+lift*.25;
   const incoming=above||t>=.48;
   view[9]=incoming?part(t,above?.3:.54,.91):from[9]*(1-part(t,.03,.40));
   view[10]=incoming?part(t,above?.21:.49,.83):from[10]*(1-part(t,.1,.45));
   arrival.style.opacity=part(t,.07,.33)*(1-part(t,.58,.88));
   project(view,incoming?n:prev,incoming?0:clock)
 },finish)
}
listen(document,'click',e=>{
 const a=e.target.closest('a');if(!a||nonPrimary(e)||e.defaultPrevented)return;
 if(a.matches('.open-map,.counter')){
   e.preventDefault();if(busy)return;
   changeView(()=>{history.pushState({mapOpen:true},'','#map');showMap()},true)
 }else if(a.hasAttribute('data-to')){
   e.preventDefault();travel(+a.dataset.to)
 }
});
listen(window,'hashchange',routeHash);
listen(window,'popstate',()=>{
 if(signal.aborted)return;
 const n=rooms.findIndex(r=>new URL(r.url).pathname===location.pathname);
 if(n>=0&&n!==here){if(busy){location.reload();return}travel(n,true)}else routeHash()
});
listen(window,'resize',measure);
listen(window,'scroll',onScroll,{passive:true});
listen(window,'pageshow',()=>{measure();request()});
listen(window,'load',measure);
listen(window,'pagehide',()=>{cancelAnimationFrame(raf);raf=0});
listen(document,'visibilitychange',()=>{last=0;if(anim){anim.last=null;anim.start=null}request()});
listen(window,'pointermove',e=>{
 if(!paused&&!rest()&&e.pointerType==='mouse'&&!anim&&!busy&&!map.open){
   px=e.clientX/w-.5;py=e.clientY/h-.5;request()
 }
},{passive:true});
listen(quiet,'change',()=>{paused=!!rest();sync();request()});
function open(){
 board.rooms=rooms;
 body.classList.toggle('composited',!!stadium.limited);
 body.classList.add(shared?'from-booth':'cold');
 measure();
 body.classList.add('live');
 const mapEntry=location.hash==='#map';
 let begin;
 if(shared){
    const v=shared.view;
    const scale=Math.min(w/v.w,h/v.h);
    begin=[Math.atan2(v.s,v.c),Math.atan2(v.se,v.ce),v.d,v.f*scale,w*v.u/v.w,h*v.v/v.h,rooms[here].yaw,rooms[here].r*.76,1,0,0,v.x,v.y,v.z]
 }else{
    begin=atlas(true);
    begin[0]=mapEntry?-.01:rooms[here].yaw-.27;
    begin[1]=(mapEntry?34:52)*rad;
    begin[2]=mapEntry?118:210;
    begin[3]=w*begin[2]/Math.max(mapEntry?(narrow?98:190):216,(mapEntry?105:161)*w/h)
 }
 if(mapEntry){showMap(begin);return}
 if(scrollY>=5||location.hash||simplified()){
   project(shot(),here);prepareArticle();return
 }
 body.classList.add('approaching');
 const start=begin;
 // Start at the captured camera before the first paint, including on a cold link.

 tween(flightDuration(start,roomPos(),shared?1430:1250),t=>{
    const k=smooth(t),view=interpolate(start,roomPos(),k);
    if(shared){
       const rise=4*k*(1-k);
       view[1]+=rise*.32;view[2]*=1+rise*.68;view[3]*=1+rise*.14
    }
    view[9]=part(t,.36,.89);view[10]=part(t,.24,.8);
    project(view,here);
    if(t>.24)body.classList.remove('from-booth');
    if(t>.76)body.classList.remove('approaching')
 },prepareArticle);
 if(anim)project(start,here)
}
async function setup(){
 try{
   if(shared){
     board=shared.board;stadium=shared.stadium
   }else{
     await Promise.allSettled([$('#speaker').decode(),document.fonts.load('700 42px Space'),document.fonts.load('800 24px Manrope'),document.fonts.load('400 50px Lineup')]);
     board=window.scoreSystem(rooms);
     stadium=window.createGround(canvas,null,board)
   }
   open()
 }catch(err){
   console.error('Stadium unavailable',err);body.classList.remove('approaching');
   body.classList.add('fallback');stadium=null;routeHash();prepareArticle()
 }
}
setup();
return ()=>{
 controller.abort();cancelAnimationFrame(raf);anim=null;
 if(map.open)map.close();
 if(window.Plotly)all('.plotly-graph-div').forEach(c=>Plotly.purge(c));
 window.MathJax?.typesetClear?.([$('article')])
}
};
if(document.body.hasAttribute('data-room'))window.startVisit();
})();
