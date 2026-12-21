(function () {
  'use strict';
  var root = document.getElementById('diagnostico-guiado');
  if (!root || root.dataset.sdDiagReady) return;

  var controls = root.querySelector('[data-sd-diag-controls]');
  var choice = root.querySelector('[data-sd-diag-choice]');
  var status = root.querySelector('[data-sd-diag-status]');
  var topics = Array.from(root.querySelectorAll('[data-sd-diag-topic]'));
  if (!controls || !choice || !status || !topics.length) return;

  function render() {
    var selected = topics.find(function (topic) {
      return topic.dataset.sdDiagTopic === choice.value;
    });
    topics.forEach(function (topic) {
      topic.hidden = Boolean(selected && topic !== selected);
    });
    if (selected) selected.open = true;
    status.textContent = selected
      ? 'Orientação selecionada: ' + selected.querySelector('summary').textContent.trim() + '.'
      : 'Todos os sintomas disponíveis.';
  }

  choice.addEventListener('change', render);
  render();
  controls.hidden = false;
  root.dataset.sdDiagReady = 'true';
}());;

(() => {
  'use strict';
  const section = document.getElementById('comparar-formatacao');
  if (!section) return;
  const controls = section.querySelector('[data-sd-comparador-controles]');
  if (!controls) return;
  const backup = controls.querySelector('[name="sd-comparador-backup"]');
  const programs = controls.querySelector('[name="sd-comparador-programas"]');
  const result = controls.querySelector('[data-sd-comparador-recomendacao]');
  const quote = controls.querySelector('[data-sd-comparador-orcamento]');
  const reasons = {
    simples: 'para quem já salvou os arquivos e não precisa reinstalar jogos nem programas pagos.',
    backup: 'para guardar e restaurar os arquivos combinados, até 200 GB.',
    personalizada: 'para instalar jogos e programas pagos compatíveis com suas licenças.'
  };
  const packages = Object.fromEntries(
    Array.from(section.querySelectorAll('[data-sd-pacote]'), (item) => [
      item.dataset.sdPacote, { name: item.querySelector('h3'), link: item.querySelector('a') }
    ])
  );
  if (!backup || !programs || !result || !quote ||
      !Object.keys(reasons).every((key) => packages[key]?.name && packages[key].link)) return;

  const update = () => {
    const key = programs.checked ? 'personalizada' : backup.checked ? 'backup' : 'simples';
    const plan = packages[key];
    result.textContent = `Sugestão: ${plan.name.textContent.trim()}, ${reasons[key]}`;
    quote.setAttribute('href', plan.link.getAttribute('href'));
    quote.textContent = plan.link.textContent.trim();
  };

  controls.addEventListener('change', update);
  update();
  controls.hidden = false;
})();;

(() => {
  const guide = document.getElementById('guia-atendimento');
  if (!guide) return;
  const options = guide.querySelector('[data-ao-atendimento-options]');
  const status = guide.querySelector('[data-ao-atendimento-status]');
  const cards = [...guide.querySelectorAll('[data-ao-atendimento]')];
  if (!options || !status || !cards.length || options.children.length) return;
  const query = new URLSearchParams(window.location.search);
  const preferred = query.get('servico') === 'remoto' ? 'remoto' : query.get('modalidade');
  const start = cards.findIndex(card => card.dataset.aoAtendimento === preferred);
  const choices = cards.map((card, i) => {
    card.id = 'guia-atendimento-' + card.dataset.aoAtendimento;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sd-extra-choice';
    button.textContent = card.dataset.aoLabel;
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-controls', card.id);
    button.addEventListener('click', () => select(i, true));
    return button;
  });

  function select(index, announce) {
    cards.forEach((card, i) => {
      card.hidden = i !== index;
      choices[i].setAttribute('aria-pressed', String(i === index));
    });
    if (announce) {
      const step = cards[index].querySelector('p:nth-of-type(2)');
      status.textContent = cards[index].querySelector('h3').textContent + '. ' + step.textContent;
    }
  }

  options.append(...choices);
  options.hidden = false;
  status.hidden = false;
  select(start < 0 ? 0 : start, false);
})();;

'use strict';
(() => {
  const dialog=document.querySelector('#sd-explore'), original=document.querySelector('.sd-circuit-bg svg');
  if(!dialog?.showModal||!original)return;
  const box=dialog.querySelector('.sd-explore-board');
  const art=original.cloneNode(true);
  // Local copy of the same vector board; the SVG paint server IDs must stay unique.
  for(const el of art.querySelectorAll('[id]'))el.id+='-explore';
  for(const el of art.querySelectorAll('[fill],[stroke],[filter]'))for(const key of ['fill','stroke','filter']){
    const attr=el.getAttribute(key);
    if(attr?.startsWith('url(#'))el.setAttribute(key,attr.slice(0,-1)+'-explore)');
  }
  dialog.querySelector('[data-explore-illustration]').append(art);
  const paths={
    diag:['Diagnóstico','Se o computador travou ou ficou lento, descubra qual é o próximo passo antes de pensar em formatação.','#diagnostico-guiado','Ver diagnóstico guiado','#comparar-formatacao','Comparar formatação'],
    backup:['Backup','Antes de formatar ou trocar de computador, vale combinar o que precisa ser copiado e conferir se o plano inclui esse trabalho.','#apoio-backup','Entender o backup','#comparar-formatacao','Ver pacotes de formatação'],
    rede:['Rede e impressoras','Se o Wi-Fi cai ou a impressora não conecta, descubra o que checar primeiro e escolha a modalidade de atendimento.','#apoio-rede','Ver opções de rede','#guia-atendimento','Escolher atendimento'],
  };
  const buttons=[...dialog.querySelectorAll('[data-explore-pin]')];
  const learn=dialog.querySelector('#sd-explore-learn'), other=dialog.querySelector('#sd-explore-secondary');
  const close=dialog.querySelector('[data-explore-close]');
  const launchers=[...document.querySelectorAll('[data-explore-open]')];
  let trigger=null;
  function activate(key){
    if(!Object.hasOwn(paths,key))return;
    const [title,description,a,label,b,labelB]=paths[key];
    box.dataset.exploreMode=key;
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.explorePin===key));
    dialog.querySelector('#sd-explore-part').textContent=title;
    dialog.querySelector('#sd-explore-desc').textContent=description;
    learn.href=a;learn.textContent=label;
    other.href=b;other.textContent=labelB;
  }
  for(const button of buttons)button.addEventListener('click',()=>activate(button.dataset.explorePin));
  for(const button of launchers){
    button.hidden=false;
    button.addEventListener('click',()=>{
      trigger=button;
      activate(document.body.dataset.circuit==='backup'?'backup':document.body.dataset.circuit==='rede'?'rede':'diag');
      dialog.showModal();
      close.focus();
    });
  }
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{trigger?.focus({preventScroll:true});trigger=null;});
  for(const link of dialog.querySelectorAll('[data-explore-jump]'))link.addEventListener('click',event=>{
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    const section=document.getElementById(link.hash.slice(1));
    if(!section)return;
    event.preventDefault();
    // Don't restore the opener when the visitor deliberately follows a navigation link.
    trigger=null;dialog.close();
    if(!section.hasAttribute('tabindex'))section.tabIndex=-1;
    history.pushState(null,'',link.hash);
    section.scrollIntoView({block:'start',behavior:'instant'});
    section.focus({preventScroll:true});
    window.dispatchEvent(new Event('scroll'));
  });
  // Preselect the chosen modality only when this link explicitly asks for one.
  const value=new URLSearchParams(location.search).get('modalidade');
  const field=document.getElementById('modalidade');
  if(field&&['local','retirada','escritorio'].includes(value)&&!field.disabled){
    field.value=value;
    field.dispatchEvent(new Event('change',{bubbles:true}));
  }
})();
