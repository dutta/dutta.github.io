// Project-specific examples, all drawn in stadium coordinates (yards).
window.drawStudy = function({ctx:g,w,h,t,P,at,arc,segment,circle,trace,sample,step,clamp,mix,initial},demo){
 const {index,option,small}=demo, ink='#11191b', cream='#fffdf3', flame='#ff6325', gold='#ffd361', ice='#80dbff';
 const r=Math.max(3.25,Math.min(8.6,Math.min(w,h)*.009)), thickness=Math.max(2,r*.49);
 const end=3.5, release=2.36, fly=clamp((t-release)/(end-release)), tau=Math.PI*2;
 const here=(i,u=t,z=.1)=>P(...at(i,u),z);
 function halo(q,color,radius){
   const gl=g.createRadialGradient(...q.slice(0,2),0,...q.slice(0,2),radius);
   gl.addColorStop(0,color+'ae');gl.addColorStop(.38,color+'59');gl.addColorStop(1,color+'00');
   circle(q,radius,gl)
 }
 function chip(q,text,x=0,y=0,color=cream){
   const size=Math.max(10.5,Math.min(15,r*1.85)),pad=6;
   g.save();g.font=size+'px Mono,monospace';
   const width=Math.ceil(g.measureText(text).width)+2*pad,height=size+7;
   const a=Math.min(w-width-5,Math.max(5,q[0]+x-width/2)),b=q[1]+y-height/2;
   if(x||y)segment(q,[a+width/2,b+height/2],color+'bf',1.15);
   g.fillStyle='#091016ec';g.beginPath();g.roundRect(a,b,width,height,4);g.fill();
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(text,a+width/2,b+height/2+.5);
   g.restore()
 }
 function marker(q,away=false,focus=false,sz=1){
   const n=r*sz;
   circle([q[0]+n*.18,q[1]+n*.24],n*1.2,'#09101262');
   circle(q,n+1.15,ink);
   if(away)circle(q,n*.82,cream,Math.max(1.5,n*.37));
   else circle(q,n,flame);
   if(focus){
     circle(q,n*.38,cream);circle(q,n*1.66,away?cream:flame,1.6)
   }
 }
 function ball(q){
   halo(q,flame,6*r);circle(q,r*1.1,ink);circle(q,r,flame);circle(q,r*.64,cream)
 }
 function line(path,color=flame,weight=thickness){
   trace(path,'#12141872',weight+2);trace(path,color,weight)
 }
 function dash(path,color=cream,weight=1.8){
   g.setLineDash([r*.68,r*.94]);trace(path,color,weight);g.setLineDash([])
 }
 const route=(i,a=0,b=t)=>sample(36,u=>here(i,mix(a,b,u)));
 function patch(path,color,opacity){
   g.save();g.fillStyle=color;g.globalAlpha*=opacity;
   g.beginPath();g.moveTo(path[0][0],path[0][1]);for(const [x,y] of path.slice(1))g.lineTo(x,y);g.closePath();g.fill();g.restore()
 }
 function oval(x,y,a,b){
   return sample(56,u=>P(x+a*Math.sin(tau*u),y+b*Math.cos(tau*u),.08))
 }
 function pave(){
   const receiver=[1,2,5][option],targetTime=Math.min(t+.92,end);
   const qb=at(0,t),from=P(...qb,.15);
   for(const i of [1,2,5]){
     const [x,y]=at(i,targetTime),on=i===receiver;
     const spot=P(x,y,.16),color=on?flame:cream;
     const rays=sample(40,u=>P(mix(qb[0],x,u),mix(qb[1],y,u),.16));
     if(on){
       for(let j=4;j>=1;j--)patch(oval(x,y,j*.91,j*.73),flame,.135);
       halo(spot,flame,6*r);trace(oval(x,y,2.9,2.32),gold,1.5);trace(oval(x,y,1.7,1.36),'#fff5c2cd',1.1);
       line(rays,gold,thickness*.8)
     }else{
       trace(oval(x,y,1.6,1.28),cream+'96',1.2);dash(rays,cream+'c9',1.45)
     }
     if(t<targetTime)dash(route(i,t,targetTime),on?flame:cream+'68');
     line(route(i),on?flame:'#ffa77bca',on?thickness*1.12:thickness*.66)
   }
   for(const i of [1,2,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,20,21])if(i!==receiver)marker(here(i),i>=11,false,.83);
   const point=here(receiver,targetTime);
   marker(here(receiver),false,true,1.13);marker(from,false,true);
   chip(point,['CROSS','GO','FLAT'][option],0,-Math.max(26,r*5.2),gold)
 }
 function coverage(){
   const zone=option===1;
   const chase=u=>{
     const a=at(1,Math.max(0,u-.25)),k=step(0,1.15,u);
     return P(Math.max(4+u*.94,a[0]+1.3),mix(-20,a[1]-.78,k),.1)
   };
   const left=zone?here(11):chase(t),right=here(12),wr=here(1);
   const owner=!zone||t<2.03?left:right;
   if(zone){
     for(const [x,y,a,b] of [[8.5,-18,5.6,5.2],[10.8,-6.9,6.7,6.4]]){
       const shape=oval(x,y,a,b);
       patch(shape,ice,.27);trace(shape,ice+'dc',1.6)
     }
     line(route(12),cream+'c3',thickness*.77)
   }
   line(sample(40,u=>zone?here(11,u*t):chase(u*t)),cream,thickness*.9);
   dash(route(1,t,end),flame+'ce');
   line(route(1),flame,thickness*1.33);
   dash([owner,wr],gold,thickness*.8);
   halo(wr,flame,4*r);marker(wr,false,true,1.3);
   for(const q of zone?[left,right]:[left]){
     if(q===owner)halo(q,ice,4*r);
     marker(q,true,q===owner,1.28)
   }
   chip(owner,zone?(owner===left?'DB 1':'DB 2'):'DB',0,-Math.max(29,r*5.2),ice);
   chip(wr,'WR',0,Math.max(29,r*5.2),'#ff9e67')
 }
 function flight(){
   const qb=at(0,release),target=at(1,end);
   const ground=u=>P(mix(qb[0],target[0],u),mix(qb[1],target[1],u));
   const path=sample(50,u=>arc(P,u)),floor=sample(50,ground);
   patch(path.concat(floor.reverse()),flame,.18);
   for(let i=1;i<12;i++)segment(ground(i/12),arc(P,i/12),'#ffce9c6e',1);
   dash(floor,cream+'a0',1.5);
   for(const [i,reach] of [[0,2.1],[1,3.02],[16,2.55]]){
     const low=here(i,t,0),high=here(i,t,reach);
     circle(low,r*1.28,'#0c161884');segment(low,high,i===16?cream:'#ff8648',thickness);
     marker(high,i===16,true,1.07);
     if(i===16)chip(low,'LB',0,Math.max(26,4.5*r))
   }
   line(path,'#ffa268',thickness*.78);
   dash(path,'#ffe3c4',1.15);
   if(t>=release)line(sample(42,u=>arc(P,u*fly)),flame,thickness*1.42);
   const q=t<release?here(0,t,2.1):arc(P,fly);
   ball(q);
   chip(arc(P,.565),option?'PASS':'13.0 FT',0,-Math.max(25,4.7*r),gold)
 }
 function drive(){
   const los=[-13,-9,-6],gain=[4,3,7],x=los[option],next=x+gain[option];
   function stripe(a,color){
     line([P(a,-12),P(a,12)],color,thickness*.74)
   }
   patch([P(x,-12),P(x,12),P(next,12),P(next,-12)],flame,.28);
   stripe(x,ice);stripe(-3,gold);
   chip(P(x,-11.7),['1ST & 10','2ND & 6','3RD & 3'][option],-r*2,-2.6*r,ice);
   chip(P(-3,11.7),'1ST DOWN',0,2.6*r,gold);
   const routes=[
     [[-17,1],[-15,0],[-13,-.5],[-11.5,-2.4],[-9,-3]],
     [[-13,-3],[-14,-3],[-6,7]],
     [[-10,7],[-11,7],[1,-4]]
   ];
   for(let i=0;i<=option;i++){
     const selected=i===option,pts=routes[i].map(([a,b])=>P(a,b,.12)),last=pts.at(-1);
     if(selected){
       line(pts,flame,thickness*1.5);
       if(i>0)dash(pts,cream,thickness*.55);
       marker(pts[0],false,true);ball(last);
       chip(last,'+'+gain[i]+' YD',Math.max(32,6*r),-3*r,'#ffa561')
     }else{
       dash(pts,cream+'b8',thickness*.67);circle(last,r*.76,cream)
     }
   }
 }
 function replay(){
   for(let i=0;i<initial.length;i++){
     const a=i===1?flame:i<11?'#ff945fe6':'#fffdf3d2';
     if(t>0)line(route(i),a,i===1?thickness*1.45:thickness*.64)
   }
   for(let i=0;i<initial.length;i++)marker(here(i),i>=11,i===1||i===0);
   if(t>=release){
     dash(sample(40,u=>arc((x,y)=>P(x,y,.1),u*fly)),gold,2.3);ball(arc((x,y)=>P(x,y,.1),fly))
   }
   chip(here(1),'WR 11',0,-Math.max(25,4.4*r),'#ffad76');chip(here(0),'QB',0,Math.max(25,4.4*r))
 }
 function omaha(){
   const runs=[[-8,-5],[-10,3],[-12,-3],[-4,10],[-9,6],[-16,4],[-7,-1],[-11,-12],[1,-10],[-13,8],[-6,14],[-13,-8],[-1,1],[-9,-16]];
   const passes=[[8,-17],[-2,-11],[6,-8],[4,0],[7,19],[-7,17],[11,6],[-2,9],[-7,-19],[-5,4],[2,14],[-5,-6],[1,-20],[10,-3]];
   const origin=P(-18,0,.12),fan=option?passes:runs;
   line([P(-15,-22),P(-15,22)],ice,thickness*.59);
   dash([P(-5,-22),P(-5,22)],gold,.63*thickness);
   for(const [x,y] of fan){
     const point=P(x,y,.12),long=x>=-5;
     const path=option?[origin,point]:[origin,P(-15.7,y*.15),P(-14.8,y*.36),point];
     const color=long?gold:'#ff8346';
     trace(path,color+'bd',thickness*.79);
     if(long)halo(point,gold,3*r);
     circle(point,r*.93,ink);circle(point,r*.78,color);if(long)circle(point,r*.39,cream)
   }
   chip(P(-5,-18),'+10 YD',0,Math.max(20,3.9*r),gold);
   marker(origin,false,true,1.14);
   chip(P(-15,17),'LOS',0,Math.max(23,4*r),ice)
 }
 g.save();g.lineCap='round';g.lineJoin='round';
 const draw={0:pave,1:coverage,2:flight,4:drive,5:replay,10:omaha}[index];
 if(draw)draw();g.restore()
};
