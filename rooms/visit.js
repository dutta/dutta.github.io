// Each project occupies a room behind the seating bowl. Moving between URLs keeps the same camera and GPU context.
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
// Two concourses run behind field access. Five doors per wing, separated
// by a single column bay. The same addresses drive the inbound and return trips.
const places=[[-55,-47],[-79,-20],[-79,21],[-55,47],[20,52],[55,47],[79,21],[79,-20],[55,-47],[-20,-52]];
const rooms=doors.map((e,i)=>({room:e.querySelector('strong').textContent,url:e.href,
   gate:i>=4&&i<=8?35:-35,bay:((i+1)%5-2)*10.8}));
for(const r of rooms)r.neighbors=rooms.flatMap((a,j)=>a.gate===r.gate&&r!==a?[[j,a.bay-r.bay]]:[]);
const quiet=matchMedia('(prefers-reduced-motion:reduce)'),clamp=n=>Math.min(1,Math.max(n,0)),mix=(a,b,t)=>a+(b-a)*t,
  ease=t=>clamp(t)**2*(3-2*clamp(t)),part=(t,a,b)=>ease((t-a)/(b-a)),rad=Math.PI/180;
const blend=(a,b,t)=>a.map((n,j)=>mix(n,b[j],t));
let lastShot=null,dirty=true,painted=0;
const rest=()=>quiet.matches||shared?.still;
let interior,pointerX=0,pointerY=0,inRoom=false,motionBudget=1040000;
const smooth=t=>t*t*t*(10+t*(-15+6*t));
let here=+body.dataset.room,stadium,w,h,ratio,narrow,head,deck,ledge,pageWidth,extent,read=0,
    raf=0,last=0,clock=0,busy=false,paused=!!rest(),anim,air=0,roof=0,goal=0,px=0,py=0;
const moving=()=>!paused&&!document.hidden&&!map.open&&!busy;
const nonPrimary=e=>e.button>0||e.altKey||e.shiftKey||e.metaKey||e.ctrlKey;
function request(changed=true){
 if(changed)dirty=true;
 if(!raf&&stadium&&interior&&!signal.aborted)raf=requestAnimationFrame(draw)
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
 if(t>.01&&anim&&body.classList.contains('approaching')&&t>read+.01)anim.elapsed=anim.duration
 read=rest()?(t>.48?1:0):ease(t);
 body.style.setProperty('--show',1-part(t,0,.25));
 body.style.setProperty('--window',part(t,.74,1));
 body.classList.toggle('reading',t>.46);
 body.classList.toggle('docked',t>.995);
 $('.words').inert=t>.27;
 request()
}
// A camera pose uses world x, y, height, bearing, down angle, focal length,
// principal point and distance to the focus plane. +Y in a room faces north.
const gate=i=>rooms[i].gate;
const doorX=i=>gate(i)+rooms[i].bay;
const lengthOfTrip=i=>4110+Math.abs(rooms[i].bay)/10.8*720;
function atlas(full=false){
 const span=full?Math.max(228,178*w/h):narrow?Math.max(258,155*w/(h*.36)):Math.max(409,204*w/h);
 const el=(full?42:narrow?65:58)*rad,yaw=(full?-19:-6)*rad,d=full?170:390;
 return [-Math.sin(yaw)*Math.cos(el)*d,Math.cos(yaw)*Math.cos(el)*d,Math.sin(el)*d,yaw,el,w*d/span,
    w*(full||narrow?.5:.701),h*(full?.5:narrow?.226:.51),d]
}
function fromBooth(v){
 return [v.x-v.s*v.ce*v.d,v.y+v.c*v.ce*v.d,v.z+v.se*v.d,Math.atan2(v.s,v.c),Math.atan2(v.se,v.ce),
   v.f*Math.min(w/v.w,h/v.h),w*v.u/v.w,h*v.v/v.h,v.d]
}
function roomPos(i=here,amount=read,focus=roof){
 const cut=w-(narrow?0:amount*pageWidth),top=head,bottom=mix(h-deck,narrow?ledge:h*.94,amount);
 const f=Math.min(cut*(narrow?1.10:.765),Math.max(1,bottom-top)*1.51);
 const x=-.33+px*.38+focus*.24,y=-3.28+focus*.66;
 const pitch=Math.atan2(.11+py*.075,3-y);
 return [doorX(i)+x,-54-y,1.77+py*.09,Math.atan2(-x,3-y)+px*.034,pitch,
   f*(1+focus*.32),cut*.5,(top+bottom)*.5,0]
}
// Monotonic cubic Hermite interpolation. The tangent at a waypoint is
// shared by its two adjoining spans, including the threshold at the turf.
function rail(keys,t){
 let k=0;
 while(k<keys.length-2&&t>keys[k+1][0])k++;
 const [a,A]=keys[k],[b,B]=keys[k+1],dt=b-a,s=clamp((t-a)/dt);
 return A.map((v,j)=>{
   const scale=x=>j===5?Math.log(x):j===2?Math.log(x+2):j===1?Math.log(x+62):x;
   const value=m=>scale(keys[m][1][j]);
   const slope=m=>(value(m+1)-value(m))/(keys[m+1][0]-keys[m][0]);
   const tangent=m=>{
     if(m<=0||m>=keys.length-1)return 0;
     const l=slope(m-1),r=slope(m);
     return l*r>0?2*l*r/(l+r):0
   };
   const n=mix(scale(v),scale(B[j]),ease(s))+dt*s*(1-s)*((1-s)*tangent(k)-s*tangent(k+1));
   return j===5?Math.exp(n):j===2?Math.exp(n)-2:j===1?Math.exp(n)-62:n
 })
}
function route(i,begin,t,end=roomPos(i,0,0)){
 const x=gate(i),sign=Math.sign(x),f=Math.min(w*(narrow?1.18:.77),h*1.33);
 const low=begin[2]<40;
 const bay=rooms[i].bay,dir=Math.sign(bay),span=Math.abs(bay)/10.8;
 const junction=1-4110/lengthOfTrip(i),run=1-junction;
 const wide=Math.min(w*(narrow?.86:.56),h*.97);
 const keys=[
  [0,begin],
  [.19*run,[x*.36,low?24:39,low?20:52,.23*sign,low?.346:.71,f*1.05,w*.5,h*.49,low?41:79]],
  [.345*run,[x*.80,3,12,.173*sign,.253,f,w*.5,h*.48,40]],
  [.50*run,[x-sign*.68,-18.3,3.57,.027*sign,.079,f,w*.5,h*.49,17.7]],
  [.65*run,[x,-35.95,1.811,0,.008,f*.935,w*.5,h*.49,0]],
  ...(dir?[
   [.744*run,[x,-41.85,1.69,dir*.08,-.012,f*.83,w*.5,h*.49,0]],
   [.825*run,[x+dir*.86,-44.42,1.68,dir*.65,-.024,wide,w*.5,h*.51,0]],
   [.825*run+junction*.5,[x+bay*.52,-44.54,1.69,dir*(span===2?.88:.58),-.025,wide,w*.5,h*.51,0]],
   [.854*run+junction,[x+bay-dir*.55,-45.94,1.72,dir*.11,-.02,f*.851,w*.5,h*.49,0]]
  ]:[[.81,[x,-45.4,1.67,0,-.019,f*.946,w*.5,h*.5,0]]]),
  [1,end]
 ];
 return rail(keys,t)
}
function project(camera,i,time=clock,active){
 lastShot=camera;
 const [x,y,z,yaw,el,f,u,v,d]=camera;
 const c=Math.cos(yaw),s=Math.sin(yaw),ce=Math.cos(el),se=Math.sin(el);
 const flight=!!anim&&anim.elapsed<anim.duration;
 const outside=y>-36,inside=y<12&&z<23;
 const limit=flight?motionBudget:2150000;
 const spec={d,w,h,c,s,ce,se,f,u,v,moving:flight,near:Math.max(.065,d*.25-13),ratio:Math.min(ratio,Math.sqrt(limit/(w*h)))};
 if(outside){
    stadium.draw({...spec,x:x+s*ce*d,y:y-c*ce*d,z:z-se*d,gate:inside?gate(i):0});
    ctx.clearRect(0,0,w,h);
    const P=stadium.project;
    if(y>-10){
      ctx.save();ctx.globalCompositeOperation='lighter';
      for(const [a,b,k] of stadium.lights){
        const [X,Y,size,D]=P(a,b,k);
        const r=Math.min(w*.24,size*22);
        if(size>28||D<=1||X<-r||X>w+r||Y<-r||Y>h+r)continue;
        const g=ctx.createRadialGradient(X,Y,0,X,Y,r);
        g.addColorStop(0,'#effbffb4');g.addColorStop(.23,'#c6e5ff66');g.addColorStop(1,'#9ecfff00');
        ctx.globalAlpha=.68*part(y,-10,8);ctx.fillStyle=g;ctx.fillRect(X-r,Y-r,r*2,r*2)
      }
      ctx.restore()
    }
    if(map.open){
      for(let j=0;j<pins.length;j++){
        const [X,Y]=P(...places[j],20);
        pins[j].style.cssText='left:'+X+'px;top:'+Y+'px;opacity:'+part(air,.75,1)
      }
      if(air>.75)map.classList.add('mapped')
    }
 }else if(!inRoom)ctx.clearRect(0,0,w,h);
 inRoom=!outside;
 if(inside){
   // Field access is at y=-36. The doors are 13.5 metres behind it.
   interior.draw({...spec,x:x-doorX(i),access:-rooms[i].bay,y:-54-y,z},active||[[i,0,time]],outside)
 }
}
function draw(now){
 raf=0;
 if(document.hidden||signal.aborted||!stadium||!interior||busy&&!anim)return;
 const delta=last?Math.max(0,now-last):0;
 last=now;
 if(!anim&&moving())clock+=Math.min(100,delta)*.001;
 if(!anim&&!dirty&&moving()&&now-painted<(stadium.limited?61:37)){request(false);return}
 dirty=false;painted=now;
 if(anim){
   const a=anim;
   a.start??=now-a.elapsed;
   if(a.last!=null){
     const diff=now-a.last;
     // Background tabs can get a single refresh each second. Ignore these
     // samples for quality scaling, and don't accumulate a long animation debt.
     if(diff>48&&diff<260&&a.elapsed>90){
       a.slow=(a.slow||0)+1;
       if(a.slow>=2)motionBudget=Math.min(motionBudget,diff>110?290000:620000)
     }else a.slow=0;
     a.elapsed=Math.max((now-a.start)*.70,a.elapsed+Math.min(82,Math.max(0,diff)))
   }
   a.last=now;
   const t=clamp(a.elapsed/a.duration);
   a.paint(t);
   if(t>=1&&a===anim){anim=null;a.finish()}
 }else if(map.open){air=1;project(atlas(),here)}
 else{
   px=mix(px,pointerX,.115);py=mix(py,pointerY,.115);
   project(roomPos(),here)
 }
 if(anim||moving())request(false)
}
function tween(ms,paint,finish=()=>{}){
 if(!stadium||rest()){anim=null;paint(1);finish();return}
 anim={elapsed:0,last:null,duration:ms,paint,finish};request()
}
const cam=$('.camera'),motion=$('.motion'),replay=$('.replay'),skip=$('.skip-flight');
function sync(){
 motion.classList.toggle('off',paused);
 motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');
 cam.setAttribute('aria-pressed',String(!!goal));cam.querySelector('span').textContent=goal?'Room view':'Closer look';
 cam.setAttribute('aria-label',goal?'Return to room view':'Take a closer look')
}
motion.onclick=()=>{paused=!paused;sync();last=0;request()};
cam.onclick=()=>{
 if(busy||map.open)return;
 goal=1-goal;sync();const from=roof;
 tween(800,t=>{roof=mix(from,goal,smooth(t));project(roomPos(),here)})
};
function flyIn(begin){
 body.classList.add('approaching');
 const finish=()=>{body.classList.remove('approaching','from-booth');prepareArticle();request()};
 tween(lengthOfTrip(here),t=>{
    project(route(here,begin,t,roomPos()),here);
    if(t>.2)body.classList.remove('from-booth');
    if(t>.93)body.classList.remove('approaching')
 },finish);
 if(anim)project(begin,here)
}
replay.onclick=()=>{
 if(busy||map.open||anim)return;
 scrollTo({top:0,behavior:'instant'});read=goal=roof=0;sync();
 window.blendStadium(()=>{if(!signal.aborted)flyIn(atlas(true))})
};
skip.onclick=()=>{if(anim){anim.elapsed=anim.duration;request()}};
sync();
function highlight(n){for(const el of [...pins,...doors])el.classList.toggle('active',+el.dataset.to===n)}
for(const el of [...doors,...pins]){
 for(const ev of ['focus','pointerenter'])el.addEventListener(ev,()=>highlight(+el.dataset.to));
 el.addEventListener('pointerleave',()=>highlight(here));
 el.addEventListener('pointerenter',()=>getPage(+el.dataset.to).catch(()=>{}))
}
function showMap(start){
 if(map.open||busy)return;
 const pose=start||lastShot||roomPos();
 body.classList.remove('approaching');
 map.classList.remove('mapped');map.showModal();body.classList.add('map-active');
 const current=doors[here];
 current.focus({preventScroll:true});current.scrollIntoView({block:'nearest',behavior:'instant'});highlight(here);
 const rise=start||pose[1]>-35;
 const drawMap=t=>{
   air=t;
   if(!stadium)return;
   const end=atlas();
   if(rise){
      const k=smooth(t),p=blend(pose,end,k);
      p[5]=pose[5]*(end[5]/pose[5])**k;
      project(p,here)
   }else project(route(here,end,1-t,pose),here)
 };
 tween(rise?1510:lengthOfTrip(here)*.68,drawMap,()=>{body.classList.remove('from-booth')});
 if(start&&anim)drawMap(0)
}
let goTop=false;
function hideMap(){
 if(!map.open)return;
 map.close();body.classList.remove('map-active','from-booth');
 if(goTop){scrollTo({top:0,behavior:'instant'});goTop=false}
 onScroll();
 const current=lastShot||atlas(),airOnExit=air;
 air=0;
 if(stadium){
   interior.prepare(here);
   if(current[1]<-17){
     const frac=airOnExit;
     tween(Math.max(500,lengthOfTrip(here)*frac),t=>project(route(here,atlas(),1-frac*(1-t),roomPos()),here),prepareArticle)
   }else flyIn(current)
 }
 $('.open-map').focus({preventScroll:true})
}

function dismiss(e){
 e?.preventDefault();
 if(history.state?.mapOpen)history.back();
 else {history.replaceState(null,'',location.pathname+location.search);hideMap()}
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
 const from=lastShot||roomPos(),above=map.open,prev=here,next=rooms[n];
 busy=true;
 const doc=await getPage(n).catch(()=>null);
 if(signal.aborted)return;
 if(!doc){location.assign(next.url);return}
 const pose=lastShot||from;
 anim=null;
 if(map.open){map.close();body.classList.remove('map-active','from-booth')}
 body.classList.remove('approaching');body.classList.add('flying');
 arrival.textContent=next.room;
 // Keep the outgoing exhibit only for a corridor move. The destination is
 // prepared once, before the camera starts, and never rebuilt mid-flight.
 const hall=pose[1]<-42&&(!above||air<.12);
 const returning=above&&!hall&&pose[1]<-14;
 interior.prepare(...(hall||returning?[prev,n]:[n]));
 pointerX=pointerY=px=py=0;
 const finish=()=>{
    if(signal.aborted)return;
    if(!pop)history.pushState(null,'',next.url);
    body.classList.remove('flying','approaching');busy=false;
    scrollTo({top:0,behavior:'instant'});
    swap(n,doc);
    interior.prepare(n);project(roomPos(),n);
    $('.read').focus({preventScroll:true});
    if(pop){
      routeHash();const hash=location.hash.slice(1);
      if(hash&&hash!=='map')document.getElementById(hash)?.scrollIntoView({behavior:'instant'})
    }
 };
 const dir=n===(prev+1)%rooms.length?1:-1,offset=dir*10.8;
 const end=roomPos(n,0,0);
 // Use the incoming page's actual caption height even on a narrow phone.
 const copy=document.importNode(doc.querySelector('.sill'),true);
 copy.style.visibility='hidden';copy.setAttribute('aria-hidden','true');body.append(copy);
 end[7]+=(deck-copy.offsetHeight)*.5;
 end[5]=Math.min(w*(narrow?1.10:.765),Math.max(1,h-head-copy.offsetHeight)*1.51);
 copy.remove();
 if(!hall){
   const leg=returning?(1-air)*lengthOfTrip(prev)*.56:0;
   const climb=leg/(leg+lengthOfTrip(n));
   tween(lengthOfTrip(n)+leg,t=>{
     if(t<climb)project(route(prev,atlas(),(1-air)*(1-t/climb),roomPos(prev)),prev);
     else project(route(n,returning?atlas():pose,(t-climb)/(1-climb),end),n,0)
   },finish);
   return
 }
 const to=end.slice();to[0]+=doorX(prev)-doorX(n)+offset;
 const f=Math.min(w*(narrow?.81:.535),h*.96),x=doorX(prev);
 const stops=[
   [0,pose],
   [.3,[x+.28*dir,-45.37,1.72,.13*dir,-.011,f,w*.5,h*.5,0]],
   [.5,[x+offset*.5,-44.36,1.7,.21*dir,0,f,w*.5,h*.5,0]],
   [.7,[x+offset-.52*dir,-45.37,1.72,.089*dir,-.011,f,w*.5,h*.5,0]],
   [1,to]
 ];
 tween(3230,t=>{
    project(rail(stops,t),prev,0,[[prev,0,clock],[n,offset,0]])
 },finish)
}
listen(document,'click',e=>{
 const a=e.target.closest('a');if(!a||nonPrimary(e)||e.defaultPrevented)return;
 if(a.matches('.open-map,.counter')){
   e.preventDefault();if(busy)return;
   history.pushState({mapOpen:true},'','#map');showMap()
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
   pointerX=e.clientX/w-.5;pointerY=e.clientY/h-.5;request()
 }
},{passive:true});
listen(quiet,'change',()=>{paused=!!rest();if(paused&&anim)anim.elapsed=anim.duration;sync();request()});
async function setup(){
 try{
   if(shared){
     await Promise.allSettled([document.fonts.load('700 42px Space'),document.fonts.load('800 24px Manrope'),document.fonts.load('400 50px Lineup')]);
     if(signal.aborted)return;
     stadium=shared.stadium
   }
   else{
     await Promise.allSettled([$('#speaker').decode(),document.fonts.load('700 42px Space'),document.fonts.load('800 24px Manrope'),document.fonts.load('400 50px Lineup')]);
     if(signal.aborted)return;
     stadium=window.createGround(canvas,true)
   }
   interior=window.makeInterior(canvas,rooms);
   if(stadium.limited)motionBudget=700000;
   body.classList.add(shared?'from-booth':'cold');
   measure();body.classList.add('live');
   const begin=shared?fromBooth(shared.view):atlas(true);
   if(location.hash==='#map'){showMap(begin);return}
   interior.prepare(here);
   if(scrollY>=5||location.hash||rest()){
     project(roomPos(),here);prepareArticle();return
   }
   flyIn(begin)
 }catch(err){
   console.error('Stadium unavailable',err);body.classList.remove('approaching');
   body.classList.add('fallback');stadium=null;routeHash();prepareArticle()
 }
}
setup();
return ()=>{
 controller.abort();cancelAnimationFrame(raf);anim=null;interior?.dispose();
 if(map.open)map.close();
 if(window.Plotly)all('.plotly-graph-div').forEach(c=>Plotly.purge(c));
 window.MathJax?.typesetClear?.([$('article')])
}
};
if(document.body.hasAttribute('data-room'))window.startVisit();
})();
