'use strict';
/* Gastos do próprio barbeiro, na tela de comissão dele (pedido do usuário em 01/01/2027): "não é somado nos gastos da barbearia".
   Ficam em S.gb, longe de CT. Não passam por `fez`: o histórico é do dono, e isto é só do barbeiro.
   O dono que também corta não vê esta parte: o gasto dele é o da casa, no Financeiro */
const GBT=['Produtos','Lâminas','Ferramentas','Curso','Transporte','Outros'],GB1=5;
S.gb=REAL?S.gb||[]:[{id:'gb1',b:'rafa',n:'Pomada modeladora',v:48,d:-2,cat:'Produtos'},{id:'gb2',b:'rafa',n:'Cem lâminas',v:32.5,d:-6,cat:'Lâminas'},{id:'gb3',b:'rafa',n:'Óleo da máquina',v:19.9,d:-13,cat:'Ferramentas'}];
const gbPode=()=>A.modo=='barbeiro'&&!(REAL?TR.papel=='dono':FICHA.donoAtende===true&&EUB==BR[0].id);
const gbMeus=()=>S.gb.filter(g=>REAL||g.b==EUB).sort((a,b)=>b.d-a.d),gb30=()=>gbMeus().filter(g=>g.d>=-29&&g.d<=0);
const gbTela=()=>{if(!gbPode())return'';const l=gbMeus(),s=soma(gb30(),g=>g.v),m=comis(EUB,-29,0),p=A.gbT?l:l.slice(0,GB1);
 return`<section class="gb"><div class="tt"><h2>Meus gastos</h2><button class="bt tt-b" data-a="gbNovo">${I('plus')}Lançar</button></div><div class="gb-c"><span>${m<s?'Faltou':'Sobrou'} para você</span><b>${brl(Math.abs(m-s))}</b><p>${brl(m)} de comissão, menos ${brl(s)} de gastos</p></div><p class="su gb-p">Últimos 30 dias. Só você vê, e não entra nas contas da barbearia.</p>${p.map(g=>`<button class="gb-l" data-a="gbVe:${g.id}"><span><b>${esc(g.n)}</b><small>${esc(g.cat)}, ${diaT(g.d).toLowerCase()}</small></span><strong>${brl(g.v)}</strong></button>`).join('')||'<p class="su gb-p">Comprou pomada, lâmina ou máquina para trabalhar? Lance aqui.</p>'}${l.length>GB1?`<div class="pd">${bt('gbTudo',A.gbT?'Mostrar menos':`Ver os ${l.length} gastos`)}</div>`:''}</section>`};
{const h=T.bcom;T.bcom=()=>h().replace('<p class="dica">O barbeiro vê',()=>gbTela()+'<p class="dica">O barbeiro vê')}
X.gbTudo=()=>{A.gbT=!A.gbT;desenha()};
/* Avisa só quem lançou, com Desfazer */
const gbDiz=(t,un)=>{V++;upd();simS(()=>avisa(esc(t),un))};
const gbFolha=g=>{const dd=g&&g.d<-60?[g.d]:[];for(let i=-60;i<=0;i++)dd.push(i);folha(()=>`<h2>${g?'Mudar o gasto':'Lançar meu gasto'}</h2>${inp('gb-n','O que comprou',`maxlength="50" placeholder="Ex.: pomada" value="${esc(g?.n||'')}"`)}<div class="dois">${inp('gb-v','Valor (R$)',`inputmode="decimal" maxlength="18" value="${g?String(g.v.toFixed(2)).replace('.',','):''}"`)}${sel('gb-t','Tipo',GBT.map(x=>`<option ${x==(g?.cat||GBT[0])?'selected':''}>${x}</option>`).join(''))}</div>${sel('gb-d','Dia',dd.map(i=>`<option value="${i}" ${i==(g?.d??0)?'selected':''}>${diaT(i)}</option>`).join(''))}${bt('gbOk'+(g?':'+g.id:''),g?'Salvar':'Lançar gasto','pri')}${g?bt('gbTira:'+g.id,'Apagar este gasto'):''}`)};
X.gbNovo=()=>{if(!gbPode())return;A.idn=novoId('g');gbFolha()};
const gbAcha=i=>gbPode()?gbMeus().find(g=>g.id==i):null;
X.gbVe=i=>{const g=gbAcha(i);if(g)gbFolha(g)};
X.gbOk=i=>{if(typeof i!='string')i='';if(!gbPode()||!$('#gb-n'))return;const g=i?gbAcha(i):null;if(i?!g:S.gb.some(x=>x.id==A.idn))return;const n=val('gb-n'),v=dinheiro(val('gb-v')),d=+val('gb-d'),cat=val('gb-t');if(!n)return avisa('Escreva o que comprou');if(!(v>0))return avisa('Confira o valor');
 if(g){const o={...g};Object.assign(g,{n,v,d,cat});fechaFolha();return gbDiz(`Salvou ${n}: ${brl(v)}`,()=>Object.assign(g,o))}
 const c={id:A.idn,b:EUB,n,v,d,cat};S.gb.push(c);fechaFolha();gbDiz(`Lançou ${n}: ${brl(v)}`,()=>{S.gb=S.gb.filter(x=>x.id!=c.id)})};
X.gbTira=i=>{const g=gbAcha(i);if(!g)return;S.gb=S.gb.filter(x=>x!==g);fechaFolha();gbDiz(`Apagou ${g.n}: ${brl(g.v)}`,()=>S.gb.push(g))};
