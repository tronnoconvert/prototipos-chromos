'use strict';
/* Escolher dia, barbeiro e hora em uma tela só. Layout escolhido pelo usuário em 28/12/2026.
   Ordem fixa: dia, com quem, que horas e, no fim, a escolha rápida. O que está escolhido fica na cor da marca.
   Sem contagem de vagas nos barbeiros: quem tem menos horário não pode parecer pior (pedido do usuário).
   O preço no horário vem desligado; o dono liga em Serviços. */
const MKP=[['Manhã',0,720],['Tarde',720,1080],['Noite',1080,1500]],vagasT=n=>n?n+(n>1?' vagas':' vaga'):'sem vaga';
const mkFaz=()=>BR.filter(x=>faz(x.id,A.B.svs)),mkN=(d,x)=>livres(x,d,duracao(A.B.svs),A.B.rem,A.B.svs).length;
/* Já abre com o barbeiro de costume; quem é novo começa pelo que tem vaga mais cedo */
function mkBar(){const b=A.B,l=mkFaz(),c=eu(),u=c&&ficha(c.id).bar,du=duracao(b.svs);if(u&&l.some(x=>x.id==u)&&proximo(u,du,b.svs))return u;
 const m=l.map(x=>[x.id,proximo(x.id,du,b.svs)]).filter(x=>x[1]).sort((p,q)=>p[1].d-q[1].d||p[1].t-q[1].t)[0];return m?m[0]:l[0]?.id||'any'}
const mkPreco=(d,t)=>{if(!S.precoHora)return'';const p=precoDe(A.B.svs,d,t,eu(),A.B.rem);return`<small>${p.plano?'no seu plano':(p.val<p.tab?`<s>${brl(p.tab)}</s> `:'')+brl(p.val)}</small>`};
/* Três sugestões: o costume da pessoa, a vaga mais cedo da casa e o horário com desconto */
function mkRap(){const b=A.B,du=duracao(b.svs),r=[],c=eu(),jt=(d,s)=>r.some(q=>q.d==d&&q.t==s.t),pro=(x,f)=>{for(let d=0;d<21;d++){const s=livres(x,d,du,null,b.svs).filter(s=>!jt(d,s)&&f(d,s));if(s.length)return[d,s]}};
 const fixo=b.bar=='any'?null:b.bar;
 if(c&&fixo){const v=ficha(c.id).vis,k={};v.forEach(a=>(k[wd(a.d)]??=[]).push(a.ini));const w=Object.keys(k).sort((p,q)=>k[q].length-k[p].length)[0];
  if(w&&k[w].length>1){const h=k[w].sort((p,q)=>p-q)[k[w].length>>1],q=pro(fixo,(d,s)=>wd(d)==w&&Math.abs(s.t-h)<=90);if(q){const s=q[1].sort((x,y)=>Math.abs(x.t-h)-Math.abs(y.t-h))[0];r.push({n:'De costume',d:q[0],t:s.t,b:fixo,p:`Você costuma vir ${SEM[w]}, perto das ${hh(h)}`})}}}
 const m=pro('any',()=>1);if(m){const s=m[1][0],x=s.bs.includes(fixo)?fixo:s.bs[0];r.push({n:'Mais cedo',d:m[0],t:s.t,b:x,p:`Com ${br(x).c}`+(m[0]==0?`, daqui a ${durT(s.t-AG)}`:'')})}
 const g=pro(fixo||'any',(d,s)=>promoDe(d,s.t));if(g){const s=g[1][0],x=fixo||s.bs[0];r.push({n:'Com desconto',d:g[0],t:s.t,b:x,p:`Com ${br(x).c}, ${pct(promoDe(g[0],s.t).desc)} a menos`})}
 return r}
/* Dias e barbeiros correm para o lado com o dedo, com o mouse ou com as setas. Cinco dias à vista.
   Arrastar só mostra; a escolha muda no toque. O dia tocado vai para o meio. */
const MKU=20,mkLargo=e=>{const f=e.firstElementChild;return f?f.offsetWidth+parseFloat(getComputedStyle(e).columnGap):1};
const mkVai=(e,x,ja)=>e.scrollTo({left:x,behavior:ja||REDUZ?'instant':'smooth'}),mkMeio=(e,o)=>o.offsetLeft-e.offsetLeft-(e.clientWidth-o.offsetWidth)/2;
function mkTitulo(){const e=$('.mk-d'),b=A.B;if(!e||!b)return;const p=Math.round(e.scrollLeft/mkLargo(e))-2,v=b.d>=p&&b.d<p+5,m=e.scrollWidth-e.clientWidth;
 $('.mk-s h2').textContent=v?dt(b.d).getDate()+' de '+dt(b.d).toLocaleDateString('pt-BR',{month:'long'}):`${curtaD(p)} a ${curtaD(p+4)}`;
 const[x,y]=document.querySelectorAll('.mk-s button');x.disabled=e.scrollLeft<4;y.disabled=e.scrollLeft>m-4}
/* Depois de cada desenho: volta para onde a pessoa estava e só então leva o escolhido ao meio */
function mkArruma(){const b=A.B;if(!b)return;for(const[c,k,v]of[['.mk-d','xd',b.d],['.mk-b','xb',b.bar]]){const e=$(c);if(!e||e.dataset.ok)continue;e.dataset.ok=1;const o=e.querySelector('.on'),n=b[k]==null;if(!n)mkVai(e,b[k],1);if(o&&(n||b[k+'v']!==v))mkVai(e,mkMeio(e,o),n);b[k+'v']=v;b[k]=e.scrollLeft}
 mkTitulo()}
X.bJan=n=>{const e=$('.mk-d');if(e)mkVai(e,(Math.round(e.scrollLeft/mkLargo(e))+5*n)*mkLargo(e))};
new MutationObserver(()=>{if($('.mk-d')&&!$('.mk-d').dataset.ok)mkArruma()}).observe($('#tela'),{childList:true,subtree:true});
document.addEventListener('scroll',e=>{const t=e.target,b=A.B;if(!b||!t.matches)return;if(t.matches('.mk-d')){b.xd=t.scrollLeft;mkTitulo()}else if(t.matches('.mk-b'))b.xb=t.scrollLeft},{capture:true,passive:true});
/* No computador, segurar e puxar com o mouse. Quem puxou não escolhe sem querer */
{let e=null,x=0,s=0,mv=false,vel=0,ux=0;
document.addEventListener('pointerdown',v=>{mv=false;e=v.pointerType=='mouse'&&v.button==0?v.target.closest?.('.mk-d,.mk-b'):null;if(e){x=ux=v.clientX;s=e.scrollLeft;vel=0}});
document.addEventListener('pointermove',v=>{if(!e)return;if(!mv&&Math.abs(v.clientX-x)>6){mv=true;e.classList.add('mk-px')}if(mv){vel=v.clientX-ux;ux=v.clientX;e.scrollLeft=s-(v.clientX-x)}});
const fim=()=>{if(!e)return;const t=e;e=null;if(!mv)return;const l=mkLargo(t);mkVai(t,Math.round((t.scrollLeft-vel*6)/l)*l);setTimeout(()=>t.classList.remove('mk-px'),450)};
document.addEventListener('pointerup',fim);document.addEventListener('pointercancel',fim);
document.addEventListener('click',v=>{if(mv&&v.target.closest?.('.mk-d,.mk-b')){v.stopPropagation();v.preventDefault()}mv=false},true);
document.addEventListener('dragstart',v=>{if(v.target.closest?.('.mk-d,.mk-b'))v.preventDefault()})}
/* Total bem discreto na barra: já com promoção, presente ou plano */
const mkTotal=()=>{const b=A.B,p=precoDe(b.svs,b.d,b.ini,eu(),b.rem);return p.plano?'No seu plano':'Total '+brl(p.val)};
function telaHora(){const b=A.B,L=lvB(b.d),du=duracao(b.svs),qs=mkFaz(),rp=b.rem?[]:mkRap(),um=b.bar!='any';
 let h=`<div class="mk"><div class="mk-s"><h2></h2><button data-a="bJan:-1" aria-label="Dias anteriores">${I('back')}</button><button data-a="bJan:1" aria-label="Próximos dias">${I('next')}</button></div>
 <div class="mk-d">${Array.from({length:Math.max(MKU,b.d+2)+3},(_,i)=>{const d=i-2,ab=d>=0&&aberto(d),n=ab?lvB(d).length:0,t=d<0?'passou':!ab?'fecha':!n?'lotado':n<4?'só '+n:'livre';return`<button data-a="bDia:${d}" class="${d==b.d?'on':''} ${!ab?'fe':n?'':'lo'}" ${ab?'':'disabled'} aria-pressed="${d==b.d}" aria-label="${cap(diaL(d))}, ${ab?vagasT(n):t}">${d==0?'hoje':SE3[wd(d)]}<b>${dt(d).getDate()}</b><i>${t}</i></button>`}).join('')}</div>`;
 if(b.rem)h+=`<p class="lemb mk-l">${avB(b.bar,'mi')} ${nomes(b.svs)} com ${br(b.bar).c}</p>`;
 else h+=`<h2>Com quem?</h2><div class="mk-b" style="--n:${qs.length+!um>3?3.5:3}">${(um?[]:[{id:'any',c:'Qualquer um'}]).concat(qs).map(x=>`<button data-a="bBar:${x.id}" class="${b.bar==x.id?'on':''}" aria-pressed="${b.bar==x.id}">${x.id=='any'?`<span class="av ini">${I('users')}</span>`:avB(x.id)}<b>${esc(x.c)}</b></button>`).join('')}</div>`;
 if(L.length)h+=`<h2>Que horas?</h2><div class="mk-h">${MKP.map(([n,a,z])=>`<div><h3>${n}</h3>${L.filter(s=>s.t>=a&&s.t<z).map(s=>`<button data-a="bHora:${s.t}" class="${b.ini==s.t?'on':''}" aria-pressed="${b.ini==s.t}" aria-label="${hh(s.t)} até ${hh(s.t+du)}">${hh(s.t)}${mkPreco(b.d,s.t)}</button>`).join('')||'<p>sem vaga</p>'}</div>`).join('')}</div>`;
 else{const o=b.rem?null:qs.filter(x=>x.id!=b.bar).map(x=>[x,mkN(b.d,x.id)]).filter(x=>x[1]).sort((p,q)=>q[1]-p[1])[0],p=Array.from({length:20},(_,i)=>b.d+1+i).find(d=>lvB(d).length),nm=um?br(b.bar).c:'A casa';
  h+=`<div class="mk-v"><h2>${nm} ${um&&!jornada(b.bar,b.d)?'está de folga':'está sem vaga'} ${b.d<2?diaT(b.d).toLowerCase():(wd(b.d)==6?'no ':'na ')+diaL(b.d).replace(/ de .*/,'')}</h2>${o?bt('bBar:'+o[0].id,`Ver ${o[0].c} nesse dia`,'pri'):''}${p!=null?bt('bDia:'+p,`Próxima vaga: ${diaT(p).toLowerCase()}`):''}${esperando(b.d)?`<p class="okp">${I('check')} Avisamos você se abrir vaga</p>${bt('sairEspera:'+b.d,'Sair da lista')}`:bt('entraEspera:'+b.d,I('bell')+'Avise se alguém desistir')}</div>`}
 if(rp.length)h+=`<button class="mk-a" data-a="bRapA" aria-expanded="${!!b.rap}">${I('clock')}<span><b>Escolha rápida</b><small>${rp.length>1?rp.length+' sugestões prontas':'1 sugestão pronta'}</small></span>${I('down')}</button>${b.rap?`<div class="mk-r">${rp.map(q=>{const on=b.d==q.d&&b.ini==q.t&&b.bar==q.b;return`<button data-a="bRap:${q.d}:${q.t}:${q.b}" class="${on?'on':''}" aria-pressed="${on}"><strong>${hh(q.t)}</strong><span><b>${q.n}, ${diaT(q.d).toLowerCase()}</b><small>${q.p}</small></span>${mkPreco(q.d,q.t)}</button>`}).join('')}</div>`:''}`;
 h+='</div>';
 if(b.ini!=null)h+=`<div class="mk-c" role="status"><div><b>${diaT(b.d)}, ${hh(b.ini)}</b><span>${um?'Com '+br(b.bar).c:'Qualquer barbeiro'}, até ${hh(b.ini+du)}</span><small>${mkTotal()}</small></div><button class="bt" data-a="bSegue">${b.rem?'Remarcar':'Continuar'}</button></div>`;
 return h}
X.bRapA=()=>{A.B.rap=!A.B.rap;desenha();if(A.B.rap)$('#tela').scrollTo({top:$('#tela').scrollHeight,behavior:REDUZ?'auto':'smooth'})};
X.bRap=(d,t,x)=>{Object.assign(A.B,{d:+d,ini:+t,bar:x});desenha()};
X.bSegue=()=>{const b=A.B;if(b.ini==null)return;if(b.rem)return remarca();b.passo=4;desenha('e-dir')};
/* A barra do Continuar nunca cobre a hora escolhida */
{const h=X.bHora;X.bHora=t=>{h(t);const o=$('.mk-h .on'),c=$('.mk-c');if(!o||!c)return;const f=o.getBoundingClientRect().bottom+12-c.getBoundingClientRect().top;if(f>0)$('#tela').scrollBy({top:f,behavior:REDUZ?'auto':'smooth'})}}
/* Opção do dono: preço junto do horário */
S.precoHora??=false;
X.precoHora=()=>{const v=S.precoHora=!S.precoHora;guardaSc(()=>fez(v?'O preço aparece em cada horário':'O preço saiu dos horários',()=>{S.precoHora=!v;upd()}))};
const precoLiga=c=>`<button class="${c} ${S.precoHora?'on':''}" data-a="precoHora" role="switch" aria-checked="${S.precoHora}"><span><b>Mostrar preço nos horários</b><small>O cliente vê o valor ao escolher a hora. Desligado, vê só no resumo.</small></span><i></i></button>`;
{const d=T.dserv;T.dserv=()=>SA=='s'?d().replace('<ul class="si-u">',precoLiga('mk-p')+'<ul class="si-u">'):d();
const q=Q.servs;Q.servs=()=>q()+`<section class="cd mk-q"><header><h2>Tela de marcação</h2></header>${precoLiga('pe_')}</section>`}
