'use strict';
/* Conta da barbearia no Conqor: indicação de outra barbearia e a tela do WhatsApp. Conectar e reconectar moram em conexao.js.
   A indicação é do dono e também do barbeiro; o desconto é sempre da barbearia, e o barbeiro não vê valores.
   O resto é só do dono. Cliente nunca vê estas telas. No protótipo, tudo aqui é exemplo. */
Object.assign(IC,{pres_:'<path d="M4 9h16v4H4zM6 13v8h12v-8M12 9v12M12 9C8 9 7 3.500 9.500 3.500S12 9 12 9s0-5.500 2.500-5.500S16 9 12 9"/>',liga:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.500v2.500M20 14v2.500M14 20h2.500M20 20h.01"/>'});
Object.assign(OURO,{indica:'<path class="f" d="M5 11h22v5H5z"/><path d="M5 11h22v5H5zM7 16v11h18V16M16 11v16M16 11c-5 0-7-6.500-3.500-6.500S16 11 16 11s0-6.500 3.500-6.500S21 11 16 11"/>',whats:'<path d="M5 5h8v8H5zM19 5h8v8h-8zM5 19h8v8H5z"/><path class="c" d="M19 19h3.500v3.500M27 19v3.500M19 27h3.500M27 27h.01"/>'});
/* Regra da indicação em um lugar só: muda aqui, muda em todas as telas. No real o valor vem do servidor (cobraVe) */
const IND={valor:REAL?0:50,meses:3,espera:2,link:`conqor.com.br/convite/${SLUG}`,l:REAL?[]:[{n:'Barbearia do Bairro',m:3},{n:'Studio Navalha',m:1},{n:'Corte da Vila',m:6}]};
const indE=x=>x.m<IND.espera?[`Falta completar o ${IND.espera}º mês`,0]:x.m<IND.espera+IND.meses?[`Desconto ${x.m-IND.espera+1} de ${IND.meses}`,1]:['Os 3 descontos já foram usados',0];
const indP=x=>`<span class="ind-p" role="img" aria-label="${indE(x)[0]}">${[...Array(IND.espera+IND.meses)].map((_,i)=>`<i class="${i<IND.espera?'':'d'} ${i<x.m||i>=IND.espera&&i<=x.m?'on':''}"></i>`).join('')}</span>`;
const indHoje=()=>IND.l.filter(x=>indE(x)[1]).length*IND.valor;
const indBar=()=>A.modo=='barbeiro'&&A.vista!='painel',indQ=()=>IND.valor?`${brl0(IND.valor)} de desconto por mês, por ${IND.meses} meses.`:'O desconto entra na mensalidade da barbearia.';
const indRegra=()=>indBar()||!IND.valor?`<ol class="ind-r"><li><b>Mande o link</b>para quem tem barbearia ou salão.</li><li><b>A pessoa assina o Conqor</b>e continua usando.</li><li><b>O desconto é da barbearia</b>e entra na mensalidade dela.</li></ol>`:`<ol class="ind-r"><li><b>Mande o seu link</b>para quem tem barbearia ou salão.</li><li><b>A pessoa assina o Conqor</b>e completa o ${IND.espera}º mês.</li><li><b>${brl0(IND.valor)} de desconto por mês</b>na assinatura ${DA}, durante ${IND.meses} meses.</li></ol>`;
const indLink=()=>`<div class="ind-l"><code>${esc(IND.link)}</code><button class="bt pri pr" data-a="indCopia">Copiar link</button></div>`;
X.indCopia=()=>{const f=()=>avisa(REAL?'Link copiado':'Link de exemplo copiado');navigator.clipboard?navigator.clipboard.writeText('https://'+IND.link).then(f,()=>avisa('Não deu para copiar neste navegador')):avisa('Não deu para copiar neste navegador')};
Q.indica=()=>`<div class="cta_"><section class="cd ind-h"><h2>Indique outra barbearia</h2><p>Quem você indica assina, e a sua mensalidade fica menor.</p>${indLink()}${indRegra()}</section><section class="cd"><header><h2>Suas indicações</h2></header><div class="ind-t"><span>Desconto neste mês</span><b>${brl0(indHoje())}</b></div>${IND.l.map(x=>{const[e,on]=indE(x);return`<div class="es ind-i"><div><b>${esc(x.n)}</b><small class="${on?'sim':''}">${e}</small></div>${indP(x)}</div>`}).join('')}<p class="cta-n">${REAL&&!IND.l.length?'Ninguém entrou pelo seu link ainda. Quando alguém assinar, aparece aqui.':'Os 2 primeiros traços são os meses de espera. Os 3 seguintes são os descontos.'}${REAL?'':' Barbearias de exemplo.'}</p></section></div>`;
/* No celular: folha para o dono e para o barbeiro */
X.indica=()=>A.modo!='cliente'&&folha(()=>`<h2>Indique uma barbearia</h2><p class="su">${indBar()?'O desconto é da barbearia, não seu.':`O desconto entra na assinatura ${DA}.`}</p>${indLink()}${indRegra()}`);
const indBt=()=>`<button class="avs" data-a="indica">${I('pres_')}<div><b>Indique uma barbearia</b><p>${indBar()?'O desconto é da barbearia.':indQ()}</p></div>${I('next')}</button>`;
{const h=T.bcom;T.bcom=()=>h()+`<div class="ind-b">${indBt()}</div>`}
{const h=T.dhoje;T.dhoje=()=>h()+`<div class="ind-b"><button class="avs" data-a="waCel">${I('liga')}<div><b>WhatsApp${WA.st=='on'?' conectado':WA.st=='?'?'':' desconectado'}</b><p>${WA.st=='on'?waFaz():WA.st=='?'?'Veja se está conectado.':'Conecte para a confirmação sair sozinha.'}</p></div>${I('next')}</button>${indBt()}</div>`}
/* WhatsApp. O desenho imita um QR Code, mas não guarda nada: ninguém consegue ligar um número de verdade por aqui */
const WA={st:REAL?'?':'on'};
const qrFalso=s=>{let x=s*7919+17,o='';const r=()=>(x=(x*1103515245+12345)%2147483648)/2147483648,z=(a,b)=>a<8&&b<8||a>16&&b<8||a<8&&b>16;for(let j=0;j<25;j++)for(let i=0;i<25;i++)if(!z(i,j)&&!(i>8&&i<16&&j>8&&j<16)&&r()>.52)o+=`M${i} ${j}h1v1h-1z`;const q=(a,b)=>`M${a} ${b}h7v7h-7zM${a+1} ${b+1}v5h5v-5zM${a+2} ${b+2}h3v3h-3z`;return`<svg viewBox="-2 -2 29 29" role="img" aria-label="Desenho de QR Code, só exemplo"><path fill="#fff" d="M-2-2h29v29h-29z"/><path fill="#10160a" fill-rule="evenodd" d="${o}${q(0,0)}${q(18,0)}${q(0,18)}"/><text x="12.500" y="13" text-anchor="middle" font-size="1.550" font-weight="700" fill="#10160a">exemplo</text></svg>`};
const waFaz=()=>pzPara()?'A secretária está pausada. Quem responde é você.':tem('ia')?'A secretária virtual está atendendo.':CF.on?`Confirmação sai ${cfT(CF.h)} antes.`:'A confirmação automática está desligada.';
const waC=()=>WA.st=='?'?`<div class="wa-e"><i></i><div><b>${WA.erro?'Não deu para ver agora':'Conferindo a ligação'}</b><p>${WA.erro?esc(WA.erro):'Leva poucos segundos.'}</p></div></div>${WA.erro?`<div class="wa-b">${bt('waVe','Tentar de novo','pri pr')}</div>`:''}`
 :WA.st=='on'?`<div class="wa-e on"><i></i><div><b>WhatsApp conectado</b><p>${REAL?WA.num?`Número com final ${esc(String(WA.num).replace(/\D/g,'').slice(-4))}. `:'':'Número de exemplo, final 0000. '}${waFaz()}</p></div></div><div class="wa-b">${tem('ia')?bt('assistIr','Ver as conversas','pri pr'):bt('cfIr','Ver a confirmação','pri pr')}${bt('waSai','Desconectar')}</div>`
 :`<div class="wa-e"><i></i><div><b>WhatsApp desconectado</b><p>Nenhuma mensagem sai enquanto estiver assim. O aplicativo continua marcando.</p></div></div><div class="wa-b">${bt('zwAbre',zpSt()=='caiu'?'Reconectar agora':zpSt()=='confere'?'Conferir o número':'Conectar o WhatsApp','pri pr')}</div>`;
/* Do último dia: falharam ou passaram do limite. Só o dono recebe o número */
const waNao=()=>REAL&&WA.nao>0?`<div class="wa-e r-wn"><div><b>${conte(WA.nao,'mensagem não saiu','mensagens não saíram')} nas últimas 24 horas</b><p>${WA.nao==1?'Esse cliente pode':'Esses clientes podem'} não saber do horário. Confira a agenda e ligue para quem falta confirmar.</p></div></div>`:'';
const waDes=()=>{$$('[data-wa]').forEach(e=>e.innerHTML=waC()+waNao())};
/* Desligado de fábrica: só o dono reconecta. Quem ele escolher liga só o mesmo número, e o dono fica sabendo. Dono que trabalha sozinho não tem a quem deixar: a escolha nem aparece */
const waEq=()=>{const n=limpa(czDn()?.n||'');return BR.filter(b=>b.id!=REAL.quem.barbeiro&&!(n&&limpa(b.n)==n))};
const waQuem=()=>REAL&&WA.quem!=null&&(waEq().length||WA.quem)?`<section class="cd"><header><h2>Se o WhatsApp cair</h2></header><p class="su">Quem mais pode reconectar? A pessoa só consegue ligar o mesmo número, e você recebe um aviso.</p><div class="wa-b wa-qm" role="group" aria-label="Quem pode reconectar">${[['','Só eu'],...waEq().map(b=>[b.id,esc(b.c)])].map(([i,n])=>bt('zwQuem:'+i,n,WA.quem==i?'pri pr':'',`aria-pressed="${WA.quem==i}"`)).join('')}</div></section>`:'';
Q.whats=()=>`<div class="cta_"><section class="cd"><header><h2>WhatsApp ${DA}</h2></header><div data-wa>${waC()+waNao()}</div></section>${pzCd()}${waQuem()}<section class="cd"><header><h2>Antes de conectar</h2></header><div class="wa-a"><p><b>Use o número da barbearia,</b> não o seu pessoal.</p><p><b>Não mostre o código para ninguém.</b> O Conqor nunca pede.</p><p><b>Esta não é a ligação oficial do WhatsApp.</b> O número pode ser desconectado ou bloqueado. Evite mandar mensagem em massa.</p><p><b>Para desligar a qualquer hora,</b> use esta tela ou Aparelhos conectados no celular.</p></div></section></div>`;
X.waSai=()=>{WA.st='sai';$$('[data-wa]').forEach(e=>e.innerHTML=`<div class="wa-e"><i></i><div><b>Desconectar o WhatsApp?</b><p>As confirmações param de sair na hora. Seus horários continuam marcados.</p></div></div><div class="wa-b">${bt('waSaiOk','Desconectar')}${bt('waFica','Manter conectado','pri pr')}</div>`)};
X.waSaiOk=()=>{WA.st='off';waDes();S.hist.unshift({q:QUEMFAZ(),t:'Desconectou o WhatsApp',h:'Hoje, '+hh(AG)});avisa('WhatsApp desconectado')};
X.waFica=()=>{WA.st='on';waDes()};
/* No real, quem liga e desliga é o servidor. A tela só pergunta como está */
if(REAL){
 const erro=e=>{WA.st='?';WA.erro=e.message;waDes()};
 const recebe=r=>{const antes=WA.st;WA.erro='';if(Number.isInteger(r.naoSairam))WA.nao=r.naoSairam;if(r.reconecta!==undefined)WA.quem=r.reconecta||'';if(r.numero)WA.num=r.numero;
  if(r.estado=='ligado')WA.st='on';else if(antes!='sai')WA.st='off';
  waDes();if(r.reconecta!==undefined&&!$('.wa-qm')&&A.vista=='painel'&&P.s=='whats')TR.mostra()};
 X.waVe=()=>{WA.st='?';WA.erro='';waDes();NET.chama('zapEstado').then(recebe,erro)};
 X.waSaiOk=()=>{NET.chama('zapDesliga').then(()=>{WA.st='off';S.zap={st:'falta'};waDes();avisa('WhatsApp desconectado')},erro)};
 let viu=0;const ve=()=>{if(viu||REAL.quem.papel!='dono')return;viu=1;NET.chama('zapEstado').then(r=>{recebe(r);if(A.vista!='painel'&&topo()?.t=='dhoje')TR.mostra()},()=>{WA.erro='Tente de novo em instantes.';waDes()})};
 const q=Q.whats,c=X.waCel,h=T.dhoje;Q.whats=()=>{ve();return q()};X.waCel=()=>{ve();c()};T.dhoje=()=>{if(A.modo=='dono')ve();return h()};
}
/* Desconectado, já abre o passo a passo */
X.waCel=()=>['falta','caiu','confere'].includes(zpSt())?zwAbre():folha(()=>`<h2>WhatsApp ${DA}</h2><div data-wa>${waC()+waNao()}</div>${pzCd()}${waQuem()}<p class="cta-n">Ligação não oficial: o WhatsApp pode desconectar ou bloquear o número. Não mostre o código para ninguém.</p>`);
X.assistIr=()=>{if(A.vista=='painel')return X.p('assist');X.modo('painel');X.p('assist')};

/* Nota fiscal: módulo opcional, contratado à parte. Só desenho: nenhuma nota é emitida e nenhum documento é pedido aqui */
Object.assign(IC,{nota:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>'});
Object.assign(OURO,{nota:'<path class="f" d="M8 4h16v24l-4-3-4 3-4-3-4 3z"/><path d="M8 4h16v24l-4-3-4 3-4-3-4 3zM12 11h8M12 16h8"/>'});
const NF={on:0,l:[{n:'Corte e barba',v:80,st:'ok'},{n:'Corte',v:50,st:'ok'},{n:'Barba',v:40,st:'fila'},{n:'Corte infantil',v:45,st:'erro'}]};
const nfE={ok:'Emitida',fila:'Na fila',erro:'Falta o CPF do cliente'};
const nfC=()=>`<div class="cta_"><section class="cd ind-h"><h2>Nota fiscal automática</h2><p>Módulo opcional, contratado à parte. O atendimento foi pago, a nota do serviço entra na fila.</p><ol class="ind-r"><li><b>Fale com o seu contador</b>Ele confirma as regras da cidade e do regime.</li><li><b>Cadastre a barbearia</b>CNPJ, inscrição municipal e certificado digital.</li><li><b>Atenda e receba</b>A nota segue sozinha.</li></ol><div class="wa-b">${bt('nfLiga',NF.on?'Desligar o exemplo':'Ver um exemplo ligado','pri pr')}</div></section><section class="cd"><header><h2>Notas de hoje</h2></header>${NF.on?NF.l.map((x,i)=>`<div class="es ind-i"><div><b>${esc(x.n)}, ${brl0(x.v)}</b><small class="${x.st=='ok'?'sim':''}">${nfE[x.st]}</small></div>${x.st=='erro'?bt('nfArruma:'+i,'Corrigir'):''}</div>`).join(''):'<p>O módulo está desligado. As notas aparecem aqui quando ele for contratado.</p>'}<p class="cta-n">Protótipo: nenhuma nota é emitida. Não envie CNPJ nem certificado digital por aqui.</p></section></div>`;
Q.nota=()=>`<div data-nf>${nfC()}</div>`;
const NFR=()=>{const e=$('[data-nf]');if(e)e.innerHTML=nfC()};
X.nfLiga=()=>{NF.on=NF.on?0:1;NFR()};X.nfArruma=i=>{NF.l[i].st='fila';avisa('Exemplo: a nota voltou para a fila');NFR()};
