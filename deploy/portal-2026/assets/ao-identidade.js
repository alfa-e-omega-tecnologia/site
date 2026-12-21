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
