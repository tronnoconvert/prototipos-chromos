'use strict';
/* AVISO DA MENSALIDADE: tarja vermelha na tela Hoje do dono. Só o dono vê.
   De 5 a 2 dias: número no círculo. Com 1 dia, no dia e depois de vencida: a tela inteira em alerta.
   Os dias e o link vêm da ficha (mensalidade:{faltam,link}). No aplicativo real, vêm da cobrança. */
{
const M=FICHA.mensalidade,viva=()=>REAL?FICHA.mensalidade:M,dias=()=>{const m=viva();return m&&m.faltam<=5?m.faltam:null},VAL=()=>planoV(iaN()),BOTAO='Deixar em dia';
const ALERTA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500L22 20.500H2z"/><path d="M12 10v5M12 17.800v.2"/></svg>';
const est=D=>{const q=dt(D),s=`${SEM[wd(D)]}, ${q.getDate()} de ${MES[q.getMonth()]}`;return D>1?{t:`Faltam ${D} dias`,c:'para sua mensalidade vencer',q:`Vence ${s}`}:D==1?{t:'Falta 1 dia',c:'para sua mensalidade vencer',q:`Vence amanhã, ${s}`}:D==0?{t:'Vence hoje',c:'sua mensalidade',q:'Vence hoje, até o fim do dia'}:{t:D==-1?'Venceu ontem':`Venceu há ${-D} dias`,c:'sua mensalidade está em atraso',q:`Venceu ${s}`}};
const tarja=D=>{const s=est(D),p=D>1;document.documentElement.style.setProperty('--mzv',(D<=0?.8:D==1?.95:D<=3?1.25:1.6)+'s');
 return`<button class="mz ${p?'mz2':'mz7'}" data-a="mensPaga" aria-label="${s.t}, ${s.c}. ${BOTAO}">${p?`<span class="g"><i></i><i></i><strong>${D}</strong><small>dias</small></span><span class="x"><b>${s.c}</b></span>`:`${ALERTA}<span class="x"><b>${s.t}</b><small>${s.c}</small></span>`}<em>${BOTAO}</em></button>`};
{const h=T.dhoje;T.dhoje=()=>{const o=h(),D=dias();if(D==null)return o;const i=o.indexOf('</header>');return i<0?tarja(D)+o:o.slice(0,i+9)+tarja(D)+o.slice(i+9)}}
/* O brilho nas bordas fica preso no celular, fora da rolagem, e não segura toque */
{const o=desenha;desenha=function(e){o(e);const D=dias(),v=$('#fone>.mz-p7'),quer=D!=null&&D<=1&&A.modo=='dono'&&topo().t=='dhoje';if(!quer)v?.remove();else if(!v){const n=document.createElement('div');n.className='mz-p7';$('#barra').before(n)}}}
/* No toque duplo, o segundo toque cairia no fundo e fecharia a folha recém-aberta */
let abriu=0;{const f=X.fechaFolha;X.fechaFolha=(...a)=>{if(Date.now()-abriu>400)f(...a)}}
/* No real, valor e faturas vêm do servidor: js/real/cobra.js troca estas duas ações */
X.mensPaga=()=>{const D=dias();if(D==null)return;abriu=Date.now();folha(()=>`<h2>Mensalidade</h2><b class="dg gr">${brl0(VAL())}</b><p class="su">${PLN.gestao}. ${est(D).q}.${D<1?` Com ${IAV.atraso[0]} dias de atraso, a IA pausa. Com ${IAV.atraso[1]}, o painel bloqueia.`:''}</p>${M.link?`<a class="bt pri" href="${M.link}" target="_blank" rel="noopener">Ir para o pagamento</a>`:bt('mensOk','Ir para o pagamento','pri')+'<p class="su">Protótipo: data e valor de exemplo, nada é cobrado.</p>'}`)};
/* Só no protótipo: mostra como a tela fica depois de paga. No real, quem confirma é a cobrança */
X.mensOk=()=>{if(dias()==null)return;M.faltam=30;fechaFolha();desenha();avisa('Exemplo: mensalidade em dia')};
}
