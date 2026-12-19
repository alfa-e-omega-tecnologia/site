export const groups={todos:"Todas",tecnologia:"Tecnologia",pge:"Evangelização",academy:"Academy",estudio:"Estúdio",alfaverso:"Alfaverso",institucional:"Institucional"};
export const index=[
["marketing","Marketing Digital","tecnologia","Serviço","Identidade visual, redes sociais e conteúdo.","../marketing-digital.html","instagram escola marketing orçamento"],
["oficina","Oficina Digital","tecnologia","Serviço","Suporte de informática, Wi-Fi e formatação.","../suporte-informatica.html","computador windows linux notebook"],
["backup","Backup de arquivos","tecnologia","Serviço","Entenda como a Oficina copia e confere seus dados.","../servico-backup.html","restauração salvar documentos"],
["formata","Formatação de computadores","tecnologia","Serviço","Veja o que entra em cada tipo de formatação.","../servico-formatacao.html","windows reinstalar"],
["sites","Sites e Catálogos","tecnologia","Serviço","Vitrines digitais para serviços e produtos.","../solucao-sites.html","loja desenvolvimento"],
["sistemas","Sistemas para lojas","tecnologia","Serviço","Projetos de gestão, pedidos e estoque.","../solucao-sistemas.html","PDV comércio"],
["apps","Aplicativos e Automações","tecnologia","Serviço","Projetos sob medida para rotinas repetitivas.","../solucao-apps.html","PWA tecnologia"],
["bridge","Data Bridge","tecnologia","Ferramenta gratuita","Valide e converta arquivos CSV e JSON no navegador.","https://alfa-omega-data-bridge.marcoslucaspereira1.chatgpt.site/","dados planilha migração básica"],
["tools","Central de Ferramentas","tecnologia","Catálogo","Ferramentas, guias e demonstrações da Alfa e Ômega.","../mapa-do-site.html","portfólio"],
["downloads","Downloads de programas","tecnologia","Guia","Links oficiais separados por categoria.","../downloads-programas.html","navegador sistemas aplicativos"],
["inventario","Inventário de programas","tecnologia","Guia","Filtre programas por categoria e sistema.","../inventario-programas.html","windows linux mac"],
["pge","Plataforma Global de Evangelização","pge","Projeto","Fé, formação gratuita e ação solidária.","../plataforma.html","bíblia igreja evangelho"],
["atlas","Atlas Solidário","pge","Projeto","Projetos, indicadores e simuladores de impacto.","../atlas-solidario.html","pobreza fome moradia"],
["biblio","Biblioteca","pge","Acervo","Textos, estudos e materiais de referência.","../biblioteca.html","livros pdf estudos"],
["cuidado","Cuide-se","pge","Guia","Orientações e caminhos para buscar ajuda.","../cuide-se.html","acolhimento"],
["academy","Alpha Academy","academy","Escola digital","Conheça as trilhas de formação.","../alpha-academy.html","aula curso formação IA"],
["curso","Informática do zero","academy","Apresentação de curso","Conheça o conteúdo; inscrições não estão abertas no momento.","../curso-informatica-do-zero.html","aprender computador"],
["estudio","Alpha Estúdio","estudio","Estúdio","Livros, filmes, música e podcasts.","../alpha-estudio.html","editorial audiovisual"],
["verso","Alfaverso","alfaverso","Experiência","Histórias, jogos e experiências autorais.","../alfaverso.html","ficção universo geek"],
["sobre","Quem somos","institucional","Institucional","Entenda a missão e a estrutura da Alfa e Ômega.","../sobre-alfa-omega.html","empresa corporação"],
["participa","Como participar","institucional","Institucional","Encontre um caminho para participar das iniciativas.","../participar.html","parcerias voluntariado"],
["mapa","Mapa do site","institucional","Índice","Veja os links organizados por assunto.","../mapa-do-site.html","atalhos páginas"]
];
export const normalize=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").trim();
export function results({q="",group="todos",only=false,favorites=[]}={}){
 const words=normalize(q).split(/\s+/).filter(Boolean);
 return index.filter(row=>(group==="todos"||row[2]===group)&&(!only||favorites.includes(row[0]))&&words.every(w=>normalize([row[1],groups[row[2]],row[3],row[4],row[6]].join(" ")).includes(w)));
}
