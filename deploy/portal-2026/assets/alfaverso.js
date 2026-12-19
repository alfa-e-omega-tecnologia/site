(() => {
  'use strict';
  const cards=[...document.querySelectorAll('[data-av-kind]')];
  const filters=[...document.querySelectorAll('[data-av-filter]')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const type=btn.dataset.avFilter;
    filters.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
    cards.forEach(el=>{el.hidden=type!=='todos'&&el.dataset.avKind!==type;});
  }));
  document.querySelector('#av-filters').hidden=false;
  const game=document.querySelector('#av-game'),progress=document.querySelector('#av-progress');
  const feedback=document.querySelector('#av-feedback'),check=document.querySelector('#av-check');
  const reset=document.querySelector('#av-reset'),save=document.querySelector('#av-save');
  const controls=[...document.querySelectorAll('[data-av-signal]')];
  const labels={coral:'Coral',indigo:'Índigo',ambar:'Âmbar'},target=['coral','indigo','ambar'];
  const key='alfa.alfaVerso.sinais.v1';
  const validOrder=arr=>Array.isArray(arr)&&arr.length<=3&&new Set(arr).size===arr.length&&arr.every(item=>Object.hasOwn(labels,item));
  const correct=arr=>arr.length===3&&arr.every((v,i)=>v===target[i]);
  let order=[],solved=false,storageOk=true;
  function unavailable(){storageOk=false;save.textContent='Armazenamento indisponível. O progresso dura só nesta aba.';}
  try{
    const raw=localStorage.getItem(key);
    if(raw){try{const v=JSON.parse(raw);if(v&&validOrder(v.order)){order=v.order;solved=v.solved===true&&correct(order);}}catch{}}
  }catch{unavailable();}
  function persist(){if(!storageOk)return;try{localStorage.setItem(key,JSON.stringify({order,solved}));}catch{unavailable();}}
  function render(){
    progress.textContent='Ordem escolhida: '+(order.length?order.map(x=>labels[x]).join(' → ')+'.':'nenhuma.');
    check.disabled=solved||order.length!==3;
    controls.forEach(btn=>{const chosen=order.includes(btn.dataset.avSignal);btn.setAttribute('aria-pressed',String(chosen));btn.disabled=solved||chosen;});
    reset.textContent=solved?'Jogar de novo':'Limpar sequência';
  }
  controls.forEach(btn=>btn.addEventListener('click',()=>{
    if(solved||order.includes(btn.dataset.avSignal)||order.length>=3)return;
    order.push(btn.dataset.avSignal);render();persist();
    (controls.find(el=>!el.disabled)||check).focus();
    feedback.textContent=order.length===3?'Pronto para conferir a ordem.':'Escolha a próxima lanterna.';
  }));
  check.addEventListener('click',()=>{
    if(order.length!==3||solved)return;
    if(correct(order)){solved=true;feedback.textContent='Missão concluída. O mapa voltou ao cais!';render();persist();}
    else feedback.textContent='Ainda não. Consulte as pistas e limpe a sequência para tentar outra vez.';
    reset.focus();
  });
  reset.addEventListener('click',()=>{order=[];solved=false;feedback.textContent='Sequência limpa. Escolha as três lanternas.';render();persist();controls[0]?.focus();});
  if(solved)feedback.textContent='Sua missão foi concluída neste navegador.';
  else if(order.length)feedback.textContent='Sua sequência anterior foi restaurada.';
  game.hidden=false;render();
})();
