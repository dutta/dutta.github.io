// Two floors behind the scenes: stadium infrastructure and the press corps.
(()=>{
'use strict';
const pi=Math.PI, tau=pi*2;
function fill(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function txt(g,c,font,s,x,y,align='center',width=3000){
 g.fillStyle=c;g.font=font;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y,width)
}
function spot(g,x,y,r,color){
 const grad=g.createRadialGradient(x,y,0,x,y,r);
 grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00');
 fill(g,grad,x-r,y-r,2*r,2*r)
}
function disc(g,c,x,y,r){
 g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()
}
function path(g,c,w,pts){
 g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);
 if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}else{g.fillStyle=c;g.closePath();g.fill()}
}
function cable(rod,pts,r,c){
 for(let i=1;i<pts.length;i++)rod(pts[i-1],pts[i],r,c,8)
}
function bevel(g,w,h,start,end){
 const grad=g.createLinearGradient(0,0,0,h);
 grad.addColorStop(0,start);grad.addColorStop(1,end);fill(g,grad,0,0,w,h)
}
function side(quad,x,y,z,Y,Z,m){quad([x,y,Z],[x,Y,Z],[x,Y,z],[x,y,z],m)}
function top(quad,x,y,z,X,Y,m){quad([x,Y,z],[X,Y,z],[X,y,z],[x,y,z],m)}
const ink='#101622',black='#090d14',edge='#414e62',steel='#727f8e',orange='#ff5619',paper='#fff6df';

// Sofy. A sample web navigation task running on an operator's workstation.
window.furnish[7]=R=>{
 const {shell,box,front,quad,rod,ball,shadow,tex,live,glow}=R;
 shell({wall:'#384253',floor:'#293541',ceiling:'#172231',trim:'#0f1723',accent:'#43ddff',pattern:'tile',lamps:true});
 const cyan=glow('#79f4ff'),tangerine=glow('#ff641b'),blue=glow('#118bc9'),white=glow('#d8faff');
 // Perforated aluminium at the end of the cold aisle.
 const head=tex(1536,640,(g,w,h)=>{
   bevel(g,w,h,'#101726','#23354a');
   for(let x=0;x<w;x+=8)for(let y=0;y<h;y+=8)fill(g,'#060c1899',x,y,3,3);
   spot(g,w*.5,0,540,'#5ca1d154');spot(g,w*.5,h,520,'#0092e368');
   for(let x of [268,1268]){fill(g,'#0c131b',x,0,4,h);fill(g,'#7392a439',x+4,0,3,h)}
   g.save();g.translate(768,177);g.transform(1,0,-.42,1,0,0);
   for(let x=-67;x<68;x+=53)fill(g,orange,x,0,34,25);
   g.restore();
   txt(g,'#060b13','400 118px Lineup','NETWORK OPERATIONS',770,310,'center',802);
   txt(g,'#e4f7ff','400 118px Lineup','NETWORK OPERATIONS',768,302,'center',802);
   fill(g,'#46a8d0',380,393,776,3);
   for(let x=0;x<18;x++)fill(g,x===0?'#e56837':'#637e91',427+x*39,419,20,5)
 });
 front(-3.22,4.458,1.43,3.22,4.135,head);
 // Reusable cabinet faces. Fifteen different shelves and individually drawn fan grilles.
 const switches=tex(512,1536,(g,w,h)=>{
   fill(g,'#050911',0,0,w,h);
   for(let j=0;j<16;j++){
     const y=8+j*95;
     const c=['#1b2939','#1a2433','#303e52','#202d40'][j%4];
     fill(g,c,13,y,486,86);fill(g,'#51627a',13,y,486,2);fill(g,'#0d141e',13,y+71,486,14);
     for(let xx of [24,481])for(let yy of [12,60]){
       disc(g,'#788592',xx,y+yy,4);disc(g,'#0f1627',xx,y+yy,2)
     }
     if(j===3||j===10||j===11){
       for(let n=0;n<6;n++){
         const x=68+n*74;
         disc(g,'#0c1219',x,y+39,34);
         for(let k=0;k<10;k++){
           g.save();g.translate(x,y+39);g.rotate(k*.2*pi);
           fill(g,'#253b51',4,0,25,5);g.restore()
         }
         for(let k=6;k<=32;k+=6){
           g.beginPath();g.arc(x,y+39,k,0,tau);g.strokeStyle='#3c4c5a';g.lineWidth=1.5;g.stroke()
         }
       }
     }else{
       for(let k=0;k<7;k++){
         const x=42+48*k;
         fill(g,'#060c13',x,y+10,46,54);fill(g,'#182435',x+3,y+13,39,45);
         for(let n=0;n<4;n++)fill(g,'#090c17',x+5,y+18+n*7,34,4);
         fill(g,k===0&&j%4===0?orange:'#708398',x+5,y+48,16,5)
       }
       fill(g,'#0c1321',394,y+9,70,54);
       for(let n=0;n<3;n++)fill(g,'#516173',402+n*19,y+41,14,13);
       fill(g,'#99d2e5',399,y+17,48,7)
     }
     fill(g,'#8f9baa',35,y+73,75,5)
   }
   spot(g,72,0,570,'#236da12a');
   for(let y=0;y<h;y+=6)fill(g,'#06091247',0,y,w,2)
 });
 const signals=live(128,512,(g,w,h,t)=>{
   for(let j=0;j<16;j++){
     const y=(8+j*95+16)/3;
     for(let n=0;n<5;n++){
       const x=19+n*16;
       if(Math.sin(j*6.87+n*5.33+3*t)<-.54)continue;
       const c=(n===3&&j%6===0)?'#ff7323':'#3eeeff';
       spot(g,x,y,7,c+'78');fill(g,c,x-2,y-1,4,2)
     }
     fill(g,'#62ffb0',116,y+8,2,3)
   }
 });
 const grille=tex(256,512,(g,w,h)=>{
   bevel(g,w,h,'#2b394e','#0b101a');
   for(let y=26;y<485;y+=5)for(let x=16;x<242;x+=7)fill(g,'#030a14a8',x,y,5,3);
   spot(g,0,75,236,'#346fc65a');fill(g,'#121926',48,0,14,h);
   for(let x of [9,244])fill(g,'#4c6073',x,0,2,h);
 });
 function rack(x,y,n){
   const l=x-.459,r=x+.459;
   box(l,y,.075,r,y+1,2.98,ink);box(l+.058,y+.07,.01,r-.058,y+.93,.12,black);
   shadow(x,y+.32,0,1.18,1.29,.73);
   front(l+.055,y-.018,.2,r-.055,2.71,switches);
   front(l+.056,y-.022,.2,r-.056,2.71,signals);
   for(const s of [-1,1]){
     const a=x+s*.436;
     box(a-.025,y-.054,.103,a+.025,y+1,2.97,'#354256');
     box(a-.013,y-.057,.32,a+.013,y-.055,2.6,blue);
     box(a-.006,y-.062,.34,a+.006,y-.058,2.58,cyan);
     side(quad,x+s*.465,y+.038,.16,y+.98,2.91,grille);
     for(const z of [.23,1.32,2.75])box(a-.025,y-.067,z,a+.025,y-.057,z+.058,'#627688')
   }
   box(l,y-.054,2.72,r,y+.97,2.974,'#29394d');
   box(l,y-.055,.074,r,y+.995,.189,'#17212e');
   box(l+.052,y-.076,2.758,l+.358,y-.062,2.91,'#0e1625');
   box(r-.253,y-.059,2.815,r-.062,y-.057,2.851,n%2?cyan:tangerine);
   const badge=tex(128,64,(g,w,h)=>{
     fill(g,'#080f19',0,0,w,h);
     txt(g,'#d7efff','700 42px monospace',String(n).padStart(2,'0'),64,34)
   });
   front(l+.07,y-.08,2.77,l+.32,2.898,badge)
 }
 const floorGuide=tex(128,1024,(g,w,h)=>{
   fill(g,'#0b1625',0,0,w,h);fill(g,'#3c96be',2,0,3,h);
   for(let k=0;k<22;k++){
     const y=16+k*46;
     path(g,k%7===0?'#ff7034':'#97aebf',9,[[30,y+23],[64,y],[98,y+23]])
   }
 });
 for(const s of [-1,1]){
   rack(s*2.025,2.88,s<0?1:2);rack(s*3.035,2.88,s<0?3:4);
   rack(s*2.35,.27,s<0?5:6);
   for(const x of [1.56,1.66]){
     box(s*x,-4.4,.006,s*(x+.023),3.98,.013,x<1.65?blue:cyan)
   }
   top(quad,s*1.69,-2.65,.017,s*1.89,3.61,floorGuide);
   // Cable ladders straddling the cabinets, with drops into each rack.
   for(let x of [1.82,2.62])box(s*x,-4.47,3.28,s*(x+.064),4.4,3.44,edge);
   for(let y=-4.4;y<4.4;y+=.28)box(1.83*s,y,3.3,2.63*s,y+.055,3.335,'#5e7081');
   for(let j=0;j<5;j++){
     const x=s*(1.96+.118*j),z=3.44+j%2*.03;
     cable(rod,[[x,-4.4,z],[x,.6,z],[x,1.13,z],[x,1.26,z-.05],[x,1.28,2.92]],.036,j<2?orange:'#207d99');
     cable(rod,[[x,.65,z+.07],[x,3.05,z+.07],[x,3.28,z-.04],[x,3.29,2.96]],.036,j<2?orange:'#387fba')
   }
   const a=1.26*s;
   box(a-.065,-3.55,3.758,a+.065,4.44,3.864,edge);
   box(a-.05,-3.54,3.739,a+.05,4.41,3.76,white);
   for(let y of [-2,1.82,3.93])rod([a,y,3.8],[a,y,4.19],.022,edge);
   // Small utility drawers just beneath the back wall.
   box(.02*s,3.71,.1,1.53*s,4.35,1.04,ink);
   for(let j=0;j<4;j++){
     const z=.12+j*.22;
     box(.04*s,3.686,z,1.49*s,3.708,z+.211,'#39485d');
     box(.6*s,3.655,z+.14,.86*s,3.68,z+.169,steel)
   }
   box(.025*s,3.72,1.1,1.49*s,4.24,1.13,cyan)
 }
 // Monitor stand, service desk, keyboard, trackball and two patch leads.
 shadow(0,1.9,0,2.01,.97,.72);
 for(let x of [-1.235,1.235]){
   box(x-.062,1.89,.077,x+.062,2.075,.83,'#2f3948');box(x-.08,1.5,.019,x+.08,2.4,.079,edge);
   box(x-.04,1.876,.22,x+.04,1.882,.77,blue)
 }
 box(-1.425,1.47,.801,1.425,2.47,.934,ink);
 box(-1.414,1.468,.859,1.414,1.471,.875,cyan);
 box(-1.445,1.443,.934,1.445,2.485,.983,edge);
 box(-.36,2.04,.984,.36,2.349,1.017,ink);box(-.08,2.166,1.01,.08,2.31,1.29,edge);
 shadow(0,2.12,.983,1.24,.34,.6);
 box(-1.038,2.036,1.112,1.038,2.156,2.188,black);
 box(-1.05,2.046,1.13,1.05,2.086,2.169,steel);
 box(.945,2.026,1.12,1.008,2.035,1.13,cyan);
 const consoleView=live(1024,512,(g,w,h,t)=>{
   const q=(t+1.17)%6,second=q>=3;
   fill(g,'#0c1726',0,0,w,h);
   fill(g,'#182b3e',0,0,w,72);
   for(let n=0;n<3;n++)disc(g,['#ff8045','#ffd38a','#60d6bf'][n],42+n*24,34,7);
   txt(g,'#e7f7ff','700 40px Space','Sofy for Web',151,35,'left');
   txt(g,'#6ceaff','bold 22px monospace','TEST RUN',984,38,'right');
   fill(g,'#c4d9df',24,94,620,389);
   fill(g,'#eff4eb',24,142,620,341);
   for(let n=0;n<3;n++)disc(g,'#6a7d8a',50+n*17,118,5);
   fill(g,'#eaf0f1',120,104,504,28);
   txt(g,'#183749','bold 17px monospace',second?'/stadium/gates':'/stadium',140,118,'left');
   if(!second){
     fill(g,'#184458',24,142,620,194);
     g.save();g.beginPath();g.rect(24,142,620,194);g.clip();
     for(let i=0;i<10;i++){
       g.beginPath();g.ellipse(570,330,222-14*i,144-9*i,-.4,0,tau);
       g.strokeStyle=i===3?orange:'#5994a8';g.lineWidth=5;g.stroke()
     }
     g.restore();
     txt(g,'#fff9ee','400 64px Lineup','STADIUM GUIDE',55,238,'left');
   }else{
     txt(g,'#11314b','400 51px Lineup','GATES',55,242,'left');
     for(let i=0;i<5;i++){
       fill(g,i===2?orange:'#29506b',242+i*76,197,67,88);
       txt(g,'white','700 41px Space','ABCDE'[i],275+i*76,243)
     }
   }
   const u=q%3,k=Math.min(1,u/1.86),cx=547-351*k*k*(3-2*k),cy=201+220*k;
   fill(g,u>1.54?'#ff682a':'#f34e10',54,362,277,84);
   txt(g,'#fffefd','800 32px Manrope',second?'Back to guide':'Find a gate',194,405);
   if(u>2.1){g.beginPath();g.arc(cx,cy,58*(u-2.1),0,tau);g.strokeStyle='#1686a4';g.lineWidth=5;g.stroke()}
   path(g,'#05172b',0,[[cx,cy],[cx+4,45+cy],[cx+13,34+cy],[cx+25,55+cy],[cx+36,48+cy],[cx+24,30+cy],[cx+42,28+cy]]);
   for(let j=0;j<3;j++){
     const ok=q>[0,2.1,3][j],y=158+j*128;
     if(j<2)fill(g,ok?'#32c8b2':'#2d4254',721,y,4,128);
     disc(g,ok?'#41e0be':'#49677b',723,y,18);
     if(ok)path(g,ink,4,[[713,y],[722,y+8],[734,y-8]]);
     txt(g,ok?'#cdfef5':'#96a8b9','700 30px Space',['Open guide','Select link','Check page'][j],762,y,'left',224)
   }
 });
 front(-1.015,2.031,1.147,1.015,2.162,consoleView);
 box(-.48,1.56,.984,.266,1.83,1.007,black);
 for(let row=0;row<5;row++)for(let j=0;j<15;j++){
   const x=-.463+j*.048,y=1.568+row*.052;
   box(x,y,1.006,x+.041,y+.041,1.025,!j&&row===4?orange:row===4?'#566376':'#354558')
 }
 ball(.48,1.675,1.015,.062,.09,.037,ink);
 cable(rod,[[.48,1.75,.99],[.52,1.91,.996],[.68,1.991,.989],[.71,2.19,.989]],.009,black);
 for(let x of [-1.209,1.209]){
   box(x-.113,2,.986,x+.113,2.23,1.419,ink);
   for(let z of [1.118,1.313]){
      rod([x,1.99,z],[x,2.01,z],.084,black);
      rod([x,1.98,z],[x,1.99,z],.056,'#57697d');
      ball(x,1.97,z,.038,.017,.038,black)
   }
 }
};
// InteLLect. A postgame press conference set up for transcription.
window.furnish[8]=R=>{
 const {shell,box,front,quad,rod,ball,shadow,tex,live,glow}=R;
 shell({wall:'#44342e',floor:'#332f33',ceiling:'#211d1d',trim:'#17181c',accent:orange,pattern:'carpet',lamps:true});
 const lamp=glow('#ffe5b3'),amber=glow('#ff7c33'),red=glow('#ff2a1c'),coal='#19181a',alum='#979397';
 function monogram(g,x,y,k=1){
   g.save();g.translate(x,y);g.scale(k,k);g.transform(1,0,-.16,1,0,0);
   txt(g,'#f7f1e4','400 78px Lineup','RD',-9,0);
   fill(g,orange,35,18,15,15);g.restore()
 }
 function helmet(g,x,y){
   g.save();g.translate(x,y);
   g.beginPath();g.moveTo(-40,22);g.bezierCurveTo(-67,-55,32,-75,41,-9);
   g.lineTo(15,-7);g.lineTo(18,32);g.lineTo(3,34);g.lineTo(-15,24);
   g.fillStyle=orange;g.fill();
   path(g,paper,4,[[-8,-44],[13,-36],[26,-23],[30,-10]]);
   path(g,coal,3,[[-2,-44],[18,-36],[31,-23],[35,-10]]);
   path(g,paper,4,[[8,3],[46,4],[52,29],[29,31],[9,15]]);
   path(g,paper,3,[[32,4],[37,30]]);
   disc(g,coal,-7,9,6);disc(g,orange,-7,9,3);g.restore()
 }
 const fabric=tex(2048,1024,(g,w,h)=>{
   bevel(g,w,h,'#17171a','#302927');
   for(let x of [403,1024,1645])spot(g,x,78,652,'#ffd29929');
   for(let i=0;i<6;i++)for(let j=-1;j<8;j++){
     let x=128+256*j+128*(i%2),y=92+166*i;
     if((j+i*2+6)%3===0)monogram(g,x,y);
     else if((j+i*2+6)%3===1)helmet(g,x,y);
     else{
       txt(g,'#ff752e','400 42px Lineup','CLEVELAND',x,y-9);
       fill(g,'#ede5d6',x-74,y+22,148,4)
     }
   }
   for(let i=0;i<w;i++){
     let a=.06+.038*Math.sin(i*.06)+.034*Math.sin(i*.1104)+.025*Math.cos(i*.022);
     fill(g,'rgba(0,0,0,'+Math.max(0,a)+')',i,0,1,h)
   }
   let fade=g.createLinearGradient(0,0,0,h);
   fade.addColorStop(0,'#00000073');fade.addColorStop(.1,'#00000000');
   fade.addColorStop(.66,'#00000000');fade.addColorStop(1,'#000000b8');fill(g,fade,0,0,w,h)
 });
 const bug=tex(128,96,(g,w,h)=>{fill(g,coal,0,0,w,h);monogram(g,64,48,.9)});
 // Floating deck and stairs.
 shadow(0,1.03,0,4.98,2,.75);
 box(-3.9,.82,.025,3.9,4.35,.39,coal);
 box(-3.94,.76,.39,3.94,4.37,.436,'#695a4d');
 box(-3.84,.814,.327,3.84,.819,.353,amber);
 for(let s of [-1,1]){
   box(s*2.02,.17,.017,s*3.36,.85,.148,coal);
   box(s*2,.13,.144,s*3.38,.86,.168,'#8a725d');
   box(s*2.02,.48,.168,s*3.36,.86,.281,coal);
   box(s*2,.45,.267,s*3.38,.86,.295,'#8a725d');
   for(let j=0;j<16;j++){
     const x=s*(3.29+j*.107);
     box(x,3.94,.09,x+s*.081,4.446,4.17,j%2?'#874426':'#663826')
   }
   // Pleated acoustic curtains flanking the cloth.
   for(let j=0;j<8;j++){
     const x=s*(3.218+j*.099);
     rod([x,3.56,.447],[x,3.56,3.87],.086,j%2?'#342627':'#522e21',10)
   }
   box(s*3.995,3.963,.09,s*4.033,4.038,3.85,amber);
   box(s*3.16,3.545,.435,s*3.21,3.72,3.61,alum);
 }
 box(-3.21,3.54,.44,3.21,3.726,3.62,ink);
 front(-3.15,3.53,.454,3.15,3.567,fabric);
 // Suspended truss and stage cans.
 for(let z of [3.62,3.86])rod([-4.8,2.56,z],[4.8,2.56,z],.039,alum);
 for(let i=0;i<36;i++){
   const x=-4.8+i*.266;
   rod([x,2.56,i%2?3.86:3.62],[x+.266,2.56,i%2?3.62:3.86],.018,steel,8)
 }
 for(let x of [-3.22,-2.73,-1.48,1.48,2.73,3.22]){
   rod([x,2.56,3.87],[x,2.56,4.2],.021,coal);
   rod([x,2.56,3.66],[x,2.56,3.47],.034,coal);
   const a=[x,2.62,3.535],b=[x*.969,2.396,3.287],c=[x*.966,2.368,3.256];
   rod(a,b,.178,black);rod(b,c,.182,steel);rod(c,[c[0],c[1]-.012,c[2]-.01],.145,lamp)
 }
 const tally=tex(512,136,(g,w,h)=>{
   fill(g,'#420b09',0,0,w,h);spot(g,256,66,284,'#ff220055');
   disc(g,'#ff3422',66,68,24);
   txt(g,'#ffe6d2','800 81px Manrope','ON AIR',294,70)
 });
 box(-.72,2.38,3.34,.72,2.65,3.77,coal);
 front(-.673,2.369,3.381,.673,3.735,tally);
 // Walnut lectern with inlaid brass trim and audio pickup.
 shadow(0,1.787,.436,1.37,.822,.74);
 box(-.729,1.365,.436,.729,2.107,.528,coal);
 box(-.69,1.43,.528,.69,2.031,1.566,'#6c4128');
 for(let j=0;j<35;j++){
   const x=-.674+j*.039;
   box(x,1.411,.537,x+.027,1.43,1.563,['#93592f','#a36438','#8c532c'][j%3])
 }
 for(let s of [-1,1])box(.646*s,1.392,.553,.662*s,1.441,1.561,amber);
 box(-.784,1.302,1.52,.784,2.157,1.586,coal);
 box(-.79,1.299,1.587,.79,2.161,1.621,'#99522a');
 box(-.658,1.278,.69,.658,1.418,1.487,black);
 const audio=live(768,448,(g,w,h,t)=>{
   bevel(g,w,h,'#151c25','#101217');
   spot(g,389,380,389,'#b7531636');
   txt(g,paper,'700 115px Space','InteLLect',384,110);
   for(let j=0;j<99;j++){
     const u=j-49,f=t*3.35+u*.38;
     const a=(.06+.94*Math.cos(u*.031)**2)*(.06+.94*Math.sin(f*.34)**2)*(.54+.46*Math.cos(f*2.35)**2);
     const b=3.5+94*a;
     fill(g,u<0?'#ff702e':'#f9e7cf',39+7*j,263-b,4,b*2)
   }
   fill(g,'#ffeac25c',383,171,2,184);
   disc(g,'#ff4526',199,392,9+1.7*Math.cos(t*4));
   txt(g,'#f8ede0','bold 28px monospace','LECTURE RECORDING',398,394)
 });
 front(-.628,1.264,.723,.628,1.455,audio);
 for(let i=-1;i<=1;i++){
   const x=i*.425,a=i*.275,y=1.58+.097*Math.abs(i),z=2.012-.09*Math.abs(i);
   rod([x,y,1.621],[x,y,1.671],.085,black);
   cable(rod,[[x,y,1.66],[x,y,1.79],[a,y+.02,z-.115],[a,y+.12,z]],.016,coal);
   rod([a,y+.07,z-.06],[a,y+.229,z+.09],.034,alum);
   box(a-.069,y+.091,z-.064,a+.069,y+.213,z+.055,coal);
   front(a-.068,y+.089,z-.054,a+.068,z+.049,bug);
   ball(a,y+.245,z+.093,.069,.094,.071,i===1?'#d7451b':'#222226');
   rod([x,y,1.657],[x,y,1.674],.078,edge);
   ball(x,y-.08,1.658,.01,.009,.009,red)
 }
 // Press cameras. Each flip-out viewfinder shows the same stage in miniature.
 const finder=tex(256,144,(g,w,h)=>{
   fill(g,'#463837',0,0,w,h);
   for(let i=0;i<5;i++)for(let j=0;j<3;j++){
     if((i+j)%2)monogram(g,24+i*52,18+j*44,.23);
     else disc(g,orange,24+i*52,18+j*44,9)
   }
   fill(g,'#985130',82,85,92,64);fill(g,black,88,90,80,48);fill(g,black,78,80,100,8);
   txt(g,paper,'700 13px Space','InteLLect',128,107);
   for(let j=-1;j<=1;j++)fill(g,black,126+j*17,62+4*Math.abs(j),4,23);
   disc(g,'#ff3621',17,15,6);txt(g,paper,'bold 13px monospace','REC',43,16);
   g.strokeStyle='#ffffffa0';g.strokeRect(10,7,236,130)
 });
 function broadcast(x,y,z,s){
   shadow(x,y,0,.65,.68,.66);
   for(let j=0;j<3;j++){
     const a=tau*j/3+.35;
     let p=[x+.48*Math.cos(a),y+.48*Math.sin(a),.028],q=[x,y,z-.13];
     let m=p.map((v,i)=>(v+q[i])*.5);
     rod(p,m,.026,alum);rod(m,q,.041,coal);ball(...m,.048,.048,.063,steel);
     rod([x,y,z-.73],m,.012,steel);ball(...p,.056,.055,.028,black)
   }
   rod([x,y,z-.75],[x,y,z],.021,black);
   rod([x,y,z-.158],[x,y,z-.067],.089,steel);
   box(x-.128,y-.165,z-.121,x+.128,y+.145,z-.04,black);
   box(x-.147,y-.316,z-.038,x+.147,y+.203,z+.185,'#313238');
   box(x-.101,y-.361,z+.001,x+.101,y-.295,z+.158,coal);
   for(let j=0;j<5;j++)box(x-.087,y-.365,z+.028+j*.024,x+.087,y-.36,z+.039+j*.024,black);
   rod([x,y+.18,z+.08],[x,y+.497,z+.08],.115,black);
   box(x-.164,y+.446,z-.051,x+.164,y+.545,z+.213,ink);
   cable(rod,[[x,y-.167,z+.16],[x,y-.167,z+.299],[x,y+.109,z+.299],[x,y+.109,z+.166]],.019,black);
   box(x-.047,y-.215,z+.201,x+.047,y-.194,z+.233,red);
   const u=x-s*.277;
   box(u-.149,y-.306,z+.04,u+.149,y-.263,z+.219,black);
   front(u-.138,y-.31,z+.05,u+.138,z+.207,finder);
   cable(rod,[[x,y,z-.098],[x+s*.19,y-.16,z-.123],[x+s*.235,y-.51,z-.24]],.022,steel);
   rod([x+s*.226,y-.44,z-.216],[x+s*.273,y-.684,z-.299],.032,black)
 }
 broadcast(-1.656,.036,1.619,-1);broadcast(1.834,.251,1.43,1);
 for(let s of [-1,1])for(let j=0;j<4;j++)for(let y of [-1.9,-1.04]){
   const x=s*(1.023+j*.683);
   shadow(x,y,0,.49,.56,.73);
   for(let a of [-.213,.213]){
     let u=x+a;
     cable(rod,[[u,y+.23,.018],[u,y-.16,.486],[u,y-.203,.93]],.019,alum);
     rod([u,y-.235,.015],[u,y+.21,.445],.02,steel)
   }
   box(x-.265,y-.193,.427,x+.265,y+.223,.514,'#322a29');
   box(x-.266,y-.255,.592,x+.266,y-.164,.927,'#322a29');
   box(x-.248,y-.26,.62,x+.248,y-.254,.903,'#48322e');
   box(x-.26,y-.259,.906,x+.26,y-.165,.929,'#bc4a27')
 }
};
})();
