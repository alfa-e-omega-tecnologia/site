'use strict';
(() => {
  const body=document.body;
  if(!body.classList.contains('ao-identidade'))return;
  const links=[...document.querySelectorAll('[data-ao-stage]')];
  const track=document.querySelector('.ao-signature');
  if(!track||!links.length)return;
  const set=value=>{ if(track.dataset.stage!==value) track.dataset.stage=value; };
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const mouse=matchMedia('(hover:hover) and (pointer:fine)');
  const stageAt=['solutions','tools','fronts'];
  for(const link of links){
    link.addEventListener('focus',()=>set(link.dataset.aoStage));
    link.addEventListener('mouseenter',()=>set(link.dataset.aoStage),{passive:true});
  }
  function showSection(){
    const section=location.hash;
    set(section==='#frentes'?'fronts':section==='#solucoes'?'solutions':'');
  }
  window.addEventListener('hashchange',showSection);
  showSection();
  let bounds=null, active=-1;
  track.addEventListener('pointerenter',()=>{bounds=track.getBoundingClientRect();},{passive:true});
  track.addEventListener('pointermove',e=>{
    if(!bounds?.width||!mouse.matches||reduce.matches||e.pointerType!=='mouse')return;
    const portion=Math.max(0,Math.min(2,Math.floor((e.clientX-bounds.left)/bounds.width*3)));
    if(portion!==active){active=portion;set(stageAt[portion]);}
  },{passive:true});
  track.addEventListener('pointerleave',()=>{active=-1;showSection();},{passive:true});
  window.addEventListener('resize',()=>{bounds=null;},{passive:true});
})();

/* Move a small decorative layer; never move the page background or measure layout. */
(() => {
  const body=document.body;
  if(!body.matches('.ao-identidade:not([data-ao-identity="support"])'))return;
  const enabled=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  let layer=null,frame=0,x=0,y=0,px=-1,py=-1;
  function clear(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    layer?.removeAttribute('data-lit');
  }
  function illuminate(e){
    if(!enabled.matches||e.pointerType!=='mouse'||document.hidden)return;
    x=Math.round(e.clientX/6)*6;y=Math.round(e.clientY/6)*6;
    if(frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      if(!enabled.matches||document.hidden)return;
      if(!layer){
        layer=document.createElement('div');layer.className='ao-map-glow';
        layer.setAttribute('aria-hidden','true');body.prepend(layer);
      }
      if(x!==px||y!==py){px=x;py=y;layer.style.transform=`translate3d(${x-72}px,${y-72}px,0)`;}
      if(!layer.hasAttribute('data-lit'))layer.setAttribute('data-lit','');
    });
  }
  window.addEventListener('pointermove',illuminate,{passive:true});
  document.documentElement.addEventListener('pointerleave',clear,{passive:true});
  window.addEventListener('blur',clear);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
  enabled.addEventListener('change',clear);
})();
