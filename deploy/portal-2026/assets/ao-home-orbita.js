import copy from './ao-home-orbita-copy.js?v=certificados2212';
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

// Native details remain operable without this enhancement; hover only for desktop pointers.
const menus=[...document.querySelectorAll('.corporate-menu')];
const desktopMenu=matchMedia('(min-width:1041px) and (hover:hover) and (pointer:fine)');
function closeMenus(except){for(const item of menus)if(item!==except)item.open=false;}
for(const item of menus){const summary=item.querySelector('summary');let delay;item.addEventListener('toggle',()=>{if(item.open)closeMenus(item)});item.addEventListener('pointerenter',()=>{if(!desktopMenu.matches)return;clearTimeout(delay);closeMenus(item);item.open=true;});item.addEventListener('pointerleave',()=>{if(!desktopMenu.matches)return;delay=setTimeout(()=>{if(!item.contains(document.activeElement))item.open=false;},180);});item.addEventListener('keydown',e=>{if(e.key==='Escape'&&item.open){e.preventDefault();e.stopPropagation();item.open=false;summary.focus();}});}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.corporate-menu'))closeMenus();});document.addEventListener('focusin',e=>{if(!e.target.closest('.corporate-nav'))closeMenus();});
