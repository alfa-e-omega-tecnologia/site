'use strict';
(() => {
if (document.documentElement.dataset.techService === 'apis-integracoes') {

'use strict';
const e=id=>document.getElementById(id);
const cases={pdv:['PDV','WhatsApp Business','Quando o pedido ficar pronto, preparar aviso para o cliente que autorizou o contato.'],estoque:['Loja virtual','Controle de estoque','Quando uma venda for aprovada, baixar o estoque uma única vez.'],crm:['Formulário do site','CRM','Registrar solicitações com identificação do pedido e evitar duplicações.'],agenda:['Central de chamados','Agenda da equipe','Quando aprovar a visita, sugerir horário disponível.'],painel:['Sistema de faturamento','Painel','Atualizar relatório com pedidos, confirmações e cancelamentos separados.'],api:['Sistema próprio','Sistema parceiro','Disponibilizar consulta aos registros autorizados.']};
e('modelo').addEventListener('change',()=>{const x=cases[e('modelo').value];if(!x)return;for(const [i,id] of ['origem','destino','resultado'].entries())if(!e(id).value.trim())e(id).value=x[i];});
e('pedido').addEventListener('submit',ev=>{
ev.preventDefault();
const a=['origem','destino','resultado'].map(id=>e(id).value.trim().replace(/\r/g,''));
if(a.some(s=>!s)){e('status').textContent='Preencha os dois sistemas e o resultado desejado.';return;}
if(a[0].localeCompare(a[1],'pt-BR',{sensitivity:'base'})===0){e('status').textContent='Use nomes que distingam os dois sistemas.';return;}
const lines=['ALFA E ÔMEGA | APIs e Integrações','Rascunho de pedido de orçamento','Origem: '+a[0],'Destino: '+a[1],'Resultado esperado: '+a[2],'Próximo passo: verificar permissões, recursos da API, prazo e custo. Nada enviado.'];
const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));const l=document.createElement('a');l.href=url;l.download='briefing-integracao-alfa-omega.txt';document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);e('status').textContent='Briefing baixado. Nada foi enviado.';
});

}
if (document.documentElement.dataset.techService === 'paineis-sob-medida') {

document.getElementById('pedido').addEventListener('submit',e=>{
 e.preventDefault();const form=e.currentTarget, fontes=new FormData(form).getAll('fonte'), objetivo=document.getElementById('objetivo').value.trim(),estado=document.getElementById('estado');
 if(!fontes.length||!objetivo){estado.textContent='Informe ao menos uma fonte e o objetivo.';return}
 const linhas=['ALFA E ÔMEGA | Painéis sob medida','Rascunho de pedido de orçamento','Fontes: '+fontes.join(', '),'Objetivo: '+objetivo,'Próxima etapa: confirmar disponibilidade, escopo, prazo e valor. Nenhum dado foi enviado.'];
 const url=URL.createObjectURL(new Blob([linhas.join('\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='pedido-paineis-alfa-omega.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);estado.textContent='Arquivo gerado. Nada foi enviado.';
});

}
})();
