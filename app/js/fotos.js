'use strict';
/* Mostrar ou esconder as fotos, uma chave para serviços e outra para produtos. Quem não quer foto fica só com o texto.
   Esconder não apaga: ligou de novo, as fotos voltam como estavam. */
S.verFoto??={s:true,p:true};
const ftPoe=()=>{const h=document.documentElement,l=['s','p'].filter(k=>!S.verFoto[k]);if(l.length)h.dataset.semfoto=l.join(' ');else delete h.dataset.semfoto};
X.verFoto=k=>{const v=S.verFoto[k]=!S.verFoto[k],n=k=='s'?'serviços':'produtos';ftPoe();guardaSc(()=>fez(v?`As fotos dos ${n} voltaram`:`Os ${n} aparecem só com texto`,()=>{S.verFoto[k]=!v;ftPoe();upd()}))};
const ftLiga=(k,c)=>`<button class="${c} ${S.verFoto[k]?'on':''}" data-a="verFoto:${k}" role="switch" aria-checked="${S.verFoto[k]}"><span><b>Mostrar fotos dos ${k=='s'?'serviços':'produtos'}</b><small>${S.verFoto[k]?'Desligue para o cliente ver só o texto.':'O cliente vê só nome e preço. As fotos estão guardadas.'}</small></span><i></i></button>`;
{const d=T.dserv;T.dserv=()=>{let h=d();/* Bebida só a equipe vê, e a chave de Produtos já vale para as categorias do dono */if(SA=='b'||!IT[SA])return h;if(!S.verFoto[SA])h=h.replace(/<p class="si-d">[\s\S]*?<\/p>/,'');return h.replace('<button class="si-n"',ftLiga(SA,'mk-p ft-l')+'<button class="si-n"')};
const e=X.siEd,h=T.dhoje;T.dhoje=()=>S.verFoto.s?h():h().replace(/Faltam? \d+ fotos?\. Troque, ligue ou desligue\./,'Preços, ligar e desligar.');
for(const[q,k]of[['servs','s'],['prods','p']]){const o=Q[q];if(o)Q[q]=()=>o()+`<section class="cd mk-q"><header><h2>Fotos no aplicativo</h2></header>${ftLiga(k,'pe_')}</section>`}}
ftPoe();
