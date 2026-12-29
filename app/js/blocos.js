'use strict';
/* BLOCOS: histórico da comissão do barbeiro. Entra depois de comissoes.js e antes de palco.js.
   Cada coluna é um dia e cada bloco é um serviço ou produto; a altura é quanto ele rendeu.
   Passar o dedo escolhe o bloco e mostra o detalhe embaixo. Só entram as linhas do próprio barbeiro (comL). */
{
const EU='rafa';let CB={d:null,f:'',k:''};
const dias=()=>{const o=[];for(let d=0;d>-40&&o.length<12;d--)if(aberto(d))o.unshift(d);return o};
/* A chave junta o dia e a posição: um atendimento pode render serviço e produtos */
const linhasDe=d=>comL(EU,d,d).map((x,i)=>({...x,id:d+'_'+i})).sort((a,b)=>a.min-b.min),passa=x=>!CB.f||(CB.f=='p')==(x.tp=='prod'),doD=()=>linhasDe(CB.d).filter(passa);
const nome=x=>x.cli==null?'Venda avulsa':cl(x.cli).n;
const linha=x=>{const on=CB.k==x.id,p=x.tp=='prod';return`<li><button data-a="cbVe:${x.id}" class="${p?'p':''} ${on?'on':''}" aria-expanded="${on}"><time>${hh(x.min)}</time><span><b>${x.q>1?x.q+' ':''}${esc(x.t)}</b><small>${esc(nome(x))}</small></span><em>+${brl(cent(x.val))}</em></button>${on?`<dl><div><dt>${p?'Valor do produto':x.tp=='plano'?'Valor pelo plano':'Valor do serviço'}</dt><dd>${brl(x.base)}</dd></div><div><dt>Sua parte</dt><dd>${pcN(x.tx)}</dd></div><div><dt>Pagamento</dt><dd>${x.pag?PG[x.pag][0]:'Plano'}</dd></div>${p?'':`<div><dt>Duração</dt><dd>${durT(x.dur)}</dd></div>`}</dl>`:''}</li>`};
const baixo=()=>{const l=doD(),n=l.filter(x=>x.tp!='prod').length,p=soma(l.filter(x=>x.tp=='prod'),x=>x.q);return`<div class="cb-t"><div><h2>${diaT(CB.d)}</h2><p>${CB.f=='p'?'':`${n} ${n==1?'serviço':'serviços'}`}${CB.f?'':', '}${CB.f=='s'?'':`${p} ${p==1?'produto':'produtos'}`}</p></div><b id="cb-v">${brl(cent(soma(l,x=>x.val)))}</b></div><ul class="cb-l">${l.map(linha).join('')||`<li class="cb-n">${CB.f=='p'?'Nenhum produto vendido neste dia.':'Nada feito neste dia ainda.'}</li>`}</ul>`};
window.cbTela=()=>{const D=dias();if(!D.includes(CB.d))CB.d=[...D].reverse().find(d=>linhasDe(d).length)??0;const T=D.map(linhasDe),mx=Math.max(1,...T.map(l=>soma(l,x=>x.val)));let n=0;
 return`<div class="esb cb-f" role="group" aria-label="Mostrar">${[['','Tudo'],['s','Serviços'],['p','Produtos']].map(([k,t])=>`<button data-a="cbFil:${k}" class="${CB.f==k?'on':''}" aria-pressed="${CB.f==k}">${t}</button>`).join('')}</div><div class="cbl">${D.map((d,i)=>`<div data-cd="${d}" class="${d==CB.d?'on':''}">${T[i].map(x=>`<i data-ck="${x.id}" class="${x.tp=='prod'?'p':''} ${passa(x)?'':'sai'} ${CB.k==x.id?'eu':''}" style="height:${Math.max(4,x.val/mx*200-3).toFixed(1)}px;--a:${n++*8}ms"></i>`).join('')}<button data-a="cbDia:${d}" aria-label="${diaL(d)}, ${brl(cent(soma(T[i],x=>x.val)))}">${dt(d).getDate()}</button></div>`).join('')}</div><div id="cb-b">${baixo()}</div>`};
/* Atualiza sem redesenhar a tela, para os blocos não caírem de novo a cada toque */
const mostra=()=>{const g=$('#tela .cbl');if(!g)return;$$('[data-cd]',g).forEach(e=>e.classList.toggle('on',+e.dataset.cd==CB.d));$$('i',g).forEach(e=>e.classList.toggle('eu',e.dataset.ck==CB.k));$('#cb-b').innerHTML=baixo()};
X.cbDia=d=>{CB.d=+d;CB.k='';mostra()};
X.cbVe=k=>{CB.k=CB.k==k?'':k;mostra();$(`#cb-b [data-a="cbVe:${k}"]`)?.focus({preventScroll:true})};
X.cbFil=f=>{CB.f=typeof f=='string'?f:'';CB.k='';const L=Object.fromEntries(dias().flatMap(linhasDe).map(x=>[x.id,passa(x)]));$$('#tela .cbl i').forEach(e=>e.classList.toggle('sai',!L[e.dataset.ck]));$$('#tela .cb-f button').forEach(b=>{const on=b.dataset.a=='cbFil:'+CB.f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});mostra()};
let pega=0;const em=e=>{const o=document.elementFromPoint(e.clientX,e.clientY),c=o?.closest('[data-cd]');if(!c)return;const y=i=>{const r=i.getBoundingClientRect();return Math.abs(r.y+r.height/2-e.clientY)},k=$$('i:not(.sai)',c).sort((a,b)=>y(a)-y(b))[0]?.dataset.ck||'',d=+c.dataset.cd;if(d==CB.d&&(!k||k==CB.k))return;CB.d=d;CB.k=k;navigator.vibrate?.(8);mostra()};
document.addEventListener('pointerdown',e=>{if(!e.target.closest?.('.cbl')||e.target.closest('button'))return;pega=1;em(e)});
document.addEventListener('pointermove',e=>{if(pega)em(e)});for(const n of['pointerup','pointercancel'])document.addEventListener(n,()=>{pega=0});
}
