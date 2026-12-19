// Both frames live in one texture. The video wall and its controls use the
// same UV coordinates, including during the camera move into the end zone.
window.Pregame=(()=>{
 'use strict';
 const ink='#0c1016',white='#fffdf4',orange='#ff5318',gray='#e7e9ef';
 const stories=[...document.querySelectorAll('.profileText p')].map(p=>p.textContent);
 const stops=[...document.querySelectorAll('.vita li')].map(li=>Array.from(li.children,el=>el.textContent));
 const buttons=[...document.querySelectorAll('.boardKey')];
 const profile=document.querySelector('.profileText'),vita=document.querySelector('.vita');
 const W=2200,H=1000;
 const iconPaths=[
  'M12 4h40v40H12zM12 13h40M18 8.5h1m4 0h1M26 23l-6 5 6 5m7-12-3 14m8-12 6 5-6 5 M22 44l-3 7h26l-4-7M14 51h36',
  'M9 32a23 23 0 1 0 46 0 23 23 0 1 0-46 0M32 21l10 7-4 12H26l-4-12zM32 21v-9m10 16 8-3m-12 15 5 7m-17-7-6 7m2-19-8-3M25 10l7 3 7-3M50 18l-1 7 6 7M53 42l-10 4-3 7M24 53l-4-7-9-4M9 32l6-7-1-7',
  'M10 22h44v10H10zM14 32v21h36V32M29 22v31m6-31v31M32 22C30 4 15 6 17 15c1 5 7 7 15 7M32 22c2-18 17-16 15-7-1 5-7 7-15 7',
  'M12 40Q7 34 11 24C14 9 34 4 44 15q8 6 7 17H36l-4 10H20zM39 32l5 19h12l-3-11-13-1M27 32a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  'M11 11h18v18H11zM35 11h18v18H35zM11 35h18v18H11zM35 35h18v18H35z',
  'M11 32a21 21 0 1 0 42 0 21 21 0 1 0-42 0M22 31a10 10 0 1 0 20 0 10 10 0 1 0-20 0M39 37l9 8',
  'M5 24l27-12 27 12-27 12zM15 30v13q17 12 34 0V30M55 27v16m-2 4h4'
 ].map(d=>new Path2D(d));
 function icon(g,i,x,y,size){
   g.save();g.translate(x,y);g.scale(size/64,size/64);
   g.lineJoin='round';g.lineCap='round';g.lineWidth=3.5;g.strokeStyle='#ff8049';
   g.stroke(iconPaths[i]);g.restore()
 }
 function text(g,s,x,y,sz,font='Space',weight=600,color=white,track=0,align='left',max=4000){
   g.textAlign=align;g.textBaseline='alphabetic';
   g.font=weight+' '+sz+'px '+font+',sans-serif';g.letterSpacing=track+'px';g.fillStyle=color;
   g.fillText(s,x,y,max)
 }
 function fill(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function poly(g,pts,c){
   g.beginPath();for(let j=0;j<pts.length;j+=2)j?g.lineTo(pts[j],pts[j+1]):g.moveTo(pts[j],pts[j+1]);
   g.closePath();if(c){g.fillStyle=c;g.fill()}
 }
 function grad(g,x,y,X,Y,...stops){
   const a=g.createLinearGradient(x,y,X,Y);stops.forEach((stop,i)=>a.addColorStop(i/(stops.length-1),stop));return a
 }
 function stripes(g,x,y,h){
   for(const [dx,w,col] of [[0,15,white],[15,38,'#28140f'],[53,15,white]]){
     poly(g,[x+dx,y,x+dx+w,y,x+dx+w-h*.22,y+h,x+dx-h*.22,y+h],col)
   }
 }
 // The portrait and the orange jersey stripes remain fixed between frames.
 function headshot(g,photo,compact,narrow){
   g.save();
   if(narrow)g.translate(-161,0);
   const right=compact?750:979,bottom=compact?333:1000,cut=compact?0:171;
   poly(g,[-4,0,right,0,right-cut,bottom,-4,bottom]);g.clip();
   fill(g,-4,0,right+6,bottom,grad(g,0,0,right,bottom,'#b32906','#ff4c0b','#ff7525'));
   g.save();g.scale(compact?.49:1,compact?.49:1);
   g.transform(1,0,-.18,1,0,0);
   g.strokeStyle='#fff1d640';g.lineWidth=4;g.font='400 1050px Lineup';g.letterSpacing='-16px';g.strokeText('RD',-30,912);
   for(let y=0;y<1000;y+=10){
     g.fillStyle='#42120051';
     for(let x=0;x<1050;x+=10){
       const r=Math.max(0,3.4-.0085*(x+y*.43));if(r>.25)g.fillRect(x,y,r*1.7,r*1.7)
     }
   }
   g.restore();
   if(!compact){
     stripes(g,861,-1,bottom+3);
     poly(g,[0,0,90,0,0,475],'#ff936735');
     poly(g,[938,0,976,0,806,1000,770,1000],'#ffdbb647')
   }else{
     stripes(g,306,0,334);fill(g,740,0,10,333,'#ff8644')
   }
   if(photo.naturalWidth){
     const wide=compact?388:1052,ax=compact?-33:narrow?-20:-87,ay=compact?-66:-174;
     g.save();
     // Leave out the outer margin of the headshot along the sky.
     poly(g,[ax+wide*.27,ay,ax+wide*.73,ay,ax+wide*.73,ay+wide*.55,
       ax+wide*.93,ay+wide*.75,ax+wide*.93,ay+wide*1.5,ax,ay+wide*1.5,
       ax,ay+wide*.75,ax+wide*.27,ay+wide*.55]);g.clip();
     g.shadowColor='#1c100e7a';g.shadowBlur=compact?10:26;g.shadowOffsetX=-6;
     g.drawImage(photo,ax,ay,wide,wide*1.5);g.restore()
   }
   if(!compact){
     fill(g,0,514,940,486,grad(g,0,514,0,995,'#11141800','#150e0d89','#0b0b0ffb'));
     g.save();g.transform(1,0,-.105,1,80,0);
     text(g,'RISHAV DUTTA',narrow?525:446,843,152,'Lineup',400,white,1,'center',narrow?598:726);g.restore();
     text(g,'CLEVELAND BROWNS',narrow?512:429,935,42,'Space',700,white,6,'center',narrow?560:680);
     if(!narrow){fill(g,63,915,69,8,orange);fill(g,725,915,69,8,orange)}
   }else{
     g.save();g.transform(1,0,-.105,1,25,0);
     text(g,'RISHAV',355,130,103,'Lineup',400,ink,.4);
     text(g,'DUTTA',350,249,133,'Lineup',400,white,.4);
     g.restore();text(g,'CLEVELAND BROWNS',356,304,31,'Space',700,ink,1.4,'left',350);
   }
   if(!compact)poly(g,[972,0,989,0,818,1000,801,1000],orange);
   g.restore()
 }
 function paragraph(g,s,x,y,size,leading,width,lines){
   const layout=()=>{
     g.font='520 '+size+'px Manrope,sans-serif';g.letterSpacing=(-.011*size)+'px';
     const rows=[];let row='';
     for(const word of s.split(' ')){
       if(row&&g.measureText(row+' '+word).width>width){rows.push(row);row=''}
       row+=(row?' ':'')+word
     }
     if(row)rows.push(row);return rows
   };
   let rows=layout();
   while(rows.length>lines&&size>20){size-=.5;rows=layout()}
   rows.forEach((r,i)=>text(g,r,x,y+leading*i,size,'Manrope',520,gray,-.011*size));
   return rows.length
 }
 function regions(compact,narrow){
   // Coordinates of the active switch and project link on the LED face.
   if(narrow)return [[875,34,710,133],[1591,34,561,133],[850,670,1310,320]];
   return compact?[[732,347,393,88],[1139,347,327,88],[738,776,726,219]]:
                  [[1040,60,600,126],[1647,60,468,126],[983,704,1131,271]]
 }
 function panel(g,photo,mode,career){
   const compact=mode==='tall',narrow=mode==='wide';
   fill(g,0,0,W,H,grad(g,0,950,2200,0,'#0a0d13','#111822','#090c10'));
   if(compact){
     for(const x of [0,1475]){
       fill(g,x,0,725,1000,grad(g,0,0,0,1000,'#4e1c0e','#e6420a','#631a08'));
       for(let a=0;a<725;a+=45)fill(g,x+a,0,9,1000,'#25120855')
     }
     for(const x of [687,1480]){
       fill(g,x,0,33,H,'#160f11');fill(g,x+4,0,4,H,'#eedddd');fill(g,x+25,0,4,H,white)
     }
     g.save();g.translate(725,0)
   }
   const start=compact?37:narrow?881:1048,end=compact?713:narrow?2150:2114;
   fill(g,compact?0:920,0,compact?750:1280,1000,grad(g,0,0,800,980,'#202730','#0c1119'));
   if(!compact)poly(g,[1954,0,2200,0,2200,1000,1746,1000],'#ffffff04');
   headshot(g,photo,compact,narrow);
   const baseline=compact?408:narrow?115:141,rule=compact?433:narrow?155:187;
   const active=career?1:0;
   for(let i=0;i<2;i++){
     const [x,y,w]=regions(compact,narrow)[i],s=x-(compact?725:0);
     const on=active===i;
     fill(g,s,rule,w,on?(compact?7:10):3,on?orange:'#ffffff47');
     const tx=s+(compact?9:16);
     text(g,i?'CAREER':'OFF THE FIELD',tx,baseline,compact?40:69,'Lineup',400,on?white:'#bfc5cd',compact?1.3:2,'left',w*.82);
     const rx=s+w-(compact?44:72),ry=baseline-(compact?15:30),a=compact?12:18;
     g.save();g.beginPath();g.strokeStyle=on?orange:'#c8cfda';g.lineWidth=compact?4:6;g.lineJoin='round';
     if(on){g.moveTo(rx-a,ry-a*.55);g.lineTo(rx,ry+a*.55);g.lineTo(rx+a,ry-a*.55)}
     else{g.moveTo(rx-a*.55,ry-a);g.lineTo(rx+a*.55,ry);g.lineTo(rx-a*.55,ry+a)}
     g.stroke();g.restore()
   }
   if(!career){
     const labels=['How I started','Other sports','December tradition'];
     for(let i=0;i<3;i++){
       const y=(compact?453:narrow?187:245)+i*(compact?168:narrow?249:234);
       const x=compact||narrow?start:start+105,lim=end-x;
       if(!compact&&!narrow)icon(g,i,start-8,y-1,84);
       text(g,labels[i].toUpperCase(),x,y+(compact?30:42),compact?27:narrow?44:33,'Space',700,'#ff8951',compact?1.6:3.2);
       if(i===2){
         const len=compact?156:213,yy=y+(compact?31:43);
         text(g,'View build',end-5,yy,compact?26:narrow?42:34,'Manrope',700,white,0,'right',len);
         fill(g,end-(compact?141:187),yy+9,compact?139:184,3,orange)
       }
       paragraph(g,stories[i],x,y+(compact?76:105),compact?32.5:narrow?56:46,compact?38:narrow?65:58,lim,i===2?3:2)
     }
   }else{
     stops.forEach(([team,role,year],i)=>{
       const y=(compact?458:narrow?194:223)+i*(compact?126:narrow?199:187);
       const x=compact||narrow?start:start+105;
       if(i)fill(g,start,y-(compact?12:20),end-start,2,'#e8f1fa3d');
       if(!compact&&!narrow)icon(g,3+i,start-8,y+26,84);
       text(g,team,x,y+(compact?35:60),compact?36:narrow?67:56,'Space',700,white,-.9,'left',compact?451:narrow?874:622);
       text(g,year.replace(' – ','–'),end,y+(compact?34:57),compact?26.5:narrow?43:33,'Mono',400,'#ff905d',0,'right',compact?203:narrow?337:292);
       if(compact&&i===3){
         const [degree,minor]=role.split(', ');
         text(g,degree,x,y+76,31,'Manrope',520,gray,-.25);
         text(g,minor[0].toUpperCase()+minor.slice(1),x,y+112,31,'Manrope',520,gray,-.25)
       }else paragraph(g,role,x,y+(compact?78:narrow?139:122),compact?31.5:narrow?49:39,compact?33:46,end-x,1)
     })
   }
   if(compact)g.restore();
   for(let y=1;y<H;y+=5)fill(g,0,y,W,.85,'#00000026')
 }
 function make(g,photo,compact){
   for(let i=0;i<2;i++){
     g.save();g.translate(0,i*1024);g.scale(2048/W,1024/H);
     g.beginPath();g.rect(0,0,W,H);g.clip();
     panel(g,photo,compact,i);g.restore()
   }
 }
 let page=-1,amount=0,since=0,from=0;
 function cue(progress,instant){
   const next=Number(progress>=.48);
   if(next!==page){
     if(page===-1)amount=next;
     page=next;since=performance.now();from=amount;
     buttons.forEach((b,i)=>{if(i===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
     profile.hidden=!!page;vita.hidden=!page
   }
   const k=instant?1:Math.min(1,(performance.now()-since)/410);
   amount=from+(page-from)*(k*k*(3-2*k));
   if(k<1&&from!==page)window.tourQueue();
   return amount
 }
 function bind(P,mode){
   const toScreen=(u,v)=>P(-79.33,26-52*u/W,42.26-23.71*v/H);
   regions(mode==='tall',mode==='wide').forEach(([x,y,w,h],i)=>{
     const b=buttons[i],A=toScreen(x,y),B=toScreen(x+w,y),C=toScreen(x+w,y+h),D=toScreen(x,y+h);
     const l=Math.min(A[0],D[0]),r=Math.max(B[0],C[0]),t=Math.min(A[1],B[1]),bottom=Math.max(C[1],D[1]);
     b.style.left=l+'px';b.style.top=t+'px';b.style.width=r-l+'px';b.style.height=bottom-t+'px';
     b.style.clipPath='polygon('+[A,B,C,D].map(p=>(p[0]-l)+'px '+(p[1]-t)+'px').join(',')+')'
   })
 }
 return {make,cue,bind}
})();
