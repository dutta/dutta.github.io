// Every numbered stop has a fixed location on the suite level, in stadium coordinates.
(()=>{
 'use strict';
 const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
 const index=Number(document.body.dataset.room),scene=$('.set'),canvas=$('.set canvas'),map=$('#map'),inspect=$('.inspect'),
       route=$('.travel'),body=document.body,pins=all('.pin'),doors=all('.door'),mast=$('.mast');
 const places=[[-61,-50],[-21,-54],[21,-54],[61,-50],[84,0],[61,50],[21,54],[-21,54],[-61,50],[-84,0]];
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=t=>Math.min(Math.max(t,0),1),mix=(a,b,t)=>a+(b-a)*t,ease=t=>clamp(t)**2*(3-2*clamp(t)),rad=Math.PI/180;
 let stadium,width,height,small=false,raf=0,focus=index,mode=0,departing=false,ready=false;
 const dim=()=>{if(!departing)mast.classList.toggle('past',scrollY>70)};
 window.addEventListener('scroll',dim,{passive:true});dim();
 // The near shot looks across the field from this room. The high shot fits the pinboard.
 function draw(q,from=index,to=index,progress=0){
   if(!stadium)return;
   const [ax,ay]=places[from],[bx,by]=places[to],t=ease(progress);
   const x=mix(ax,bx,t),y=mix(ay,by,t);
   const stage=mode===2,offset=stage?.5:small?.5:.701,cy=stage?.455:small?.226:.51;
   const span=stage?Math.max(258,196*width/height):small?Math.max(262,155*width/(height*.36)):Math.max(413,202*width/height);
   const yaw=(mix(-24+12*x/84,-6,q)+Math.sin(t*Math.PI)*7)*rad,el=mix(39,small?65:58,q)*rad;
   const arrival=stage?ease((progress-.59)/.41):0,d=mix(mix(128,60,arrival),470,q);
   stadium.draw({w:width,h:height,x:x*mix(.59,1,arrival)*(1-q),y:y*mix(.7,1,arrival)*(1-q),z:mix(mix(11,23,arrival),18,q),
     c:Math.cos(yaw),s:Math.sin(yaw),ce:Math.cos(el),se:Math.sin(el),d,f:width*d/mix(mix(small?146:187,64,arrival),span,q),
     u:width*mix(mix(.56,.5,arrival),offset,q),v:height*mix(.5,cy,q)});
   if(mode===1){
     for(let j=0;j<places.length;j++){
       const [u,v]=stadium.project(...places[j],23);
       pins[j].style.left=u+'px';pins[j].style.top=v+'px';
       pins[j].style.opacity=clamp((q-.72)/.28)
     }
     map.classList.add('mapped')
   }
   if(stage){
     const [u,v]=stadium.project(...places[to],23);
     route.style.setProperty('--x',u+'px');route.style.setProperty('--y',v+'px');
     route.style.setProperty('--ring',ease((t-.24)/.28)*ease((1-t)/.15))
   }
 }
 function size(){
   width=scene.clientWidth;height=scene.clientHeight;
   small=matchMedia('(max-width:850px), (max-aspect-ratio: 11/10)').matches;
   const dpr=Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(1980000/(width*height)));
   canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
   if(!departing)draw(mode?1:0)
 }
 window.addEventListener('resize',size);
 async function prepare(){
   try{
     await Promise.allSettled([$('#speaker').decode(),document.fonts.load('700 27px Space'),document.fonts.load('800 20px Manrope'),document.fonts.load('400 50px Lineup')]);
     stadium=window.createGround(canvas,null);size();ready=true
   }catch{map.classList.remove('mapped');stadium=null}
 }
 function transition(duration,paint,end=()=>{}){
   cancelAnimationFrame(raf);
   if(!ready||quiet.matches){paint(1);end();return}
   const start=performance.now();
   function loop(now){
     const t=clamp((now-start)/duration);paint(t);
     if(t<1)raf=requestAnimationFrame(loop);else end()
   }
   raf=requestAnimationFrame(loop)
 }
 function highlight(i){
   focus=i;
   [...pins,...doors].forEach(a=>a.classList.toggle('active',Number(a.dataset.to)===focus))
 }
 for(const a of [...doors,...pins]){
   for(const event of ['focus','pointerenter'])a.addEventListener(event,()=>highlight(+a.dataset.to));
   a.addEventListener('pointerleave',()=>highlight(index))
 }
 const manual=e=>e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button>0;
 function openMap(){
   if(map.open||departing)return;
   mode=1;body.classList.add('map-active');map.showModal();
   const current=$('.directory .door[aria-current]');
   current.focus({preventScroll:true});current.scrollIntoView({block:'nearest',behavior:'instant'});highlight(index);
   size();transition(630,t=>draw(ease(t)))
 }
 let enterCurrent=false;
 function closeMap(){
   if(!map.open)return;
   mode=0;map.close();body.classList.remove('map-active');size();transition(450,t=>draw(1-ease(t)));
   if(enterCurrent){
     enterCurrent=false;
     requestAnimationFrame(()=>{scrollTo({top:0,behavior:'instant'});$('.read').focus({preventScroll:true})})
   }else $('.open-map').focus({preventScroll:true})
 }
 function dismissMap(e){
   e?.preventDefault();
   if(history.state?.roomMap)history.back();
   else{if(location.hash==='#map')history.replaceState(null,'',location.pathname+location.search);closeMap()}
 }
 $('.open-map').onclick=e=>{
   if(manual(e))return;
   e.preventDefault();history.pushState({roomMap:true},'','#map');openMap()
 };
 map.oncancel=dismissMap;
 map.querySelector('.exit').onclick=dismissMap;
 window.addEventListener('hashchange',()=>{if(location.hash==='#map')openMap();else closeMap()});
 $('.model').onclick=()=>inspect.showModal();
 inspect.onclick=()=>inspect.close();
 // The tour uses ordinary documents. Preserve their URLs, native history and media controls.
 function travel(e){
   const a=e.currentTarget,to=Number(a.dataset.to);
   if(manual(e))return;
   if(departing){e.preventDefault();return}
   if(index===to){enterCurrent=true;dismissMap(e);return}
   if(!ready||quiet.matches)return;
   e.preventDefault();
   const overhead=map.open;
   departing=true;mode=2;body.classList.add('flying');
   cancelAnimationFrame(raf);
   if(overhead){map.close();body.classList.remove('map-active')}
   scrollTo({top:0,behavior:'instant'});
   route.querySelector('span').textContent='Room '+doors[to].querySelector('span').textContent;
   route.querySelector('strong').textContent=doors[to].querySelector('strong').textContent;
   const hint=document.createElement('link');hint.rel='prefetch';hint.href=a.href;document.head.append(hint);
   size();
   let navigated=false;
   function go(){if(!navigated){navigated=true;location.assign(a.href)}}
   const backup=setTimeout(go,2300);
   transition(overhead?1050:1500,t=>{
     const lift=overhead?1:ease(t/.39),dive=ease((t-.59)/.41);
     draw(lift*(1-dive),index,to,t);
     route.style.setProperty('--cover',ease((t-.82)/.18))
   },()=>{clearTimeout(backup);go()})
 }
 all('[data-to]').forEach(a=>a.onclick=travel);
 window.addEventListener('pageshow',e=>{
   if(!e.persisted)return;
   departing=false;mode=0;body.classList.remove('flying','map-active');
   route.removeAttribute('style');dim();size();
   if(location.hash==='#map')openMap()
 });
 if(location.hash==='#map')openMap();
 prepare()
})();
