// The December build bench, with a wired bank of twenty-five presents.
window.furnish[9] = function(R) {
  'use strict';
  R.shell({wall:'#31534c',floor:'#996245',ceiling:'#454236',trim:'#402c28',
    accent:'#ec9746',pattern:'oak',lamps:true});
  const {box,front,quad,rod,ball,shadow,tex,live,glow}=R;
  const pi=Math.PI, tau=pi*2, {cos,sin}=Math;
  const ink='#212526', wood='#774328', rim='#b9743d', dark='#44281e',
    brass='#e7ae53', white='#ffe5b1', red='#bc332b', green='#126352',
    bulb=glow('#fff0aa'), hot=glow('#ff834d'), mint=glow('#69ffce');
  let seed=1225;
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  function bead(x,y,z,r,m){ball(x,y,z,r,r,r,m,8)}
  function wire(points,r,m) {
    for(let i=1;i<points.length;i++) rod(points[i-1],points[i],r,m,7);
  }
  function line(g,x,y,u,v,m,w){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=m;g.stroke();
  }
  function disc(g,x,y,r,m){
    g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=m;g.fill();
  }
  // Beadboard and picture rail.
  box(-5,4.41,.07,5,4.47,1.14,dark);
  for(let i=0;i<50;i++) box(-5+i*.2,4.39,.12,-4.805+i*.2,4.415,1.09,i%4===2?'#693e29':'#603926');
  box(-5,4.34,1.09,5,4.47,1.16,rim);
  for(const x of [-5,5]){
    box(x,-4.49,0,x*.982,4.46,1.12,dark);
    box(x,-4.49,1.09,x*.97,4.4,1.16,rim);
    for(let i=0;i<14;i++)box(x*.977,i*.63-4.35,.06,x*.983,i*.63-4.29,1.1,wood);
  }

  // Frosted winter window. Painted light from the other side of the stadium.
  const night=tex(768,544,(g,w,h)=>{
    const sky=g.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,'#10192b');sky.addColorStop(.72,'#335470');sky.addColorStop(1,'#6a8a9c');
    g.fillStyle=sky;g.fillRect(0,0,w,h);
    for(let j=0;j<2;j++){
      let x=0;
      while(x<w){
        let width=30+rand()*90,y=255+rand()*160+j*80;
        g.fillStyle=j?'#192336':'#24334a';
        g.fillRect(x,y,width,h-y);g.fillRect(x+10,y-14,20,15);
        for(let u=x+8;u<x+width-8;u+=13)for(let v=y+10;v<h;v+=20){
          if(rand()<.65)continue;
          g.fillStyle=rand()<.6?'#deb579':'#869bb2';
          g.fillRect(u,v,5,7);
        }
        x+=width;
      }
    }
    for(let i=0;i<580;i++)disc(g,w*rand(),h*rand(),.5+rand()*2.8,'#deefffc0');
  });
  box(1.48,4.31,1.34,4.7,4.46,3.65,dark);
  front(1.55,4.3,1.4,4.63,3.59,night);
  for(const x of [1.54,2.57,3.60,4.64]) box(x-.033,4.24,1.38,x+.033,4.31,3.61,wood);
  for(const z of [1.39,2.5,3.6]) box(1.5,4.24,z-.03,4.68,4.31,z+.03,wood);
  box(1.4,4.07,1.31,4.78,4.39,1.39,rim);

  // The oversized wooden Advent cabinet has separate deep recesses and lids.
  const pitch=.47, base=.55;
  shadow(0,3.5,0,1.98,.96,.75);
  box(-1.24,3.08,.15,1.24,4.13,2.97,dark);
  for(const x of [-1.15,1.15])box(x-.08,3.12,.01,x+.08,4.09,.18,wood);
  box(-1.28,2.97,.16,1.28,4.16,.53,wood);
  for(let i=-1;i<2;i++){
    let x=i*.81;
    box(x-.388,2.942,.2,x+.388,2.97,.47,'#95512d');
    rod([x-.11,2.9,.36],[x+.11,2.9,.36],.022,brass);
    for(const d of [-1,1])rod([x+d*.09,2.9,.36],[x+d*.09,2.95,.36],.016,brass);
  }
  for(let i=0;i<=5;i++) {
    const x=pitch*(i-2.5),z=base+i*pitch;
    box(x-.016,2.975,base,x+.016,3.12,2.91,rim);
    box(-1.19,2.974,z-.016,1.19,3.12,z+.016,rim);
  }
  for(const d of [-1,1]){
    box(d*1.19,2.94,.53,d*1.265,4.1,2.98,'#9d592f');
    box(d*1.215,2.935,.52,d*1.228,2.94,2.98,brass);
  }
  for(const z of [.49,2.91]){
    box(-1.31,2.91,z,1.31,4.16,z+.064,rim);
    box(-1.31,2.905,z+.012,1.31,2.91,z+.027,brass);
  }
  const colors=['#b32630','#0c665d','#a93921','#195744','#bf2631'];
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){
    const x=(i-2)*pitch,z=base+(4.5-j)*pitch;
    const m=colors[(i+j*3)%5];
    box(x-.199,3.015,z-.202,x+.199,3.12,z+.118,m);
    box(x-.209,3.002,z+.118,x+.209,3.12,z+.193,m);
    // The little brass loops are proud of the lids.
    for(const d of [-1,1]) {
      wire([[x,2.993,z+.169],[x+d*.071,2.972,z+.207],
        [x+d*.098,2.976,z+.176],[x,2.993,z+.158]],.009,brass);
    }
    bead(x,2.974,z+.16,.023,white);
  }
  // One addressable strip per row. A chase runs across the actual cubbies,
  // settles on a day, then hands off to a different column.
  const grid=live(500,500,(g,w,h,t)=>{
    const phase=t*1.12,step=Math.floor(phase),frac=phase-step;
    const next=(step*7+6)%25;
    g.textAlign='center';g.textBaseline='middle';g.font='400 38px Lineup, sans-serif';
    for(let j=0;j<5;j++)for(let i=0;i<5;i++){
      const n=j*5+i,x=i*100+50,y=j*100+50;
      const active=n===next,lit=i===next%5;
      const k=active ? .78+.22*sin(frac*pi) : lit ? .32 : .04;
      const a=.5+.5*cos(2.6*t-(i+j)*.86);
      g.fillStyle='rgba(101,255,204,'+(k*.64+a*.095)+')';g.fillRect(x-42,y-41,84,84);
      g.fillStyle=active?'#ffe9a0':'#df9d48';
      g.fillRect(x-5,y-40,10,82);g.fillRect(x-42,y-7,84,10);
      g.fillStyle='#35100966';g.fillRect(x-42,y-25,84,3);
      disc(g,x,y+2,26,'#431a18aa');disc(g,x,y,26,'#edbb6b');
      disc(g,x,y,24,active?'#fff1af':(i+j*3)%5%2?'#08423b':'#831b25');
      g.fillStyle=active?'#0d4b42':'#fff1c9';g.fillText(n+1,x,y+2);
      g.fillStyle=active?'#edfff5':lit?'#78ffda':'#ffcc78';
      g.globalAlpha=.51+.49*Math.max(a,k);
      for(let b=-40;b<=40;b+=10) {
        const r=active ? 2.65 : 1.6;
        g.fillRect(x+b-r,y+43-r,r*2,r*2);
        if(lit){
          g.fillRect(x+b-r,y-43-r,r*2,r*2);
          g.fillRect(x+43-r,y+b-r,r*2,r*2);g.fillRect(x-43-r,y+b-r,r*2,r*2);
        }
      }
      g.globalAlpha=1;
    }
  });
  front(-1.175,2.999,base,1.175,base+pitch*5,grid);
  const marquee=tex(1024,208,(g,w,h)=>{
    g.fillStyle='#872728';g.fillRect(0,0,w,h);
    g.strokeStyle='#efb261';g.lineWidth=5;g.strokeRect(10,10,w-20,h-20);
    g.font='400 148px Lineup, sans-serif';g.textAlign='center';
    g.fillStyle='#4d151d';g.fillText('ADVENT',515,170);
    g.fillStyle='#ffe6b3';g.fillText('ADVENT',512,164);
    for(const x of [154,870]){
      for(let i=0;i<6;i++){
        let a=i*pi/3;
        let p=(d,k)=>[x+d*sin(a)+k*cos(a),104+d*cos(a)-k*sin(a)];
        line(g,x,104,...p(58,0),white,6);
        for(let d of [-1,1])line(g,...p(29,0),...p(46,17*d),white,5);
      }
    }
  });
  box(-1.21,3,2.96,1.21,3.71,3.49,dark);
  box(-1.185,2.974,2.98,1.185,3,3.47,brass);
  front(-1.16,2.97,2.991,1.16,3.46,marquee);
  for(const d of [-1,1])for(let n=0;n<5;n++)bead(d*1.066,2.969,3.06+n*.082,.024,bulb);

  // A fir, built in irregular tiers. Lights follow a spiral around its branches.
  const tx=2.42,ty=2.48;
  shadow(tx,ty,0,1.4,1.08,.68);
  rod([tx,ty,.02],[tx,ty,.68],.14,wood);
  rod([tx,ty,.01],[tx,ty,.22],.36,red);
  rod([tx,ty,.203],[tx,ty,.235],.367,brass);
  const pine=['#114332','#1d5940','#20583d','#237050','#175539','#2d7351'];
  for(let j=0;j<6;j++) {
    const z=.47+j*.386,rad=1.04-j*.114;
    const point=(i,r,h)=>[tx+r*cos(i*tau/32+j),ty+r*sin(i*tau/32+j),h];
    for(let i=0;i<32;i++){
      const bottom=k=>point(k,rad*(k%2?.98:.91),z+(k%2?-.052:.053));
      quad(point(i,.032,z+.86),point(i+1,.032,z+.86),bottom(i+1),bottom(i),pine[(j+i%3)%pine.length]);
    }
  }
  let previousLight;
  for(let n=0;n<115;n++){
    const k=n/114,z=.49+k*2.55,a=k*5.5*tau-.8;
    const tier=Math.min(5,Math.floor((z-.47)/.386));
    const height=z-.47-tier*.386;
    const rad=(1.04-.114*tier)*(1-height/.86)+.065;
    const x=tx+rad*cos(a),y=ty+rad*sin(a);
    if(previousLight)rod(previousLight,[x,y,z],.009,'#254733',5);
    previousLight=[x,y,z];
    bead(x,y,z,.03,n%5?bulb:hot);
    if(n%4===0){
      const m=['#cd252c','#ffa547','#d03837','#f5dca0','#cf2429'][(n/4)%5];
      ball(x,y,z-.098,.078,.078,.083,m,10);
      bead(x-.022,y-.061,z-.062,.014,bulb);
    }
  }
  const starPoint=(k,y)=>[tx+(k%2?.12:.266)*sin(k*pi/5),y,3.32+(k%2?.12:.266)*cos(k*pi/5)];
  for(let i=0;i<10;i++){
    const a=starPoint(i,ty),b=starPoint(i+1,ty);
    quad([tx,ty-.107,3.32],a,b,[tx,ty-.107,3.32],i%2?bulb:brass);
    rod(a,b,.012,bulb,6);
  }
  function parcel(x,y,z,w,h,m,band){
    const l=w/2,s=w/14;
    shadow(x,y,z,w*.91,w*.75);
    box(x-l,y-l,z,x+l,y+l,z+h,m);
    box(x-l-.012,y-l-.012,z+h*.79,x+l+.012,y+l+.012,z+h,m);
    box(x-s,y-l-.016,z+.003,x+s,y+l+.016,z+h+.007,band);
    box(x-l-.016,y-s,z+.003,x+l+.016,y+s,z+h+.009,band);
    for(const d of [-1,1]) {
      wire([[x,y,z+h],[x+d*w*.17,y+.012,z+h+w*.15],[x+d*w*.23,y,z+h+w*.05],[x,y,z+h+.023]],w*.022,band);
    }
  }
  parcel(1.75,1.56,0,.48,.34,red,brass);parcel(2.49,1.48,0,.54,.55,white,red);
  parcel(2.81,.99,0,.38,.265,green,brass);parcel(2.07,1.12,0,.31,.214,brass,red);
  parcel(3.34,1.73,0,.61,.37,red,white);parcel(3.34,1.76,.37,.42,.35,green,brass);

  // Perforated tool wall and workbench with a green cutting mat.
  const holes=tex(768,384,(g,w,h)=>{
    g.fillStyle='#945a35';g.fillRect(0,0,w,h);
    for(let x=9;x<w;x+=18)for(let y=9;y<h;y+=18){
      disc(g,x,y+1,3,'#bb8653');disc(g,x,y,3,'#503328');
    }
  });
  box(-4.71,4.17,1.34,-1.51,4.36,2.99,dark);
  front(-4.66,4.162,1.39,-1.56,2.94,holes);
  for(let i=0;i<6;i++){
    const x=-4.44+.174*i,z=2.63-i*.031;
    rod([x,4.114,z],[x,4.114,z-.38],.028,'#a3aca5');
    rod([x,4.114,z-.32],[x,4.114,z-.54+i*.023],.048,i%3?red:'#e49038');
    rod([x-.038,4.11,z],[x+.038,4.11,z],.044,ink);
  }
  box(-3.49,4.045,1.91,-2.68,4.166,1.966,dark);
  for(let i=0;i<5;i++){
    const x=-3.4+.157*i;
    rod([x,4.097,1.78],[x,4.097,2.24],.013,'#ccd2c5');
    rod([x,4.097,1.96],[x,4.097,2.17],.048,i%2?'#f5ba42':'#314d49');
  }
  for(let j=0;j<2;j++) {
    let x=-2.4+j*.49;
    for(let i=0;i<24;i++){
      let p=a=>[x+.183*sin(a),4.09,2.49+.183*cos(a)];
      rod(p(tau*i/24),p(tau*(i+1)/24),.042,j?ink:red,7);
    }
    wire([[x+.18,4.09,2.48],[x+.16,4.07,2.18],[x+.125,4.04,2.1]],.016,j?ink:red);
  }
  box(-4.79,3.84,3,-1.46,4.4,3.09,wood);
  box(-4.6,3.85,2.972,-1.58,3.91,3,bulb);
  for(let i=0;i<4;i++){
    const x=-4.42+i*.67;
    box(x-.28,3.92,3.09,x+.28,4.34,3.38,i===2?red:'#54685a');
    box(x-.297,3.91,3.36,x+.297,4.36,3.412,i===2?'#df5135':'#708a77');
    box(x-.067,3.9,3.21,x+.067,3.925,3.247,ink);
  }
  shadow(-3.07,2.8,0,2.2,1.32,.64);
  box(-4.8,2.09,1.01,-1.47,3.95,1.115,rim);
  box(-4.8,2.075,1.04,-1.47,2.09,1.085,'#dc9c62');
  for(const x of [-4.36,-1.88]){
    box(x-.34,2.28,.08,x+.34,3.88,1.01,'#293a35');
    for(let j=0;j<4;j++){
      const z=.128+.211*j;
      box(x-.31,2.24,z,x+.31,2.28,z+.18,'#47625b');
      box(x-.14,2.212,z+.105,x+.14,2.24,z+.137,brass);
    }
  }
  box(-3.73,2.25,1.115,-1.72,3.22,1.122,'#397462');
  // A scope reads the controller's pulse train.
  const trace=live(256,192,(g,w,h,t)=>{
    g.fillStyle='#082b2c';g.fillRect(0,0,w,h);
    for(let n=0;n<w;n+=16){
      line(g,n,0,n,h,'#225751',1);line(g,0,n,w,n,'#225751',1);
    }
    g.strokeStyle='#8effc0';g.lineWidth=4;g.beginPath();
    for(let x=0;x<w;x++)g.lineTo(x,90+(sin(x*.079+t*2)>.22?-44:44)+sin(x*.32+t*9)*1.25);
    g.stroke();
  });
  box(-3.52,3.28,1.115,-2.55,3.93,1.65,'#b9b59f');
  box(-3.48,3.25,1.163,-2.91,3.28,1.601,ink);
  front(-3.45,3.248,1.187,-2.94,1.575,trace);
  for(let i=0;i<6;i++){
    let x=-2.81+.15*(i%2),z=1.256+Math.floor(i/2)*.127;
    rod([x,3.21,z],[x,3.29,z],.049,i===5?red:ink);
  }
  for(let j=0;j<3;j++) {
    const x=-4.54+.26*j;
    rod([x,3.4,1.12],[x,3.4,1.36],.085,[red,green,brass][j]);
    for(const z of [1.12,1.36])rod([x,3.4,z],[x,3.4,z+.023],.106,ink);
  }
  box(-2.48,2.53,1.122,-1.96,2.88,1.148,'#177687');
  box(-2.32,2.63,1.15,-2.11,2.73,1.19,ink);
  for(let i=0;i<10;i++)for(const y of [2.56,2.81]){
    let x=-2.43+i*.044;
    box(x,y,1.148,x+.018,y+.036,1.198,brass);
  }
  bead(-2.035,2.625,1.15,.027,mint);
  for(let i=0;i<3;i++)wire([[-2.39+i*.05,2.82,1.16],[-2.49+i*.02,2.98,1.39+i*.025],
    [-2.74,3.05,1.26+i*.056],[-2.81,3.24,1.256+i*.127]],.012,[red,brass,ink][i]);
  // Hinged red bench light.
  rod([-4.11,2.68,1.115],[-4.11,2.68,1.18],.186,ink);
  wire([[-4.11,2.68,1.16],[-4.36,2.72,1.89],[-3.74,2.72,2.22]],.037,ink);
  for(let p of [[-4.36,2.72,1.89],[-3.74,2.72,2.22]])bead(...p,.068,brass);
  rod([-3.74,2.72,2.22],[-3.57,2.72,2.04],.117,red);
  rod([-3.61,2.72,2.074],[-3.49,2.72,1.94],.213,red);
  rod([-3.49,2.72,1.94],[-3.48,2.72,1.93],.193,bulb);
  // A single game-show buzzer and gooseneck microphone at the front edge.
  rod([-2.97,2.445,1.12],[-2.97,2.445,1.19],.206,ink);
  rod([-2.97,2.445,1.19],[-2.97,2.445,1.224],.184,brass);
  ball(-2.97,2.445,1.218,.154,.154,.119,'#ed281b');
  rod([-1.73,2.53,1.116],[-1.73,2.53,1.16],.112,ink);
  wire([[-1.73,2.53,1.16],[-1.73,2.53,1.47],[-1.75,2.48,1.57],[-1.85,2.4,1.65]],.023,ink);
  rod([-1.84,2.41,1.65],[-1.94,2.35,1.698],.068,'#343237');
  bead(-1.96,2.338,1.704,.078,ink);

  // Stool facing the workbench.
  shadow(-2.15,.98,0,.72,.59);
  for(const d of [-1,1])for(const e of [-1,1])
    rod([-2.15+d*.27,.98+e*.27,.014],[-2.15+d*.17,.98+e*.17,.74],.039,ink);
  for(let i=0;i<20;i++){
    const p=a=>[-2.15+.324*sin(a),.98+.324*cos(a),.302];
    rod(p(i*pi/10),p((i+1)*pi/10),.018,brass,6);
  }
  rod([-2.15,.98,.7],[-2.15,.98,.757],.344,brass,24);
  rod([-2.15,.98,.756],[-2.15,.98,.863],.356,red,24);
  ball(-2.15,.98,.863,.352,.352,.038,red);

  // Warm, gently sagging string lights under the rafters.
  for(let span=0;span<3;span++){
    const p=u=>[-4.96+(span+u)*9.92/3,2.74+.15*cos(u*tau),4.096-.39*4*u*(1-u)];
    for(let i=0;i<12;i++){
      rod(p(i/12),p((i+1)/12),.012,ink,6);
      const [x,y,z]=p(i/12);
      rod([x,y,z],[x,y,z-.075],.023,ink,6);
      ball(x,y,z-.113,.043,.043,.065,i%4?bulb:hot,8);
    }
  }
};
