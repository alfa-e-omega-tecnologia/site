(() => {
  const panel=document.getElementById('filtro');
  const q=document.getElementById('consulta');
  const kind=document.getElementById('formato');
  const reset=document.getElementById('limpar');
  const status=document.getElementById('resultado');
  const empty=document.getElementById('vazio');
  const cards=[...document.querySelectorAll('#acervo article[data-kind]')];
  const clean = value => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  function filter() {
    const terms=clean(q.value).split(/\s+/).filter(Boolean);
    let count=0;
    for(const card of cards) {
      const category=card.dataset.kind;
      const needle=clean(card.textContent+' '+category);
      card.hidden=(kind.value!==''&&kind.value!==category)||!terms.every(term=>needle.includes(term));
      if(!card.hidden) count++;
    }
    empty.hidden=count!==0;
    status.textContent=count===1?'1 referência no catálogo':count+' referências no catálogo';
  }
  q.addEventListener('input',filter);
  kind.addEventListener('change',filter);
  reset.addEventListener('click',()=>{q.value='';kind.value='';filter();q.focus()});
  panel.addEventListener('submit',event=>{event.preventDefault();filter()});
  panel.hidden=false;
  filter();
})();
