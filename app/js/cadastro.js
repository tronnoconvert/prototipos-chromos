'use strict';
/* Cadastro único do dono, no primeiro acesso (pedido do usuário em 28/12/2026).
   Serve no celular (#cheia) e no painel (Q.cad). O que está aqui responde o cliente por regra, sem gastar IA. */
const CZT=['Sua barbearia','Quando abre','Serviços','Pagamento','Barbeiros','Detalhes'];
const CZD=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],CZO=[1,2,3,4,5,6,0];
const CZP={pix:'Pix',debito:'Débito',credito:'Crédito',dinheiro:'Dinheiro'};
const CZC=['#c4f02e','#c9a45c','#1f8a70','#2f6fde','#d2452f','#8c5bd6','#e8e8ec'];
const CZX={estac:['Estacionamento',[['','Não informar'],['Temos estacionamento próprio, sem custo.','Próprio, sem custo'],['Temos convênio com um estacionamento perto.','Convênio perto'],['Não temos estacionamento, mas dá para parar na rua.','Só na rua']]],
 tol:['Tolerância de atraso',[['','Não informar'],['5','5 minutos'],['10','10 minutos'],['15','15 minutos'],['20','20 minutos']]],
 canc:['Até quando pode cancelar',[['','Não informar'],['1','1 hora antes'],['2','2 horas antes'],['6','6 horas antes'],['24','1 dia antes']]],
 crian:['Atende criança?',[['','Não informar'],['Sim, atendemos criança.','Sim'],['Por enquanto não atendemos criança.','Não']]],
 wifi:['Tem Wi-Fi para o cliente?',[['','Não informar'],['Sim, temos Wi-Fi. É só pedir a senha no balcão.','Sim'],['Não temos Wi-Fi para clientes.','Não']]]};
const czEq=()=>({n:'',sv:null,hor:null}),czDn=()=>CZ.eq.find(e=>e.dono);
const czNovo=()=>({p:0,ini:0,ok:0,ed:0,per:'',nome:'',rua:'',bairro:'',cid:'',hor:CZD.map((_,i)=>({on:i>0,a:540,z:i==6?1020:1140})),
 sv:SV.filter(s=>!s.fora).slice(0,7).map((s,i)=>({id:s.id,n:s.n,on:i<3,p:'',d:s.dur})),pag:[],eq:[czEq()],op:{estac:'',tol:'',canc:'',crian:'',wifi:'',insta:''},logo:'',cor:FICHA.cor});
let CZ=czNovo();
const czH=m=>Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):''),czE=t=>{const l=[...t];return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1]};
const czPre=t=>{t=String(t).trim();const n=Number(t.includes(',')?t.replace(/\./g,'').replace(',','.'):t);return t&&n>0&&n<100000?Math.round(n*100)/100:0};
/* Junta os dias seguidos com o mesmo horário: "Segunda a sexta, das 9h às 19h." */
const czHor=()=>{const g=[];for(const i of CZO){const h=CZ.hor[i],k=h.on?h.a+'-'+h.z:'',u=g[g.length-1];if(u&&u.k==k)u.f=i;else g.push({i,f:i,k,h})}
 return g.map(x=>`${CZD[x.i]}${x.f!=x.i?(CZO.indexOf(x.f)-CZO.indexOf(x.i)==1?' e ':' a ')+CZD[x.f].toLowerCase():''}${x.k?`, das ${czH(x.h.a)} às ${czH(x.h.z)}`:x.f!=x.i?' fechados':' fechado'}.`).join(' ')};
const czSv=()=>CZ.sv.filter(s=>s.on),czEnd=()=>`${CZ.rua}, ${CZ.bairro}, ${CZ.cid}`;

/* ---------- Respostas prontas: regra simples, sem IA ---------- */
function czR(q){if(!CZ.ok)return null;const o=CZ.op,nao='Não tenho essa informação aqui. Vou perguntar para '+ODONO+'.';
 if(/que horas (voces )?(abre|fecha)|funcionamento|abre (no|hoje|aos|de)|abrem/.test(q))return czHor();
 if(/endereco|onde fica|localiza|como chego/.test(q))return`Ficamos em: ${S.textos.end}.`;
 if(/pix|cartao|credito|debito|dinheiro|forma.? de pagamento|como (posso )?pag/.test(q))return`Aceitamos ${czE(CZ.pag.map(k=>k=='pix'?'Pix':CZP[k].toLowerCase()))}.`;
 if(/estacion|parar o carro/.test(q))return o.estac||nao;
 if(/tolerancia|posso (me )?atrasar|se eu atrasar/.test(q))return o.tol?`A tolerância é de ${o.tol} minutos. Depois disso, pode ser preciso remarcar.`:nao;
 if(/ate quando (posso|da para) cancelar|regra de cancel/.test(q))return o.canc?`Dá para cancelar até ${o.canc=='24'?'1 dia':o.canc=='1'?'1 hora':o.canc+' horas'} antes do horário.`:nao;
 if(/atendem? crianca/.test(q))return o.crian||nao;
 if(/wi-?fi/.test(q))return o.wifi||nao;
 if(/instagram/.test(q))return o.insta?`Nosso Instagram é @${o.insta}.`:nao;
 if(/quem (atende|trabalha|sao os barbeiros)/.test(q))return`Aqui você corta com ${czE(CZ.eq.map(e=>e.n))}.`;
 if(/custa quanto/.test(q)){const s=czSv().filter(s=>q.includes(limpa(s.n))).sort((a,b)=>b.n.length-a.n.length)[0];if(s)return`${s.n} custa ${brl(czPre(s.p))} e leva ${durT(+s.d)}.`}
 return null}
const czPer=()=>{const o=CZ.op,s=czSv()[0];return['Que horas abre?','Onde fica?',s&&`${s.n} custa quanto?`,'Aceita Pix?','Quem atende?',o.estac&&'Tem estacionamento?',o.tol&&'Qual a tolerância de atraso?',o.canc&&'Até quando posso cancelar?',o.crian&&'Atende criança?',o.wifi&&'Tem Wi-Fi?',o.insta&&'Qual o Instagram?'].filter(Boolean)};
/* No bate-papo, a resposta pronta vem antes da IA. A pergunta no meio da conversa não perde o que estava sendo marcado */
{const f=iaPensa;iaPensa=(c,q,t)=>{const r=!/quanto custa/.test(q)&&czR(q);return r?iaDiz(c,r,c.e?c.op:INI):f(c,q,t)}}

/* ---------- Peças ---------- */
const czB=(a,t,c='',x='')=>`<button type="button" class="${c}" data-a="${a}" ${x}>${t}</button>`;
const czI=(k,n,v,x='',d='')=>`<label class="cp">${n}<input data-cz="${k}" value="${esc(v)}" autocomplete="off" ${x}>${d?`<small>${d}</small>`:''}</label>`;
const czSe=(k,v,l,n)=>`<select data-cz="${k}" aria-label="${esc(n)}">${l.map(([a,t])=>`<option value="${esc(a)}" ${String(a)==String(v)?'selected':''}>${t}</option>`).join('')}</select>`;
const czHs=(()=>{const l=[];for(let m=360;m<1440;m+=30)l.push([m,czH(m)]);return l})();
const czSw=(a,on,n)=>czB(a,'<i></i>','si-l',`role="switch" aria-checked="${!!on}" aria-label="${esc(n)}"`);
const czMk=(a,on,t)=>czB(a,`<i>${on?I('check'):''}</i><span>${t}</span>`,'cz-m'+(on?' on':''),`aria-pressed="${!!on}"`);
const czTx=h=>{const y=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*y[0]+.7152*y[1]+.0722*y[2]>.18?'#14100c':'#fff'};
const czSelo=()=>CZ.logo?`<img src="${CZ.logo}" alt="Sua logo" decoding="sync" draggable="false">`:`<b style="background:${CZ.cor};color:${czTx(CZ.cor)}">${esc((CZ.nome.replace(/^(barbearia|sal[aã]o|est[uú]dio)\s+/i,'')[0]||'B').toUpperCase())}</b>`;
const czVe=()=>`<div class="cz-v">${czSelo()}<span><b>${esc(CZ.nome||'Sua barbearia')}</b><small>Assim o cliente vê</small></span><em style="background:${CZ.cor};color:${czTx(CZ.cor)}">Marcar</em></div>`;

/* ---------- Etapas ---------- */
const CZF=[
 ()=>`<h1 tabindex="-1">Vamos deixar tudo pronto</h1><p class="cz-s">Você preenche uma vez só. Com isso, o cliente recebe a resposta na hora.</p>${czI('nome','Nome da barbearia',CZ.nome,'maxlength="28" placeholder="Ex.: Barbearia Central"')}${czI('rua','Rua e número',CZ.rua,'maxlength="60" placeholder="Ex.: Rua das Flores, 100"')}<div class="dois">${czI('bairro','Bairro',CZ.bairro,'maxlength="30"')}${czI('cid','Cidade',CZ.cid,'maxlength="30"')}</div>`,
 ()=>`<h1 tabindex="-1">Que dias e horas você abre?</h1><p class="cz-s">Já deixamos o mais comum. Mude só o que for diferente.</p><ul class="cz-h">${CZO.map(i=>{const h=CZ.hor[i],d=CZD[i];return`<li class="${h.on?'':'off'}">${czSw('czDia:'+i,h.on,`Abre ${d.toLowerCase()}`)}<b>${d}</b>${h.on?`<span>${czSe(`hor.${i}.a`,h.a,czHs,d+', abre')}<i>às</i>${czSe(`hor.${i}.z`,h.z,czHs,d+', fecha')}</span>`:'<em>Fechado</em>'}</li>`}).join('')}</ul>${CZ.hor[1].on?czB('czCopia',I('refresh')+'Usar o horário de segunda em todos os dias abertos','cz-l'):''}`,
 ()=>`<h1 tabindex="-1">O que vocês fazem?</h1><p class="cz-s">Marque os serviços e coloque o preço e o tempo de cada um.</p><ul class="cz-sv">${CZ.sv.map((s,i)=>`<li class="${s.on?'on':''}">${czMk('czSv:'+i,s.on,esc(s.n))}${s.meu?czB('czSvX:'+i,I('trash'),'ib',`aria-label="Tirar ${esc(s.n)}"`):''}${s.on?`<div><label class="cz-r"><span>R$</span><input data-cz="sv.${i}.p" value="${esc(s.p)}" inputmode="decimal" maxlength="8" placeholder="Preço" autocomplete="off" aria-label="Preço de ${esc(s.n)}"></label>${czSe(`sv.${i}.d`,s.d,[...new Set([...TEMPOS,+s.d])].sort((a,b)=>a-b).map(t=>[t,durT(t)]),'Tempo de '+s.n)}</div>`:''}</li>`).join('')}</ul><div class="cz-n"><input id="cz-sn" maxlength="40" placeholder="Outro serviço" autocomplete="off" aria-label="Nome do outro serviço">${czB('czSvN',I('plus')+'Incluir','bt')}</div>`,
 ()=>`<h1 tabindex="-1">Como o cliente pode pagar?</h1><p class="cz-s">O pagamento continua sendo feito aí na barbearia.</p><div class="cz-g">${Object.entries(CZP).map(([k,n])=>czMk('czPg:'+k,CZ.pag.includes(k),n)).join('')}</div>`,
 ()=>`<h1 tabindex="-1">Quem atende aí?</h1><p class="cz-s">Coloque todos de uma vez.</p><div class="cz-o cz-eu"><span>Você também corta ou realiza o procedimento?</span>${czSw('czEu',czDn(),'Você também corta ou realiza o procedimento?')}</div><ol class="cz-e">${CZ.eq.map((e,i)=>{const n=esc(e.n||(e.dono?'você':'barbeiro '+(i+1)));return`<li><div class="cz-en">${czI(`eq.${i}.n`,e.dono?'Seu nome':'Nome',e.n,`maxlength="30" placeholder="Ex.: João"`)}${CZ.eq.length>1?czB('czEqX:'+i,I('trash'),'ib',`aria-label="Tirar ${n}"`):''}</div>
 <div class="cz-o"><span>Faz todos os serviços</span>${czSw('czEqS:'+i,!e.sv,`${n} faz todos os serviços`)}</div>${e.sv?`<div class="cz-g">${czSv().map(s=>czMk(`czEqs:${i}:${s.id}`,e.sv.includes(s.id),esc(s.n))).join('')}</div>`:''}
 <div class="cz-o"><span>Mesmo horário da barbearia</span>${czSw('czEqH:'+i,!e.hor,`${n} segue o horário da barbearia`)}</div>${e.hor?`<div class="cz-d">${CZO.filter(d=>CZ.hor[d].on).map(d=>czB(`czEqd:${i}:${d}`,CZD[d].slice(0,3),e.hor.d.includes(d)?'on':'',`aria-pressed="${e.hor.d.includes(d)}" aria-label="${CZD[d]}"`)).join('')}</div><div class="cz-t">${czSe(`eq.${i}.hor.a`,e.hor.a,czHs,n+', entra')}<i>às</i>${czSe(`eq.${i}.hor.z`,e.hor.z,czHs,n+', sai')}</div>`:''}</li>`}).join('')}</ol>${czB('czEqN',I('plus')+'Incluir outro barbeiro','cz-l')}`,
 ()=>`<h1 tabindex="-1">Quer deixar com a sua cara?</h1><p class="cz-s">Tudo aqui é opcional. O que você responder, o cliente não precisa esperar para saber.</p><div data-czv>${czVe()}</div><div class="cz-lg"><label class="bt si-up">${I('image')}${CZ.logo?'Trocar a logo':'Colocar a logo'}<input type="file" accept="image/png,image/jpeg,image/webp" data-czl></label>${CZ.logo?czB('czLogoX','Tirar','bt'):''}</div><fieldset class="cz-c"><legend>Cor da barbearia</legend>${CZC.map(c=>czB('czCor:'+c.slice(1),CZ.cor==c?I('check'):'','',`style="background:${c};color:${czTx(c)}" aria-label="Cor ${c}" aria-pressed="${CZ.cor==c}"`)).join('')}<label style="--c:${CZ.cor}">Outra<input type="color" data-cz="cor" value="${CZ.cor}"></label></fieldset><div class="cz-x">${Object.entries(CZX).map(([k,[n,l]])=>`<label class="cp">${n}${czSe('op.'+k,CZ.op[k],l,n)}</label>`).join('')}${czI('op.insta','Instagram',CZ.op.insta,'maxlength="31" placeholder="Ex.: suabarbearia" autocapitalize="none" spellcheck="false"')}</div>`];
const czLn=()=>[[0,esc(CZ.nome),esc(S.textos.end)],[1,'Quando abre',czHor()],[2,`${czSv().length} ${czSv().length==1?'serviço':'serviços'}`,czSv().map(s=>`${esc(s.n)} ${brl(czPre(s.p))}`).join(', ')],[3,'Pagamento',czE(CZ.pag.map(k=>CZP[k]))],[4,`${CZ.eq.length} ${CZ.eq.length==1?'barbeiro':'barbeiros'}`,esc(czE(CZ.eq.map(e=>e.n)))],[5,'Detalhes',(n=>n?`${n} de 6 respondidos`:'Nada preenchido ainda')(Object.values(CZ.op).filter(Boolean).length)]];
/* Depois de pronto: teste das respostas e edição por parte */
const czFim=()=>{const p=CZ.per||czPer()[0],r=czR(limpa(p));return`<div class="cz-f"><div class="cz-ok">${I('check')}<h1 tabindex="-1">${CZ.vi?'Dados da barbearia':'Cadastro pronto'}</h1></div><p class="cz-s">Toque em uma pergunta e veja o que o cliente recebe, sem gastar IA.</p><div class="cz-q">${czPer().map((t,i)=>czB('czPer:'+i,esc(t),t==p?'on':'',`aria-pressed="${t==p}"`)).join('')}</div><div class="cz-w" aria-live="polite"><p>${esc(p)}</p><p>${esc(r||'')}</p></div><h2>O que você preencheu</h2><ul class="cz-u">${czLn().map(([i,t,x])=>`<li><div><b>${t}</b><span>${x}</span></div>${czB('czEd:'+i,'Editar','',`aria-label="Editar ${CZT[i].toLowerCase()}"`)}</li>`).join('')}</ul><p class="cz-nt">Neste protótipo, os serviços, o endereço e as respostas já mudam no aplicativo. Nome, logo, cor, barbeiros e agenda continuam os de exemplo.</p></div>`};
const czBar=()=>CZ.ok&&!CZ.ed?(A.vista=='painel'?'':`<div class="cz-b">${czB('czSai','Entrar no aplicativo','bt pri')}</div>`):`<div class="cz-b">${CZ.ed?czB('czEdX','Cancelar','bt'):CZ.p?czB('czVolta','Voltar','bt'):''}<button class="bt pri">${CZ.ed?'Salvar':CZ.p==5?'Terminar':'Continuar'}</button></div>`;
const czTela=()=>{const fim=CZ.ok&&!CZ.ed,pn=A.vista=='painel';return`<form class="cz" data-f="czSeg" novalidate><header>${fim||CZ.ed?`<b>${CZ.ed?CZT[CZ.p]:esc(CZ.nome)}</b>`:`<b>Etapa ${CZ.p+1} de 6</b>`}${fim||CZ.ed?'':czB('czEx','Usar exemplo','cz-ex')}${pn?'':czB('czSai',CZ.ok?I('x'):'Depois',CZ.ok?'ib':'cz-ex',CZ.ok?'aria-label="Fechar"':'aria-label="Continuar depois"')}</header>${fim||CZ.ed?'':`<div class="cz-p" role="progressbar" aria-label="Cadastro" aria-valuemin="1" aria-valuemax="6" aria-valuenow="${CZ.p+1}">${CZT.map((_,i)=>`<i class="${i<CZ.p?'ok':i==CZ.p?'on':''}"></i>`).join('')}</div>`}<div class="cz-co">${fim?czFim():CZF[CZ.p]()}<p class="cz-er" role="alert"></p></div>${czBar()}</form>`};
const czRz=()=>A.vista=='painel'?$('#painel [data-czr]'):$('#cheia [data-czr]');
/* Redesenha no lugar. Etapa nova volta ao topo; toque simples mantém rolagem e foco */
function czDes(nova){const r=czRz();if(!r)return;const c=$('.cz-co',r),y=c?.scrollTop,py=$('#p-ct')?.scrollTop,f=document.activeElement?.dataset?.a;r.innerHTML=czTela();const n=$('.cz-co',r);if(nova){n.scrollTop=0;if(A.vista=='painel')$('#p-ct').scrollTop=0;if(!REDUZ)n.animate([{opacity:0,transform:`translateX(${nova*22}px)`},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.7,.3,1)'});$('h1',n)?.focus({preventScroll:true})}else{n.scrollTop=y;if(A.vista=='painel')$('#p-ct').scrollTop=py;if(f)$(`[data-a="${f}"]`,r)?.focus({preventScroll:true})}}
const czErro=(k,t)=>{const r=czRz();$$('[aria-invalid]',r).forEach(e=>e.removeAttribute('aria-invalid'));$('.cz-er',r).textContent=t;const e=k&&$(k[0]=='['?k:`[data-cz="${k}"]`,r);if(e){e.setAttribute('aria-invalid','true');e.focus();e.scrollIntoView({block:'center'})}else $('.cz-er',r).scrollIntoView({block:'center'});return false};
const CZV=[
 ()=>{for(const[k,n]of[['nome','o nome da barbearia'],['rua','a rua e o número'],['bairro','o bairro'],['cid','a cidade']]){CZ[k]=CZ[k].trim();if(!CZ[k])return czErro(k,`Escreva ${n}.`)}return true},
 ()=>{if(!CZ.hor.some(h=>h.on))return czErro('','Ligue pelo menos um dia.');for(const i of CZO){const h=CZ.hor[i];if(h.on&&h.z<=h.a)return czErro(`hor.${i}.z`,`${CZD[i]}: a hora de fechar precisa ser depois da hora de abrir.`)}return true},
 ()=>{if(!czSv().length)return czErro('','Marque pelo menos um serviço.');for(const[i,s]of CZ.sv.entries())if(s.on&&!czPre(s.p))return czErro(`sv.${i}.p`,`Coloque o preço de ${s.n}, por exemplo 60.`);return true},
 ()=>CZ.pag.length?true:czErro('','Marque pelo menos uma forma de pagamento.'),
 ()=>{const v=new Set;for(const[i,e]of CZ.eq.entries()){e.n=e.n.trim();if(!e.n)return czErro(`eq.${i}.n`,e.dono?'Escreva o seu nome.':'Escreva o nome do barbeiro.');const k=limpa(e.n);if(v.has(k))return czErro(`eq.${i}.n`,'Esse nome já está na lista. Coloque o sobrenome.');v.add(k);
  if(e.sv){e.sv=e.sv.filter(x=>czSv().some(s=>s.id==x));if(!e.sv.length)return czErro(`[data-a="czEqS:${i}"]`,`Marque o que ${e.n} faz.`)}if(e.hor){e.hor.d=e.hor.d.filter(d=>CZ.hor[d].on);if(!e.hor.d.length)return czErro(`[data-a="czEqH:${i}"]`,`Marque os dias de ${e.n}.`);if(e.hor.z<=e.hor.a)return czErro(`eq.${i}.hor.z`,`${e.n}: a hora de sair precisa ser depois da hora de entrar.`)}}return true},
 ()=>{const v=CZ.op.insta.trim().replace(/^@/,'');if(v&&!/^[A-Za-z0-9._]{1,30}$/.test(v))return czErro('op.insta','Escreva só o nome do perfil, sem link.');CZ.op.insta=v;return true}];
/* Leva para o aplicativo o que o protótipo consegue mostrar: endereço e serviços */
function czPoe(q){if(q.includes(0))S.textos={...S.textos,end:czEnd()};if(q.includes(2)){for(const s of CZ.sv){let x=sv(s.id);const o={preco:czPre(s.p),dur:+s.d};if(x){x.on=s.on;if(s.on)Object.assign(x,o,{fora:0})}else if(s.on)SV.push({id:s.id,n:s.n,txt:'',on:true,...o,bars:BR.map(b=>b.id),foto:'m_novo',minha:0})}SV.forEach(x=>{if(!CZ.sv.some(s=>s.id==x.id))x.on=false})}V++}
/* Preço mudado depois em Serviços aparece aqui também */
const czLe=()=>{if(!CZ.ok)return;const n=SV.filter(x=>!x.fora);CZ.sv=[...CZ.sv.filter(s=>n.some(x=>x.id==s.id)),...n.filter(x=>!CZ.sv.some(s=>s.id==x.id)).map(x=>({id:x.id,meu:1}))].map(s=>{const x=sv(s.id);return{...s,n:x.n,on:x.on,p:x.on||s.p?String(x.preco).replace('.',','):'',d:x.dur}})};
Object.assign(window.PF??={},{czSeg(){if(CZ.ok&&!CZ.ed)return;if(!CZV[CZ.p]())return;CZ.ini=Math.max(CZ.ini,1);
 if(CZ.ed){const p=CZ.p;CZ.ed=0;CZ.old=null;czPoe([p]);S.hist.unshift({q:QUEMFAZ(),t:'Mudou o cadastro: '+CZT[p].toLowerCase(),h:'Hoje, '+hh(AG)});CZ.per='';desenha();czDes(-1);return avisa('Salvo')}
 if(CZ.p<5){CZ.p++;CZ.ini=Math.max(CZ.ini,CZ.p+1);return czDes(1)}
 CZ.ok=1;czPoe([0,2]);S.hist.unshift({q:QUEMFAZ(),t:'Terminou o cadastro da barbearia',h:'Hoje, '+hh(AG)});desenha();czDes(1)}});
/* ---------- Toques ---------- */
const czM=f=>(...a)=>{f(...a);czDes()};
X.czDia=czM(i=>CZ.hor[i].on=!CZ.hor[i].on);
X.czCopia=czM(()=>{const{a,z}=CZ.hor[1];CZ.hor.forEach(h=>{if(h.on)Object.assign(h,{a,z})});avisa('Horário copiado')});
X.czSv=i=>{const s=CZ.sv[i];s.on=!s.on;czDes();if(s.on)$(`[data-cz="sv.${i}.p"]`,czRz())?.focus({preventScroll:true})};
X.czSvX=czM(i=>CZ.sv.splice(i,1));
X.czSvN=()=>{const n=$('#cz-sn',czRz()).value.trim();if(!n)return czErro('[id=cz-sn]','Escreva o nome do serviço.');if(CZ.sv.some(s=>limpa(s.n)==limpa(n)))return czErro('[id=cz-sn]','Esse serviço já está na lista.');CZ.sv.push({id:'s'+Date.now(),n,on:true,p:'',d:30,meu:1});czDes();$(`[data-cz="sv.${CZ.sv.length-1}.p"]`,czRz()).focus()};
const czTg=(l,v)=>{const i=l.indexOf(v);i<0?l.push(v):l.splice(i,1)};
X.czPg=czM(k=>{czTg(CZ.pag,k);CZ.pag=Object.keys(CZP).filter(x=>CZ.pag.includes(x))});
X.czEqN=()=>{CZ.eq.push(czEq());czDes();const e=$(`[data-cz="eq.${CZ.eq.length-1}.n"]`,czRz());e.focus();e.scrollIntoView({block:'center'})};
X.czEqX=czM(i=>CZ.eq.splice(i,1));
/* O dono que também atende é o primeiro da lista. Desligou, sai; ligou de novo, volta como estava */
X.czEu=()=>{const d=czDn();if(d){CZ.dg=d;CZ.eq=CZ.eq.filter(e=>e!=d);if(!CZ.eq.length)CZ.eq=[czEq()]}else CZ.eq=[{...(CZ.dg||czEq()),dono:1},...CZ.eq.filter(e=>e.n.trim())];czDes();if(!d)$('[data-cz="eq.0.n"]',czRz())?.focus({preventScroll:true})};
X.czEqS=czM(i=>{const e=CZ.eq[i];e.sv=e.sv?null:czSv().map(s=>s.id)});
X.czEqs=czM((i,s)=>czTg(CZ.eq[i].sv,s));
X.czEqH=czM(i=>{const e=CZ.eq[i],h=CZ.hor.find((h,d)=>d&&h.on)||CZ.hor.find(h=>h.on);e.hor=e.hor?null:{d:CZO.filter(d=>CZ.hor[d].on),a:h.a,z:h.z}});
X.czEqd=czM((i,d)=>czTg(CZ.eq[i].hor.d,+d));
X.czCor=czM(c=>CZ.cor='#'+c);X.czLogoX=czM(()=>CZ.logo='');
X.czPer=czM(i=>CZ.per=czPer()[i]);
X.czVolta=()=>{CZ.p--;czDes(-1)};
X.czEd=i=>{czLe();CZ.old=JSON.stringify(CZ);CZ.p=+i;CZ.ed=1;czDes(1)};
X.czEdX=()=>{CZ=JSON.parse(CZ.old);CZ.old=null;czDes(-1)};
X.czEx=()=>{const B=BR.slice(0,3),f={0:()=>Object.assign(CZ,{nome:'Barbearia Exemplo',rua:'Rua de Exemplo, 100',bairro:'Centro',cid:'Cidade Exemplo'}),1:()=>{CZ.hor=czNovo().hor},2:()=>CZ.sv.forEach(s=>{if(s.on&&!czPre(s.p))s.p=String(sv(s.id)?.preco??50).replace('.',',')}),3:()=>CZ.pag=['pix','debito','credito','dinheiro'],4:()=>CZ.eq=(czDn()?[{...czDn(),n:czDn().n||(FICHA.donoAtende===true?DONO:'Marcos')}]:[]).concat(B.filter(b=>!czDn()||FICHA.donoAtende!==true||b!=BR[0]).map((b,i)=>({n:b.n,sv:null,hor:i==2?{d:CZO.filter(d=>CZ.hor[d].on).slice(-3),a:780,z:1140}:null}))),5:()=>Object.assign(CZ.op,{estac:CZX.estac[1][3][0],tol:'10',canc:'2',crian:CZX.crian[1][1][0],wifi:CZX.wifi[1][1][0],insta:'barbearia.exemplo'})};f[CZ.p]();czDes()};
X.czSai=()=>{const ok=CZ.ok;if(CZ.ed)X.czEdX();fechaCheia();A.modo='dono';A.pilha=[{t:'dhoje'}];MOD='dono';palModos();desenha('e-fade');if(!ok){CZ.ini=Math.max(CZ.ini,1);desenha();avisa('Guardado. Continue quando quiser.')}CZ.vi=ok};
/* Abre no celular do dono */
const czAbre=()=>{czLe();CZ.per='';cheia(()=>`<div data-czr>${czTela()}</div>`,'c-cz');$('#cheia h1')?.focus({preventScroll:true})};
X.czAbre=()=>A.vista=='painel'?X.p('cad'):czAbre();
document.addEventListener('input',e=>{const k=e.target.dataset?.cz;if(!k)return;const c=k.split('.'),u=c.pop(),o=c.reduce((o,x)=>o[x],CZ),v=e.target.value;o[u]=/^(a|z)$/.test(u)||u=='d'&&c[0]=='sv'?+v:v;CZ.ini=Math.max(CZ.ini,1);e.target.removeAttribute('aria-invalid');const r=czRz(),er=r&&$('.cz-er',r);if(er)er.textContent='';if(u=='cor'){const z=$('[data-czv]',r);if(z)z.innerHTML=czVe();e.target.parentNode.style.setProperty('--c',v)}});
/* A logo passa por um desenho novo: entra inteira, sem corte e sem dados escondidos do arquivo */
document.addEventListener('change',e=>{if(!('czl'in e.target.dataset))return;const f=e.target.files[0];if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>8e6)return avisa('Escolha uma imagem PNG, JPG ou WebP de até 8 MB');const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,320/Math.max(i.width,i.height));c.width=Math.max(1,i.width*k);c.height=Math.max(1,i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);CZ.logo=c.toDataURL('image/png');czDes()};i.onerror=()=>{URL.revokeObjectURL(u);avisa('Não deu para abrir essa imagem')};i.src=u});
Q.cad=()=>{czLe();return`<div class="cz-pn cd" data-czr>${czTela()}</div>`};
/* A entrada na tela Hoje fica em hoje.js, que carrega depois deste arquivo */
