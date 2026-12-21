'use strict';
(() => {
  const body=document.body;
  const header=document.querySelector('.sd-unified-header');
  const toggle=header?.querySelector('.ao-menu-toggle');
  const nav=toggle && document.getElementById(toggle.getAttribute('aria-controls'));
  if(!nav || !window.matchMedia) return;
  const narrow=window.matchMedia('(max-width: 1280px)');
  const wrap=header.querySelector('.nav');
  const brand=header.querySelector('.brand');
  let compact=null, frame=0;
  body.setAttribute('data-sd-ready','');
  function setOpen(open,returnFocus=false) {
    toggle.setAttribute('aria-expanded',String(open));
    nav.hidden=!open;
    if(returnFocus) toggle.focus();
  }
  function needsCompact() {
    if(narrow.matches) return true;
    const wasHidden=nav.hidden, wasCompact=body.hasAttribute('data-sd-compact');
    body.removeAttribute('data-sd-compact');
    nav.hidden=false;
    // Measure the actual text widths (font, zoom, and all group gaps) on this device.
    const available=nav.getBoundingClientRect().right;
    const last=nav.lastElementChild.getBoundingClientRect().right;
    const doesNotFit=last+12>available || nav.scrollWidth>nav.clientWidth+1;
    body.toggleAttribute('data-sd-compact',wasCompact);
    nav.hidden=wasHidden;
    return doesNotFit;
  }
  function sync(){
    frame=0;
    const next=needsCompact();
    if(next===compact) return;
    const wasToggleFocused=document.activeElement===toggle;
    const wasNavFocused=nav.contains(document.activeElement);
    compact=next;
    body.toggleAttribute('data-sd-compact',compact);
    toggle.hidden=!compact;
    if(compact) setOpen(false,wasNavFocused);
    else {
      nav.hidden=false;
      toggle.setAttribute('aria-expanded','false');
      if(wasToggleFocused) nav.querySelector('a,button')?.focus();
    }
  }
  function queueFit(){if(!frame) frame=requestAnimationFrame(sync);}
  function updateGlass(){header.toggleAttribute('data-sd-scrolled',window.scrollY>10);}
  toggle.addEventListener('click',()=>setOpen(nav.hidden));
  header.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||!compact||nav.hidden||event.defaultPrevented) return;
    setOpen(false,true);
  });
  nav.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]');
    if(!link||!compact||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
    const destination=document.getElementById(link.hash.slice(1));
    if(!destination) return;
    setOpen(false);
    if(!destination.hasAttribute('tabindex')) destination.tabIndex=-1;
    destination.focus({preventScroll:true});
  });
  window.addEventListener('resize',queueFit,{passive:true});
  window.addEventListener('scroll',updateGlass,{passive:true});
  window.addEventListener('pageshow',()=>{updateGlass();queueFit();});
  if(typeof ResizeObserver==='function'){
    const widths=new WeakMap();
    const ro=new ResizeObserver(entries=>{
      for(const entry of entries){
        const width=entry.contentRect.width;
        if(width!==widths.get(entry.target)){widths.set(entry.target,width);queueFit();}
      }
    });
    if(wrap) ro.observe(wrap);
    if(brand) ro.observe(brand);
  }
  document.fonts?.ready.then(queueFit);
  updateGlass();
  sync();
})();
