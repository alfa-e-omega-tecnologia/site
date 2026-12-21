'use strict';
(() => {
  const key = 'alfa-academy-demonstracao-v1';
  const el = (id) => document.getElementById(id);
  const inputs = [...document.querySelectorAll('input[data-aula]')];
  const guardar = el('guardar');
  const storage = {
    get() { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; } },
    remove() { try { localStorage.removeItem(key); return true; } catch { return false; } },
    save(marked) { try { localStorage.setItem(key, JSON.stringify({ marked })); return true; } catch { return false; } }
  };
  const saved = storage.get();
  if (Array.isArray(saved?.marked)) {
    guardar.checked = true;
    for (const item of inputs) item.checked = saved.marked.includes(item.dataset.aula);
  }
  el('progresso').hidden = false;
  for (const item of inputs) item.closest('label').hidden = false;

  const isComplete = () => inputs.length === 3 && inputs.every((input) => input.checked);
  const today = () => new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' }).format(new Date());
  function render() {
    const marked = inputs.filter((item) => item.checked).map((item) => item.dataset.aula);
    const ready = isComplete();
    let privacy = 'Sem guardar: o progresso é descartado ao sair ou recarregar.';
    if (guardar.checked) {
      if (storage.save(marked)) privacy = 'Marcações guardadas apenas neste navegador. Desmarque para apagá-las.';
      else {
        guardar.checked = false;
        privacy = 'O navegador não permitiu guardar. As marcações valem apenas nesta sessão.';
      }
    } else if (!storage.remove()) privacy = 'O navegador bloqueou o acesso ao armazenamento.';
    el('estado-local').textContent = privacy;
    el('andamento').value = marked.length;
    el('andamento-texto').textContent = `${marked.length} de 3 aulas concluídas.`;
    el('certificado-estado').textContent = ready ? 'Certificado fictício desbloqueado. Nenhum dado pessoal foi pedido.' : 'Marque todas as aulas como concluídas para liberar o exemplo.';
    el('certificado-acoes').hidden = !ready;
    el('certificado-ficha').hidden = !ready;
    el('certificado-data').textContent = ready ? 'Gerado em ' + today() : '';
  }
  el('progresso').addEventListener('change', render);
  el('trilha').querySelector('.lessons').addEventListener('change', render);
  el('imprimir').addEventListener('click', () => { if (isComplete()) window.print(); });
  el('baixar').addEventListener('click', () => {
    if (!isComplete()) return;
    const date = today().replace(/[&<>]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="760" viewBox="0 0 1080 760" role="img" aria-labelledby="titulo desc"><title id="titulo">Certificado demonstrativo da Alfa Academy</title><desc id="desc">Certificado de exemplo para Alex Exemplo, sem validação oficial.</desc><rect width="1080" height="760" fill="#f7ebd8"/><rect x="32" y="32" width="1016" height="696" rx="14" fill="none" stroke="#79583b" stroke-width="3"/><rect x="44" y="44" width="992" height="672" rx="12" fill="none" stroke="#79583b"/><g text-anchor="middle" font-family="sans-serif" fill="#37281c"><text x="540" y="133" font-size="24" fill="#783c25" font-weight="700">DEMONSTRAÇÃO · SEM VALIDAÇÃO OFICIAL</text><text x="540" y="217" font-size="28">Alfa Academy</text><text x="540" y="305" font-size="49" font-weight="700">Certificado de exemplo</text><text x="540" y="391" font-size="33">Alex Exemplo</text><text x="540" y="441" font-size="22">Estudante fictício · Trilha demonstrativa</text><text x="540" y="493" font-size="29" font-weight="700">Do problema à primeira solução</text><text x="540" y="565" font-size="21">Gerado em ${date}</text><text x="540" y="641" font-size="20">Não comprova formação e não possui código de validação.</text></g></svg>`;
    const href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = href;
    a.download = 'alfa-academy-certificado-demonstracao.svg';
    a.click();
    setTimeout(() => URL.revokeObjectURL(href), 2000);
  });
  render();
})();
