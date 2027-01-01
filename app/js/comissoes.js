'use strict';
/* COMISSÕES e GASTOS do dono. Entra depois de vender.js e antes de palco.js.
   A comissão é calculada na hora, a partir do que foi feito e vendido (comL, em dados.js). Pagamento abate do mês escolhido.
   Mudar a porcentagem vale só dali em diante: o que já foi feito fica com a porcentagem antiga (txMuda, em dados.js).
   No aplicativo real, só o dono lê e grava aqui, e o servidor confere o papel de quem pede e refaz a conta. */
const FPG={pix:'Pix',dinheiro:'Dinheiro',transf:'Transferência'},CP=[];
/* Mês: 0 é o atual, -1 o anterior */
const cmMes=k=>{const h=dt(0),a=new Date(h.getFullYear(),h.getMonth()+k,1,12),z=new Date(h.getFullYear(),h.getMonth()+k+1,0,12),n=x=>Math.round((x-h)/864e5);return{d0:n(a),d1:Math.min(0,n(z)),k:a.getFullYear()+'-'+a.getMonth(),n:MES[a.getMonth()]}};
const cent=v=>Math.round(v*100)/100;
const cmPagos=(m,b)=>CP.filter(c=>c.m==m.k&&(!b||c.b==b));
const cmConta=(b,k)=>{const m=cmMes(k),tot=cent(comis(b,m.d0,m.d1)),pg=cent(soma(cmPagos(m,b),c=>c.val));return{tot,pg,falta:cent(tot-pg)}};
const cmTudo=k=>BR.reduce((t,b)=>{const c=cmConta(b.id,k);return{tot:t.tot+c.tot,pg:t.pg+c.pg,falta:t.falta+Math.max(0,c.falta)}},{tot:0,pg:0,falta:0});
/* Exemplo: os meses fechados foram pagos por Pix no dia 5 do mês seguinte */
if(!REAL)[-2,-1].forEach(k=>{const d=cmMes(k+1).d0+4;if(d<=0)BR.forEach(b=>{const c=cmConta(b.id,k);if(c.tot>0)CP.push({id:'cp'+k+b.id,b:b.id,m:cmMes(k).k,d,val:c.tot,fm:'pix',obs:''})})});
/* Porcentagem dos produtos em texto: "10%" ou "8% a 15%" */
const pcN=v=>String(+(v*100).toFixed(1)).replace('.',',')+'%';
const pctProd=b=>{const P=PR.filter(p=>!soCasa(p));if(!P.length)return pcN(b.com||0);const l=P.map(p=>cpDe(b,p.id)),a=Math.min(...l),z=Math.max(...l);return a==z?pcN(a):`${pcN(a)} a ${pcN(z)}`};
{
A.cm=0;const soDono=()=>A.modo=='dono'||A.vista=='painel';
const abre=f=>A.vista=='painel'?pm(f()):folha(f),fecha=()=>{if(A.vista=='painel')pmF();else fechaFolha()};
const dias=()=>Array.from({length:31},(_,i)=>`<option value="${-i}">${diaT(-i)}</option>`).join('');
const fPag=()=>Object.entries(FPG).map(([k,n])=>`<option value="${k}">${n}</option>`).join('');
const meses=()=>`<div class="esb cm-m">${[0,-1,-2].map(k=>`<button data-a="cmMes:${k}" class="${A.cm==k?'on':''}">${cap(cmMes(k).n)}</button>`).join('')}</div>`;
const sit=c=>c.falta>0?`Falta ${brl(c.falta)}`:c.falta<0?`Pago ${brl(-c.falta)} a mais`:c.tot?'Tudo pago':'Sem comissão';
const linPg=c=>`<button class="la cm-p" data-a="cmVe:${c.id}"><time>${dma(c.d)}</time><div><b>${esc(br(c.b).c)}</b><span>${FPG[c.fm]}${c.obs?', '+esc(c.obs):''}</span></div><em>${brl(c.val)}</em></button>`;
X.cmMes=k=>{A.cm=+k;desenha()};
/* Aviso dentro do Financeiro */
window.cmBloco=()=>{const t=cmTudo(0);return`<button class="avs" data-a="go:dcom">${I('coins')}<div><b>Comissões de ${cmMes(0).n}</b><p>${t.falta>0?`Falta pagar ${brl0(t.falta)}`:'Tudo pago'}. Veja por barbeiro.</p></div>${I('next')}</button>`};
const cmFalta=m=>FALTAP(-m.d0)?`<div class="bigv"><span>Comissão de ${m.n}</span><p>${ESPERAP}</p></div>`:'';
T.dcom=()=>{const m=cmMes(A.cm);if(FALTAP(-m.d0))return cab('Comissões')+meses()+cmFalta(m);const t=cmTudo(A.cm),pg=cmPagos(m).sort((a,b)=>b.d-a.d);
 return cab('Comissões')+meses()+`<div class="bigv"><span>Falta pagar</span><b data-n="${t.falta}" data-fm="brl">${brl0(t.falta)}</b><p>Comissão de ${m.n}: ${brl0(t.tot)}. Já pago: ${brl0(t.pg)}</p><div class="tr-p"><i style="width:${t.tot?Math.min(100,t.pg/t.tot*100):0}%"></i></div></div>
 <div class="las">${BR.map(b=>{const c=cmConta(b.id,A.cm);return`<div class="la bl cm-b"><button class="cm-a" data-a="go:dcomb:${b.id}" aria-label="Ver a conta de ${esc(b.c)}">${avB(b.id)}<span><b>${esc(b.c)}</b><span>${sit(c)}</span></span></button>${c.falta>0?`<button class="bt" data-a="cmPaga:${b.id}" aria-label="Pagar ${esc(b.c)}">Pagar</button>`:c.tot?`<span class="cm-ok">${I('check')}</span>`:''}</div>`}).join('')}</div>
 <div class="tt"><h2>Pagamentos</h2></div><div class="las">${pg.map(linPg).join('')||`<p class="sub">Nenhum pagamento de ${m.n} ainda.</p>`}</div>`};
/* A conta de um barbeiro, item por item */
T.dcomb=i=>{const b=br(i),m=cmMes(A.cm);if(FALTAP(-m.d0))return cab(esc(b.c))+meses()+cmFalta(m);const c=cmConta(i,A.cm),L=comL(i,m.d0,m.d1),G={};
 L.forEach(l=>{const k=l.tp+(l.pid||'')+l.tx,g=G[k]||(G[k]={n:l.tp=='serv'?'Serviços':l.tp=='plano'?'Cortes de plano':l.t,tp:l.tp,q:0,base:0,tx:l.tx,val:0});g.q+=l.q;g.base+=l.base;g.val+=l.val});
 const o={serv:0,plano:1,prod:2},g=Object.values(G).sort((a,b)=>o[a.tp]-o[b.tp]||b.val-a.val),pg=cmPagos(m,i).sort((a,b)=>b.d-a.d);
 return cab(esc(b.c))+meses()+`<div class="bigv"><span>${c.falta<0?'Pago a mais':'Falta pagar'}</span><b data-n="${Math.abs(c.falta)}" data-fm="brl">${brl0(Math.abs(c.falta))}</b><p>Comissão de ${m.n}: ${brl(c.tot)}. Já pago: ${brl(c.pg)}</p></div>
 <div class="bb">${c.falta>0?bt('cmPaga:'+i,'Registrar pagamento','pri'):''}${bt('go:dtaxa:'+i,'Porcentagens')}</div>
 <div class="tt"><h2>De onde vem</h2></div><dl class="dds cm-d">${g.map(x=>`<div><dt>${esc(x.n)}<small>${esc(x.q)} × , ${brl(x.base)}, ${pcN(x.tx)}</small></dt><dd>${brl(cent(x.val))}</dd></div>`).join('').replace(/(\d+) × ,/g,(_,q)=>q+(q=='1'?' feito,':' no total,'))||'<div><dt>Nada feito neste mês ainda.</dt><dd></dd></div>'}</dl>
 <div class="tt"><h2>Pagamentos</h2></div><div class="las">${pg.map(linPg).join('')||`<p class="sub">Nenhum pagamento de ${m.n} ainda.</p>`}</div>`};
X.cmPaga=i=>{if(!soDono())return;const k=A.vista=='painel'?0:A.cm,c=cmConta(i,k),b=br(i);if(!(c.falta>0))return avisa('Não há comissão a pagar');A.idn=novoId('cp');
 abre(()=>`<h2>Pagar ${esc(b.c)}</h2><p class="su">Falta ${brl(c.falta)} de ${cmMes(k).n}. Se pagar só uma parte, o resto continua na conta.</p>${inp('cg-v','Quanto você pagou (R$)',`inputmode="decimal" maxlength="18" value="${c.falta.toFixed(2).replace('.',',')}"`)}<div class="dois">${sel('cg-f','Como pagou',fPag())}${sel('cg-d','Que dia',dias())}</div>${inp('cg-o','Anotação, se quiser','maxlength="60"')}${bt(`cmOk:${i}:${k}`,'Registrar pagamento','pri pr')}<p class="su">O aplicativo só anota. O dinheiro você envia pelo seu banco ou entrega em mãos.</p>`)};
X.cmOk=(i,k)=>{if(!soDono()||!$('#cg-v')||CP.some(c=>c.id==A.idn))return;const v=dinheiro(val('cg-v')),c=cmConta(i,+k),f=val('cg-f'),d=+val('cg-d');if(!(v>0))return avisa('Confira o valor');if(v>c.falta)return avisa(`O valor passa do que falta: ${brl(c.falta)}`);if(!FPG[f]||!(d<=0))return avisa('Confira a forma e o dia');
 const n={id:A.idn,b:i,m:cmMes(+k).k,d,val:v,fm:f,obs:val('cg-o').slice(0,60)};CP.push(n);fecha();fez(`Pagou ${brl(v)} de comissão para ${br(i).c}, ${FPG[f]}`,()=>CP.splice(CP.indexOf(n),1))};
X.cmVe=i=>{const c=CP.find(x=>x.id==i);if(!c)return;abre(()=>`<h2>${brl(c.val)}</h2><dl><div><dt>Para</dt><dd>${esc(br(c.b).n)}</dd></div><div><dt>Como pagou</dt><dd>${FPG[c.fm]}</dd></div><div><dt>Dia</dt><dd>${cap(diaL(c.d))}</dd></div>${c.obs?`<div><dt>Anotação</dt><dd>${esc(c.obs)}</dd></div>`:''}</dl>${bt('cmApaga:'+c.id,'Apagar este pagamento')}`)};
X.cmApaga=i=>{const n=CP.findIndex(x=>x.id==i);if(n<0||!soDono())return;const c=CP[n];CP.splice(n,1);fecha();fez(`Apagou o pagamento de ${brl(c.val)} para ${br(c.b).c}`,()=>CP.splice(n,0,c))};
/* Porcentagens: serviços e cada produto */
let TXD=null;const txIni=i=>{const b=br(i);abreF('barbeiros',b);TXD={b:i,com:pcN(b.com).slice(0,-1),cp:Object.fromEntries(PR.map(p=>[p.id,pcN(cpDe(b,p.id)).slice(0,-1)]))}};
const nPc=t=>{t=String(t).trim().replace(',','.');return/^\d+(\.\d+)?$/.test(t)&&+t<=100?+t/100:NaN},ganha=(p,t)=>{const n=nPc(t);return n>=0?'recebe '+brl(cent(p.preco*n)):'confira a porcentagem'};
const cPc=(k,v,n)=>`<span class="cm-i"><input data-tx="${k}" inputmode="decimal" maxlength="5" autocomplete="off" value="${esc(v)}" aria-label="${esc(n)}, porcentagem"><i>%</i></span>`;
/* O que o cliente vê primeiro, porque "Todos de uma vez" vale para ele; o que é só da equipe, embaixo */
const ordC=([t,l])=>t=='Produtos'?0:soCasa(l[0])?2:1;
const corpoTx=i=>{if(TXD?.b!=i)txIni(i);const b=br(i);return`<div class="cm-t"><div class="cm-l"><div><b>Serviços</b><small>Corte, barba e os outros</small></div>${cPc('com',TXD.com,'Serviços')}</div><h2>Produtos</h2><div class="cm-l"><div><b>Todos de uma vez</b><small>Põe a mesma em todos abaixo</small></div>${cPc('todos','','Todos os produtos')}</div>${secP(PR).sort((a,z)=>ordC(a)-ordC(z)).map(([t,l])=>(t!='Produtos'?`<h2>${esc(t)}</h2>`:'')+l.map(p=>`<div class="cm-l"><div><b>${esc(p.n)}</b><small>${brl(p.preco)}, <span data-gx="${p.id}">${ganha(p,TXD.cp[p.id])}</span></small></div>${cPc(p.id,TXD.cp[p.id],p.n)}</div>`).join('')).join('')}<p class="su">Vale daqui para a frente. O que ${esc(b.c)} já fez fica com a porcentagem antiga.</p>${bt('txOk:'+i,'Salvar porcentagens','pri pr')}</div>`};
T.dtaxa=i=>cab('Porcentagens, '+esc(br(i).c))+corpoTx(i);
X.txAbre=i=>{TXD=null;pm(`<h2>Porcentagens, ${esc(br(i).c)}</h2>`+corpoTx(i))};
{const g=X.go;X.go=(t,p)=>{if(t=='dtaxa')TXD=null;if(/^d(com|comb|taxa)$/.test(t)&&A.modo!='dono')return;if(t=='dcom')A.cm=0;g(t,p)}}
document.addEventListener('input',e=>{const k=e.target.dataset?.tx;if(!k||!TXD)return;const v=e.target.value,r=e.target.closest('.cm-t'),poe=(i,t)=>{TXD.cp[i]=t;const s=$(`[data-gx="${i}"]`,r);if(s)s.textContent=ganha(pr(i),t)};
 if(k=='com')TXD.com=v;else if(k=='todos'){if(nPc(v)>=0)PR.filter(p=>!soCasa(p)).forEach(p=>{poe(p.id,v);$(`[data-tx="${p.id}"]`,r).value=v})}else poe(k,v)});
X.txOk=i=>{if(!soDono()||TXD?.b!=i)return;const com=nPc(TXD.com),cp=Object.fromEntries(Object.entries(TXD.cp).map(([k,v])=>[k,nPc(v)]));if(!(com>=0)||Object.values(cp).some(v=>!(v>=0)))return avisa('Use números de 0 a 100');
 const o=soM(br(i),{com,cp}),un=txMuda(i,o);TXD=null;if(A.vista=='painel')pmF();else volta();fez(`Mudou as porcentagens de ${br(i).c}`,un)};
/* Lançar um gasto pelo celular */
X.gasto=()=>{if(A.vista=='painel')return X.pConta();if(A.modo!='dono')return;A.idn=novoId('c');let d='';for(let i=-30;i<=60;i++)d+=`<option value="${i}" ${i?'':'selected'}>${diaT(i)}</option>`;
 folha(()=>`<h2>Lançar gasto</h2>${inp('gs-n','O que é','maxlength="50" placeholder="Ex.: conserto do ar"')}<div class="dois">${inp('gs-v','Valor (R$)','inputmode="decimal" maxlength="18"')}${sel('gs-c','Tipo',['Espaço','Equipe','Estoque','Marketing','Impostos','Outros'].map(x=>`<option>${x}</option>`).join(''))}</div>${sel('gs-d','Vence ou foi pago no dia',d)}${repCampos('gs')}<label class="chk"><input type="checkbox" id="gs-p"><span>Já paguei</span></label>${bt('gastoOk','Lançar gasto','pri')}`)};
X.gastoOk=()=>{if(A.modo!='dono'||!$('#gs-n')||CT.some(c=>c.id==A.idn))return;const n=val('gs-n'),v=dinheiro(val('gs-v')),p=$('#gs-p').checked,d=+val('gs-d');if(!n)return avisa('Escreva o que é');if(!(v>0))return avisa('Confira o valor');if(p&&d>0)return avisa('Se já pagou, o dia não pode ser no futuro');
 const c={id:A.idn,n,v,d,cat:val('gs-c'),pago:p,dp:p?d:null};const[un,t]=ctNova(c,repLe('gs'));if(!p)A.ctT=1;fechaFolha();fez(t,un)};
X.ctTudo=()=>{A.ctT=!A.ctT;desenha()};
/* Painel do computador: a mesma conta, no Financeiro */
const cmCard=()=>card(`Comissões de ${cmMes(0).n}`,BR.map(b=>{const c=cmConta(b.id,0);return`<div class="es">${avB(b.id)}<div><b>${esc(b.c)}</b><small>Comissão ${brl(c.tot)}, pago ${brl(c.pg)}</small></div><strong>${sit(c)}</strong><button class="bt" data-a="txAbre:${b.id}">Porcentagens</button>${c.falta>0?`<button class="bt" data-a="cmPaga:${b.id}">Pagar</button>`:''}</div>`}).join('')+cmPagos(cmMes(0)).sort((a,b)=>b.d-a.d).map(c=>`<div class="es"><time>${dma(c.d)}</time><div><b>Pago a ${esc(br(c.b).c)}</b><small>${FPG[c.fm]}${c.obs?', '+esc(c.obs):''}</small></div><strong>${brl(c.val)}</strong><button class="bt" data-a="cmVe:${c.id}">Ver</button></div>`).join('')+`<p class="tt_">Falta pagar <b>${brl0(cmTudo(0).falta)}</b></p>`,'x2');
{const q=Q.fin;Q.fin=()=>{const h=q(),i=h.lastIndexOf('</div>');return h.slice(0,i)+cmCard()+h.slice(i)}}
}
