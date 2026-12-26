'use strict';
/* Apresentação: celular no centro, "Ver o app como" e página de monetização */
const MODOS=[['nova','user','Primeira visita','Sem CPF ainda, já vê horários'],['cliente','cal','Cliente com horário marcado','Lucas, hoje às '+hh(H0)],['ia','msg','Conversa com a assistente','Confirma e marca sozinha'],['barbeiro','scissors','Barbeiro','Rafa, a própria agenda'],['dono','phone','Davidson no celular','Hoje, agenda e financeiro'],['painel','grid','Painel do Davidson','Agenda, clientes e dinheiro'],['monitor','monitor','Monitor do salão','Para o tablet, só o Davidson'],['monet','coins','Monetização','Como o app dá dinheiro']];
let MOD='cliente';
function palModos(){const h=MODOS.map(([k,i,n,d])=>`<button data-a="modo:${k}" class="${MOD==k?'on':''} ${k=='monet'?'dq':''}">${I(i)}<span><b>${n}</b><small>${d}</small></span></button>`).join('');$('#k-modos').innerHTML=h;return h}
X.verComo=()=>{const k=$('#kmenu');k.hidden=false;k.innerHTML=`<div class="km-f" data-a="fechaKm"></div><div class="km"><h2>Ver o app como</h2>${palModos()}<p>Protótipo navegável. Pessoas, preços e resultados são dados de exemplo.</p></div>`};
X.fechaKm=()=>{$('#kmenu').hidden=true};
X.modo=k=>{X.fechaKm();fechaTudo();$('#painel').hidden=$('#monet').hidden=$('#monitor').hidden=true;MN.aberto=false;MN.pin='';$('#casa-fone').append($('#fone'));MOD=k;A.vista=k=='painel'?'painel':'fone';document.body.className='v-'+k;
 if(k=='painel'){$('#painel').hidden=false;pDes(1)}
 else if(k=='monet')monet(0);
 else if(k=='monitor')monitor();
 else if(k=='ia'){A.modo='cliente';if(S.eu==null)S.eu=0;A.pilha=[{t:'inicio'}];A.B=null;X.ia()}
 else{A.modo=k=='nova'?'cliente':k;if(k=='nova')S.eu=null;if(k=='cliente'&&S.eu==null){S.eu=CLI.find(c=>c.cpf=='12345678909').id}A.pilha=[{t:raiz()}];A.B=null;desenha('e-fade')}palModos()};
X.ecoAbre=ir=>{X.modo('painel');X.p(ir=='vaga'?'agenda':ir)};
/* Exemplos em reais: contas simples, feitas com os preços de exemplo do próprio protótipo */
const MON=[
 ['Agenda mais cheia','A cadeira recebe marcação às 23h, no domingo, no meio de um atendimento. Ninguém precisa largar a tesoura para responder.','2 cortes a mais por dia × 25 dias × R$ 60','R$ 3.000 por mês',()=>{iniciaB({svs:['corte'],bar:'any',passo:3});poeDia();A.pilha=[{t:'inicio'},{t:'agendar'}]}],
 ['Menos faltas','A assistente pergunta na véspera e duas horas antes. Quem não vem avisa a tempo, e o horário volta para a agenda.','10 faltas evitadas no mês × R$ 60','R$ 600 por mês',()=>{A.pilha=[{t:'inicio'},{t:'ia'}]}],
 ['Plano mensal','Um valor fixo todo mês no cartão. O caixa começa o mês com dinheiro garantido, com chuva ou com sol.','40 assinantes × R$ 199','R$ 7.960 por mês',()=>{A.pilha=[{t:'perfil'},{t:'plano'}]}],
 ['Produto junto com o corte','Logo depois de marcar, o app pergunta se a pessoa quer deixar a pomada separada. Ela paga com o corte.','30 pomadas por mês × R$ 55','R$ 1.650 em vendas',()=>{A.pilha=[{t:'prod'}]}],
 ['Promoção para horário vazio','O mapa de calor mostra a hora parada. O dono cria a promoção e o desconto aparece só naquele horário.','20 cortes a mais no mês × R$ 51 (15% a menos)','R$ 1.020 por mês',()=>{const d=[...Array(14).keys()].find(d=>livres('any',d,45).some(s=>promoDe(d,s.t)))??5;iniciaB({svs:['corte'],bar:'any',d,passo:3});A.pilha=[{t:'inicio'},{t:'agendar'}]}],
 ['Quero esse corte','Toda foto da comunidade tem o botão que abre a agenda com o serviço e o barbeiro já escolhidos.','15 cortes por mês × R$ 60','R$ 900 por mês',()=>{A.pilha=[{t:'comu'}]}],
 ['Clientes sumidos de volta','O painel sabe de quanto em quanto tempo cada pessoa corta. Passou da hora, um toque chama de volta.','12 pessoas de volta × R$ 60','R$ 720 por mês',()=>{A.modo='dono';A.pilha=[{t:'dhoje'}]}],
 ['Indicação de amigos','O prêmio só sai depois que o amigo corta e paga. Sem desconto dado à toa.','8 amigos × R$ 48 (primeiro corte com 20%), menos 8 prêmios de R$ 20','R$ 224 na primeira visita',()=>{A.pilha=[{t:'perfil'},{t:'indica'}]}],
 ['Vale-presente','Dia dos pais, natal, aniversário. O dinheiro entra antes e costuma trazer gente nova.','10 vales de R$ 100','R$ 1.000 recebidos antes',()=>{A.pilha=[{t:'prod'}];setTimeout(()=>$('#monet').hidden||X.produto('vale'),350)}]];
let _mi=0;
function monet(i){_mi=+i;A.modo='cliente';S.eu=S.eu??0;const m=$('#monet');fechaTudo();
 if(m.hidden||!$('.mo-l',m)){m.hidden=false;m.innerHTML=`<header>${MARCA()}<div><button class="bt" data-a="verComo">Ver como</button><button class="bt" data-a="modo:cliente">${I('x')}Fechar</button></div></header><div class="mo"><div class="mo-e"><h1>Nove jeitos de o app trazer dinheiro</h1><p>Os valores são contas de exemplo com os preços do protótipo. Não são promessa de resultado.</p><div class="mo-l"></div></div><div class="mo-f"><div id="mo-fone"></div></div></div>`;$('#mo-fone').append($('#fone'));m.scrollTop=0}
 $('.mo-l',m).innerHTML=MON.map(([n,t,c,v],k)=>`<div class="mo-i ${k==_mi?'on':''}"><button data-a="mon:${k}" aria-expanded="${k==_mi}">${n}</button>${k==_mi?`<div><p>${t}</p><dl><dt>Exemplo</dt><dd>${c}<b>${v}</b></dd></dl><button class="bt ver-t" data-a="monTela">${I('phone')}Ver a tela</button></div>`:''}</div>`).join('');
 MON[_mi][4]();desenha('e-fade')}
X.mon=monet;X.monTela=()=>$('#mo-fone').scrollIntoView({behavior:REDUZ?'auto':'smooth',block:'start'});

(function(){
 $('#k-logo').innerHTML=im('logo','Barbearia Chromos');$('#k-hora').textContent=`Na demonstração são ${hh(AG)} de ${diaL(0)}.`;
 $('#fundo').innerHTML='<svg viewBox="0 0 1000 1000" fill="none" stroke="currentColor"><path d="M500 15A485 485 0 0 0 500 985" stroke-width="46"/></svg>';
 S.eu=0;palModos();document.body.className='v-cliente';desenha('e-fade');
 const h=location.hash.slice(1);if(['painel','monet','barbeiro','dono','nova','ia','monitor'].includes(h))X.modo(h);
 /* Dica do gráfico: passar o mouse, tocar ou usar o teclado */
 const tip=$('#tip');const mo=e=>{const t=e.target.closest?.('[data-tip]');if(!t){tip.hidden=true;return}tip.textContent=t.dataset.tip;tip.hidden=false;const r=t.getBoundingClientRect(),w=tip.offsetWidth;tip.style.left=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2))+'px';tip.style.top=Math.max(6,r.top-tip.offsetHeight-8)+'px'};
 for(const n of['pointerover','pointerdown','focusin'])document.addEventListener(n,mo);document.addEventListener('scroll',()=>tip.hidden=true,true);
})();
