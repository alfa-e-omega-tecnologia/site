'use strict';
(() => {
 const translations = {"stationTitle":["Tecnologia feita para funcionar.","Technology built to work.","Tecnología hecha para funcionar."],"stationLead":["Da assistência ao computador ao desenvolvimento de sistemas, inteligência artificial e integrações: encontre o serviço, o produto ou o conhecimento que você precisa.","From computer support to software development, artificial intelligence and integrations: find the service, product or knowledge you need.","Desde el soporte informático hasta el desarrollo de sistemas, inteligencia artificial e integraciones: encuentra el servicio, producto o conocimiento que necesitas."],"stationLabel":["CENTRAL DE TECNOLOGIA","TECHNOLOGY HUB","CENTRO DE TECNOLOGÍA"],"stationLocal":["Suporte local e remoto autorizado","Local and authorized remote support","Soporte local y remoto autorizado"],"stationGlobal":["Projetos sob medida · avaliação de escopo","Custom projects · scope assessment","Proyectos a medida · evaluación de alcance"],"stationMap":["Quatro caminhos. Um só portal.","Four paths. One hub.","Cuatro caminos. Un portal."],"stationMapDesc":["Escolha o que precisa e siga direto ao conteúdo.","Choose what you need and go straight to it.","Elige lo que necesitas y accede directamente."],"wikiTitle":["Wiki de tecnologia","Technology wiki","Wiki de tecnología"],"wikiDesc":["Guias para computadores, rede e impressoras; programas gratuitos e pagos por sistema operacional.","Computer, network and printer guides; free and paid software by operating system.","Guías de computadoras, redes e impresoras; programas gratuitos y de pago por sistema operativo."],"wikiCTA":["Abrir Wiki","Open wiki","Abrir wiki"],"wikiMatrix":["62 programas · 17 categorias","62 programs · 17 categories","62 programas · 17 categorías"],"wikiTrouble":["10 guias de resolução e instalação","10 troubleshooting and installation guides","10 guías de resolución e instalación"],"stationSectors":["21 setores · 105 aplicações possíveis","21 industries · 105 potential applications","21 sectores · 105 aplicaciones posibles"],"stationMarketing":["Marketing e conteúdo","Marketing and content","Marketing y contenido"],"stationMarketDesc":["Sites, sistemas, APIs, IA e automações. Marketing e produção de conteúdo fazem parte de projetos sob medida.","Websites, systems, APIs, AI and automation. Marketing and content production are part of custom projects.","Sitios, sistemas, API, IA y automatización. Marketing y producción de contenido forman parte de proyectos a medida."],"stationDownloadDesc":["Programas, sistemas operacionais e drivers com fontes oficiais; instalação assistida conforme o serviço.","Programs, operating systems and drivers from official sources; installation assistance according to the service.","Programas, sistemas operativos y controladores de fuentes oficiales; instalación asistida según el servicio."],"stationQuote":["Ver serviços e preços","View services and prices","Ver servicios y precios"],"stationReference":["Explorar aplicações","Explore applications","Explorar aplicaciones"],"stationNotice":["Aplicações de referência não são produtos prontos nem contratos firmados.","Reference applications are not ready-made products or signed contracts.","Las aplicaciones de referencia no son productos terminados ni contratos firmados."],"stationProof":["EXPERIMENTE / DATA BRIDGE","TRY IT / DATA BRIDGE","PRUÉBALO / DATA BRIDGE"],
  "academyTitle": ["Aprenda informática, use IA e crie suas ferramentas", "Learn computing, use AI and build your own tools", "Aprende informática, usa IA y crea tus herramientas"],
  "academyPitch": ["Explore as amostras de informática. Inteligência artificial aplicada e criação de ferramentas também fazem parte das próximas formações da Academy.", "Explore the computing samples now. Applied artificial intelligence and tool building are part of the Academy’s upcoming courses.", "Explora las muestras de informática. La inteligencia artificial aplicada y la creación de herramientas también forman parte de las próximas formaciones de la Academy."],
  "academyExplore": ["Explorar amostras de cursos", "Explore course samples", "Explorar muestras de cursos"],
  "academyFour": ["Quatro amostras abertas", "Four open samples", "Cuatro muestras abiertas"],
  "academyZero": ["Informática do zero", "Computing from scratch", "Informática desde cero"],
  "academyStudents": ["Tecnologia para alunos", "Technology for students", "Tecnología para estudiantes"],
  "academyTeachers": ["Tecnologia para professores", "Technology for teachers", "Tecnología para docentes"],
  "academyBusiness": ["Informática para comércios", "Computing for small shops", "Informática para comercios"],
  "academyEnrollment": ["Matrículas para cursos completos ainda não abertas.", "Enrollment for full courses is not open yet.", "Las inscripciones para los cursos completos aún no están abiertas."],

  "quickDownload": ["Encontre programas, utilitários e instaladores.", "Find programs, utilities and installers.", "Encuentra programas, utilidades e instaladores."],
  "quickPrices": ["Consulte valores e o que cada serviço inclui.", "See prices and what each service includes.", "Consulta precios y lo que incluye cada servicio."],
  "quickShops": ["Veja como atendemos computadores, caixas e redes da sua loja.", "See how we support your shop’s computers, checkouts and network.", "Conoce el soporte para computadoras, cajas y redes de tu comercio."],

  "needFix": ["Resolver um problema", "Fix a problem", "Resolver un problema"],
  "needBuild": ["Criar um sistema", "Build a system", "Crear un sistema"],
  "needGrow": ["Divulgar meu negócio", "Promote my business", "Promocionar mi negocio"],

  "miniLab": ["CONVERSÃO RÁPIDA", "QUICK CONVERSION", "CONVERSIÓN RÁPIDA"],
  "labHint": ["Experimente com dois itens de exemplo.", "Try it with two sample items.", "Prueba con dos elementos de ejemplo."],
  "labFormat": ["Formato de saída", "Output format", "Formato de salida"],
  "labOutput": ["SAÍDA", "OUTPUT", "SALIDA"],
  "labStatus": ["2 linhas · sem envio de dados", "2 rows · no data sent", "2 filas · sin envío de datos"],

  "academyDesc": ["Conheça as amostras de informática da Alfa Academy.", "Explore Alfa Academy’s computing course samples.", "Explora las muestras de informática de Alfa Academy."],
  "footServices": ["Serviços", "Services", "Servicios"],
  "footExplore": ["Explore", "Explore", "Explora"],
  "footTop": ["Voltar ao topo", "Back to top", "Volver arriba"],

  "docTitle": [
    "Alfa e Ômega Tecnologia | Suporte, Software e Marketing",
    "Alfa e Ômega Tecnologia | IT Support, Software and Marketing",
    "Alfa e Ômega Tecnologia | Soporte, software y marketing"
  ],
  "meta": [
    "Suporte de informática em Nova Bandeirantes, software sob medida e marketing digital. Encontre o caminho certo na Alfa e Ômega Tecnologia.",
    "IT support in Nova Bandeirantes, custom software and digital marketing. Find the right service at Alfa e Ômega Tecnologia.",
    "Soporte informático en Nova Bandeirantes, software a medida y marketing digital. Encuentra lo que necesitas en Alfa e Ômega Tecnologia."
  ],
  "skip": [
    "Pular para o conteúdo",
    "Skip to content",
    "Saltar al contenido"
  ],
  "brand": [
    "Início da Alfa e Ômega Tecnologia",
    "Alfa e Ômega Tecnologia home",
    "Inicio de Alfa e Ômega Tecnologia"
  ],
  "menu": [
    "Menu",
    "Menu",
    "Menú"
  ],
  "primary": [
    "Menu da Tecnologia",
    "Technology navigation",
    "Menú de Tecnología"
  ],
  "support": [
    "Suporte",
    "IT support",
    "Soporte"
  ],
  "develop": ["Produtos e Projetos", "Products & Projects", "Productos y Proyectos"],
  "downloads": [
    "Downloads",
    "Downloads",
    "Descargas"
  ],
  "search": [
    "Buscar na Tecnologia",
    "Search technology services",
    "Buscar en Tecnología"
  ],
  "light": [
    "Ativar tema claro",
    "Switch to light theme",
    "Activar tema claro"
  ],
  "heroOne": [
    "Seu computador.",
    "Your computer.",
    "Tu computadora."
  ],
  "heroTwo": [
    "Seu negócio.",
    "Your business.",
    "Tu negocio."
  ],
  "heroThree": [
    "Tecnologia que ajuda.",
    "Technology that helps.",
    "Tecnología que ayuda."
  ],
  "lead": [
    "Resolva um problema de informática, encomende um software para sua rotina ou mostre melhor o seu negócio nas redes.",
    "Fix a computer problem, commission software for your day-to-day work, or show what your business does on social media.",
    "Resuelve un problema informático, encarga software para tu día a día o muestra mejor tu negocio en las redes."
  ],
  "needSupport": [
    "Preciso de suporte",
    "Get IT support",
    "Pedir soporte"
  ],
  "build": [
    "Quero desenvolver um sistema",
    "Build a custom system",
    "Desarrollar un sistema"
  ],
  "drawing": [
    "ΑΩ / OFICINA TECNOLÓGICA",
    "ΑΩ / TECHNOLOGY WORKSHOP",
    "ΑΩ / TALLER TECNOLÓGICO"
  ],
  "drawingSupport": [
    "01 / SUPORTE",
    "01 / SUPPORT",
    "01 / SOPORTE"
  ],
  "drawingCaption": [
    "Da bancada ao negócio",
    "From workbench to business",
    "Del taller al negocio"
  ],
  "original": [
    "DESENHO ORIGINAL",
    "ORIGINAL DRAWING",
    "DISEÑO ORIGINAL"
  ],
  "start": [
    "01 / Comece aqui",
    "01 / Start here",
    "01 / Empieza aquí"
  ],
  "need": [
    "O que você precisa fazer?",
    "What do you need to do?",
    "¿Qué necesitas hacer?"
  ],
  "supportTitle": [
    "Suporte de informática",
    "IT support",
    "Soporte informático"
  ],
  "supportDesc": [
    "Computador travando, Windows, backup, Wi‑Fi ou impressora. Atendimento em Nova Bandeirantes e suporte remoto com autorização.",
    "Help with a slow computer, Windows, backups, Wi‑Fi or printers. Local service in Nova Bandeirantes and remote support with your permission.",
    "Ayuda con una computadora lenta, Windows, copias de seguridad, Wi‑Fi o impresoras. Atención en Nova Bandeirantes y soporte remoto con tu autorización."
  ],
  "format": [
    "Pacotes de formatação",
    "Computer reset packages",
    "Planes de formateo"
  ],
  "remote": [
    "Suporte remoto",
    "Remote support",
    "Soporte remoto"
  ],
  "openSupport": [
    "Abrir Suporte",
    "Explore IT support",
    "Ver opciones de soporte"
  ],
  "devTitle": [
    "Desenvolvimento de software",
    "Software development",
    "Desarrollo de software"
  ],
  "devDesc": [
    "Sites, sistemas, automações e integrações sob medida. Você conta o problema; a gente combina escopo e orçamento antes de começar.",
    "Custom websites, systems, automations and integrations. Tell us what you need; we agree on the scope and budget before starting.",
    "Sitios web, sistemas, automatizaciones e integraciones a medida. Cuéntanos qué necesitas y acordamos el alcance y el presupuesto antes de empezar."
  ],
  "brief": [
    "Preparar meu briefing",
    "Outline my project",
    "Describir mi proyecto"
  ],
  "apis": [
    "APIs e integrações",
    "APIs and integrations",
    "API e integraciones"
  ],
  "viewDev": [
    "Ver desenvolvimento",
    "Explore development",
    "Ver opciones de desarrollo"
  ],
  "mktTitle": [
    "Marketing digital",
    "Digital marketing",
    "Marketing digital"
  ],
  "mktDesc": [
    "Captação, edição, artes e legendas para comércios. Avulso ou recorrente, com entregas e publicação combinadas antes.",
    "Photo and video production, editing, graphics and captions for businesses. One-off or ongoing work, with deliverables and publishing agreed in advance.",
    "Producción de foto y video, edición, diseño y textos para comercios. Trabajos puntuales o recurrentes, con entregas y publicaciones acordadas de antemano."
  ],
  "monthly": [
    "Conteúdo mensal",
    "Monthly content",
    "Contenido mensual"
  ],
  "quote": [
    "Pedir orçamento",
    "Request a quote",
    "Pedir presupuesto"
  ],
  "viewMarketing": [
    "Ver Marketing",
    "Explore marketing",
    "Ver opciones de marketing"
  ],
  "tools": [
    "03 / Ferramentas",
    "03 / Tools",
    "03 / Herramientas"
  ],
  "test": [
    "Teste antes de decidir.",
    "Try before you decide.",
    "Prueba antes de decidir."
  ],
  "demo": [
    "Demonstração disponível",
    "Demo available",
    "Demostración disponible"
  ],
  "productDesc": [
    "Converta e confira CSV, TSV e JSON de até 1 MB direto no navegador. Use os exemplos ou experimente com um arquivo sem dados pessoais.",
    "Convert and check CSV, TSV and JSON files up to 1 MB in your browser. Try a sample or use a file with no personal data.",
    "Convierte y revisa archivos CSV, TSV y JSON de hasta 1 MB en tu navegador. Usa las muestras o prueba con un archivo sin datos personales."
  ],
  "try": [
    "Testar gratuitamente",
    "Try for free",
    "Probar gratis"
  ],
  "showcase": [
    "Ver vitrine",
    "Browse the catalog",
    "Ver el catálogo"
  ],
  "synthetic": [
    "AMOSTRA SINTÉTICA",
    "SYNTHETIC SAMPLE",
    "MUESTRA SINTÉTICA"
  ],
  "input": [
    "ENTRADA · CSV",
    "INPUT · CSV",
    "ENTRADA · CSV"
  ],
  "output": [
    "SAÍDA · JSON",
    "OUTPUT · JSON",
    "SALIDA · JSON"
  ],
  "csv": [
    "item,quantidade\ncaderno,5\nlápis,12",
    "item,quantity\nnotebook,5\npencil,12",
    "artículo,cantidad\ncuaderno,5\nlápiz,12"
  ],
  "json": [
    "[\n  { \"item\": \"caderno\",\n    \"quantidade\": \"5\" },\n  ...\n]",
    "[\n  { \"item\": \"notebook\",\n    \"quantity\": \"5\" },\n  ...\n]",
    "[\n  { \"artículo\": \"cuaderno\",\n    \"cantidad\": \"5\" },\n  ...\n]"
  ],
  "samples": [
    "Amostras para baixar",
    "Download samples",
    "Descargar muestras"
  ],
  "pro": [
    "Data Bridge Pro: em desenvolvimento, sem venda",
    "Data Bridge Pro: in development, not for sale",
    "Data Bridge Pro: en desarrollo, no disponible para compra"
  ],
  "shortcuts": [
    "04 / Atalhos",
    "04 / Shortcuts",
    "04 / Accesos directos"
  ],
  "know": [
    "Já sabe o que procura?",
    "Know what you need?",
    "¿Ya sabes qué buscas?"
  ],
  "useful": [
    "Destinos úteis",
    "Useful links",
    "Enlaces útiles"
  ],
  "downloadCenter": [
    "Central de Downloads",
    "Download center",
    "Centro de descargas"
  ],
  "prices": [
    "Preços do Suporte",
    "IT support prices",
    "Precios de soporte"
  ],
  "shops": [
    "Suporte para comércios",
    "IT support for businesses",
    "Soporte para comercios"
  ],
  "courses": [
    "Procurando cursos?",
    "Looking for courses?",
    "¿Buscas cursos?"
  ],
  "academy": [
    "Ver amostras na Alfa Academy",
    "See Alfa Academy samples",
    "Ver muestras de Alfa Academy"
  ],
  "footer": [
    "Links de rodapé",
    "Footer links",
    "Enlaces del pie de página"
  ],
  "institution": [
    "Alfa e Ômega",
    "Alfa e Ômega",
    "Alfa e Ômega"
  ],
  "sitemap": [
    "Mapa do site",
    "Site map",
    "Mapa del sitio"
  ],
  "closeSearch": [
    "Fechar busca",
    "Close search",
    "Cerrar búsqueda"
  ],
  "what": [
    "O que você procura?",
    "What are you looking for?",
    "¿Qué buscas?"
  ],
  "example": [
    "Ex.: impressora, site, vídeo",
    "E.g. printer, website, video",
    "Ej.: impresora, sitio web, video"
  ],
  "institutionBack": [
    "Voltar ao site da Alfa e Ômega",
    "Back to the Alfa e Ômega site",
    "Volver al sitio de Alfa e Ômega"
  ],
  "openMenu": [
    "Abrir menu",
    "Open menu",
    "Abrir menú"
  ],
  "closeMenu": [
    "Fechar menu",
    "Close menu",
    "Cerrar menú"
  ],
  "dark": [
    "Ativar tema escuro",
    "Switch to dark theme",
    "Activar tema oscuro"
  ],
  "suggestions": [
    "Sugestões para começar.",
    "Suggestions to get started.",
    "Sugerencias para empezar."
  ],
  "noResults": [
    "Não encontrei. Tente outro termo ou veja os atalhos abaixo no site.",
    "No results. Try another term or use the shortcuts on this page.",
    "No encontramos resultados. Prueba con otra palabra o usa los accesos directos de esta página."
  ],
  "one": [
    "resultado",
    "result",
    "resultado"
  ],
  "many": [
    "resultados",
    "results",
    "resultados"
  ],
  "language": [
    "Idioma da página",
    "Page language",
    "Idioma de la página"
  ]
};
 const languages={pt:'pt-BR',en:'en',es:'es'};
 const select=document.querySelector('.language-select');
 const queryLocale=new URLSearchParams(location.search).get('lang');
 const validLocale=code=>Object.hasOwn(languages,code)?code:null;
 let saved=null;
 try{saved=localStorage.getItem('ao-tech-language');}catch{}
 let locale=validLocale(queryLocale)||validLocale(saved)||'pt';
 const langIndex=()=>({pt:0,en:1,es:2})[locale];
 const tr=key=>translations[key][langIndex()];
 function translate(){
  document.documentElement.lang=languages[locale];
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=tr(el.dataset.i18n);});
  for(const [tag,attr] of [['aria','aria-label'],['content','content'],['placeholder','placeholder']]){
   document.querySelectorAll('[data-i18n-'+tag+']').forEach(el=>el.setAttribute(attr,tr(el.getAttribute('data-i18n-'+tag))));
  }
  select.value=locale;
 }
 const root=document.documentElement, narrow=matchMedia('(max-width:1140px)');
 const menu=document.querySelector('.menu-button'), nav=document.getElementById('ao-primary-menu');
 let expanded=false;
 function sync(){
  menu.hidden=!narrow.matches;nav.hidden=narrow.matches&&!expanded;
  menu.setAttribute('aria-expanded',String(narrow.matches&&expanded));
  menu.setAttribute('aria-label',tr(expanded?'closeMenu':'openMenu'));
 }
 function hideMenu(focus=false){expanded=false;sync();if(focus&&narrow.matches)menu.focus();}
 menu.addEventListener('click',()=>{expanded=!expanded;sync();if(expanded)nav.querySelector('a')?.focus();});
 nav.addEventListener('click',e=>{if(e.target.closest('a'))hideMenu();});
 narrow.addEventListener('change',()=>hideMenu());
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded)hideMenu(true);});sync();
 const theme=document.querySelector('.theme-button');
 function setTheme(dark){
  root.dataset.techTheme=dark?'dark':'light';
  theme.setAttribute('aria-pressed',String(!dark));theme.setAttribute('aria-label',tr(dark?'light':'dark'));
  document.querySelector('meta[name=theme-color]').content=dark?'#0e1820':'#e7eceb';
 }
 theme.hidden=false;theme.addEventListener('click',()=>setTheme(root.dataset.techTheme!=='dark'));
 window.addEventListener('pageshow',e=>{if(e.persisted)setTheme(true);});
 const dialog=document.getElementById('busca-tech'), input=document.getElementById('busca-termo');
 const status=document.getElementById('busca-status'), results=document.getElementById('busca-resultados');
 const trigger=document.querySelector('.search-trigger'), close=dialog.querySelector('.search-close');
 const entries=[
["wiki-tecnologia.html",["Wiki de tecnologia","Guias e compatibilidade de 62 programas","wiki instalação computador impressora wifi linux mac windows jogos"],["Technology wiki","Guides and compatibility of 62 programs","wiki setup computer printer wifi linux mac windows games"],["Wiki de tecnología","Guías y compatibilidad de 62 programas","wiki instalación computadora impresora wifi linux mac windows juegos"]],
  [
    "suporte-informatica.html",
    [
      "Suporte de informática",
      "Computadores, impressoras e internet",
      "pc computador travando lento virus teclado impressora"
    ],
    [
      "IT support",
      "Computers, printers and internet",
      "slow broken laptop virus keyboard printer"
    ],
    [
      "Soporte informático",
      "Computadoras, impresoras e internet",
      "pc ordenador computadora lenta virus teclado impresora"
    ]
  ],
  [
    "negocios.html#solicitar",
    [
      "Preparar um briefing",
      "Descreva seu projeto, sem enviar automaticamente",
      "desenvolvimento software cotacao orçamento programa aplicativo criar sistema"
    ],
    [
      "Outline a project",
      "Describe your project without sending it automatically",
      "development software quote program app system"
    ],
    [
      "Describir un proyecto",
      "Describe tu proyecto sin enviarlo automáticamente",
      "desarrollo software cotización presupuesto programa aplicación sistema"
    ]
  ],
  [
    "negocios.html#marketing",
    [
      "Marketing digital",
      "Conteúdo, captação e edição para comércios",
      "reels fotografia vídeo filme arte legenda social instagram publicação"
    ],
    [
      "Digital marketing",
      "Content, production and editing for businesses",
      "reels photo video graphics captions social instagram"
    ],
    [
      "Marketing digital",
      "Contenido, producción y edición para comercios",
      "reels fotografía video diseño textos redes instagram"
    ]
  ],
  [
    "central-downloads.html",
    [
      "Central de Downloads",
      "Programas, drivers e sistemas",
      "baixar aplicativos navegador linux windows macos driver"
    ],
    [
      "Download center",
      "Programs, drivers and operating systems",
      "download apps browser linux windows macos driver"
    ],
    [
      "Centro de descargas",
      "Programas, controladores y sistemas operativos",
      "descargar aplicaciones navegador linux windows macos driver"
    ]
  ],
  [
    "servico-formatacao.html#pacotes",
    [
      "Formatar o computador",
      "Compare os pacotes antes de agendar",
      "windows formatação reinstalação sistema limpar"
    ],
    [
      "Reset a computer",
      "Compare the packages before booking",
      "windows format reinstall operating system cleanup"
    ],
    [
      "Formatear una computadora",
      "Compara los planes antes de agendar",
      "windows formateo reinstalación sistema limpiar"
    ]
  ],
  [
    "suporte-informatica.html?servico=remoto#orcamento",
    [
      "Suporte remoto",
      "Ajuda pela internet, com sua autorização",
      "anydesk atendimento online computador"
    ],
    [
      "Remote support",
      "Help online, with your permission",
      "anydesk computer troubleshooting"
    ],
    [
      "Soporte remoto",
      "Ayuda por internet, con tu permiso",
      "anydesk asistencia computadora"
    ]
  ],
  [
    "servico-lojas.html",
    [
      "Suporte para comércios",
      "Atendimento para lojas e outras empresas",
      "suporte comércio caixa posto rede mercado empresa"
    ],
    [
      "IT support for businesses",
      "Service for stores and other businesses",
      "cash register retail wifi network business shop"
    ],
    [
      "Soporte para comercios",
      "Atención para tiendas y otras empresas",
      "caja comercio red mercado negocio"
    ]
  ],
  [
    "servico-impressoras.html",
    [
      "Suporte de impressoras",
      "Conexão e configuração de impressoras",
      "impressora impressão scanner fila toner"
    ],
    [
      "Printer support",
      "Printer connection and setup",
      "printer printing scanner queue toner"
    ],
    [
      "Soporte para impresoras",
      "Conexión y configuración de impresoras",
      "impresora impresión escáner cola tóner"
    ]
  ],
  [
    "valores-informatica.html",
    [
      "Preços do Suporte",
      "Serviços e valores atuais da página",
      "preços orçamento custo pacotes formatação"
    ],
    [
      "IT support prices",
      "Current services and prices listed on the site",
      "price cost quote budget packages"
    ],
    [
      "Precios de soporte",
      "Servicios y precios publicados en el sitio",
      "precios presupuesto costo planes formateo"
    ]
  ],
  [
    "data-bridge.html",
    [
      "Data Bridge",
      "Demonstração gratuita de conversão de arquivos",
      "dados csv json tsv planilha converter limpeza"
    ],
    [
      "Data Bridge",
      "Free file conversion demo",
      "csv json tsv spreadsheet data conversion cleaning"
    ],
    [
      "Data Bridge",
      "Demostración gratuita de conversión de archivos",
      "datos csv json tsv hoja de cálculo convertir limpiar"
    ]
  ],
  [
    "negocios.html#portfolio",
    [
      "Vitrine de software",
      "Demonstrações, amostras e produtos em preparação",
      "softwares loja ferramentas comprar pro"
    ],
    [
      "Software catalog",
      "Demos, samples and products in development",
      "software shop tools buy pro"
    ],
    [
      "Catálogo de software",
      "Demostraciones, muestras y productos en desarrollo",
      "software tienda herramientas comprar pro"
    ]
  ],
  [
    "solucao-sites.html",
    [
      "Sites e catálogos",
      "Páginas institucionais, catálogos e divulgação",
      "site criar página e-commerce landing presença digital"
    ],
    [
      "Websites and catalogs",
      "Company sites, catalogs and promotion",
      "site page ecommerce landing digital presence"
    ],
    [
      "Sitios web y catálogos",
      "Sitios institucionales, catálogos y difusión",
      "sitio página comercio electrónico landing presencia digital"
    ]
  ],
  [
    "solucao-sistemas.html",
    [
      "Sistemas e aplicativos",
      "Pedidos, estoque e rotinas do negócio",
      "desenvolver software aplicativo pdv estoque automação"
    ],
    [
      "Business systems and apps",
      "Orders, stock and everyday workflows",
      "development software app pos inventory automation"
    ],
    [
      "Sistemas y aplicaciones",
      "Pedidos, inventario y operaciones del negocio",
      "desarrollo software aplicación punto de venta automatización"
    ]
  ],
  [
    "apis-integracoes.html",
    [
      "APIs e integrações",
      "Conecte os sistemas que você já usa",
      "api dados integração automação pdv"
    ],
    [
      "APIs and integrations",
      "Connect the systems you already use",
      "api data integration automation pos"
    ],
    [
      "API e integraciones",
      "Conecta los sistemas que ya usas",
      "api datos integración automatización punto de venta"
    ]
  ],
  [
    "alpha-academy.html#informatica",
    [
      "Cursos de informática",
      "Amostras da Alfa Academy",
      "curso informática aprender professor aluno"
    ],
    [
      "Computer courses",
      "Samples from Alfa Academy",
      "courses learn IT teacher student"
    ],
    [
      "Cursos de informática",
      "Muestras de Alfa Academy",
      "curso aprender informática profesor alumno"
    ]
  ]
];
 const normal=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
 function paint(){
  const words=normal(input.value).split(/\s+/).filter(Boolean);
  const localized=entries.map(([url,...labels])=>{
   const [title,detail]=labels[langIndex()];
   return [title,url,detail,labels.flat().join(' ')];
  });
  const matches=words.length?localized.filter(row=>words.every(word=>normal(row.join(' ')).includes(word))).slice(0,10):localized.slice(0,5);
  results.replaceChildren();
  for(const [title,href,detail] of matches){
   const li=document.createElement('li'), a=document.createElement('a'), small=document.createElement('small');
   a.href=href;a.textContent=title;small.textContent=detail;a.append(small);li.append(a);results.append(li);
  }
  status.textContent=words.length?(matches.length?`${matches.length} ${tr(matches.length===1?'one':'many')}`:tr('noResults')):tr('suggestions');
 }
 function open(){if(dialog.open)return;hideMenu();paint();dialog.showModal();input.focus();}
 const labControls=document.querySelector('.lab-switch');
 const exampleRows=[['produto','quantidade'],['caderno','5'],['lápis','12']];
 let labFormat='json';
 function renderLab(){
  const [keys,...rows]=exampleRows;
  const output=labFormat==='tsv'
   ? exampleRows.map(row=>row.join('\t')).join('\n')
   : '[\n'+rows.map(row=>'  '+JSON.stringify(Object.fromEntries(keys.map((key,i)=>[key,row[i]])))).join(',\n')+'\n]';
  document.getElementById('lab-input').textContent=exampleRows.map(row=>row.join(',')).join('\n');
  document.getElementById('lab-output').textContent=output;
  document.getElementById('lab-output-format').textContent=labFormat.toUpperCase();
  document.getElementById('lab-status').textContent=labFormat.toUpperCase()+' · '+tr('labStatus');
  labControls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.output===labFormat)));
 }
 labControls.addEventListener('click',e=>{
  const which=e.target.closest('button')?.dataset.output;
  if(which==='json'||which==='tsv'){labFormat=which;renderLab();}
 });
 labControls.hidden=false;
 translate();renderLab();select.hidden=false;sync();setTheme(root.dataset.techTheme==='dark');
 select.addEventListener('change',()=>{
  locale=validLocale(select.value)||'pt';
  try{localStorage.setItem('ao-tech-language',locale);}catch{}
  if(queryLocale){
   const next=new URL(location.href);next.searchParams.set('lang',locale);
   history.replaceState(null,'',next);
  }
  translate();renderLab();sync();setTheme(root.dataset.techTheme==='dark');if(dialog.open)paint();
 });
 if(typeof dialog.showModal==='function'){
  trigger.addEventListener('click',e=>{if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();open();});
  close.addEventListener('click',()=>dialog.close());input.addEventListener('input',paint);
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();}});
  dialog.addEventListener('close',()=>trigger.focus());
  const params=new URLSearchParams(location.search);if(params.get('buscar')==='1'||location.hash==='#buscar')open();
 }
})();
