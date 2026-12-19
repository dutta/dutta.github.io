// Court notes. Dimensions are in metres, in the locker room's local coordinates.
window.furnish[5]=function(R){
 'use strict';
 const {shell,box,front,quad,rod,ball,shadow,tex,live,glow}=R;
 shell({wall:'#343339',floor:'#78563f',pattern:'oak',ceiling:'#252930',trim:'#15191c',accent:'#ff6528',lamps:true});
 const iron='#25292c',rubber='#141516',ash='#d39b67',steel='#99a2a9',tangerine='#ed581a',dark='#2d1913';
 const lamp=glow('#fff2c7'),amber=glow('#fa5c1a');
 const pi=Math.PI,cos=Math.cos,sin=Math.sin;
 let seed=11606;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function gradient(g,x,y,X,Y,stops){
   const f=g.createLinearGradient(x,y,X,Y);
   stops.forEach(([a,c])=>f.addColorStop(a,c));return f
 }
 // A maple veneer, with a book-matched centre seam and the warm pool from a locker lamp.
 function timber(recess){
   return tex(256,512,(g,w,h)=>{
     g.fillStyle=gradient(g,0,0,0,h,recess?[[0,'#714228'],[.085,'#bb7741'],[.65,'#75442a'],[1,'#2b1c18']]:[[0,'#995d39'],[.35,'#b97749'],[1,'#8a5030']]);
     g.fillRect(0,0,w,h);
     for(let n=0;n<550;n++){
       const x=rand()*w,y=rand()*600-150;
       g.strokeStyle=rand()<.46?'#36170b':'#ffde9a';g.globalAlpha=.02+rand()*.105;
       g.lineWidth=.4+rand()*2.2;g.beginPath();g.moveTo(x,y);
       g.bezierCurveTo(x+rand()*4,y+38,x+rand()*6-3,y+210,x,y+190*rand()+225);g.stroke()
     }
     g.globalAlpha=1;
     g.fillStyle='#43291a33';g.fillRect(128,0,1,h);
     if(recess){
       const f=g.createRadialGradient(w*.53,36,9,w*.5,22,295);
       f.addColorStop(0,'#ffdc9aa9');f.addColorStop(.26,'#ffb35a30');f.addColorStop(1,'#27120d44');
       g.fillStyle=f;g.fillRect(0,0,w,h);
       g.fillStyle=gradient(g,0,0,w,0,[[0,'#180e09b8'],[.17,'#2a110d16'],[.8,'#0f0b0619'],[1,'#1f0c07b3']]);g.fillRect(0,0,w,h);
       const a=g.createRadialGradient(130,293,60,130,293,190);
       a.addColorStop(0,'#160e089c');a.addColorStop(1,'#160e0800');g.fillStyle=a;g.fillRect(0,0,w,h)
     }
   })
 }
 const grain=timber(false),niche=timber(true);
 // Game tops hanging on stainless hangers. Fine vertical folds and stitched mesh.
 const uniforms=['06','19','03','14'].map((n,j)=>tex(384,512,(g,w,h)=>{
   const light=j===1||j===2,base=light?'#f7eee0':j===3?'#3b271f':'#ef5219';
   const trim=light?'#fc601a':'#fff5dc',ink=light?'#292022':'#fff6de';
   const top=new Path2D('M72 15 L136 4 Q188 56 248 4 L314 15 Q286 128 361 179 L352 302 L370 487 Q192 511 15 487 L32 302 L22 179 Q99 129 72 15Z');
   g.save();g.clip(top);
   g.fillStyle=base;g.fillRect(0,0,w,h);
   g.fillStyle=light?'#291610':'#291110';
   g.fillRect(0,178,45,335);g.fillRect(339,178,45,335);
   g.strokeStyle=trim;g.lineWidth=20;g.stroke(top);
   g.strokeStyle='#251919';g.lineWidth=6;g.stroke(top);
   for(let x of [51,326]){g.fillStyle=trim;g.fillRect(x,171,6,318)}
   g.fillStyle=ink;g.textAlign='center';g.font='700 38px Space, sans-serif';g.letterSpacing='3px';
   g.fillText(j===0?'DUTTA':'CLEVELAND',193,165,246);g.letterSpacing='0px';
   g.font='400 213px Lineup,sans-serif';g.lineWidth=12;g.strokeStyle=light?'#f4792f':'#381910';
   g.strokeText(n,194,382,217);g.fillText(n,194,382,217);
   for(let y=7;y<512;y+=5)for(let x=0;x<w;x+=5){g.fillStyle='#22090623';g.fillRect(x+y%2*2,y,2,2)}
   for(let i=0;i<14;i++){
     const x=rand()*w,s=10+rand()*45,off=rand()*25-12;
     g.fillStyle=gradient(g,x,0,x+s,off/12,[[0,'#10071000'],[.48,'#1309182a'],[.78,'#fff7e324'],[1,'#fff7e300']]);
     g.fillRect(x-38,0,s+95,h)
   }
   g.fillStyle=gradient(g,0,0,0,h,[[0,'#6b301f42'],[.47,'#36130e00'],[1,'#33120958']]);g.fillRect(0,0,w,h);
   g.restore();
 }));
 // Three open lockers on either side, continuing along both walls.
 // Mirror only the joinery, keeping numbers and names legible on the right.
 function locker(x,y,side,i,jersey){
   const pt=(a,b,c)=>side?[x+side*b,y+side*a,c]:[x+a,y+b,c];
   const block=(a,b,c,A,B,C,m)=>box(...pt(a,b,c),...pt(A,B,C),m);
   const face=(a,b,c,A,C,m)=>quad(pt(a,b,C),pt(A,b,C),pt(A,b,c),pt(a,b,c),m);
   const bar=(p,q,r,m)=>rod(pt(...p),pt(...q),r,m,8);
   const half=.50;
   block(-half,.025,0,.50,.69,.45,dark);
   block(-.488,-.065,.09,.488,.06,.432,'#865135');
   face(-.484,-.069,.10,.484,.427,grain);
   block(-.115,-.085,.338,.115,-.076,.377,iron);
   block(-.098,-.095,.35,.098,-.079,.36,steel);
   block(-.49,-.221,.438,.49,.69,.491,ash);
   block(-.465,-.214,.493,.465,.458,.565,'#22232a');
   block(-.5,.615,.53,.50,.66,3.01,dark);
   face(-.485,.611,.55,.485,2.47,niche);
   for(let s of [-1,1]){
     block(s*.48,-.006,.48,s*.499,.63,3.061,'#915230');
     block(s*.46,-.021,.48,s*.491,-.012,3.061,ash);
     block(s*.46,-.026,.5,s*.465,-.022,3.05,'#733419');
   }
   block(-.49,.003,2.405,.49,.61,2.477,'#c07c4d');
   block(-.42,.014,2.382,.42,.056,2.404,lamp);
   block(-.47,-.013,2.466,.47,.60,2.898,'#231d1d');
   block(-.455,-.018,2.493,.455,-.015,2.883,'#372e2a');
   for(let k=0;k<5;k++)block(-.314,-.026,2.578+.035*k,.314,-.021,2.588+.035*k,'#110e0d');
   block(-.49,-.038,2.918,.49,.59,3.061,'#9a5e33');
   block(-.42,-.045,2.936,.42,-.04,3.044,iron);
   for(let k=0;k<3;k++)block(-.097+k*.075,-.051,2.966,-.045+k*.075,-.046,3.017,k===1?tangerine:'#e8dbbc');
   bar([-.468,.295,2.247],[.468,.295,2.247],.018,steel);
   bar([0,.30,2.25],[0,.30,2.156],.013,iron);
   for(let s of [-1,1])bar([0,.3,2.156],[s*.30,.299,2.032],.019,iron);
   face(-.401,.256,.975,.401,2.113,uniforms[jersey]);
   if(!side){
     // Each bench has one folded towel or a pair of practice shoes.
     if(i!==0){
       for(let s of [-1,1]){
         const X=s*.116;
         ball(x+X,y+.136,.626,.090,.185,.053,'#ddd4c1');
         ball(x+X,y+.174,.675,.085,.119,.088,i===1?'#ff6521':'#e9dfcd');
         bar([X-.050,.058,.692],[X+.038,.058,.692],.012,iron);
         bar([X-.05,.088,.713],[X+.05,.086,.713],.011,iron)
       }
     }else towel(x-.16,y+.09,.566,2)
   }
 }
 function towel(x,y,z,n){
   for(let j=0;j<n;j++){
     const x0=x+j*.012,X=x0+.4,Y=y+.132,Z=z+j*.059;
     box(x0,y-.125,Z,X,Y,Z+.053,'#e9e3d7');
     for(let s of [.032,.053])box(x0+s,y-.128,Z+.001,x0+s+.012,y-.125,Z+.051,'#ac492a');
     rod([x0,y-.126,Z+.026],[X,y-.126,Z+.026],.006,'#b2ada5',6)
   }
 }
 for(let s of [-1,1]){
   for(let i=0;i<3;i++)locker(s*(2.46+i),3.79,0,i,(i+(s===1?1:0))%4);
   for(let i=0;i<5;i++)locker(s*4.312,3.228-i,s,i,(i+(s===1?2:3))%4);
   box(s*1.921,3.63,3.059,s*4.99,4.45,3.135,iron);
   box(s*1.93,3.622,3.077,s*4.99,3.628,3.097,lamp);
   box(s*4.19,-2.27,3.056,s*4.985,3.708,3.133,iron);
   box(s*4.183,-2.27,3.071,s*4.189,3.708,3.097,lamp);
   for(const [z,h,m] of [[3.30,.034,'#e3d8c9'],[3.389,.138,tangerine],[3.582,.034,'#e3d8c9']]){
     box(s*1.88,4.436,z,s*4.985,4.481,z+h,m);
     box(s*4.962,-3.99,z,s*4.98,4.45,z+h,m)
   }
   shadow(s*3.33,3.49,0,1.98,.54,.63)
 }
 // Acoustic centre wall and a high, backlit team wordmark.
 box(-1.932,4.23,0,1.932,4.47,4.19,'#15181b');
 for(let j=-22;j<=22;j++){
   const x=j*.084;
   box(x-.023,4.146,.09,x+.022,4.228,4.17,j%2?'#523729':'#664433')
 }
 for(let s of [-1,1]){
   box(s*1.92,4.111,.079,s*1.974,4.419,4.18,iron);
   box(s*1.922,4.102,.12,s*1.948,4.105,4.15,amber);
 }
 const name=tex(1024,192,(g,w,h)=>{
   g.translate(w/2,0);g.transform(1,0,-.12,1,0,0);
   g.font='400 151px Lineup, sans-serif';g.letterSpacing='12px';g.textAlign='center';
   g.fillStyle='#241619';g.fillText('CLEVELAND',15,166,935);
   g.shadowColor='#ff9c4c';g.shadowBlur=21;g.fillStyle='#fff2df';g.fillText('CLEVELAND',9,154,935);
 });
 front(-1.77,4.063,3.126,1.77,3.811,name);
 // Black aluminium dry-erase cart with caster feet and a steel marker channel.
 const yB=1.93,W=1.549,Z=.929,T=Z+W;
 for(let s of [-1,1]){
   const x=s*(W-.053);
   shadow(x,yB,0,.283,.687,.72);
   box(x-.027,yB+.03,.122,x+.027,yB+.097,T-.043,iron);
   box(x-.047,yB-.37,.099,x+.047,yB+.403,.156,iron);
   for(let p of [-.303,.337]){
     box(x-.03,yB+p-.036,.055,x+.03,yB+p+.036,.119,steel);
     rod([x-.047,yB+p,.059],[x+.047,yB+p,.059],.059,rubber);
     rod([x-.05,yB+p,.059],[x+.05,yB+p,.059],.027,steel);
   }
 }
 box(-W+.058,yB+.039,.421,W-.058,yB+.094,.474,'#384047');
 shadow(0,yB,0,2.05,.67,.47);
 box(-W-.042,yB+.003,Z-.048,W+.042,yB+.068,T+.048,iron);
 box(-W-.028,yB-.018,Z-.029,W+.028,yB+.003,T+.027,'#c4c9c8');
 box(-W-.011,yB-.025,Z-.009,W+.011,yB-.018,T+.008,'#727776');
 box(-W+.127,yB-.159,Z-.054,W-.127,yB+.002,Z-.023,'#aab0b2');
 box(-W+.126,yB-.158,Z-.045,W-.126,yB-.151,Z-.007,steel);
 for(let s of [-1,1])for(let z of [Z,T]){
   box(s*(W-.029),yB-.03,z-.023,s*(W+.034),yB+.01,z+.028,iron)
 }
 for(let i=0;i<3;i++){
   const x=-1.24+i*.204;
   rod([x,yB-.101,Z-.004],[x+.155,yB-.111,Z-.004],.018,'#f0ecdf');
   rod([x,yB-.101,Z-.004],[x+.045,yB-.105,Z-.004],.019,['#d33126',iron,'#155ab1'][i])
 }
 box(.96,yB-.133,Z-.023,1.18,yB-.032,Z-.004,rubber);
 box(.964,yB-.130,Z-.003,1.176,yB-.033,Z+.031,'#35556a');
 // Hand-lettered marker strokes. One chalk talk, two responses to help defense.
 const navy='#182944',blue='#1250a4',red='#c1362d';
 const chars={
 A:'M0 10 L3 0 L6 10 M1 6 L5 6',C:'M6 1 Q0 -2 0 5 Q0 12 6 9',D:'M0 10 L0 0 Q6 0 6 5 Q6 10 0 10',
 E:'M6 0 L0 0 L0 10 L6 10 M0 5 L5 5',G:'M6 1 Q0 -2 0 5 Q0 12 6 9 L6 5 L3.5 5',H:'M0 0 L0 10 M6 0 L6 10 M0 5 L6 5',
 I:'M1 0 L5 0 M3 0 L3 10 M1 10 L5 10',K:'M0 0 L0 10 M6 0 L0 5 L6 10',M:'M0 10 L0 0 L3 6 L6 0 L6 10',
 O:'M3 0 Q6 0 6 5 Q6 10 3 10 Q0 10 0 5 Q0 0 3 0',P:'M0 10 L0 0 Q6 -1 6 3 Q6 6 0 6',
 R:'M0 10 L0 0 Q6 -1 6 3 Q6 6 0 5 L6 10',T:'M0 0 L6 0 M3 0 L3 10',U:'M0 0 L0 8 Q2 12 6 8 L6 0',
 V:'M0 0 L3 10 L6 0',X:'M0 0 L6 10 M0 10 L6 0',Y:'M0 0 L3 5 L6 0 M3 5 L3 10', '!':'M2 0 L2 7 M2 10 L2 10.1'
 };
 const page=document.createElement('canvas');page.width=1024;page.height=512;
 const g=page.getContext('2d');
 g.fillStyle=gradient(g,0,0,90,512,[[0,'#c9d2d0'],[.1,'#fffefa'],[.36,'#f6f6ef'],[1,'#e2e5e1']]);g.fillRect(0,0,1024,512);
 g.lineJoin='round';g.lineCap='round';
 const mark=(s,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(s))};
 function title(text,x,y,k,c,r){
   g.save();g.translate(x,y);g.rotate(r);g.transform(k,0,-.09*k,k,0,0);
   for(const letter of text){
     g.save();g.translate(0,rand()*.6);g.rotate((rand()-.5)*.12);
     if(chars[letter])mark(chars[letter],c,1.05+rand()*.23);
     g.restore();g.translate(letter===' '?4.1:8.65,0)
   }
   g.restore()
 }
 for(let i=0;i<70;i++){
   const x=rand()*1024,y=rand()*512;
   g.globalAlpha=rand()*.024;
   mark('M'+x+' '+y+' q 44 -22 142 -8',navy,6+rand()*15)
 }
 g.globalAlpha=1;
 title('GAME',45,60,7.85,navy,-.044);title('THEORY',42,166,5.81,navy,-.039);
 mark('M34 250 Q189 231 333 235 M63 259 Q189 244 307 248',red,6);
 title('DRIVE',95,300,4.5,blue,-.013);title('KICK',95,389,4.55,blue,-.02);
 mark('M38 319 Q61 299 72 322 Q57 344 38 319 M55 311 L55 327 M51 314 L55 310',blue,4.3);
 mark('M33 410 Q52 383 74 408 Q61 438 33 410 M48 406 Q58 395 60 405 L48 417 L62 416',blue,4.3);
 mark('M347 41 Q340 293 350 463','#9da6aa',3);
 // Printed half court, rotated so the offense is playing towards the top.
 g.strokeStyle='#687580';g.lineWidth=4.2;
 g.strokeRect(377,43,605,421);
 g.fillStyle='#d6ddde';g.fillRect(581,43,197,215);
 g.strokeRect(581,43,197,215);
 mark('M418 43 L418 145 C507 399 854 399 941 145 L941 43 M607 258 A72 72 0 0 0 751 258 M616 464 Q679 355 743 464','#657583',4.2);
 g.setLineDash([9,10]);mark('M607 258 A72 72 0 0 1 751 258','#657583',3);g.setLineDash([]);
 mark('M647 82 L712 82 M680 82 L680 90',navy,7);
 mark('M681 115 A13 13 0 1 0 679 115.1',red,6);
 mark('M636 99 C632 163 726 163 723 99','#677982',3.5);
 for(let x of [581,778])for(let y of [130,165,200,235])g.fillRect(x-9,y,18,3);
 // Faint reflections in the enamel surface.
 g.fillStyle='#ffffff30';g.fill(new Path2D('M240 0 L310 0 L109 512 L39 512 Z M350 0 L390 0 L189 512 L149 512 Z'));
 const diagram=live(1024,512,(p,w,h,t)=>{
   p.drawImage(page,0,0);
   const cycle=(t+2.65)%10,kick=cycle>=5,phase=cycle%5;
   const mix=(a,b,q)=>a+(b-a)*q;
   const ease=q=>(q=Math.max(0,Math.min(1,q)),q*q*(3-2*q));
   const beat=ease((phase-.36)/2.2)*(1-ease((phase-4.38)/.58)),pass=ease((phase-2.5)/1.08)*(1-ease((phase-4.38)/.58));
   const off=[ [697-98*beat,404-217*beat],[416,115],[935,104],[458,283],[876,300]];
   const def=[ [709-76*beat,350-104*beat],[498+beat*(kick?93:5),128+beat*(kick?17:0)],[869,138],[520,234],[832,246]];
   const ballX=mix(off[0][0],kick?418:680,pass),ballY=mix(off[0][1],kick?115:101,pass);
   p.lineCap=p.lineJoin='round';p.lineWidth=6.8;
   p.strokeStyle=red;p.beginPath();p.ellipse(164,kick?411:322,153,40,-.034,0,6.27);p.stroke();
   p.strokeStyle=blue;p.stroke(new Path2D('M685 405 Q539 333 598 191 M578 199 L598 190 L601 212'));
   p.setLineDash([10,13]);p.strokeStyle=navy;
   p.stroke(new Path2D(kick?'M591 180 L447 116':'M608 177 L662 117'));p.setLineDash([]);
   p.stroke(new Path2D(kick?'M456 136 L443 115 L470 111':'M645 117 L666 115 L666 136'));
   for(const [x,y] of off){
     p.fillStyle='#f5f6ef';p.strokeStyle=blue;p.beginPath();p.ellipse(x,y,18,19,-.23,0,pi*2);p.fill();p.stroke()
   }
   p.strokeStyle=red;
   for(const [x,y] of def){p.beginPath();p.moveTo(x-13,y-15);p.lineTo(x+15,y+13);p.moveTo(x-14,y+15);p.lineTo(x+13,y-14);p.stroke()}
   p.fillStyle='#ff7424';p.strokeStyle=navy;p.lineWidth=3;p.beginPath();p.arc(ballX,ballY,10,0,pi*2);p.fill();p.stroke()
 });
 front(-W,yB-.029,Z,W,T,diagram);
 // Practice balls with curved rubber seams laid directly on the leather.
 function basketball(x,y,z,r,tilt){
   ball(x,y,z,r,r,r,'#e66a29',20);
   const s=sin(tilt),c=cos(tilt);
   for(const f of [0,1,2,3]){
     let last;
     for(let i=0;i<=19;i++){
       const a=pi*i/19,off=f>=2?.47+.23*sin(a):0;
       const u=f===0?0:f===1?cos(a):off*(f===2?-1:1);
       const v=f===0?cos(a):f===1?0:cos(a)*Math.sqrt(1-off*off);
       const point=[x+r*(c*u-s*v),y-r*Math.sqrt(Math.max(0,1-u*u-v*v)),z+r*(s*u+c*v)];
       if(last)rod(last,point,.0045,'#281913',5);last=point
     }
   }
 }
 // Stainless equipment cart. Balls rest on twin rails in each row.
 const cart=1.956,depth=.924;
 shadow(cart,depth,0,.88,.48,.66);
 for(const x of [cart-.54,cart+.54])for(const y of [depth-.145,depth+.145]){
   rod([x,y,.087],[x,y,1.328],.017,steel);
   rod([x-.022,y,.066],[x+.022,y,.066],.06,rubber);
   ball(x,y,1.329,.02,.02,.02,iron,8)
 }
 for(let tier=0;tier<3;tier++){
   const z=.228+tier*.34;
   for(let s of [-1,1]){
     const y=depth+s*.095;
     rod([cart-.54,y,z],[cart+.54,y,z],.019,'#939ea2');
     const x=cart+s*.54;
     rod([x,depth-.15,z],[x,depth+.15,z],.024,steel)
   }
   for(let j=0;j<4;j++)if(tier===2||j!==0)basketball(cart-.388+j*.258,depth,z+.103,.127,rand()*1.61-.8)
 }
 for(let x of [cart-.54,cart+.54])rod([x,depth-.145,1.328],[x,depth+.145,1.328],.026,iron);
 // Slatted maple bench with a player towel, spare ball and a team squeeze bottle.
 const bx=-1.96;
 shadow(bx,.77,0,.79,1.81,.67);
 for(let y of [-.24,1.44]){
   box(bx-.232,y-.04,.019,bx+.232,y+.04,.059,iron);
   for(let s of [-1,1])box(bx+s*.18-.028,y-.035,.052,bx+s*.18+.028,y+.035,.521,iron);
   box(bx-.23,y-.04,.487,bx+.23,y+.04,.523,iron)
 }
 for(let k=0;k<4;k++){
   const x=bx-.228+k*.119;
   box(x,-.61,.523,x+.109,1.79,.58,ash);
   quad([x,1.79,.582],[x+.109,1.79,.582],[x+.109,-.61,.582],[x,-.61,.582],grain)
 }
 towel(bx-.2,.285,.584,3);
 shadow(bx,.933,.582,.23,.23,.79);
 basketball(bx,.933,.717,.135,-.42);
 const p=bx+.053,q=-.04;
 shadow(p,q,.582,.09,.1);
 rod([p,q,.585],[p,q,.827],.054,'#eb5a23');
 rod([p,q,.661],[p,q,.746],.055,'#f2e8cd');
 rod([p,q,.827],[p,q,.861],.056,'#222126');
 rod([p,q,.858],[p,q,.885],.016,'#ea591d');
};
