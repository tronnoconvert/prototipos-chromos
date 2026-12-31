'use strict';
/* Escolher dia, barbeiro e hora em uma tela só. Layout escolhido pelo usuário em 28/12/2026.
   Ordem fixa: dia, com quem, que horas e, no fim, a escolha rápida. O que está escolhido fica na cor da marca.
   Sem contagem de vagas nos barbeiros: quem tem menos horário não pode parecer pior (pedido do usuário).
   O preço não aparece no horário, só no resumo (regra do dono do produto, 29/12/2026). */
const MKP=[['Manhã',0,720],['Tarde',720,1080],['Noite',1080,1500]];
const mkFaz=()=>BR.filter(x=>faz(x.id,A.B.svs)),mkN=(d,x)=>livres(x,d,duracao(A.B.svs),A.B.rem,A.B.svs).length;
/* Já abre com o barbeiro de costume; quem é novo começa pelo que tem vaga mais cedo */
function mkBar(){const b=A.B,l=naOrdem(mkFaz()),c=eu(),u=c&&ficha(c.id).bar,du=duracao(b.svs);if(u&&l.some(x=>x.id==u)&&proximo(u,du,b.svs))return u;
 const m=l.map(x=>[x.id,proximo(x.id,du,b.svs)]).filter(x=>x[1]).sort((p,q)=>p[1].d-q[1].d||p[1].t-q[1].t)[0];return m?m[0]:l[0]?.id||UM}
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
const mkTotal=()=>{const b=A.B,p=precoDe(b.svs,b.d,b.ini,eu(),b.rem,b.para||b.rem&&ag(b.rem)?.para);return p.plano?'No seu plano':'Total '+brl(p.val)};
function telaHora(){const b=A.B,L=lvB(b.d),du=duracao(b.svs),qs=mkFaz(),rp=b.rem?[]:mkRap(),um=b.bar!='any';
 let h=`<div class="mk"><div class="mk-s"><h2></h2><button data-a="bJan:-1" aria-label="Dias anteriores">${I('back')}</button><button data-a="bJan:1" aria-label="Próximos dias">${I('next')}</button></div>
 <div class="mk-d">${Array.from({length:Math.max(MKU,b.d+2)+3},(_,i)=>{const d=i-2,ab=d>=0&&aberto(d),fr=d>=0&&ferSem(d),n=ab?lvB(d).length:0,t=d<0?'passou':fr?ferDia(d):!ab?'fecha':!n?'lotado':n<4?'poucos':'livre';return`<button data-a="bDia:${d}" class="${d==b.d?'on':''} ${!ab?'fe':n?'':'lo'}" ${ab||fr?'':'disabled'} aria-pressed="${d==b.d}" aria-label="${cap(diaL(d))}, ${t=='poucos'?'poucos horários':fr?esc(fr)+', a barbearia ainda vai confirmar se abre':t}">${d==0?'hoje':SE3[wd(d)]}<b>${dt(d).getDate()}</b><i>${t}</i></button>`}).join('')}</div>`;
 if(b.rem)h+=`<p class="lemb mk-l">${avB(b.bar,'mi')} ${esc(nomes(b.svs))} com ${esc(br(b.bar).c)}</p>`;
 else h+=`<h2>Com quem?</h2><div class="mk-b" style="--n:${qs.length+!um>3?3.5:3}">${(um?[]:[{id:'any',c:'Qualquer um'}]).concat(qs).map(x=>`<button data-a="bBar:${x.id}" class="${b.bar==x.id?'on':''}" aria-pressed="${b.bar==x.id}">${x.id=='any'?`<span class="av ini">${I('users')}</span>`:avB(x.id)}<b>${esc(x.c)}</b></button>`).join('')}</div>`;
 if(L.length)h+=`<h2>Que horas?</h2><div class="mk-h">${MKP.map(([n,a,z])=>`<div><h3>${n}</h3>${L.filter(s=>s.t>=a&&s.t<z).map(s=>`<button data-a="bHora:${esc(s.t)}" class="${esc(b.ini==s.t?'on':'')}" aria-pressed="${esc(b.ini==s.t)}" aria-label="${hh(s.t)} até ${hh(s.t+du)}">${hh(s.t)}</button>`).join('')||espSem(b.d,a,z)}</div>`).join('')}</div>${esperando(b.d)?`<div class="esp-d"><p class="okp">${I('check')} Você está na lista de espera</p>${espLin(espDe(b.d))}</div>`:''}${espHs(b.d).length?`<button class="mk-q" data-a="esperaA:${b.d}:hora">Quer uma hora que já está ocupada? <u>Entre na lista de espera</u></button>`:''}`;
 else{/* Quem aparece segue a ordem do dono, não quem tem mais horário livre */const o=b.rem?null:naOrdem(qs).filter(x=>x.id!=b.bar&&mkN(b.d,x.id)).map(x=>[x])[0],p=Array.from({length:20},(_,i)=>b.d+1+i).find(d=>lvB(d).length),nm=um?br(b.bar).c:'A casa';
  if(ferSem(b.d))h+=`<div class="mk-v">${ferTxt(b.d)}${p!=null?bt('bDia:'+p,`Próxima vaga: ${diaT(p).toLowerCase()}`,'pri'):''}</div>`;
  else h+=`<div class="mk-v"><h2>${esc(nm)} ${um&&!jornada(b.bar,b.d)?'está de folga':'está sem vaga'} ${b.d<2?diaT(b.d).toLowerCase():(wd(b.d)==6?'no ':'na ')+diaL(b.d).replace(/ de .*/,'')}</h2>${o?bt('bBar:'+o[0].id,`Ver ${esc(o[0].c)} nesse dia`,'pri'):''}${p!=null?bt('bDia:'+p,`Próxima vaga: ${diaT(p).toLowerCase()}`):''}${espBloco(b.d)}</div>`}
 if(rp.length)h+=`<button class="mk-a" data-a="bRapA" aria-expanded="${!!b.rap}">${I('clock')}<span><b>Escolha rápida</b><small>${rp.length>1?rp.length+' sugestões prontas':'1 sugestão pronta'}</small></span>${I('down')}</button>${b.rap?`<div class="mk-r">${rp.map(q=>{const on=b.d==q.d&&b.ini==q.t&&b.bar==q.b;return`<button data-a="bRap:${q.d}:${esc(q.t)}:${q.b}" class="${on?'on':''}" aria-pressed="${on}"><strong>${hh(q.t)}</strong><span><b>${esc(q.n)}, ${diaT(q.d).toLowerCase()}</b><small>${esc(q.p)}</small></span></button>`}).join('')}</div>`:''}`;
 h+='</div>';
 if(b.ini!=null)h+=`<div class="mk-c" role="status"><div><b>${diaT(b.d)}, ${hh(b.ini)}</b><span>${esc(um?'Com '+br(b.bar).c:'Qualquer barbeiro')}, até ${hh(b.ini+du)}</span><small>${mkTotal()}</small></div><button class="bt" data-a="bSegue">${b.rem?'Remarcar':'Continuar'}</button></div>`;
 return h}
X.bRapA=()=>{A.B.rap=!A.B.rap;desenha();if(A.B.rap)$('#tela').scrollTo({top:$('#tela').scrollHeight,behavior:REDUZ?'auto':'smooth'})};
X.bRap=(d,t,x)=>{Object.assign(A.B,{d:+d,ini:+t,bar:x});desenha()};
X.bSegue=()=>{const b=A.B;if(b.ini==null)return;if(b.rem)return remarca();b.passo=4;desenha('e-dir')};
/* A barra do Continuar nunca cobre a hora escolhida */
{const h=X.bHora;X.bHora=t=>{h(t);const o=$('.mk-h .on'),c=$('.mk-c');if(!o||!c)return;const f=o.getBoundingClientRect().bottom+12-c.getBoundingClientRect().top;if(f>0)$('#tela').scrollBy({top:f,behavior:REDUZ?'auto':'smooth'})}}

/* ---------- Lista de espera ----------
   Um pedido é um dia, com hora certa (`de` igual a `ate`), faixa em que o atendimento pode começar, ou nenhuma das duas. Nada é marcado sem o sim da pessoa */
let ESP=null;
const espDe=d=>S.eu==null?[]:S.espera.filter(e=>e.cli===S.eu&&(d==null||e.d==d)),esperando=d=>espDe(d).length>0;
const espT=e=>e.de==null?'qualquer hora':e.de==e.ate?'às '+hh(e.de):e.ate>=1439?`das ${hh(e.de)} em diante`:`entre ${hh(e.de)} e ${hh(e.ate)}`;
const espL=e=>e.lugar>0?`Você é a ${e.lugar}ª pessoa`:'';
/* As horas em que a casa atende naquele dia e que ainda não passaram */
const espHs=d=>{const b=A.B,sv=b?.svs.length?b.svs:null,n=sv?duracao(sv):15,l=BR.filter(x=>(!b||b.bar=='any'||b.bar==x.id)&&(!sv||faz(x.id,sv))).map(x=>[jornada(x.id,d),x.alm]).filter(x=>x[0]),r=[];
 for(let t=0;t<1440;t+=15)if((d>0||t>=AG+10)&&l.some(([j,al])=>t>=j[0]&&t+n<=j[1]&&(al==null||t>=al+60||t+n<=al)))r.push(t);return r};
/* Período sem vaga: o mesmo texto, e o toque abre a lista já com a faixa dele */
const espSem=(d,a,z)=>{const l=espHs(d).filter(t=>t>=a&&t<z);return l.length?`<button class="mk-sv" data-a="esperaA:${d}:${l[0]}:${l.at(-1)}" aria-label="Sem vaga. Entrar na lista de espera entre ${hh(l[0])} e ${hh(l.at(-1))}">sem vaga</button>`:'<p>sem vaga</p>'};
/* O serviço, e para quem é quando não é para a própria pessoa */
const espQ=e=>[e.svs?.length?nomes(e.svs):'',e.para?'para '+e.para:''].filter(Boolean).join(', ');
const espLin=l=>l.map(e=>`<div class="esp-l"><p><b>${cap(espT(e))}</b> <small>${esc([espQ(e),e.bar=='any'?'Qualquer barbeiro':'Com '+br(e.bar).c,espL(e)].filter(Boolean).join('. '))}</small></p>${bt('sairEspera:'+e.id,'Sair da lista')}</div>`).join('');
const espBloco=d=>{const l=espDe(d),tem=espHs(d).length;return l.length?`<p class="okp">${I('check')} Avisamos você se abrir vaga</p>${espLin(l)}${tem?bt('esperaA:'+d,'Esperar outra hora'):''}`:tem?bt('esperaA:'+d,I('bell')+'Avise se alguém desistir'):''};
const espFolha=()=>{const h=ESP,b=A.B,l=espHs(h.d),op=v=>l.map(t=>`<option value="${t}" ${t==v?'selected':''}>${hh(t)}</option>`).join(''),ja=espDe(h.d);
 return`<h2>Lista de espera</h2><p class="su">${esc([diaT(h.d),b?.svs.length?nomes(b.svs):'',!b||b.bar=='any'?'qualquer barbeiro':'com '+br(b.bar).c].filter(Boolean).join(', '))}</p>${ja.length?espLin(ja):''}
 <div class="esp-m" role="group" aria-label="Que hora serve?">${[['dia','Qualquer hora'],['hora','Hora certa'],['faixa','Entre horas']].map(([k,n])=>`<button data-a="espM:${k}" class="${h.m==k?'on':''}" aria-pressed="${h.m==k}">${n}</button>`).join('')}</div>
 ${h.m=='hora'?`<div class="esp-c">${sel('es-h','Que horas?',op(h.h))}</div>`:h.m=='faixa'?`<div class="dois esp-c">${sel('es-d','Pode começar das',op(h.de))}${sel('es-t','Até as',op(h.ate))}</div>`:''}
 <p class="erro" role="alert">${esc(h.er||'')}</p><p>Se abrir vaga, avisamos uma pessoa por vez, por ordem de chegada. Nada é marcado sem você dizer que sim.</p>${espTel()}${bt('espOk','Entrar na lista','pri')}${espSemTel()?bt('provaZap','Confirmar o telefone'):''}`};
/* Sem o telefone confirmado, o aviso só aparece aqui, e o servidor espera menos */
const espSemTel=()=>REAL&&S.eu!=null&&!eu().telOk,espTel=()=>espSemTel()?`<p class="su">Seu telefone não está confirmado: o aviso aparece só aqui, e a vaga espera 5 minutos. Confirme para receber no WhatsApp, com mais tempo.</p>`:'';
X.esperaA=(d,a,z)=>{const l=espHs(+d);if(!l.length)return avisa('Esse dia não tem mais horário');const f=typeof a=='string'&&typeof z=='string',/* Já escolhida: uma hora ocupada, de preferência à tarde */oc=l.filter(t=>t%30==0&&!(A.B&&lvB(+d).some(s=>s.t==t))),m=oc.find(t=>t>=900)??oc[0]??l.find(t=>t>=900)??l[0];ESP={d:+d,m:f?'faixa':a=='hora'?'hora':'dia',h:f?+a:m,de:f?+a:l[0],ate:f?+z:l.at(-1),er:''};folha(espFolha)};
/* O foco segue no botão tocado depois de redesenhar */
X.espM=k=>{ESP.m=k;ESP.er='';$('#folha .fo-c').innerHTML=espFolha();$(`#folha [data-a="espM:${CSS.escape(k)}"]`)?.focus({preventScroll:true})};
document.addEventListener('change',e=>{const k={'es-h':'h','es-d':'de','es-t':'ate'}[e.target.id];if(k&&ESP)ESP[k]=+e.target.value});
X.espOk=()=>{const h=ESP;if(!h)return;if(h.m=='faixa'&&h.de>h.ate){h.er='O começo precisa ser antes do fim.';$('#folha [role=alert]').textContent=h.er;return}ESP=null;fechaFolha();espEntra(h.d,h.m=='hora'?{de:h.h,ate:h.h}:h.m=='faixa'?{de:h.de,ate:h.ate}:{})};
const espEntra=(d,h)=>pedeCPF(()=>{const b=A.B,e={id:novoId('e'),cli:S.eu,d,bar:b?.bar||UM,...(b?.svs.length?{svs:[...b.svs]}:{}),...h,...(b?.para?{para:b.para}:{})};
 if(!REAL&&espDe(d).some(x=>espT(x)==espT(e)&&x.bar==e.bar))return avisa('Você já está nesta lista de espera.');
 /* Como o servidor: já há hora livre que serve, diz qual e não entra */
 const v=!REAL&&b?.svs.length&&lvB(d).find(s=>e.de==null||s.t>=e.de&&s.t<=e.ate);if(v)return avisa(`Tem horário livre ${diaT(d).toLowerCase()} às ${hh(v.t)}. É só marcar.`);
 S.espera.push(e);const ok=()=>{upd();const x=S.espera.find(x=>x.id==e.id),l=x&&espL(x);avisa('Pronto. Se abrir vaga, avisamos você.'+(l?` ${l}.`:''))};if(REAL)return void soDepois('espera',e.id,ok);
 e.lugar=1+S.espera.filter(x=>x!=e&&x.d==d&&(x.bar=='any'||e.bar=='any'||x.bar==e.bar)).length;eco(`${pnome(eu())} entrou na lista de espera de ${diaT(d).toLowerCase()}, ${espT(e)}`,'clock');ok()});
X.entraEspera=d=>espEntra(+d,{});
/* Pelo pedido ou pelo dia */
X.sairEspera=i=>{const e=espDe().find(e=>e.id==i)||espDe().find(e=>e.d==i);if(!e)return;const ok=()=>{upd();avisa('Você saiu da lista')};if(A.folha)fechaFolha();S.espera=S.espera.filter(x=>x!=e);if(REAL)return void soDepois('espera',e.id,ok);ok()};
/* Protótipo: abriu lugar, chama a primeira pessoa que cabe nele. No real quem chama é o servidor, com prazo e fila */
function vagou(d,b,menos){if(REAL)return;const na=(e,t)=>e.de==null||t>=e.de&&t<=e.ate;for(const e of S.espera){if(e.d!=d||e.cli==menos||e.vaga||e.marcou||e.bar!='any'&&e.bar!=b||e.svs&&!faz(b,e.svs))continue;const h=livres(b,d,e.svs?duracao(e.svs):30,null,e.svs).find(s=>na(e,s.t));if(!h)continue;
 e.id??=novoId('e');e.av=1;e.vaga={ini:h.t,bar:b};if(e.cli===S.eu)notifica({ic:'clock',t:`<b>Abriu ${diaT(d).toLowerCase()} às ${hh(h.t)}</b> com ${esc(br(b).c)}. Você quer?`,ac:'esp:'+e.id});eco(`Vaga aberta: ${pnome(cl(e.cli))} recebeu o aviso da lista de espera`,'clock');return}}
/* Abriu uma vaga. Se o aviso some com a folha aberta (respondido por outro aparelho, pelo WhatsApp, ou o prazo passou), a tela não conclui nada sozinha: pergunta ao servidor o que houve */
let EV=null,espIndo=false;
/* Resposta a uma vaga que ficou sem retorno: guardada por aviso, para fechar, reabrir ou recarregar não trazer a pergunta de volta */
const KW='cq-w',espEu=()=>NET.b+':'+eu()?.uid,espLe=()=>{try{const g=JSON.parse(localStorage.getItem(KW)||'null');return g?.q===espEu()?Object.fromEntries(Object.entries(g.l||{}).filter(([,x])=>Date.now()-x.em<864e5)):{}}catch{return{}}},
 espPoe=(av,x)=>{if(!REAL||!av)return;try{const l=espLe();if(x)l[av]={...x,em:Date.now()};else delete l[av];Object.keys(l).length?localStorage.setItem(KW,JSON.stringify({q:espEu(),l})):localStorage.removeItem(KW)}catch{}},
 espVolta=(av,x)=>({i:x.i,av,duv:1,ab:0,nq:x.nq,...(x.rit?{rit:1}:{}),r:{rede:1}}),espEmDuv=()=>!!EV?.duv&&(!EV.r||!!EV.r.rede);
window.RETOMAV=()=>{const m=Object.entries(espLe()).sort((a,z)=>z[1].em-a[1].em)[0];if(!m||EV)return;EV=espVolta(...m);if(!A.folha&&!A.cheia)folha(espV);espHouve()};
const espV=()=>{const h=EV,e=espDe().find(e=>e.id==h.i),v=e?.vaga;if(v&&!h.av)h.av=v.id;
 if(!h.duv&&v&&v.id==h.av){if(h.q)return`<h2>Só pra não errar</h2><p>${esc(h.q.texto.replace(/^Só pra não errar: (.)/,(_,c)=>c.toUpperCase()))}</p>${h.q.opcoes.map((o,n)=>bt(`espDiz:${e.id}:1:${n}`,esc(o.t))).join('')}`;
  return`<h2>Abriu um horário</h2><p class="su">${esc([e.svs?.length?nomes(e.svs):'',`${diaT(e.d).toLowerCase()} às ${hh(v.ini)}`,'com '+br(v.bar).c,e.para?'para '+e.para:''].filter(Boolean).join(', '))}</p><p>A vaga não fica guardada: quem marcar primeiro leva.${espSemTel()?' Depois de 5 minutos, avisamos a próxima pessoa.':''} Você quer?</p><div class="dois">${bt(`espDiz:${e.id}:0`,'Não quero')}${bt(`espDiz:${e.id}:1`,'Quero','pri')}</div>`}
 const r=REAL?h.r:{fez:'nao',texto:e?'Você continua na lista. Se abrir outra vaga, avisamos.':'Esse pedido saiu da lista de espera.'};
 if(!r){espHouve();return`<h2>Conferindo</h2><p role="status">Vendo se o horário ficou marcado.</p>`}
 if(r.rede)return`<h2>Ainda não sabemos</h2><p role="status">${h.nq?'Não deu para conferir a sua resposta.':'Não deu para conferir se o horário ficou marcado.'} Estamos tentando de novo.</p>${bt('espDenovo','Tentar agora','pri')}`;
 if(r.fez=='marcou')return`<h2>Horário marcado</h2><p>${esc(r.texto)}</p>${r.ag&&ag(r.ag.id)?bt('espAg:'+r.ag.id,'Ver o horário','pri'):bt('fechaFolha','Entendi','pri')}`;
 return`<h2>${r.fez=='aberto'?'A vaga ainda espera você':r.fez=='cancelado'?'Horário cancelado':'Esse aviso já passou'}</h2><p>${esc(r.texto)}</p>${r.fez=='aberto'?bt('espDenovo','Ver a vaga','pri'):bt('fechaFolha','Entendi','pri')}`};
async function espHouve(){const h=EV;if(!h||h.indo)return;h.indo=1;let r;const vista=()=>A.folha===espV,aqui=()=>EV===h&&(vista()||h.duv);
 try{r=await NET.chama('esperaVe',h.av?{aviso:h.av}:{pedido:String(h.i)});await TR.puxa()}catch{if(!r)r={rede:1}}
 /* A resposta desta pessoa pode ainda estar a caminho: "aberta" só vale quando ela já não está e a segunda conferência diz o mesmo */
 if(h.duv&&r.fez=='aberto'&&(h.env||!h.ab)){h.ab=!h.env;r={rede:1}}
 h.indo=0;if(!r.rede)espPoe(h.av);if(!aqui())return;h.r=r;/* Fechou a folha antes da resposta: o que ficou aparece assim mesmo */if(vista())blR();else if(!r.rede){EV=null;upd();return avisa(esc(r.texto||''))}if(r.rede)setTimeout(()=>{if(aqui()&&h.r===r)espHouve()},4000)}
X.espDenovo=()=>{const h=EV;if(!h)return;if(h.r?.fez=='aberto'){if(h.rit)return X.ritmoV(h.i);h.duv=h.ab=h.nq=0;h.q=null}h.r=null;blR()};
/* Sem resposta do servidor não se sabe se gravou: a folha sai da pergunta na hora e confere até saber */
const espDuv=(h,quer)=>{h.duv=1;h.ab=0;h.nq=!quer;h.r={rede:1};espPoe(h.av,{i:h.i,nq:h.nq,rit:h.rit});if(EV===h&&A.folha!==espV&&!A.folha)folha(espV);if(EV===h&&A.folha===espV)blR();else avisa('Ainda não sabemos se a sua resposta foi guardada. Estamos conferindo.');if(EV===h)espHouve()};
X.espAg=i=>{fechaFolha();A.B=null;A.pilha=[{t:'inicio'}];go('ok',i,'e-fade')};
X.esperaV=i=>{const v=espDe().find(e=>e.id==i)?.vaga,m=EV?.i==i&&(EV.duv||EV.env)&&(!v||!EV.av||v.id==EV.av);if(!m){const g=Object.entries(espLe()).find(([k,x])=>v?k==v.id:x.i==i);EV=g?espVolta(...g):{i}}folha(espV);if(espEmDuv())espHouve()};
X.espDiz=async(i,q,n)=>{const h=EV??={i},e=espDe().find(e=>e.id==i),v=e?.vaga,quer=q=='1'&&h.q?.opcoes[n]?.k!='nao';if(!v||espIndo||h.av&&v.id!=h.av)return;h.av=v.id;
 if(!REAL){fechaFolha();delete e.vaga;e.av=0;if(!quer){avisa('Tudo bem, não marquei nada. Você continua na lista.');return upd()}if(!e.svs?.length)return X.vaga(e.d,v.bar);iniciaB({d:e.d,bar:v.bar,svs:[...e.svs],ini:v.ini,para:e.para||null,passo:4});return go('agendar')}
 espIndo=true;h.env=1;espPoe(v.id,{i,nq:!quer});const lento=setTimeout(()=>{if(A.folha===espV)espDuv(h,quer)},2000),bs=$$('#folha [data-a^="espDiz:"]'),o=h.q?.opcoes[n];for(const x of bs)x.disabled=true;let r;
 try{r=await NET.chama('esperaResponde',{aviso:v.id,quer,...(o?{escolha:o.k,sinal:h.q.sinal}:{})})}catch(x){clearTimeout(lento);espIndo=false;h.env=0;if(!x.cod||x.cod>=500){if(!h.duv)espDuv(h,quer);return}h.duv=0;espPoe(v.id);for(const y of bs)y.disabled=false;blR();return avisa(esc(x.message))}
 clearTimeout(lento);espIndo=false;h.env=h.duv=0;espPoe(v.id);/* Já tem horário no dia, ou o pedido mudou: nada foi gravado, falta escolher */if(r.fez=='pergunta'&&Array.isArray(r.opcoes)&&EV===h&&A.folha===espV){h.q={texto:String(r.texto||''),opcoes:r.opcoes,sinal:r.sinal};return blR()}
 const d=e.d;if(A.folha===espV)fechaFolha();await TR.puxa();const a=r.fez=='marcou'&&ag(r.ag?.id);if(a)return X.espAg(a.id);if(r.fez=='falta')X.vaga(d,v.bar);else upd();avisa(esc(r.texto||''))};
/* Marcou outro horário do mesmo serviço nesse dia: a espera para até a pessoa dizer */
X.esperaC=i=>folha(()=>{const e=espDe().find(e=>e.id==i),a=e&&ag(e.marcou);if(!e?.marcou)return`<h2>Lista de espera</h2><p>${e?'Você continua na lista.':'Você não está mais nessa lista.'}</p>${bt('fechaFolha','Entendi','pri')}`;
 return`<h2>Quer continuar na lista de espera?</h2><p class="su">${esc(`${diaT(e.d)}, ${espT(e)}`)}</p><p>${a?`Você marcou às ${hh(a.ini)} nesse dia.`:'Você marcou outro horário nesse dia.'} Se abrir a hora que você esperava, ainda quer o aviso?</p><div class="dois">${bt('sairEspera:'+e.id,'Sair da lista')}${bt('espSegue:'+e.id,'Continuar','pri')}</div>`});
X.espSegue=i=>{const e=espDe().find(e=>e.id==i);fechaFolha();if(!e?.marcou)return;const ok=()=>{upd();avisa('Certo. Você continua na lista.')};if(REAL){e.segue=true;return void soDepois('espera',e.id,ok)}delete e.marcou;ok()};
async function espMarcou(a){if(REAL){if(!esperando(a.d))return;await TR.puxa()}
 else for(const e of espDe(a.d))if(!e.svs||e.svs.some(s=>a.svs.includes(s))){if(e.de!=null&&e.de==e.ate&&e.de==a.ini)S.espera=S.espera.filter(x=>x!=e);else{e.id??=novoId('e');delete e.vaga;e.marcou=a.id}}
 const e=espDe(a.d).find(e=>e.marcou==a.id);if(e&&!A.folha&&!A.cheia&&!A.B)X.esperaC(e.id)}
/* Lembrete pelo costume da pessoa: a vaga é a que o servidor ofereceu, e só o "Quero" marca */
const lembDe=i=>(S.lemb||[]).find(l=>l.id==i);let lembIndo=false;
X.ritmoV=(i,t)=>{/* Respondeu e ainda não se sabe: confere, em vez de perguntar de novo */const g=!t&&espLe()[i];if(g){if(EV?.av!=i||!espEmDuv())EV=espVolta(i,g);folha(espV);return espHouve()}folha(()=>{const l=lembDe(i),d=l?TR.diaN(l.dia):-1;if(!l||d<0)return`<h2>Esse lembrete já passou</h2><p>Para saber o que está marcado, olhe em Meus horários.</p>${bt('fechaFolha','Entendi','pri')}`;
 return`<h2>Quer deixar marcado?</h2>${t?`<p>${esc(t)}</p>`:''}<p class="su">${esc([nomes(l.svs),`${diaT(d).toLowerCase()} às ${hh(l.ini)}`,'com '+(br(l.bar)?.c||'a equipe'),l.para?'para '+l.para:''].filter(Boolean).join(', '))}</p><p>Ainda não está marcado. Você quer?</p><div class="dois">${bt(`ritmoDiz:${l.id}:nao`,'Agora não')}${bt(`ritmoDiz:${l.id}:sim`,'Quero','pri')}</div>${bt(`ritmoDiz:${l.id}:outro`,'Ver outros horários')}`})};
/* Sem resposta em 2 segundos, ou sem internet, usa a mesma folha da lista de espera: "Ainda não sabemos", e confere sozinha até saber */
X.ritmoDiz=async(i,q)=>{const l=lembDe(i),quer=q=='sim';if(!l||lembIndo)return;lembIndo=true;const h={i:l.id,av:l.id,rit:1,env:1},f0=A.folha,bs=$$('#folha [data-a^="ritmoDiz:"]'),duv=()=>{EV=h;if(A.folha===f0)folha(espV);espDuv(h,quer)},lento=setTimeout(()=>{if(A.folha===f0)duv()},2000);espPoe(l.id,{i:l.id,nq:!quer,rit:1});for(const x of bs)x.disabled=true;let r;
 try{r=await NET.chama('ritmoResponde',{aviso:l.id,oferta:l.of,quer,...(q=='outro'?{outro:true}:{})})}catch(x){clearTimeout(lento);lembIndo=false;h.env=0;if(!x.cod||x.cod>=500){if(!h.duv)duv();return}h.duv=0;espPoe(l.id);if(A.folha===espV&&EV===h){fechaFolha();upd()}for(const y of bs)y.disabled=false;return avisa(esc(x.message))}
 clearTimeout(lento);lembIndo=false;h.env=h.duv=0;espPoe(l.id);if(A.folha===f0||A.folha===espV&&EV===h)fechaFolha();await TR.puxa();const a=r.fez=='marcou'&&ag(r.ag?.id);if(a){A.B=null;A.pilha=[{t:'inicio'}];return go('ok',a.id,'e-fade')}
 if(r.fez=='outro'){iniciaB({svs:[...l.svs],bar:br(l.bar)?l.bar:'any',para:l.para||null,passo:3});return go('agendar')}
 if(['ocupada','outra'].includes(r.fez)&&lembDe(l.id))return X.ritmoV(l.id,r.texto);upd();avisa(esc(r.texto||''))};
X.ritmoMuda=async()=>{const c=eu(),x=$('[data-a="ritmoMuda"]'),quer=!!c.semR;if(x)x.disabled=true;try{await NET.chama('ritmoAvisa',{quer});c.semR=!quer;V++;desenha();avisa(quer?'Lembrete ligado.':'Lembrete desligado. Os avisos dos seus horários continuam.')}catch(e){desenha();avisa(esc(e.cod?e.message:'Sem internet. Não sabemos se mudou. Toque de novo.'))}};
/* Casa que ainda não terminou o cadastro: não há o que marcar */
{const h=T.agendar;T.agendar=()=>prepara()?`<header class="cab"><button class="ib" data-a="volta" aria-label="Voltar">${I('back')}</button><h1>Marcar horário</h1><span class="ib"></span></header>${prepV()}`:h()}
