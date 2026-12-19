// The offensive film theater and the DB room use the same team colors on
// different materials. Everything except the illustrations is built in place.
(()=>{
 'use strict';
 const ink='#10151b',coal='#202831',steel='#79858e',ash='#b0bbc2',white='#f8f3e5',orange='#ff5b19';
 const tau=Math.PI*2;
 function line(g,c,w,...points){
   g.beginPath();g.moveTo(...points[0]);
   for(let i=1;i<points.length;i++)g.lineTo(...points[i]);
   g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 function disc(g,x,y,r,c){
   g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()
 }
 function fill(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function text(g,word,x,y,font,color,align='left'){
   g.fillStyle=color;g.textAlign=align;g.font=font;g.fillText(word,x,y)
 }
 function edge(g,w,h){
   const a=g.createRadialGradient(w*.5,h*.44,h*.18,w*.5,h*.44,h*1.19);
   a.addColorStop(0,'#00000000');a.addColorStop(.76,'#00071015');a.addColorStop(1,'#040d1a70');fill(g,a,0,0,w,h)
 }
 function cabinet(R,x,y,width,base,height,wood){
   const {box,shadow}=R,l=x-width/2,r=x+width/2,z=base+height;
   shadow(x,y-.04,base,width*.72,.49,.7);
   box(l+.05,y-.20,base,r-.05,y+.2,base+.1,ink);
   box(l,y-.26,base+.1,r,y+.21,z,wood);
   box(l,y-.275,z-.044,r,y+.21,z,'#bc8862');
   const n=Math.round(width/.57);
   for(let i=0;i<n;i++){
     const a=l+width*i/n,b=a+width/n;
     box(a+.01,y-.28,base+.12,b-.01,y-.259,z-.056,wood);
     box((a+b)/2-.082,y-.306,z-.125,(a+b)/2+.082,y-.28,z-.107,ink)
   }
 }
 function verticalLight(R,x,y,z,h){
   const {box,glow}=R;
   box(x-.035,y,z,x+.035,y+.08,z+h,ink);
   box(x-.014,y-.008,z+.021,x+.014,y,z+h-.021,glow('#ffa861'))
 }
 function film(g,w,h,t){
   const l=304;
   fill(g,'#0c1d2b',0,0,w,h);
   const pool=g.createRadialGradient(658,251,24,658,251,438);
   pool.addColorStop(0,'#166469');pool.addColorStop(.68,'#163f51');pool.addColorStop(1,'#142c3d');
   fill(g,pool,l,0,w-l,h);
   g.save();g.beginPath();g.rect(l,0,w-l,h);g.clip();
   g.translate(646,256);g.scale(9.18,9.18);
   for(let j=-40;j<45;j++){
     if(j%5===0){
       if(j%10===0)fill(g,'#b2ede808',j,-28,5,56);
       fill(g,'#c3e2dc47',j-.065,-27,.13,54)
     }
     for(const y of [-26,-3,3,26])fill(g,'#d6f2eb88',j-.058,y-.32,.116,.64)
   }
   for(let i=-30;i<36;i+=10){
     for(const sy of [-1,1]){
       g.save();g.translate(i,22*sy);if(sy===-1)g.rotate(Math.PI);
       text(g,50-Math.abs(i),0,1,'400 3.1px Lineup','#c5e4e38c','center');g.restore()
     }
   }
   window.paintField(g,0,t,true);g.restore();
   fill(g,'#5de2da',l,0,3,h);
   fill(g,orange,22,38,60,7);fill(g,white,88,38,17,7);
   text(g,'FILM STUDY',24,85,'700 23px Space','#b5cdda');
   g.save();g.translate(19,212);g.transform(1,0,-.08,1,0,0);
   text(g,'PaVE',0,0,'400 127px Lineup',white);g.restore();
   text(g,'Passing Value',23,266,'700 32px Space',white);
   text(g,'in Expectation',23,303,'700 32px Space',white);
   fill(g,'#5b7281',24,338,248,1.5);
   for(const [i,label,c] of [[0,'Passing route',orange],[1,'Throw options','#65edff'],[2,'Target in focus','#ffdf64']]){
     const y=376+i*44;
     if(!i)line(g,c,6,[25,y-6],[49,y-6]);
     else {disc(g,37,y-7,10,c);disc(g,37,y-7,6,'#102737');if(i===2)disc(g,37,y-7,3,c)}
     text(g,label,65,y,'600 23px Space','#f4f5ed')
   }
   fill(g,'#65818a',l,503,w-l,4);fill(g,'#f9b54a',l,503,(w-l)*((t+3.28)%6.2)/6.2,4);
   edge(g,w,h)
 }
 // Rounded upholstered seats with inset seam, writing arm and recessed cup well.
 function seatMaker(R){
   const {box,rod,ball,tex,front,shadow}=R;
   const hide=tex(256,256,(g,w,h)=>{
     const tone=g.createLinearGradient(0,0,w,0);
     for(const [i,c] of [[0,'#141820'],[.06,'#423837'],[.2,'#332c2d'],[.5,'#252327'],[.86,'#2a2729'],[1,'#15161a']])tone.addColorStop(i,c);
     fill(g,tone,0,0,w,h);
     for(let i=0;i<2;i++){
       const x=17+i*220;
       line(g,'#12161a',5,[x,0],[x,h]);
       g.setLineDash([4,5]);line(g,'#9a6851',1.3,[x+4,0],[x+4,h]);g.setLineDash([])
     }
     fill(g,'#1c191b',49,46,158,41);fill(g,'#e86a35',78,64,100,4);fill(g,white,93,72,70,2);
     for(let i=0;i<3400;i++)fill(g,'#ffffff0e',(i*193.06)%256,(i*i*.00054)%256,1.3,1.4);
     edge(g,w,h)
   });
   return (x,y,z)=>{
     const side='#25262b',pad='#383438',piping='#bc5e37';
     shadow(x,y,z,.55,.64,.75);
     box(x-.185,y-.2,z,x+.185,y+.18,z+.061,ink);
     box(x-.108,y-.144,z,x+.108,y+.11,z+.42,steel);
     box(x-.308,y-.27,z+.345,x+.308,y+.296,z+.477,side);
     rod([x-.304,y+.286,z+.417],[x+.304,y+.286,z+.417],.062,pad,8);
     box(x-.3,y-.29,z+.414,x+.3,y-.165,z+1.057,pad);
     front(x-.282,y-.292,z+.454,x+.282,z+1.055,hide);
     rod([x-.26,y-.235,z+1.05],[x+.26,y-.235,z+1.05],.057,'#474044',8);
     for(let s of [-1,1]){
       const u=x+s*.281,a=x+s*.34;
       rod([u,y-.257,z+.45],[u,y-.257,z+1.04],.038,side,8);
       rod([u-s*.012,y-.297,z+.457],[u-s*.012,y-.297,z+1.04],.005,piping,6);
       ball(u-s*.021,y-.235,z+1.047,.056,.057,.057,pad,8);
       box(a-.048,y-.14,z+.26,a+.048,y+.19,z+.62,side);
       box(a-.054,y-.185,z+.608,a+.054,y+.255,z+.675,'#754732');
       rod([a,y+.159,z+.673],[a,y+.159,z+.683],.045,steel,10);
       rod([a,y+.159,z+.681],[a,y+.159,z+.685],.038,ink,10)
     }
   }
 }
 function audio(R){
   const {box,rod,glow,front,tex}=R;
   const fabric=tex(128,256,(g,w,h)=>{
      fill(g,'#18191d',0,0,w,h);
      for(const y of [64,192]){
        disc(g,64,y,55,'#101115');disc(g,64,y,51,'#262b2e');disc(g,64,y,48,'#101215');
        disc(g,64,y,38,'#1b1e23');disc(g,64,y,17,'#101316');
      }
      for(let j=0;j<256;j+=4)for(let i=(j%8)/2;i<128;i+=4)fill(g,'#111119bb',i,j,2,2);
      edge(g,w,h)
   });
   for(let s of [-1,1]){
      const x=s*3.04;
      box(x-.215,4,1.61,x+.215,4.42,2.79,ink);
      front(x-.205,3.986,1.7,x+.205,2.52,fabric);
      rod([x,3.981,2.655],[x,4.006,2.655],.092,coal);
      rod([x,3.974,2.655],[x,3.981,2.655],.068,'#0c1017');
      rod([x,3.965,2.655],[x,3.974,2.655],.038,steel);
      box(x-.04,3.981,1.644,x+.04,4,1.659,glow('#ffa371'))
   }
 }
 window.furnish[0]=function(R){
   const {box,front,quad,tex,live,glow,rod,shadow}=R;
   R.shell({wall:'#232732',floor:'#2b2930',ceiling:'#252934',trim:'#0e141c',accent:orange,pattern:'carpet',lamps:false});
   const soft=glow('#ffe8c8'),amber=glow('#ff873f');
   // Slotted felt wall with walnut fins and edge-lit acoustic panels.
   box(-4.99,4.45,.01,4.99,4.49,4.16,'#10151d');
   for(let i=-49;i<=49;i++){
      let x=i*.1;
      box(x-.027,4.383,.08,x+.027,4.449,4.18,Math.abs(x)<2.75?'#3c434c':['#965335','#7b4c39','#865338'][Math.abs(i)%3])
   }
   for(const s of [-1,1]){
     for(const x of [2.73,3.42,4.66])verticalLight(R,s*x,4.327,.26,3.69);
     const x=s*4.04;
     box(x-.465,4.29,.18,x+.465,4.38,4.05,ink);
     for(let j=0;j<6;j++)box(x-.43,4.224,.24+.62*j,x+.43,4.29,.824+.62*j,j%2?'#41414a':'#303742');
     for(let j=-3;j<=3;j++){
       const y=j*1.07;
       box(4.879*s,y-.49,.2,4.98*s,y+.49,4.1,'#24222a');
       box(4.82*s,y-.437,.44,4.91*s,y+.437,3.85,j%2?'#3a3840':'#30313a');
       box(4.783*s,y-.463,.35,4.821*s,y-.434,3.95,amber)
     }
     for(const z of [.14,3.97])box(4.73*s,-4.46,z,4.83*s,4.36,z+.04,amber);
     // Dimmable overhead beams.
     for(const x of [1.8,3.6]){
       box(s*x-.143,-4.4,4.02,s*x+.143,4.41,4.15,ink);
       for(let y of [-3.3,-1.25,.81,2.89])box(s*x-.035,y-.73,4.012,s*x+.035,y+.73,4.02,soft)
     }
   }
   audio(R);
   // Roll-down screen, weighted bar and steel hangers.
   for(let x of [-2.46,2.46])rod([x,4.15,3.53],[x,4.15,4.2],.018,steel);
   box(-2.686,4.023,3.5,2.686,4.272,3.684,coal);
   box(-2.624,4.012,3.532,2.624,4.023,3.557,ash);
   box(-2.613,4.113,.871,2.613,4.175,3.535,'#060b11');
   front(-2.545,4.108,.932,2.545,3.477,live(1024,512,film));
   rod([-2.68,4.116,.887],[2.68,4.116,.887],.041,steel);
   for(let s of [-1,1])rod([2.584*s,4.116,.887],[2.681*s,4.116,.887],.045,ink);
   // Low media console with equipment racks.
   cabinet(R,0,4.007,4.78,0,.584,'#654434');
   for(let j=0;j<2;j++){
      const x=-.624+j*1.25;
      box(x-.59,3.681,.108,x+.59,3.817,.536,ink);
      for(let k=0;k<3;k++){
         let z=.133+k*.134;
         box(x-.563,3.67,z,x+.563,3.681,z+.12,'#343845');
         for(let m=0;m<24;m++)box(x-.516+m*.031,3.662,z+.027,x-.499+m*.031,3.67,z+.089,ink);
         for(let m=0;m<4;m++)box(x+.343+m*.052,3.659,z+.046,x+.367+m*.052,3.67,z+.074,!m?amber:glow('#7ddfc4'))
      }
   }
   // Cushioned team seating flanks a narrow illuminated aisle.
   const seat=seatMaker(R);
   for(let j=0;j<3;j++){
     const y=1.227-j*1.223,z=(j+1)*.078;
     for(let s of [-1,1]){
        box(s*.589,y-.61,0,s*4.4,y+.61,z,'#3d3c42');
        box(s*.587,y-.61,z-.016,s*.612,y+.61,z+.006,amber);
        for(let k=0;k<4;k++)seat(s*(.994+.862*k),y,z)
     }
   }
   // Low-profile ceiling projector.
   box(-.123,.728,3.61,.123,.93,4.2,steel);
   box(-.446,.58,3.4,.446,1.14,3.662,'#323843');
   for(let k=0;k<12;k++)box(-.386+k*.036,.571,3.45,-.37+k*.036,.58,3.6,ink);
   box(.27,.57,3.499,.322,.58,3.511,amber)
 };

 // One route combination, shown against two different coverages. The
 // illustration uses orange receiver magnets and white defensive backs.
 function coverage(g,w,h,t){
   const field=g.createLinearGradient(0,0,0,h);
   field.addColorStop(0,'#114137');field.addColorStop(.29,'#20574c');field.addColorStop(1,'#123d38');
   fill(g,field,0,0,w,h);
   for(let i=0;i<100;i++)fill(g,'#e8f1dc06',((i+1)*134.21)%w,(i*71.453)%h,26+(i*53)%190,1);
   const u=.5+.5*Math.cos(t*.84+1.07);
   function magnet(x,y,r,c){
     disc(g,x+3,y+6,r+1,'#04191291');disc(g,x,y+3,r+1,'#142b2a');
     disc(g,x,y+2,r,c===white?'#958e7b':'#ae3d16');
     disc(g,x,y-1,r,c);
     g.beginPath();g.arc(x,y-1,r-3,3.8,5.7);g.strokeStyle='#ffffff9c';g.lineWidth=2;g.stroke()
   }
   function route(a,b,c,p){
     const j=p<.41?0:1,v=j?(p-.41)/.59:p/.41,m=j?b:a,n=j?c:b;
     return [m[0]+(n[0]-m[0])*v,m[1]+(n[1]-m[1])*v]
   }
   g.lineJoin='round';g.lineCap='round';
   for(let side=0;side<2;side++){
     g.save();g.translate(512*side,0);
     text(g,side?'ZONE':'MAN',256,79,'400 73px Lineup',white,'center');
     for(const s of [-1,1]){
       const x=256+142*s;
       line(g,'#ff8947',6,[x-40,52],[x+40,52]);
       line(g,white,2,[x-40,61],[x+40,61])
     }
     for(let k=0;k<=5;k++){
       let y=112+k*60;
       line(g,'#f2f5e335',2,[31,y],[481,y]);
       if(k<5)for(let i=1;i<=4;i++)for(const x of [37,201,311,475])fill(g,'#ffffff44',x-4,y+12*i,8,1.6)
     }
     line(g,'#fff9eb74',2,[31,112],[31,412],[481,412],[481,112]);
     if(side){
       for(const [x,y,a,b] of [[138,186,100,64],[374,186,100,64],[119,302,81,49],[256,302,49,49],[393,302,81,49]]){
         g.beginPath();g.ellipse(x,y,a,b,0,0,tau);
         g.fillStyle='#8ad9ff42';g.fill();g.setLineDash([9,7]);
         g.strokeStyle='#a5f1ff';g.lineWidth=3;g.stroke();g.setLineDash([])
       }
     }
     const offense=[],defense=[];
     for(const s of [-1,1]){
       for(const inner of [0,1]){
         const start=[256+s*(inner?86:189),394],cut=[start[0],inner?301:293];
         const end=[256+s*(inner?185:43),inner?266:182],at=route(start,cut,end,u);
         g.setLineDash([6,7]);line(g,'#f8efcd95',3,start,cut,end);g.setLineDash([]);
         line(g,'#ff8b40',5,...u>.41?[start,cut,at]:[start,at]);
         let db;
         if(side){
           db=inner?[256+s*(95+25*u),330-26*u]:[256+s*(173-58*u),300-125*u];
         }else{
           db=[at[0]-s*(inner?3:22),at[1]-(inner?48:37)];
           g.setLineDash([4,5]);line(g,'#ffde6e',4,at,db);g.setLineDash([])
         }
         offense.push(at);defense.push(db)
       }
     }
     if(side)defense.push([256,331-46*u]);else defense.push([256,205-61*u]);
     for(let i=-2;i<=2;i++)magnet(256+i*23,392,8,orange);
     for(const p of offense)magnet(...p,13,orange);
     for(const p of defense)magnet(...p,13,white);
     text(g,side?'Cover an area':'Follow a receiver',256,478,'700 32px Space',white,'center');
     g.restore()
   }
   line(g,'#ffffff85',3,[512,29],[512,480]);edge(g,w,h)
 }
 function board(R){
   const {box,front,rod,live,tex}=R;
   box(-2.398,4.194,1.04,2.398,4.457,3.49,coal);
   box(-2.365,4.13,1.076,2.365,4.225,3.464,ash);
   box(-2.304,4.099,1.11,2.304,4.182,3.423,ink);
   front(-2.286,4.093,1.124,2.286,3.41,live(1024,512,coverage));
   for(let s of [-1,1]){
     for(let j=0;j<2;j++){
       rod([s*2.332,4.117,1.11+2.31*j],[s*2.332,4.143,1.11+2.31*j],.011,coal,8)
     }
   }
   box(-2.298,3.94,1.054,2.298,4.15,1.08,steel);
   box(-2.298,3.926,1.047,2.298,3.94,1.09,ash);
   for(let k=0;k<2;k++){
      for(let j=0;j<4;j++){
         let x=-2.07+.104*j,z=1.23+.106*k;
         rod([x,4.062,z],[x,4.09,z],.041,k?orange:white,10)
      }
   }
   box(1.635,3.982,1.082,1.797,4.072,1.138,ink);
   box(1.641,3.988,1.139,1.791,4.067,1.162,'#c0a375');
   const label=tex(1024,110,(g,w,h)=>{
      fill(g,'#172a2b',0,0,w,h);
      text(g,'DEFENSIVE BACKS',512,86,'400 75px Lineup',white,'center');
      for(let x of [15,795]){
        fill(g,orange,x,29,213,28);fill(g,white,x,66,213,8)
      }
   });
   front(-2.267,4.369,3.53,2.267,4.017,label)
 }
 function jersey(R,s){
   const c=s===1?white:'#372620',accent=s===1?'#432e27':white;
   return R.tex(512,512,(g,w,h)=>{
     const roll=g.createLinearGradient(0,0,w,h);
     roll.addColorStop(0,'#3e4a4b');roll.addColorStop(.63,'#212e32');roll.addColorStop(1,'#243939');
     fill(g,roll,0,0,w,h);
     g.save();
     g.beginPath();g.moveTo(207,36);g.quadraticCurveTo(256,77,305,36);
     for(let p of [[399,63],[484,178],[398,236],[376,211],[385,468],[127,468],[136,211],[114,236],[28,178],[113,63]])g.lineTo(...p);
     g.closePath();g.shadowColor='#010508';g.shadowOffsetY=12;g.shadowBlur=26;g.fillStyle=c;g.fill();
     g.clip();g.shadowColor='#00000000';
     for(let sign of [-1,1]){
       g.save();g.translate(256,0);g.scale(sign,1);
       for(const [i,color,weight] of [[0,accent,9],[15,orange,15],[34,accent,9]])line(g,color,weight,[97,185-i],[224,97-i]);
       line(g,'#00000047',4,[148,60],[115,147],[120,461]);
       line(g,'#00000018',9,[102,369],[114,459]);
       line(g,'#00000023',2,[0,119],[114,119]);g.restore()
     }
     g.beginPath();g.arc(256,23,59,0,Math.PI);g.strokeStyle=orange;g.lineWidth=13;g.stroke();
     text(g,'DEFENSE',256,166,'700 42px Space',accent,'center');
     g.textAlign='center';g.font='400 207px Lineup';g.lineWidth=9;g.strokeStyle=orange;
     const n=s===1?'24':'21';g.strokeText(n,256,396);g.fillStyle=accent;g.fillText(n,256,396);
     for(let i=0;i<30;i++)fill(g,'#0000000a',75+i*14,0,4,512);
     g.restore();edge(g,w,h)
   })
 }
 function gearCloset(R,s){
   const {box,rod,front,glow,ball,shadow}=R,x=s*3.59,y=4.157,l=x-.951,r=x+.951;
   const oak='#ab774b',wood='#79482d';
   cabinet(R,x,y,1.902,0,.815,wood);
   box(l,4.303,.811,r,4.409,3.803,coal);
   for(let dx of [-.911,.911])box(x+dx-.04,3.879,.811,x+dx+.04,4.38,3.82,wood);
   for(let z of [1.455,3.712]){
     box(l,3.879,z,r,4.389,z+.074,oak);
     box(l+.082,3.922,z-.022,r-.082,3.95,z,glow('#ffe6bf'))
   }
   box(x-.802,4.191,1.792,x+.802,4.314,3.397,ink);
   box(x-.756,4.154,1.839,x+.756,4.197,3.351,'#d1b17c');
   front(x-.731,4.143,1.864,x+.731,3.326,jersey(R,s));
   // Helmet on a stand with central stripe, ear pads and a curved facemask.
   const hx=x-s*.364,hz=1.106;
   shadow(hx,4.084,.815,.293,.211,.7);
   box(hx-.148,3.968,.815,hx+.148,4.258,.851,ink);
   rod([hx,4.089,.851],[hx,4.089,1.104],.038,steel);
   ball(hx,4.108,hz,.179,.183,.173,orange);
   ball(hx,4.108,hz,.047,.187,.175,white);
   ball(hx,4.108,hz,.027,.19,.178,'#442318');
   ball(hx,3.982,hz-.034,.152,.089,.091,ink);
   for(let d of [-1,1]){
      const u=hx+d*.152;
      ball(u,4.028,hz-.055,.036,.065,.091,orange);
      rod([u,3.946,hz-.042],[hx+d*.131,3.843,hz-.075],.012,ash,8);
      rod([hx+d*.131,3.843,hz-.075],[hx+d*.112,3.853,hz-.131],.012,ash,8)
   }
   for(let z of [hz-.075,hz-.13])rod([hx-.127,3.845,z],[hx+.127,3.845,z],.011,ash,8);
   // Stitched leather ball and a short row of game-plan binders.
   const bx=x+s*.49;
   shadow(bx,4.082,.815,.257,.148,.7);
   box(bx-.131,3.984,.815,bx+.131,4.175,.902,coal);
   ball(bx,4.08,.968,.159,.089,.089,'#914932');
   rod([bx-.061,4.007,1.021],[bx+.061,4.007,1.021],.005,white,6);
   for(let j=-3;j<=3;j++)rod([bx+j*.014,3.997,1.008],[bx+j*.014,4.018,1.031],.003,white,6);
   for(let i=0;i<4;i++){
     let px=x-.076+i*.06;
     box(px,3.963,.815,px+.055,4.283,1.15,[orange,white,coal,steel][i]);
     box(px+.007,3.958,.962,px+.047,3.962,1.105,'#d2c8b7')
   }
 }
 function officeSeat(R,x,y){
   const {box,rod,shadow,ball}=R,s=Math.sign(x);
   shadow(x,y,0,.46,.41,.64);
   rod([x,y,.076],[x,y,.444],.041,steel);
   for(let i=0;i<5;i++){
     let px=x+Math.cos(i*tau/5)*.277,py=y+Math.sin(i*tau/5)*.277;
     rod([x,y,.114],[px,py,.069],.019,steel,7);
     ball(px,py,.04,.039,.042,.04,ink,6)
   }
   box(x-.242,y-.249,.42,x+.242,y+.249,.514,ink);
   ball(x,y,.506,.26,.255,.061,coal,10);
   let u=x+s*.198;
   box(u-.049,y-.235,.57,u+.049,y+.235,1.111,coal);
   rod([u,y-.231,1.111],[u,y+.231,1.111],.049,coal,10);
   for(let d of [-1,1]){
     let v=y+d*.223;
     rod([x,v,.42],[x,v,.674],.017,steel,6);
     box(x-.157,v-.034,.667,x+.157,v+.034,.713,ink);
     rod([u,v,.568],[u,v,1.104],.05,coal,10);
     rod([u,v+d*.049,.618],[u,v+d*.049,1.087],.007,'#b75c34',6)
   }
 }
 function meetingTable(R){
   const {box,shadow,glow,rod,tex,quad}=R;
   const oak=tex(768,768,(g,w,h)=>{
     fill(g,'#bd8a58',0,0,w,h);
     for(let i=0;i<1400;i++){
       let x=i*7.412%w,y=182*Math.sin(i*82);
       g.beginPath();g.moveTo(x,y);
       g.bezierCurveTo(x+12*Math.sin(i/9),278,x-7,500,x+1,781);
       g.strokeStyle=i%3?'#59462c11':'#ffce8b19';g.lineWidth=1+i%3;g.stroke()
     }
     for(let j=0;j<12;j++)fill(g,'#4c271c59',j*64,0,1,h);
     edge(g,w,h)
   });
   const sheet=tex(256,330,(g,w,h)=>{
     fill(g,white,0,0,w,h);
     fill(g,orange,18,19,22,18);fill(g,coal,45,19,157,18);
     for(let y=59;y<306;y+=129){
       for(let j=0;j<5;j++)line(g,steel,1,[21,y+j*24],[227,y+j*24]);
       for(let j=0;j<9;j++){
         let x=32+j*23;
         disc(g,x,y+76,5,ink);
         disc(g,x+4,y+42-(j%3)*14,5,orange);
         line(g,coal,2,[x,y+76],[x,y+56],[x+(j%2?19:-16),y+20])
       }
     }
   });
   const y=.708;
   shadow(0,1.837,0,2.153,1.863,.67);
   for(let x of [-.873,.873]){
     box(x-.101,.917,0,x+.101,2.586,.744,coal);
     box(x-.253,.912,0,x+.253,2.595,.035,ink)
   }
   box(-1.383,y,.703,1.383,2.951,.777,'#8f5331');
   box(-1.353,y+.022,.677,1.353,2.92,.702,ink);
   quad([-1.381,2.95,.78],[1.381,2.95,.78],[1.381,y,.78],[-1.381,y,.78],oak);
   // Recessed cable channel and a small speakerphone.
   box(-.073,1.109,.781,.073,2.611,.793,coal);
   box(-.06,1.12,.793,.06,2.6,.797,ink);
   shadow(0,1.898,.797,.296,.236,.59);
   rod([0,1.898,.797],[0,1.898,.857],.169,ink,24);
   rod([0,1.898,.858],[0,1.898,.865],.153,glow('#80f2d6'),24);
   rod([0,1.898,.866],[0,1.898,.885],.143,coal,24);
   for(let j=0;j<3;j++){
     for(let s of [-1,1]){
       const v=1.042+.801*j;
       officeSeat(R,s*1.625,v);
       if(j===2&&s===1)continue;
       const u=s*1.053;
       shadow(u,v,.781,.313,.253,.4);
       box(u-.181,v-.14,.781,u+.181,v+.14,.797,coal);
       quad([u-s*.164,v+s*.114,.8],[u-s*.164,v-s*.114,.8],[u+s*.164,v-s*.114,.8],[u+s*.164,v+s*.114,.8],sheet);
       rod([u-.113,v+.161,.79],[u+.103,v+.185,.79],.009,ink,6);
       if((j===1)!==(s===1)){
         const a=u-s*.278,b=v+s*.12;
         shadow(a,b,.781,.091,.077,.64);
         rod([a,b,.781],[a,b,.913],.045,white);
         rod([a,b,.811],[a,b,.877],.046,'#9e6b42');
         rod([a,b,.913],[a,b,.928],.052,ink)
       }
     }
   }
 }
 window.furnish[1]=function(R){
   const {box,rod,glow}=R;
   R.shell({wall:'#364e4c',floor:'#716052',ceiling:'#696f69',trim:'#1c2929',accent:orange,pattern:'oak',lamps:true});
   const light=glow('#fff1c4');
   for(let s of [-1,1]){
     for(let i=0;i<35;i++){
       let y=i*.257-4.49;
       box(s*4.951,y,.092,s*4.99,y+.247,1.178,i%2?'#8f5b39':'#996441')
     }
     for(let [z,h,c] of [[1.158,.074,ink],[2.596,.073,white],[2.721,.21,orange],[2.996,.072,white]])box(s*4.927,-4.495,z,s*4.962,4.49,z+h,c);
     for(let x of [2.476,4.739])verticalLight(R,x*s,4.339,.134,3.978);
     gearCloset(R,s)
   }
   board(R);meetingTable(R);
   // Suspended linear fixtures above the work surface.
   for(let x of [-1.226,1.226]){
     for(let y of [.665,2.819])rod([x,y,3.438],[x,y,4.196],.009,ink,6);
     box(x-.095,.493,3.335,x+.095,2.983,3.457,coal);
     box(x-.078,.506,3.31,x+.078,2.967,3.339,light)
   }
 };
})();
