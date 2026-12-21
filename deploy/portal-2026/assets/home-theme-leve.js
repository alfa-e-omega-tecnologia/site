'use strict';
(() => {
 const root=document.documentElement;
 const initial='light';
 const apply=value=>{root.dataset.homeTheme=value;};
 apply(initial);
 document.addEventListener('DOMContentLoaded',()=>{
  const select=document.getElementById('cin-theme'), label=document.getElementById('cin-theme-label');
  if(!select||!label)return;
  const words={pt:['Tema','Escuro','Claro'],en:['Theme','Dark','Light'],es:['Tema','Oscuro','Claro']};
  const translate=()=>{const [t,d,l]=words[root.lang.split('-')[0]]||words.pt;label.textContent=t;select.options[0].textContent=d;select.options[1].textContent=l;};
  select.value=initial;
  select.addEventListener('change',()=>{const v=select.value==='light'?'light':'dark'; apply(v);});
  translate();
  new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:['lang']});
 });
})();
