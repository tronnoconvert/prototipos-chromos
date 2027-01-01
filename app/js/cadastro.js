'use strict';
/* Cadastro único do dono, no primeiro acesso (pedido do usuário em 28/12/2026).
   Serve no celular (#cheia) e no painel (Q.cad). O que está aqui responde o cliente por regra, sem gastar IA. */
const CZT=['Sua barbearia','Quando abre','Serviços','Pagamento','Barbeiros','Detalhes'];
const CZD=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],CZO=[1,2,3,4,5,6,0];
const CZP={pix:'Pix',debito:'Débito',credito:'Crédito',dinheiro:'Dinheiro'};
const CZCN={'#c4f02e':'Verde-limão','#c9a45c':'Dourado','#1f8a70':'Verde','#2f6fde':'Azul','#d2452f':'Vermelho','#8c5bd6':'Roxo','#e8e8ec':'Prata'};
const CZC=['#c4f02e','#c9a45c','#1f8a70','#2f6fde','#d2452f','#8c5bd6','#e8e8ec'];
const CZX={estac:['Estacionamento',[['','Não informar'],['Temos estacionamento próprio, sem custo.','Próprio, sem custo'],['Temos convênio com um estacionamento perto.','Convênio perto'],['Não temos estacionamento, mas dá para parar na rua.','Só na rua']]],
 tol:['Tolerância de atraso',[['','Não informar'],['5','5 minutos'],['10','10 minutos'],['15','15 minutos'],['20','20 minutos']]],
 canc:['Até quando pode cancelar',[['','Não informar'],['1','1 hora antes'],['2','2 horas antes'],['6','6 horas antes'],['24','1 dia antes']]],
 crian:['Atende criança?',[['','Não informar'],['Sim, atendemos criança.','Sim'],['Por enquanto não atendemos criança.','Não']]],
 wifi:['Tem Wi-Fi para o cliente?',[['','Não informar'],['Sim, temos Wi-Fi. É só pedir a senha no balcão.','Sim'],['Não temos Wi-Fi para clientes.','Não']]]};
const czBase=()=>REAL&&!SV.some(s=>!s.fora)?SV0:SV;
/* Cada linha da equipe tem identidade própria (`id`, a mesma do barbeiro): mudar o nome é só mudar o nome */
const czEq=()=>({id:novoId('b'),n:'',sv:null,hor:null,alm:null}),czDn=()=>CZ.eq.find(e=>e.dono);
const czNovo=()=>({p:0,ini:0,ok:0,ed:0,per:'',nome:'',rua:'',bairro:'',cid:'',tel:'',hor:CZD.map((_,i)=>({on:i>0,a:540,z:i==6?1020:1140})),
 sv:czBase().filter(s=>!s.fora).slice(0,7).map((s,i)=>({id:s.id,n:s.n,on:i<3,p:'',d:s.dur})),pag:[],eq:[czEq()],op:{estac:'',tol:'',canc:'',crian:'',wifi:'',insta:''},logo:'',cor:FICHA.cor});
let CZ=czNovo();
/* Cadastro que veio do servidor. Cada valor é conferido: cor só no formato de cor, foto só do nosso servidor */
function czPega(r){const t=(v,d='')=>typeof v=='string'?v:d,n=czNovo(),insta=CZ.op.insta,h=v=>Number.isFinite(+v)?+v:540;
 Object.assign(CZ,{p:Math.min(5,Math.max(0,r.p|0)),ini:r.ini|0,ok:r.ok?1:0,nome:t(r.nome),rua:t(r.rua),bairro:t(r.bairro),cid:t(r.cid),tel:t(r.tel),
  hor:Array.isArray(r.hor)&&r.hor.length==7?r.hor.map(x=>({on:!!x?.on,a:h(x?.a),z:h(x?.z)})):n.hor,
  sv:Array.isArray(r.sv)&&r.sv.length?r.sv.map(x=>({id:t(x.id),n:t(x.n),on:!!x.on,p:t(x.p),d:+x.d||30,meu:x.meu?1:0})):n.sv,
  pag:(Array.isArray(r.pag)?r.pag:[]).filter(k=>Object.hasOwn(CZP,k)),
  eq:Array.isArray(r.eq)&&r.eq.length?r.eq.map(e=>({id:/^[\w-]{1,60}$/.test(e.id||'')?e.id:'',n:t(e.n),dono:e.dono?1:0,sv:Array.isArray(e.sv)?e.sv.map(String):null,alm:Number.isInteger(e.alm)?e.alm:null,hor:e.hor&&Array.isArray(e.hor.d)?{d:e.hor.d.map(Number),a:h(e.hor.a),z:h(e.hor.z)}:null})):n.eq,
  op:Object.fromEntries(Object.keys(n.op).map(k=>[k,t(r.op?.[k])])),logo:/^x:[0-9a-f-]{36}$/.test(r.logo||'')?r.logo:'',cor:/^#[0-9a-f]{6}$/i.test(r.cor||'')?r.cor:CZ.cor});
 /* O servidor guarda o nome limpo; na tela fica o que a pessoa está escrevendo */if((czIns(insta)||'')===CZ.op.insta)CZ.op.insta=insta}
/* A linha de um barbeiro que já existe, como ele está agora */
const czDe=b=>({id:b.id,n:b.n,dono:(czDn()?czDn().id:REAL&&REAL.quem.papel=='dono'&&REAL.quem.barbeiro)==b.id?1:0,sv:vSV().every(s=>s.bars.includes(b.id))?null:vSV().filter(s=>s.bars.includes(b.id)).map(s=>s.id),hor:b.dias||b.j[0]>0||b.j[1]<1440?{d:b.dias||CZO.filter(d=>CZ.hor[d].on),a:b.j[0]||540,z:Math.min(b.j[1],1410)}:null,alm:b.alm??(CZ.eq.find(e=>e.id==b.id)?.alm==-1?-1:null)});
/* Cadastro guardado antes de a linha ter identidade: casa pelo nome uma vez só. No primeiro cadastro, quem já está na casa aparece na lista; ninguém é desligado sem o dono ver */
const czQuem=()=>{if(!REAL)return;const B=[...BR,...BRX],ha=i=>CZ.eq.some(e=>e.id==i);for(const e of CZ.eq)if(!e.id)e.id=B.find(b=>limpa(b.n)==limpa(e.n)&&!ha(b.id))?.id||novoId('b');
 if(CZ.ok)return;const nv=BR.filter(b=>!ha(b.id)&&!CZ.rm?.includes(b.id));if(nv.length)CZ.eq=[...CZ.eq.filter(e=>e.n.trim()||e.dono||B.some(b=>b.id==e.id)),...nv.map(czDe)]};
/* Clientes marcados daqui para a frente, e o aviso com quantos e quais */
const czFrente=i=>REAL?AGS.filter(a=>a.bar==i&&!a.tipo&&['ok','chegou','atendendo'].includes(a.st)&&(a.d>0||a.d==0&&a.ini+a.dur>AG)).sort((a,b)=>a.d-b.d||a.ini-b.ini):[];
const czCli=n=>n==1?'1 cliente marcado':n+' clientes marcados';
const czLi=l=>`<ul>${l.slice(0,6).map(a=>`<li>${esc(a.para||cl(a.cli).n)}, ${diaT(a.d).toLowerCase()} às ${hh(a.ini)}</li>`).join('')}${l.length>6?`<li>e mais ${l.length-6}</li>`:''}</ul>`;
/* `i`: a linha em que o aviso aparece. Sai no próximo toque */
let CZAV=null;
const czAvi=i=>CZAV&&CZAV.i==i?`<div class="cz-avi" role="alert">${CZAV.h}</div>`:'';
const czPresa=e=>{const l=czFrente(e.id);if(!l.length)return false;const n=esc(e.n||'Este barbeiro');CZAV={i:e.id,h:`<b>${n} ainda tem ${czCli(l.length)}.</b><p>Passe para outro barbeiro ou cancele na agenda. Depois você pode tirar ${n} daqui.</p>${czLi(l)}`};czDes();$('.cz-avi',czRz())?.scrollIntoView({block:'center'});return true};
/* "@nome", o link do perfil ou o nome: tudo vira o nome. Não deu para entender: nulo */
const czIns=t=>{let v=String(t??'').trim();const m=/(?:instagram\.com|instagr\.am)\/(?:_u\/)?([^\s/?#]+)/i.exec(v);if(m)v=m[1];v=v.replace(/^@\s*/,'').replace(/[/?#].*$/,'');return!v?/\S/.test(String(t??''))?null:'':/^[A-Za-z0-9._]{1,30}$/.test(v)&&!(m&&/^(p|reels?|stories|explore|tv|accounts)$/i.test(v))?v:null};
const czLogo=()=>REAL&&/^x:/.test(CZ.logo)?REAL.urls[CZ.logo]||'':CZ.logo;
const czH=m=>Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):''),czE=t=>{const l=[...t];return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1]};
const czPre=t=>{const n=dinheiro(t);return n>0&&n<100000?n:0};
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
{const f=iaPensa;iaPensa=(c,q,t)=>{if(prepara()&&/marca|horario|vaga|agenda|hoje|amanha/.test(q))return iaDiz(c,'Estamos preparando a agenda. Logo dá para marcar por aqui.'+(telCasa()?' Enquanto isso, ligue para '+telV(telCasa())+'.':''),INI);const r=!/quanto custa/.test(q)&&czR(q);return r?iaDiz(c,r,c.e?c.op:INI):f(c,q,t)}}

/* ---------- Peças ---------- */
const czB=(a,t,c='',x='')=>`<button type="button" class="${c}" data-a="${a}" ${x}>${t}</button>`;
const czI=(k,n,v,x='',d='')=>`<label class="cp">${n}<input data-cz="${k}" value="${esc(v)}" autocomplete="off" ${x}>${d?`<small>${d}</small>`:''}</label>`;
const czSe=(k,v,l,n)=>`<select data-cz="${k}" aria-label="${esc(n)}">${l.map(([a,t])=>`<option value="${esc(a)}" ${String(a)==String(v)?'selected':''}>${t}</option>`).join('')}</select>`;
const czHs=(()=>{const l=[];for(let m=360;m<1440;m+=30)l.push([m,czH(m)]);return l})();
/* Almoço de cada um: nulo é "não respondeu", -1 é "não para". A pausa é sempre de 1 hora */
const czAl=v=>[['','Escolha aqui'],[-1,'Não para'],...[...new Set([...Array.from({length:12},(_,i)=>630+i*30),...(v>=0&&v!=null?[+v]:[])])].sort((a,b)=>a-b).map(m=>[m,`Sim, das ${czH(m)} às ${czH(m+60)}`])];
const czSa=e=>`Sem resposta, ${e.n.trim()||'esta pessoa'} fica sem pausa: o cliente pode marcar na hora do almoço.`;
const czSw=(a,on,n)=>czB(a,'<i></i>','si-l',`role="switch" aria-checked="${!!on}" aria-label="${esc(n)}"`);
const czMk=(a,on,t)=>czB(a,`<i>${on?I('check'):''}</i><span>${t}</span>`,'cz-m'+(on?' on':''),`aria-pressed="${!!on}"`);
const czTx=h=>{const y=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*y[0]+.7152*y[1]+.0722*y[2]>.18?'#14100c':'#fff'};
const czSelo=()=>czLogo()?`<img src="${czLogo()}" alt="Sua logo" decoding="sync" draggable="false">`:`<b style="background:${CZ.cor};color:${czTx(CZ.cor)}">${esc((CZ.nome.replace(/^(barbearia|sal[aã]o|est[uú]dio)\s+/i,'')[0]||'B').toUpperCase())}</b>`;
const czVe=()=>`<div class="cz-v">${czSelo()}<span><b>${esc(CZ.nome||'Sua barbearia')}</b><small>Assim o cliente vê</small></span><em style="background:${CZ.cor};color:${czTx(CZ.cor)}">Marcar</em></div>`;

/* ---------- Etapas ---------- */
const CZF=[
 ()=>`<h1 tabindex="-1">Vamos deixar tudo pronto</h1><p class="cz-s">Você preenche uma vez só. Com isso, o cliente recebe a resposta na hora.</p>${czI('nome','Nome da barbearia',CZ.nome,'maxlength="28" placeholder="Ex.: Barbearia Central"')}${czI('rua','Rua e número',CZ.rua,'maxlength="60" placeholder="Ex.: Rua das Flores, 100"')}<div class="dois">${czI('bairro','Bairro',CZ.bairro,'maxlength="30"')}${czI('cid','Cidade',CZ.cid,'maxlength="30"')}</div>${REAL?czI('tel','Telefone da barbearia (opcional)',CZ.tel,'id="cz-tel" type="tel" inputmode="tel" maxlength="20" placeholder="Ex.: (00) 0000-0000"'):''}`,
 ()=>`<h1 tabindex="-1">Que dias e horas você abre?</h1><p class="cz-s">Já deixamos o mais comum. Mude só o que for diferente.</p><ul class="cz-h">${CZO.map(i=>{const h=CZ.hor[i],d=CZD[i];return`<li class="${h.on?'':'off'}">${czSw('czDia:'+i,h.on,`Abre ${d.toLowerCase()}`)}<b>${d}</b>${h.on?`<span>${czSe(`hor.${i}.a`,h.a,czHs,d+', abre')}<i>às</i>${czSe(`hor.${i}.z`,h.z,czHs,d+', fecha')}</span>`:'<em>Fechado</em>'}</li>`}).join('')}</ul>${CZ.hor[1].on?czB('czCopia',I('refresh')+'Usar o horário de segunda em todos os dias abertos','cz-l'):''}`,
 ()=>`<h1 tabindex="-1">O que vocês fazem?</h1><p class="cz-s">Marque os serviços e coloque o preço e quanto tempo leva cada um. A agenda reserva esse tempo.</p><ul class="cz-sv">${CZ.sv.map((s,i)=>`<li class="${s.on?'on':''}">${czMk('czSv:'+i,s.on,esc(s.n))}${s.meu?czB('czSvX:'+i,I('trash'),'ib',`aria-label="Tirar ${esc(s.n)}"`):''}${s.on?`<div><label class="cz-r"><span>R$</span><input data-cz="sv.${i}.p" value="${esc(s.p)}" inputmode="decimal" maxlength="18" placeholder="Preço" autocomplete="off" aria-label="Preço de ${esc(s.n)}"></label><label class="cz-t2"><span>Leva</span>${czSe(`sv.${i}.d`,s.d,[...new Set([...TEMPOS,+s.d])].sort((a,b)=>a-b).map(t=>[t,durT(t)]),'Quanto tempo leva: '+s.n)}</label></div>`:''}</li>`).join('')}</ul><div class="cz-n"><input id="cz-sn" maxlength="40" placeholder="Outro serviço" autocomplete="off" aria-label="Nome do outro serviço">${czB('czSvN',I('plus')+'Incluir','bt')}</div>`,
 ()=>`<h1 tabindex="-1">Como o cliente pode pagar?</h1><p class="cz-s">O pagamento continua sendo feito aí na barbearia.</p><div class="cz-g">${Object.entries(CZP).map(([k,n])=>czMk('czPg:'+k,CZ.pag.includes(k),n)).join('')}</div>`,
 ()=>`<h1 tabindex="-1">Quem atende aí?</h1><p class="cz-s">${CZ.eq.length==1&&czDn()?'Se você trabalha sozinho, é só isso.':'Coloque todos de uma vez.'}</p><div class="cz-o cz-eu"><span>Você também corta ou realiza o procedimento?</span>${czSw('czEu',czDn(),'Você também corta ou realiza o procedimento?')}</div><ol class="cz-e">${CZ.eq.map((e,i)=>{const n=esc(e.n||(e.dono?'você':'barbeiro '+(i+1)));return`<li><div class="cz-en">${czI(`eq.${i}.n`,e.dono?'Seu nome':'Nome',e.n,`maxlength="30" placeholder="Ex.: João"`)}${CZ.eq.length>1?czB('czEqX:'+i,I('trash'),'ib',`aria-label="Tirar ${n}"`):''}</div>${czAvi(e.id)}
 <div class="cz-o"><span>Faz todos os serviços</span>${czSw('czEqS:'+i,!e.sv,`${n} faz todos os serviços`)}</div>${e.sv?`<div class="cz-g">${czSv().map(s=>czMk(`czEqs:${i}:${s.id}`,e.sv.includes(s.id),esc(s.n))).join('')}</div>`:''}
 <div class="cz-o"><span>Mesmo horário da barbearia</span>${czSw('czEqH:'+i,!e.hor,`${n} segue o horário da barbearia`)}</div>${e.hor?`<div class="cz-d">${CZO.filter(d=>CZ.hor[d].on).map(d=>czB(`czEqd:${i}:${d}`,CZD[d].slice(0,3),e.hor.d.includes(d)?'on':'',`aria-pressed="${e.hor.d.includes(d)}" aria-label="${CZD[d]}"`)).join('')}</div><div class="cz-t">${czSe(`eq.${i}.hor.a`,e.hor.a,czHs,n+', entra')}<i>às</i>${czSe(`eq.${i}.hor.z`,e.hor.z,czHs,n+', sai')}</div>`:''}
 <label class="cz-al">Para para almoçar?${czSe(`eq.${i}.alm`,e.alm??'',czAl(e.alm),n+', almoço')}</label><p class="cz-sa" ${e.alm==null?'':'hidden'}>${esc(czSa(e))}</p></li>`}).join('')}</ol>${czB('czEqN',I('plus')+'Incluir outro barbeiro','cz-l')}`,
 ()=>`<h1 tabindex="-1">Quer deixar com a sua cara?</h1><p class="cz-s">Tudo aqui é opcional. O que você responder, o cliente não precisa esperar para saber.</p><div data-czv>${czVe()}</div><div class="cz-lg"><label class="bt si-up">${I('image')}${CZ.logo?'Trocar a logo':'Colocar a logo'}<input type="file" accept="image/png,image/jpeg,image/webp" data-czl></label>${CZ.logo?czB('czLogoX','Tirar','bt'):''}</div><fieldset class="cz-c"><legend>Cor da barbearia</legend>${CZC.map(c=>czB('czCor:'+c.slice(1),CZ.cor==c?I('check'):'','',`style="background:${c};color:${czTx(c)}" aria-label="${CZCN[c]}" aria-pressed="${CZ.cor==c}"`)).join('')}<label style="--c:${CZ.cor}">Outra<input type="color" data-cz="cor" value="${CZ.cor}"></label></fieldset><div class="cz-x">${Object.entries(CZX).map(([k,[n,l]])=>`<label class="cp">${n}${czSe('op.'+k,CZ.op[k],l,n)}</label>`).join('')}${czI('op.insta','Instagram',CZ.op.insta,'maxlength="200" placeholder="Ex.: suabarbearia" autocapitalize="none" spellcheck="false"')}</div>`];
const czLn=()=>[[0,esc(CZ.nome),esc(S.textos.end)],[1,'Quando abre',czHor()],[2,`${czSv().length} ${czSv().length==1?'serviço':'serviços'}`,czSv().map(s=>`${esc(s.n)} ${brl(czPre(s.p))}`).join(', ')],[3,'Pagamento',czE(CZ.pag.map(k=>CZP[k]))],[4,`${CZ.eq.length} ${CZ.eq.length==1?'barbeiro':'barbeiros'}`,CZ.eq.map(e=>esc(`${e.n}, ${e.alm>=0&&e.alm!=null?'almoço às '+czH(e.alm):'sem pausa para almoço'}`)).join('<br>')],[5,'Detalhes',(n=>n?`${n} de 6 respondidos`:'Nada preenchido ainda')(Object.values(CZ.op).filter(Boolean).length)]];
/* Terminou e tem mais gente: sem o convite, os outros não entram no aplicativo */
const czConv=()=>{if(!REAL||REAL.quem.papel!='dono')return'';const l=CZ.eq.filter(e=>!e.dono).map(e=>BR.find(b=>b.id==e.id)).filter(b=>b&&!b.conta&&b.id!=REAL.quem.barbeiro);return l.length?`<button type="button" class="h4-c cz-cv" data-a="czConv${l.length==1?':'+esc(l[0].id):''}">${I('users')}<span><b>${l.length==1?'Falta convidar '+esc(l[0].c):`Falta convidar ${l.length} barbeiros`}</b><small>Com o convite, cada um entra pelo próprio celular e vê a sua agenda.</small></span>${I('next')}</button>`:''};
/* Depois de pronto: teste das respostas e edição por parte */
const czFim=()=>{const p=CZ.per||czPer()[0],r=czR(limpa(p));return`<div class="cz-f"><div class="cz-ok">${I('check')}<h1 tabindex="-1">${CZ.vi?'Dados da barbearia':'Cadastro pronto'}</h1></div><p class="cz-s">Toque em uma pergunta e veja o que o cliente recebe, sem gastar IA.</p>${typeof zpCard=='function'?zpCard():''}${czConv()}<div class="cz-q">${czPer().map((t,i)=>czB('czPer:'+i,esc(t),t==p?'on':'',`aria-pressed="${t==p}"`)).join('')}</div><div class="cz-w" aria-live="polite"><p>${esc(p)}</p><p>${esc(r||'')}</p></div><h2>O que você preencheu</h2><ul class="cz-u">${czLn().map(([i,t,x])=>`<li><div><b>${t}</b><span>${x}</span></div>${czB('czEd:'+i,'Editar','',`aria-label="Editar ${CZT[i].toLowerCase()}"`)}</li>`).join('')}</ul><p class="cz-nt">${REAL?'Tudo que você muda aqui já vale no aplicativo. O nome, a logo e a cor aparecem para o cliente na próxima vez que ele abrir.':'Neste protótipo, os serviços, o endereço e as respostas já mudam no aplicativo. Nome, logo, cor, barbeiros e agenda continuam os de exemplo.'}</p></div>`};
const czBar=()=>CZ.ok&&!CZ.ed&&!CZGR?(A.vista=='painel'?'':`<div class="cz-b">${czB('czSai','Entrar no aplicativo','bt pri')}</div>`):`<div class="cz-b">${CZ.ed?czB('czEdX','Cancelar','bt'):CZ.p?czB('czVolta','Voltar','bt'):''}<button class="bt pri" ${CZGR?'disabled':''}>${CZGR?'Guardando...':CZ.ed?'Salvar':CZ.p==5?'Terminar':'Continuar'}</button></div>`;
/* O aviso do erro fica guardado: a resposta do servidor redesenha o painel e não pode apagar o que a pessoa ainda não leu */
let CZER='',CZGR=0;
const czTela=()=>{const fim=CZ.ok&&!CZ.ed&&!CZGR,pn=A.vista=='painel';return`<form class="cz" data-f="czSeg" novalidate><header>${fim||CZ.ed?`<b>${CZ.ed?CZT[CZ.p]:esc(CZ.nome)}</b>`:`<b>Etapa ${CZ.p+1} de 6</b>`}${fim||CZ.ed||REAL?'':czB('czEx','Usar exemplo','cz-ex')}${pn?'':czB('czSai',CZ.ok?I('x'):'Depois',CZ.ok?'ib':'cz-ex',CZ.ok?'aria-label="Fechar"':'aria-label="Continuar depois"')}</header>${fim||CZ.ed?'':`<div class="cz-p" role="progressbar" aria-label="Cadastro" aria-valuemin="1" aria-valuemax="6" aria-valuenow="${CZ.p+1}">${CZT.map((_,i)=>`<i class="${i<CZ.p?'ok':i==CZ.p?'on':''}"></i>`).join('')}</div>`}<div class="cz-co">${fim?czFim():CZF[CZ.p]()}<p class="cz-er" role="alert">${esc(CZER)}</p></div>${czBar()}</form>`};
const czRz=()=>A.vista=='painel'?$('#painel [data-czr]'):$('#cheia [data-czr]');
/* Redesenha no lugar. Etapa nova volta ao topo; toque simples mantém rolagem e foco */
function czDes(nova){CZER='';const r=czRz();if(!r)return;const c=$('.cz-co',r),y=c?.scrollTop,py=$('#p-ct')?.scrollTop,f=document.activeElement?.dataset?.a;r.innerHTML=czTela();const n=$('.cz-co',r);if(nova){n.scrollTop=0;if(A.vista=='painel')$('#p-ct').scrollTop=0;if(!REDUZ)n.animate([{opacity:0,transform:`translateX(${nova*22}px)`},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.7,.3,1)'});$('h1',n)?.focus({preventScroll:true})}else{n.scrollTop=y;if(A.vista=='painel')$('#p-ct').scrollTop=py;if(f)$(`[data-a="${f}"]`,r)?.focus({preventScroll:true})}}
const czErro=(k,t)=>{const r=czRz();CZER=t;$$('[aria-invalid]',r).forEach(e=>e.removeAttribute('aria-invalid'));$('.cz-er',r).textContent=t;const e=k&&$(k[0]=='['?k:`[data-cz="${k}"]`,r);if(e){e.setAttribute('aria-invalid','true');e.focus();e.scrollIntoView({block:'center'})}else $('.cz-er',r).scrollIntoView({block:'center'});return false};
const CZV=[
 ()=>{for(const[k,n]of[['nome','o nome da barbearia'],['rua','a rua e o número'],['bairro','o bairro'],['cid','a cidade']]){CZ[k]=CZ[k].trim();if(!CZ[k])return czErro(k,`Escreva ${n}.`)}if(REAL&&CZ.tel){CZ.tel=CZ.tel.replace(/[^0-9+() -]/g,'').trim();if(soN(CZ.tel).length<8)return czErro('tel','Confira o telefone, com DDD. Pode deixar em branco.')}return true},
 ()=>{if(!CZ.hor.some(h=>h.on))return czErro('','Ligue pelo menos um dia.');for(const i of CZO){const h=CZ.hor[i];if(h.on&&h.z<=h.a)return czErro(`hor.${i}.z`,`${CZD[i]}: a hora de fechar precisa ser depois da hora de abrir.`)}return true},
 ()=>{if(!czSv().length)return czErro('','Marque pelo menos um serviço.');for(const[i,s]of CZ.sv.entries())if(s.on&&!czPre(s.p))return czErro(`sv.${i}.p`,`Coloque o preço de ${s.n}, por exemplo 60.`);return true},
 ()=>CZ.pag.length?true:czErro('','Marque pelo menos uma forma de pagamento.'),
 ()=>{const v=new Set;for(const[i,e]of CZ.eq.entries()){e.n=e.n.trim();if(!e.n)return czErro(`eq.${i}.n`,e.dono?'Escreva o seu nome.':CZ.eq.length==1?'Falta quem atende. Se é você, ligue a chave “Você também corta”, no alto. Se é outra pessoa, escreva o nome dela.':'Escreva o nome do barbeiro. Se essa linha sobrou, toque na lixeira.');const k=limpa(e.n);if(v.has(k))return czErro(`eq.${i}.n`,'Esse nome já está na lista. Coloque o sobrenome.');v.add(k);
  if(e.sv){e.sv=e.sv.filter(x=>czSv().some(s=>s.id==x));if(!e.sv.length)return czErro(`[data-a="czEqS:${i}"]`,`Marque o que ${e.n} faz.`)}if(e.hor){e.hor.d=e.hor.d.filter(d=>CZ.hor[d].on);if(!e.hor.d.length)return czErro(`[data-a="czEqH:${i}"]`,`Marque os dias de ${e.n}.`);if(e.hor.z<=e.hor.a)return czErro(`eq.${i}.hor.z`,`${e.n}: a hora de sair precisa ser depois da hora de entrar.`)}}
  const u=czSo();if(u&&CZ.ne!=u.id){czVoce(u,'seg');return false}return true},
 ()=>{const v=czIns(CZ.op.insta);if(v==null)return czErro('op.insta','Instagram: escreva só o nome do perfil, como suabarbearia. Se quiser, deixe em branco.');CZ.op.insta=v;return true}];
/* Equipe do cadastro vira barbeiro de verdade, pela identidade da linha. Quem sai da lista fica desligado, com o histórico guardado; se tiver cliente à frente, o servidor recusa */
/* `de`: a equipe como estava ao abrir a edição. Muda só o que se mexeu nesta edição */
function czEquipe(de){const vivos=[],J=JSON.stringify;if(!de)czQuem();CZ.eq.forEach((e,i)=>{const n=e.n.trim();if(!n)return;e.id||=novoId('b');let b=[...BR,...BRX].find(b=>b.id==e.id);const a=b&&de?.find(x=>x.id==e.id),mu=k=>!a||J(a[k])!=J(e[k]),o={ordem:i};
  if(a&&b.on!==false&&de.indexOf(a)==i&&J(a)==J(e))return vivos.push(b.id);
  if(mu('n')){o.n=n;/* Nome curto que veio do nome acompanha */if(!b||b.c==b.n.split(' ')[0])o.c=n.split(' ')[0]}if(mu('hor')){o.dias=e.hor?[...e.hor.d]:null;o.j=e.hor?[e.hor.a,e.hor.z]:[0,1440]}/* Quem já tinha almoço não perde por falta de resposta */if(a?mu('alm'):!b||e.alm!=null)o.alm=e.alm>=0?e.alm:null;if(o.alm===undefined)delete o.alm;
  if(b){if(b.on===false){b.on=true;BRX.splice(BRX.indexOf(b),1);BR.push(b)}Object.assign(b,o)}else{b={id:e.id,esp:'',f:'',folga:null,com:0,cp:null,cor:TR.paleta[i%5],meta:0,on:true,...o};BR.push(b)}
  vivos.push(b.id);const fz=e.sv;if(mu('sv'))SV.forEach(s=>{const k=s.bars.indexOf(b.id),q=!fz||fz.includes(s.id);if(q&&k<0)s.bars=[...s.bars,b.id];else if(!q&&k>=0)s.bars=s.bars.filter(x=>x!=b.id)})});
 for(const b of[...BR])if(!vivos.includes(b.id)&&(de?de.some(e=>e.id==b.id):CZ.rm?.includes(b.id))){b.on=false;BR.splice(BR.indexOf(b),1);BRX.push(b)}BR.sort((a,z)=>a.ordem-z.ordem);UM_()}
/* Quem está marcado e cabia no horário de hoje, mas não cabe no que a pessoa está salvando. Não muda horário de ninguém: só avisa antes */
const czCabe=(a,H,x)=>{const d=wd(a.d),h=H?.[d];if(!h?.on||x.folga===d||x.dias&&!x.dias.includes(d))return false;const f=a.ini+a.dur;return a.ini>=Math.max(h.a,x.j[0])&&f<=Math.min(h.z,x.j[1])&&!(x.alm!=null&&a.ini<x.alm+60&&f>x.alm)};
const czFora=p=>{const H=p.includes(1)?CZ.hor:HOR?.hor,l=[];for(const b of BR){const e=p.includes(4)&&CZ.eq.find(e=>e.id==b.id),x=e?{folga:b.folga,dias:e.hor?e.hor.d:null,j:e.hor?[e.hor.a,e.hor.z]:[0,1440],alm:e.alm>=0?e.alm:null}:b;l.push(...czFrente(b.id).filter(a=>aberto(a.d)&&czCabe(a,HOR?.hor,b)&&!czCabe(a,H,x)))}return l.sort((a,b)=>a.d-b.d||a.ini-b.ini)};
let CZFO=0;const czAvisaFora=p=>{if(!REAL||CZFO)return false;const l=czFora(p);if(!l.length)return false;const h=`<div class="cz-fo"><h2>${l.length==1?'1 cliente fica':l.length+' clientes ficam'} fora do novo horário</h2><p>${l.length==1?'Ele continua marcado. Se salvar assim, avise a pessoa':'Eles continuam marcados. Se salvar assim, avise cada um'} ou mude o horário na agenda.</p>${czLi(l)}<div class="dois">${czB('czFoN','Voltar','bt pri')}${czB('czFoS','Salvar mesmo assim','bt')}</div></div>`;A.vista=='painel'?pm(h):folha(()=>h);return true};
const czFoF=()=>A.vista=='painel'?pmF():fechaFolha();X.czFoN=()=>czFoF();X.czFoS=()=>{czFoF();CZFO=1;try{czSalva()}finally{CZFO=0}};
/* Leva para o aplicativo o que o protótipo consegue mostrar: endereço e serviços */
function czPoe(q,de,eq){if(REAL){if(q.includes(1))HOR={...HOR,hor:CZ.hor.map(h=>({...h})),fechados:HOR?.fechados||[]};if(q.includes(5)&&+CZ.op.canc>0&&de?.op.canc!=CZ.op.canc)S.prazo=+CZ.op.canc}
 if(q.includes(0)&&!(de&&['rua','bairro','cid'].every(k=>de[k]==CZ[k])))S.textos={...S.textos,end:czEnd()};if(q.includes(2)){for(const s of CZ.sv){let x=sv(s.id);const o={preco:czPre(s.p),dur:+s.d},y=x&&de?.sv.find(z=>z.id==s.id);if(y){/* Só o que se mexeu nesta edição */if(y.on!=s.on)x.on=s.on;if(s.on){if(y.p!=s.p)x.preco=o.preco;if(+y.d!=+s.d)x.dur=o.dur}continue}if(x){x.on=s.on;if(s.on)Object.assign(x,o,{fora:0})}else if(s.on)SV.push({id:s.id,n:s.n,txt:'',on:true,...o,bars:BR.map(b=>b.id),foto:REAL&&MODELO[s.id]||'m_novo',minha:0})}SV.forEach(x=>{if(!CZ.sv.some(s=>s.id==x.id)&&(!REAL&&!de||de?.sv.some(s=>s.id==x.id)))x.on=false})}if(REAL&&q.includes(4))czEquipe(eq);V++}
/* Preço mudado depois em Serviços aparece aqui também */
const czLe=()=>{if(!CZ.ok)return czQuem();const n=SV.filter(x=>!x.fora);CZ.sv=[...CZ.sv.filter(s=>n.some(x=>x.id==s.id)),...n.filter(x=>!CZ.sv.some(s=>s.id==x.id)).map(x=>({id:x.id,meu:1}))].map(s=>{const x=sv(s.id);return{...s,n:x.n,on:x.on,p:x.on||s.p?dinT(x.preco):'',d:x.dur}})};
/* No real, primeiro grava tudo; só depois diz que terminou. Alguma parte recusada: continua na mesma tela, com o que a pessoa escreveu */
const czTudo=async()=>{simS(()=>$$('.tst').forEach(e=>e.remove()));return await TR.ultimo()!==false&&(await TR.confere('config','cadastro')).ok};
async function czTermina(){CZGR=1;czDes();czPoe([0,1,2,4,5]);let ok=await czTudo();if(ok){CZ.ok=1;ok=await czTudo()}CZGR=0;
 if(!ok){CZ.ok=0;czDes();return czRz()&&czErro('','Ainda não guardamos tudo. O que você escreveu continua aqui. Toque em Terminar para tentar de novo.')}TR.puxa();desenha();czDes(1)}
Object.assign(window.PF??={},{czSeg(){if(CZ.ok&&!CZ.ed||CZGR)return;if(!CZV[CZ.p]())return;if((CZ.ed||CZ.p==5)&&czAvisaFora(CZ.ed?[CZ.p]:[1,4]))return;CZ.ini=Math.max(CZ.ini,1);
 if(CZ.ed){const p=CZ.p,de=REAL&&CZ.old?JSON.parse(CZ.old):null,eq=de&&CZEQ;CZ.ed=0;CZ.old=null;CZB.forEach(f=>f());czPoe([p],de,eq);S.hist.unshift({q:QUEMFAZ(),t:'Mudou o cadastro: '+CZT[p].toLowerCase(),h:'Hoje, '+hh(AG)});CZ.per='';desenha();czDes(-1);return simS(()=>avisa('Salvo'))}
 if(CZ.p<5){CZ.p++;CZ.ini=Math.max(CZ.ini,CZ.p+1);return czDes(1)}
 if(REAL)return czTermina();
 CZ.ok=1;czPoe([0,2]);S.hist.unshift({q:QUEMFAZ(),t:'Terminou o cadastro da barbearia',h:'Hoje, '+hh(AG)});desenha();czDes(1)}});
const czSalva=PF.czSeg;
/* ---------- Toques ---------- */
const czM=f=>(...a)=>{CZAV=null;f(...a);czDes()};
X.czDia=czM(i=>CZ.hor[i].on=!CZ.hor[i].on);
X.czCopia=czM(()=>{const{a,z}=CZ.hor[1];CZ.hor.forEach(h=>{if(h.on)Object.assign(h,{a,z})});avisa('Horário copiado')});
X.czSv=i=>{const s=CZ.sv[i];s.on=!s.on;czDes();if(s.on)$(`[data-cz="sv.${i}.p"]`,czRz())?.focus({preventScroll:true})};
X.czSvX=czM(i=>CZ.sv.splice(i,1));
X.czSvN=()=>{const n=$('#cz-sn',czRz()).value.trim();if(!n)return czErro('[id=cz-sn]','Escreva o nome do serviço.');if(CZ.sv.some(s=>limpa(s.n)==limpa(n)))return czErro('[id=cz-sn]','Esse serviço já está na lista.');CZ.sv.push({id:novoId('s'),n,on:true,p:'',d:30,meu:1});czDes();$(`[data-cz="sv.${CZ.sv.length-1}.p"]`,czRz()).focus()};
const czTg=(l,v)=>{const i=l.indexOf(v);i<0?l.push(v):l.splice(i,1)};
X.czPg=czM(k=>{czTg(CZ.pag,k);CZ.pag=Object.keys(CZP).filter(x=>CZ.pag.includes(x))});
X.czEqN=()=>{CZ.eq.push(czEq());czDes();const e=$(`[data-cz="eq.${CZ.eq.length-1}.n"]`,czRz());e.focus();e.scrollIntoView({block:'center'})};
X.czEqX=i=>{const e=CZ.eq[i];if(czPresa(e))return;CZAV=null;CZ.eq.splice(i,1);CZ.rm=[...CZ.rm||[],e.id];czDes();if(e.n.trim())avisa('Tirou '+esc(e.n.trim()),()=>{CZ.rm=CZ.rm.filter(x=>x!=e.id);if(!CZ.eq.some(x=>x.id==e.id))CZ.eq.splice(i,0,e);czDes()})};
/* O dono que também atende é o primeiro da lista. Desligou, sai; ligou de novo, volta como estava */
/* Uma pessoa só na lista e o dono não disse se é ele: pergunta. Sendo ele, a agenda já nasce ligada à conta */
const czSo=()=>{const l=CZ.eq.filter(e=>e.n.trim());return REAL&&REAL.quem.papel=='dono'&&!REAL.quem.barbeiro&&!czDn()&&l.length==1?l[0]:null};
const czVoce=(e,f)=>{e.id||=novoId('b');const n=esc(e.n.trim());CZAV={i:e.id,f,h:`<b>${n} é você?</b><p>Se for, sua agenda já fica ligada à sua conta, sem precisar de convite.</p><div class="dois">${czB('czVc:1','Sim, sou eu','bt pri')}${czB('czVc:0','Não, é outra pessoa','bt')}</div>`};czDes();$('.cz-avi',czRz())?.scrollIntoView({block:'center'})};
X.czVc=v=>{const q=CZAV,e=CZ.eq.find(e=>e.id==q?.i);CZAV=null;if(!e)return czDes();if(+v)CZ.eq=[Object.assign(e,{dono:1}),...CZ.eq.filter(x=>x!=e)];else{CZ.ne=e.id;if(q.f=='eu')return X.czEu()}czDes();if(q.f=='seg')PF.czSeg()};
const czMeu=()=>{const n=REAL?String(REAL.quem.nome||'').trim():'';return/^(dono|barbeiro)$/i.test(n)?'':n.slice(0,30)};
X.czEu=()=>{const d=czDn(),u=czSo();if(!d&&u&&CZ.ne!=u.id)return czVoce(u,'eu');if(d&&czPresa(d))return;CZAV=null;CZ.rm=(CZ.rm||[]).filter(x=>x!=(d||CZ.dg)?.id);if(d){CZ.dg=d;CZ.rm.push(d.id);CZ.eq=CZ.eq.filter(e=>e!=d);if(!CZ.eq.length)CZ.eq=[czEq()]}else CZ.eq=[{...(CZ.dg||{...czEq(),n:czMeu()}),dono:1},...CZ.eq.filter(e=>e.n.trim())];czDes();if(!d)$('[data-cz="eq.0.n"]',czRz())?.focus({preventScroll:true})};
X.czEqS=czM(i=>{const e=CZ.eq[i];e.sv=e.sv?null:czSv().map(s=>s.id)});
X.czEqs=czM((i,s)=>czTg(CZ.eq[i].sv,s));
X.czEqH=czM(i=>{const e=CZ.eq[i],h=CZ.hor.find((h,d)=>d&&h.on)||CZ.hor.find(h=>h.on);e.hor=e.hor?null:{d:CZO.filter(d=>CZ.hor[d].on),a:h.a,z:h.z}});
X.czEqd=czM((i,d)=>czTg(CZ.eq[i].hor.d,+d));
X.czCor=czM(c=>CZ.cor='#'+c);X.czLogoX=czM(()=>CZ.logo='');
X.czPer=czM(i=>CZ.per=czPer()[i]);
X.czVolta=()=>{CZ.p--;czDes(-1)};
/* Versão de cada registro ao abrir a edição, e a equipe como apareceu nela */
let CZB=[],CZEQ=null;
X.czEd=i=>{czLe();if(REAL)CZB=[TR.versao('config','cadastro'),TR.versao('config','textos'),TR.versao('config','geral'),...SV.map(s=>TR.versao('servicos',s)),...[...BR,...BRX].map(b=>TR.versao('barbeiros',b))];CZ.old=JSON.stringify(CZ);CZAV=CZ.rm=null;CZ.p=+i;CZ.ed=1;if(REAL){czQuem();if(i==4)CZ.eq=BR.map(czDe)}if(!CZ.eq.length)CZ.eq=[czEq()];CZEQ=JSON.parse(JSON.stringify(CZ.eq));czDes(1)};
X.czEdX=()=>{Object.assign(CZ,JSON.parse(CZ.old));CZ.old=null;czDes(-1)};
X.czEx=()=>{const B=BR.slice(0,3),f={0:()=>Object.assign(CZ,{nome:'Barbearia Exemplo',rua:'Rua de Exemplo, 100',bairro:'Centro',cid:'Cidade Exemplo'}),1:()=>{CZ.hor=czNovo().hor},2:()=>CZ.sv.forEach(s=>{if(s.on&&!czPre(s.p))s.p=String(sv(s.id)?.preco??50).replace('.',',')}),3:()=>CZ.pag=['pix','debito','credito','dinheiro'],4:()=>CZ.eq=(czDn()?[{...czDn(),n:czDn().n||(FICHA.donoAtende===true?DONO:'Marcos')}]:[]).concat(B.filter(b=>!czDn()||FICHA.donoAtende!==true||b!=BR[0]).map((b,i)=>({...czEq(),n:b.n,hor:i==2?{d:CZO.filter(d=>CZ.hor[d].on).slice(-3),a:780,z:1140}:null}))),5:()=>Object.assign(CZ.op,{estac:CZX.estac[1][3][0],tol:'10',canc:'2',crian:CZX.crian[1][1][0],wifi:CZX.wifi[1][1][0],insta:'barbearia.exemplo'})};f[CZ.p]();czDes()};
X.czSai=()=>{const ok=CZ.ok;if(CZ.ed)X.czEdX();fechaCheia();A.modo='dono';A.pilha=[{t:'dhoje'}];MOD='dono';if(!REAL)palModos();desenha('e-fade');if(!ok){CZ.ini=Math.max(CZ.ini,1);desenha();avisa('Guardado. Continue quando quiser.')}CZ.vi=ok};
/* Abre no celular do dono */
const czAbre=()=>{CZER='';czLe();CZ.per='';cheia(()=>`<div data-czr>${czTela()}</div>`,'c-cz');$('#cheia h1')?.focus({preventScroll:true})};
/* O convite mora no painel completo, na tela da equipe */
X.czConv=i=>{if(A.vista!='painel'){fechaCheia();X.modo('painel')}X.p('equipe');X.eqConv(i)};
X.czAbre=()=>A.vista=='painel'?X.p('cad'):czAbre();
document.addEventListener('input',e=>{const k=e.target.dataset?.cz;if(!k)return;const c=k.split('.'),u=c.pop(),o=c.reduce((o,x)=>o[x],CZ),v=e.target.value;o[u]=u=='alm'?v===''?null:+v:/^(a|z)$/.test(u)||u=='d'&&c[0]=='sv'?+v:v;CZ.ini=Math.max(CZ.ini,1);e.target.removeAttribute('aria-invalid');const r=czRz(),er=r&&$('.cz-er',r);CZER='';if(er)er.textContent='';if(c[0]=='eq'&&o.id){const p=e.target.closest('li')?.querySelector('.cz-sa');if(p){p.hidden=o.alm!=null;p.textContent=czSa(o)}}if(u=='cor'){const z=$('[data-czv]',r);if(z)z.innerHTML=czVe();e.target.parentNode.style.setProperty('--c',v)}});
/* A logo passa por um desenho novo: entra inteira, sem corte e sem dados escondidos do arquivo */
/* Saiu do campo: a pessoa vê o nome já limpo */
document.addEventListener('change',e=>{if(e.target.dataset?.cz!='op.insta')return;const v=czIns(e.target.value);if(v!=null)CZ.op.insta=e.target.value=v});
document.addEventListener('change',e=>{if(!('czl'in e.target.dataset))return;const f=e.target.files[0];if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>8e6)return avisa('Escolha uma imagem PNG, JPG ou WebP de até 8 MB');const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,320/Math.max(i.width,i.height));c.width=Math.max(1,i.width*k);c.height=Math.max(1,i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);CZ.logo=c.toDataURL('image/png');czDes()};i.onerror=()=>{URL.revokeObjectURL(u);avisa('Não deu para abrir essa imagem')};i.src=u});
Q.cad=()=>{czLe();return`<div class="cz-pn cd" data-czr>${czTela()}</div>`};
/* A entrada na tela Hoje fica em hoje.js, que carrega depois deste arquivo */
