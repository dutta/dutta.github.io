// Treatment bay 07. All dimensions, including the lamp pivots and bed lift, are in metres.
window.furnish[6]=function(R){
 R.shell({wall:'#97babd',floor:'#8b9eaa',ceiling:'#c2d7d7',trim:'#274555',accent:'#7fe3d8',pattern:'tile',lamps:true});
 const {box,front,quad,rod,ball,shadow,tex,live,glow}=R;
 const navy='#143343',deep='#0c2230',teal='#146871',mint='#8adfd4',mist='#deeeea',
   ice='#eefaf8',steel='#8ba4b0',chrome='#c1d4db',ink='#15272e',orange='#fa602b',black='#11232c',
   lamp=glow('#f1ffff'),signal=glow('#6dffd7');
 const tau=Math.PI*2;
 const pipe=(pts,r,c,n=8)=>pts.slice(1).forEach((p,i)=>rod(pts[i],p,r,c,n));
 function cord(x,y,z,length,d,c){
   const points=[];
   for(let i=0;i<=70;i++){
     const t=i/70,ang=i*1.001;
     points.push([x+Math.cos(ang)*.016+t*d,y+Math.sin(ang)*.011,z-length*Math.sin(Math.PI*t)])
   }
   pipe(points,.006,c,5)
 }
 function cross(g,x,y,r,c){
   g.fillStyle=c;g.fillRect(x-r,y-r*.34,r*2,r*.68);g.fillRect(x-r*.34,y-r,r*.68,2*r)
 }
 function roller(x,y,z=.091){
   rod([x,y,z],[x,y,z+.085],.023,steel);
   box(x-.085,y-.041,z+.01,x+.038,y+.041,z+.051,chrome);
   rod([x-.048,y-.032,z-.033],[x-.048,y+.032,z-.033],.057,black,14);
   rod([x-.048,y-.036,z-.033],[x-.048,y+.036,z-.033],.025,steel);
   shadow(x-.04,y,0,.14,.09,.65)
 }
 // Wall of the recessed bay. A very slightly bent cove reflects cold light along the sides.
 const cove=tex(128,256,(g,w,h)=>{
   const grad=g.createLinearGradient(0,0,w,0);
   grad.addColorStop(0,'#6eefe9');grad.addColorStop(.15,'#3a9299');grad.addColorStop(.5,'#245460');grad.addColorStop(1,'#1d424c');
   g.fillStyle=grad;g.fillRect(0,0,w,h)
 });
 box(-2.53,4.32,.06,2.53,4.495,4.2,navy);
 for(let i=-1;i<=1;i++){
   box(i*1.436-.708,4.245,.19,i*1.436+.708,4.32,4.16,'#265160');
 }
 for(let s of [-1,1]){
   const x=2.156*s;
   quad([x,4.26,4.13],[x+.34*s,4.26,4.13],[x+.34*s,4.26,.16],[x,4.26,.16],cove);
   box(x-.016,4.20,.13,x+.016,4.26,4.15,signal);
   for(let k=0;k<4;k++)box(s*(2.53+k*.047),4.29,.06,s*(2.557+k*.047),4.48,4.1,navy);
 }
 const sign=tex(1536,252,(g,w,h)=>{
   const grad=g.createLinearGradient(0,0,0,h);
   grad.addColorStop(0,'#154250');grad.addColorStop(1,'#082733');
   g.fillStyle=grad;g.fillRect(0,0,w,h);
   cross(g,131,126,89,'#8cfbe3');
   g.textAlign='center';g.textBaseline='middle';
   g.fillStyle='#f4fffd';g.font='400 154px Lineup';g.letterSpacing='4px';
   g.fillText('SPORTS MEDICINE',749,133,955);
   g.fillStyle='#64949a';g.fillRect(1282,51,4,150);
   g.fillStyle='#ff804c';g.font='400 130px Lineup';g.fillText('07',1403,137);
 });
 box(-2.086,4.084,3.036,2.084,4.255,3.762,deep);
 front(-2.05,4.08,3.075,2.05,3.75,sign);
 box(-1.92,4.105,3.009,1.92,4.16,3.034,glow('#c7fff4'));
 box(-2.1,4.064,1.114,2.1,4.238,1.435,'#607c87');
 box(-2.095,4.03,1.16,2.095,4.064,1.398,ice);
 for(let x of [-1.88,-1.61,-1.34,-.94,-.69,.69,.94,1.34,1.61,1.88]){
   box(x-.088,4.011,1.193,x+.088,4.035,1.361,steel);
   box(x-.079,3.997,1.2,x+.079,4.01,1.35,mist);
   if(Math.abs(x)>1.4){
     for(let a of [-1,1])box(x+.02*a-.007,3.988,1.26,x+.02*a+.007,3.996,1.303,deep)
   }else{
     rod([x,3.995,1.276],[x,3.96,1.276],.058,x<0?orange:teal);
     rod([x,3.96,1.276],[x,3.951,1.276],.032,deep)
   }
 }
 // Animated telemetry is illustrative. No patient records or mocked risk scores.
 const vitals=live(1024,512,(g,w,h,t)=>{
   g.fillStyle='#03141e';g.fillRect(0,0,w,h);
   g.fillStyle='#123341';g.fillRect(0,0,w,66);
   cross(g,36,33,15,'#92e7d8');
   g.fillStyle='#f1fcff';g.font='700 33px Space';g.fillText('ICU',68,45);
   g.fillStyle='#a9cad7';g.font='400 25px monospace';g.fillText('PHYSIONET   /   2012',174,42);
   g.fillStyle='#91e9d4';g.textAlign='right';g.fillText('SIMULATION',w-32,42);
   g.textAlign='left';g.strokeStyle='#113540';g.lineWidth=1.6;g.beginPath();
   for(let x=26;x<778;x+=25){g.moveTo(x,83);g.lineTo(x,494)}
   for(let y=91;y<495;y+=25){g.moveTo(23,y);g.lineTo(771,y)}
   g.stroke();
   const peak=(x,a,b)=>Math.exp(-(((x-a)/b)**2));
   const colors=['#69ffb8','#56dafa','#ffb26a'];
   for(let j=0;j<3;j++){
     const c=colors[j],y=159+j*133;
     g.font='700 23px Space';g.fillStyle=c;g.fillText(['ECG','PLETH','RESP'][j],28,y-40);
     g.beginPath();g.lineWidth=4.2;g.strokeStyle=c;g.lineJoin='round';
     for(let x=0;x<740;x++){
       const u=(x/177-t*.94+1e4)%1;
       const a=j===0?.14*peak(u,.16,.045)-.15*peak(u,.298,.019)+1.04*peak(u,.328,.014)-.41*peak(u,.358,.021)+.27*peak(u,.57,.084):
       j===1?.93*peak(u,.46,.099)+.38*peak(u,.66,.1)+.21*peak(u,.56,.17)-.37:
       .67*Math.sin((x/489-t*.34)*tau)+.13*Math.sin((x/489-t*.34)*tau*2);
       g.lineTo(26+x,y-54*a-1.3*Math.sin(x*.053+t))
     }
     g.shadowBlur=7;g.shadowColor=c;g.stroke();g.shadowBlur=0
   }
   g.fillStyle='#274956';g.fillRect(786,82,2,409);
   g.textAlign='center';g.fillStyle='#e5fffc';g.font='400 81px Lineup';g.fillText('48 h',904,175);
   g.font='700 22px Space';g.fillStyle='#97b9c5';g.fillText('INPUT WINDOW',904,215);
   // A quorum of neural networks converges to a single vote.
   const nodes=[3,5,3,1].map((n,i)=>Array.from({length:n},(_,j)=>[821+54*i,349+43*(j-(n-1)*.5)]));
   nodes.forEach((arr,i)=>arr.forEach(([x,y])=>{
     if(i)for(const [xx,yy] of nodes[i-1]){g.beginPath();g.moveTo(xx,yy);g.lineTo(x,y);g.strokeStyle='#346b79';g.lineWidth=2;g.stroke()}
   }));
   nodes.forEach((arr,i)=>arr.forEach(([x,y],k)=>{
     const a=.5+.5*Math.cos(t*3-i*1.5+k*.2);
     g.fillStyle=i===3?'#ff9659':a>.64?'#93ffe2':'#39918f';
     g.beginPath();g.arc(x,y,6+a*3,0,tau);g.fill()
   }));
   g.font='700 23px Space';g.fillStyle='#b5dedf';g.fillText('QUORUM',904,481)
 });
 box(-.156,3.70,1.16,.156,4.25,2.39,steel);
 box(-1.126,3.684,1.49,1.126,3.86,2.727,'#384b54');
 box(-1.115,3.638,1.51,1.115,3.693,2.719,ink);
 front(-1.064,3.632,1.589,1.064,2.653,vitals);
 box(.947,3.62,1.539,1.019,3.638,1.552,signal);
 for(let x of [-.96,-.9,-.84])box(x,3.62,1.538,x+.03,3.638,1.55,steel);
 // Tool docks with spring cords.
 for(let s of [-1,1]){
   const x=s*1.62;
   box(x-.255,4.05,1.67,x+.255,4.235,2.507,deep);
   box(x-.24,4.01,1.701,x+.24,4.05,2.475,mist);
   box(x-.24,3.984,2.34,x+.24,4.01,2.47,teal);
   if(s<0){
     for(let k of [-1,1]){
       const p=x+k*.12;
       rod([p,3.933,1.819],[p,3.933,2.119],.043,ink);
       ball(p,3.932,2.164,.074,.079,.079,navy);
       rod([p,3.86,2.164],[p,3.842,2.164],.037,steel);
       cord(p,3.944,1.83,.342,k*.091,black)
     }
   }else{
     rod([x,4.018,2.123],[x,3.917,2.123],.172,navy,24);
     rod([x,3.912,2.123],[x,3.902,2.123],.154,ice,24);
     for(let j=0;j<11;j++){
       const a=2.51+j*.44;
       rod([x+.125*Math.cos(a),3.896,2.123+.125*Math.sin(a)],[x+.145*Math.cos(a),3.896,2.123+.145*Math.sin(a)],.006,navy,6);
     }
     rod([x,3.89,2.123],[x-.092,3.89,2.183],.009,orange);
     box(x-.166,3.96,1.776,x+.166,4.01,1.921,ink);
     cord(x+.08,3.96,1.801,.345,-.11,deep)
   }
 }
 // Built-in cabinets, storage and hand-wash station.
 function bottle(x,y,z,h,base,cap){
   const r=h*.21;
   rod([x,y,z],[x,y,z+h*.76],r,base);
   rod([x,y,z+h*.24],[x,y,z+h*.62],r+.002,ice);
   ball(x,y,z+h*.76,r,r,.076*h,base,10);
   rod([x,y,z+h*.8],[x,y,z+h],r*.55,cap)
 }
 function drawers(x,y,z,width,height,n,color){
   box(x-width*.5,y+.015,z,x+width*.5,y+.58,z+height,navy);
   for(let i=0;i<n;i++){
     const a=z+i*height/n,b=z+(i+1)*height/n;
     box(x-width*.5+.012,y-.03,a+.012,x+width*.5-.012,y+.02,b-.008,color);
     box(x-width*.18,y-.065,b-.08,x+width*.18,y-.029,b-.053,steel)
   }
 }
 for(let s of [-1,1]){
   const x=s*3.80;
   box(x-1.12,3.77,0,x+1.12,4.48,.143,deep);
   for(let i=-1;i<=1;i++)drawers(x+i*.74,3.706,.143,.74,.782,i===-1?3:1,'#c5e1e1');
   box(x-1.138,3.632,.926,x+1.138,4.49,.986,ice);
   box(x-1.112,4.428,.986,x+1.112,4.492,1.16,steel);
   for(let k of [-1,1]){
     box(x+k*.542-.529,3.967,1.902,x+k*.542+.529,4.48,2.842,navy);
     if(s>0){
       box(x+k*.542-.514,3.916,1.916,x+k*.542+.514,3.968,2.826,'#d2e9e7');
       box(x+.078*k,3.865,1.99,x+.1*k,3.95,2.26,steel);
     }else{
       const d=x+k*.542;
       box(d-.48,3.93,1.936,d+.48,3.973,2.802,'#3e636c');
       box(d-.49,3.834,2.33,d+.49,3.975,2.357,chrome);
       box(d-.49,3.834,1.944,d+.49,3.975,1.963,chrome);
       for(let j=0;j<7;j++)bottle(d-.369+j*.12,3.897,1.965,j%3===1?.224:.262,j%2?teal:orange,j%2?ice:navy);
       for(let j=-1;j<=1;j++)for(let u=0;u<2;u++){
          const xx=d+j*.30,zz=2.361+.16*u;
          box(xx-.144,3.848,zz,xx+.144,3.96,zz+.153,mist);
          box(xx-.144,3.842,zz+.05,xx+.144,3.848,zz+.119,j===1?teal:'#ce653c')
       }
     }
   }
   box(x-1.057,3.955,1.871,x+1.057,4.02,1.899,lamp);
   for(let i=0;i<4;i++)bottle(x-.928+i*.164,4.137,.989,.218+.035*(i%3),i===0?orange:teal,navy);
   shadow(x,3.77,0,1.39,.42,.5)
 }
 box(3.59,3.775,.987,4.39,4.29,1.01,steel);box(3.625,3.81,1.011,4.355,4.26,1.022,navy);
 pipe([[3.99,4.34,1],[3.99,4.34,1.31],[3.99,4.26,1.39],[3.99,4.085,1.39],[3.99,4.085,1.32]],.024,chrome);
 for(let i=0;i<3;i++){
   const z=1+i*.098;
   box(-3.49,3.81,z,-2.987,4.224,z+.096,i===1?mint:ice);
   rod([-3.49,3.81,z+.048],[-2.987,3.81,z+.048],.048,i===1?mint:ice)
 }
 // Gathered privacy screen with contrast hem, ceiling track and individual suspension rings.
 const pleats=['#7dbeba','#8acac7','#86c1bd','#639e9c','#5e9291','#74b3b0'];
 rod([2.76,2.88,3.53],[4.86,2.88,3.53],.034,chrome);
 for(let x of [2.82,4.8])rod([x,2.88,3.53],[x,2.88,4.2],.021,chrome);
 for(let j=0;j<39;j++){
   const a=3.17+j*.043,b=a+.043,Y=k=>2.88+.10*Math.sin(k*tau/6),y=Y(j),v=Y(j+1);
   const sheet=(z,Z,c)=>quad([a,y,Z],[b,v,Z],[b,v,z],[a,y,z],c);
   sheet(.24,.32,teal);sheet(.32,.369,ice);sheet(.369,2.99,pleats[j%6]);sheet(2.99,3.12,mist);sheet(3.12,3.214,teal);
   if(j%6===0){
     rod([a,y,3.17],[a,y,3.54],.011,steel);rod([a-.024,y,3.53],[a+.024,y,3.53],.047,ink)
   }
 }
 shadow(4.05,2.88,0,1.12,.43,.45);
 // Articulated exam lamp. The reflector rim and emitters share the same tilted plane.
 const C=[-1.265,2.15,2.46],N=[.44,-.64,-.63],U=[.824,.566,0],V=[.357,-.519,.777];
 const on=(u,v,w)=>C.map((p,i)=>p+u*U[i]+v*V[i]+w*N[i]);
 const pivots=[[-2.55,2.89,3.88],[-2.55,2.89,3.37],[-2.009,2.54,2.97],on(0,0,-.2)];
 rod([-2.55,2.89,3.851],[-2.55,2.89,4.2],.187,ice);
 pipe(pivots,.061,mist);
 for(const p of pivots)ball(...p,.089,.089,.089,steel,12);
 rod(on(0,0,-.23),on(0,0,.007),.135,steel);
 rod(on(0,0,-.107),on(0,0,.018),.335,mist,32);
 rod(on(0,0,.018),on(0,0,.038),.301,'#286277',32);
 for(let i=0;i<12;i++){
   const a=tau*i/12,x=.219*Math.cos(a),y=.219*Math.sin(a);
   rod(on(x,y,.04),on(x,y,.057),.052,lamp,10)
 }
 rod(on(0,0,.038),on(0,0,.17),.04,ice);
 // Adjustable vinyl exam couch, rolling undercarriage, scissor lift and paper towel roll.
 const y=1.352;
 shadow(-.16,y,0,1.89,.868,.66);shadow(-.16,y,0,1.21,.66,.67);
 for(let x of [-1.043,.62]){
   box(x-.071,y-.366,.125,x+.065,y+.366,.215,steel);
   for(let s of [-1,1])roller(x,y+s*.30)
 }
 box(-1.111,y-.217,.18,.71,y+.217,.287,ice);
 box(-.913,y-.19,.28,.5,y+.19,.314,steel);
 for(let s of [-1,1]){
   for(let d of [-1,1]){
     const a=y+s*(d>0?.255:.197);
     rod([-.207-d*.562,a,.276],[-.207+d*.562,a,.84],.051,d>0?steel:chrome);
     box(-.21+d*.57-.059,a-.04,.72,-.21+d*.57+.059,a+.04,.832,navy)
   }
   rod([-.202,y+s*.164,.554],[-.202,y+s*.292,.554],.082,ink);
   rod([-.202,y+s*.29,.554],[-.202,y+s*.299,.554],.054,steel)
 }
 box(-1.281,y-.389,.77,.335,y+.389,.847,ice);
 box(-1.29,y-.404,.841,.348,y+.404,.876,navy);
 // Build the cushions in their own inclined coordinate systems.
 function pad(x,z,l,a,r,c,base){
   const at=(u,v,h)=>[x+u*Math.cos(a)-h*Math.sin(a),y+v,z+u*Math.sin(a)+h*Math.cos(a)];
   const face=(h,m)=>quad(at(0,r,h),at(l,r,h),at(l,-r,h),at(0,-r,h),m);
   face(0,navy);face(.15,c);
   for(const s of [-1,1]){
     quad(at(0,s*r,.15),at(l,s*r,.15),at(l,s*r,0),at(0,s*r,0),base);
     rod(at(.01,s*r,.127),at(l-.01,s*r,.127),.017,c);
     rod(at(.01,s*r,.04),at(l-.01,s*r,.04),.006,'#6ac6c6')
   }
   for(let u of [0,l]){
     quad(at(u,r,.15),at(u,-r,.15),at(u,-r,0),at(u,r,0),base);
     rod(at(u,-r,.126),at(u,r,.126),.022,c)
   }
   return at
 }
 pad(-1.332,.877,1.583,0,.45,'#47aead','#196575');
 const ramp=pad(.305,.886,.902,.575,.45,'#51b7b4','#267586');
 rod([.226,y-.18,.79],[.802,y-.18,1.21],.026,chrome);
 rod([.225,y+.18,.79],[.802,y+.18,1.21],.026,chrome);
 rod([.264,y-.397,.877],[.264,y-.46,.877],.044,steel);
 box(.202,y-.493,.702,.269,y-.447,.833,orange);
 // Rolled paper drapes onto the main cushion and conforms to the backrest.
 rod([-1.36,y-.342,.842],[-1.36,y+.342,.842],.099,ice,24);
 rod([-1.36,y-.348,.842],[-1.36,y-.344,.842],.05,steel,20);
 quad([-1.416,y+.315,.898],[-1.294,y+.315,1.033],[-1.294,y-.315,1.033],[-1.416,y-.315,.898],mist);
 box(-1.30,y-.315,1.029,.265,y+.315,1.034,ice);
 quad(ramp(0,.315,.156),ramp(.892,.315,.156),ramp(.892,-.315,.156),ramp(0,-.315,.156),ice);
 rod(ramp(.707,-.299,.219),ramp(.707,.299,.219),.099,mist,20);
 for(let s of [-1,1])ball(...ramp(.707,s*.299,.219),.096,.037,.096,ice,12);
 for(let j=0;j<2;j++){
   const z=1.037+j*.054,c=j===1?ice:teal;
   box(-1.195,y-.266,z,-.864,y+.255,z+.054,c);
   rod([-1.195,y-.266,z+.027],[-.864,y-.266,z+.027],.027,c)
 }
 // Mobile IV stand, hanger and line.
 const X=1.349,Y=2.011;
 shadow(X,Y,0,.485,.312,.43);
 for(let j=0;j<5;j++){
   const a=j*tau/5,x=X+.307*Math.cos(a),b=Y+.307*Math.sin(a);
   rod([X,Y,.228],[x,b,.155],.02,steel);
   roller(x,b)
 }
 rod([X,Y,.125],[X,Y,1.335],.029,steel);
 rod([X,Y,1.334],[X,Y,2.373],.017,chrome);
 rod([X,Y,1.289],[X,Y,1.379],.042,navy);
 for(let s of [-1,1]){
   pipe([[X,Y,2.356],[X+s*.224,Y,2.356],[X+s*.224,Y,2.306],[X+s*.188,Y,2.306],[X+s*.188,Y,2.334]],.01,chrome)
 }
 const u=X+.203;
 box(u-.086,Y-.032,1.966,u+.086,Y+.032,2.25,'#c6eeed');
 box(u-.074,Y-.036,1.99,u+.074,Y+.036,2.159,'#8ac6cd');
 box(u-.064,Y-.038,2.07,u+.064,Y-.035,2.197,ice);
 box(u-.05,Y-.04,2.153,u+.05,Y-.038,2.18,teal);
 pipe([[u-.074,Y,2.242],[u,Y,2.312],[u+.074,Y,2.242]],.009,ice);
 rod([u,Y,1.92],[u,Y,1.975],.015,ice);
 pipe([[u,Y,1.937],[u,Y,1.55],[u-.04,Y,1.259],[u-.139,Y,1.11],[u-.24,Y,1.09],[u-.272,Y,1.15]],.006,ice);
 // Red response case on a rolling cart.
 const red='#d14327',cx=2.123,cy=1.089;
 shadow(cx,cy,0,.704,.504,.61);
 for(let s of [-1,1])for(let d of [-1,1]){
   const a=cx+.316*s,b=cy+.232*d;
   roller(a,b);rod([a,b,.132],[a,b,1.036],.021,chrome)
 }
 box(cx-.369,cy-.258,.167,cx+.369,cy+.258,.221,steel);
 drawers(cx,cy-.267,.232,.708,.682,4,'#468692');
 box(cx-.384,cy-.292,.927,cx+.383,cy+.292,.98,ice);
 box(cx-.321,cy-.146,.983,cx+.321,cy+.138,1.369,red);
 box(cx-.327,cy-.036,.979,cx+.327,cy+.005,1.371,'#951e1f');
 for(let s of [-1,1]){
   const a=cx+s*.236;
   box(a-.037,cy-.154,1.317,a+.036,cy-.012,1.388,black);
   box(a-.023,cy-.162,1.336,a+.022,cy-.149,1.372,chrome)
 }
 pipe([[cx-.129,cy,1.363],[cx-.129,cy,1.451],[cx+.129,cy,1.451],[cx+.129,cy,1.363]],.023,ink);
 box(cx-.109,cy-.16,1.139,cx+.109,cy-.144,1.213,ice);
 box(cx-.037,cy-.16,1.067,cx+.037,cy-.144,1.285,ice);
 // Saddle stool and polished five-star base.
 const sx=-1.78,sy=.877;
 shadow(sx,sy,0,.546,.415,.48);
 for(let j=0;j<5;j++){
   const a=j*tau/5,x=sx+.331*Math.cos(a),b=sy+.331*Math.sin(a);
   rod([sx,sy,.221],[x,b,.14],.026,chrome);roller(x,b)
 }
 rod([sx,sy,.159],[sx,sy,.426],.064,navy);
 rod([sx,sy,.42],[sx,sy,.65],.036,chrome);
 rod([sx,sy,.582],[sx,sy,.661],.248,ink,26);
 ball(sx,sy,.671,.272,.272,.077,'#277282',26);
 rod([sx,sy,.659],[sx,sy,.674],.275,mint,30)
};
