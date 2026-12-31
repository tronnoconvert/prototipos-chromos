'use strict';
/* Conectar o WhatsApp da barbearia, um passo por tela, para quem nunca fez isso. Vale para conectar e para reconectar.
   Os passos que acontecem dentro do WhatsApp aparecem antes de gerar o código: ele não vence enquanto a pessoa lê.
   O código fica só na memória desta tela. Recarregou, o servidor manda o mesmo de novo. */
Object.assign(IC,{copia:'<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="2"/><path d="M5.500 15.500H5a1.500 1.500 0 0 1-1.500-1.500V5A1.500 1.500 0 0 1 5 3.500h9A1.500 1.500 0 0 1 15.500 5v.5"/>',celq:'<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M10.500 18.500h3"/>',abre:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',duv:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.300a2.500 2.500 0 1 1 3.700 2.300c-.8.400-1.200 1-1.200 1.900M12 16.800v.1"/>'});
let ZW=null;
const ZWK='conqor.conecta',ZWS='suporte@conqor.com.br';
const zwSo=()=>/iPhone|iPad|iPod/i.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1?'iphone':'android',zwCel=()=>/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||innerWidth<700||!REAL&&A.vista!='painel';
const zwDono=()=>!REAL||REAL.quem.papel=='dono',zpSt=()=>REAL?S.zap?.st||'':WA.st=='on'?'ok':'falta';
const zwFone=t=>{const d=soN(String(t||'')).replace(/^55(?=\d{10,11}$)/,'');return d.length<3?d:`(${d.slice(0,2)}) ${d.length>6?d.slice(2,-4)+'-'+d.slice(-4):d.slice(2)}`};
/* O que passa a acontecer, sem prometer o que está desligado */
const zwFaz=()=>tem('ia')?['A secretária responde quem chamar no WhatsApp','Ela marca, muda e cancela direto na sua agenda','A confirmação dos horários sai sozinha, se estiver ligada']:['A confirmação dos horários sai sozinha, se estiver ligada','O cliente recebe pelo número da barbearia','Você não precisa deixar nada aberto'];
/* Só para o dono de quem tem a secretária: com a saudação ligada, o cliente receberia duas respostas */
const zwSau=()=>tem('ia')&&ZW.dono?'<p class="zw-sau">Se você usa mensagem automática de saudação no WhatsApp Business, desligue: a secretária já responde.</p>':'';
const zwPq=()=>tem('ia')?'Sem isso, a secretária não consegue responder os seus clientes.':'Sem isso, a confirmação dos horários não sai sozinha.';

/* ---------- Desenhos do caminho: nossos, simples, com o lugar de tocar aceso ---------- */
const zwT=(x,y,t,k='')=>`<text x="${x}" y="${y}" ${k}>${t}</text>`,zwL=(y,w=70)=>`<circle cx="26" cy="${y}" r="9" class="s"/><rect x="42" y="${y-7}" width="${w}" height="5" rx="2.500" class="s"/><rect x="42" y="${y+3}" width="${w*.62}" height="4" rx="2" class="s f"/>`;
const zwM=(x,y,w,h,r=8)=>`<rect class="al" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const zwFig=(n,d,dentro)=>`<figure class="zw-d"><svg viewBox="0 0 170 190" role="img" aria-label="${d}"><rect x="3" y="3" width="164" height="184" rx="20" class="ap"/><rect x="11" y="11" width="148" height="168" rx="13" class="te"/>${dentro}</svg><figcaption>${n?`<i aria-hidden="true">${n}</i>`:''}<span>${d}</span></figcaption></figure>`;
const ZWD={
 android:[()=>zwFig(1,'Toque nos três pontinhos, no alto',zwT(22,35,'Conversas','class="t"')+[70,100,130,160].map((y,i)=>zwL(y,[76,60,84,66][i])).join('')+zwM(132,18,22,26)+'<circle cx="143" cy="25" r="2.300" class="p"/><circle cx="143" cy="31" r="2.300" class="p"/><circle cx="143" cy="37" r="2.300" class="p"/>')
  +zwFig(2,'Toque em “Aparelhos conectados”',zwT(22,35,'Conversas','class="t"')+[100,130,160].map(y=>zwL(y,60)).join('')+'<rect x="34" y="20" width="121" height="104" rx="8" class="mn"/><rect x="46" y="34" width="60" height="6" rx="3" class="s"/>'+zwM(38,50,113,28)+zwT(94.5,67.500,'Aparelhos conectados','class="q n" text-anchor="middle"')+'<rect x="46" y="90" width="72" height="6" rx="3" class="s"/><rect x="46" y="106" width="50" height="6" rx="3" class="s"/>')],
 iphone:[()=>zwFig(1,'Toque em “Configurações”, embaixo, no canto',zwT(22,38,'Conversas','class="t"')+[68,96,124].map((y,i)=>zwL(y,[76,60,84][i])).join('')+'<path d="M11 146h148" class="ln"/><circle cx="36" cy="158" r="5" class="s"/><circle cx="66" cy="158" r="5" class="s"/><circle cx="96" cy="158" r="5" class="s"/>'+zwM(108,148,49,29)+'<circle cx="132.500" cy="157" r="4" class="o"/>'+zwT(132.5,172,'Configurações','class="q m" text-anchor="middle"'))
  +zwFig(2,'Toque em “Aparelhos conectados”',zwT(22,38,'Configurações','class="t"')+zwL(62,70)+'<rect x="18" y="82" width="134" height="86" rx="9" class="mn"/><rect x="42" y="93" width="58" height="6" rx="3" class="s"/>'+zwM(21,108,128,28)+zwT(85,125.500,'Aparelhos conectados','class="q" text-anchor="middle"')+'<rect x="42" y="150" width="70" height="6" rx="3" class="s"/>')]};
const zwD3=()=>zwFig(3,'Toque em “Conectar aparelho”',zwT(22,36,'Aparelhos conectados','class="t"')+'<rect x="50" y="54" width="70" height="42" rx="6" class="o"/><path d="M40 102h90" class="o"/>'+zwM(24,122,122,30,15)+zwT(85,141,'Conectar aparelho','class="q" text-anchor="middle"'));
const zwD4=qr=>qr?zwFig(4,'A câmera abre. Aponte para o quadrado que vai aparecer aqui',zwT(85,36,'Aponte a câmera','class="t" text-anchor="middle"')+zwM(40,52,90,90,12)+'<path d="M58 70h16v16H58zM96 70h16v16H96zM58 108h16v16H58zM96 108h7v7M112 108v16H96" class="o"/>')
 :zwFig(4,'Toque em “Conectar com número de telefone”, embaixo',zwT(85,36,'Leia o código','class="t" text-anchor="middle"')+'<rect x="48" y="50" width="74" height="66" rx="10" class="s f"/>'+zwM(15,136,140,30)+zwT(85,150,'Conectar com','class="q" text-anchor="middle"')+zwT(85,161,'número de telefone','class="q" text-anchor="middle"'));
const zwD5=()=>zwFig('','É aqui que você digita ou cola o código',zwT(85,40,'Digite o código','class="t" text-anchor="middle"')+[0,1,2,3].map(i=>`<rect x="${19+i*15}" y="70" width="12.500" height="22" rx="3" class="zwa"/><rect x="${93+i*15}" y="70" width="12.500" height="22" rx="3" class="zwa"/>`).join('')+'<path d="M82 81h6" class="ln"/>'+zwM(14,62,142,38)+[0,1,2].map(i=>`<rect x="20" y="${122+i*18}" width="130" height="12" rx="4" class="s f"/>`).join(''));

/* ---------- Telas ---------- */
const zwB=(a,t,c='',x='')=>`<button type="button" class="zw-b ${c}" data-a="${a}" ${x}>${t}</button>`,zwK=(a,t)=>`<button type="button" class="zw-k" data-a="${a}">${t}</button>`;
const zwNunca=()=>`<p class="zw-n">${I('lock')}<span><b>${ZW.qr?'Nunca mande foto deste QR Code para ninguém.':'Nunca passe este código para ninguém.'}</b> O Conqor nunca pede.</span></p>`;
const zwOutro=()=>zwK('zwJeito',ZW.qr?'Estou no mesmo celular? Usar código':'O WhatsApp está em outro celular? Usar QR Code');
const zwCam=()=>(ZW.so=='iphone'?['Configurações, embaixo','Aparelhos conectados']:['Três pontinhos, no alto','Aparelhos conectados']).concat('Conectar aparelho',ZW.qr?'Aponte a câmera':'Conectar com número de telefone');
const zwVivo=()=>ZW.ate>Date.now();
const zwCod=()=>`<div class="zw-c" role="img" aria-label="Código: ${[...ZW.cod].join(' ')}"><b>${ZW.cod.slice(0,4)}</b><b>${ZW.cod.slice(4)}</b></div>`;
const ZWP=[
 ()=>[ZW.dono?'Este é o número da barbearia?':'Você está com o celular da barbearia?',`${ZW.dono?`<p>${zpSt()=='caiu'?'O WhatsApp desconectou. Vamos ligar de novo.':'É o número do WhatsApp que os clientes chamam.'}</p><label class="zw-t"><span>Número com DDD</span><input id="zw-tel" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" value="${esc(ZW.tel)}" placeholder="(00) 00000-0000" aria-describedby="zw-e"></label><p class="zw-e" id="zw-e" role="alert">${esc(ZW.erro||'')}</p>`:`<p>Só dá para ligar o mesmo número de antes.</p><p class="zw-g">Final ${esc(ZW.fim||'')}</p>`}`,zwB('zwVai',ZW.dono?'Sim, é este':'Sim, estou com ele','pri')+(ZW.rec?zwK('zwPula','Já sei o caminho, ir para o código'):'')+zwOutro()],
 ()=>['Veja onde tocar no WhatsApp',`<p>Só olhe por enquanto. Você vai fazer isso daqui a pouco.</p><div class="zw-ds">${ZWD[ZW.so].map(f=>f()).join('')}</div>${zwK('zwSo',`Meu celular é outro (${ZW.so=='iphone'?'não é iPhone':'é um iPhone'})`)}`,zwB('zwVai','Entendi, próximo','pri')],
 ()=>['Depois, toque aqui',`<div class="zw-ds">${zwD3()}${zwD4(ZW.qr)}${ZW.qr?'':zwD5()}</div>`,zwB('zwVai','Entendi, próximo','pri')],
 ()=>ZW.st=='gera'?['Só um instante',`<p role="status">Estamos preparando o seu código.</p><div class="zw-r" aria-hidden="true"></div>`,'']
  :ZW.st=='falha'?['Não deu certo ainda',`<p role="alert">${esc(ZW.erro)}</p>`,zwB('zwGera','Tentar de novo','pri')+zwK('zwPasso1','Conferir o número')]
  :ZW.st=='venceu'?['Sem problema, vamos gerar outro','<p>O código anterior já não vale. Isso acontece, é só pedir um novo.</p>',zwB('zwGera',ZW.qr?'Gerar outro QR Code':'Gerar outro código','pri')+zwK('zwNao','Não está dando certo')]
  :ZW.st!='vale'?[ZW.qr?'Agora, o QR Code':'Agora, o seu código',`<p>${ZW.qr?'Pegue o celular da barbearia. O QR Code aparece aqui.':'Ele vale por alguns minutos. Gere quando estiver pronto.'}</p>${zwSau()}${zwLem()}${zwNunca()}`,zwB('zwGera',ZW.qr?'Gerar QR Code':'Gerar código','pri')+zwOutro()]
  :ZW.qr?['Aponte a câmera para cá',`<p>Use o celular da barbearia, com o caminho aqui embaixo.</p><div class="zw-q">${ZW.img?`<img src="${ZW.img}" alt="QR Code para conectar o WhatsApp">`:qrFalso(7)}</div><p class="zw-s" role="status">${zwTempo()}</p>${zwLem()}${zwNunca()}`,zwFalso()+zwK('zwNao','Não está dando certo')+zwOutro()]
  :['Este é o seu código',`${zwCod()}<p class="zw-s" role="status">${zwTempo()}</p>${zwB('zwCopia',ZW.copiou?I('check')+'Copiado!':I('copia')+'Copiar código',ZW.copiou?'ok':'pri')}${zwZap()}<p>${ZW.copiou?'Agora abra o WhatsApp e cole o código.':'Copie, abra o WhatsApp e cole. Também dá para digitar.'}</p>${zwLem()}${zwNunca()}`,zwFalso()+zwK('zwNao','Não está dando certo')+zwOutro()]];
const zwZap=()=>(zwCel()?`<a class="zw-b ${ZW.copiou?'pri':''}" href="whatsapp://${ZW.so=='iphone'?'app':'send'}" data-a="zwAbriu">${I('abre')}Abrir o WhatsApp</a>`:'')+(ZW.naoAbriu?'<p class="zw-m" role="status">Não abriu? Saia desta tela e toque no WhatsApp do seu celular. O código continua aqui.</p>':'');
const zwTempo=()=>'Ainda dá tempo. Esta tela muda sozinha quando conectar.';
const zwLem=()=>`<div class="zw-l"><b>O caminho no WhatsApp</b><ol>${zwCam().map(t=>`<li>${t}</li>`).join('')}</ol></div>`;
const zwFalso=()=>REAL?'':zwB('zwFez','Simular a conexão');
const ZWV={
 confere:()=>['É esse mesmo o número?',`<p>O WhatsApp que conectou termina em</p><p class="zw-g">${esc(ZW.final)}</p><p>É diferente do número que você digitou. Nenhuma mensagem sai até você responder.</p>`,zwB('zwSim','Sim, é esse','pri')+zwB('zwOutroN','Não, usar outro número')],
 pronto:()=>['Pronto! Seu WhatsApp está conectado',`<div class="zw-ok" aria-hidden="true">${I('check')}</div><ul class="zw-u">${zwFaz().map(t=>`<li>${I('check')}<span>${t}</span></li>`).join('')}</ul>${zwSau()}<p>Se um dia desconectar, avisamos aqui, e você liga de novo do mesmo jeito.</p>`,zwB('zwFecha','Terminar','pri')],
 nao:()=>['Não deu certo ainda',ZW.recusa=='duas'?`<p role="alert">Este número já está ligado a outra barbearia no Conqor. Desconecte lá primeiro, ou use outro número.</p>`:ZW.recusa=='outro'?`<p role="alert">Esse não é o número de antes${ZW.fim?`, com final ${esc(ZW.fim)}`:''}. Só o dono pode trocar o número.</p>`:`<p>Acontece com muita gente. Quase sempre é um destes motivos:</p><ol class="zw-3"><li><b>O número está diferente</b><span>O código só vale no WhatsApp do número que você digitou.</span></li><li><b>O código venceu ou faltou uma letra</b><span>Gere outro e use o botão de copiar.</span></li><li><b>O celular ficou sem internet</b><span>Confira a internet e abra o WhatsApp de novo.</span></li></ol>`,zwB('zwDeNovo','Tentar de novo','pri')],
 ajuda:()=>['Preciso de ajuda',`<div class="zw-a"><h2>Não acho “Aparelhos conectados”</h2><p>No Android, fica nos três pontinhos, no alto. No iPhone, em Configurações. Se não aparecer, atualize o WhatsApp.</p><h2>Não aparece “Conectar com número de telefone”</h2><p>Toque antes em “Conectar aparelho”. A frase fica embaixo, na tela da câmera.</p><h2>Vou perder minhas conversas?</h2><p>Não. O WhatsApp continua igual no seu celular.</p><h2>E se eu não quiser mais?</h2><p>Você desconecta quando quiser, aqui ou no próprio WhatsApp.</p><h2>Ainda com dúvida?</h2><p>Escreva para <a href="mailto:${ZWS}">${ZWS}</a>. <b>Nunca mande o código para ninguém</b>, nem para o suporte.</p></div>`,zwB('zwAjX','Voltar para onde eu estava','pri')]};
const zwAtual=()=>ZW.aj?ZWV.ajuda():ZWV[ZW.st]?ZWV[ZW.st]():ZWP[ZW.p-1]();
const zwTela=()=>{const[t,c,r]=zwAtual(),v=ZW.aj||ZWV[ZW.st],q=ZW.st=='pronto';return`<header>${ZW.aj?'':!v&&ZW.p>1&&ZW.st!='gera'?`<button type="button" class="zw-v" data-a="zwVolta">${I('back')}Voltar</button>`:'<span></span>'}${ZW.aj||q?'':`<button type="button" class="zw-v" data-a="zwFecha">${ZW.st=='vale'||ZW.st=='gera'?'Fechar':'Depois'}</button>`}</header>
<div class="zw-i">${v?'':`<div class="zw-p"><span>Passo ${ZW.p} de 4</span><i aria-hidden="true">${[1,2,3,4].map(i=>`<u class="${i<=ZW.p?'on':''}"></u>`).join('')}</i></div>`}<h1 id="zw-h" tabindex="-1">${t}</h1>${c}<div class="zw-f">${r}${ZW.aj||q?'':`<button type="button" class="zw-k" data-a="zwAj">${I('duv')}Preciso de ajuda</button>`}</div></div>`};
/* `nova`: outra tela, volta ao topo e o leitor de tela lê o título. Sem isso, redesenha no lugar e mantém o foco e o que foi digitado */
function zwDes(nova){const e=$('#zw');if(!e||!ZW)return;const s=nova?0:e.scrollTop,f=document.activeElement?.closest?.('#zw')&&document.activeElement.dataset.a;const te=$('#zw-tel');if(te&&ZW.p==1)ZW.tel=te.value;const h=zwTela();if(!nova&&ZW.h==h)return;ZW.h=h;e.innerHTML=`<div class="zw-w">${h}</div>`;e.scrollTop=s;const t=$('#zw-h');if(nova){t.focus({preventScroll:true});if(!REDUZ)$('.zw-i',e).animate([{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.7,.3,1)'})}else if(f)($(`#zw [data-a="${f}"]`)||t).focus({preventScroll:true});zwGuarda()}
const zwGuarda=()=>{if(!REAL)return;try{ZW&&ZW.p==4&&['vale','gera','venceu','confere'].includes(ZW.st)?sessionStorage.setItem(ZWK,JSON.stringify({c:SLUG,q:ZW.qr?1:0,s:ZW.so,t:Date.now()})):sessionStorage.removeItem(ZWK)}catch{}};

/* ---------- Abrir, andar e fechar ---------- */
function zwAbre(o={}){if(ZW)return;fechaFolha();if($('#p-mod')&&!$('#p-mod').hidden)pmF();const z=S.zap||{},rec=REAL&&z.st=='caiu';
 ZW={p:1,st:'',qr:!zwCel(),so:zwSo(),dono:zwDono(),rec,tel:zwFone(REAL?WA.num||(typeof CZ!='undefined'?CZ.tel:'')||'':'(00) 90000-0000'),fim:z.fim||'',cod:'',img:'',ate:0,vez:0,...o};ZW.foco=document.activeElement?.dataset?.a;
 const e=document.createElement('div');e.id='zw';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-labelledby','zw-h');(A.vista=='painel'?document.body:$('#fone')).append(e);fundo();zpFaixa();zwDes(1);
 /* Já pode ter alguma coisa em andamento, ou o número completo ainda não chegou */
 if(REAL)zwOlha(1)}
function zwFecha(){const f=ZW?.foco;clearInterval(ZW?.id);ZW=null;try{sessionStorage.removeItem(ZWK)}catch{}$('#zw')?.remove();zpFaixa();fundo();upd();waDes();if(czRz())czDes();if(f)$(`[data-a="${CSS.escape(f)}"]`)?.focus({preventScroll:true})}
const zwPara=()=>{clearInterval(ZW.id);ZW.id=0};
function zwEspera(){zwPara();let k=0;ZW.id=setInterval(()=>{if(!ZW)return;if(ZW.st=='vale'&&!zwVivo()){ZW.st='venceu';ZW.cod=ZW.img='';zwDes(!ZW.aj);return}/* Vencido, ainda olha por um tempo: a pessoa pode ter digitado no último segundo */if(++k%4==0&&!document.hidden)zwOlha();if(ZW.st!='vale'&&Date.now()-ZW.ate>60e3)zwPara()},1000)}
function zwFim(){zwPara();ZW.st='pronto';ZW.cod=ZW.img='';ZW.aj=0;if(REAL){S.zap={...S.zap,st:'ok'};zpFaixa()}WA.st='on';V++;zwDes(1)}
/* O que o servidor respondeu decide a tela. `abriu`: primeira olhada, não tira ninguém do passo 1 sem motivo */
function zwRecebe(r,abriu){if(!ZW)return;const era=ZW.st,p=ZW.p;if(r.numero){WA.num=r.numero;if(ZW.p==1&&!ZW.st&&ZW.dono&&!soN($('#zw-tel')?.value||ZW.tel)){ZW.tel=zwFone(r.numero);const i=$('#zw-tel');if(i)i.value=ZW.tel}}
 if(r.estado=='ligado')return zwFim();
 if(/^\d{4}$/.test(r.conferir||'')){ZW.st='confere';ZW.final=r.conferir;ZW.cod=ZW.img='';zwPara();return zwDes(era!='confere')}
 if(r.recusa&&!abriu){ZW.st='nao';ZW.recusa=r.recusa;ZW.cod=ZW.img='';zwPara();return zwDes(1)}
 const cod=/^[A-Z0-9]{8}$/.test(r.codigo||'')?r.codigo:'',img=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(r.qr||'')?r.qr:'';
 if((cod||img)&&ZW.st!='nao'){if(abriu&&ZW.p<4&&!ZW.volta_)return;if(!cod==!!ZW.qr||abriu){ZW.qr=!cod;const novo=cod!=ZW.cod;ZW.cod=cod;ZW.img=img;ZW.ate=Date.now()+Math.max(0,Math.min(300,+r.resta||0))*1000;ZW.p=4;ZW.st=zwVivo()?'vale':'venceu';if(novo)ZW.copiou=0;if(!ZW.id)zwEspera();return zwDes(era!=ZW.st||p!=4)}}
 /* A tentativa acabou no WhatsApp antes do nosso tempo */
 if(ZW.st=='vale'&&r.estado=='desligado'&&!r.jeito){ZW.st='venceu';ZW.cod=ZW.img='';ZW.ate=Date.now();return zwDes(1)}
 if(ZW.volta_&&ZW.st=='gera'){ZW.st='';zwPara();zwDes(1)}}
function zwOlha(abriu){if(!REAL||!ZW||ZW.indo)return;const vez=ZW.vez;ZW.indo=1;NET.chama('zapEstado').then(r=>{if(ZW){ZW.indo=0;if(ZW.vez==vez&&(ZW.st!='gera'||ZW.volta_))zwRecebe(r,abriu)}},()=>{if(ZW){ZW.indo=0;if(ZW.volta_&&ZW.st=='gera'){ZW.st='';zwDes(1)}}})}
function zwGera(){ZW.volta_=0;ZW.vez++;ZW.recusa=ZW.erro='';ZW.p=4;ZW.st='gera';ZW.cod=ZW.img='';ZW.copiou=ZW.naoAbriu=0;zwPara();zwDes(1);const vez=ZW.vez;
 if(!REAL){setTimeout(()=>{if(ZW?.vez==vez){ZW.st='vale';ZW.cod=ZW.qr?'':'EXEMPLO0';ZW.ate=Date.now()+150e3;zwEspera();zwDes(1)}},REDUZ?0:700);return}
 const tel=soN(ZW.tel);NET.chama('zapLiga',{...(ZW.dono&&tel?{tel}:{}),...(ZW.qr?{qr:true}:{})},{tempo:60000}).then(r=>{if(ZW?.vez==vez){ZW.st='';zwRecebe(r);if(ZW&&!ZW.st){ZW.st='falha';ZW.erro='O WhatsApp não respondeu agora. Tente de novo.';zwDes(1)}}},e=>{if(ZW?.vez==vez){ZW.st='falha';ZW.erro=e.message||'Não deu para falar com o WhatsApp agora.';zwDes(1)}})}
const zwNum=()=>{if(!ZW.dono)return true;const i=$('#zw-tel');if(i)ZW.tel=i.value;const d=soN(ZW.tel).replace(/^55(?=\d{10,11}$)/,'');if(d.length==10||d.length==11){ZW.tel=zwFone(d);ZW.erro='';return true}ZW.erro='Confira o número. Ele precisa do DDD, como (11) 90000-0000.';$('#zw-e').textContent=ZW.erro;i.setAttribute('aria-invalid','true');i.focus();return false};
X.zwAbre=()=>zwAbre();
X.zwFecha=zwFecha;
X.zwVai=()=>{if(ZW.p==1&&!zwNum())return;ZW.p++;ZW.st='';zwDes(1)};
X.zwPula=()=>{if(zwNum()){ZW.p=4;zwGera()}};
X.zwPasso1=()=>{zwPara();ZW.st='';ZW.p=1;zwDes(1)};
X.zwSo=()=>{ZW.so=ZW.so=='iphone'?'android':'iphone';zwDes(1)};
X.zwJeito=()=>{if(ZW.p==1){const i=$('#zw-tel');if(i)ZW.tel=i.value}zwPara();ZW.vez++;ZW.qr=!ZW.qr;const ja=ZW.st=='vale';ZW.st='';ja?zwGera():zwDes(1)};
X.zwGera=zwGera;
X.zwNao=()=>{ZW.recusa='';ZW.st='nao';zwDes(1)};
X.zwDeNovo=()=>{ZW.rec=ZW.rec||1;X.zwPasso1()};
X.zwCopia=()=>{const ok=()=>{if(ZW){ZW.copiou=1;zwDes()}},nao=()=>{const c=$('.zw-c');if(!c)return;/* Navegador antigo: seleciona e tenta do jeito velho */const t=document.createElement('textarea');t.value=ZW.cod;t.style.cssText='position:fixed;opacity:0';$('#zw').append(t);t.select();let f=false;try{f=document.execCommand('copy')}catch{}t.remove();f?ok():avisa('Não deu para copiar. Digite o código no WhatsApp')};navigator.clipboard?navigator.clipboard.writeText(ZW.cod).then(ok,nao):nao()};
X.zwAjX=()=>{ZW.aj=0;zwDes(1)};
X.zwFez=()=>{zwFim();S.hist.unshift({q:QUEMFAZ(),t:'Conectou o WhatsApp',h:'Hoje, '+hh(AG)})};
X.zwSim=()=>{const v=++ZW.vez;NET.chama('zapConfirma',{final:ZW.final}).then(r=>{if(ZW?.vez==v)zwRecebe(r)},e=>avisa(esc(e.message)))};
X.zwOutroN=()=>{const v=++ZW.vez;NET.chama('zapDesliga').then(()=>{if(ZW?.vez==v){ZW.rec=false;X.zwPasso1()}},e=>avisa(esc(e.message)))};
X.zwVolta=()=>{zwPara();ZW.vez++;ZW.st='';ZW.cod=ZW.img='';ZW.p--;zwDes(1)};
X.zwAbriu=()=>{setTimeout(()=>{if(ZW&&!document.hidden&&ZW.st=='vale'){ZW.naoAbriu=1;zwDes()}},2500)};
X.zwAj=()=>{const i=$('#zw-tel');if(i)ZW.tel=i.value;ZW.aj=1;zwDes(1)};
X.zwQuem=i=>{NET.chama('zapQuem',{barbeiro:i||null}).then(r=>{WA.quem=r.reconecta||'';waDes();avisa(r.reconecta?'Pronto. Ele pode reconectar o mesmo número':'Só você reconecta')},e=>avisa(esc(e.message)))};
/* Voltou do WhatsApp: confere na hora, sem esperar a próxima vez */
for(const n of['visibilitychange','pageshow','focus'])(n=='visibilitychange'?document:window).addEventListener(n,()=>{if(ZW&&!document.hidden&&['vale','venceu'].includes(ZW.st))zwOlha()});
/* Enquanto digita, o número já aparece como (31) 98888-0001. Mexendo no meio, espera sair do campo para não pular o cursor. Começou a corrigir: o recado de erro sai */
document.addEventListener('focusout',e=>{if(e.target.id=='zw-tel')e.target.value=zwFone(e.target.value)});
document.addEventListener('input',e=>{if(e.target.id!='zw-tel'||!ZW)return;const i=e.target,v=zwFone(i.value);if(i.selectionStart==i.value.length&&!/^delete/.test(e.inputType||'')&&soN(i.value).length<=11)i.value=v;if(ZW.erro){ZW.erro='';$('#zw-e').textContent='';e.target.removeAttribute('aria-invalid')}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&ZW){e.preventDefault();e.stopImmediatePropagation();ZW.aj?X.zwAjX():ZW.st!='gera'&&zwFecha()}else if(e.key=='Enter'&&e.target.id=='zw-tel'){e.preventDefault();X.zwVai()}},true);

/* ---------- Onde aparece ---------- */
/* "Falta conectar o WhatsApp": Hoje, painel e fim do cadastro. Some sozinho quando conecta. Se já esteve ligado e caiu, quem avisa é a faixa */
const zpCard=()=>{const s=zpSt();if(!zwDono()||!['falta','confere'].includes(s))return'';const[t,x]=s=='confere'?['Confira o número do WhatsApp','Conectou um número diferente. Diga se é esse mesmo.']:['Falta conectar o WhatsApp',zwPq()];return`<button type="button" class="h4-c zp-c" data-a="zwAbre">${I('celq')}<span><b>${t}</b><small>${x}</small></span>${I('next')}</button>`};
{const h=T.dhoje;T.dhoje=()=>{const c=zpCard(),x=h();return c?x.replace(/(<section class="h4-v">)/,(_,a)=>c+a):x}}
{const g=Q.geral;Q.geral=()=>zpCard()+g()}
/* A faixa: o dono reconecta dali; o barbeiro avisa o dono, ou reconecta se o dono deixou. Quem pode reconectar vê também a borda da mensalidade vencida (`mz-p7`) pulsando.
   Dentro do passo a passo as duas saem, para ler com calma */
function zpFaixa(){const f=document.getElementById('r-zap');if(!f)return;const z=S.zap||{},v=REAL&&REAL.quem.tipo=='equipe'&&z.st=='caiu'&&!ZW,r=document.documentElement,pode=v&&(zwDono()||z.posso);const h=!v?'':pode?`<button data-a="zwAbre"><span>WhatsApp desconectado.</span> <b>Reconectar agora</b></button>`:'<p>WhatsApp desconectado, avise o dono</p>';if(f.innerHTML!=h)f.innerHTML=h;if(f.hidden==v)f.hidden=!v;if(v){r.dataset.zap='';r.style.setProperty('--zapf',f.offsetHeight+'px')}else delete r.dataset.zap;const b=document.querySelector('.zp-p');if(!pode)b?.remove();else if(!b)f.insertAdjacentHTML('afterend','<div class="mz-p7 zp-p" aria-hidden="true"></div>')}
/* O que chegou do servidor muda a tela do WhatsApp uma vez só: quem acabou de tocar aqui não vê o botão voltar atrás */
if(REAL){let era;addEventListener('resize',()=>zpFaixa());const u=upd;upd=function(){if(S.zap!==era){era=S.zap;if(zwDono()&&era?.st&&WA.st!='sai')WA.st=era.st=='ok'?'on':'off'}u();zpFaixa()}}
/* Recarregou no meio, ou o celular fechou a página enquanto a pessoa estava no WhatsApp: volta para o mesmo lugar */
function zwRetoma(){zpFaixa();let g;try{g=JSON.parse(sessionStorage.getItem(ZWK)||'null')}catch{}if(!g||g.c!=SLUG||!(Date.now()-g.t<10*6e4)||!(zwDono()||S.zap?.posso)||zpSt()=='ok')return false;zwAbre({p:4,st:'gera',volta_:1,qr:!!g.q,so:g.s=='iphone'?'iphone':'android'});return true}
