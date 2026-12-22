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
  const certRoot=document.querySelector('[data-cert-root]');
  const answer=()=>new FormData(certRoot.querySelector('form'));
  const cert=window.AOCertificate.mount(certRoot,()=>{const data=answer();return {issuer:"Alfa Academy",student:'Alex Exemplo',course:"Informática aplicada — demonstração",trail:"Do problema à primeira solução",hours:'1 hora (fictícia)',date:new Intl.DateTimeFormat('pt-BR',{dateStyle:'long'}).format(new Date()),demo:true,complete:isComplete()&&['q1','q2','q3'].every(k=>data.has(k)),score:['q1','q2','q3'].filter(k=>data.get(k)==='1').length,total:3};});
  certRoot.querySelector('form').addEventListener('change',()=>cert.sync());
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
    cert.sync();
  }
  el('progresso').addEventListener('change', render);
  el('trilha').querySelector('.lessons').addEventListener('change', render);
  render();
})();
