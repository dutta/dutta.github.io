// A 760-yard square of night streets around the bowl. One deterministic map per scene.
window.makeDistrict=function(){
  'use strict';
  function surface(n){
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=n;
    return canvas;
  }
  const N=2048,canvas=surface(N),g=canvas.getContext('2d',{alpha:false}),pi=Math.PI;
  let state=46117;
  const rnd=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
  const pick=a=>a[Math.floor(rnd()*a.length)];
  function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function line(c,w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  function path(x,y,X,Y){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y)}
  function glow(c1,c2,c3){
    const q=surface(64),b=q.getContext('2d'),gr=b.createRadialGradient(32,32,0,32,32,32);
    gr.addColorStop(0,'#fffdf5');gr.addColorStop(.042,c1);gr.addColorStop(.10,c2);
    gr.addColorStop(.3,c3);gr.addColorStop(1,'rgba(12,9,6,0)');
    b.fillStyle=gr;b.fillRect(0,0,64,64);return q;
  }
  const amber=glow('#ffe8b7','#ff9951c0','#f17e2a36'),
        pearl=glow('#f1fbff','#bbdaeed4','#7fbce837'),red=glow('#ffd199','#ff5e20bd','#ff471c37');
  function lamp(x,y,r,c=amber){g.drawImage(c,x-r,y-r,2*r,2*r)}
  g.translate(N/2,N/2);g.scale(N/760,N/760);
  rect('#0b0f15',-380,-380,760,760);
  const roofs=['#171f26','#11151c','#171b20','#0f141b','#161c22','#1a1f27'];
  function rooftop(x,y,w,h){
    rect('#080b0e',x+3,y+4,w,h);
    rect('#0c1016',x+1,y+1,w,h);
    rect(pick(roofs),x,y,w,h);
    rect('#313742',x,y,w,.42);rect('#21252c',x,y,.4,h);
    rect('#07090d88',x+w-.9,y,.9,h);
    const cluster=rnd()<.5?2:4;
    for(let i=0;i<cluster;i++){
      const X=x+1+rnd()*(w-5),Y=y+1+rnd()*(h-4);
      rect('#080c12',X+1,Y+1,2.9,2);rect('#2b3037',X,Y,2.9,2);
    }
    if(rnd()<.4){
      let n=0;
      for(let a=x+2;a<x+w-2;a+=2.9)if(rnd()<.5){
        rect(n++%3?'#956547':'#4e555b',a,y+h,1.65,.48);
      }
    }
  }
  function parking(x,y,w,h){
    rect('#13181e',x,y,w,h);
    const colors=['#252930','#0a0d12','#44474c','#292f32','#323b42','#0f121a','#472d23'];
    for(let i=x+2;i<x+w-3;i+=3.3){
      for(let j=y+3;j<y+h-5;j+=13){
        rect('#36393c',i,j-.5,.2,5.75);
        if(rnd()<.58){
          rect('#080c10',i+.65,j,2.15,5);
          rect(pick(colors),i+.42,j,2.04,4.25);
          rect('#11161a',i+.55,j+.75,1.84,.8);
        }
      }
    }
    lamp(x+w*.5,y+h*.43,8,pearl);
  }
  // Angled service grid, with roof clutter, intermittent window lines and parking bays.
  g.save();g.rotate(-.167);
  for(let i=-5;i<=5;i++)for(let j=-7;j<=7;j++){
    const cx=i*69,cy=j*52;
    if(Math.hypot(cx,cy)>406)continue;
    const x=cx-28.5,y=cy-21;
    rect('#171b20',x,y,57,42);
    rect('#0e1217',x+.8,y+.8,55.4,40.4);
    if(rnd()<.28)parking(x+1,y+1,55,40);else{
      const w=14+rnd()*19;
      rooftop(x+1.2,y+1.2,w,36);
      if(rnd()<.56)rooftop(x+w+4,y+2,50-w,38);
      else{
        rooftop(x+w+4,y+1.5,51-w,17);
        rooftop(x+w+4,y+21,51-w,16);
      }
    }
    path(x-6,y-3,x-6,y+44);g.setLineDash([2,4]);line('#353431',.28);
    path(x-2,y-5,x+58,y-5);line('#403731',.32);g.setLineDash([]);
    for(let k=0;k<3;k++)if(rnd()<.73)lamp(x-2,y+4+k*15,4+3*rnd(),rnd()<.73?amber:pearl);
    for(let k=0;k<3;k++)if(rnd()<.67)lamp(x+7+20*k,y+44,5+2*rnd(),rnd()<.84?amber:pearl);
  }
  g.restore();
  function road(major){
    const w=major?17:8;
    line('#06090ec4',w+8);line('#33363b',w+1);line('#121821',w);
    line('#927251',.46);g.setLineDash([2.8,3.3]);line('#e6cd9a',.29);g.setLineDash([]);
  }
  function avenue(a,b,c,d,major){
    g.beginPath();g.moveTo(...a);g.bezierCurveTo(...b,...c,...d);road(major);
    for(let t=.01;t<1;t+=.028){
      const s=1-t;
      const coord=k=>s*s*s*a[k]+3*s*s*t*b[k]+3*s*t*t*c[k]+t*t*t*d[k];
      const x=coord(0),y=coord(1);
      lamp(x,y,5+rnd()*3,rnd()<.94?amber:pearl);
      if(rnd()<.65){
        const k=(rnd()<.5?1:-1)*(major?5:2.4);
        lamp(x+k,y+k*.4,2.8,k>0?pearl:red);
      }
    }
  }
  avenue([35,-392],[92,-180],[347,-232],[161,100],false);
  avenue([-378,-110],[-38,-249],[59,-16],[394,-245],true);
  avenue([-396,-55],[-115,-147],[-301,165],[42,130],false);
  avenue([-376,287],[-28,54],[184,222],[390,-94],true);
  // Elliptical pedestrian concourse, curb and access road.
  function ring(o){
    g.beginPath();g.roundRect(-106-o,-74-o,212+2*o,148+2*o,50+o);
  }
  ring(38);g.fillStyle='#15191f';g.fill();
  ring(36);line('#242a30',2.2);
  ring(29);line('#0c1016',12);line('#4f4440',.28);
  g.setLineDash([2,3]);line('#886f55',.23);g.setLineDash([]);
  ring(22);line('#2d3237',.9);
  ring(9);line('#1f262c',24);
  ring(14);line('#0c121855',2);
  // Position fixtures by arc length so that they follow both straights and corners.
  function point(t,o){
    const l=56,h=24,r=50+o,quarter=r*pi/2,segment=l*2+h*2+quarter*2;
    const sign=t<.5?1:-1;
    let f=(t%.5)*2*segment;
    if(f<112)return [(f-l)*sign,(-h-r)*sign];
    f-=112;
    if(f<quarter)return [(l+r*Math.sin(f/r))*sign,(-h-r*Math.cos(f/r))*sign];
    f-=quarter;
    if(f<48)return [(l+r)*sign,(f-h)*sign];
    f-=48;
    return [(l+r*Math.cos(f/r))*sign,(h+r*Math.sin(f/r))*sign];
  }
  for(let i=0;i<144;i++){
    const t=i/144,a=point(t,1),b=point(t,22),c=point(t,32);
    path(...a,...b);line(i%12?'#161b21':'#383b3b',i%12?.26:5.7);
    if(i%4===0)lamp(...c,6.6,i%12?amber:pearl);
    if(i%3===0)lamp(...point(t,19),i%12?5:10,pearl);
    if(i%12===0){
      path(...point(t,23),...point(t,35));
      g.setLineDash([.64,.7]);line('#5e5e5e',5.6);g.setLineDash([]);
    }
  }
  for(let o=10;o>=0;o-=2){
    ring(o);g.fillStyle='rgba(2,5,10,.18)';g.fill();
  }
  ring(0);g.fillStyle='#080b10';g.fill();
  for(let i=0;i<48;i++){
    const a=point(i/48,3);
    lamp(...a,i%3?4.4:8.2,i%3?amber:pearl);
  }
  const dim=g.createRadialGradient(0,0,68,0,0,376);
  dim.addColorStop(0,'#090c111a');dim.addColorStop(.3,'#090c114f');
  dim.addColorStop(.6,'#090c1194');dim.addColorStop(1,'#090c11');
  rect(dim,-380,-380,760,760);
  return canvas;
};
