// Midfield projections for the five off-field stops. Coordinates are in yards.
window.paintEvent = (() => {
  'use strict';
  const { PI, sin, cos, min, max, abs, floor } = Math, turn=PI*2;
  const ink='#0a1a29', paper='#fff9ec', ember='#ff5d21', sun='#ffd65a', ice='#61edff', mint='#53ffc5';
  const unit=v=>max(0,min(v,1)), smooth=v=>(v=unit(v),v*v*(3-2*v)), mix=(x,y,p)=>x+(y-x)*p;
  function paint(g,i,t=0) {
    if(i<5||i>9)return;
    g.save();
    g.lineCap='round';g.lineJoin='round';
    const fill=col=>{g.fillStyle=col;g.fill()};
    const stroke=(col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.stroke()};
    function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
    function dot(x,y,r,col,edge,w){
      g.beginPath();g.arc(x,y,r,0,turn);
      if(col) fill(col);
      if(edge)stroke(edge,w)
    }
    function path(coords,col,w){
      g.beginPath();g.moveTo(coords[0],coords[1]);
      for(let j=2;j<coords.length;j+=2)g.lineTo(coords[j],coords[j+1]);
      if(w)stroke(col,w);else fill(col)
    }
    function halo(x,y,r,col){
      const h=g.createRadialGradient(x,y,0,x,y,r);
      h.addColorStop(0,col);h.addColorStop(1,col.slice(0,7)+'00');
      box(x-r,y-r,r*2,r*2,h)
    }
    function bulb(x,y,r,col){
      halo(x,y,5*r,col+'a0');dot(x,y,r,col);dot(x,y,r*.62,paper)
    }
    if(i===5){
      // Regulation markings on a removable 94 x 50 parquet court.
      box(-32.6,-18.15,65.2,36.3,'#082232b0');
      box(-32.2,-17.75,64.4,35.5,ink);
      box(-31.7,-17.27,63.4,34.54,ember);
      box(-31.4,-16.98,62.8,33.96,ink);
      g.scale(.625,.625);
      const wood=['#dda163','#efbd80','#dca367','#e6b071','#eeb878'];
      g.save();g.beginPath();g.rect(-47,-25,94,50);g.clip();
      for(let row=0;row<36;row++){
        for(let j=0;j<10;j++){
          let x=-59+(row*5%12)+j*12,y=-25+row*1.4;
          box(x,y,11.99,1.39,wood[(j*7+row*8+row*j)%5]);
          box(x,y,11.99,.09,'#ffdc9980')
        }
      }
      const shine=g.createLinearGradient(-38,-25,40,25);
      shine.addColorStop(0,'#70360e4a');shine.addColorStop(.47,'#fff7dd47');shine.addColorStop(1,'#99492644');
      box(-47,-25,94,50,shine);g.restore();
      g.strokeStyle=paper;g.lineWidth=.45;g.strokeRect(-47,-25,94,50);
      path([0,-25,0,25],paper,.45);dot(0,0,6,ink,paper,.45);
      dot(0,0,4.8,ember);
      path([0,-4.7,0,4.7],ink,.36);
      for(let s of [-1,1]){
        g.save();g.scale(s,1);
        dot(-28,0,6,null,paper,.45);
        box(-46.78,-8,18.78,16,'#bc4822');
        g.strokeStyle=paper;g.lineWidth=.5;g.strokeRect(-47,-8,19,16);
        g.beginPath();g.moveTo(-47,-22);g.arc(-41.75,0,23.75,-1.184,1.184);g.lineTo(-47,22);stroke(ink,.54);
        g.beginPath();g.arc(-41.75,0,4,-PI/2,PI/2);stroke(paper,.42);
        path([-43,-3,-43,3],ink,.94);dot(-41.75,0,1.25,null,paper,.57);
        for(let edge of [-1,1])for(let k=0;k<4;k++)box(-39+k*3.2,edge*8-.62,.35,1.24,paper);
        g.restore()
      }
      // A ball screen, a cut into space, then a catch and shoot.
      const beat=(t+1.48)%6.8,reset=1-smooth((beat-5.6)/1.2),cut=smooth((beat-.3)/2.2)*reset;
      const swing=smooth((beat-1.1)/1.32)*reset, shot=smooth((beat-3.24)/1.46)*reset;
      const team=[[2,3,10,7],[14,-12,29,-16],[21,-3,22,8],[39,18,38,19],[34,-5,33,0]];
      const offense=team.map(([a,b,x,y])=>[mix(a,x,cut),mix(b,y,cut)]);
      for(let k=0;k<5;k++){
        const [x,y]=offense[k];
        dot(mix(x,41.75,.2)+.6,mix(y,0,.32)-.9,1.85,ink,paper,.47)
      }
      const [a,b]=offense[0],[c,d]=offense[1];
      g.setLineDash([1.5,1.35]);path([a,b,c,d],ink,.61);g.setLineDash([]);
      g.beginPath();g.moveTo(c,d);g.quadraticCurveTo(39,-13,41.75,0);stroke('#fffcdecc',.6);
      for(const [x,y] of offense)dot(x,y,2.08,paper,ink,.51);
      const x=mix(mix(a,c,swing),41.75,shot)+6*shot*(1-shot);
      const y=mix(mix(b-1.55,d-1.8,swing),0,shot)-12*shot*(1-shot);
      dot(x,y+1+9*shot*(1-shot),1.28,'#37151370');
      dot(x,y,1.54+sin(PI*shot)*.6,ember,ink,.48);
      if(beat>4.53&&beat<5.55) dot(41.75,0,2+7*(beat-4.53),null,paper,max(.08,5.55-beat));
    }
    if(i===6){
      // An ECG trace sweeps across the yard markers.
      const points=[[-30,0],[-28,0],[-27,-1.5],[-25,0],[-23,0],[-22,2],[-20,-10],[-18,6],[-16,0],[-13,-2],[-10,0],[-8,0],[-6,-1.65],[-4,0],[-2,0],[-1,3.5],[1,-14],[3,9],[5,0],[8,-3.3],[11,0],[15,0],[17,-1.5],[19,0],[20,1.8],[22,-9],[24,5],[26,0],[28,-2],[30,0]];
      const x0=(t*15+31)%60-30;
      for(let y=-15;y<=15;y+=5)path([-31,y,31,y],'#a7ffff55',.13);
      for(let x=-30;x<=30;x+=2.5)for(let s of [-1,1])path([x,15*s,x,(15+(x%10===0?1.7:.85))*s],'#baffefbc',.27);
      const flat=points.flat();
      path(flat,'#041b20ad',2.8);path(flat,'#66ffe672',1.95);path(flat,mint,.91);
      const trail=g.createLinearGradient(-30,0,30,0);
      const at=(x0+30)/60;
      trail.addColorStop(0,'#ffffff00');trail.addColorStop(max(0,at-.38),'#ffffff00');trail.addColorStop(at,paper);trail.addColorStop(min(1,at+.002),'#ffffff00');
      path(flat,trail,1.04);
      const j=points.findIndex(([x])=>x>x0);
      const [u,v]=points[j-1],[x,y]=points[j];
      const y0=mix(v,y,(x0-u)/(x-u));
      bulb(x0,y0,1.16,mint);dot(x0,y0,2.32,null,'#cefff49a',.22);
      g.save();g.translate(-9,-9.5);
      const beat=.79+.23*Math.pow(max(0,cos(t*PI*1.5)),6);g.scale(beat,beat);
      g.beginPath();g.moveTo(0,4);g.bezierCurveTo(-1.5,2.5,-6,-.5,-4.3,-3.07);
      g.bezierCurveTo(-3,-5.2,-1,-4,0,-2.75);g.bezierCurveTo(1,-4,3,-5.2,4.3,-3.07);
      g.bezierCurveTo(6,-.5,1.5,2.5,0,4);fill('#ff593d');stroke(paper,.42);g.restore()
    }
    if(i===7){
      // Branching browser states, with a traversal and a return route.
      const nodes=[[-26,0],[-10,-10],[-10,10],[9,-13],[9,0],[9,13],[26,0]];
      const edges=[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,6],[4,6],[5,6]];
      const phase=(t*.29+.15)%3;
      for(const [from,to] of edges){
        const [x,y]=nodes[from],[u,v]=nodes[to];
        const active=phase<1?[0,1,3,6]:phase<2?[0,2,5,6]:[0,1,4,6];
        const idx=active.indexOf(from),live=idx>=0&&to===active[idx+1];
        const link=[x,y,u,v];
        path(link,'#0021349e',1.65);path(link,live?sun:ice,live?.92:.49);
        const d=(t*.7+.51+from*.17)%1;
        bulb(mix(x,u,d),mix(y,v,d),live?1:.62,live?sun:ice);
      }
      nodes.forEach(([x,y],n)=>{
        g.save();g.translate(x,y);
        const color=[ember,ice,ice,mint,mint,mint,sun][n];
        box(-5.3,-4,10.6,8.35,ink);
        g.lineWidth=.52;g.strokeStyle=color;g.strokeRect(-5.3,-4,10.6,8.35);
        box(-5.3,-4,10.6,1.96,color);
        for(let j=0;j<3;j++)dot(-4.15+j*1.15,-3,.34,ink);
        if(n===6)path([-2.8,.82,-.65,2.52,2.6,-.73],mint,1.17);
        else if(n%2===0){
          box(-4,-.86,3.22,3.98,color);box(.22,-.58,3.95,.84,paper);box(.22,1.19,2.61,.78,'#9daabd');
        }else{
          box(-4,-.78,7.95,1.07,paper);box(-4,1.44,4.19,.72,'#9daabd');box(1.4,1.21,2.6,1.54,color)
        }
        g.restore()
      })
    }
    if(i===8){
      // Lecture audio. The two spectra respond to the same underlying voice envelope.
      for(let s of [-1,1]){
        for(let k=0;k<17;k++){
          const x=(10.3+k*1.28)*s;
          const phase=t*3.1-k*.35;
          const h=1+(1-k/20)*(4+5*abs(sin(phase*.54))+4*sin(phase+s*.68+k*1.1));
          path([x,-h,x,h],ink,1.23);path([x,-h,x,h],k%4===0?paper:k<7?sun:ice,.82)
        }
      }
      halo(0,0,17,'#4ad9ff5a');
      dot(0,0,13.75,null,'#bafaff75',.25);
      dot(0,0,15.5,null,'#bafaff50',.18);
      path([0,7,0,11],paper,1.42);path([-4.5,11,4.5,11],paper,1.35);
      g.beginPath();g.moveTo(-7,-2);g.lineTo(-7,.5);g.arc(0,.5,7,PI,0,true);g.lineTo(7,-2);
      stroke(ink,2.1);stroke(paper,1.26);
      path([0,-6.65,0,0],ink,9.57);path([0,-6.65,0,0],ember,8.5);
      for(let y=-7;y<0;y+=2.3)for(let s of [-1,1])path([4*s,y,1.84*s,y],ink,.66)
    }
    if(i===9){
      // Twenty-five gift doors, individually lit. Warm lights chase along the cables.
      const palette=['#ff5029','#36d8b6','#ffe058','#80dafa','#ed3c59'];
      for(let s of [-1,1]){
        g.save();g.scale(s,1);
        path([15,-8,35,-8,35,11,15,11],'#193e35',.44);
        for(let k=0;k<38;k++){
          const x=k<13?15+1.58*k:k<25?35:35-(k-25)*1.58;
          const y=k<13?-8:k<25?-8+1.58*(k-12):11;
          const size=.29+.32*Math.pow(max(0,cos(t*3-k*.4)),2);
          bulb(x,y,size,k%4===1?ember:sun)
        }
        box(24.1,8,2.1,4,'#ffe7ae');
        for(let n=0;n<3;n++){
          const y=9-n*5,w=8.8-1.7*n;
          path([25-w,y,25,y-11,25+w,y],['#087059','#009773','#23b787'][n]);
          path([25-w,y,25,y-11,25+w,y],mint,.37);
          path([25-w*.84,y-1,25,y+.1,25+w*.84,y-1],paper,.4);
          for(let c=-1;c<=1;c++)bulb(25+c*w*.55,y-1.86-.86*abs(c),.57,(n+c)%2?ember:sun);
        }
        const star=[];
        for(let j=0;j<10;j++){const a=j*PI/5,r=j%2?1.45:3.45;star.push(25+sin(a)*r,-12.6-cos(a)*r)}
        halo(25,-12.6,6,'#ffda56b5');path(star,sun);
        g.restore()
      }
      box(-15.56,-15.56,31.12,31.12,ink);
      g.strokeStyle=paper;g.lineWidth=.42;g.strokeRect(-15.56,-15.56,31.12,31.12);
      for(let j=0;j<25;j++){
        const col=j%5,row=floor(j/5),x=(col-2)*6,y=(row-2)*6;
        const hue=palette[(row*2+col)%5];
        const lt=.5+.5*cos(row*.97+col*.88-t*2.4);
        g.globalAlpha=.68+.32*lt;
        box(x-2.73,y-2.73,5.46,5.46,hue);g.globalAlpha=1;
        box(x-.35,y-2.73,.7,5.46,paper);box(x-2.73,y-.38,5.46,.76,paper);
        path([x,y,x-1.7,y-1.04,x-1.03,y-1.85,x,y,x+1.03,y-1.85,x+1.7,y-1.04,x,y],paper,.38);
        if(lt>.61)halo(x,y,4.73,'#ffefab77')
      }
    }
    g.restore()
  }
  return paint;
})();
