import copy from './ao-home-orbita-copy.js?v=tecnologia-aplicada';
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
 document.querySelector('#land-picker').setAttribute('aria-label',['Categorias de soluções','Solution categories','Categorías de soluciones'][i]);
 document.querySelector('#ao-home-query').placeholder=['Ex.: formatação, curso ou marketing','E.g. setup, courses or marketing','Ej.: formateo, cursos o marketing'][i];
 if(save){try{localStorage.setItem('alfa-home-language-v4',names[i]);}catch{}const u=new URL(location.href);u.searchParams.set('lang',names[i]);history.replaceState(null,'',u);}
}
const langParam=url.searchParams.get('lang');
translate(names.includes(langParam)?langParam:remembered);
language.addEventListener('change',()=>translate(language.value,true));

const picker=document.querySelector('#land-picker'),buttons=[...picker.querySelectorAll('button[data-route]')],panels=[...document.querySelectorAll('[data-route-panel]')];
picker.setAttribute('role','tablist');
buttons.forEach((tab,i)=>{
 const panel=panels[i];
 tab.setAttribute('role','tab');tab.setAttribute('aria-controls',panel.id);
 panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);
 tab.addEventListener('click',()=>select(i));
 tab.addEventListener('keydown',e=>{
   let n=i;
   if(e.key==='ArrowRight')n=(i+1)%buttons.length;else if(e.key==='ArrowLeft')n=(i+buttons.length-1)%buttons.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=buttons.length-1;else return;
   e.preventDefault();select(n);buttons[n].focus();
 });
});
function select(i,animate=true){
 buttons.forEach((tab,j)=>{const chosen=i===j;tab.tabIndex=chosen?0:-1;tab.setAttribute('aria-selected',String(chosen));panels[j].hidden=!chosen;panels[j].classList.toggle('is-changing',chosen&&animate);});
}
function openHash(){const i=panels.findIndex(p=>'#'+p.id===location.hash);if(i>=0)select(i,false);}
select(0,false);openHash();picker.hidden=false;
window.addEventListener('hashchange',openHash);
