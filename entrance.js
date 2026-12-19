// The booth and the tour are two layouts around one renderer. Keep the original
// canvas, its WebGL context and its camera all the way through the doorway.
(()=>{
 'use strict';
 const home=document.body,homePath=location.pathname,homeTitle=document.title;
 const meta=document.querySelector('meta[name=description]'),homeDescription=meta.content;
 const tourStyle=document.getElementById('tour-style');
 const homeStyles=[...document.querySelectorAll('link[rel=stylesheet]')].filter(l=>l!==tourStyle);
 const booth=window.boothCamera,showcase=home.querySelector('#showcase'),cache=new Map();
 const scene=home.querySelector('.scene'),bowl=scene.querySelector('#bowl');
 const sheet=home.querySelector('.tourMap');
 let away=null,dispose=null,fromY=0,job=0,lastFocus=null;
 const still=()=>home.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
 const source=a=>a?.closest?.('a.tourMap,a.visit');
 const isHome=()=>location.pathname===homePath||location.pathname===new URL('index.html',location.href).pathname;
 function page(url){
    const path=new URL(url,location.href).pathname;
    if(!cache.has(path))cache.set(path,fetch(path).then(async r=>{
       if(!r.ok)throw Error('Navigation');
       const doc=new DOMParser().parseFromString(await r.text(),'text/html');
       if(!doc.body.hasAttribute('data-room')||!doc.querySelector('.set #bowl')||!doc.querySelector('#map .door'))throw Error('Missing tour');
       return doc
    }).catch(()=>{cache.delete(path);return null}));
    return cache.get(path)
 }
 function styles(inTour){
    tourStyle.media=inTour?'all':'print';
    for(const l of homeStyles)l.media=inTour?'print':'all'
 }
 // Prepare only the page the visitor is about to open. Slow or failed requests
 // leave the booth interactive, and all links remain usable without this script.
 const hint=e=>{
   const a=source(e.target);
   if(a&&home.isConnected&&!navigator.connection?.saveData)page(a.href)
 };
 home.addEventListener('pointerover',hint,{passive:true});
 home.addEventListener('focusin',hint);
 home.addEventListener('touchstart',hint,{passive:true});
 if('IntersectionObserver' in window&&!navigator.connection?.saveData){
   const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){page(sheet.href);observer.disconnect()}
   },{rootMargin:'50% 0px'});
   observer.observe(document.getElementById('projects'))
 }
 function reset(){
    home.classList.remove('departing');home.style.removeProperty('--depart');
    home.removeAttribute('aria-busy');booth.resume()
 }
 function lift(ticket){
    if(still())return Promise.resolve();
    const duration=window.exhibit?300:560;
    return new Promise(resolve=>{
      let elapsed=0,last,start;
      function step(now){
        if(ticket!==job||booth.scene?.stadium.limited)return resolve();
        start??=now;
        if(last!=null)elapsed=Math.max((now-start)*.78,elapsed+Math.min(50,now-last));
        last=now;
        const t=Math.min(1,elapsed/duration),k=t*t*(3-2*t);
        home.style.setProperty('--depart',k);
        if(!window.exhibit)booth.leave(k);
        if(t<1)requestAnimationFrame(step);else resolve()
      }
      requestAnimationFrame(step)
    })
 }
 async function enter(url,pop=false,trigger){
   const ticket=++job;
   home.setAttribute('aria-busy','true');
   const doc=await page(url);
   if(ticket!==job||!home.isConnected)return;
   if(!doc||!tourStyle.sheet||!booth.scene||!window.startVisit){
     home.removeAttribute('aria-busy');if(pop)location.reload();else location.assign(url);
     return
   }
   fromY=scrollY;lastFocus=trigger||document.activeElement;
   const useBlend=booth.scene.stadium.limited&&!still();
   if(!useBlend&&!pop){
      home.classList.add('departing');await lift(ticket)
   }
   if(ticket!==job)return;
   const focus=trigger?.matches(':focus-visible');
   function mountTour(){
      if(ticket!==job||!home.isConnected)return;
      const state=booth.scene;
      state.still=still();
      away=document.importNode(doc.body,true);
      const mount=away.querySelector('#bowl');
      if(showcase.open)showcase.close();
      if(!pop)history.pushState({tour:true},'',url);
      styles(true);
      home.replaceWith(away);mount.replaceWith(bowl);
      document.title=doc.title;meta.content=doc.querySelector('meta[name=description]').content;
      scrollTo({top:0,behavior:'instant'});
      dispose=window.startVisit(state);
      if(location.hash!=='#map'&&focus)away.querySelector('.read').focus({preventScroll:true})
   }
   if(!still()&&(useBlend||booth.scene.stadium.limited))window.blendStadium(mountTour,new URL(url,location.href).hash==='#map');
   else mountTour()
 }
 function back(toSheet=false){
   ++job;
   if(!away){reset();return}
   dispose?.();dispose=null;
   styles(false);away.replaceWith(home);scene.prepend(bowl);away=null;
   document.title=homeTitle;meta.content=homeDescription;
   document.documentElement.style.removeProperty('--actual');
   scrollTo({top:fromY,behavior:'instant'});
   reset();window.restoreShowcase(toSheet);
   if(toSheet){
      document.getElementById('projects').scrollIntoView({behavior:'instant'});
      window.drawTourNow();sheet.focus({preventScroll:true})
   }else if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})
 }
 // A long navigation jump would otherwise race through nine screens of unrelated plays.
 // Keep manual scrolling and the short booth-to-sheet move untouched.
 home.addEventListener('click',e=>{
    const jump=e.target.closest('a[href="#projects"],a[href="#booth"]');
    if(!jump||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
    const target=document.getElementById(jump.hash.slice(1));
    if(!target||Math.abs(target.getBoundingClientRect().top)<innerHeight*1.55||still())return;
    e.preventDefault();
    window.blendStadium(()=>{
       if(!home.isConnected)return;
       history.pushState(null,'',jump.hash);
       target.scrollIntoView({behavior:'instant'});window.drawTourNow()
    })
 });
 home.addEventListener('click',e=>{
    const a=source(e.target);
    if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
    e.preventDefault();
    if(!home.hasAttribute('aria-busy'))enter(a.href,false,a)
 });
 document.addEventListener('click',e=>{
    if(!away||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const link=e.target.closest('a[href="index.html#projects"]');
    if(!link)return;
    e.preventDefault();
    const returnToSheet=()=>{
       if(!away)return;
       history.pushState(null,'',link.href);back(true)
    };
    if(still())returnToSheet();else window.blendStadium(returnToSheet,true)
 });
 window.addEventListener('popstate',()=>{
    if(isHome()){
      if(away||home.hasAttribute('aria-busy'))back()
    }else if(home.isConnected)enter(location.href,true)
 });
})();
