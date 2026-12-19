// Stadium, turf, concourses and boards share a single camera, measured in yards.
window.createGround=function(canvas,portrait,tour){
 'use strict';
 const pi=Math.PI,cos=Math.cos,sin=Math.sin,abs=Math.abs;
 let seed=8522;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});
 const batches=[],lights=[],quads=[],rgb=c=>[parseInt(c.slice(0,2),16)/255,parseInt(c.slice(2,4),16)/255,parseInt(c.slice(4,6),16)/255];
 function batch(image){const b={image,vertices:[]};batches.push(b);return b}
 function paint(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return batch(c)}
 const base=batch(window.makeDistrict()),field=batch(window.makeGrass());
 let solid=paint(2,2,g=>{g.fillStyle='white';g.fillRect(0,0,2,2)});
 function quad(a,b,c,d,material=solid,color='ffffff',u=1,v=1,s=0,t=0){
  if(!gl)quads.push([a,b,c,d,material,color,s,t,u,v]);
  else{
   const tint=typeof color==='string'?rgb(color):[color,color,color],q=material.vertices;
   q.push(...a,s,t,...tint,...b,u,t,...tint,...c,u,v,...tint,...a,s,t,...tint,...c,u,v,...tint,...d,s,v,...tint);
  }
 }
 function plane(x1,y1,x2,y2,z,m,n=1){
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    let x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*j/n,X=x+(x2-x1)/n,Y=y+(y2-y1)/n;
    quad([x,y,z],[X,y,z],[X,Y,z],[x,Y,z],m,'ffffff',(i+1)/n,(j+1)/n,i/n,j/n)
   }
 }
 plane(-380,-380,380,380,-2,base,gl?1:10);plane(-75,-40,75,40,0,field,gl?1:17);
 const seats=paint(1024,512,(g,w,h)=>{
   g.fillStyle='#10141b';g.fillRect(0,0,w,h);
   const tones=['#12151c','#453b36','#3e4a56','#475565','#a7b0bc','#978c84','#db6133','#f3f1e0','#272933','#677480','#684437','#b64414'];
   for(let i=0;i<32;i++){
    let y=i*16;
    g.fillStyle='#29303a';g.fillRect(0,y+4,w,1);
    g.fillStyle='#050607';g.fillRect(0,y+14,w,2);
    for(let j=0;j<76;j++){
     const x=j*13.5+rand()*4;
     if(rand()<.115)continue;
     const yy=y+rand()*6;
     g.globalAlpha=.36+rand()*.63;
     g.fillStyle=tones[~~(rand()*tones.length)];g.fillRect(x,yy+4,9,6);
     g.fillStyle=rand()<.14?'#eeeae3':rand()<.56?'#9e8873':'#24252e';g.fillRect(x+1,yy,5,5);
     if(rand()<.041){g.fillStyle='#fff';g.fillRect(x+3,yy,3,3)}
    }
    g.globalAlpha=1
   }
   for(let x of [0,512,1024]){
    g.fillStyle='#414752';g.fillRect(x-13,0,26,h);
    g.fillStyle='#8a8780';for(let y=0;y<h;y+=8)g.fillRect(x-12,y,24,1);
    g.fillStyle='#aaa090';g.fillRect(x-2,0,3,h);
   }
   g.fillStyle='#0a0b0f';g.fillRect(466,278,92,85);
   g.fillStyle='#646261';g.fillRect(466,278,92,6);
   g.fillStyle='#fbe4bc';g.fillRect(487,287,46,3);
   const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#020409be');grad.addColorStop(.5,'#0a0d1300');grad.addColorStop(1,'#0508112b');g.fillStyle=grad;g.fillRect(0,0,w,h)
 });
 const fascia=paint(1024,96,(g,w,h)=>{
   g.fillStyle='#ff5311';g.fillRect(0,0,w,h);g.fillStyle='#ff8643';g.fillRect(0,2,w,4);
   g.fillStyle='#fbfaf0';g.textAlign='center';g.font='700 52px Space,sans-serif';g.fillText('C L E V E L A N D',w*.5,65);
   for(let x of [78,922]){g.fillRect(x,0,14,h);g.fillStyle='#331c14';g.fillRect(x+14,0,24,h);g.fillStyle='#fff';g.fillRect(x+38,0,14,h)}
   g.fillStyle='#531c0835';for(let y=0;y<h;y+=4)g.fillRect(0,y,w,1);
 });
 const suite=paint(1024,144,(g,w,h)=>{
   g.fillStyle='#080d13';g.fillRect(0,0,w,h);
   for(let x=0;x<w;x+=32){
    const k=rand();g.fillStyle=k<.44?'#222c35':k<.61?'#776353':'#483f36';g.fillRect(x+2,21,28,90);
    g.fillStyle=rand()<.6?'#f0dcbd':'#89a0ac';g.fillRect(x+3,23,25,3+rand()*5);
    g.fillStyle='#0a111b94';g.fillRect(x+2,89-rand()*17,28,39)
   }
   g.fillStyle='#767981';g.fillRect(0,3,w,4);g.fillRect(0,132,w,6);
   g.fillStyle='#0b0e14';for(let x=0;x<w;x+=128)g.fillRect(x,0,12,h)
 });
 const wall=paint(512,512,(g,w,h)=>{
   let t=g.createLinearGradient(0,0,0,h);
   for(const [a,b] of [[0,'#2c3442'],[.26,'#171d27'],[.65,'#242d36'],[1,'#080a0e']])t.addColorStop(a,b);
   g.fillStyle=t;g.fillRect(0,0,w,h);
   for(let x=0;x<w;x+=9){g.fillStyle='#080d169a';g.fillRect(x,0,4,h)}
   for(let y of [60,198,332,456]){
    g.fillStyle='#070911';g.fillRect(0,y-10,w,48);
    for(let x=0;x<w;x+=21){
     g.fillStyle=rand()<.33?'#d5af88':rand()<.45?'#73513a':'#36434e';g.fillRect(x,y,17,rand()*17+5)
    }
    g.fillStyle='#4d5560';g.fillRect(0,y+30,w,4);
    g.fillStyle='#05080b';g.fillRect(0,y+34,w,7)
   }
   for(let x=0;x<w;x+=64){
    g.fillStyle='#05070b';g.fillRect(x,0,15,h);g.fillStyle='#505863';g.fillRect(x,0,4,h);
    if(rand()>.65){g.fillStyle='#ff6016';g.fillRect(x+12,423,4,78)}
   }
 });
 const roof=paint(512,256,(g,w,h)=>{
   g.fillStyle='#353e48';g.fillRect(0,0,w,h);
   for(let x=0;x<w;x+=16){
    g.fillStyle='#212732';g.fillRect(x,0,2,h);g.fillStyle='#697581';g.fillRect(x+2,0,2,h)
   }
   g.fillStyle='#141923';g.fillRect(0,26,w,26);
   g.fillStyle='#858b8b';g.fillRect(0,24,w,4);
   g.fillStyle='#080e14';g.fillRect(0,h-35,w,34);
   g.fillStyle='#bcc6cc';g.fillRect(0,h-35,w,2)
 });
 const banks=paint(512,128,(g,w,h)=>{
   g.fillStyle='#a7bdc8';g.fillRect(0,0,w,h);
   for(let x=0;x<w;x+=32)for(let y=0;y<h;y+=32){g.fillStyle=rand()<.05?'#d0dcee':'#fff';g.fillRect(x+1,y+1,30,30)}
 });
 const logoBoard=paint(1024,512,(g,w,h)=>{
   g.fillStyle='#f64b0c';g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle='#191610';g.font='700 260px Space,sans-serif';g.letterSpacing='-18px';g.fillText('RD.',w/2-8,312);g.letterSpacing='9px';g.font='400 41px Mono,monospace';g.fillText('FOOTBALL RESEARCH',w/2,415)
 });
 const video=paint(2,2,()=>{});
 const ident=paint(1024,96,(g,w,h)=>{
    g.fillStyle='#ff5a17';g.fillRect(0,0,w,h);
    g.font='400 65px Lineup';g.letterSpacing='7px';g.fillStyle='#fff9f4';g.textAlign='center';g.fillText('RISHAV DUTTA',w/2,h*.79);
    for(let x of [56,892]){g.fillRect(x,0,14,h);g.fillStyle='#331c14';g.fillRect(x+14,0,42,h);g.fillStyle='#fff';g.fillRect(x+56,0,14,h)}
 });
 let compactBoard=null;
 function loadBoard(compact){
   if(compactBoard===compact)return;
   compactBoard=compact;
   const display=document.createElement('canvas');
   display.width=display.height=2048;
   window.Pregame.make(display.getContext('2d'),portrait,compact);
   if(gl){
     gl.bindTexture(gl.TEXTURE_2D,video.tex);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,display);
     gl.generateMipmap(gl.TEXTURE_2D);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_NEAREST)
   }else video.image=display
 }
 function box(x,y,z,X,Y,Z,col){
   const a=[x,y,z],b=[X,y,z],c=[X,Y,z],d=[x,Y,z],e=[x,y,Z],f=[X,y,Z],h=[X,Y,Z],i=[x,Y,Z];
   const shadow=rgb(col).map(t=>Math.round(t*142).toString(16).padStart(2,'0')).join('');
   quad(a,b,f,e,solid,col);quad(c,d,i,h,solid,col);quad(b,c,h,f,solid,shadow);quad(d,a,e,i,solid,shadow);quad(e,f,h,i,solid,col);quad(a,b,c,d,solid,shadow)
 }
 // A continuous bowl with radiused corners, two decks and a suite level.
 const rim=[];
 for(let i=0;i<4;i++){
   const ax=i===0||i===3?50:-50,ay=i<2?20:-20;
   for(let k=0;k<14;k++){
    const a=(i+k/14)*pi*.5;
    rim.push([ax,ay,cos(a),sin(a)])
   }
   const n=i%2?4:10;
   for(let k=0;k<n;k++){const a=(i+1)*pi*.5;
    rim.push([i%2?ax:ax*(1-k*2/n),i%2?ay*(1-k*2/n):ay,cos(a),sin(a)])
   }
 }
 function edge(idx,r,z){
   const [x,y,u,v]=rim[idx%rim.length];
   const bulge=(1-Math.pow(abs(x)/50,3))*(abs(v)>.99?1.6:0);
   return [x+u*r,y+v*(r+bulge),z]
 }
 // Feed one continuous name ribbon around the curves of both decks.
 const stations=[0];
 for(let j=0;j<rim.length;j++){
   const a=edge(j,32.6,0),b=edge(j+1,32.6,0);
   stations.push(stations[j]+Math.hypot(b[0]-a[0],b[1]-a[1]))
 }
 const period=stations.at(-1)/Math.round(stations.at(-1)/20);
 for(let i=0;i<rim.length;i++){
   const [x,y,u,v]=rim[i],sideline=abs(v)>.985,shade=.65+.15*(1+v)+.08*rand();
   function band(r,z,R,Z,m,c='ffffff',s=0,e=1){
    quad(edge(i,r,z),edge(i+1,r,z),edge(i+1,R,Z),edge(i,R,Z),m,c,e,1,s,0)
   }
   const reps=sideline?3:abs(u)>.99?5:6;
   const logo=(i%reps)/reps,end=logo+1/reps;
   band(17,2.1,17,-1,solid,'1a1e26');
   band(17.05,2.24,17,2.05,solid,'e5dbcb');
   band(33,12.5,17.05,2.22,seats,shade,logo,end);
   band(34,13.5,33,12.5,solid,'10131a');
   band(34,14.2,34,13.5,solid,'9aabb3');
   band(33,18.4,34,14.13,suite,shade,logo,end);
   band(32.6,18.4,33,18.4,solid,'eeeeee');
   band(32.6,20.12,32.6,18.4,fascia,'ffffff',logo,end);
   if(gl)band(32.6,20.12,32.6,18.4,ident,'ffffff',stations[i]/period,stations[i+1]/period);
   band(33,20.7,32.6,20.1,solid,'313841');
   band(51.5,34,33,20.7,seats,shade*.92,logo,end);
   band(52,35.3,51.5,34,solid,'333b46');
   band(52,35.25,52,35.58,solid,'b5c2cf');
   band(52,35.28,49,-2,wall,shade,i%2*.5,.5+i%2*.5);
   band(52.15,23,52,21.94,solid,'fa5015');
   band(52.2,23.05,52.15,22.89,solid,'ffad71');
   const [a,b]=edge(i,52,0);
   if(sideline||abs(u)>.99){
    box(a-.28,b-.28,-2,a+.28,b+.28,35.4,'46505a')
   }
   if(sideline&&abs(x)<50.01){
     band(53,36.7,46,37.4,roof,shade);
     band(53,36.7,53,35.4,solid,'4f5e69');
     band(46,37.4,46,36.5,solid,'c4cfd2')
   }
 }
 // When the play sheet opens a room the existing field, city, seats, lights and
 // GPU buffers remain live. Keep the end boards in their own draw group.
 const structure=solid;
 const backdrop=portrait?paint(2,2,g=>{g.fillStyle='white';g.fillRect(0,0,2,2)}):null;
 if(backdrop)backdrop.home=true;
 video.home=logoBoard.home=true;
 // LED walls face inwards at each end. Structural uprights double as light towers.
 for(let sign of [-1,1]){
   if(portrait){
   solid=backdrop;
   // The west wall and its trim stand four yards in front of the upper deck.
   const x=sign*85+(sign<0?4:0);
   for(let y of [-22,-7,7,22])box(x-1,y-.68,14,x+1,y+.68,42,'353d47');
   box(x-1.4,-26.8,18,x+1.4,26.8,43,'151921');
   box(x-1.42,-26.8,42.82,x+1.42,26.8,43.16,'7d8993');
   const xf=x-sign*1.67;
   quad([xf,-26*sign,42.26],[xf,26*sign,42.26],[xf,26*sign,18.55],[xf,-26*sign,18.55],sign<0?video:logoBoard);
   for(let i=-5;i<=5;i++)box(x+1.51*sign,i*4.8-.16,18,x+1.73*sign,i*4.8+.16,42.7,'3f4853');
   solid=structure;
   }
   for(let i of [-1,1]){
    const y=i*3.083,px=sign*60;
    box(px-.085,y-.085,3.3,px+.085,y+.085,15.25,'ffcc30')
   }
   box(sign*60-.085,-3.16,3.25,sign*60+.085,3.16,3.42,'ffcc30');
   box(sign*62-.16,-.16,0,sign*62+.16,.16,3.33,'ffcc30');
   box(sign*60,-.1,3.22,sign*62,.1,3.42,'ffcc30');
   for(const p of [-60,-50,50,60])box(p-.12,sign*26.6-.12,0,p+.12,sign*26.6+.12,.56,'ff5a14');
   for(const x0 of [-39,-13,13,39]){
    const y=sign*66;
    for(let k of [-7,7])box(x0+k-.2,y-.3,33.5,x0+k+.2,y+.3,41.6,'61707f');
    box(x0-10,y-1,40,x0+10,y+1,44.7,'303941');
    for(let j=-2;j<=2;j++){
     const x=x0+j*3.86;
     quad([x-1.82,y-sign*1.05,44.46],[x+1.82,y-sign*1.05,44.46],[x+1.82,y-sign*2.55,40.38],[x-1.82,y-sign*2.55,40.38],banks)
    }
    lights.push([x0,y-sign*2,42.3,sign])
   }
   // Benches, sideline equipment and personnel.
   for(let i=-2;i<=2;i++){
    const x=i*11;
    box(x-4,sign*31,.02,x+4,sign*32.35,.8,'a5adb1');
    box(x-3,sign*33.3,.04,x+2,sign*34.22,1.1,'ea501e')
   }
   for(let i=0;i<94;i++){
    const x=rand()*68-34,y=(29.1+rand()*6)*sign;
    const h=1.62+rand()*.42,off=rand()*.12-.06,skin=rand()<.6?'96684c':'e3b492';
    const player=rand()<.58,color=player?(sign===1?'c14114':'deded9'):(rand()<.48?'202936':'2f2421');
    const shorts=player?'dddcd8':'212332';
    // Tapered silhouettes, separate legs and small shoulder pads on the sidelines.
    function cut(z,z1,r,R,a,b,c){
      quad([x+a-r,y,z*h],[x+a+r,y,z*h],[x+b+R,y,z1*h],[x+b-R,y,z1*h],solid,c)
    }
    for(const f of [-1,1]){
      const foot=f*(.14+rand()*.085);
      cut(.015,.274,.056,.066,foot,f*.12,player?'b4b8b3':'171820');
      cut(.27,.49,.071,.11,.12*f,.094*f,shorts);
      cut(.42,.70,.041,.067,f*.32,off+f*.246,skin);
      cut(.63,.8,.065,.078,f*.28,off+f*.22,color);
      cut(.005,.05,.092,.055,foot,foot,'090a0c')
    }
    cut(.46,.75,.193,.276,0,off,color);cut(.75,.836,.276,.163,off,off,color);
    cut(.826,.89,.07,.123,off,off,skin);
    cut(.888,.976,.12,.112,off,off,player?'e45418':'191b20');
    cut(.974,1,.105,.065,off,off,player?'ee7027':'272a2b')
   }
 }
 if(portrait){
   solid=backdrop;
   const first=batches.length;
   mountBoard({paint,quad,box});
   for(const b of batches.slice(first))b.home=true;
   solid=structure
 }
 // In tour mode the field graphics and the score structure share the bowl's depth buffer.
 let surface,frame;
 if(tour){
   surface=batch(tour.pitch);surface.dynamic=true;
   plane(-48,-24,48,24,.045,surface,gl?1:12);
   const start=batches.length;
   frame=tour.install({paint,quad,box,batch});
   for(const b of batches.slice(start))b.stage=true
 }
 // The camera uses a shifted principal point so the same geometry can frame the copy.
 const project=(x,y,z=0)=>{const c=view,dx=x-c.x,dy=y-c.y,dz=z-c.z,l=dy*c.c-dx*c.s,D=c.d-l*c.ce-dz*c.se,k=c.f/Math.max(.3,D);
   return [c.u+(dx*c.c+dy*c.s)*k,c.v+(l*c.se-dz*c.ce)*k,k,D]};
 let view;
 function setupGL(){
   const prog=gl.createProgram();
   function shader(type,src){
     const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));
     gl.attachShader(prog,sh)
   }
   shader(gl.VERTEX_SHADER,`
   attribute vec3 pos, color;
   attribute vec2 tex;
   uniform vec4 origin,rot,scale,mist;
   uniform vec4 gantry;
   uniform vec2 dimension;
   varying vec2 uv;
   varying vec3 shade;
   varying float dist;
   void main(){
    vec3 p=pos-origin.xyz;
    if(gantry.w>0.){
      vec2 point=vec2(pos.x*dimension.x,-pos.y-gantry.z);
      p.xy=mat2(gantry.x,gantry.y,-gantry.y,gantry.x)*point-origin.xy;
      p.z=(pos.z-17.)*dimension.y+17.-origin.z;
    }
    float l=dot(p.xy,vec2(-rot.y,rot.x));
    float d=origin.w-l*rot.z-p.z*rot.w;
    vec2 q=vec2(dot(p.xy,rot.xy),l*rot.w-p.z*rot.z);
    gl_Position=vec4(q*scale.xy+scale.zw*d,d*mist.z-mist.w,d);
    uv=tex;shade=color;dist=d;
   }`);
   shader(gl.FRAGMENT_SHADER,`
   precision highp float;
   uniform sampler2D diffuse;
   uniform vec3 cue;
   uniform vec4 mist;
   varying vec2 uv;
   varying vec3 shade;
   varying float dist;
   void main(){
     if(cue.x>1.5){
      vec4 projected=texture2D(diffuse,uv);
      gl_FragColor=vec4(projected.rgb,projected.a*cue.y);
      return;
    }
    vec2 coords=uv;
     float edge=0.;
     if(cue.x>.5){
       // One angled wipe across the display as the announcer changes frames.
       float d=cue.y*1.40-(uv.x+.13*uv.y)-.135;
       coords.y=(uv.y+step(0.,d))*.5;
       edge=1.-smoothstep(.007,.032,abs(d));
     }
     if(cue.x<-.5)coords.x=fract(coords.x+cue.z);
     vec3 col=mix(texture2D(diffuse,coords,cue.x>.5?-.38:0.).rgb*shade,vec3(1.,.38,.1),edge);
     float haze=clamp((dist-mist.x)*.002,0.,.25);
     vec3 light=mix(col,vec3(.21,.265,.32),haze*mist.y);
     light=mix(light,vec3(.028,.04,.057),smoothstep(150.,380.,dist-mist.x));
     gl_FragColor=vec4(light,1.);
   }`);
   gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));
   gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
   const attr=['pos','tex','color'].map(name=>gl.getAttribLocation(prog,name)),uniform=name=>gl.getUniformLocation(prog,name);
   for(let a of attr)gl.enableVertexAttribArray(a);
   const angle=uniform('rot'),anchor=uniform('origin'),lens=uniform('scale'),mist=uniform('mist');
   const cue=uniform('cue'),gantry=uniform('gantry'),dimension=uniform('dimension');
   const max=gl.getParameter(gl.MAX_TEXTURE_SIZE),aniso=gl.getExtension('EXT_texture_filter_anisotropic');
   gl.clearColor(0,0,0,0);
   for(const b of batches){
     const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b.vertices),gl.STATIC_DRAW);
     b.count=b.vertices.length/8;b.vertices=null;b.buffer=buf;
     let image=b.image;
     const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
     if((image.width&(image.width-1))||(image.height&(image.height-1))||image.width>max){
       const pic=document.createElement('canvas');
       const pow=x=>Math.min(max,2**Math.round(Math.log2(x)));
       pic.width=pow(image.width);pic.height=pow(image.height);
       pic.getContext('2d').drawImage(image,0,0,pic.width,pic.height);image=pic
     }
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
     if(aniso&&b===field)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
     if(b.dynamic)gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
     else gl.generateMipmap(gl.TEXTURE_2D);
     b.tex=tex;b.image=null
   }
   // Let the depth test discard obscured parts of the grass and surrounding city.
   const order=[...batches.filter(b=>b!==field&&b!==base&&!b.stage&&b!==surface),field,base,
       ...batches.filter(b=>b.stage||b===surface)];
   let light=false;
   return function draw(v){
    view=v;
    if(v.pregame)loadBoard(v.compact);
    gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(angle,v.c,v.s,v.ce,v.se);gl.uniform4f(anchor,v.x,v.y,v.z,v.d);
    gl.uniform4f(lens,2*v.f/v.w,-2*v.f/v.h,v.u*2/v.w-1,1-v.v*2/v.h);
    const near=Math.max(1.35,v.d*.46-32),far=1160;
    gl.uniform4f(mist,v.d,Math.min(1.4,Math.max(.12,1.4-v.d*.0045)),(far+near)/(far-near),2*far*near/(far-near));
    if(light!==!!v.fast){
      light=!!v.fast;
      gl.bindTexture(gl.TEXTURE_2D,field.tex);
      if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,light?1:Math.min(4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,light?gl.LINEAR_MIPMAP_NEAREST:gl.LINEAR_MIPMAP_LINEAR)
    }
    for(let b of order){
      if(b===(v.pregame?fascia:ident))continue;
      if(tour){
        if(b.home&&v.score)continue;
        if(b.stage&&!(v.score?.height>0))continue;
        if(b===surface&&!(v.ink>.001))continue;
        if(b===frame){
          // The video structure replaces the bays behind it. Start a fresh depth pass
          // so a corner of the old upper deck cannot pierce the face of the screen.
          gl.clear(gl.DEPTH_BUFFER_BIT)
        }
        if(b.stage) {
          gl.uniform4f(gantry,v.score.c,v.score.s,v.score.radius,1);
          gl.uniform2f(dimension,v.score.width,v.score.height)
        }else gl.uniform4f(gantry,0,0,0,0);
        if((b===frame&&frame.version!==tour.version)||(b===surface&&surface.version!==tour.tick)){
          gl.bindTexture(gl.TEXTURE_2D,b.tex);
          gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,b===frame?tour.sign:tour.pitch);
          if(b===frame)gl.generateMipmap(gl.TEXTURE_2D);
          b.version=b===frame?tour.version:tour.tick
        }
      }
      const airing=v.pregame&&b===video,band=b===ident;
      const mat=b===video&&!airing?logoBoard:b;
      if(b===surface){
        gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform3f(cue,2,v.ink,0)
      }else gl.uniform3f(cue,airing?1:band?-1:0,v.program||0,v.ribbon||0);
      gl.bindBuffer(gl.ARRAY_BUFFER,b.buffer);gl.bindTexture(gl.TEXTURE_2D,mat.tex);
      gl.vertexAttribPointer(attr[0],3,gl.FLOAT,false,32,0);
      gl.vertexAttribPointer(attr[1],2,gl.FLOAT,false,32,12);
      gl.vertexAttribPointer(attr[2],3,gl.FLOAT,false,32,20);
      gl.drawArrays(gl.TRIANGLES,0,b.count);
      if(b===surface)gl.disable(gl.BLEND)
    }
   }
 }
 function setupCanvas(){
   // Keep the camera, boards and field on devices without GPU rendering.
   const g=canvas.getContext('2d');
   return function paint2D(v){
    view=v;const visible=[];if(v.pregame)loadBoard(v.compact);
    const ratio=canvas.width/v.w;
    g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,v.w,v.h);
    for(let q of quads){
      if(q[4].home&&v.score)continue;
      if(q[4].stage&&!(v.score?.height>0))continue;
      if(q[4]===surface&&!(v.ink>.001))continue;
      const points=q[4].stage?q.slice(0,4).map(([x,y,z])=>{
        const m=v.score;x*=m.width;y=-y-m.radius;return project(x*m.c-y*m.s,x*m.s+y*m.c,(z-17)*m.height+17)
      }):[project(...q[0]),project(...q[1]),project(...q[2]),project(...q[3])];
      if(points.some(p=>p[3]<.25)||points.every(p=>p[0]<0)||points.every(p=>p[1]<0)||points.every(p=>p[0]>v.w)||points.every(p=>p[1]>v.h))continue;
      visible.push([q,points,q[4]===base?2000:(q[4]===field?1000:0)+(points[0][3]+points[1][3]+points[2][3]+points[3][3])/4])
    }
    visible.sort((a,b)=>Number(!!a[0][4].stage)-Number(!!b[0][4].stage)||b[2]-a[2]);
    for(const [q,pts] of visible){
     const [a,b,c,d]=pts,m=q[4];
     if(m===solid||m===backdrop){
      g.fillStyle='#'+q[5];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.fill();continue
     }
     const s=q[6],t=q[7],U=q[8]-s,V=q[9]-t;
     for(let [p,r,j,flip] of [[a,b,d,false],[c,d,b,true]]){
      g.save();g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(r[0],r[1]);g.lineTo(j[0],j[1]);g.closePath();g.clip();
      g.transform(r[0]-p[0],r[1]-p[1],j[0]-p[0],j[1]-p[1],p[0],p[1]);
      if(flip){g.translate(1,1);g.scale(-1,-1)}
      if(m===surface)g.globalAlpha=v.ink;
      if(m===video&&v.pregame)g.drawImage(video.image,0,v.program<.5?0:1024,2048,1024,-s/U,-t/V,1/U,1/V);
      else g.drawImage(m===video?logoBoard.image:m===fascia&&v.pregame?ident.image:m.image,-s/U,-t/V,1/U,1/V);
      g.restore()
     }
    }
   }
 }
 // Drop render resolution only while flying on a slow device. Text and controls
 // stay at CSS resolution. A settled camera always gets a full-resolution draw.
 const paintFrame=gl?setupGL():setupCanvas();
 let budget=1450000,previous=0,slow=0,samples=0,stalls=0,checking=false;
 // Measure the time the browser needs to present frames, including delayed
 // graphics work. Do not infer speed from a platform or browser name.
 function sample(start){
    if(checking||samples>=12||document.hidden)return;
    checking=true;
    requestAnimationFrame(()=>{
       checking=false;
       if(document.hidden)return;
       const elapsed=performance.now()-start;
       if(elapsed>115)stalls++;
       samples++
    })
 }
 function draw(v){
   const now=performance.now(),delta=now-previous;
   if(v.moving&&previous&&delta<1250){
     slow=delta>39?slow+1:0;
     if(slow>=2){
       budget=Math.min(budget,delta>110?155000:delta>63?360000:740000);
       slow=0
     }
   }
   previous=v.moving?now:0;
   const ratio=Math.min(v.ratio||1,v.moving?Math.sqrt(budget/(v.w*v.h)):Infinity);
   v.fast=!!v.moving&&budget<1000000;
   const W=Math.round(v.w*ratio),H=Math.round(v.h*ratio);
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   paintFrame(v);sample(now)
 }
 return {draw,project,lights,get limited(){return !gl||budget<200000||stalls>=2}}
};
