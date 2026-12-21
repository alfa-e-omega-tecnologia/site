'use strict';
(() => {
  const toggle=document.querySelector('.ao-menu-toggle');
  const nav=toggle && document.getElementById(toggle.getAttribute('aria-controls'));
  if (!nav || !window.matchMedia) return;
  const compact=window.matchMedia('(max-width: 1280px)');
  function setOpen(open,returnFocus=false) {
    toggle.setAttribute('aria-expanded',String(open));
    nav.hidden=!open;
    if (returnFocus) toggle.focus();
  }
  function sync() {
    const wasToggleFocused=document.activeElement===toggle;
    toggle.hidden=!compact.matches;
    if (compact.matches) {
      setOpen(false,nav.contains(document.activeElement));
    } else {
      nav.hidden=false;
      toggle.setAttribute('aria-expanded','false');
      if(wasToggleFocused) nav.querySelector('a,button')?.focus();
    }
  }
  toggle.addEventListener('click',()=>setOpen(nav.hidden));
  toggle.closest('header')?.addEventListener('keydown',event=>{
    if(event.key!=='Escape' || !compact.matches || nav.hidden || event.defaultPrevented) return;
    setOpen(false,true);
  });
  nav.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]');
    if(!link || !compact.matches || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination=document.getElementById(link.hash.slice(1));
    if(!destination) return;
    setOpen(false);
    if(!destination.hasAttribute('tabindex')) destination.tabIndex=-1;
    destination.focus({preventScroll:true});
  });
  if(compact.addEventListener) compact.addEventListener('change',sync);
  else compact.addListener(sync);
  sync();
})();
