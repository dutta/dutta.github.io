// Ball Flight Lab. The luminous arc and the X/Y track on the turf are
// projections of the same illustrative pass. Height is exaggerated for clarity.
window.furnish[2]=function(R){
 'use strict';
 R.shell({wall:'#24323e',floor:'#344352',ceiling:'#212e3a',trim:'#141f2a',
   accent:'#e6652d',pattern:'rubber',lamps:true});
 const {box,front,quad,rod,ball,shadow,tex,live,glow}=R;
 const steel='#728b9d',edge='#abbec6',silver='#d0d8d6',rust='#d45421',titanium='#415361',
   ink='#101924',black='#0a1019',carbon='#1c2732',marine='#1f4350',
   dot=glow('#ffe298'),fire=glow('#ff6b26'),cyan=glow('#5fe1f6'),
   lamp=glow('#d4f7ff'),marker=glow('#54a7b6');
 const tau=Math.PI*2,{sin,cos}=Math;
 function paint(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function disk(g,c,x,y,r){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()}
 function pin(x,y,z,r,c){ball(x,y,z,r,r,r,c,8)}
 function wire(pts,r,c,n=7){for(let i=1;i<pts.length;i++)rod(pts[i-1],pts[i],r,c,n)}
 function rail(x,y,z,l){
   box(x-l*.5,y,z,x+l*.5,y+.095,z+.097,titanium);
   box(x-l*.5,y-.002,z+.033,x+l*.5,y,z+.073,black);
   box(x-l*.5,y-.004,z+.08,x+l*.5,y-.002,z+.091,steel)
 }
 // Acoustic baffles flank a steel calibration wall.
 box(-3.09,4.33,.07,3.09,4.48,3.97,ink);
 for(const s of [-1,1]){
   for(let j=0;j<17;j++){
     const x=s*(3.126+j*.111);
     box(x-.039,4.295-(j%3)*.045,.1,x+.039,4.482,4.18,j%3?carbon:titanium);
   }
   for(let j=0;j<5;j++){
     const y=-3.54+j*1.56;
     box(s*4.91,y,.28,s*4.98,y+1.52,3.91,'#1d2a37');
     box(s*4.88,y,2.935,s*4.915,y+1.52,2.98,steel);
     box(s*4.865,y,2.935,s*4.883,y+1.37,2.948,cyan)
   }
   box(s*3.119,4.13,.14,s*2.954,4.36,4.02,titanium);
   box(s*3.066,4.103,.19,s*3.025,4.14,3.91,lamp);
   box(s*4.69,4.06,.12,s*4.72,4.26,3.66,fire);
   box(s*4.22,-3.90,.004,s*4.25,4.15,.007,rust);
 }
 const back=tex(1440,768,(g,w,h)=>{
   const bg=g.createRadialGradient(742,532,0,742,532,816);
   bg.addColorStop(0,'#184451');bg.addColorStop(.6,'#102535');bg.addColorStop(1,'#09131e');
   paint(g,bg,0,0,w,h);
   for(let x=0;x<w;x+=16)paint(g,'#3e7c852b',x,0,1,h);
   for(let y=0;y<h;y+=16)paint(g,'#3e7c852b',0,y,w,1);
   for(const x of [67,w-67])for(let y=64;y<h;y+=160) {
     paint(g,'#adc4c9',x-28,y-28,56,56);
     paint(g,'#101e29',x-28,y-28,28,28);paint(g,'#101e29',x,y,28,28)
   }
 });
 front(-2.925,4.304,.24,2.925,3.36,back);
 for(let i=-8;i<=8;i++){
   let x=i*.325;
   rod([x,4.274,.24],[x,4.274,3.36],.006,'#30606f',6);
   for(let j=0;j<10;j+=2)pin(x,4.26,.24+j*.312,.015,'#66939e')
 }
 for(let j=0;j<=10;j++){
   const z=.24+j*.312;
   rod([-2.618,4.283,z],[2.618,4.283,z],.007,'#315b6c',6);
 }
 for(let z of [.155,3.35])rail(0,4.22,z,5.94);
 // Etched identification across the lintel.
 const fascia=tex(1600,160,(g,w,h)=>{
   paint(g,'#101b26',0,0,w,h);
   g.textBaseline='middle';g.font='400 125px Lineup';g.fillStyle='#fff5dc';
   g.fillText('NFL',58,87);let dx=g.measureText('NFL').width;
   g.fillStyle='#ff733c';g.fillText('3D',dx+58,87);
   paint(g,'#2d4e5e',397,30,4,100);
   g.font='700 86px Space';g.letterSpacing='6px';g.fillStyle='#c1dbe3';
   g.fillText('BALL FLIGHT LAB',467,87,870);
   g.font='400 58px monospace';g.fillStyle='#ff762f';g.fillText('03',1422,88)
 });
 box(-2.943,4.19,3.431,2.943,4.35,4.08,carbon);
 front(-2.90,4.181,3.464,2.90,4.044,fascia);
 // The rig is suspended on vibration isolators. A narrow amber line picks
 // up the perimeter of the table from the hallway.
 const Y=2.16,Z=.94,X=2.28;
 shadow(0,Y,0,3.25,1.71,.8);
 box(-1.992,Y-.769,.064,1.992,Y+.769,.66,ink);
 box(-1.94,Y-.809,.116,1.94,Y+.817,.579,carbon);
 for(const s of [-1,1])for(const d of [-1,1]){
    const x=s*2.063,y=Y+.831*d;
    shadow(x,y,0,.33,.33,.78);
    rod([x,y,.012],[x,y,.1],.152,black,20);
    rod([x,y,.098],[x,y,.541],.118,steel,16);
    rod([x,y,.122],[x,y,.476],.124,titanium,16);
    rod([x,y,.54],[x,y,.662],.141,ink,18);
    rod([x,y,.544],[x,y,.574],.142,fire,18);
 }
 box(-2.23,Y-1.06,.656,2.23,Y+1.06,.719,steel);
 box(-2.432,Y-1.158,.716,2.432,Y+1.158,.81,ink);
 box(-2.423,Y-1.1585,.814,2.423,Y+1.1585,.843,fire);
 box(-2.444,Y-1.176,.843,2.444,Y+1.176,.931,titanium);
 box(-2.431,Y-1.168,.931,2.431,Y+1.168,.935,ink);
 box(-2.301,Y-1.032,.935,2.301,Y+1.032,.938,steel);
 for(let i=-23;i<=23;i++){
   const x=i*.1;
   box(x-.004,.979,.89-(i%5===0?.022:0),x+.004,.984,.923,edge)
 }
 // Regulation field proportions, two sets of readable yard numerals and
 // an oblique, flat projection of the pass.
 const field=tex(1944,864,(g)=>{
   const w=2160,h=960;g.scale(.9,.9);
   for(let j=0;j<24;j++)paint(g,j%2?'#145348':'#155c50',j*90,0,90,h);
   paint(g,'#193441',0,0,180,h);paint(g,'#193441',w-180,0,180,h);
   for(let i=10;i<=110;i++){
     const x=i*18;
     if(i%5===0)paint(g,'#b2d9cc',x-2,0,4,h);
     for(let y of [18,299,643,924])paint(g,'#d9ebe3',x-1.65,y,3.3,18);
     if(i>10&&i<110&&i%10===0){
       g.textAlign='center';g.textBaseline='middle';g.font='400 72px Lineup';g.fillStyle='#e3eee0';
       for(const d of [-1,1]){
          g.save();g.translate(x,h/2+d*309);if(d<0)g.rotate(Math.PI);
          let num=String(Math.min(i-10,110-i));
          g.fillText(num[0],-23,0);g.fillText(num[1],23,0);g.restore();
       }
     }
   }
   for(let d of [-1,1]){
     g.save();g.translate(w/2+d*990,h/2);g.rotate(-d*Math.PI/2);
     g.font='400 105px Lineup';g.fillStyle='#b6d6c6';g.letterSpacing='14px';g.fillText('NFL3D',0,2);g.restore();
   }
   g.strokeStyle='#cbe9dc';g.lineWidth=13;g.strokeRect(0,0,w,h)
 });
 const fw=X*4/9;
 quad([-X,Y+fw,Z],[X,Y+fw,Z],[X,Y-fw,Z],[-X,Y-fw,Z],field);
 const A=1.84,D=.494,H=1.19,B=1.15;
 const arc=t=>[A*(t*2-1),Y+D*(t*2-1),B+H*4*t*(1-t)];
 const flat=t=>[...arc(t).slice(0,2),Z+.014];
 const progress=t=>(.295+t/3.9)%1;
 for(let j=0;j<68;j++)rod(arc(j/68),arc((j+1)/68),.016,fire,9);
 for(let j=0;j<28;j++)rod(flat(j/28),flat((j+.61)/28),.013,cyan,7);
 for(let j=0;j<=12;j++){
    const t=j/12,a=arc(t),p=flat(t);
    if(j%2===0){
      rod(p,a,j===6?.009:.005,j===6?cyan:marker,6);
      rod([p[0],p[1],Z+.001],p,j===6?.094:.057,ink,12);
      rod(p,[p[0],p[1],Z+.023],j===6?.058:.03,cyan,12);
    }
    if(j!==6)pin(...a,j%12===0?.062:.034,dot);
 }
 for(const s of [-1,1]){
   const x=s*A,y=Y+s*D;
   for(let i=0;i<24;i++){
     const q=a=>[x+.124*cos(a*tau/24),y+.124*sin(a*tau/24),Z+.01];
     rod(q(i),q(i+1),.01,fire,6)
   }
   for(let d of [-1,1]) {
     const x=s*(X-.05);
     rod([x,Y+d*.98,Z],[x,Y+d*.98,Z+.059],.017,rust,7)
   }
 }
 // A thin luminous plane follows the same trajectory in depth, just ahead
 // of the tube. Its moving point is occluded by the football at the apex.
 const trace=live(1024,384,(g,w,h,t)=>{
   const f=progress(t);
   const point=v=>[w*(.5+(v-.5)*A/2),h*(2.525-arc(v)[2])/1.51];
   g.lineCap='round';
   for(let j=0;j<30;j++){
      const u=f-j*.006;
      if(u<0)break;
      g.strokeStyle='rgba(255,239,172,'+(1-j/30)+')';g.lineWidth=10-j*.27;
      g.beginPath();g.moveTo(...point(u));g.lineTo(...point(Math.max(0,u-.007)));g.stroke()
   }
   const [x,y]=point(f),halo=g.createRadialGradient(x,y,0,x,y,40);
   halo.addColorStop(0,'#fffbe6');halo.addColorStop(.28,'#ffe18ed0');halo.addColorStop(1,'#fc552100');
   disk(g,halo,x,y,40);disk(g,'#fff9e7',x,y,11)
 });
 const face=(x,z)=>[x,Y+D*x/A-.024,z];
 quad(face(-2,2.525),face(2,2.525),face(2,1.015),face(-2,1.015),trace);
 // Leather panels, two painted practice stripes, inset seams and eight laces.
 // The long axis follows the tangent to the pass at its highest point.
 const L=Math.hypot(A,D),U=A/L,V=D/L;
 function skin(u,a,h=0){
    const r=.185*Math.max(.00001,1-u*u)**.72+h;
    return [U*u*.318+V*r*cos(a),Y+V*u*.318-U*r*cos(a),B+H+r*sin(a)]
 }
 const bands=[-1,-.946,-.84,-.749,-.64,-.53,-.36,-.18,0,.18,.36,.53,.64,.749,.84,.946,1];
 for(let j=0;j<20;j++){
    const a=(j-3)*tau/20,b=a+tau/20;
    for(let i=0;i<bands.length-1;i++){
       const u=bands[i],v=bands[i+1];
       const m=i===3||i===12?'#fce7c4':['#a54220','#b6532c','#923819','#a94121'][Math.floor(j/5)];
       quad(skin(u,b),skin(v,b),skin(v,a),skin(u,a),m);
       if(j%5===0)rod(skin(u,a),skin(v,a),.0045,'#562016',5);
    }
 }
 const seam=tau/10;
 for(let j=-4;j<4;j++)rod(skin(j*.114,seam,.005),skin((j+1)*.114,seam,.005),.007,'#f0dcc0',7);
 for(let i=0;i<8;i++){
   let u=(i-3.5)*.111;
   wire([skin(u,seam-.22,.005),skin(u,seam,.014),skin(u,seam+.22,.005)],.008,'#fff1d3');
 }
 // A pair of physical height gauges. Their short crossbars extend behind
 // the pass in the depth direction so the flight volume reads in perspective.
 const ruler=tex(72,1024,(g,w,h)=>{
   paint(g,'#1e3745',0,0,w,h);
   for(let i=0;i<81;i++)paint(g,i%10?'#8eabb7':'#d7f3eb',0,106+i*11,i%10?i%5?18:36:61,i%10?2:5);
   g.fillStyle='#b9faff';g.font='700 61px Space';g.fillText('Z',17,69)
 });
 for(const d of [-1,1]){
   const x=2.345*d,y=Y+.968;
   box(x-.083,y-.076,Z-.01,x+.083,y+.074,3.102,carbon);
   front(x-.066,y-.079,Z+.037,x+.066,3.076,ruler);
   box(x-.091,y-.087,3.077,x+.091,y+.087,3.112,cyan);
   box(x-.093,y-.086,.935,x+.093,y+.086,1.094,titanium);
   box(x-.084,y-.089,2.293,x+.084,y+.089,2.36,rust);
   box(x-.086,y-.1,2.329,x+.086,y-.089,2.35,dot);
   for(let j=0;j<5;j++){
     let z=1.182+j*.375;
     rod([x,y+.05,z],[x,4.282,z],.009,marine,6)
   }
 }
 // Optical tracking heads. Molded, stepped housings, a glassy lens
 // surrounded by an IR ring and a recording light.
 function sensor(x,y,z,dx,dy,dz){
   const len=Math.hypot(dx,dy,dz),a=[dx/len,dy/len,dz/len];
   const b=[-dy/Math.hypot(dx,dy),dx/Math.hypot(dx,dy),0];
   const c=[-a[2]*b[1],a[2]*b[0],Math.hypot(a[0],a[1])];
   const p=(u,v=0,w=0)=>[x,y,z].map((s,i)=>s+a[i]*u+b[i]*v+c[i]*w);
   rod(p(-.21),p(.03),.167,titanium,8);
   rod(p(-.223),p(-.152),.172,black,8);
   rod(p(-.14),p(-.117),.169,rust,8);
   rod(p(.03),p(.059),.167,silver,8);
   rod(p(.059),p(.074),.157,ink,8);
   rod(p(.076),p(.109),.105,steel,16);
   rod(p(.109),p(.17),.119,black,16);
   rod(p(.17),p(.179),.089,cyan,16);
   rod(p(.179),p(.182),.084,'#103759',16);
   rod(p(.182),p(.185),.064,black,12);
   pin(...p(.188,.031,.036),.014,lamp);
   pin(...p(.077,-.091,.092),.014,fire)
 }
 // Overhead extrusions and reference cameras, set wide of the arc.
 rail(0,3.598,3.177,5.99);
 for(const d of [-1,1]){
   const x=d*2.03;
   rod([x,3.636,3.266],[x,3.636,4.2],.033,steel);
   box(x-.156,3.565,3.145,x+.156,3.73,3.285,carbon);
   box(x-.073,3.495,2.989,x+.073,3.674,3.165,steel);
   sensor(x,3.506,2.90,-x*.62,-1.53,-.71);
   wire([[x,3.68,2.97],[x+d*.2,3.718,2.95],[x+d*.26,3.715,3.12],[x+d*.337,3.663,3.22]],.021,black);
   const a=d*3.55;
   box(a-.843,2.21,3.521,a+.843,2.472,3.604,titanium);
   box(a-.776,2.24,3.505,a+.776,2.435,3.523,lamp);
   for(let s of [-1,1])rod([a+s*.675,2.334,3.6],[a+s*.675,2.334,4.2],.013,steel);
 }
 // Portable camera dolly with a small three-legged tripod and coiled cable.
 const cx=2.92,cy=1.91,cz=1.857;
 shadow(cx,cy,0,.91,.69,.73);
 for(let j=0;j<3;j++){
    const a=tau*j/3+.413;
    const foot=[cx+.626*cos(a),cy+.626*sin(a),.067];
    const hip=[cx+.068*cos(a),cy+.068*sin(a),cz-.32];
    const knee=hip.map((v,i)=>(v+foot[i])/2);
    rod(foot,knee,.032,edge);rod(knee,hip,.051,carbon);
    rod(knee,[cx,cy,.662],.02,steel);
    rod(knee,knee.map((v,i)=>v+(hip[i]-v)*.065),.06,rust);
    box(foot[0]-.065,foot[1]-.064,.01,foot[0]+.065,foot[1]+.064,.084,black);
    shadow(foot[0],foot[1],0,.18,.14,.79)
 }
 rod([cx,cy,.584],[cx,cy,cz-.07],.041,ink);
 rod([cx,cy,cz-.387],[cx,cy,cz-.231],.121,titanium);
 rod([cx,cy,cz-.238],[cx,cy,cz-.15],.084,rust);
 sensor(cx,cy,cz,-1,-.49,.048);
 const cable=[];
 for(let j=0;j<=55;j++){
   const u=j/55,x=cx+.23+.075*sin(u*tau*6),y=cy+.019+.075*cos(u*tau*6);
   cable.push([x,y,cz-.096-u*1.665])
 }
 wire([[cx+.13,cy+.029,cz],...cable,[cx+.181,cy+.136,.02],[cx+.482,cy+.52,.02],[3.33,3.38,.02],[3.51,4.21,.02]],.012,black);
 // Oscillograph on the opposite bench, synchronized with the luminous dot.
 const scope=live(512,256,(g,w,h,t)=>{
   const f=progress(t);
   paint(g,'#071823',0,0,w,h);
   paint(g,'#173342',0,0,w,43);
   g.font='700 23px Space';g.fillStyle='#c5f1f8';g.fillText('NFL3D',20,30);
   g.textAlign='right';g.fillStyle='#a7d0da';g.font='400 19px monospace';g.fillText('SIMULATION',w-16,28);
   for(let i=0;i<=20;i++)paint(g,'#193b48',64+21*i,59,1,179);
   for(let j=0;j<=8;j++)paint(g,'#193b48',64,59+j*22,421,1);
   paint(g,'#84bfc6',63,59,2,179);
   paint(g,'#639598',64+420*f,59,2,177);
   for(const d of [0,1]){
      const c=d?'#ffd17a':'#4ddeb8';
      const xy=q=>[64+420*q,d?151-4*q*(1-q)*82:224-46*q];
      g.textAlign='left';g.font='700 21px Space';g.fillStyle=c;g.fillText(d?'Z':'XY',15,d?116:212);
      for(let k=0;k<2;k++){
         g.strokeStyle=c;g.lineWidth=k?4:2;g.globalAlpha=k?1:.42;g.beginPath();
         for(let j=0;j<=100;j++)g.lineTo(...xy(j*(k?f:1)/100));
         g.stroke()
      }
      disk(g,c,...xy(f),7)
   }
 });
 const bx=-3.399,by=2.499;
 shadow(bx,by,0,1.379,.778,.69);
 for(let d of [-1,1]){
   const x=bx+d*.79;
   box(x-.051,by-.371,.031,x+.051,by+.372,.872,titanium);
   box(x-.062,by-.389,.017,x+.062,by+.39,.121,black)
 }
 box(bx-.944,by-.469,.857,bx+.944,by+.468,.941,steel);
 box(bx-.936,by-.462,.941,bx+.936,by+.465,.962,ink);
 box(bx-.666,by-.177,.964,bx+.666,by+.405,1.039,titanium);
 box(bx-.078,by+.041,1.022,bx+.078,by+.237,1.466,steel);
 box(bx-.762,by-.142,1.228,bx+.762,by+.206,2.084,black);
 box(bx-.749,by-.151,1.245,bx+.749,by-.141,2.06,titanium);
 front(bx-.709,by-.157,1.318,bx+.709,2.027,scope);
 box(bx+.551,by-.153,1.273,bx+.62,by-.152,1.283,cyan);
 box(bx-.661,by-.432,.964,bx+.661,by-.215,1.034,carbon);
 for(let j=0;j<8;j++){
   const x=bx-.54+j*.113;
   box(x-.041,by-.381,1.034,x+.041,by-.288,1.064,j===0?fire:titanium);
 }
 for(let j=0;j<3;j++){
   const x=bx+.364+j*.114;
   rod([x,by-.333,1.034],[x,by-.333,1.095],.041,steel);
   box(x-.003,by-.369,1.096,x+.003,by-.349,1.099,ink)
 }
 // Equipment rack at the far wall.
 for(const d of [-1,1]){
    const x=d*3.707;
    box(x-.464,3.645,.07,x+.464,4.133,1.227,black);
    for(let i=0;i<6;i++){
      const z=.126+i*.174;
      box(x-.428,3.608,z,x+.428,3.656,z+.159,titanium);
      for(let j=0;j<9;j++)box(x-.312+j*.046,3.60,z+.037,x-.288+j*.046,3.609,z+.127,ink);
      for(let j=0;j<3;j++)box(x+.203+j*.041,3.601,z+.06,x+.228+j*.041,3.61,z+.082,(i+j)%4?marker:fire)
    }
    shadow(x,3.79,0,.799,.547,.74)
 }
};
