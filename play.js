window.paintPlay=function(ctx,w,h,t,P,wide,demo){
 'use strict';
 const PI=Math.PI,tau=PI*2,sin=Math.sin,cos=Math.cos,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),step=(a,b,x)=>smooth((x-a)/(b-a)),mix=(a,b,v)=>a+(b-a)*v;
 const paper='#fffdf4',orange='#ff5a12',carbon='#131618';
 // Positions in yards. x points downfield, y runs between the sidelines, z is height.
 const offense=[
   [-4.5,0,-6,.1],[-1,-19,13,-4],[0,-9,23,-12],[0,19,21,21],[-.3,5,7,14],[-5,3,-1,16],
   [0,-3,-1.7,-5.1],[0,-1.5,-2.4,-2.2],[0,0,-1,-.7],[0,1.5,-1.7,1.3],[0,3,-1,4.3]
 ],defense=[
   [4,-20,9,-18],[5,-9,11.1,-.7],[3.5,20,18.5,20],[11,-5,21,-11],[12,10,18,13],
   [3,.5,5.4,-2.7],[4,6,6.3,11],[1.3,-4,-.8,-5.8],[1.6,-1.4,-.3,-1.5],[1.2,1.8,-.7,1.62],[1.2,3.5,.3,5]
 ],initial=offense.concat(defense);
 const dur=3.5,release=2.36;
 function at(i,t){
   const u=clamp(t/dur),[a,b,c,d]=initial[i];
   if(i===1){
     let turn=clamp((u-.19)/.81);
     return [-1+u*14+sin(PI*u)*2.6,-19+15*turn*turn*(2.22-1.22*turn)]
   }
   if(i===11)return [4+5*step(0,.78,u),-20+3.7*sin(u*2.4)];
   if(i===12)return [5+6.1*u,-9-4*step(0,.43,u)+11.6*step(.45,1.02,u)];
   if(i===16)return [3+2.1*u,.5-2.95*step(.13,.9,u)];
   let phase=i===0?step(0,.49,u):i>=6&&i<11||i>17?step(0,1,u):u;
   return [mix(a,c,phase),mix(b,d,phase)]
 }
 function segment(a,b,c,width=1){
   ctx.strokeStyle=c;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()
 }
 function circle(q,r,c,weight=0){
   ctx.beginPath();ctx.arc(q[0],q[1],r,0,tau);
   if(weight){ctx.strokeStyle=c;ctx.lineWidth=weight;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}
 }
 function trace(path,color,width=1.5){
   ctx.beginPath();path.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 const sample=(count,fn)=>Array.from({length:count+1},(_,k)=>fn(k/count));
 function label(q,name,side,up,col=paper){
   const width=Math.min(w,h)*.045,dx=side*width,dy=up*width*(w<430&&name==='WR 11'?2.35:1),k=[q[0]+dx,q[1]+dy];
   trace([q,k,[k[0]+side*width*.5,k[1]]],col+'ab',1);
   ctx.fillStyle=col;ctx.textAlign=side===1?'left':'right';ctx.textBaseline='middle';
   ctx.font=Math.max(12,Math.min(18,w/97))+'px Mono,monospace';
   const left=k[0]+side*(width*.5+4);
   ctx.lineWidth=3.6;ctx.strokeStyle=carbon;ctx.strokeText(name,left,k[1]);ctx.fillText(name,left,k[1])
 }
 function arc(P,u){
   const a=at(0,release),z=at(1,dur);
   return P(mix(a[0],z[0],u),mix(a[1],z[1],u),mix(2.1,3.02,u)+.5*10.73*(dur-release)**2*u*(1-u))
 }
 function render(t,P){
   const players=initial.map((_,i)=>P(...at(i,t))),unit=players[0][2],
       fly=clamp((t-release)/(dur-release)),overlay=step(1.07,1.48,t)*(1-step(2.04,2.43,t));
   
   if(wide){
     const size=Math.max(1.12,Math.min(4.85,unit*.365));
     ctx.lineJoin='round';ctx.lineCap='round';
     if(t>.02){
       trace(sample(33,u=>P(...at(1,u*t),.08)),orange,Math.max(1.5,size*.72));
       if(t>release){
        ctx.setLineDash([3,4]);trace(sample(24,u=>arc(P,u*fly)),paper,1.5);ctx.setLineDash([]);
        const q=arc(P,fly);circle(q,size*1.2,orange);circle(q,size*.61,paper)
       }
     }
     for(let i=0;i<players.length;i++){
       const q=P(...at(i,t),.88),r=Math.min(size*1.3,q[2]*.37);
       if(q[3]<1)continue;
       circle(q,r+.8,'#0d1417b3');circle(q,r,i<11?orange:paper);
       if(t>3.39&&i===1){circle(q,r*2.15,orange,1.5);circle(q,r*3.2,'#ff8058ab',1)}
     }
     return
   }
   const r=Math.max(3.3,Math.min(11,unit*.48)),large=Math.max(5,r*1.24);
   ctx.lineCap='round';ctx.lineJoin='round';
   for(let i of [1,2,3,4,5,11,12,14,16]){
     const path=sample(32,u=>P(...at(i,t*u),.14));
     ctx.globalAlpha=1-step(2,2.8,t)*.76;trace(path,i===1?orange:i<6?'#ffad7289':'#f8f7ed94',i===1?r*.57:r*.24);ctx.globalAlpha=1
   }
   if(t<1.4){
    ctx.setLineDash([4,5]);segment(players[1],players[t<1.12?11:12],'#ffffffb0',1.3);ctx.setLineDash([])
   }
   if(overlay>0){
    ctx.save();ctx.globalAlpha=overlay;
    for(const [i,c] of [[2,'#f9f9ee9c'],[4,'#fffef195'],[1,'#ff6c28ec'],[3,'#ffefe9a3']]){
      const q=P(...at(i,Math.min(dur,t+.75))),radius=3.6*unit;
      const g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],radius);
      g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');circle(q,radius,g);
      ctx.setLineDash([4,6]);segment(players[0],q,c,1.4);ctx.setLineDash([]);circle(q,radius*.56,c,1)
    }
    ctx.restore()
   }
   const height=step(2.06,2.85,t);
   if(t>=release){
     ctx.setLineDash([3,5]);trace(sample(40,u=>arc(P,u)),'#ff8349a1',1.4);ctx.setLineDash([]);
     for(let u=.1;u<=fly;u+=.1){
       const q=arc(P,u),a=at(0,release),b=at(1,dur);
       segment(P(mix(a[0],b[0],u),mix(a[1],b[1],u)),q,'#ff663850')
     }
   }
   for(const [i,q] of players.entries()){
     if(q[3]<1||q[0]<-50||q[0]>w+50||q[1]<-50||q[1]>h+150)continue;
     const away=i>=11,focus=i===1||i===0,rad=(focus?large:r)*Math.max(.74,1-.18*height),
           reach=i===1&&fly>.5?2.98:i===16?2.55:1.75;
     let v=P(...at(i,t),reach*height);
     if(height>0){
       circle(q,rad*.95,'#0808088c');segment(q,v,away?'#fffff575':'#ff6a319b',Math.max(2,r*.42))
     }
     if(focus)circle(v,rad*1.75,i===1?'#ff6b36ce':'#ffffff75',1.35);
     if(i===1)circle(v,rad*2.5,'#ff753771',1);
     circle(v,rad+1.2,'#0e0e0e');
     if(away){circle(v,rad,carbon);circle(v,rad-1,paper,Math.max(1.5,rad*.33))}
     else{circle(v,rad,i===1?'#ff733a':orange);if(focus)circle(v,rad*.35,paper)}
   }
   if(t>=release){
     trace(sample(44,u=>arc(P,u*fly)),'#29160688',Math.max(4,unit*.35));
     trace(sample(44,u=>arc(P,u*fly)),orange,Math.max(2.2,unit*.23));
     const q=arc(P,fly);
     ctx.save();ctx.shadowColor=orange;ctx.shadowBlur=r*2.8;circle(q,large*.8,orange);circle(q,large*.55,paper);ctx.restore()
   }
   let receiver=P(...at(1,t),(fly>.5?2.98:1.75)*height);
   label(receiver,'WR 11',receiver[0]>w-100?-1:1,-1,'#ff8a51');
   const qb=P(...at(0,t),1.75*height);label(qb,'QB',height>.46&&qb[0]>.485*w?-1:1,1);
   if(t>2.68){
    ctx.globalAlpha=step(2.68,2.94,t);
    const lb=P(...at(16,t),2.55*height);
    circle(lb,r*1.35,'#eeeedd98',1);
    const floor=P(...at(16,t),0);
    const textY=Math.min(h-24,floor[1]+Math.min(68,h*.165));
    segment([floor[0],floor[1]+4],[floor[0],textY-13],'#f8f7eda0');
    ctx.font=Math.max(12,Math.min(18,w/97))+'px Mono,monospace';ctx.textAlign='center';ctx.fillStyle=paper;
    const tag=w<430?'LB':'LINEBACKER';ctx.strokeStyle=carbon;ctx.lineWidth=4;ctx.strokeText(tag,floor[0],textY);ctx.fillText(tag,floor[0],textY);
    ctx.globalAlpha=1
   }
   return players
 }

 if(demo)return window.drawStudy({ctx,w,h,t,P,at,arc,segment,circle,trace,sample,step,clamp,mix,label,initial},demo);
 render(t,P)
};
