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
  // Preselect the chosen modality only when this link explicitly asks for one.
  const value=new URLSearchParams(location.search).get('modalidade');
  const field=document.getElementById('modalidade');
  if(field&&['local','retirada','escritorio'].includes(value)&&!field.disabled){
    field.value=value;
    field.dispatchEvent(new Event('change',{bubbles:true}));
  }
})();
