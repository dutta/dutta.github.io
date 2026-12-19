// Stadium video operations. Local x runs across the work surface, +y towards the wall.
(()=>{
'use strict';
const tau=Math.PI*2,metal='#48505b',black='#0b1018',edge='#202937',ivory='#ffefd7';
function paint(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function ink(g,c,size,x,y,text,face='Lineup',align='left'){
  g.font=(face==='Space'?'700':'400')+' '+size+'px '+face+',sans-serif';
  g.fillStyle=c;g.textAlign=align;g.fillText(text,x,y)
}
function disc(g,c,x,y,r){
  g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()
}
function stroke(g,path,c,w){
  g.beginPath();path.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));
  g.lineWidth=w;g.strokeStyle=c;g.stroke()
}
function speaker(R,x,y,z,r){
  const {box,rod}=R;
  box(x-r,y,z-r*1.63,x+r,y+r*1.37,z+r*1.63,'#101119');
  for(const [h,s] of [[.83,.35],[-.5,.79]]){
    for(const [a,b,c] of [[1,.07,'#444756'],[.91,.1,'#03060a'],[.78,.126,'#262832'],[.5,.15,'#171924'],[.32,.17,'#080a10']])
      rod([x,y-.004,z+r*h],[x,y-b*r,z+r*h],r*s*a,c,24)
  }
}
function faceplate(R,x,y,z,w,h,texture,trim=edge){
  const {box,front}=R;
  box(x-w/2-.045,y,z-h/2-.045,x+w/2+.045,y+.108,z+h/2+.045,trim);
  box(x-w/2-.023,y-.012,z-h/2-.026,x+w/2+.023,y-.002,z+h/2+.023,'#04070d');
  front(x-w/2,y-.016,z-h/2,x+w/2,z+h/2,texture)
}
function stripes(g,w,h,color){
  for(let i=0;i<h;i+=4)paint(g,color,0,i,w,1)
}
function film(g,w,h,t){
  const time=(t+6.66)%9.6,step=Math.min(8,Math.floor(time/1.06)+1);
  paint(g,'#1a140f',0,0,w,h);
  for(const x of [7,998])for(let i=-1;i<15;i++){
    const y=(t*42)%40+i*40;
    paint(g,'#ad8962',x,y,19,23);paint(g,'#f9dcae',x+2,y+2,15,19)
  }
  g.save();
  g.beginPath();g.rect(36,0,952,512);g.clip();
  const vignette=g.createRadialGradient(510,222,44,510,222,575);
  vignette.addColorStop(0,'#246b55');vignette.addColorStop(.65,'#245749');vignette.addColorStop(1,'#162e30');
  paint(g,vignette,36,0,952,512);
  // A hand-graduated analyst's grid, behind the same illustrative series as the drive chart.
  for(let i=-5;i<=5;i++){
    const x=512+i*95;
    paint(g,'#faf0d660',x,94,2,339);
    paint(g,'#fffacd17',x+47,94,1,339);
    ink(g,'#f8f5d797',20,x,416,String(50-Math.abs(i)*10),'Lineup','center');
    for(let j=0;j<10;j++)for(const y of [155,224,326,375])paint(g,'#f6e8be68',x+j*9.5,y,1.5,j%5?5:8)
  }
  g.save();g.translate(512,270);g.scale(10.25,7.55);
  window.paintField(g,4,t,true);g.restore();
  paint(g,'#efe3c9',36,0,952,100);
  paint(g,'#a82823',36,94,952,6);
  ink(g,'#2a2422',83,65,81,'OMAHA');
  ink(g,'#792923',30,376,64,'PLAY BY PLAY','Space');
  ink(g,'#392f2a',29,958,64,'2016','monospace','right');
  paint(g,'#162123',36,430,952,82);
  paint(g,'#c9452c',58,445,220,49);
  ink(g,'#fff0cb',33,167,482,'PLAY  0'+step,'Space','center');
  for(let i=0;i<8;i++)paint(g,i<step?'#f9c675':'#8f9a8d',306+41*i,463,33,12);
  ink(g,'#eedfc7',23,961,480,'DRIVE STUDY','monospace','right');
  const shade=g.createRadialGradient(512,238,230,512,238,550);
  shade.addColorStop(0,'#ffe0910a');shade.addColorStop(1,'#210e0769');
  paint(g,shade,0,0,w,h);
  stripes(g,w,h,'#27160c0d');
  paint(g,'#fffadd20',87+Math.sin(4*t),0,1,h);
  paint(g,'#fffadd16',851+Math.sin(7*t),0,2,h);
  g.restore()
}
function reels(g,w,h,t){
  // Two moving spool faces mounted on separate steel drums.
  for(let i=0;i<2;i++){
    g.save();g.translate(128+256*i,128);
    g.rotate((i?.3:1)+t*(i?.56:.64));
    disc(g,'#1c1514',0,0,126);
    disc(g,'#ded3b6',0,0,123);
    disc(g,'#6d6261',0,0,120);
    disc(g,'#b6a78c',0,0,117);
    for(let j=0;j<6;j++){
      g.rotate(tau/6);
      disc(g,'#e7d6b8',76,0,34);
      disc(g,'#312829',76,0,32);
      disc(g,'#110f13',76,0,27);
      disc(g,'#625d58',36,15,4)
    }
    for(const [r,c] of [[32,'#614b39'],[29,'#221e1a'],[22,'#eee4ce'],[17,'#6f5e4f'],[7,'#301f15']])disc(g,c,0,0,r);
    g.restore()
  }
}
window.furnish[4]=function(R){
  const {shell,front,quad,box,rod,ball,tex,live,shadow,glow}=R;
  shell({wall:'#4b2324',floor:'#432125',ceiling:'#271d1e',trim:'#211715',accent:'#ea7140',pattern:'carpet',lamps:false});
  const oak='#a26843',darkWood='#553323',brass='#bc8a4a',lamp=glow('#ffd183'),warm=glow('#fff1be');
  const library=tex(1024,256,(g,w,h)=>{
    paint(g,'#241710',0,0,w,h);
    let seed=43;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
    for(let i=0;i<25;i++){
      const x=40*i+10,y=20+Math.floor(rand()*22),c=['#312c2b','#16171a','#35262c','#211c1b','#211c1b','#1b1b1c'][Math.floor(rand()*6)];
      paint(g,c,x,y,38,h-y);
      paint(g,'#ffffff29',x,y,2,h-y);paint(g,'#a091772f',x,y,38,2);
      paint(g,rand()>.72?'#ba4633':'#c9b893',x+4,y+12,30,120);
      ink(g,'#1e1410',15,x+19,y+33,String(i+1),'monospace','center');
      for(let n=0;n<4;n++)paint(g,'#4c443d',x+8,y+50+n*8,14+rand()*8,3);
      paint(g,'#716763',x+5,h-42,29,17);
      paint(g,'#2c2018',x+6,h-39,25,9)
    }
    const fall=g.createLinearGradient(0,0,0,h);
    fall.addColorStop(0,'#180f09c9');fall.addColorStop(.54,'#391a020d');fall.addColorStop(1,'#100c1080');paint(g,fall,0,0,w,h)
  });
  // Built-in archive shelves, film cans, brass library lighting and acoustic panels.
  for(const s of [-1,1]){
    const x=s*3.87;
    box(x-.81,3.99,.03,x+.81,4.48,3.3,darkWood);
    box(x-.757,3.968,.13,x+.757,3.99,3.26,'#241513');
    for(let j=0;j<7;j++){
      const z=.15+j*.44;
      box(x-.78,3.79,z,x+.78,4.16,z+.044,oak);
      if((j+s)%3===0){
        for(let k=-1;k<2;k++)for(let d=0;d<4;d++){
          const q=x+k*.46+.022*Math.sin(k*9+d*13),v=z+.046+d*.086;
          rod([q,4.014,v],[q,4.014,v+.078],.207,['#8b735d','#af9b80','#555961','#7b4332'][d],20);
          rod([q,4.014,v+.057],[q,4.014,v+.07],.211,'#d4ae7e',20)
        }
      }else front(x-.71,3.868,z+.048,x+.71,z+.409,library)
    }
    for(const a of [-.78,.78])box(x+a-.037,3.77,0,x+a+.037,4.12,3.3,oak);
    box(x-.85,3.73,3.27,x+.85,4.45,3.38,oak);
    box(x-.69,3.708,3.22,x+.69,3.814,3.28,brass);
    box(x-.63,3.70,3.225,x+.63,3.706,3.247,lamp);
    for(let j=0;j<6;j++){
      box(s*(2.39+j*.108),4.20,.12,s*(2.45+j*.108),4.49,3.74,oak)
    }
    speaker(R,s*2.70,3.83,2.19,.244);
    for(let j=-3;j<4;j++){
      const y=j*1.15;
      box(4.90*s,y-.5,.18,4.99*s,y+.49,3.75,'#78282c');
      box(4.83*s,y-.57,.11,4.91*s,y-.47,3.88,oak);
      if(j%2){
        box(4.74*s,y-.18,1.73,4.90*s,y+.18,2.5,darkWood);
        box(4.67*s,y-.10,1.80,4.74*s,y+.1,2.44,lamp)
      }
    }
  }
  for(let j=-5;j<=5;j++){
    box(j*.9-.056,-4.5,3.945,j*.90+.056,4.5,4.19,darkWood);
    if(j%2===0)box(j*.9-.019,-3.6,3.93,j*.9+.019,4.28,3.94,lamp)
  }
  box(-4.95,4.12,3.64,4.95,4.46,3.97,darkWood);
  box(-4.95,4.08,3.63,4.95,4.15,3.665,lamp);
  // Retractable linen projection screen and weighted lower bar.
  box(-2.32,3.88,3.422,2.32,4.18,3.56,'#342925');
  box(-2.28,3.96,1.09,2.28,4.06,3.426,'#1b1615');
  front(-2.19,3.939,1.172,2.19,3.362,live(1024,512,film));
  rod([-2.28,3.912,1.092],[2.28,3.912,1.092],.04,'#998573');
  for(let j=-1;j<2;j++){
    box(j*1.5-.69,4.013,.14,j*1.5+.69,4.25,.87,'#211913');
    for(let n=0;n<8;n++)box(j*1.5-.67,3.973,.18+.086*n,j*1.5+.67,4.04,.207+.086*n,oak)
  }
  // Padded backs are stitched, with a thin welt of leather around the shoulders.
  const leather=tex(256,256,(g,w,h)=>{
    const l=g.createLinearGradient(0,0,0,h);
    l.addColorStop(0,'#b6513f');l.addColorStop(.19,'#81282a');l.addColorStop(1,'#390f1a');paint(g,l,0,0,w,h);
    for(let j=0;j<6;j++){
      const l=g.createLinearGradient(j*43,0,j*43+43,0);
      l.addColorStop(0,'#1e091980');l.addColorStop(.14,'#4c152000');l.addColorStop(.76,'#ffbb880e');l.addColorStop(1,'#1a101477');paint(g,l,j*43,0,43,h)
    }
    g.strokeStyle='#d589595f';g.lineWidth=2;g.setLineDash([5,5]);g.strokeRect(9,7,w-18,h-14)
  });
  function seat(x,y,z){
    const b=z+1.07;
    shadow(x,y+.22,z,.53,.5);
    box(x-.222,y+.10,z,x+.222,y+.4,z+.45,'#23181e');
    box(x-.322,y+.03,z+.42,x+.322,y+.60,z+.53,'#8d3536');
    box(x-.322,y+.02,z+.5,x+.322,y+.136,b-.048,'#561821');
    rod([x-.288,y+.08,b-.04],[x+.288,y+.08,b-.04],.078,'#ac4839');
    front(x-.299,y+.009,z+.49,x+.299,b-.04,leather);
    box(x-.311,y-.006,z+.416,x+.311,y+.075,z+.48,darkWood);
    box(x-.061,y-.011,z+.615,x+.061,y+.013,z+.652,brass);
    for(let d of [-1,1]){
      const q=x+.34*d;
      box(q-.02,y+.045,z+.095,q+.02,y+.26,z+.67,black);
      box(q-.026,y-.02,z+.598,q+.026,y+.53,z+.672,oak);
      rod([q,y-.038,z+.495],[q,y-.05,z+.495],.026,brass)
    }
  }
  for(let row=0;row<2;row++){
    const y=1.57-row*1.32,z=.04+row*.185;
    box(-4.24,y-.11,0,4.24,y+.82,z,'#432728');
    for(let k=-5;k<=5;k++){
      if(row===1&&(k===-2||k===0))continue;
      seat(k*.717,y,z)
    }
  }
  // Paired reels on the aisle-side editing cart. The lens points at the screen.
  const X=-1.36,Y=-.48;
  shadow(X,Y+.2,0,.89,.55);
  for(const d of [-1,1])for(const b of [0,.54]){
    const x=X+d*.557;
    rod([x,Y+b,.028],[x,Y+b,.98],.03,metal);
    ball(x,Y+b,.064,.048,.063,.071,black,8)
  }
  for(const z of [.26,.9])box(X-.596,Y-.06,z,X+.596,Y+.59,z+.061,oak);
  box(X-.447,Y,.962,X+.447,Y+.512,1.38,'#685a4a');
  box(X-.419,Y-.016,.989,X+.419,Y,1.349,'#352b26');
  for(let j=0;j<20;j++)box(X-.375+j*.018,Y-.027,1.071,X-.365+j*.018,Y-.015,1.308,'#161414');
  for(let j=0;j<3;j++)rod([X+.079+j*.122,Y-.02,1.20],[X+.079+j*.122,Y-.071,1.20],.044,'#dbb986',16);
  box(X+.048,Y-.031,1.037,X+.143,Y-.019,1.08,warm);
  rod([X+.43,Y+.243,1.255],[X+.609,Y+.53,1.31],.083,'#171b21',16);
  for(let q of [-1,1]){
    const x=X+q*.235;
    rod([X,Y+.185,1.33],[x,Y+.185,1.602],.037,darkWood);
    rod([x,Y+.077,1.602],[x,Y+.183,1.602],.218,'#392d24',24)
  }
  front(X-.47,Y+.069,1.367,X+.47,1.837,live(512,256,reels));
};

const ice='#97ebfa',flame='#ff743e',pale='#e3f5ff';
function replay(g,w,h,t){
  // 2017 Arizona at Detroit. Follow the unmodified sample from the tracking project.
  const u=Math.max(0,Math.min(1,(((t+3.93)%6.2)-.28)/4.95));
  const backdrop=g.createRadialGradient(608,232,8,608,232,450);
  backdrop.addColorStop(0,'#195e67');backdrop.addColorStop(1,'#091f37');
  paint(g,backdrop,0,0,w,h);
  for(let i=-7;i<=8;i++){
    const x=600+55*i;
    if(i%2)paint(g,'#fffdf80a',x,0,55,h);
    paint(g,'#e9f2f538',x,0,1.5,h);
    for(let j=0;j<5;j++)for(const y of [53,188,282,417])
      paint(g,'#edfaff5f',x+11*j,y,1.5,6)
  }
  g.save();g.translate(600,235);g.scale(11,8.8);window.paintField(g,3,t,true);g.restore();
  paint(g,'#09131e',0,0,242,h);
  paint(g,'#ff6937',0,0,242,92);
  ink(g,'#0a1421',73,24,75,'NGS');
  ink(g,pale,37,20,152,'ARZ  /  DET');
  ink(g,ice,24,21,191,'PLAY 1900','monospace');
  paint(g,'#294855',21,219,201,2);
  ink(g,pale,33,22,275,'C. Palmer','Space');
  ink(g,pale,33,22,323,'J. Brown','Space');
  ink(g,flame,60,20,411,'+12 YD');
  paint(g,'#030e1d',0,463,w,49);
  ink(g,ice,23,21,495,'TRACKING','monospace');
  paint(g,'#477588',244,484,749,7);
  for(let i=0;i<76;i++)paint(g,'#5a94a3',244+10*i,477,2,6);
  paint(g,flame,244,484,749*u,7);
  paint(g,ivory,241+749*u,473,5,27);
  stripes(g,w,h,'#121d260c')
}
function tacticalStill(g,w,h,q){
  paint(g,'#0e2d3f',0,0,w,h);
  for(let j=0;j<12;j++)paint(g,'#245665',j*42-1,0,2,h);
  g.save();g.translate(q?164:318,q?56:104);g.scale(12,8.5);
  window.paintField(g,3,q?5.732:2.555,true);g.restore();
  paint(g,'#0a101b',0,h-41,w,41);
  paint(g,q?flame:ice,0,h-41,61,41);
  ink(g,'#0c131b',24,12,h-11,q?'02':'01','Space');
  ink(g,pale,23,83,h-11,q?'CATCH':'SNAP','monospace')
}
function audioRack(g,w,h,t){
  paint(g,'#061221',0,0,w,h);
  ink(g,pale,22,19,37,'AUDIO','monospace');
  for(let i=0;i<12;i++){
    const max=7+Math.round(6*Math.sin(t*1.7+i*1.5)+4*Math.sin(t*4-i*.7));
    const x=18+i*40;
    for(let j=0;j<18;j++){
      const c=j>15?flame:j>12?'#eac168':'#55dabe';
      paint(g,j>max?c+'35':c,x,232-j*10,26,6)
    }
    ink(g,'#8aafb9',15,x+12,265,String(i+1),'monospace','center')
  }
}
window.furnish[3]=function(R){
  const {shell,front,box,rod,ball,tex,live,shadow,glow}=R;
  shell({wall:'#273a4c',floor:'#162433',ceiling:'#182633',trim:'#0d1821',accent:flame,pattern:'rubber',lamps:false});
  const blue=glow('#6bcee6'),white=glow('#d2faff'),red=glow('#ff5735'),mint=glow('#56e9b3'),orange=glow(flame);
  const desk='#344455',key='#93a9b9';
  const bars=tex(512,288,(g,w,h)=>{
    ['#c3cccc','#c5c733','#36bfc9','#32c070','#b04d9e','#c34544','#355390'].forEach((c,i)=>paint(g,c,i*74,0,74,209));
    ['#22406a','#deddda','#504472','#162335','#060b1d','#25313f','#02030d'].forEach((c,i)=>paint(g,c,i*74,209,74,79));
    stripes(g,w,h,'#06132126')
  });
  // Control room rack units with vent slots, patch bays and signal lights.
  const patch=tex(512,128,(g,w,h)=>{
    paint(g,'#1a2531',0,0,w,h);
    for(let j=0;j<2;j++){
      const y=j*64;
      paint(g,'#080c13',0,y,512,5);
      for(let i=0;i<19;i++)paint(g,'#070c11',34+i*10,y+15,5,39);
      for(let i=0;i<6;i++)for(let k=0;k<2;k++){
        const x=260+i*22,z=y+20+k*22;
        disc(g,'#657180',x,z,8);disc(g,'#0a0e11',x,z,6)
      }
      for(let i=0;i<5;i++)paint(g,i<3?'#57c4a1':'#244547',411+i*11,y+30,8,7);
      for(const x of [14,497])disc(g,'#667685',x,y+30,4)
    }
  });
  for(let s of [-1,1]){
    for(let j=-4;j<5;j++){
      const x=s*4.94,y=j*1.01;
      box(x-s*.107,y-.47,.5,x,y+.47,3.68,'#15202e');
      box(x-s*.142,y-.472,1.17,x,y+.47,1.203,blue);
      box(x-s*.115,y-.072,3.61,x,y+.072,4.15,metal)
    }
    for(let j=0;j<2;j++){
      const x=s*(3.75+j*.785);
      box(x-.369,3.49,.07,x+.369,4.42,3.178,black);
      for(let k=0;k<15;k++){
        const z=.164+k*.194;
        front(x-.333,3.472,z,x+.333,z+.182,patch)
      }
      for(const d of [-1,1])box(x+d*.349-.02,3.42,.08,x+d*.349+.02,3.5,3.174,metal);
      box(x-.156,3.41,3.12,x+.156,3.53,3.151,j?blue:orange);
      shadow(x,3.532,0,.583,.442)
    }
    for(const x of [1.56,3.65]){
      box(x*s-.105,-4,3.908,x*s+.105,4.33,4.186,black);
      box(x*s-.035,-3.92,3.891,x*s+.035,4.2,3.904,white)
    }
    for(let j=0;j<2;j++)box(3.25*s,3.54,.05+j*.71,.037*s,4.4,.722+j*.71,edge);
    box(s*.032,3.515,1.183,s*3.26,3.54,1.213,blue);
    speaker(R,s*1.973,3.702,3.555,.156)
  }
  box(-3.345,3.78,1.218,3.345,4.365,3.332,'#101521');
  box(-3.32,3.648,3.238,3.32,4.41,3.329,metal);
  box(-3.31,3.637,3.258,3.31,3.743,3.288,blue);
  faceplate(R,0,3.55,2.264,3.38,1.69,live(1024,512,replay));
  const auxiliaries=[tex(512,288,(g,w,h)=>tacticalStill(g,w,h,0)),bars,tex(512,288,(g,w,h)=>tacticalStill(g,w,h,1)),live(512,288,audioRack)];
  for(const s of [-1,1])for(let j=0;j<2;j++){
    const x=2.531*s,z=2.723-.913*j;
    faceplate(R,x,3.583,z,1.412,.794,auxiliaries[(s+1)+j]);
    box(x-.103,3.559,z-.438,x+.103,3.586,z-.414,!j&&s>0?red:mint)
  }
  const tally=tex(512,128,(g,w,h)=>{
    paint(g,'#ca3725',0,0,w,h);
    disc(g,'#fffaee',64,64,28);
    ink(g,'#fffff5',85,295,100,'REPLAY','Space','center')
  });
  for(let s of [-1,1])box(s*.47,3.83,3.305,s*.52,4.1,3.68,black);
  faceplate(R,0,3.681,3.546,1.313,.328,tally);
  // Switcher's desk with preview screens, T-bar, jog wheel and an audio mixer.
  shadow(0,.509,0,3.92,1.12);
  box(-3.042,.19,.123,3.042,1.024,.86,'#17212e');
  box(-3.058,.116,.206,3.058,1.131,.29,metal);
  box(-3.152,-.142,.807,3.152,1.184,.908,desk);
  box(-3.155,-.16,.835,3.155,-.091,.857,blue);
  rod([-3.155,-.129,.912],[3.155,-.129,.912],.045,black);
  for(const s of [-1,1]){
    const x=s*1.795;
    box(x-.198,.756,.911,x+.198,1.103,.947,black);
    box(x-.046,.912,.93,x+.046,1.004,1.269,metal);
    faceplate(R,x,.738,1.297,.942,.528,auxiliaries[s+1]);
    box(x-.53,.015,.913,x+.53,.647,.965,edge);
    for(let j=0;j<12;j++){
      const a=x-.47+j*.085,y=.306+.12*Math.sin(4*j+s);
      box(a-.008,.148,.97,a+.008,.496,.979,black);
      box(a-.03,y-.023,.982,a+.03,y+.023,1.013,j%4?key:flame);
      for(let k=0;k<2;k++)box(a-.028,.507+k*.06,.97,a+.028,.55+k*.06,.989,k&&j%3===0?mint:metal)
    }
  }
  box(-1.143,.005,.914,1.143,.706,.963,'#0f1928');
  box(-1.08,.629,.966,.48,.656,.984,blue);
  for(let j=0;j<17;j++)for(let a=0;a<4;a++){
    const x=-1.052+j*.08,y=.104+a*.104+(a>1?.046:0);
    box(x,y,.964,x+.061,y+.069,.993,j===(a*7+1)%17?(a%2?red:mint):a===2?key:a===3?metal:'#425366')
  }
  for(let j=0;j<4;j++)rod([.361,.101+j*.139,.963],[.361,.101+j*.139,1.025],.037,metal);
  box(.47,.124,.967,.518,.54,.987,metal);
  rod([.498,.33,.982],[.498,.218,1.096],.016,key);
  rod([.41,.218,1.096],[.59,.218,1.096],.033,black);
  for(const [r,z,c] of [[.183,.98,metal],[.176,.99,blue],[.161,1.023,black],[.135,1.036,desk]])
    rod([.86,.321,.966],[.86,.321,z],r,c,30);
  rod([.94,.352,1.04],[.94,.352,1.047],.032,black);
  // Desk talkback microphone and coiled lead.
  const mx=-.97;
  rod([mx,.864,.91],[mx,.864,.962],.123,black);
  rod([mx,.864,.96],[mx,.864,1.288],.016,metal);
  rod([mx,.864,1.288],[mx+.12,.652,1.402],.016,metal);
  rod([mx+.12,.652,1.402],[mx+.139,.62,1.42],.025,red);
  ball(mx+.15,.598,1.428,.048,.067,.044,black);
  for(let j=0;j<36;j++){
    const p=k=>[mx-.05-k*.021,.87+.038*Math.sin(k),.93+.012*Math.cos(k)];
    rod(p(j),p(j+1),.009,black,6)
  }
};
})();
