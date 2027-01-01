'use strict';
/* Apresentação: celular no centro, "Ver o app como" e página de monetização */
const MODOS=REAL?[]:[['entrada','door','Abrindo o link','Boas-vindas e cadastro'],['nova','user','Primeira visita','Sem CPF ainda, já vê horários'],['cliente','cal','Cliente com horário marcado','Lucas, hoje às '+hh(H0)],['presc','pres_','Presente do cliente','O jogo das 3 caixinhas'],['ia','msg','Secretária virtual com IA','Confirma e marca sozinha'],['barbeiro','scissors','Barbeiro',BR[0].c+', a própria agenda'],['dono','phone',DONO+' no celular','Hoje, agenda e financeiro'],['cadastro','pin','Primeiro acesso d'+ODONO,'Um cadastro só, em 6 etapas'],['vazia','image','Barbearia nova','Sem fotos, '+ODONO+' coloca as dele'],['semia','pres_',...(temPres()?['Dia 15, sem a IA','Ganha um presente para ativar']:['Sem a IA','O convite para ativar'])],['comia','refresh','Voltar com a IA ligada','Mostra o app completo'],['deitado','refresh','Modo cadeira','Celular deitado, enquanto corta'],['painel','grid','Painel d'+ODONO,'Agenda, clientes e dinheiro'],['monitor','monitor','Monitor da barbearia','Para o tablet, só '+ODONO],['monet','coins','Monetização','Como o app dá dinheiro']];
const modVe=k=>k=='semia'?tem('ia'):k=='comia'?!tem('ia'):tem({ia:'ia',monitor:'monitor',deitado:'cadeira'}[k]);
let MOD='cliente';
/* O que é cada módulo: aparece à esquerda ao passar o mouse ou clicar */
const QUE={entrada:['A primeira vez no link','A pessoa vê as boas-vindas e cria a conta com nome, CPF, nascimento e WhatsApp. Depois entra só com CPF e nascimento.'],
 nova:['Quem chega pela primeira vez','Abre o link e já vê os horários livres, sem cadastro. O CPF só é pedido na hora de confirmar.'],
 cliente:['O app do cliente','Marca em 4 toques, repete o último corte em 2, muda, cancela, vê o Feed e reserva produtos.'],
 ia:['Secretária virtual com IA','Transforma conversa em horário marcado: pergunta se a pessoa vem, marca, muda e cancela, direto na agenda da barbearia.'],
 presc:['Um presente, em forma de jogo','O cliente abre o app, escolhe uma das 3 caixinhas e abre com o dedo. O desconto já entra no próximo horário. Quem define o presente é '+ODONO+', no painel.'],
 cadastro:['Preencheu uma vez, está pronto','No primeiro acesso, '+ODONO+' coloca endereço, horários, serviços, pagamento e equipe. Com isso o cliente recebe a resposta na hora, sem gastar IA.'],
 vazia:['A barbearia chega pronta para preencher','Cada serviço vem com um desenho de modelo. '+ODONOC+' troca pela foto do próprio trabalho, cria, edita, liga e desliga com um toque.'],
 semia:['Quando a barbearia ainda não tem a IA',(temPres()?ODONOC+' ganha um presente: desconto no primeiro mês da IA. Depois disso o':'O')+' convite fica na tela, pequeno, e um toque faz o upgrade.'],
 comia:['Tudo ligado','A IA volta a atender o WhatsApp.'],
 barbeiro:['O app do barbeiro','Cada barbeiro vê a própria agenda, fecha e libera os horários dele, cumpre as missões do dia, acompanha a comissão e mostra os trabalhos na Comunidade Barbers.'],
 dono:['A barbearia no bolso d'+ODONO,'Quanto entrou hoje, quem falta confirmar e os espaços vazios, de onde '+ELE+' estiver.'],
 deitado:['Deitou o celular, virou placar','Letras grandes para ler de longe: quem confirmou, quem falta e quem acabou de marcar, pelo app ou pelo WhatsApp. Avisa sozinho.'],
 painel:['O painel d'+ODONO,'Agenda completa, clientes, estoque, equipe e financeiro no computador, em tela cheia.'],
 monitor:['O monitor da barbearia','Fica num tablet no balcão. Quem confirma na conversa aparece aqui na hora. Só '+ODONO+' abre.'],
 monet:['Como o app dá dinheiro','Nove jeitos de faturar mais, cada um com a tela funcionando e uma conta de exemplo.']};
let _qk='';
function que(k){const e=$('#k-que');if(!e||k==_qk)return;_qk=k;const[t,x]=QUE[k];e.innerHTML=`<h1>${t}</h1><p>${x}</p>`;if(!REDUZ)e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.7,.3,1)'})}
function palModos(){if(REAL)return'';const h=MODOS.filter(m=>modVe(m[0])).map(([k,i,n,d])=>`<button data-a="modo:${k}" class="${MOD==k?'on':''} ${k=='monet'?'dq':''}">${I(i)}<span><b>${n}</b><small>${d}</small></span></button>`).join('');$('#k-modos').innerHTML=h;que(MOD);return h}
X.verComo=()=>{if(REAL)return;const k=$('#kmenu');k.hidden=false;k.innerHTML=`<div class="km-f" data-a="fechaKm"></div><div class="km"><h2>Ver o app como</h2>${palModos()}<p>Protótipo navegável. Pessoas, preços e resultados são dados de exemplo.</p></div>`};
X.fechaKm=()=>{const k=$('#kmenu');some(k);k.hidden=true};
/* No real cada pessoa só abre o que é dela. O servidor confere de novo em cada pedido */
const PODEM={dono:['dono','painel','monitor','deitado','cadastro'],barbeiro:['barbeiro']};
function modoR(k){if(!(PODEM[REAL.quem.papel]||['cliente']).includes(k))return;fechaTudo();$('#painel').hidden=$('#monitor').hidden=true;MN.aberto=false;MN.dt=0;apaga();$('#casa-fone').append($('#fone'));MOD=k;A.vista=k=='painel'?'painel':'fone';document.body.className='v-'+k;
 if(k=='painel'){A.modo='dono';$('#painel').hidden=false;pDes(1)}else if(k=='monitor'){A.modo='dono';monitor()}else if(k=='deitado'){A.modo='dono';A.pilha=[{t:'dhoje'}];deitado()}else if(k=='cadastro'){A.modo='dono';A.pilha=[{t:'dhoje'}];desenha();czAbre()}else{A.modo=k;A.pilha=[{t:raiz()}];A.B=null;desenha('e-fade')}}
X.modo=k=>{if(REAL)return modoR(k);semFotos(k=='vazia');if(k=='comia'){poeIA(1);k='dono'}if(k=='semia'||k=='ia')poeIA(k=='ia');X.fechaKm();fechaTudo();$('#painel').hidden=$('#monet').hidden=$('#monitor').hidden=true;MN.aberto=false;MN.pin='';MN.dt=0;apaga();$('#casa-fone').append($('#fone'));MOD=k;A.vista=k=='painel'?'painel':'fone';document.body.className='v-'+k;
 if(k=='painel'){$('#painel').hidden=false;pDes(1)}
 else if(k=='monet')monet(0);
 else if(k=='monitor')monitor();
 else if(k=='deitado'){A.modo='dono';A.pilha=[{t:'dhoje'}];deitado()}
 else if(k=='ia'){A.modo='cliente';if(S.eu==null)S.eu=0;A.pilha=[{t:'inicio'}];A.B=null;X.ia()}
 else if(k=='entrada'){A.modo='cliente';S.eu=null;A.pilha=[{t:'inicio'}];A.B=null;desenha();A.entrar={p:'boas',cpf:'',nasc:'',nome:'',tel:'',faz:()=>{A.pilha=[{t:'inicio'}];desenha('e-fade')}};cheia(telaEntrar,'c-ent')}
 else if(k=='cadastro'){A.modo='dono';A.pilha=[{t:'dhoje'}];desenha();czAbre()}
 else if(k=='vazia'){A.modo='dono';A.pilha=[{t:'dhoje'},{t:'dserv'}];desenha('e-fade')}
 else if(k=='semia'){A.modo='dono';JG.pd=0;A.pilha=[{t:'dhoje'}];desenha('e-fade');presDono()}
 else if(k=='presc'){A.modo='cliente';S.eu=0;A.pilha=[{t:'inicio'}];A.B=null;delete PRESG[0];desenha('e-fade');presCli()}
 else{A.modo=k=='nova'?'cliente':k;if(k=='nova')S.eu=null;if(k=='cliente'&&S.eu==null){S.eu=CLI.find(c=>c.cpf=='12345678909').id}A.pilha=[{t:raiz()}];A.B=null;desenha('e-fade')}palModos()};
X.ecoAbre=ir=>{X.modo('painel');X.p(ir=='vaga'?'agenda':ir)};
/* Exemplos em reais: contas simples, feitas com os preços de exemplo do próprio protótipo */
const MON=REAL?[]:[
 ['Agenda mais cheia','A cadeira recebe marcação às 23h, no domingo, no meio de um atendimento. Ninguém precisa largar a tesoura para responder.','2 cortes a mais por dia × 25 dias × R$ 60','R$ 3.000 por mês',()=>{iniciaB({svs:['corte'],bar:'any',passo:3});poeDia();A.pilha=[{t:'inicio'},{t:'agendar'}]}],
 ['Menos faltas','A confirmação sai antes do horário. Quem não vem avisa a tempo, e o horário volta para a agenda.','10 faltas evitadas no mês × R$ 60','R$ 600 por mês',()=>{A.pilha=[{t:'inicio'},{t:'ia'}]}],
 ['Plano mensal','Um valor fixo todo mês, pago direto na barbearia. O mês começa com dinheiro garantido, com chuva ou com sol.','40 assinantes × R$ 199','R$ 7.960 por mês',()=>{A.pilha=[{t:'perfil'},{t:'plano'}]}],
 ['Produto junto com o corte','Logo depois de marcar, o app pergunta se a pessoa quer deixar a pomada separada. Ela paga com o corte.','30 pomadas por mês × R$ 55','R$ 1.650 em vendas',()=>{A.pilha=[{t:'prod'}]}],
 ['Promoção para horário vazio','O mapa de calor mostra a hora parada. O dono cria a promoção e o desconto aparece só naquele horário.','20 cortes a mais no mês × R$ 51 (15% a menos)','R$ 1.020 por mês',()=>{const d=[...Array(14).keys()].find(d=>livres('any',d,45).some(s=>promoDe(d,s.t)))??5;iniciaB({svs:['corte'],bar:'any',d,passo:3});A.pilha=[{t:'inicio'},{t:'agendar'}]}],
 ['Quero esse corte','Toda foto do Feed tem o botão que abre a agenda com o serviço e o barbeiro já escolhidos.','15 cortes por mês × R$ 60','R$ 900 por mês',()=>{A.pilha=[{t:'comu'}]}],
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
 if(!REAL){$('#k-logo').innerHTML=LOGAO();$('#k-hora').textContent=`Na demonstração são ${hh(AG)} de ${diaL(0)}.`;
 /* Relógio de parede no fundo: marcas de prata e ponteiro dourado dando a volta */
 let s='';for(let i=0;i<240;i++){const g=i%20==0,q=i%4==0,a=i*1.5*Math.PI/180,r=496,l=g?58:q?28:14,f=z=>[(500+z*Math.sin(a)).toFixed(1),(500-z*Math.cos(a)).toFixed(1)];s+=`<path d="M${f(r)}L${f(r-l)}" stroke-width="${g?8:q?2.4:1.2}" ${g?'class="h"':''}/>`}
 $('#fundo').innerHTML=`<svg viewBox="0 0 1000 1000"><g stroke="currentColor">${s}</g><g class="pont"><path d="M500 500V500A476 476 0 0 0 262 88z" class="ras"/><path d="M500 500V80" stroke="${CORM}" stroke-width="2" opacity=".22"/><path d="M500 84V14" stroke="${CORM}" stroke-width="7"/></g></svg>`;
 {const k=$('.k-dir'),v=e=>{const b=e.target.closest('[data-a^="modo:"]');if(b)que(b.dataset.a.slice(5))};k.addEventListener('pointerover',v);k.addEventListener('focusin',v);k.addEventListener('pointerleave',()=>que(MOD))}
 S.eu=0;palModos();document.body.className='v-cliente';desenha('e-fade');
 const h=location.hash.slice(1);if(['painel','monet','barbeiro','dono','nova','ia','monitor','entrada','deitado','semia','presc','cadastro'].includes(h)&&(h=='nova'||MODOS.some(m=>m[0]==h&&modVe(h))))X.modo(h)}else window.COMECA();
 /* Dica do gráfico: passar o mouse, tocar ou usar o teclado */
 const tip=$('#tip');const mo=e=>{const t=e.target.closest?.('[data-tip]');if(!t){tip.hidden=true;return}tip.textContent=t.dataset.tip;tip.hidden=false;const r=t.getBoundingClientRect(),w=tip.offsetWidth;tip.style.left=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2))+'px';tip.style.top=Math.max(6,r.top-tip.offsetHeight-8)+'px'};
 for(const n of['pointerover','pointerdown','focusin'])document.addEventListener(n,mo);document.addEventListener('scroll',()=>tip.hidden=true,true);
})();
