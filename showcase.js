(()=>{
 'use strict';
 const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
 const home=document.body,dialog=$('#showcase'),viewport=$('.viewport'),controls=$('.demoControls'),permalink=$('.permalink'),back=$('.return');
 const doors={"pave": "Film Room", "unsupervised": "Defensive Meeting Room", "nfl3d": "Ball Flight Lab", "ngs": "Replay Booth", "omaha": "Equipment Room", "game_theory": "Practice Court", "patient": "Medical Suite", "sofy4web": "Network Operations", "intellect": "Press Room", "advent": "Workshop"};
 const media={3:'advent.webp',6:'dribble.png',7:'neweyecolor.gif',8:'icu.png',9:'intel4.png'};
 const ratio={3:1050/1400,6:451/431,7:1,8:451/313,9:2368/1348};
 const alt={3:'The wall of lights in my Advent calendar',6:'Basketball play breakdown',7:'Sofy for Web logo',8:'Neural network diagram for ICU mortality prediction',9:'The InteLLect project'};
 const views={
  0:{options:['Cross','Go','Flat'],time:2.45,text:['The receiver cuts inside behind the linebacker.','The deep route takes a receiver up the seam.','A short throw puts the back in space.']},
  1:{options:['Man','Zone'],time:2.8,text:['One defender follows the receiver across the field.','The receiver crosses from one defender’s area to the next.']},
  2:{options:['Sideline','Overhead'],time:3.24,text:['Watch the ball clear the linebacker’s reach.','From above, the ball appears to pass through the defender.']},
  4:{options:['Play 1','Play 2','Play 3'],text:['1st & 10 · A four-yard run from the 37.','2nd & 6 · A short pass picks up three yards.','3rd & 3 · A seven-yard catch earns a first down.']},
  5:{time:2.85,text:['Follow the crossing route from snap to catch.']},
  10:{options:['Runs','Passes'],text:['Gold marks runs of at least ten yards.','Gold marks completions of at least ten yards.']}
 };
 const step=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q)};
 const still=()=>document.body.classList.contains('still');
 let current,anim=0,copyID=0;
 function link(url,name){
   return '<a class="inline" target="_blank" rel="noopener noreferrer" href="'+url+'">'+name+' <span aria-hidden="true">↗</span></a>'
 }
 function build(v){
   const i=v.index,[slug,name,cat,year,tag,head,a,b,credit,tools,label,url]=projects[i];
   const door=i===4?link('https://github.com/maksimhorowitz/nflscrapR','View repository'):
    '<a class="inline visit" href="'+slug+'.html">Enter '+doors[slug]+' <span aria-hidden="true">→</span></a>';
   const photo=v.football?'':'<figure><img style="--ratio:'+ratio[i]+'" src="work/'+media[i]+'" alt="'+alt[i]+'"></figure>';
   const meta=tag+' · '+year;
   $('.modalMeta').textContent=meta;
   const intro='<div class="caseHeading">'+(v.football?'<div class="eyebrow mono">'+meta+'</div>':'')+'<h2 id="detail-title">'+name+'</h2><h3>'+head+'</h3></div>';
   const links='<div class="caseLinks">'+door+(url?link(url,label):'')+'</div>';
   const body='<div class="caseCopy"><p>'+a+'</p><p>'+b+'</p>'+links+'<div class="credits">'+credit+'<br>'+tools+'</div></div>';
   $('.caseBody').innerHTML=intro+photo+body;
   permalink.classList.remove('copied');permalink.href='#'+slug;$('.permalink span').textContent='Copy link';
   $('.return span').textContent=v.fromAbout?'Back to bio':'Play sheet';
   dialog.className=v.football?'onField':'onModal';
   viewport.scrollTop=0;controls.replaceChildren();
   if(!v.football)return;
   const demo=views[i],buttons=demo.options?.map((name,j)=>'<button data-option="'+j+'" aria-pressed="'+(j===0)+'">'+name+'</button>').join('');
   const opts=buttons?'<div class="switches" role="group" aria-label="Change the illustration">'+buttons+'</div>':'';
   const replay=demo.time?'<div class="transport"><button class="playPause" aria-label="Play example"></button><input type="range" aria-label="Time since snap in seconds" min="0" max="3.5" step=".01"><span class="mono timestamp"></span></div>':'';
   controls.innerHTML='<div class="deck"><div class="strip"><span class="mono">Illustration</span>'+opts+'</div><p class="explain" aria-live="polite">'+demo.text[0]+'</p>'+replay+'</div>';
   $$('[data-option]').forEach(btn=>btn.onclick=()=>{
     v.option=Number(btn.dataset.option);v.startAngle=v.angle;v.angleStamp=performance.now();
     $$('[data-option]').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
     $('.explain').textContent=demo.text[v.option];
     if(!v.playing&&v.t<.12)v.t=demo.time||0;
     request()
   });
   if(!replay)return;
   v.slider=$('.transport input');v.stamp=$('.timestamp');v.play=$('.playPause');
   v.slider.oninput=()=>{v.playing=false;v.t=+v.slider.value;request()};
   v.play.onclick=()=>{
     if(!v.playing&&(v.t>3.47||!v.hasPlayed))v.t=0;
     v.hasPlayed=true;v.playing=!v.playing;v.last=performance.now();request()
   };
   v.slider.addEventListener('input',()=>v.hasPlayed=true);
   sync(v)
 }
 function sync(v){
   if(!v.slider)return;
   v.slider.value=v.t;
   v.slider.style.setProperty('--pos',v.t/3.5*100+'%');
   v.stamp.textContent=v.t.toFixed(2)+' s';
   if(v.state!==v.playing){
    v.state=v.playing;
    v.play.classList.toggle('playing',v.playing);
    v.play.setAttribute('aria-label',v.playing?'Pause example':'Play example')
   }
 }
 function request(){if(!anim)anim=requestAnimationFrame(frame)}
 function frame(now){
   anim=0;if(!home.isConnected)return;
   const v=current;if(!v?.football)return;
   const delta=Math.max(0,now-v.start);
   const progress=still()?1:Math.min(1,delta/v.duration);
   v.mix=v.closing?v.init*(1-progress):progress;
   if(v.index===2){
    let q=still()?1:step(0,630,now-v.angleStamp);
    v.angle=v.startAngle+(v.option-v.startAngle)*q;
    if(q<1)request()
   }
   if(v.playing&&progress===1&&!v.closing){
     v.t=Math.min(3.5,v.t+Math.max(0,Math.min(350,now-v.last))*.00065);
     if(v.t>=3.5)v.playing=false;
     if(v.playing)request()
   }
   v.last=now;sync(v);
   const css=dialog.style;
   css.setProperty('--copy',step(.71,.97,v.mix));
   css.setProperty('--reveal',step(.51,.99,v.mix));
   document.body.style.setProperty('--mainAlpha',1-step(0,.26,v.mix));
   window.drawTourNow();
   if(progress<1)request();
   else if(v.closing)finish(v)
 }
 function finish(v){
     window.exhibit=current=null;
     document.body.classList.remove('presenting');
     document.body.style.removeProperty('--mainAlpha');
     dialog.close();
     if(v.trigger&&Math.abs(innerHeight-v.height)<70)window.scrollTo({top:v.y,behavior:'instant'});
     else $('#'+(v.fromAbout?'about':'projects')).scrollIntoView({behavior:'instant'});
     window.drawTourNow();v.trigger?.focus({preventScroll:true});
     if(!v.trigger)document.querySelector('.play[data-project="'+v.index+'"]')?.focus({preventScroll:true});
     $('.caseBody').replaceChildren();window.tourQueue()
 }
 function display(i,trigger){
   if(current?.index===i&&!current.closing)return;
   const football=projects[i][2]==='Football',fromAbout=!!trigger?.closest('.resume');
   if(!trigger)$('#projects').scrollIntoView({behavior:'instant'});
   cancelAnimationFrame(anim);anim=0;
   const v=current={
    index:i,trigger,football,fromAbout,y:window.scrollY,height:innerHeight,option:0,angle:0,angleStamp:0,startAngle:0,
    t:views[i]?.time||0,playing:false,mix:0,start:performance.now(),duration:1340,last:0
   };
   // Only an on-field project takes control of the stadium camera.
   window.exhibit=football?v:null;
   document.body.classList.toggle('presenting',football);
   if(!football)document.body.style.removeProperty('--mainAlpha');
   build(v);
   if(!dialog.open)dialog.showModal();
   (football?back:$('.dismiss')).focus({preventScroll:true});
   if(trigger){
     if(window.self===window.top)history.pushState({portfolio:true},'','#'+projects[i][0]);
     else history.replaceState(null,'','#'+projects[i][0])
   }
   if(football)frame(v.start);else window.tourQueue()
 }
 function close(){
   if(!current||current.closing)return;
   if(!current.football){finish(current);return}
   current.closing=true;current.playing=false;current.init=current.mix;
   current.start=performance.now();current.duration=Math.max(1,current.mix*800);request()
 }
 function returnToSheet(){
   if(!current||current.closing)return;
   if(history.state?.portfolio&&current.trigger){history.back();return}
   history.replaceState(null,'',current.fromAbout?'#about':'#projects');close()
 }
 function restore(){
   if(!home.isConnected)return;
   const value=location.hash.slice(1),i=projects.findIndex((p,k)=>value===p[0]||value==='p'+k);
   if(i!==-1)display(i);
   else if(current)close();
   if(value==='work')$('#projects').scrollIntoView({behavior:'instant'});
   if(value==='home')window.scrollTo({top:0,behavior:'instant'})
 }
 $$('[data-project]').forEach(b=>{
  b.setAttribute('aria-haspopup','dialog');
  b.onclick=()=>display(+b.dataset.project,b)
 });
 dialog.addEventListener('cancel',e=>{e.preventDefault();returnToSheet()});
 back.onclick=returnToSheet;
 $('.dismiss').onclick=returnToSheet;
 dialog.addEventListener('click',e=>{
   if(!current||current.football||e.target!==dialog)return;
   const r=dialog.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)returnToSheet()
 });
 permalink.onclick=async e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   const status=$('.permalink span');
   try{await navigator.clipboard.writeText(permalink.href);status.textContent='Copied';permalink.classList.add('copied')}
   catch{window.prompt('Copy this project link',permalink.href);return}
   clearTimeout(copyID);copyID=setTimeout(()=>{status.textContent='Copy link';permalink.classList.remove('copied')},1800)
 };
 window.addEventListener('hashchange',restore);
 window.restoreShowcase=toSheet=>{
    if(toSheet&&current){cancelAnimationFrame(anim);anim=0;finish(current);return}
    if(current&&!dialog.open)dialog.showModal();
    restore();
    if(current?.football)request()
 };
 if(location.hash){
   const anchor=location.hash;
   restore();
   let touched=false;
   const cancel=()=>{touched=true};
   for(let evt of ['wheel','touchstart','pointerdown','keydown'])addEventListener(evt,cancel,{once:true,passive:true});
   addEventListener('pageshow',e=>{
     if(e.persisted)return;
     document.fonts.ready.then(()=>requestAnimationFrame(()=>{
       if(touched||location.hash!==anchor||current)return;
       const target=document.getElementById(anchor.slice(1));
       if(target?.classList.contains('jump'))target.scrollIntoView({behavior:'instant'})
     }))
   },{once:true})
 }
})();
