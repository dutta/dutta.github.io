// End-zone board fixtures in stadium coordinates. All surfaces meet the
// video face at x = -79.33. The secondary ribbon sits proud of the suites.
function mountBoard({paint,quad,box}){
 const center=paint(1024,128,g=>{
   const bg=g.createLinearGradient(0,0,0,128);
   bg.addColorStop(0,'#333c47');bg.addColorStop(.35,'#171c22');bg.addColorStop(1,'#070910');
   g.fillStyle=bg;g.fillRect(0,0,1024,128);
   g.textAlign='center';g.font='400 82px Lineup';g.letterSpacing='9px';g.fillStyle='#faf5ec';
   g.shadowColor='#b1cfe786';g.shadowBlur=17;g.fillText('PLAYER BIOGRAPHY',514,100,750);
   g.shadowBlur=0;
   for(let n of [0,1]){
     g.save();if(n){g.translate(1024,0);g.scale(-1,1)}
     g.fillStyle='#ff581b';g.fillRect(0,39,122,14);g.fillRect(0,71,85,14);g.restore()
   }
 });
 const idBand=paint(2048,128,g=>{
   g.fillStyle='#fb5312';g.fillRect(0,0,2048,128);
   g.fillStyle='#ef4200';for(let i=0;i<2048;i+=12)g.fillRect(i,0,1,128);
   g.fillStyle='#15151a';g.fillRect(0,0,2048,4);g.fillRect(0,124,2048,4);
   for(let i=0;i<2;i++){
     g.save();if(i){g.translate(2048,0);g.scale(-1,1)}
     g.fillStyle='#24150e';g.fillRect(0,48,601,32);
     for(let a of [31,88]){g.fillStyle='#fff8ec';g.fillRect(0,a,601,9)}
     g.transform(1,0,-.32,1,0,0);
     for(let j=0;j<3;j++){
       g.fillStyle='#ff520b';g.fillRect(539+j*34,0,42,128);
       g.fillStyle=j===2?'#fffdfa':'#321d1a';g.fillRect(539+j*34,0,21,128)
     }
     g.restore()
   }
   g.fillStyle='#131414';g.textAlign='center';g.font='400 76px Lineup';g.letterSpacing='2px';
   g.fillText('SENIOR AI RESEARCH SCIENTIST',1025,96,653);
   for(let y=0;y<128;y+=4){g.fillStyle='#4a0c0828';g.fillRect(0,y,2048,1)}
 });
 const rack=paint(256,1024,g=>{
   g.fillStyle='#080b11';g.fillRect(0,0,256,1024);
   const img=document.getElementById('speaker');
   if(img.naturalWidth)g.drawImage(img,0,0,256,1024)
 });
 const lamp=paint(512,128,g=>{
   g.fillStyle='#131923';g.fillRect(0,0,512,128);
   for(let i=0;i<16;i++)for(let j=0;j<4;j++){
     const x=i*32+16,y=j*32+16;
     g.fillStyle='#6a839d';g.fillRect(x-15,y-15,30,30);
     g.fillStyle='#d2e6f8';g.beginPath();g.arc(x,y,15,0,Math.PI*2);g.fill();
     g.fillStyle='#ffffff';g.beginPath();g.arc(x,y,13,0,Math.PI*2);g.fill()
   }
 });
 const face=(x,left,right,bottom,top,mat)=>quad([x,left,top],[x,right,top],[x,right,bottom],[x,left,bottom],mat);
 // Spun metal crown, lamp rails, conventional line arrays and safety railings.
 box(-81.4,-12,43,-79.6,12,46.6,'192028');
 face(-79.45,11.8,-11.8,43.15,46.3,center);
 box(-81.5,-12,46.59,-79.54,12,46.73,'87929d');
 for(const s of [-1,1]){
   const y1=26.74*s,y2=31.07*s;
   box(-81.1,y1,18.1,-79.48,y2,42.94,'151a22');
   face(-79.25,y2,y1,18,43,rack);
   for(let j=0;j<4;j++){
     const y=s*(13.25+4.33*j);
     box(-81.2,y-.12,42.9,-80.68,y+.12,45.22,'535968')
   }
   for(let j=0;j<2;j++){
     const y=s*(16.35+j*8.12);
     box(-81.3,y-3.89,44.4,-80.3,y+3.89,46.59,'505967');
     face(-80.12,y+3.77,y-3.77,44.55,46.47,lamp)
   }
   for(let z of [43,43.48,43.9])box(-80.07,12*s,z,-80.0,30.9*s,z+.062,'93a3bd');
   for(let j=12;j<31;j+=1.6)box(-80.1,j*s,42.96,-80.02,j*s+.061,43.93,'97a2ae');
   box(-79.47,s*26,18.1,-79.19,s*26.14,42.49,'444851');
 }
 box(-79.57,-26.12,42.34,-79.11,26.12,42.47,'535a64');
 box(-79.57,-26.12,18.34,-79.11,26.12,18.49,'555e68');
 box(-79.34,-26.95,15.3,-77.56,26.95,18.12,'0c0e14');
 face(-77.42,26.77,-26.77,15.55,17.94,idBand);
 box(-77.71,-26.92,15.2,-77.48,26.92,15.34,'697783');
}

