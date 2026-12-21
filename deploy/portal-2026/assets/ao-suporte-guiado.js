'use strict';
(() => {
 const guide=document.querySelector('.guide');
 function reveal(){
  const id=location.hash.slice(1);
  if(!id)return;
  const topic=document.getElementById(id);
  if(topic?.matches('.topic'))topic.querySelector('details').open=true;
 }
 guide.addEventListener('click',event=>{
  const a=event.target.closest('.choices a');
  if(!a||event.defaultPrevented||event.button||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  const topic=document.getElementById(a.hash.slice(1));
  if(topic?.matches('.topic')){
   topic.querySelector('details').open=true;
   topic.focus({preventScroll:true});
  }
 });
 window.addEventListener('hashchange',reveal);
 reveal();
})();
