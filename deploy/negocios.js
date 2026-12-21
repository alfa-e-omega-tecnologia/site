(function(){
"use strict";
const get=id=>document.getElementById(id);
const lang=(document.documentElement.lang||"pt").split("-")[0];
const words={
 pt:{of:"de",areas:"áreas de serviço propostas.",none:"Nenhum resultado.",empty:"Selecione o serviço e descreva o objetivo.",title:"BRIEFING PRELIMINAR",service:"Serviço",goal:"Objetivo",time:"Prazo",tbd:"A definir",status:"Status: rascunho local, não enviado. Sujeito à avaliação de escopo e viabilidade.",done:"Briefing gerado. Nenhum dado foi enviado.",presence:"Tenho interesse em Presença Digital: site e organização inicial do Instagram. Páginas desejadas: ",topic:[["Site de apresentação","Catálogo de produtos","Projeto sob medida"],["Pedidos e atendimento","Estoque e reposição","Ordens de serviço"],["Aplicativo web","Automação de rotina","Integração"],["Conferir uma planilha","Organizar arquivos e dados","Preparar uma migração"]]},
 en:{of:"of",areas:"proposed service areas.",none:"No results.",empty:"Select a service and describe your goal.",title:"DRAFT PROJECT BRIEF",service:"Service",goal:"Goal",time:"Timeline",tbd:"To be agreed",status:"Status: local draft, not sent. Scope and feasibility are subject to assessment.",done:"Brief generated. No data was sent.",presence:"I am interested in Digital Presence: a website and initial Instagram setup. Pages needed: ",topic:[["Presentation website","Product catalogue","Custom project"],["Orders and customer support","Stock and replenishment","Work orders"],["Web app","Routine automation","Integration"],["Check a spreadsheet","Organize files and data","Prepare a migration"]]},
 es:{of:"de",areas:"áreas de servicio propuestas.",none:"No hay resultados.",empty:"Selecciona un servicio y describe el objetivo.",title:"BRIEFING PRELIMINAR",service:"Servicio",goal:"Objetivo",time:"Plazo",tbd:"Por definir",status:"Estado: borrador local, no enviado. Sujeto a evaluación de alcance y viabilidad.",done:"Briefing generado. No se enviaron datos.",presence:"Me interesa Presencia Digital: sitio web y organización inicial de Instagram. Páginas necesarias: ",topic:[["Sitio de presentación","Catálogo de productos","Proyecto a medida"],["Pedidos y atención","Inventario y reposición","Órdenes de servicio"],["Aplicación web","Automatización de tareas","Integración"],["Revisar una hoja de cálculo","Organizar archivos y datos","Preparar una migración"]]}
}[lang]||null;
if(!words)return;
const search=get("busca"),category=get("categoria"),stage=get("estagio"),result=get("resultado");
const cards=[...document.querySelectorAll("#catalogo .service")];
const normalize=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function filter(){
 const q=normalize(search.value.trim()),c=category.value,s=stage.value;
 let count=0;
 for(const card of cards){const match=(!q||normalize(card.textContent).includes(q))&&(!c||card.dataset.category===c)&&(!s||card.dataset.status===s);card.hidden=!match;if(match)count++;}
 result.textContent=count+" "+words.of+" "+cards.length+" "+words.areas+(count===0?" "+words.none:"");
}
search.addEventListener("input",filter);category.addEventListener("change",filter);stage.addEventListener("change",filter);
get("limpar").addEventListener("click",()=>{search.value="";category.value="";stage.value="";filter();search.focus();});get("filtros").hidden=false;
const service=get("servico"), objective=get("objetivo"), briefStatus=get("brief-status"), output=get("saida");
document.querySelectorAll("[data-service]").forEach(link=>link.addEventListener("click",()=>{service.value=link.dataset.service;}));
const url=new URL(location.href),params=url.searchParams,line=params.get("servico"),interest=params.get("interesse");
const topics={sites:["C17",0],sistemas:["C17",1],aplicativos:["A01",2],dados:["B10",3]};
if(Object.hasOwn(topics,line)){
 const [code,i]=topics[line]; if(!service.value)service.value=code;
 if(!objective.value.trim()){
  if(line==="sites"&&interest==="presenca")objective.value=words.presence;
  else if(/^[123]$/.test(interest||""))objective.value=words.topic[i][Number(interest)-1];
 }
}
function openAnchor(){
 const id=location.hash.slice(1);
 const target=id&&get(id);
 if(!target)return;
 if(target.tagName==="DETAILS")target.open=true;
 let parent=target.closest("details");while(parent){parent.open=true;parent=parent.parentElement.closest("details");}
}
window.addEventListener("hashchange",openAnchor);openAnchor();
for(const link of document.querySelectorAll(".pp-lang a[href]")){
 const target=new URL(link.getAttribute("href"),location.href);
 for(const name of ["servico","interesse"]){if(params.has(name))target.searchParams.set(name,params.get(name));}
 target.hash=location.hash;link.href=target.href;
 window.addEventListener("hashchange",()=>{const next=new URL(link.href);next.hash=location.hash;link.href=next.href;});
}
const generate=get("gerar");generate.hidden=false;
generate.addEventListener("click",()=>{
 const goal=objective.value.trim();
 if(!service.value||!goal){briefStatus.textContent=words.empty;get("saida-label").hidden=true;output.value="";return;}
 const name=service.options[service.selectedIndex].text;
 output.value=[words.title+" — Alfa e Ômega Tecnologia",words.service+": "+name,words.goal+": "+goal,words.time+": "+(get("prazo").value.trim()||words.tbd),words.status].join("\n");
 get("saida-label").hidden=false;briefStatus.textContent=words.done;output.focus();
});
})();
