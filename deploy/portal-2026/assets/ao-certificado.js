/* One certificate renderer shared across portals. Public prototype deliberately cannot issue official certificates. */
'use strict';
(function(root){
const clean = (v,max=120)=>String(v??'').trim().slice(0,max);
const xml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function model(input){
 if(!input||input.demo!==true||input.complete!==true||!Number.isInteger(input.score)||!Number.isInteger(input.total)||input.total<1||input.total>100||input.score<0||input.score>input.total||input.score/input.total<2/3)return null;
 const fields={issuer:clean(input.issuer),student:clean(input.student),course:clean(input.course),trail:clean(input.trail),hours:clean(input.hours,50),date:clean(input.date,50)};
 if(Object.values(fields).some(x=>!x))return null;
 return Object.freeze({...fields,percent:Math.round(100*input.score/input.total),score:input.score,total:input.total,demo:true});
}
function svg(m){
 if(!m||m.demo!==true)throw new Error('Apenas demonstração habilitada');
 const rows=[
 ['DEMONSTRAÇÃO — SEM VALIDADE OFICIAL',110,24], [m.issuer,180,33],['CERTIFICADO DE EXEMPLO',270,45],
 [m.student,355,39], [m.course,420,29], [m.trail,460,21],
 ['Carga horária de exemplo: '+m.hours,510,20],['Aproveitamento: '+m.percent+'% ('+m.score+'/'+m.total+')',548,20],
 ['Emissão demonstrativa: '+m.date,587,20],['Assinatura institucional — espaço reservado',650,19],['Não comprova formação; sem código de validação oficial.',696,17]];
 const text=rows.map(([v,y,size])=>'<text x="540" y="'+y+'" font-size="'+size+'" textLength="'+Math.min(880,v.length*size*.55)+'" lengthAdjust="spacingAndGlyphs">'+xml(v)+'</text>').join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="760" viewBox="0 0 1080 760" role="img"><title>Certificado demonstrativo sem validade oficial</title><rect width="1080" height="760" fill="#faf5e9"/><rect x="32" y="32" width="1016" height="696" rx="12" fill="none" stroke="#745337" stroke-width="3"/><g text-anchor="middle" font-family="sans-serif" fill="#293433">'+text+'</g></svg>';
}
function mount(container,read){
 if(!container||container.dataset.certificateMounted)return;
 container.dataset.certificateMounted='true';
 let current=null;
 const button=container.querySelector('[data-cert-generate]'), print=container.querySelector('[data-cert-print]'), download=container.querySelector('[data-cert-download]'), preview=container.querySelector('[data-cert-preview]'), status=container.querySelector('[data-cert-status]');
 if(!button||!print||!download||!preview||!status)return;
 function render(m){
   preview.replaceChildren();
   if(!m)return;
   for(const [tag,txt] of [['p','DEMONSTRAÇÃO · SEM VALIDADE OFICIAL'],['p',m.issuer],['h3','Certificado de exemplo'],['p',m.student],['p',m.course],['p',m.trail],['p','Carga horária de exemplo: '+m.hours],['p','Aproveitamento: '+m.percent+'% ('+m.score+'/'+m.total+')'],['p','Gerado em '+m.date],['p','Assinatura institucional — espaço reservado'],['p','Não comprova formação; sem código de validação oficial.']]){const n=document.createElement(tag);n.textContent=txt;preview.append(n);}
 }
 function sync(){
   const eligible=model(read());
   button.disabled=!eligible;current=null;preview.hidden=true;print.disabled=true;download.disabled=true;preview.replaceChildren();
   status.textContent=eligible?'Requisitos da demonstração atendidos. Gere o certificado de exemplo.':'Conclua a atividade e obtenha ao menos 2 de 3 respostas corretas.';
 }
 button.addEventListener('click',()=>{const m=model(read());if(!m){sync();return;}current=m;render(m);preview.hidden=false;print.disabled=false;download.disabled=false;status.textContent='Exemplo gerado. Você pode baixar ou imprimir.';preview.focus();});
 print.addEventListener('click',()=>{if(current&&model(read()))window.print();});
 download.addEventListener('click',()=>{if(!current||!model(read()))return;const url=URL.createObjectURL(new Blob([svg(current)],{type:'image/svg+xml;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='certificado-demonstracao.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);});
 sync();return{sync};
}
const api={model,svg,mount};
if(typeof module==='object'&&module.exports)module.exports=api;else root.AOCertificate=Object.freeze(api);
})(typeof window!=='undefined'?window:globalThis);
