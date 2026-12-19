// Draw directly at the GPU texture size. Texture axes run from (-75,-40) to (75,40).
window.makeGrass = function () {
  const canvas = document.createElement('canvas');
  canvas.width = 4096;
  canvas.height = 2048;
  const g = canvas.getContext('2d', { alpha: false });
  const field = 80 / 3, hash = 37 / 12;
  const white = '#edf3e8';
  let state = 0x72b10f11;
  const random = () => ((state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296);
  const rect = (x,y,w,h,c) => { g.fillStyle = c; g.fillRect(x,y,w,h); };
  const rule = (x,y,a,b,c,width) => {
    g.beginPath(); g.moveTo(x,y); g.lineTo(a,b);
    g.lineWidth = width; g.strokeStyle = c; g.stroke();
  };
  const ramp = (x,y,u,v,colors) => {
    const grad = g.createLinearGradient(x,y,u,v);
    colors.forEach(([n,c]) => grad.addColorStop(n,c));
    return grad;
  };
  const outer = [[0,'#101c1e'],[.52,'#172d2a'],[.8,'#234739'],[1,'#285441']];
  g.setTransform(canvas.width/150,0,0,canvas.height/80,canvas.width/2,canvas.height/2);
  rect(-75,-40,150,80,'#234538');
  // Dark apron around the turf, with the team area and limit lines.
  for (const side of [-1,1]) {
    g.save();
    g.scale(side,side);
    rect(-75,-40,150,12,ramp(0,-40,0,-28,outer));
    rect(-75,-40,14,80,ramp(-75,0,-61,0,outer));
    g.strokeStyle = 'rgba(207,225,217,.66)';
    g.lineWidth = .093;
    g.setLineDash([.73,.42]);
    g.beginPath();
    g.moveTo(-64,-field-4); g.lineTo(-30,-field-4);
    g.moveTo(30,-field-4); g.lineTo(64,-field-4); g.lineTo(64,field+4);
    g.stroke();
    g.setLineDash([]);
    rect(-30,-field-9.5,60,5.5,'#203d35');
    rect(-30,-field-9.5,60,.34,'#673823');
    g.lineWidth = .1;
    g.strokeRect(-30,-field-9.5,60,5.5);
    rule(-30,-field-6,30,-field-6,'#99b5a8',.082);
    for (let i=-30;i<=30;i+=5) {
      rule(i,-field-3.96,i,-field-3.53,'#9fbbb1',.1);
    }
    g.restore();
  }
  rect(-62,-field-2,124,2*field+4,'#dce6df');
  // Cool and warm blades alternate by mowing direction.
  const stripe = [
    [[0,'#245b46'],[.27,'#2b7052'],[.52,'#2f7756'],[.8,'#286b4f'],[1,'#235d48']],
    [[0,'#22553f'],[.27,'#26674b'],[.52,'#296e50'],[.8,'#24634c'],[1,'#21543f']]
  ].map(c => ramp(0,-field,0,field,c));
  for (let i=-10;i<10;i++) {
    rect(i*5,-field,5,field*2,stripe[i&1]);
    for (let j=0;j<5;j++) {
      rect(i*5+j,-field,.98,field*2,'rgba(240,255,224,'+(random()*.016)+')');
      rect(i*5+j+.946,-field,.045,field*2,'rgba(12,25,20,.04)');
    }
  }
  // End-zone paint and wide display lettering, fitted after measuring the font.
  for (const side of [-1,1]) {
    g.save();
    g.translate(55*side,0); g.rotate(Math.PI*.5*side);
    rect(-field,-5,2*field,10,ramp(-field,0,field,0,[
      [0,'#cc370a'],[.2,'#ee4a0c'],[.49,'#ff570f'],[.8,'#ec440b'],[1,'#d63d0a']
    ]));
    const word = side===-1?'CLEVELAND':'BROWNS';
    const tracking = side===-1?7:15;
    g.font = '800 100px Manrope, Arial, sans-serif';
    const advances = Array.from(word, letter => g.measureText(letter).width);
    const width = advances.reduce((a,b)=>a+b,0) + tracking*(word.length-1);
    const cap = g.measureText('H').actualBoundingBoxAscent || 73;
    g.scale((side===-1?44:40)/width,6.45/cap);
    g.translate(-width/2,cap/2);
    g.lineJoin = 'round'; g.lineWidth = 4;
    g.strokeStyle = '#622a1d'; g.fillStyle = '#fff7e8';
    for (let k=0;k<word.length;k++) {
      g.strokeText(word[k],0,0); g.fillText(word[k],0,0);
      g.translate(advances[k]+tracking,0);
    }
    g.restore();
  }
  // Custom, lightly painted midfield mark.
  g.save();
  g.transform(1,0,-.14,1,-6.92,-3.5);
  g.globalAlpha = .16;
  g.fillStyle = '#fffdf4';
  g.fill(new Path2D('M0 0H4.4L5.8 1.3V3.5L4.57 4.65L6 7H3.72L2.4 4.8H2V7H0ZM2 1.71V3.16H3.5L3.85 2.85V2.03L3.49 1.71ZM6.5 0H10.45L12.36 1.86V5.14L10.45 7H6.5ZM8.55 1.83V5.17H9.65L10.25 4.58V2.42L9.65 1.83ZM12.92 5.25H14.67V7H12.92Z'),'evenodd');
  g.restore();
  // Four-inch hashes start 18 ft 6 in apart. Include the two outside rows.
  for (let x=-50;x<=50;x++) {
    if (x%5===0) {
      rule(x,-field,x,field,white,Math.abs(x)===50?.22:.139);
      continue;
    }
    for (const side of [-1,1]) {
      for (const y of [hash,field-1]) {
        rule(x,side*y,x,side*(y+2/3),white,.121);
      }
    }
  }
  // Two-yard try spots.
  for (const x of [-48,48]) rule(x,-.5,x,.5,white,.115);
  // Custom stencil numerals keep the yard lines centered between the digits.
  const glyphs = [
    'M0 3L3 0H11L14 3V19L11 22H3L0 19ZM4 5V17L5 18H9L10 17V5L9 4H5Z',
    'M1 3L6 0H9V18H13V22H1V18H5V5H1Z',
    'M0 3L3 0H11L14 3V10L4 16V18H10V16H14V22H0V14L10 8V5L9 4H5L4 5V7H0Z',
    'M0 3L3 0H11L14 3V9L12 11L14 13V19L11 22H3L0 19V15H4V17L5 18H9L10 17V14L9 13H5V9H9L10 8V5L9 4H5L4 5V7H0Z',
    'M7 0H12V13H14V17H12V22H8V17H0V12ZM8 5L3.8 13H8Z',
    'M0 0H14V4H4V9H11L14 12V19L11 22H3L0 19V15H4V17L5 18H9L10 17V14L9 13H0Z'
  ].map(d => new Path2D(d));
  g.fillStyle = white;
  for (const side of [-1,1]) {
    g.save(); g.scale(side,side);
    for (let x=-40;x<=40;x+=10) {
      g.save(); g.translate(x,15.75);
      g.scale(.099,.104);
      g.translate(-17.5,-11);
      g.fill(glyphs[5-Math.abs(x)/10],'evenodd');
      g.translate(21,0);
      g.fill(glyphs[0],'evenodd');
      g.restore();
      if (x) {
        const s = Math.sign(x);
        g.beginPath();
        g.moveTo(x+s*2.08,15.21); g.lineTo(x+s*2.08,16.29);
        g.lineTo(x+s*2.94,15.75); g.closePath(); g.fill();
      }
    }
    g.restore();
  }
  for (const x of [-60,-50,50,60]) for (const s of [-1,1]) {
    rect(x-.095,s*(field+.1)-.095,.19,.19,'#ff530b');
  }
  // Tiled pigment and grass grain, generated once without a full-canvas readback.
  const tile = document.createElement('canvas');
  tile.width = 331; tile.height = 239;
  const tx = tile.getContext('2d');
  const grain = tx.createImageData(tile.width,tile.height);
  for(let i=0;i<grain.data.length;i+=4) {
    const v=random()+random()-1, pale=v>0;
    grain.data[i]=pale?200:12;
    grain.data[i+1]=pale?231:26;
    grain.data[i+2]=pale?207:22;
    grain.data[i+3]=Math.abs(v)*(pale?25:61);
  }
  tx.putImageData(grain,0,0);
  g.resetTransform();
  g.fillStyle=g.createPattern(tile,'repeat'); g.fillRect(0,0,canvas.width,canvas.height);
  return canvas;
};
