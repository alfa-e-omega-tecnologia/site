'use strict';
(() => {
  const b=document.body, frame=document.querySelector('.sd-scroll-frame');
  const panel=document.getElementById('placa'), art=document.querySelector('.sd-circuit-bg');
  const hero=panel?.closest('.sd-hero');
  if(!frame||!panel||!art||!hero)return;
  const answer=panel.querySelector('.sd-circuit-choice');
  const heading=panel.querySelector('#sd-circuit-heading'), desc=panel.querySelector('#sd-circuit-desc');
  const learn=panel.querySelector('#sd-circuit-learn'), quote=panel.querySelector('#sd-circuit-quote');
  const cfg={
    diag:['Diagnóstico','PC lento ou travando? Comece pelo diagnóstico antes de decidir se precisa formatar.','suporte-guiado.html#computador-lento','diagnostico'],
    backup:['Backup','Vai trocar de computador ou formatar? Veja como funciona a cópia e a conferência dos seus arquivos.','#apoio-backup','backup'],
    rede:['Rede e impressoras','Wi-Fi falhando ou impressora sem conexão? Veja as opções de configuração e diagnóstico.','#apoio-rede','wifi'],
  };
  const options=new Map();
  let heroVisible=true;
  function displayBoard(visible){
    if(heroVisible===visible)return;
    heroVisible=visible;
    b.dataset.circuitSection=visible?'inicio':'resto';
    if(!visible) { delete art.dataset.preview; resetPointer(); }
  }
  function setChoice(key){
    if(!Object.hasOwn(cfg,key))return;
    for(const [id,control] of options)control.setAttribute('aria-pressed',String(id===key));
    const [title,text,path,service]=cfg[key];
    heading.textContent=title;desc.textContent=text;learn.href=path;learn.textContent=key==='diag'?'Ver diagnóstico guiado':'Ver opções';
    const q=new URL(location.href);q.searchParams.set('servico',service);q.searchParams.delete('interesse');q.searchParams.delete('pacote');q.hash='orcamento';
    quote.href=q.href;
    if(b.dataset.circuit!==key)b.dataset.circuit=key;
  }
  for(const anchor of panel.querySelectorAll('a[data-circuit-choice]')){
    const key=anchor.dataset.circuitChoice;
    if(!Object.hasOwn(cfg,key))continue;
    const button=document.createElement('button');
    button.type='button';button.replaceChildren(...anchor.childNodes);
    button.dataset.circuitChoice=key;
    button.addEventListener('click',()=>setChoice(key));
    options.set(key,button);
    anchor.replaceWith(button);
  }
  answer.hidden=false;setChoice('diag');
  b.dataset.circuitSection='inicio';
  if(typeof IntersectionObserver==='function'){
    const visibleObserver=new IntersectionObserver(([entry])=>displayBoard(entry.isIntersecting));
    visibleObserver.observe(hero);
  }
  const hover=matchMedia('(hover:hover) and (pointer:fine)'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
  let previous=null,id=0,lastFrame=-Infinity,pointerBox=null,dx=0,dy=0;
  const svg=art.querySelector('svg');
  const points=[...art.querySelectorAll('.node circle')].map(el=>({el,x:Number(el.getAttribute('cx')),y:Number(el.getAttribute('cy'))}));
  let highlighted=null;
  function hot(point){
    if(point===highlighted)return;
    highlighted?.el.classList.remove('sd-near');
    highlighted=point;
    highlighted?.el.classList.add('sd-near');
  }
  for(const control of options.values()){
    const key=control.dataset.circuitChoice;
    if(!key)continue;
    control.addEventListener('pointerenter',event=>{
      if(hover.matches&&!reduce.matches&&event.pointerType==='mouse')art.dataset.preview=key;
    });
    control.addEventListener('pointerleave',()=>{delete art.dataset.preview;});
  }
  function resetPointer(){
    if(id)cancelAnimationFrame(id);
    id=0;previous=null;pointerBox=null;dx=dy=0;
    svg?.style.removeProperty('transform');hot(null);
  }
  function updatePointer(now){
    id=0;
    if(!heroVisible||!previous||document.hidden||reduce.matches||!hover.matches)return;
    if(now-lastFrame<32){id=requestAnimationFrame(updatePointer);return;}
    lastFrame=now;
    if(!pointerBox){
      const r=art.getBoundingClientRect(),v=svg?.getBoundingClientRect();
      if(!r.width||!r.height||!v?.width||!v?.height)return;
      pointerBox={x:r.x,y:r.y,width:r.width,height:r.height,vx:v.x-dx,vy:v.y-dy,vw:v.width,vh:v.height};
    }
    const r=pointerBox;
    const x=Math.max(.55,Math.min(.96,(previous[0]-r.x)/r.width));
    const y=Math.max(.05,Math.min(.95,(previous[1]-r.y)/r.height));
    const nextX=Math.round((x-.75)*30),nextY=Math.round((y-.5)*16);
    if(dx!==nextX||dy!==nextY){
      dx=nextX;dy=nextY;
      svg.style.transform=`translate3d(${dx}px, calc(-50% + ${dy}px), 0)`;
    }
    const px=(previous[0]-r.vx-dx)*680/r.vw,py=(previous[1]-r.vy-dy)*570/r.vh;
    let limit=76**2, nearest=null;
    for(const p of points){const d=(px-p.x)**2+(py-p.y)**2;if(d<limit){nearest=p;limit=d;}}
    hot(nearest);
  }
  hero.addEventListener('pointermove',e=>{
    if(!heroVisible||!hover.matches||reduce.matches||e.pointerType!=='mouse')return;
    previous=[e.clientX,e.clientY];
    if(!id)id=requestAnimationFrame(updatePointer);
  },{passive:true});
  hero.addEventListener('pointerleave',resetPointer);
  frame.addEventListener('scroll',()=>{if(heroVisible)pointerBox=null;},{passive:true});
  window.addEventListener('resize',()=>{pointerBox=null;},{passive:true});
  reduce.addEventListener('change',resetPointer);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetPointer();});
})();
