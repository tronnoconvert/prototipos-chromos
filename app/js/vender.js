'use strict';
/* VENDER: o botão Vender abre a página de produtos com fotos, e a venda acontece ali. Entra depois de relogio.js e antes de palco.js.
   Bebidas em cima, produtos embaixo, tudo na mesma conta. Tocar na foto soma um. Embaixo fica o total e o botão Receber, que pergunta a forma de pagamento. */
{
let VD={it:{},tp:''};
const itens=()=>Object.entries(VD.it).filter(([,q])=>q>0),total=()=>soma(itens(),([i,q])=>pr(i).preco*q),qtd=()=>soma(itens(),([,q])=>q);
T.vender=()=>{const l=PR.filter(p=>p.on),n=qtd();
 /* Sem produto, a tela diz o que fazer em vez de pedir um toque numa foto que não existe */
 if(!l.length)return cab('Vender')+`<div class="vd-0"><b>Nenhum produto à venda</b><p>${A.modo=='dono'?'Cadastre o primeiro: nome, preço e quantos você tem.':'Peça ao dono para cadastrar os produtos.'}</p>${A.modo=='dono'?bt('cProd','Cadastrar produto','pri'):''}</div>`;
 return cab('Vender')+`<p class="sub">Toque na foto para somar.</p>${[['Bebidas e petiscos',l.filter(soCasa)],['Produtos',l.filter(p=>!soCasa(p))]].filter(([,g])=>g.length).map(([t,g],_,a)=>`${a.length>1||g.some(soCasa)?`<h2 class="vd-h">${t}</h2>`:''}<div class="pg vd-g">${g.map(p=>{const q=VD.it[p.id]||0,fim=p.est-q<=0;return`<div class="vd ${q?'on':''} ${p.est?'':'fim'}"><button class="vd-f" data-a="vdMais:${p.id}" ${fim?'disabled':''} aria-label="Somar ${esc(p.n)}, ${brl(p.preco)}"><span class="pal">${arte(p)}</span>${q?`<i>${q}</i>`:''}</button><b>${esc(p.n)}</b><div class="vd-l"><span>${brl(p.preco)}</span>${q?`<button class="vd-m" data-a="vdMenos:${p.id}" aria-label="Tirar um ${esc(p.n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button>`:`<small>${p.est?p.est+' no estoque':'Esgotado'}</small>`}</div></div>`}).join('')}</div>`).join('')}${n?`<div class="vd-b"><div><b>${brl(total())}</b><span>${n} ${n==1?'item':'itens'}</span></div>${bt('vdRecebe','Receber','pri')}</div>`:''}`};
X.venda=()=>{fechaCheia();VD={it:{}};go('vender')};
X.vdMais=i=>{const p=pr(i),q=VD.it[i]||0;if(q>=p.est)return avisa(`Só há ${p.est} no estoque`);VD.it[i]=q+1;desenha()};
X.vdMenos=i=>{VD.it[i]=Math.max(0,(VD.it[i]||0)-1);desenha()};
X.vdRecebe=()=>{if(!qtd())return;folha(()=>`<h2>Como foi o pagamento?</h2><p class="su">${itens().map(([i,q])=>`${q} ${esc(pr(i).n)}`).join(', ')}</p><b class="dg gr">${brl(total())}</b><div class="pgs">${pagC().map(([k,v])=>`<button data-a="vdPaga:${k}">${I({pix:'phone',debito:'card',credito:'card',dinheiro:'cash'}[k])}${v[0]}</button>`).join('')}</div>`)};
X.vdPaga=k=>{const it=itens();if(!it.length||!PG[k])return;const f=it.find(([i,q])=>pr(i).est<q);if(f)return avisa(`Só há ${pr(f[0]).est} de ${pr(f[0]).n} no estoque`);
 const t=total(),v={id:novoId('v'),d:0,min:AG,cli:null,itens:it.map(([i,q])=>[i,q,pr(i).preco]),pag:k,bar:A.modo=='barbeiro'?EUB:null};
 VENDAS.push(v);it.forEach(([i,q])=>pr(i).est-=q);VD={it:{}};fechaFolha();A.pilha=[{t:raiz()}];desenha('e-esq');
 fez(`Vendeu ${it.map(([i,q])=>`${q} ${pr(i).n}`).join(', ')}: ${brl(t)}`,()=>{VENDAS.splice(VENDAS.indexOf(v),1);it.forEach(([i,q])=>pr(i).est+=q)})};
}
