(()=>{
 'use strict';
 const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
 const root=$('#feature'),screen=$('.screen'),scene=$('.scene'),bowl=$('#bowl'),canvas=$('#field'),ctx=canvas.getContext('2d'),portrait=$('#portrait'),
       intro=$('.intro'),signature=$('.signature'),motion=$('.motion'),gloom=$('.gloom'),shade=$('.shade'),header=$('.mast'),nav=all('.mast nav a'),
       rail=$('.rail'),time=$('.elapsed'),legend=$('.legend'),chapters=all('.story article'),bio=$('.identity'),
       room=$('.boxOffice'),frame=$('.frame'),desk=$('.desk'),book=$('.notebook'),sheet=$('.clipboard'),enlarge=$('.leanIn'),contact=$('#contact'),ticket=$('.card');
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=n=>clamp(n)**2*(3-2*clamp(n)),range=(a,b,x)=>ease((x-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t,
       px=n=>n.toFixed(2)+'px',alpha=(e,v)=>e.style.opacity=clamp(v).toFixed(3),move=(x,y)=>'translate3d('+px(x)+','+px(y)+',0)',rad=Math.PI/180;
 let w,h,head,small,dpr,layout,ground,raf=0,still=false,drag=null,offset=0,tilt=0,px0=0,py0=0,mx=0,my=0,phase=0;
 // Keep wheel and touch scrolling direct. When About is opened as a link,
 // hold the wider end-zone shot briefly before pushing in to readable size.
 let arrival=location.hash==='#about',started=0;
 $('.mast a[href="#about"]').addEventListener('click',()=>{
    arrival=phase<4.12||phase>5.7;started=0
 });
 for(const e of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(e,()=>arrival=false,{passive:true});
 function show(el,value,interactive=true){
   const on=value>.001;
   if(el.inert===(on&&interactive))el.inert=!(on&&interactive);
   el.style.visibility=on?'visible':'hidden';alpha(el,value)
 }
 function queue(){if(root.isConnected&&!raf)raf=requestAnimationFrame(update)}
 function measure(){
   if(!root.isConnected)return;
   w=screen.clientWidth;h=screen.clientHeight;
   if(!w||!h)return;
   small=matchMedia('(max-aspect-ratio: 9/10),(max-width:760px) and (orientation:portrait)').matches;
   head=header.offsetHeight/1.17;
   dpr=Math.max(1,Math.min(2,devicePixelRatio||1,Math.sqrt(3300000/(w*h))));
   for(const c of [bowl,canvas]){
     const ww=Math.round(w*dpr),hh=Math.round(h*dpr);
     if(c.width!==ww||c.height!==hh){c.width=ww;c.height=hh}
   }
   ctx.setTransform(dpr,0,0,dpr,0,0);
   // Hold the camera near the wall while the second frame plays.
   const extra=1.06;
   const readTop=Math.max(head+Math.max(32,w*.023),Math.min(.242*h,(h+head-sheet.offsetHeight)/2));
   const paperScroll=Math.max(0,readTop+sheet.offsetHeight+.072*h-h);
   layout={readTop,extra,paperScroll,bw:book.offsetWidth,bh:sheet.offsetHeight};
   const jumps={story:1.28,research:1.28,about:4.65,headset:4.65,career:5.08+extra,booth:6.55+extra,projects:7.72+extra};
   for(const [id,pos] of Object.entries(jumps))$('#'+id).style.setProperty('--jump',px(pos*h));
   root.style.setProperty('--stage',px(h*(8.98+extra)+paperScroll));queue()
 }
 // Shot positions. Each row is [scroll, target in yards, azimuth, elevation,
 // distance, visible width in yards, horizontal framing, vertical framing].
 function narrowWall(){return !small&&(w<=990||h<=590)}
 function camera(p,travel,zoom){
   const {readTop}=layout,tall=small,aspect=w/h;
   const opening=tall?Math.max(180,aspect*324):Math.max(322,172*aspect);
   const focus=tall?.5:.688,center=tall?.646:.497;
   const boardY=tall?.488:narrowWall()?.551:.481;
   const boardSpan=tall?Math.max(19.75,aspect*41.3):narrowWall()?Math.max(55.7,aspect*34):Math.max(74,aspect*46.4);
   const drift=(travel-.5)*(tall?2:5);
   const boothSpan=tall?Math.max(75,aspect*129):Math.max(176,aspect*91);
   const walk=[
     [0,0,0,9,34,41,350,opening,tall?.5:.685,tall?.656:.501],
     [.58,0,0,6,63,49,175,tall?128:198,focus,tall?.65:.494],
     [1.24,4,-1,0,77,59,84,tall?63:106,focus,center],
     [2.14,6,-1,0,42,67,55,tall?58:87,focus,center],
     [2.51,6,-2,0,24,49,46,tall?55:83,focus,center],
     [3.23,4,-2,2.55,1,12,32,tall?32:45,focus,tall?.645:.515],
     [3.51,4,-2,2.6,-4,11,32,tall?32:45,focus,tall?.645:.514],
     [3.99,-22,0,8,-57,3,47,tall?58:88,tall?.5:.624,tall?.535:.462],
     [4.15,-66,0,16,-77,-8,86,tall?70:124,.5,tall?.55:.54],
     [4.55,-79.33,0,30.405,-87-drift,tall?-6:-7.4,85,boardSpan,.5,boardY],
     [5.40,-79.33,0,30.405,-92.5-drift,tall?-5:-5.8,84,boardSpan*.990,.5,boardY],
     [5.88,-23,-2,8,-47,13,50,tall?87:122,tall?.5:.564,.483],
     [6.41,0,0,0,-2,26,59,boothSpan,.5,.421],
     [6.78,0,0,0,0,26,59,boothSpan,.5,.421],
     [7.7,0,0,0,0,26,59,boothSpan,.5,.421]
   ];
   const idx=Math.max(0,walk.findLastIndex(q=>q[0]<=p)),a=walk[idx],b=walk[Math.min(walk.length-1,idx+1)];
   const k=b===a?0:clamp((p-a[0])/(b[0]-a[0]));
   const k2=idx===0?mix(k,ease(k),.6):idx===8||idx===10?ease(k):mix(k,ease(k),.57);
   const [,x,y,z,yaw,elev,d,sw,ax,ay]=a.map((n,i)=>mix(n,b[i],k2));
   const gain=1-range(.02,.86,p),a1=(yaw+gain*((offset%360+540)%360-180+mx*3.6))*rad;
   const e=(elev+gain*(tilt+my*1.55))*rad;
   return {x,y,z,d,w,h,c:Math.cos(a1),s:Math.sin(a1),ce:Math.cos(e),se:Math.sin(e),u:w*ax,v:h*ay-zoom*(h*.665-readTop+h*.095),f:w*d/sw*(1+.055*zoom)}
 }
 // Screen-space bloom is attached to the projected physical lights.
 function radiance(camera){
   const P=ground.project;
   ctx.save();ctx.globalCompositeOperation='lighter';
   for(let [x,y,z,sign] of ground.lights){
     const [u,v,k,d]=P(x,y,z);
     if(d<5||k>38||u<-w*.35||u>w*1.35||v<-h*.5||v>h*1.2)continue;
     const face=clamp(.34+.66*sign*(y-camera.y-camera.c*camera.ce*camera.d)/d+.32*camera.se);
     if(face<.05)continue;
     let size=Math.max(28,Math.min(w*.33,k*34));
     const grad=ctx.createRadialGradient(u,v,0,u,v,size);
     grad.addColorStop(0,'#f0faffbd');grad.addColorStop(.18,'#c4e1ff52');grad.addColorStop(.45,'#a0c3ed20');grad.addColorStop(1,'#a2c3fc00');
     ctx.globalAlpha=face;ctx.fillStyle=grad;ctx.fillRect(u-size,v-size,2*size,2*size);
     ctx.save();ctx.translate(u,v);const A=P(x+3,y,z);ctx.rotate(Math.atan2(A[1]-v,A[0]-u));ctx.scale(1.4,.053);ctx.translate(-u,-v);ctx.fillRect(u-size,v-size,2*size,2*size);ctx.restore()
   }
   ctx.restore()
 }
 function lamps(strength){
   if(strength<.01)return;
   ctx.save();ctx.globalCompositeOperation='lighter';
   const P=ground.project;
   for(let s of [-1,1])for(let j of [0,1]){
     const y=s*(16.35+j*8.12);
     const [x,v,k,d]=P(-80.12,y,45.51);
     if(d<1||x<-14*k||x>w+14*k||v<-12*k||v>h+12*k)continue;
     const r=k*11;
     ctx.globalAlpha=strength*.83;
     const flare=ctx.createRadialGradient(x,v,0,x,v,r);
     flare.addColorStop(0,'#f4fbffd1');flare.addColorStop(.17,'#c1dff57a');
     flare.addColorStop(.44,'#a2c4e428');flare.addColorStop(1,'#9dc4ff00');
     ctx.save();ctx.translate(x,v);ctx.scale(1.34,.8);ctx.translate(-x,-v);ctx.fillStyle=flare;
     ctx.fillRect(x-r,v-r,r*2,r*2);ctx.restore();
     ctx.translate(x,v);ctx.scale(2.4,.042);ctx.translate(-x,-v);ctx.fillStyle=flare;
     ctx.fillRect(x-r,v-r,r*2,r*2);ctx.setTransform(dpr,0,0,dpr,0,0)
   }
   ctx.restore()
 }
 // Small pinpoints in the stands during the introduction. The projection
 // stays fixed between camera moves, so only the light layer repaints.
 let ambient=0;
 const glimpses=Array.from({length:68},(_,j)=>{
   const a=(j*.7548776662)%1;
   const y=46*((j*.61803398875)%1)*2-46;
   const r=19+a*13,delta=Math.max(0,Math.abs(y)-20);
   return [-50-Math.sqrt(Math.max(50,r*r-delta*delta)),y,3.9+8.45*a]
 });
 function crowd(p){
   if(still||p<4.04||p>5.58||document.hidden)return;
   const now=performance.now()/1000,P=ground.project;
   ctx.save();ctx.globalCompositeOperation='lighter';
   for(let j=0;j<glimpses.length;j++){
     const u=(now*.24+j*.71)%1;
     if(u>.103)continue;
     const [x,y,k,d]=P(...glimpses[j]);
     if(d<0||x<-10||x>w+10||y<.48*h||y>h+10)continue;
     const intensity=Math.sin(u*30)**2;
     ctx.globalAlpha=intensity*.84;
     const radius=Math.min(13,Math.max(5,.73*k));
     const glow=ctx.createRadialGradient(x,y,0,x,y,radius);
     glow.addColorStop(0,'#f4ffff');glow.addColorStop(.15,'#c2f1ffbc');
     glow.addColorStop(.32,'#a4dff750');glow.addColorStop(1,'#7cafff00');
     ctx.fillStyle=glow;ctx.fillRect(x-radius,y-radius,2*radius,2*radius);
     ctx.fillStyle='#e2f3ff74';ctx.fillRect(x-radius*.62,y-.42,radius*1.24,.84)
   }
   ctx.restore();
   if(!ambient)ambient=setTimeout(()=>{ambient=0;queue()},50)
 }
 document.addEventListener('visibilitychange',queue);
 function projects(p,zoom,slip){
   const {readTop,bw,bh}=layout;
   const opening=range(5.9,6.43,p),deskY=mix(h*.638,readTop-h*.085,zoom)+(1-opening)*h*.48-Math.min(slip*.14,.16*h);
   show(room,range(5.91,6.41,p),p>6.15);
   frame.style.transform='scale('+(1+(1-opening)*.42)+') '+move(0,-zoom*.36*h);
   desk.style.transform=move(0,deskY);
   alpha(enlarge,1-range(0,.28,zoom));
   // Fit the projected sheet between the window sill and the front of the desk.
   const gap=Math.max(52,h*.08),target=Math.max(h*.192,h*.318-gap),depth=Math.max(1880,bh*1.62);
   const narrow=w<=750,r=target/depth;
   // The phone sheet is a single column. Lean it farther back so it can stay wide.
   const desired=Math.min(w*.53,h*.42)/bw;
   const lean=narrow?Math.min(80,(Math.atan(r)+Math.acos(Math.min(1,target/(desired*bh*Math.hypot(1,r)))))/rad):56;
   const pitch=lean*(1-zoom),tilt=(narrow?-.5:-1.1)*(1-zoom);
   const base=Math.min(.69,narrow?desired:w*.49/bw,target/(bh*(Math.cos(lean*rad)+Math.sin(lean*rad)*r)));
   const scale=mix(base,1,zoom);
   const top=mix(h*.638+gap,readTop,zoom)+(1-opening)*h*.48-slip;
   book.style.transform=zoom>=1?'translateY('+Math.round(top)+'px)':move(0,top)+' perspective('+px(depth)+') rotateX('+pitch+'deg) rotateZ('+tilt+'deg) scale('+scale+')';
   const settled=p>7.26;
   room.classList.toggle('approach',p>6.14&&!settled);room.classList.toggle('arrived',settled);
   sheet.inert=!settled;enlarge.tabIndex=settled?-1:0;
   enlarge.style.height=px(Math.min(h,h-top+gap*.57))
 }
 // Fly from the suite to the requested spot on the same field.
 const views={
   0:[8,-1,0,90,58,82,95,50],1:[7,-12,0,80,60,65,59,32],
   2:[3.5,-2,2.3,0,10,38,49,26],4:[-6,0,0,19,52,74,64,37],
   5:[8,0,0,75,54,90,110,58],10:[-3,0,0,90,60,86,105,55]
 };
 function fly(view,demo,q){
   const pos=views[demo.index].slice();
   if(demo.index===2){
     pos[2]*=1-demo.angle;pos[4]+=76*demo.angle;pos[5]+=17*demo.angle
   }
   const [x,y,z,yaw,elev,d,wide,narrow]=pos;
   const span=small?Math.max(narrow,narrow*w/h*2.1):Math.max(wide,wide*w/h*.54);
   const a=mix(Math.atan2(view.s,view.c),yaw*rad,q),e=mix(Math.atan2(view.se,view.ce),elev*rad,q);
   const range=mix(view.d,d,q),sw=mix(w*view.d/view.f,span,q);
   return {x:mix(view.x,x,q),y:mix(view.y,y,q),z:mix(view.z,z,q),w,h,d:range,
     c:Math.cos(a),s:Math.sin(a),se:Math.sin(e),ce:Math.cos(e),f:w*range/sw,
     u:mix(view.u,w*(small?.5:.703),q),v:mix(view.v,h*(small?.229:.452),q)}
 }
 let lastProjection='',lastView,board,depart=0;
 // Slide the desk away, following the same lens that positions the play sheet.
 window.boothCamera={
    get scene(){return ground&&lastView&&{stadium:ground,board,view:lastView}},
    leave(k){
      depart=k;
      window.drawTourNow()
    },
    resume(){depart=0;lastProjection='';measure();window.drawTourNow()}
 };
 function paintFieldProject(demo){
   ctx.clearRect(0,0,w,h);radiance(lastView);
   ctx.save();ctx.fillStyle='#04101542';ctx.fillRect(0,0,w,h);
   window.paintPlay(ctx,w,h,demo.t,ground.project,false,demo);
   ctx.restore()
 }
 function update(){
   raf=0;if(!layout||!root.isConnected)return;
   const live=window.exhibit;
   if(live?.football&&live.mix===1&&ground&&lastProjection===[live.index,live.angle,w,h,dpr].join(':')){
     paintFieldProject(live);return
   }
   const raw=Math.max(0,-root.getBoundingClientRect().top/h),{extra,paperScroll}=layout;
   const travel=extra?clamp((raw-4.78)/extra):0;
   let p=raw-extra*travel;
   phase=p;
   still=document.body.classList.contains('still');
   if(still){p=p<.62?0:p<1.69?1.28:p<2.66?2.14:p<3.81?3.35:p<5.75?4.63:p<7.14?6.55:7.72;offset=tilt=mx=my=0}
   else if(p<.1&&!drag){
    mx+=.12*(px0-mx);my+=.12*(py0-my);
    if(Math.abs(px0-mx)+Math.abs(py0-my)>.01)queue()
   }
   const demo=window.exhibit,flight=demo?demo.mix:0,exit=demo?.football?range(.38,1,flight):0;
   if(demo){
     demo.small=small;
     p=mix(Math.min(p,7.72),6.55,range(0,.46,flight));
   }
   if(arrival&&still)arrival=false;
   if(arrival&&ground&&p>=4.15&&p<4.92&&!demo){
     const now=performance.now();if(!started)started=now;
     const pull=range(200,1570,now-started);
     p=mix(4.15,p,pull);
     if(pull<1)queue();else arrival=false
   }
   const t=still?(p<1.6?1.05:p<2.6?2.15:3.5):3.5*clamp((p-.67)/2.62);
   const zoom=range(6.77,7.7,p)*(1-depart),match=range(.56,1.06,p)*(1-range(3.51,3.83,p));
   const human=range(3.89,4.49,p)*(1-range(5.40,5.82,p)),hero=1-range(.03,.57,p);
   root.style.setProperty('--progress',t/3.5);
   const looking=p<.18&&!still;
   scene.classList.toggle('orbit',looking);
   show(intro,hero,hero>.4);signature.style.transform=move((hero-1)*w*.06,0);
   alpha(gloom,1-range(.26,.83,p));alpha(shade,range(.31,.96,p)*(1-range(3.52,3.97,p)));
   for(let i=0;i<3;i++){
     const a=[.62,1.61,2.57][i],b=[1.61,2.57,3.73][i],opacity=range(a,a+.22,p)*(1-range(b-.14,b,p));
     show(chapters[i],opacity,opacity>.5);chapters[i].style.transform=move(0,(1-opacity)*(p<a+.22?17:-17))
   }
   show(legend,match);show(rail,match);time.textContent=t.toFixed(2)+' s';
   const atBoard=p>4.1&&p<5.65;
   show(bio,Number(atBoard),atBoard);
   const slip=Math.min(paperScroll,Math.max(0,(raw-extra-7.72)*h));
   if(p>5.8){
     projects(p,zoom,slip*(1-depart)*(1-range(0,.41,flight)));
     if(exit>0)show(room,1-range(0,.54,exit),false);
     room.style.transform=exit?'scale('+(1+exit*2.25)+')':'';
   }
   else show(room,0);
   const current=contact.getBoundingClientRect().top;
   header.classList.toggle('onPaper',slip>head*.19||current<h*.95);
   const section=current<h*.68?'#contact':p>=7.16?'#projects':p>=5.82?'#booth':p>=3.82?'#about':p>.58?'#story':'#top';
   for(const a of nav){if(a.hash===section)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
   const f=still?1:range(h,.22*h,current);
   ticket.style.transform=move(0,(1-f)*h*.1)+' rotate('+(-7+5*f)+'deg)';
   if(!ground)return;
   let view=camera(p,travel,zoom);
   if(exit>0)view=fly(view,demo,exit);
   view.ratio=dpr;view.moving=depart>0||(exit>0&&exit<1);
   view.pregame=p>3.83&&p<5.84;view.compact=small?'tall':narrowWall()?'wide':'normal';
   if(view.pregame){
     view.program=window.Pregame.cue(travel,still||!atBoard);
     view.ribbon=still?0:(p-4.49)*.65+travel*.37;
   }
   const key=exit===1?[demo.index,demo.angle,w,h,dpr].join(':'):
     view.pregame?'pregame:'+ [p,travel,view.program,w,h,dpr].join(':'):'';
   if(!key||key!==lastProjection||depart)ground.draw(view);
   lastProjection=key;lastView=view;
   if(exit===1){paintFieldProject(demo);return}
   ctx.clearRect(0,0,w,h);radiance(view);
   if(view.pregame){
     lamps(human);crowd(p);
     if(atBoard)window.Pregame.bind(ground.project,view.compact)
   }
   if(exit>0){
     if(exit>.48){
       ctx.save();ctx.globalAlpha=range(.48,.95,exit);
       ctx.fillStyle='#04101542';ctx.fillRect(0,0,w,h);
       window.paintPlay(ctx,w,h,demo.t,ground.project,false,demo);
       ctx.restore()
     }
     return
   }
   const replay=range(5.83,6.58,p);
   if(p<.69||p>5.83&&p<7.17){
    const fade=p<.69?1-range(.28,.69,p):range(5.83,6.12,p)*(1-range(6.78,7.17,p));
    ctx.save();ctx.globalAlpha=fade;
    window.paintPlay(ctx,w,h,(still&&p>5?1:replay)*3.5,ground.project,true);
    ctx.restore()
   }
   if(match>0){
     ctx.save();ctx.globalAlpha=match;
     const layer=ctx.createLinearGradient(0,h*.2,0,h*.86);
     layer.addColorStop(0,'#01081520');layer.addColorStop(.5,'#08100646');layer.addColorStop(1,'#01040512');
     ctx.fillStyle=layer;ctx.fillRect(0,0,w,h);
     window.paintPlay(ctx,w,h,t,ground.project);
     ctx.restore()
   }
 }
 scene.addEventListener('pointerdown',e=>{
   if(still||phase>=.18||!e.isPrimary||e.button!==0)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:offset,e:tilt};scene.setPointerCapture(e.pointerId);scene.classList.add('grabbed')
 });
 window.addEventListener('pointermove',e=>{
   if(still||phase>=.18)return;
   if(drag&&drag.id===e.pointerId){
      offset=drag.a+(e.clientX-drag.x)/w*260;
      tilt=Math.max(-12,Math.min(27,drag.e-(e.clientY-drag.y)/h*65));
   }else if(e.pointerType==='mouse'){px0=2*e.clientX/w-1;py0=2*e.clientY/h-1}
   queue()
 },{passive:true});
 scene.addEventListener('lostpointercapture',()=>{drag=null;scene.classList.remove('grabbed');queue()});
 document.addEventListener('pointerleave',()=>{px0=py0=0;queue()});
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('motionchange',queue);
 window.addEventListener('resize',measure,{passive:true});
 const observer=new ResizeObserver(measure);for(let el of [screen,sheet])observer.observe(el);
 measure();
 // Scroll the document to expose a project selected by keyboard on narrow screens.
 sheet.addEventListener('focusin',e=>{
    if(!layout||!layout.paperScroll||!e.target.matches('.play:focus-visible'))return;
    const rect=e.target.getBoundingClientRect(),top=head+14,bottom=h-24;
    const dy=rect.top<top?rect.top-top:rect.bottom>bottom?rect.bottom-bottom:0;
    if(dy){
      const slip=Math.min(layout.paperScroll,Math.max(0,(phase-7.72)*h));
      const to=clamp((slip+dy)/layout.paperScroll)*layout.paperScroll;
      window.scrollTo({top:(7.72+layout.extra)*h+to,behavior:'instant'})
    }
 });
 async function initialise(){
   await Promise.allSettled([portrait.decode(),$('#speaker').decode(),document.fonts.load('400 80px Lineup'),document.fonts.load('700 30px Space'),document.fonts.load('800 40px Manrope'),document.fonts.load('400 20px Mono')]);
   lastProjection='';board=window.scoreSystem([]);ground=window.createGround(bowl,portrait,board);measure();
   const jump=document.getElementById(location.hash.slice(1));
   if(!scrollY&&jump?.classList.contains('jump'))jump.scrollIntoView({behavior:'instant'})
 }
 bowl.addEventListener('webglcontextlost',e=>{e.preventDefault();ground=null});
 bowl.addEventListener('webglcontextrestored',initialise);
 window.tourQueue=queue;
 window.drawTourNow=()=>{cancelAnimationFrame(raf);update()};
 initialise()
})();
