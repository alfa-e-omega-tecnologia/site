import copy from './ao-home-orbita-copy.js?v=editorial';
const root=document.documentElement,language=document.querySelector('#cin-language');
const names=['pt','en','es'], locales=['pt-BR','en','es'], titles=['Alfa e Ômega | Início','Alfa e Ômega | Home','Alfa e Ômega | Inicio'];
let remembered;try{remembered=localStorage.getItem('alfa-home-language-v4')}catch{}
const url=new URL(location.href);
function translate(code,save=false){
 const i=Math.max(0,names.indexOf(code));
 root.lang=locales[i];language.value=names[i];document.title=titles[i];
 for(const node of document.querySelectorAll('[data-landing-copy]')){
   const set=copy[node.dataset.landingCopy];if(set)node.textContent=set[i];
 }
 for(const link of document.querySelectorAll('a[href^="negocios"]')){
   const next=link.getAttribute('href').replace(/^negocios(?:-en|-es)?\.html/,['negocios.html','negocios-en.html','negocios-es.html'][i]);
   if(next!==link.getAttribute('href'))link.setAttribute('href',next);
 }
 document.querySelector('#ao-home-query').placeholder=['Ex.: formatação, curso ou marketing','E.g. setup, courses or marketing','Ej.: formateo, cursos o marketing'][i];
 if(save){try{localStorage.setItem('alfa-home-language-v4',names[i]);}catch{}const u=new URL(location.href);u.searchParams.set('lang',names[i]);history.replaceState(null,'',u);}
}
const langParam=url.searchParams.get('lang');
translate(names.includes(langParam)?langParam:remembered);
language.addEventListener('change',()=>translate(language.value,true));
