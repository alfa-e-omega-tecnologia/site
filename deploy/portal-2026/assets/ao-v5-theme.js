'use strict';
(() => {
 const root=document.documentElement;
 const words={pt:['Tema','Escuro','Claro'],en:['Theme','Dark','Light'],es:['Tema','Oscuro','Claro']};
 const apply=value=>{
   root.dataset.homeTheme=value;
   root.dataset.theme=value;
   document.querySelector('meta[name="theme-color"]')?.setAttribute('content',value==='light'?'#f3f3ec':'#102d3a');
 };
 // V5 opens on the approved light mineral presentation. Dark remains available.
 apply('light');
 document.addEventListener('DOMContentLoaded',()=>{
   let select=document.getElementById('cin-theme');
   let label=document.getElementById('cin-theme-label');
   if(!select) {
     const group=document.createElement('label');
     group.className='ao-portal-theme';
     label=document.createElement('span');
     select=document.createElement('select');
     select.id='cin-theme';
     select.add(new Option('', 'dark'));
     select.add(new Option('', 'light'));
     group.append(label,select);
     const bar=document.createElement('div');
     bar.className='ao-portal-switch';
     bar.append(group);
     const header=document.querySelector('body > header');
     if(header) header.after(bar);
     else {const main=document.querySelector('main'); if(main) main.before(bar); else document.body.prepend(bar);}
   }
   const translate=()=>{
     const [title,dark,light]=words[root.lang.split('-')[0]]||words.pt;
     if(label) label.textContent=title;
     select.setAttribute('aria-label',title);
     for(const opt of select.options) opt.textContent=opt.value==='light'?light:dark;
   };
   select.value='light';
   select.addEventListener('change',()=>apply(select.value==='light'?'light':'dark'));
   translate();
   new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:['lang']});
 });
 window.addEventListener('pageshow',event=>{
   if(event.persisted){apply('light');const select=document.getElementById('cin-theme');if(select)select.value='light';}
 });
})();
