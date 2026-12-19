import {groups,index,results} from './alpha-public-catalog.js';
const base=new URL('./',import.meta.url);
const key='ao-continuar-v1';
const lang=()=>document.documentElement.lang.slice(0,2);
const words={
 pt:{entry:'Explorar serviços e ferramentas',search:'Buscar no site',hint:'Ex.: formatação, curso ou marketing',close:'Fechar',empty:'Nada por aqui. Tente outro termo.',found:'destinos encontrados',resume:'Continuar de onde parei',clear:'Limpar',note:'Atalho guardado só neste aparelho'},
 en:{entry:'Explore services and tools',search:'Search the site',hint:'Try backup, courses or marketing',close:'Close',empty:'No results. Try another term.',found:'results',resume:'Continue where I left off',clear:'Clear',note:'Shortcut saved on this device only'},
 es:{entry:'Explorar servicios y herramientas',search:'Buscar en el sitio',hint:'Ej.: cursos, marketing o copias',close:'Cerrar',empty:'No hay resultados. Prueba otra búsqueda.',found:'resultados',resume:'Continuar donde me quedé',clear:'Limpiar',note:'Acceso guardado solo en este dispositivo'}
};
const T=()=>words[lang()]||words.pt;
const href=r=>new URL(r[5],base).href;
const navIndex=index.filter(r=>r[3]!=='Laboratório');
const el=(t,s,cls)=>{const n=document.createElement(t);if(s!==undefined)n.textContent=s;if(cls)n.className=cls;return n;};
function saved(){
 try{return navIndex.find(r=>r[0]===localStorage.getItem(key));}catch{}
}
function remember(row){
 if(!row)return;
 try{localStorage.setItem(key,row[0]);}catch{}
}
function record(link){
 const u=new URL(link.href,location.href);
 const r=navIndex.find(row=>{const t=new URL(href(row));return t.origin===u.origin&&t.pathname===u.pathname;});
 if(r)remember(r);
}
function present(input,out,status){
 const q=input.value.trim().slice(0,120);
 const list=results({q}).filter(r=>navIndex.includes(r)).slice(0,8);
 out.replaceChildren(...list.map(r=>{
   const a=el('a',undefined,'ao-result-link');a.href=href(r);
   a.append(el('strong',r[1]),el('small',groups[r[2]]+' · '+r[3]));return a;
 }));
 status.textContent=list.length?list.length+' '+T().found:T().empty;
}
const dialog=el('dialog',undefined,'ao-quick');dialog.setAttribute('aria-labelledby','ao-quick-title');
const heading=el('h2',T().search);heading.id='ao-quick-title';
const close=el('button',T().close,'ao-exp-button');close.type='button';
const label=el('label',T().search);label.htmlFor='ao-query-dialog';
const input=el('input');input.id='ao-query-dialog';input.type='search';input.maxLength=120;input.placeholder=T().hint;
const info=el('p');info.setAttribute('role','status');const list=el('div',undefined,'ao-results');
const bar=el('div',undefined,'ao-quick-bar');bar.append(heading,close);
dialog.append(bar,label,input,info,list);document.body.append(dialog);
let trigger;
function open(from){
 if(!dialog.showModal){location.href=new URL('../#explorar',base);return;}
 if(!dialog.open)trigger=from||document.activeElement;present(input,list,info);if(!dialog.open)dialog.showModal();input.focus();
}
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>trigger?.focus?.());
input.addEventListener('input',()=>present(input,list,info));
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!e.defaultPrevented){e.preventDefault();open();}
});
const root=document.querySelector('#ao-explore-form');
if(root){
 const line=root.querySelector('input'),res=document.querySelector('#ao-find-results'),state=document.querySelector('#ao-find-status'),ret=document.querySelector('#ao-resume');
 const renderResume=()=>{
   const r=saved();
   if(!r){ret.replaceChildren();ret.hidden=true;return;}
   const a=el('a',T().resume+': '+r[1]);a.href=href(r);
   const note=el('small',T().note);
   const erase=el('button',T().clear,'ao-exp-button');erase.type='button';
   erase.addEventListener('click',()=>{try{localStorage.removeItem(key);}catch{}renderResume();line.focus();});
   ret.replaceChildren(a,note,erase);ret.hidden=false;
 };
 root.addEventListener('submit',e=>{e.preventDefault();present(line,res,state);});
 line.addEventListener('input',()=>{if(line.value.trim())present(line,res,state);else{res.replaceChildren();state.textContent='';}});
 renderResume();window.addEventListener('pageshow',renderResume);
}
const buttons=Array.from(document.querySelectorAll('[data-ao-search]'));
for(const b of buttons)b.addEventListener('click',()=>open(b));
document.addEventListener('click',e=>{
 const link=e.target.closest?.('a[href]');if(link&&!link.hasAttribute('download'))record(link);
});
new MutationObserver(()=>{heading.textContent=T().search;close.textContent=T().close;label.textContent=T().search;input.placeholder=T().hint;for(const b of buttons)b.textContent=T().search;}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

// Keep naturally focused catalogue controls fully visible in their own strip.
for (const strip of document.querySelectorAll('#lib-tabs, #type-tabs')) {
  strip.addEventListener('focusin', event => {
    const tab = event.target.closest?.('button');
    if (!tab || !strip.contains(tab) || strip.scrollWidth <= strip.clientWidth) return;
    const left = strip.getBoundingClientRect().left + strip.clientLeft;
    const right = left + strip.clientWidth;
    const bounds = tab.getBoundingClientRect();
    const offset = bounds.left < left ? bounds.left - left :
      bounds.right > right ? bounds.right - right : 0;
    if (offset) strip.scrollBy({left: Math.sign(offset) * Math.ceil(Math.abs(offset)), behavior: 'instant'});
  });
}
