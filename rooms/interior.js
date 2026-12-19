// Room coordinates in metres, +Y into the stand, +Z up. Entrance and interior
// use the same projection and depth buffer so seats occlude the rooms below.
window.furnish=[];
window.makeInterior=function(canvas,rooms){
 'use strict';
 const gl=canvas.getContext('webgl');
 const cache=new Map(),pi=Math.PI;
 const colors=new Map();
 const color=s=>{
   if(!colors.has(s)){
     let str=s.slice(1);
     if(str.length===3)str=str.split('').map(l=>l+l).join('');
     colors.set(s,[0,2,4].map(n=>parseInt(str.substr(n,2),16)/255))
   }
   return colors.get(s)
 };
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const unit=v=>{const l=Math.hypot(...v)||1;return v.map(n=>n/l)};
 const diff=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
 const glow=tint=>({tint});
 const pot=n=>!(n&(n-1));
 let program,position,uv,rgb,eye,rotation,lens,near,ink;
 if(gl){
    program=gl.createProgram();
    function stage(type,src){
      const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);gl.deleteShader(shader)
    }
    stage(gl.VERTEX_SHADER,`
      attribute vec3 pos,color;
      attribute vec2 tex;
      uniform vec3 origin;
      uniform vec4 rot,scale;
      uniform float clip;
      varying vec2 coords;
      varying vec3 shade;
      void main(){
        vec3 p=pos-origin;
        float along=dot(p.xy,rot.yx);
        float D=along*rot.z-p.z*rot.w;
        vec2 q=vec2(dot(p.xy,vec2(rot.x,-rot.y)),along*rot.w+p.z*rot.z);
        gl_Position=vec4(q*scale.xy+scale.zw*D,(D*(1160.+clip)-2320.*clip)/(1160.-clip),D);
        coords=tex;
        shade=color;
      }`);
    stage(gl.FRAGMENT_SHADER,`
      precision mediump float;
      varying vec2 coords;
      varying vec3 shade;
      uniform sampler2D image;
      uniform bool mapped;
      void main(){
        vec4 paint=vec4(shade,1.);
        if(mapped){
          paint*=texture2D(image,coords);
          if(paint.a<.012)discard;
        }
        gl_FragColor=paint;
      }`);
    gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    [position,uv,rgb]=['pos','tex','color'].map(k=>gl.getAttribLocation(program,k));
    [eye,rotation,lens,near,ink]=['origin','rot','scale','clip','mapped'].map(k=>gl.getUniformLocation(program,k))
 }
 function room(i){
   const layers=[],solids={data:[]};
   function texture(w,h,paint,dynamic){
     const img=document.createElement('canvas');img.width=w;img.height=h;
     const g=img.getContext('2d');
     const update=t=>{g.clearRect(0,0,w,h);g.save();paint(g,w,h,t);g.restore()};
     update(0);
     const layer={img,update:dynamic?update:null,frame:0,data:[]};
     layers.push(layer);return layer
   }
   const tex=(w,h,fn)=>texture(w,h,fn,false),live=(w,h,fn)=>texture(w,h,fn,true);
   const soft=tex(128,128,g=>{
     const grad=g.createRadialGradient(64,64,0,64,64,64);
     grad.addColorStop(0,'#03050b');grad.addColorStop(.46,'#03050baf');grad.addColorStop(1,'#03050b00');
     g.fillStyle=grad;g.fillRect(0,0,128,128)
   });
   function quad(a,b,c,d,mat,brightness=1){
     let buffer,r,g,bz;
     if(mat.img){
       buffer=mat.data;
       r=g=bz=brightness
     }else{
       buffer=solids.data;
       let intensity=1;
       if(!mat.tint){
         let [nx,ny,nz]=unit(cross(diff(b,a),diff(d,a)));
         if(ny>0){nx=-nx;ny=-ny;nz=-nz}
         const x=(a[0]+c[0])*.5,y=(a[1]+c[1])*.5,z=(a[2]+c[2])*.5;
         const side=Math.abs(nx),up=Math.abs(nz);
         // Skylights, softer reflected light at floor level and in corners.
         intensity=.80+.23*up-.19*side-.084*nx+.075*Math.cos(2.3*x+.6*y)+.04*Math.cos(y*2);
         if(y>=-4.5)intensity*=1-.18*Math.exp(-3.8*Math.max(0,z))-.1*Math.exp(-3.6*(5-Math.abs(x)));
         intensity*=brightness
       }
       const col=color(mat.tint||mat);
       r=col[0]*intensity;g=col[1]*intensity;bz=col[2]*intensity
     }
     buffer.push(a[0],a[1],a[2],0,0,r,g,bz,b[0],b[1],b[2],1,0,r,g,bz,c[0],c[1],c[2],1,1,r,g,bz,
                 a[0],a[1],a[2],0,0,r,g,bz,c[0],c[1],c[2],1,1,r,g,bz,d[0],d[1],d[2],0,1,r,g,bz)
   }
   const front=(x,y,z,X,Z,m)=>quad([x,y,Z],[X,y,Z],[X,y,z],[x,y,z],m);
   const flat=(x,y,X,Y,z,m,b)=>quad([x,Y,z],[X,Y,z],[X,y,z],[x,y,z],m,b);
   function box(x,y,z,X,Y,Z,m){
     if(x>X)[x,X]=[X,x];if(y>Y)[y,Y]=[Y,y];if(z>Z)[z,Z]=[Z,z];
     front(x,y,z,X,Z,m);front(x,Y,z,X,Z,m);
     for(const a of [x,X])quad([a,y,Z],[a,Y,Z],[a,Y,z],[a,y,z],m,a===x?.86:1.07);
     flat(x,y,X,Y,Z,m);flat(x,y,X,Y,z,m,.55)
   }
   function rod(a,b,r,m,n=12){
     const v=unit(diff(b,a)),u=unit(cross(v,Math.abs(v[2])>.93?[0,1,0]:[0,0,1])),w=cross(v,u);
     let p,q;
     for(let j=0;j<=n;j++){
       const t=j*2*pi/n,l=r*Math.cos(t),h=r*Math.sin(t),delta=u.map((s,k)=>l*s+h*w[k]);
       const P=a.map((s,k)=>s+delta[k]),Q=b.map((s,k)=>s+delta[k]);
       if(j){quad(p,P,Q,q,m);quad(a,P,p,p,m);quad(b,q,Q,Q,m)}
       p=P;q=Q
     }
   }
   function ball(x,y,z,rx,ry,rz,m,n=16){
     const k=Math.ceil(n/2);
     let prev;
     for(let j=0;j<=k;j++){
       const t=pi*j/k,r=Math.sin(t),layer=[];
       for(let l=0;l<=n;l++){
         const a=l*2*pi/n;
         layer.push([x+rx*Math.cos(a)*r,y+ry*Math.sin(a)*r,z+rz*Math.cos(t)]);
         if(j&&l)quad(prev[l-1],prev[l],layer[l],layer[l-1],m,.85+.25*Math.cos(t))
       }
       prev=layer
     }
   }
   function shadow(x,y,z,rx,ry,opacity=.52){
     // Encode opacity in an alternate texture to keep the material batches small.
     const index=Math.round(opacity*5);
     if(!shadow.mats[index])shadow.mats[index]=tex(128,128,g=>{g.globalAlpha=index/5;g.drawImage(soft.img,0,0)});
     flat(x-rx,y-ry,x+rx,y+ry,z+.003,shadow.mats[index])
   }
   shadow.mats=[];
   const R={box,quad,front,glow,rod,ball,shadow,tex,live,flat,
     shell:settings=>shell(R,settings)};
   if(i==='hall')concourse(R);
   else if(i==='ends')endWalls(R);
   else if(i==='entry')passage(R);
   else if(typeof i==='string'){
     const n=+i.slice(1);
     facade(R,n,rooms[n].room,true)
   }
   else{
     facade(R,i,rooms[i].room);
     window.furnish[i](R)
   }
   const batches=[solids,...layers].filter(l=>l.data.length);
   if(gl)for(const l of batches){
     l.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,l.buffer);
     gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(l.data),gl.STATIC_DRAW);l.count=l.data.length/8;l.data=null;
     if(!l.img)continue;
     l.texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,l.texture);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,l.img);
     const mip=pot(l.img.width)&&pot(l.img.height)&&!l.update;
     for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
     if(mip)gl.generateMipmap(gl.TEXTURE_2D);
     if(!l.update)l.img=null
   }
   return batches
 }
 function free(key){
    if(gl)for(const b of cache.get(key)){gl.deleteBuffer(b.buffer);if(b.texture)gl.deleteTexture(b.texture)}
    cache.delete(key)
 }
 function get(i){
   if(!cache.has(i))cache.set(i,room(i));
   return cache.get(i)
 }
 function prepare(...active){
   for(const key of cache.keys())if(typeof key==='number'&&!active.includes(key))free(key);
   for(const key of ['hall','entry','ends',...active])get(key);
   for(const i of active)for(const [j] of rooms[i].neighbors)get('d'+j)
 }
 function update(l,t){
    if(!l.update||Math.floor(t*24)===l.frame)return;
    l.frame=Math.floor(t*24);l.update(t);
    if(gl)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,l.img)
 }
 function draw(v,active,over=false){
    const visible=[];
    if(v.y<-11.2)visible.push(['entry',v.access,0]);
    if(v.y<-4.2){
      visible.push(['hall',0,0]);
      if(active.length===1){
        visible.push(['ends',v.access,0]);
        for(const [j,x] of rooms[active[0][0]].neighbors){
          visible.push(['d'+j,x,0])
        }
      }
    }
    visible.push(...active);
    if(!over){
      const W=Math.round(v.w*v.ratio),H=Math.round(v.h*v.ratio);
      if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
    }
    if(!gl)return paint2d(v,visible,over);
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
    if(!over){gl.clearColor(.032,.045,.067,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
    gl.uniform4f(rotation,v.c,v.s,v.ce,v.se);
    gl.uniform4f(lens,2*v.f/v.w,2*v.f/v.h,v.u*2/v.w-1,1-v.v*2/v.h);
    gl.uniform1f(near,v.near);
    for(const k of [position,uv,rgb])gl.enableVertexAttribArray(k);
    gl.bindTexture(gl.TEXTURE_2D,get('hall').find(b=>b.texture).texture);
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    for(const [key,offset,t] of visible){
      gl.uniform3f(eye,v.x-offset,v.y,v.z);
      gl.disable(gl.BLEND);
      for(const l of get(key)){
        gl.uniform1i(ink,l.texture?1:0);
        if(l.texture){
          gl.enable(gl.BLEND);
          gl.bindTexture(gl.TEXTURE_2D,l.texture);update(l,t)
        }
        gl.bindBuffer(gl.ARRAY_BUFFER,l.buffer);
        gl.vertexAttribPointer(position,3,gl.FLOAT,false,32,0);
        gl.vertexAttribPointer(uv,2,gl.FLOAT,false,32,12);
        gl.vertexAttribPointer(rgb,3,gl.FLOAT,false,32,20);
        gl.drawArrays(gl.TRIANGLES,0,l.count)
      }
    }
    gl.disable(gl.BLEND)
 }
 function dispose(){
    for(const k of cache.keys())free(k);
    if(gl)gl.deleteProgram(program)
 }
 return {draw,prepare,dispose};

 function material(g,w,h,c,style){
    g.fillStyle=c;g.fillRect(0,0,w,h);
    let seed=148;
    const pick=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    const oak=style==='oak',tile=style==='tile',wall=style==='wall';
    const cols=oak?38:tile?13:wall?5:9,rows=oak?4:tile?12:wall?1:8;
    if(style!=='carpet')for(let x=0;x<cols;x++){
      const offset=oak?pick():0;
      for(let r=-1;r<rows;r++){
        const a=x*w/cols,b=(r+offset)*h/rows;
        g.fillStyle=pick()<.5?'#0000000b':'#ffffff08';g.fillRect(a,b,w/cols,h/rows);
        g.fillStyle=oak?'#1b120d58':'#03091645';g.fillRect(a,b,1.3,h/rows);g.fillRect(a,b,w/cols,1.6);
        g.fillStyle='#ffffff1c';g.fillRect(a+1.3,b,1,h/rows)
      }
    }
    for(let j=0;j<13900;j++){
      g.fillStyle=pick()<.5?'#0404051c':'#f2f2fe12';
      g.fillRect(pick()*w,pick()*h,1,oak?pick()*54+2:1.65)
    }
    const grad=g.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,'#07061090');grad.addColorStop(.14,'#0b10201c');grad.addColorStop(.63,'#0d031411');grad.addColorStop(1,'#05071990');
    g.fillStyle=grad;g.fillRect(0,0,w,h);
    for(const x of [.19,.5,.81]){
      const y=h*(wall?.22:.5),r=w*.29;
      const l=g.createRadialGradient(w*x,y,0,w*x,y,r);
      l.addColorStop(0,wall?'#fff6de33':'#ffeee812');l.addColorStop(1,'#d5edff00');
      g.fillStyle=l;g.fillRect(0,0,w,h)
    }
    const vignette=g.createLinearGradient(0,0,w,0);
    for(const [n,c] of [[0,'#06081285'],[.11,'#08071300'],[.89,'#07071100'],[1,'#0406118f']])vignette.addColorStop(n,c);
    g.fillStyle=vignette;g.fillRect(0,0,w,h)
 }
 function shell(R,{wall='#444955',floor='#535963',ceiling='#181d22',trim='#131820',lamps=true,pattern='rubber'}={}){
    const {box,quad,flat,front,tex}=R;
    const covering=tex(1024,512,(g,w,h)=>material(g,w,h,wall,'wall'));
    front(-5,4.5,0,5,4.2,covering);
    flat(-5,-4.51,5,4.5,0,tex(1024,1024,(g,w,h)=>material(g,w,h,floor,pattern)));
    flat(-5,-4.51,5,4.5,4.2,tex(512,512,(g,w,h)=>material(g,w,h,ceiling,'panel')));
    for(const s of [-1,1]){
      const x=5*s;
      quad([x,-4.51,4.2],[x,4.5,4.2],[x,4.5,0],[x,-4.51,0],covering,.8);
      box(x,-4.5,0,x-s*.045,4.5,.124,trim);
      box(x,-4.5,4.12,x-s*.077,4.5,4.2,trim)
    }
    box(-5,4.45,0,5,4.5,.124,trim);box(-5,4.44,4.12,5,4.5,4.2,trim);
    if(lamps)for(const x of [-3.23,0,3.23])for(const y of [-2,1,3.3]){
      box(x-.86,y-.156,4.124,x+.86,y+.156,4.199,trim);
      box(x-.796,y-.109,4.106,x+.796,y+.109,4.124,glow('#fffbee'))
    }
 }
 function passage({box,quad,flat,rod,tex}){
   // This part mates with the opening in the sideline retaining wall at y = -36.
   const concrete=tex(512,256,(g,w,h)=>material(g,w,h,'#606873','wall'));
   const surface=tex(512,512,(g,w,h)=>material(g,w,h,'#343b49','rubber'));
   flat(-3.2,-18,3.2,-11.5,.024,surface);
   flat(-3.2,-18,3.2,-11.5,4.2,'#1c242f');
   for(const s of [-1,1]){
     const x=3.2*s;
     quad([x,-18,4.2],[x,-11.5,4.2],[x,-11.5,0],[x,-18,0],concrete);
     box(x,-18,0,x-.05*s,-11.5,1.04,'#1e252f');
     for(const [z,z2,m] of [[1.06,1.17,'#fc632a'],[1.2,1.44,'#fb5813'],[1.49,1.52,'#e5ebf0']])box(x,-18,z,x-.064*s,-11.5,z2,m);
     for(const z of [.72,.84])rod([x-s*.17,-17.8,z],[x-s*.17,-11.58,z],.056,'#9aa5b4');
     for(let y=-17.74;y<-11.5;y+=1.56)box(x-.16*s,y,.66,x,y+.07,.83,'#4e5967');
     flat(x*.71,-18,x*.738,-11.5,.038,glow('#fa5414'));
     flat(x*.685,-18,x*.695,-11.5,.038,'#ffffff');
     for(const r of [1.4,1.56,1.71])rod([s*r,-18,3.98],[s*r,-11.5,3.98],.056,'#778391')
   }
   for(let y=-17.85;y<-11.5;y+=2.1){
     box(-3.19,y,3.84,3.19,y+.13,4.2,'#29313e');
     for(const s of [-1,1]){
       box(s*2.99,y,.02,s*3.2,y+.13,4.12,'#2c343f');
       box(s*3,y-.004,.72,s*3.17,y,1.8,glow('#ff6a23'))
     }
     box(-1.12,y-.13,3.74,1.12,y+.31,3.86,'#101822');
     box(-1.06,y-.11,3.69,1.06,y+.29,3.74,glow('#e1faff'));
     for(const s of [-1,1])quad([0,y+.23,.045],[s*.48,y-.03,.045],[s*.48,y-.15,.045],[0,y+.11,.045],'#eee9de')
   }
 }
 function concourse({box,quad,front,flat,rod,tex}){
    const stone=tex(512,512,(g,w,h)=>material(g,w,h,'#575b62','concrete'));
    for(let j=-4;j<=4;j++){
      const x=j*10.8;
      flat(x-5.4,-11.5,x+5.4,-4.5,.019,stone);
      flat(x-5.4,-11.5,x+5.4,-4.5,4.2,'#31353a');
      // A continuous run of pipes and light trays along the concourse.
      for(const y of [-10.8,-6.8,-5.9]){
        box(x-5.4,y,3.93,x+5.4,y+.18,4.2,'#19222b');
        box(x-5.4,y,3.9,x+5.4,y+.18,3.933,glow(y===-5.9?'#ff5a17':'#d0ecff'))
      }
      for(const s of [-1,1]){
        box(x+5.13*s,-5.08,0,x+5.4*s,-4.5,4.2,'#212b36');
        box(x+5.17*s,-5.12,.18,x+5.22*s,-5.062,3.86,glow('#ff7e3b'));
        for(let k=0;k<4;k++)box(x+(5.249+k*.043)*s,-5.099,0,x+(5.27+k*.043)*s,-5.079,4.15,'#515861')
      }
      for(let k=-2;k<=2;k++){
        box(x+2*k-.79,-7.91,3.88,x+2*k+.79,-7.53,4.2,'#272f3c');
        box(x+2*k-.7,-7.87,3.83,x+2*k+.7,-7.56,3.88,glow('#fff8ed'))
      }
      for(const y of [-9.86,-9.65])flat(x-5.4,y,x+5.4,y+.09,.023,'#fa540c')
    }
 }
 function endWalls({tex,box,quad}){
   // Service doors at either end of each wing close the view down the corridor.
   const end=tex(512,256,(g,w,h)=>{
     material(g,w,h,'#444d58','wall');
     g.fillStyle='#121923';g.fillRect(176,86,160,170);
     for(const x of [182,258]){
       g.fillStyle='#313d47';g.fillRect(x,91,72,165);
       g.fillStyle='#19222e';g.fillRect(x+9,104,54,54);
       g.fillStyle='#babfc0';g.fillRect(x+7,175,58,7)
     }
     g.fillStyle='#0d8b6b';g.fillRect(222,41,68,28);
     g.fillStyle='#eaffef';g.font='700 21px Space';g.textAlign='center';g.fillText('EXIT',256,63);
     for(const x of [0,336]){g.fillStyle='#ff571d';g.fillRect(x,198,176,12)}
   });
   for(const sign of [-1,1]){
     const x=sign*26.96,a=sign<0?-11.5:-4.5,b=sign<0?-4.5:-11.5;
     quad([x,a,4.2],[x,b,4.2],[x,b,0],[x,a,0],end);
     box(x-sign*.22,-11.5,3.76,x,-4.5,4.19,'#1e2431')
   }
 }
 function facade({box,front,flat,tex,quad},i,name,closed=false){
    const num=String(i+1).padStart(2,'0');
    const panel=tex(512,512,(g,w,h)=>material(g,w,h,'#414754','wall'));
    const number=tex(256,256,(g,w,h)=>{
      g.fillStyle='#f9f4e9';g.font='400 208px Lineup';g.textAlign='center';g.fillText(num,w/2,h-36)
    });
    const sign=tex(1024,128,(g,w,h)=>{
      g.fillStyle='#131a22';g.fillRect(0,0,w,h);
      g.fillStyle='#ffc3a7';g.fillRect(0,0,10,h);g.fillRect(w-10,0,10,h);
      g.fillStyle='#fff9f1';g.textAlign='center';g.font='400 86px Lineup';g.letterSpacing='5px';
      g.fillText(name.toUpperCase(),w/2,102,w-90)
    });
    if(closed){
      for(const side of [-1,1]){
        const x=.805*side;
        box(x-.8,-4.62,.016,x+.8,-4.47,2.93,'#212c38');
        box(x-.789,-4.637,.215,x+.789,-4.619,2.84,'#3c4651');
        box(x-.64,-4.65,1.43,x+.64,-4.63,2.44,'#1a212f');
        for(let l=0;l<7;l++)front(x-.632,-4.658,1.47+l*.136,x+.632,1.506+l*.136,'#3f4e5a');
        box(.13*side,-4.732,.86,.185*side,-4.64,1.283,'#aeb9c1');
        box(x-.78,-4.655,.02,x+.78,-4.618,.21,'#697483')
      }
    }
    for(const s of [-1,1]){
      const x=s*1.64,X=s*5.4;
      front(x,-4.52,0,X,4.2,panel);
      box(x,-4.71,0,x+s*.16,-4.3,3.11,'#101721');
      box(x-s*.009,-4.73,0,x+s*.032,-4.696,2.95,closed?'#5b6168':glow('#e8e5d8'));
      box(x+s*.16,-4.63,.05,X,-4.5,.23,'#191f28');
      box(x+s*.17,-4.64,.68,X,-4.51,.88,'#e34b13');
      box(x+s*.17,-4.64,.9,X,-4.51,.94,'#ebe8da');
      front(s*3.27-.91,-4.55,1.18,s*3.27+.91,3,number);
      flat(x,-8.5,x+s*.1,-4.7,.029,'#ff5a17');
      for(let j=0;j<3;j++){
        const a=x+s*(.3+j*.33);
        quad([a,-5.11,.034],[a+s*.19,-5.11,.034],[a+s*.44,-5.7,.034],[a+s*.25,-5.7,.034],'#b6b2a9')
      }
    }
    box(-5.4,-4.59,2.96,5.4,-4.5,4.2,'#263140');
    box(-3.12,-4.81,3,3.12,-4.55,3.82,'#0c131e');
    front(-3.03,-4.827,3.038,3.03,3.78,sign);
    box(-1.69,-4.72,2.91,1.69,-4.5,2.98,closed?'#55606a':glow('#ff6428'));
    flat(-1.62,-4.77,1.62,-4.37,.028,'#737b86')
 }

 // CPU fallback keeps doors and page links usable without WebGL.
 function paint2d(v,visible,over){
   const g=canvas.getContext('2d'),s=canvas.width/v.w,quads=[];
   g.save();g.setTransform(s,0,0,s,0,0);
   if(!over){g.fillStyle='#121721';g.fillRect(0,0,v.w,v.h)}
   for(const [key,dx,t] of visible){
     const proj=(arr,i)=>{
       const x=arr[i]+dx-v.x,y=arr[i+1]-v.y,z=arr[i+2]-v.z,d=x*v.s+y*v.c,D=d*v.ce-z*v.se,k=v.f/Math.max(.04,D);
       return [v.u+(x*v.c-y*v.s)*k,v.v-(d*v.se+z*v.ce)*k,D]
     };
     if(over&&key==='entry'){
       const x=proj([-3.18,-18,4.2],0),y=proj([3.18,-18,0],0);
       g.beginPath();g.rect(x[0],x[1],y[0]-x[0],y[1]-x[1]);g.clip()
     }
     for(const l of get(key)){
       update(l,t);
       const a=l.data;
       for(let n=0;n<a.length;n+=48){
         const p=[proj(a,n),proj(a,n+8),proj(a,n+16),proj(a,n+40)];
         if(p.every(c=>c[2]<.04)||p.every(c=>c[0]<0)||p.every(c=>c[0]>v.w)||p.every(c=>c[1]<0)||p.every(c=>c[1]>v.h))continue;
         const depth=p.reduce((z,c)=>z+c[2],0)/4;
         const col=l.img?null:'rgb('+[5,6,7].map(j=>Math.round(a[n+j]*255)).join(',')+')';
         quads.push([depth,p,l.img,col])
       }
     }
   }
   quads.sort((a,b)=>b[0]-a[0]);
   for(const [,p,img,col] of quads){
     const [a,b,c,d]=p;
     if(!img){
       g.fillStyle=col;g.beginPath();for(const t of p)g.lineTo(t[0],t[1]);g.closePath();g.fill();continue
     }
     for(const [A,B,C,flip] of [[a,b,d,false],[c,d,b,true]]){
       g.save();g.beginPath();for(const q of [A,B,C])g.lineTo(q[0],q[1]);g.closePath();g.clip();
       g.transform(B[0]-A[0],B[1]-A[1],C[0]-A[0],C[1]-A[1],A[0],A[1]);
       if(flip){g.translate(1,1);g.scale(-1,-1)}
       g.drawImage(img,0,0,1,1);g.restore()
     }
   }
   g.restore()
 }
};
