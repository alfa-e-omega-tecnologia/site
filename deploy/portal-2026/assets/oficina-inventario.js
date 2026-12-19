'use strict';
const g = id => document.getElementById(id);
const qs=g('app-q'), cats=g('app-cat'), system=g('app-os');
const all=[...document.querySelectorAll('.app-entry')];
const selected=new Map(), wa=g('app-ped-wa'), base=wa.href;
const fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
g('app-filtros').hidden=false;g('app-count').hidden=false;g('app-pedido').hidden=false;
function filter(){
 const words=fold(qs.value).trim().split(/\s+/).filter(Boolean);
 for(const card of all) card.hidden=Boolean((system.value&&!card.dataset.platforms.split(',').includes(system.value))||
   (cats.value&&card.dataset.group!==cats.value)||words.some(w=>!fold(card.textContent).includes(w)));
 const count=all.filter(card=>!card.hidden).length;
 g('app-count').textContent=count===1?'1 referência':count+' referências';
 g('app-empty').hidden=count!==0;
}
function render(warning){
 const names=[...selected.values()];
 g('app-ped-list').replaceChildren(...names.map(name=>{const li=document.createElement('li');li.textContent=name;return li;}));
 g('app-ped-status').textContent=warning||(names.length?names.length+' de 5 programas escolhidos.':'Nenhum programa escolhido.');
 wa.hidden=names.length===0;
 const url=new URL(base);
 if(names.length)url.searchParams.set('text','Olá! Quero consultar uma formatação personalizada na Oficina Digital da Alfa e Ômega. Gostaria de avaliar: '+names.join(', ')+'. Meu sistema e modelo do computador: ____.');
 wa.href=url.href;
}
for(const card of all){
 const label=card.querySelector('.app-select'), check=label.querySelector('input'), id=card.dataset.app;
 label.hidden=false;
 check.addEventListener('change',()=>{
  if(check.checked && selected.size>=5){check.checked=false;render('Limite de cinco programas. Tire um da lista antes de escolher outro.');return;}
  if(check.checked)selected.set(id,card.querySelector('h3').textContent);
  else selected.delete(id);
  render();
 });
}
g('app-ped-clear').addEventListener('click',()=>{selected.clear();all.forEach(c=>{c.querySelector('input').checked=false;});render();});
for(const e of [qs,cats,system]){e.addEventListener('input',filter);e.addEventListener('change',filter);}
filter();render();
