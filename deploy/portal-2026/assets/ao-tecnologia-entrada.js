'use strict';
(() => {
 const root=document.documentElement, narrow=matchMedia('(max-width:860px)');
 const menu=document.querySelector('.menu-button'), nav=document.getElementById('ao-primary-menu');
 let expanded=false;
 function sync(){
  menu.hidden=!narrow.matches;nav.hidden=narrow.matches&&!expanded;
  menu.setAttribute('aria-expanded',String(narrow.matches&&expanded));
  menu.setAttribute('aria-label',expanded?'Fechar menu':'Abrir menu');
 }
 function hideMenu(focus=false){expanded=false;sync();if(focus&&narrow.matches)menu.focus();}
 menu.addEventListener('click',()=>{expanded=!expanded;sync();if(expanded)nav.querySelector('a')?.focus();});
 nav.addEventListener('click',e=>{if(e.target.closest('a'))hideMenu();});
 narrow.addEventListener('change',()=>hideMenu());
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded)hideMenu(true);});sync();
 const theme=document.querySelector('.theme-button');
 function setTheme(dark){
  root.dataset.techTheme=dark?'dark':'light';
  theme.setAttribute('aria-pressed',String(!dark));theme.setAttribute('aria-label',dark?'Ativar tema claro':'Ativar tema escuro');
  document.querySelector('meta[name=theme-color]').content=dark?'#0e1820':'#e7eceb';
 }
 theme.hidden=false;theme.addEventListener('click',()=>setTheme(root.dataset.techTheme!=='dark'));
 window.addEventListener('pageshow',e=>{if(e.persisted)setTheme(true);});
 const dialog=document.getElementById('busca-tech'), input=document.getElementById('busca-termo');
 const status=document.getElementById('busca-status'), results=document.getElementById('busca-resultados');
 const trigger=document.querySelector('.search-trigger'), close=dialog.querySelector('.search-close');
 const entries=[
  ['Suporte de informática','suporte-informatica.html','Computadores, impressoras e internet','pc computador travando lento virus teclado impressora'],
  ['Preparar um briefing','negocios.html#solicitar','Descreva seu projeto, sem enviar automaticamente','desenvolvimento software cotacao orçamento programa aplicativo criar sistema'],
  ['Marketing digital','marketing-digital.html','Conteúdo, captação e edição para comércios','reels fotografia vídeo filme arte legenda social instagram publicação'],
  ['Central de Downloads','suporte-informatica.html#downloads','Programas, drivers e sistemas','baixar aplicativos navegador linux windows macos driver'],
  ['Formatar o computador','servico-formatacao.html#pacotes','Compare os pacotes antes de agendar','windows formatação reinstalação sistema limpar'],
  ['Suporte remoto','suporte-informatica.html?servico=remoto#orcamento','Ajuda pela internet, com sua autorização','anydesk atendimento online computador'],
  ['Suporte para comércios','servico-lojas.html','Atendimento para lojas e outras empresas','suporte comércio caixa posto rede mercado empresa'],
  ['Suporte de impressoras','servico-impressoras.html','Conexão e configuração de impressoras','impressora impressão scanner fila toner'],
  ['Preços do Suporte','valores-informatica.html','Serviços e valores atuais da página','preços orçamento custo pacotes formatação'],
  ['Data Bridge','data-bridge.html','Demonstração gratuita de conversão de arquivos','dados csv json tsv planilha converter limpeza'],
  ['Vitrine de software','loja-digital.html#ferramentas','Demonstrações, amostras e produtos em preparação','softwares loja ferramentas comprar pro'],
  ['Sites e catálogos','solucao-sites.html','Páginas institucionais, catálogos e divulgação','site criar página e-commerce landing presença digital'],
  ['Sistemas e aplicativos','solucao-sistemas.html','Pedidos, estoque e rotinas do negócio','desenvolver software aplicativo pdv estoque automação'],
  ['APIs e integrações','apis-integracoes.html','Conecte os sistemas que você já usa','api dados integração automação pdv'],
  ['Cursos de informática','alpha-academy.html#informatica','Amostras da Alfa Academy','curso informática aprender professor aluno']
 ];
 const normal=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
 function paint(){
  const words=normal(input.value).split(/\s+/).filter(Boolean);
  const matches=words.length?entries.filter(row=>words.every(word=>normal(row.join(' ')).includes(word))).slice(0,10):entries.slice(0,5);
  results.replaceChildren();
  for(const [title,href,detail] of matches){
   const li=document.createElement('li'), a=document.createElement('a'), small=document.createElement('small');
   a.href=href;a.textContent=title;small.textContent=detail;a.append(small);li.append(a);results.append(li);
  }
  status.textContent=words.length?(matches.length?`${matches.length} ${matches.length===1?'resultado':'resultados'}`:'Não encontrei. Tente outro termo ou veja os atalhos abaixo no site.'):'Sugestões para começar.';
 }
 function open(){if(dialog.open)return;hideMenu();paint();dialog.showModal();input.focus();}
 if(typeof dialog.showModal==='function'){
  trigger.addEventListener('click',e=>{if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();open();});
  close.addEventListener('click',()=>dialog.close());input.addEventListener('input',paint);
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();}});
  dialog.addEventListener('close',()=>trigger.focus());
  const params=new URLSearchParams(location.search);if(params.get('buscar')==='1'||location.hash==='#buscar')open();
 }
})();
