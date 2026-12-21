'use strict';
(() => {
  const b=document.body, frame=document.querySelector('.sd-scroll-frame');
  const panel=document.getElementById('placa'), art=document.querySelector('.sd-circuit-bg');
  if(!frame||!panel||!art)return;
  const answer=panel.querySelector('.sd-circuit-choice');
  const heading=panel.querySelector('#sd-circuit-heading'), desc=panel.querySelector('#sd-circuit-desc');
  const learn=panel.querySelector('#sd-circuit-learn'), quote=panel.querySelector('#sd-circuit-quote');
  const cfg={
    diag:['Diagnóstico','PC lento ou travando? Comece pelo diagnóstico antes de decidir se precisa formatar.','suporte-guiado.html#computador-lento','diagnostico'],
    backup:['Backup','Vai trocar de computador ou formatar? Veja como funciona a cópia e a conferência dos seus arquivos.','#apoio-backup','backup'],
    rede:['Rede e impressoras','Wi-Fi falhando ou impressora sem conexão? Veja as opções de configuração e diagnóstico.','#apoio-rede','wifi'],
  };
  const options=new Map();
  let picked='diag', pending=0, current='', geometry=null;
  const modeAt={
    servicos:'diag', 'apoio-backup':'backup', 'apoio-rede':'rede', 'suporte-para-comercios':'rede', 'suporte-remoto':'rede',
    solucoes:'diag', cursos:'backup', downloads:'backup', equipamentos:'rede',
    processo:'diag', atendimento:'rede', orcamento:'diag', duvidas:'diag', 'diagnostico-guiado':'diag', 'comparar-formatacao':'backup', 'guia-atendimento':'rede'
  };
  const sections=Object.keys(modeAt).map(id=>document.getElementById(id)).filter(Boolean)
    .sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  const navLinks=[...document.querySelectorAll('.sd-unified-header nav a[href^="#"],.sd-route a[href^="#"],footer nav a[href^="#"]')];
  const linksAt=new Map();
  for(const link of navLinks){
    const section=link.hash==='#placa'?'inicio':link.hash.slice(1);
    if(!linksAt.has(section))linksAt.set(section,[]);
    linksAt.get(section).push(link);
  }
  function draw(id,force=false){
    if(!force&&id===current)return;
    const mode=id==='inicio'?picked:modeAt[id]||picked;
    if(b.dataset.circuit!==mode)b.dataset.circuit=mode;
    if(id===current)return;
    for(const link of linksAt.get(current)||[])link.removeAttribute('aria-current');
    current=id;
    b.dataset.circuitSection=id;
    for(const link of linksAt.get(id)||[])link.setAttribute('aria-current','location');
  }
  function measure(){
    const nested=frame.scrollHeight>frame.clientHeight && getComputedStyle(frame).overflowY==='auto';
    const r=frame.getBoundingClientRect();
    const origin=nested?frame.scrollTop-r.top:window.scrollY;
    const area=sections.map(el=>{
      const box=el.getBoundingClientRect();
      return {id:el.id,top:box.top+origin,bottom:box.bottom+origin};
    });
    return {nested,begin:nested?0:Math.max(0,r.top+window.scrollY),height:nested?frame.clientHeight:innerHeight,area};
  }
  function evaluate(){
    pending=0;
    const {nested,begin,height,area}=geometry||=measure();
    const edge=nested?frame.scrollTop:Math.max(begin,window.scrollY);
    const marker=edge+height*.32;
    const hash=location.hash.slice(1);
    const linked=area.find(section=>section.id===hash);
    if(linked&&linked.top>=edge-16&&linked.top<=edge+65&&linked.bottom>edge){draw(hash);return;}
    let match='',preceding='inicio';
    for(const section of area){
      if(section.top>marker)continue;
      preceding=section.id;
      if(section.bottom>marker)match=section.id;
    }
    draw(match||preceding);
  }
  function queue(){if(!pending)pending=requestAnimationFrame(evaluate);}
  function invalidate(){geometry=null; pointerBox=null; queue();}
  function setChoice(key){
    if(!Object.hasOwn(cfg,key))return;
    picked=key;
    for(const [id,control] of options)control.setAttribute('aria-pressed',String(id===key));
    const [title,text,path,service]=cfg[key];
    heading.textContent=title;desc.textContent=text;learn.href=path;learn.textContent=key==='diag'?'Ver diagnóstico guiado':'Ver opções';
    const q=new URL(location.href);q.searchParams.set('servico',service);q.searchParams.delete('interesse');q.searchParams.delete('pacote');q.hash='orcamento';
    quote.href=q.href;
    draw('inicio',true);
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
  frame.addEventListener('scroll',queue,{passive:true});window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',invalidate,{passive:true});window.addEventListener('hashchange',queue);
  window.addEventListener('pageshow',invalidate);
  frame.addEventListener('toggle',invalidate,true);
  if(typeof ResizeObserver==='function'){
    const observer=new ResizeObserver(invalidate);
    for(const el of [frame,frame.querySelector('main'),panel,...sections])if(el)observer.observe(el);
  }
  document.fonts?.ready.then(invalidate);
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
  for(const control of [...options.values(),...navLinks]){
    const key=control.dataset.circuitChoice||modeAt[control.hash?.slice(1)]||null;
    if(!key)continue;
    control.addEventListener('pointerenter',event=>{
      if(hover.matches&&!reduce.matches&&event.pointerType==='mouse')art.dataset.preview=key;
    });
    control.addEventListener('pointerleave',()=>{delete art.dataset.preview;});
  }
  function resetPointer(){
    previous=null;pointerBox=null;dx=dy=0;
    svg?.style.removeProperty('transform');hot(null);
  }
  function updatePointer(now){
    id=0;
    if(!previous||document.hidden||reduce.matches||!hover.matches)return;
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
  frame.addEventListener('pointermove',e=>{
    if(!hover.matches||reduce.matches||e.pointerType!=='mouse')return;
    previous=[e.clientX,e.clientY];
    if(!id)id=requestAnimationFrame(updatePointer);
  },{passive:true});
  frame.addEventListener('pointerleave',resetPointer);
  window.addEventListener('scroll',()=>{pointerBox=null;},{passive:true});
  reduce.addEventListener('change',resetPointer);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetPointer();});
  queue();
})();
