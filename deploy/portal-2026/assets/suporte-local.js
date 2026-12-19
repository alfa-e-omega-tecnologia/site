'use strict';
const byId = id => document.getElementById(id);
const form = byId('pedido');
const service = byId('servico');
const device = byId('equipamento');
const issue = byId('sintoma');
const message = byId('mensagem');
const panel = byId('mensagem-painel');
const status = byId('retorno');
const whatsapp = byId('whatsapp');
const whatsappBase = whatsapp.href;
const params = new URLSearchParams(location.search);
const packField = byId('pacote-campo');
const pack = byId('pacote-formatacao');
const packageLabels = Object.freeze({simples:'Simples',backup:'Com backup',personalizada:'Personalizada'});
const formatService = 'Formatação e sistemas';
const serviceOptions = {"backup": {"label": "Backup e migração", "topics": ["Salvar arquivos antes da formatação", "Migrar pra outro computador", "Disco com falha"]}, "diagnostico": {"label": "Lentidão e vírus", "topics": ["PC lento ou travando", "Suspeita de vírus", "Sistema não inicia"]}, "programas": {"label": "Programas", "topics": ["Programas do dia a dia", "Programas pagos", "Jogos"]}, "lojas": {"label": "Suporte para lojas", "topics": ["Caixa e impressora", "Computador do balcão", "Rede da loja"]}, "upgrade": {"label": "Orientação de upgrade", "topics": ["SSD", "Memória RAM", "Ainda não sei o que trocar"]}, "wifi": {"label": "Wi-Fi e roteadores", "topics": ["Melhorar o sinal", "Configurar equipamento", "Ver se é a operadora"]}, "sites": {"label": "Sites e catálogos", "topics": ["Site de apresentação", "Catálogo de produtos", "Projeto sob medida"]}, "sistemas": {"label": "Sistemas para lojas", "topics": ["Pedidos e atendimento", "Estoque e reposição", "Ordens de serviço"]}, "aplicativos": {"label": "Aplicativos e automações", "topics": ["Aplicativo web", "Automação de rotina", "Integração"]}, "dados": {"label": "Planilhas e dados", "topics": ["Conferir uma planilha", "Organizar arquivos e dados", "Preparar uma migração"]}};
serviceOptions.impressora={label:'Configuração de impressora',topics:['Instalar por USB','Conectar na rede local','Corrigir fila ou driver']};
const rates = Object.freeze({"Ajuda com um download autorizado": "S09 · R$ 25 como referência para revisão. Até 20 min para um download gratuito de fonte autorizada. Não inclui cópia de filmes ou contorno de DRM. Se já está incluído na instalação S04, não cobre novamente.", "Instalação de um driver oficial": "S10 · R$ 55 como referência para revisão. Até 30 min para um driver de fonte oficial, com teste. Se já está incluído na formatação ou no serviço de impressão, não cobre novamente.", "Configuração de um programa especial": "S11 · R$ 70 como referência para revisão. Até 45 min para configurar um programa; a licença é do cliente. Fora do escopo ou do tempo, faça novo orçamento. Confirme a licença e peça novo aceite antes de qualquer tarefa extra."});
Object.assign(serviceOptions,{"jogo": {"label": "Instalação de jogo", "topics": []}, "jogos3": {"label": "Instalação de três jogos", "topics": []}, "filme": {"label": "Download de filme", "topics": []}, "filmes5": {"label": "Pacote de cinco filmes", "topics": []}, "serie": {"label": "Download de série por temporada", "topics": []}, "musica": {"label": "Gravação de música por GB", "topics": []}});
const mediaRates=Object.freeze({"Instalação de jogo": "R$ 40", "Instalação de três jogos": "R$ 100", "Download de filme": "R$ 5", "Pacote de cinco filmes": "R$ 20", "Download de série por temporada": "R$ 20", "Gravação de música por GB": "R$ 20"});
const priceKeyByLabel={"Instalação de jogo": "jogo", "Instalação de três jogos": "jogos3", "Download de filme": "filme", "Pacote de cinco filmes": "filmes5", "Download de série por temporada": "serie", "Gravação de música por GB": "musica"};
const modality=byId('modalidade');
const modalityLabels=Object.freeze({local:'Suporte no local ('+(window.AOPrecos?.format(window.AOPrecos.get('local-visit'),true)??'R$ 20')+' se o suporte for realizado)',retirada:'Retirada e devolução (sem taxa)',escritorio:'Entrega no escritório (endereço no agendamento)'});
Object.assign(serviceOptions,{"peca-microfone": {"label": "Microfones", "topics": []}, "peca-pc": {"label": "PC completo", "topics": []}, "peca-ring-light": {"label": "Ring lights", "topics": []}, "live": {"label": "Configuração de estação de live com OBS Studio", "topics": []}});
const serviceKey = params.get('servico');
const selectedTopic = params.get('interesse');
if (serviceKey === 'formatacao') {
  service.value = formatService;
  const chosen = params.get('pacote');
  if (chosen && Object.hasOwn(packageLabels, chosen)) pack.value = chosen;
} else if (serviceKey && Object.hasOwn(serviceOptions,serviceKey)) {
  const config = serviceOptions[serviceKey];
  service.value = config.label;
  if (serviceKey==='sites'&&selectedTopic==='presenca') issue.value='Quero um orçamento para o pacote Presença Digital: site e organização inicial do Instagram.'+'\nPáginas desejadas: ';
  else if (/^[123]$/.test(selectedTopic ?? '')) issue.value = config.topics[Number(selectedTopic)-1] ?? '';
}
function resetPreview() {
  panel.hidden = true;
  message.value = '';
  whatsapp.href = whatsappBase;
  status.textContent = '';
}
const deviceField = byId('equipamento-campo');
const syncDevice = () => {
  const scoped = service.selectedOptions[0]?.parentElement?.tagName === 'OPTGROUP';
  const productOnly = ["Microfones", "PC completo", "Ring lights"].includes(service.value);
  const notNeeded = scoped || productOnly;
  deviceField.hidden = notNeeded;
  device.disabled = notNeeded;
  device.required = !notNeeded && service.value !== serviceOptions.lojas.label;
  if (modality) { byId('modalidade-campo').hidden=notNeeded; modality.disabled=notNeeded; }
  if (packField && pack) {
    const isFormat = service.value === formatService;
    packField.hidden = !isFormat;
    pack.disabled = !isFormat;
    if (!isFormat) pack.value = '';
  }
};
form.addEventListener('input', () => { syncDevice(); resetPreview(); });
syncDevice();
document.querySelectorAll('[data-servico]').forEach(link => {
  link.addEventListener('click', () => {
    service.value = link.dataset.servico;
    syncDevice();
    resetPreview();
  });
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  message.value = [
    'Olá! Gostaria de informações sobre um serviço da Alfa e Ômega Tecnologia.',
    'Área: ' + (['Sites e catálogos','Sistemas para lojas','Aplicativos e automações','Planilhas e dados'].includes(service.value)
      ? 'Desenvolvimento sob medida'
      : service.selectedOptions[0]?.parentElement?.tagName === 'OPTGROUP' ? 'Formação' : 'Suporte de informática'),
    'Serviço: ' + service.value,
    Object.hasOwn(rates,service.value) ? rates[service.value].replace(/R\$ \d+/,m=>{const k={'R$ 25':'download','R$ 55':'driver','R$ 70':'especial'}[m];return window.AOPrecos?.format(window.AOPrecos.get(k),true)??m;}) : '',
    Object.hasOwn(mediaRates,service.value) ? 'Valor de referência: '+(window.AOPrecos?.format(window.AOPrecos.get(priceKeyByLabel[service.value]),true)??mediaRates[service.value]) : '',
    modality && !modality.disabled && Object.hasOwn(modalityLabels,modality.value) ? 'Modalidade: '+modalityLabels[modality.value] : '',
    pack && !pack.disabled && Object.hasOwn(packageLabels,pack.value) ? 'Pacote: ' + packageLabels[pack.value] + (window.AOPrecos ? ' · ' + window.AOPrecos.format(window.AOPrecos.get(pack.value),true) : '') : '',
    device.disabled || !device.value ? '' : 'Equipamento: ' + device.value,
    issue.value.trim() ? 'O que está acontecendo: ' + issue.value.trim() : '',
    'Como funciona a avaliação e qual é o prazo estimado?'
  ].filter(Boolean).join('\n');
  const url = new URL(whatsappBase);
  url.searchParams.set('text', message.value);
  whatsapp.href = url.href;
  panel.hidden = false;
  message.focus({preventScroll:true});
  status.textContent = 'Mensagem montada. Nenhum dado foi enviado.';
});
byId('copiar').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Mensagem copiada.';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'Texto selecionado. Use a opção Copiar do seu dispositivo.';
  }
});
byId('baixar').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([message.value], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pedido-suporte-informatica.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Download da mensagem solicitado.';
});
