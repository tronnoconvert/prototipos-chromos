'use strict';
/* Visual da tela Hoje do dono, versão Mapa do dia. Entra depois de cadastro.js e antes de palco.js.
   A cor principal é sempre var(--marca), que muda por barbearia. O azul (--hj-az) é só de "Indique uma barbearia". */
const hjSt=a=>a.st=='feito'?'f':a.st=='atendendo'||a.st=='chegou'?'c':pres(a)=='sim'?'s':'n';
const HJN={f:'feitos',c:'na cadeira',s:'confirmados',n:'falta confirmar'},hjQ=(k,n)=>k=='f'&&n==1?'feito':k=='s'&&n==1?'confirmado':k=='n'&&n!=1?'faltam confirmar':HJN[k];
const hjD=()=>{const f=fat(0,0),L=doDia(0).filter(a=>!a.tipo&&vivo(a)).sort((a,b)=>a.ini-b.ini||a.id-b.id),sv=vSV().filter(s=>s.on&&eMod(s)).length;
 return{f,L,ft:L.filter(a=>a.st=='feito').length,prev:soma(L,a=>a.valor-a.desc),px:L.filter(a=>['ok','chegou','atendendo'].includes(a.st)).slice(0,4),nao:L.filter(a=>['nao','muda'].includes(pres(a))),lv:livres('any',0,30),pe:PR.filter(p=>p.min&&p.est<=p.min),
 svT:sv&&S.verFoto.s?(sv==1?'Falta 1 foto':`Faltam ${sv} fotos`):'Fotos e preços'}};
/* O cabeçalho continua sendo o do aplicativo */
const hjTopo=(h=>()=>{const s=h();return s.slice(0,s.indexOf('</header>')+9)})(T.dhoje);
/* O valor do dia usa a cor da barbearia. No tema escuro, cor clara entra pura; cor escura usa o tom que dá para ler */
{const h=document.documentElement;if(getComputedStyle(h).getPropertyValue('--marca-t').trim()=='#14100c')h.style.setProperty('--hj-num','var(--marca)')}
const hjVal=d=>`<b class="hj-v" data-n="${d.f.tot}" data-fm="brl">${brl0(d.f.tot)}</b>`;
const hjEst=d=>d.pe.length?`<div class="tt"><h2>Acabando no estoque</h2></div><div class="las">${d.pe.map(p=>`<div class="la hj-es"><span class="pal mi">${arte(p)}</span><div><b>${esc(p.n)}</b><span>${p.est} no estoque, mínimo ${p.min}</span><u><i style="width:${Math.min(100,p.est/(p.min*2)*100)}%"></i></u></div><button class="bt" data-a="repor:${p.id}">Repor 10</button></div>`).join('')}</div>`:'';
const hjIa=()=>tem('ia')?'':iaFx();
const hjWa=()=>[WA.st=='?'?'WhatsApp':`WhatsApp ${WA.st=='on'?'conectado':'desconectado'}`,WA.st=='on'?waFaz():'Conecte para a confirmação sair sozinha.'];
const HJF=[['encaixe','clock','Encaixe','m'],['cHora','lock','Fechar','c'],['venda','bag','Vender','r'],['novoPost','image','Publicar','l']];

/* Mapa do dia: a equipe inteira numa linha do tempo que arrasta */
/* Resumo do dia numa linha só, que arrasta: a legenda de cores e os números juntos */
const hjRes=d=>{const c=k=>d.L.filter(a=>hjSt(a)==k).length,l=[...['f','c','s','n'].map(k=>[c(k),hjQ(k,c(k)),k=='n'?'modo:monitor':'',k]),[d.lv.length,d.lv.length==1?'horário vazio':'horários vazios','cPromo'],[d.pe.length,'acabando no estoque','hjEst']];return`<div class="hs h4-l" tabindex="0" aria-label="Resumo do dia. Arraste para o lado.">${l.map(([v,t,a,k])=>{const h=`${k?`<i class="k-${k}"></i>`:''}<b>${v}</b> ${t}`;return a?`<button data-a="${a}">${h}</button>`:`<span>${h}</span>`}).join('')}</div>`};
/* Cadastro do dono: no alto enquanto falta terminar, no fim depois de pronto */
const hjCad=()=>typeof CZ!='undefined'&&(CZ.ini||REAL)&&!CZ.ok?`<button class="h4-c" data-a="czAbre">${I('pin')}<span><b>${REAL&&!CZ.ini?'Comece pelo cadastro':'Termine o cadastro'}</b><small>${REAL&&!CZ.ini?'São 6 etapas curtas. Sem isso o cliente ainda não consegue marcar.':`Você parou na etapa ${CZ.p+1} de 6: ${CZT[CZ.p].toLowerCase()}.`}</small></span>${I('next')}</button>`:'';
/* No computador, o mesmo botão abre a Visão geral */
{const g=Q.geral;Q.geral=()=>hjCad()+g()}
/* Linhas do mapa: um barbeiro por linha. Se só há um, uma linha para cada dia aberto da semana, a partir de hoje */
const hjLin=()=>{if(BR.length>1)return BR.map(b=>({b,d:0,cab:`${avB(b.id)}<b>${esc(b.c)}</b>`,de:esc(b.c)}));const o=[];if(BR[0])for(let d=0;d<7;d++)if(aberto(d))o.push({b:BR[0],d,cab:`<i class="h4-d ${d?'':'hj_'}">${dt(d).getDate()}</i><b>${d?cap(SE3[wd(d)]):'Hoje'}</b>`,de:diaT(d)});return o};
const hj4=d=>{const w=hjWa(),R_=hjLin(),so=BR.length<2,z=1.85,js=R_.map(r=>jornada(r.b.id,r.d)).filter(Boolean),a0=js.length?Math.min(...js.map(j=>j[0])):horas0(),z0=js.length?Math.max(...js.map(j=>j[1])):horas1(),x=t=>((t-a0)*z).toFixed(0);let hr='';for(let t=a0;t<z0;t+=60)hr+=`<i style="left:${x(t)}px">${hh(t)}</i>`;
 return`${hjCad()}<section class="h4-v"><div><div><span>Entrou hoje</span>${hjVal(d)}</div><p>Serviços do dia<b>${brl0(d.prev)}</b></p></div></section>
<div class="h4-m ${so?'so':''}" style="--ln:${R_.length*58}px"><div class="h4-n">${R_.map(r=>`<span>${r.cab}</span>`).join('')}</div><div class="hs h4-s" tabindex="0" aria-label="${so?'Agenda dos próximos dias':'Agenda da equipe hoje'}. Arraste para o lado."><div style="width:${x(z0)}px"><div class="h4-h">${hr}</div><u style="left:${x(AG)}px"><b>${hh(AG)}</b></u>
${R_.map(({b,d:x0,de})=>`<div class="h4-r">${jornada(b.id,x0)?vagos(b.id,x0).filter(([a,e])=>e-a>=30).map(([a,e])=>`<button class="lv" style="left:${x(a)}px;width:${((e-a)*z-3).toFixed(0)}px" data-a="encaixe:${x0}:${a}" aria-label="${de}, livre das ${hh(a)} às ${hh(e)}">${I('plus')}</button>`).join(''):`<em>${x0?'Folga':'Folga hoje'}</em>`}${(x0?doDia(x0).filter(a=>!a.tipo&&vivo(a)):d.L).filter(a=>a.bar==b.id).map(a=>`<button class="k-${hjSt(a)}" style="left:${x(a.ini)}px;width:${(a.dur*z-3).toFixed(0)}px" data-a="atende:${a.id}" aria-label="${esc(cl(a.cli).n)}, ${hh(a.ini)}, ${de}, ${HJN[hjSt(a)]}"><b>${esc((a.para||cl(a.cli).n).split(' ')[0])}</b><small>${hh(a.ini)}</small></button>`).join('')}</div>`).join('')}</div></div></div>
${hjRes(d)}
<div class="hjc"><div class="ac">${HJF.map(([a,i,n])=>`<button data-a="${a}">${I(i)}<span>${n}</span></button>`).join('')}</div></div>${hjIa()}
<button class="hj-az a3" data-a="indica"><strong>${brl0(IND.valor)}<small>por mês</small></strong><span><b>Indique uma barbearia</b><small>Desconto na sua assinatura, por ${IND.meses} meses</small></span></button>
${jorC()}<div id="h4-e">${hjEst(d)}</div>
<div class="h4-x">${[['go:dserv','scissors','m','Serviços e produtos'],['modo:deitado','phone','r','Modo cadeira'],['waCel','liga','v',w[0]],['ajuda','ajud','c','Ajuda'],...typeof CZ!='undefined'&&!hjCad()?[['czAbre','pin','l','Dados da barbearia']]:[]].map(([a,i,c,t])=>`<button data-a="${a}"><span class="t-${c}">${I(i)}</span><b>${t}</b></button>`).join('')}</div>`};
X.hjEst=()=>$('#h4-e')?.scrollIntoView({block:'start',behavior:REDUZ?'auto':'smooth'});

T.dhoje=()=>`<div class="hj h4">${hjTopo()}${hj4(hjD())}</div>`;
/* A linha do tempo abre na hora de agora, e só na primeira vez */
{const o=desenha;desenha=function(e){const v=REAL&&!e?$('.h4-s')?.scrollLeft:null;o(e);const s=$('.h4-s');if(s&&v!=null)s.scrollLeft=v;if(s&&e)s.scrollLeft=Math.max(0,parseFloat($('.h4-s u').style.left)-90)}}
