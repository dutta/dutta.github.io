// The screen, loudspeakers, frame and floodlights sit in the same perspective as the stands.
window.scoreSystem=function(rooms){
 'use strict';
 const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const pitch=make(1024,512),sign=make(2048,1024);
 const system={rooms,sign,pitch,version:0,tick:0,install,label,paint};
 function install({paint,quad,batch}){
   const display=batch(sign);
   const iron=paint(4,4,g=>{g.fillStyle='#fff';g.fillRect(0,0,4,4)});
   const rail=paint(512,128,(g,w,h)=>{
     g.fillStyle='#080c12';g.fillRect(0,0,w,h);g.strokeStyle='#465363';g.lineWidth=9;
     for(let i=-1;i<5;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128+64,128);g.lineTo(i*128+128,0);g.stroke()}
     g.fillStyle='#606775';g.fillRect(0,0,w,8);g.fillRect(0,118,w,6);
   });
   const rack=paint(256,1024,g=>{
     g.fillStyle='#090f19';g.fillRect(0,0,256,1024);
     if(document.getElementById('speaker').naturalWidth)g.drawImage(document.getElementById('speaker'),0,0,256,1024)
   });
   const lights=paint(512,128,(g,w,h)=>{
     g.fillStyle='#0c1827';g.fillRect(0,0,w,h);
     for(let i=0;i<16;i++)for(let j=0;j<4;j++){
       const x=i*32+16,y=j*32+16;
       g.fillStyle='#829bb1';g.fillRect(x-15,y-15,30,30);
       g.fillStyle='#cce5fc';g.beginPath();g.arc(x,y,15,0,7);g.fill();
       g.fillStyle='#fff';g.beginPath();g.arc(x,y,13,0,7);g.fill()
     }
   });
   function face(a,b,y,z,Z,m,c){quad([a,y,Z],[b,y,Z],[b,y,z],[a,y,z],m,c)}
   function block(a,b,y,Y,z,Z,c){
     face(a,b,y,z,Z,iron,c);face(a,b,Y,z,Z,iron,'131822');
     quad([a,y,Z],[b,y,Z],[b,Y,Z],[a,Y,Z],iron,'414d5a');
     for(let x of [a,b])quad([x,y,Z],[x,Y,Z],[x,Y,z],[x,y,z],iron,'222f3e')
   }
   block(-36,36,0,2.6,17,45,'12151b');
   face(-35.4,35.4,-.14,17.75,44.35,display);
   block(-36.2,36.2,-.2,2.6,45,45.25,'86939e');
   block(-36.1,36.1,-.32,2.6,16.9,17.15,'505962');
   for(const d of [-1,1]){
     block(d*36,d*40.65,.13,2.62,17,45.13,'0a131b');
     face(d*36.09,d*40.56,-.05,17.25,44.77,rack);
     block(d*40.6,d*40.83,-.09,2.7,17,45.2,'576372');
     block(d*40.65,d*40.81,-.11,0,17.8,44.3,'ff6224');
     for(let j=0;j<4;j++){
       block(d*(36-j*9),d*(35.25-j*9),.9,2.28,12.2,17,'43515e');
       face(d*(36-j*9),d*(27-j*9),.46,15.1,16.93,rail);
     }
     for(let j=0;j<2;j++){
       let a=19+j*10.8;
       block(d*a,d*(a+10),.17,1.81,45.24,48.08,'0a101a');
       face(d*(a+.17),d*(a+9.83),0,45.36,47.92,lights)
     }
     for(let i=0;i<18;i+=2.3)block(i*d,(i+.08)*d,.5,.57,45.22,46.42,'6e7a8a')
   }
   for(let z of [45.7,46.36])block(-19,19,.5,.57,z,z+.08,'6e7a8a');
   return display
 }
 let id;
 function label(i,chapter){
   const key=i+'-'+(chapter?.n||0);
   if(id===key)return;
   id=key;system.version++;
   const g=sign.getContext('2d'),W=2048,H=1024,number=String(i+1).padStart(2,'0');
   const {title,room,year}=system.rooms[i];
   const gradient=g.createLinearGradient(0,0,W,700);
   gradient.addColorStop(0,'#fb4c09');gradient.addColorStop(.5,'#ff6a22');gradient.addColorStop(1,'#e33d08');
   g.fillStyle=gradient;g.fillRect(0,0,W,H);
   g.save();g.translate(1024,425);g.transform(1,0,-.27,1,0,0);
   for(let s of [-1,1]){
     for(let j=0;j<18;j++){
       g.fillStyle='rgba(92,23,7,.16)';g.fillRect(s*(420+j*42),-520,s*15,1200)
     }
     g.fillStyle='#481909';g.fillRect(s*762,-520,s*72,1200);
     g.fillStyle='#fff1db';g.fillRect(s*780,-520,s*30,1200);
     g.fillStyle='#ff631d';g.fillRect(s*821,-520,s*3,1200);
     g.fillStyle='#200e0c';g.fillRect(s*866,-520,s*12,1200);
   }
   g.restore();g.textAlign='center';g.textBaseline='alphabetic';
   // Lettering is pre-compensated for the physical aspect ratio of the LED wall.
   function type(text,x,y,maxW,height,face,weight,color){
     g.save();g.font=weight+' 220px '+face+',sans-serif';
     const m=g.measureText(text),upper=m.actualBoundingBoxAscent||172,lower=m.actualBoundingBoxDescent||0;
     g.translate(x,y);const sy=height/(upper+lower);g.scale(Math.min(maxW/m.width,sy*.78),sy);
     g.fillStyle=color;g.fillText(text,0,(upper-lower)/2);g.restore()
   }
   g.save();g.translate(1024,421);g.transform(1,0,-.065,1,0,0);
   const names=['PaVE','MAN OR ZONE?','NFL3D','NGS PLAY ANIMATION','OMAHA','BASKETBALL GAME THEORY','ICU MORTALITY PREDICTION','SOFY FOR WEB','InteLLect','AI ADVENT CALENDAR'];
   const caption=names[i],tall=caption.length<7?490:caption.length<10?403:343;
   const lines=({3:['NGS PLAY','ANIMATION'],5:['BASKETBALL','GAME THEORY'],6:['ICU MORTALITY','PREDICTION'],9:['AI ADVENT','CALENDAR']})[i]||[caption];
   lines.forEach((word,n)=>{
     const y=lines.length===1?0:(n-.5)*311,H=lines.length===1?tall:270;
     type(word,5,y+15,1282,H,'Lineup',400,'#a32d09');
     type(word,0,y,1282,H,'Lineup',400,'#fff9e8')
   });g.restore();
   g.fillStyle='#121820';g.fillRect(0,840,W,184);g.fillRect(0,0,W,112);
   type('R I S H A V   D U T T A',1024,56,800,52,'Space',700,'#f9f5ed');
   for(let s of [-1,1]){
     g.fillStyle='#fb5714';g.fillRect(1024+s*462,49,s*525,14);
     g.fillStyle='#fe5b19';g.fillRect(1024+s*726,860,s*5,140)
   }
   type(number,148,931,164,96,'Lineup',400,'#ff6623');

   type((chapter?.name||room).toUpperCase(),1024,930,1300,96,'Space',700,'#fff9ef');
   type(chapter?chapter.n+' / '+chapter.count:year,1897,932,224,78,'Space',700,'#fff4e7');
   if(chapter){g.fillStyle='#ff602a';g.fillRect(0,1012,W*chapter.n/chapter.count,12)}
   g.fillStyle='#04091222';for(let y=1;y<H;y+=6)g.fillRect(0,y,W,1);
   g.fillStyle='#1413221c';for(let x=2;x<W;x+=5)g.fillRect(x,0,1,H)
 }
 // The turf stays fixed as the camera flies. Only a new play frame needs an upload.
 let previous;
 function paint(i,t,view){
   const key=i+':'+t+':'+(i===9?view:0);
   if(previous===key)return;
   previous=key;
   const g=pitch.getContext('2d');g.resetTransform();g.clearRect(0,0,1024,512);
   g.setTransform(1024/96,0,0,1024/96,512,256);
   if(i<5)window.paintField(g,i,t,true);
   else {
     if(i===9){g.rotate(Math.PI/2*(1-view));g.scale(.67+.33*view,1.28-.28*view)}
     window.paintEvent(g,i,t)
   }
   system.tick++
 }
 return system
}
