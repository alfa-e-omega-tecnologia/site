'use strict';
(() => {
  const b=document.body, frame=document.querySelector('.sd-scroll-frame');
  const panel=document.getElementById('placa'), art=document.querySelector('.sd-circuit-bg');
  if(!frame||!panel||!art)return;
  const answer=panel.querySelector('.sd-circuit-choice');
  const heading=panel.querySelector('#sd-circuit-heading'), desc=panel.querySelector('#sd-circuit-desc');
  const learn=panel.querySelector('#sd-circuit-learn'), quote=panel.querySelector('#sd-circuit-quote');
  const cfg={
    diag:['Diagnóstico','PC lento ou travando? Comece pelo diagnóstico antes de decidir se precisa formatar.','#diagnostico-guiado','diagnostico'],
    backup:['Backup','Vai trocar de computador ou formatar? Veja como funciona a cópia e a conferência dos seus arquivos.','#apoio-backup','backup'],
    rede:['Rede e impressoras','Wi-Fi falhando ou impressora sem conexão? Veja as opções de configuração e diagnóstico.','#apoio-rede','wifi'],
  };
  const options=new Map();
  let picked='diag', pending=0, current='inicio';
  const modeAt={
    servicos:'diag', 'apoio-backup':'backup', 'apoio-rede':'rede', 'suporte-para-comercios':'rede', 'suporte-remoto':'rede',
    solucoes:'diag', cursos:'backup', downloads:'backup', equipamentos:'rede',
    processo:'diag', atendimento:'rede', orcamento:'diag', duvidas:'diag', 'diagnostico-guiado':'diag', 'comparar-formatacao':'backup', 'guia-atendimento':'rede'
  };
  const sections=Object.keys(modeAt).map(id=>document.getElementById(id)).filter(Boolean)
    .sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  const navLinks=[...document.querySelectorAll('.sd-unified-header nav a[href^="#"],.sd-route a[href^="#"],footer nav a[href^="#"]')];
  function draw(id,force=false){
    if(!force&&id===current)return;
    current=id;
    b.dataset.circuitSection=id;
    b.dataset.circuit=id==='inicio'?picked:modeAt[id]||picked;
    for(const link of navLinks){
      if(link.hash==='#'+id||(id==='inicio'&&link.hash==='#placa'))link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  function evaluate(){
    pending=0;
    const box=frame.getBoundingClientRect();
    const marker=Math.max(0,box.top)+Math.min(innerHeight,box.height)*.32;
    let match='inicio';
    const linkedId=location.hash.slice(1);
    if(Object.hasOwn(modeAt,linkedId)){
      const linked=document.getElementById(linkedId)?.getBoundingClientRect();
      if(linked&&linked.top>=box.top-16&&linked.top<=box.top+65&&linked.bottom>box.top){
        draw(linkedId);return;
      }
    }
    for(const section of sections){
      const r=section.getBoundingClientRect();
      if(r.top<=marker && r.bottom>marker)match=section.id;
    }
    if(match==='inicio'&&panel.getBoundingClientRect().bottom<marker){
      const preceding=sections.filter(section=>section.getBoundingClientRect().top<marker);
      if(preceding.length)match=preceding.at(-1).id;
    }
    draw(match);
  }
  function queue(){if(!pending)pending=requestAnimationFrame(evaluate);}
  function setChoice(key){
    if(!Object.hasOwn(cfg,key))return;
    picked=key;
    for(const [id,control] of options)control.setAttribute('aria-pressed',String(id===key));
    const [title,text,path,service]=cfg[key];
    heading.textContent=title;desc.textContent=text;learn.href=path;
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
  window.addEventListener('resize',queue,{passive:true});window.addEventListener('hashchange',queue);
  window.addEventListener('pageshow',queue);
  const hover=matchMedia('(hover:hover) and (pointer:fine)'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
  let previous=null,id=0;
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
      if(hover.matches&&event.pointerType==='mouse')art.dataset.preview=key;
    });
    control.addEventListener('pointerleave',()=>{delete art.dataset.preview;});
  }
  frame.addEventListener('pointermove',e=>{
    if(!hover.matches||reduce.matches||e.pointerType!=='mouse')return;
    previous=[e.clientX,e.clientY];
    if(id)return;
    id=requestAnimationFrame(()=>{
      id=0;if(!previous)return;
      const r=art.getBoundingClientRect();
      const x=Math.max(.55,Math.min(.96,(previous[0]-r.x)/r.width));
      const y=Math.max(.05,Math.min(.95,(previous[1]-r.y)/r.height));
      art.style.setProperty('--circuit-x',Math.round(x*100)+'%');
      art.style.setProperty('--circuit-y',Math.round(y*100)+'%');
      const dx=Math.round((x-.75)*34),dy=Math.round((y-.5)*18);
      art.style.setProperty('--circuit-shift-x',dx+'px');art.style.setProperty('--circuit-shift-y',dy+'px');
      const box=svg?.getBoundingClientRect();
      if(box?.width&&box?.height){
        const px=(previous[0]-box.x)*680/box.width,py=(previous[1]-box.y)*570/box.height;
        let limit=76**2, nearest=null;
        for(const p of points){const d=(px-p.x)**2+(py-p.y)**2;if(d<limit){nearest=p;limit=d;}}
        hot(nearest);
      }
    });
  },{passive:true});
  frame.addEventListener('pointerleave',()=>{
    previous=null;art.style.removeProperty('--circuit-x');art.style.removeProperty('--circuit-y');art.style.removeProperty('--circuit-shift-x');art.style.removeProperty('--circuit-shift-y');hot(null);
  });
  queue();
})();
