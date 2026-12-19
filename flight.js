(()=>{
'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const book=$('.catalog');
const groups=[
 ['Passing game',[0,1,2]],
 ['Data & models',[4,5,6,8]],
 ['Builds & apps',[3,7,9,10]]
];
const short=[
 'Passing value','Defensive coverage','Ball trajectories','Voice & electronics','Play-by-play data','Player tracking',
 'NBA strategy','Automated testing','Neural networks','Lecture capture','Football analytics'
];
for(const [name,items] of groups){
 const col=document.createElement('div');col.className='callGroup';
 col.innerHTML='<h3>'+name+'</h3>';
 for(const i of items){
  const play=document.createElement('button');
  play.className='play';play.dataset.project=i;
  play.innerHTML=playMark(i)+'<span class="pname"><b>'+projects[i][1]+'</b><small>'+short[i]+' · '+projects[i][3]+'</small></span><i aria-hidden="true"></i>';
  col.append(play);
 }
 if(items.length===3){
  const note=document.createElement('div');note.className='scrawl';note.setAttribute('aria-hidden','true');
  note.innerHTML='<span>Watch the safety!</span><svg viewBox="0 0 180 17" fill="none" aria-hidden="true"><path d="M3 12Q64-2 177 7Q90 6 33 15" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';
  col.append(note)
 }
 book.append(col)
}
const status=$('.address [role=status]');
let timeout;
$('#copy').onclick=async()=>{
 const mail=$('.address a');
 try{await navigator.clipboard.writeText(mail.textContent);status.textContent='Copied'}
 catch{const range=new Range();range.selectNodeContents(mail);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent='Email selected'}
 clearTimeout(timeout);timeout=setTimeout(()=>{status.textContent=''},2200)
};
const mediaPref=matchMedia('(prefers-reduced-motion: reduce)');
function motion(stop){
 document.body.classList.toggle('still',stop);
 $('.motion').setAttribute('aria-pressed',String(stop));
 $('.mlabel').textContent=stop?'Enable motion':'Pause motion';
 window.dispatchEvent(new Event('motionchange'))
}
motion(mediaPref.matches);
mediaPref.addEventListener('change',e=>motion(e.matches));
$('.motion').onclick=()=>motion(!document.body.classList.contains('still'));
})();
