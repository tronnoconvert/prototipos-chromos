'use strict';
/* Monitor da barbearia: tela para tablet, só do dono. Mostra quem confirmou, quem não respondeu e quem está na cadeira. */
const MN={d:0,aberto:false,pin:'',err:0,ate:0,som:true,so:false,n:0};
const nomeC=n=>{const p=n.split(' ');return p[0]+(p.length>1?' '+p[p.length-1][0]+'.':'')}; /* a tela fica à vista: só primeiro nome e inicial */
const PIN='1234';
const mnHost=()=>$('#mn');
function monitor(){const m=$('#monitor');if(REAL)MN.so=MN.aberto=true;avLimpa();m.hidden=false;MN.dt=0;m.classList.remove('dt');acesa();if(!$('#mn')||$('.dt-demo'))m.innerHTML=`<div id="mn-lado"><div id="mn-fone"></div></div><div class="mn-tab"><div id="mn"></div></div>${REAL?'':`<div class="mn-demo"><span>Demonstração</span><button data-a="mnSim">${I('send')}Simular resposta</button><button data-a="mnAtr">${I('clock')}Avisa que vai atrasar</button><button data-a="verComo">Ver como</button></div>`}`;
 if(innerWidth>=1240&&!REAL){A.modo='cliente';if(S.eu==null)S.eu=0;$('#mn-fone').append($('#fone'));A.pilha=[{t:'inicio'}];X.ia()}
 m.classList.toggle('so',MN.so||innerWidth<1240);mnDes(1)}
X.mnTela=()=>{MN.so=!MN.so;$('#monitor').classList.toggle('so',MN.so);mnDes()};
X.mnSom=()=>{MN.som=!MN.som;mnDes()};
/* No real a tela já pede a conta do dono, com segunda etapa. Sai para o painel ou para o celular */
X.mnSai=()=>X.modo(innerWidth>=1000?'painel':'dono');
X.mnTrava=()=>{MN.aberto=false;MN.pin='';mnDes(1)};
X.mnDia=d=>{MN.d=+d;mnDes(1)};
X.mnK=k=>{if(Date.now()<MN.ate)return;if(k=='<')MN.pin=MN.pin.slice(0,-1);else if(MN.pin.length<4)MN.pin+=k;MN.msg='';
 if(MN.pin.length==4){if(MN.pin==PIN){MN.aberto=true;MN.err=0;MN.pin='';return mnDes(1)}MN.err++;MN.pin='';MN.msg='Código errado.';if(MN.err>=5){MN.err=0;MN.ate=Date.now()+30000;MN.msg='Muitas tentativas. Espere 30 segundos.';setTimeout(()=>{MN.msg='';mnDes()},30000)}}mnDes()};
const mede=h=>{const o={};$$('[data-k]',h).forEach(e=>o[e.dataset.k]=e.getBoundingClientRect());return o};
/* Quem muda de lugar desliza; quem chega entra de cima */
const desliza=(h,antes)=>{if(REDUZ)return;$$('[data-k]',h).forEach(e=>{const a=antes[e.dataset.k];if(!a){e.animate([{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});return}const b=e.getBoundingClientRect(),x=a.left-b.left,y=a.top-b.top;if(Math.abs(x)+Math.abs(y)>2)e.animate([{transform:`translate(${x}px,${y}px)`,zIndex:5},{transform:'none',zIndex:5}],{duration:560,easing:'cubic-bezier(.2,.75,.2,1)'})})};
function mnDes(ent){const h=mnHost();if(!h||$('#monitor').hidden)return;if(MN.dt)return dtDes(h,ent);
 if(!MN.aberto){h.innerHTML=`<div class="mn-pin ${ent?'e-fade':''}">${LOGAO('mn-lg')}<h1>Só ${ODONO} abre</h1><div class="pts ${MN.msg?'treme':''}">${[0,1,2,3].map(i=>`<i class="${i<MN.pin.length?'on':''}"></i>`).join('')}</div><p class="erro" role="alert">${MN.msg||''}</p><div class="tec">${[1,2,3,4,5,6,7,8,9,'',0,'<'].map(k=>k===''?'<span></span>':`<button data-a="mnK:${k}" aria-label="${k=='<'?'Apagar':k}">${k=='<'?I('back'):k}</button>`).join('')}</div><small>No protótipo, o código é 1234. No app real, cada tablet é liberado pela conta d${ODONO}.</small></div>`;return}
 const antes=mede(h),av=$('#mn-av')?.innerHTML||'',rol=$$('.mn-li',h).map(e=>e.scrollTop);
 const L=doDia(MN.d).filter(a=>!a.tipo).sort((a,b)=>a.ini-b.ini),g=k=>L.filter(a=>k.includes(pres(a))),sim=g(['sim','chegou']),nao=g(['muda','nao']).sort((a,b)=>(pres(b)=='muda')-(pres(a)=='muda')||a.ini-b.ini),ft=g(['feito','cadeira']),fo=L.filter(a=>a.st=='cancelado'),tot=sim.length+nao.length;
 const dias=[];for(let d=0;dias.length<4&&d<60;d++)if(aberto(d))dias.push(d);const fech=doDia(MN.d).filter(a=>a.tipo=='bloq').sort((a,b)=>a.ini-b.ini);
 const li=a=>{const c=cl(a.cli),p=pres(a),at=atrasa(a);return`<li data-k="${a.id}" class="${p} ${at?'atr':''} ${MN.nova==a.id?'chegou_':''}"><button class="mn-q" data-a="mnConv:${a.id}"><time>${hh(a.ini)}</time>${avC(c)}<span><b>${esc(a.para||nomeC(c.n))}</b><small>${esc(nomes(a.svs))} com ${esc(br(a.bar).c)}${at?`<em>${atrasaT(a)}</em>`:''}</small></span></button>${p=='sim'?`<button class="mn-b" data-a="mnCheg:${a.id}">Chegou</button>`:p=='chegou'?tagP(a):`<button class="mn-b o" data-a="mnConf:${a.id}" aria-label="Confirmar ${esc(pnome(c))}">${I('check')}</button>`}</li>`};
 const cad=BR.map(b=>{const a=doDia(0,b.id).find(a=>a.st=='atendendo'),px=doDia(0,b.id).filter(a=>!a.tipo&&['ok','chegou'].includes(a.st)).sort((x,y)=>x.ini-y.ini)[0];return`<li>${avB(b.id)}<span><b>${esc(b.c)}</b><small>${a?`${esc(nomeC(cl(a.cli).n))}, até ${hh(a.ini+a.dur)}`:jornada(b.id,0)?px?'Livre até '+hh(px.ini):'Livre até fechar':'Folga hoje'}</small></span><i class="${a?'nc':''}">${a?'Na cadeira':jornada(b.id,0)?'Livre':''}</i></li>`}).join('');
 const mov=[...SINO.map(s=>[s.h||(REAL?'':'14:20'),s.t,s.ic]),...(REAL?[]:doDia(0)).filter(a=>a.conf===1&&a.cli&&!a.novo&&!a.mex).slice(0,4).map((a,i)=>[hh(AG-9-i*13),`${pnome(cl(a.cli))} confirmou hoje às ${hh(a.ini)}`,'check'])].slice(0,7);
 h.innerHTML=`<div class="mn-w ${ent?'e-fade':''}"><header class="mn-t">${LOGO('mn-mk')}<div><h1>${cap(diaL(MN.d))}</h1><p>${MN.d==0?`${ft.filter(a=>a.st=='feito').length} já atendidos`:(CF.on?`Confirmação sai ${cfT(CF.h)} antes`:'Confirmação automática desligada')}${fo.length?`, ${fo.length} ${fo.length>1?'cancelaram':'cancelou'}`:''}</p></div><nav>${dias.map(d=>`<button data-a="mnDia:${d}" class="${d==MN.d?'on':''}">${d<2?diaT(d):cap(SE3[wd(d)])+' '+dt(d).getDate()}</button>`).join('')}</nav><b class="mn-h">${hh(AG)}</b><div class="mn-a"><button data-a="mnFecha" class="tx_b">${I('lock')}Fechar horário</button><button data-a="mnSom" aria-label="${MN.som?'Desligar som':'Ligar som'}" aria-pressed="${MN.som}" class="${MN.som?'':'off_'}">${I('bell')}</button>${temaI('')}${innerWidth>=1240&&!REAL?`<button data-a="mnTela" aria-label="${MN.so?'Mostrar celular ao lado':'Tela cheia'}">${I(MN.so?'phone':'monitor')}</button>`:''}${REAL?`<button data-a="mnSai" aria-label="Voltar para o painel">${I('x')}</button>`:`<button data-a="mnTrava" aria-label="Travar a tela">${I('logout')}</button>`}</div></header>
 <div class="mn-r"><div class="s"><b>${sim.length}</b><span>${sim.length==1?'confirmado':'confirmados'}</span></div><div class="n"><b>${nao.length}</b><span>ainda sem confirmar</span></div><i class="mn-br" aria-hidden="true"><em style="flex:${sim.length}"></em><em style="flex:${nao.length}"></em></i></div>
 <div class="mn-g"><section><h2>${I('check')}Confirmaram</h2><ul class="mn-li">${sim.map(li).join('')||`<li class="vz">${tot?'Ninguém confirmou ainda.':'Nada marcado neste dia.'}</li>`}</ul></section>
 <section><h2>${I('clock')}Ainda não confirmaram${nao.length&&!REAL?`<button class="mn-b" data-a="mnPerg">Perguntar de novo</button>`:''}</h2><ul class="mn-li">${nao.map(li).join('')||'<li class="vz">Todo mundo respondeu.</li>'}</ul></section>
 <section class="mn-c"><h2>${I('scissors')}Cadeiras agora</h2><ul>${cad}</ul>${fech.length?`<h2>${I('lock')}Horários fechados</h2><ul class="mn-fe">${fech.map(f=>`<li data-k="${f.id}"><span><b>${hh(f.ini)} às ${hh(f.ini+f.dur)}</b><small>${esc(br(f.bar).c)}</small></span><button class="mn-b" data-a="libera:${f.id}">Liberar</button></li>`).join('')}</ul>`:''}<h2>${I('msg')}Agora há pouco</h2><ul class="mn-mv">${mov.map(([h_,t,i])=>`<li>${I(i)}<span>${esc(t)}</span><time>${h_}</time></li>`).join('')}</ul></section></div></div><div id="mn-av" class="${av?'ja':''}" role="status" aria-live="polite">${av}</div><div id="mn-j" hidden></div>`;
 $$('.mn-li',h).forEach((e,i)=>e.scrollTop=rol[i]||0);
 if(!ent)desliza(h,antes)}
/* Aviso grande quando chega algo: dá para ver de longe */
function mnChega(t,ic,id){if(!$('#monitor').hidden&&MN.aberto)avPoe({t,ic,id})}
/* Avisou que vai atrasar: fica 10 segundos, ou até tocar, e a linha da pessoa guarda a marca */
const uns=m=>m==1?'1 min':`uns ${m} min`,atrasaT=a=>'vai atrasar'+(a.atraso.min?' '+uns(a.atraso.min):''),atrasaQ=a=>`Hoje às ${hh(a.ini)}${a.atraso.min?', '+uns(a.atraso.min):''}`;
/* A marca vale até a pessoa chegar ou o horário dela passar. Quem disse um atraso maior que o serviço ainda está para chegar */
const atrasa=a=>!!a&&!!a.atraso&&!a.tipo&&a.d==0&&a.st=='ok'&&a.ini+Math.max(a.dur,a.atraso.min||0)>AG;
function mnAtraso(id){if(!$('#monitor').hidden&&MN.aberto&&atrasa(ag(id)))avPoe({id,atr:1})}
/* Um aviso por vez. Perto de um atraso ninguém passa por cima: o seguinte espera na fila. O texto é montado ao aparecer, então o da fila já sai com os minutos de agora */
const AVF=[];let AV=null;
function avPoe(o){if(o.atr){if(AVF.some(x=>x.atr&&x.id==o.id))return mnDes();if(AV?.atr&&AV.id==o.id)return avMostra(o)}
 if(AV&&(AV.atr||o.atr||AVF.length)){AVF.push(o);return mnDes()}avMostra(o)}
function avMostra(o){AV=o;clearTimeout(MN.tm);(MN.dt?dtChega:mnAvisa)(o);MN.tm=setTimeout(X.dtOk,o.atr?10000:!MN.dt?5200:o.id&&ag(o.id)?4200:3000);toca(o.atr?ATRS:CONFS)}
const avLimpa=()=>{clearTimeout(MN.tm);AV=MN.nova=null;AVF.length=0;for(const k of['#mn-av','#dt-av']){const e=$(k);if(e)e.innerHTML=''}};
X.dtOk=()=>{if($('#monitor').hidden)return avLimpa();const l=AVF.slice();avLimpa();while(l.length){const o=l.shift();if(o.atr&&!atrasa(ag(o.id)))continue;AVF.push(...l);return avMostra(o)}};
function mnAvisa({t,ic,id,atr}){MN.nova=id;const a=id&&ag(id);if(a&&a.st=='ok'&&a.d!=MN.d&&a.d<=6&&aberto(a.d)&&!$('#mn-j:not([hidden])'))MN.dica=a.d;mnDes();const e=$('#mn-av');e.className='';e.innerHTML=atr?`<button data-a="dtOk" class="mv-a">${I('clock')}<span><b>${esc(a.para||nomeC(cl(a.cli).n))} vai atrasar</b><small>${atrasaQ(a)}</small></span></button>`:`<div>${I(ic)}<b>${esc(t)}</b></div>`}
/* Som: [nota, quando começa]. Confirmação sobe; atraso bate duas vezes e desce */
const CONFS=[[660,0],[990,.13]],ATRS=[[880,0,'triangle'],[880,.16,'triangle'],[587,.32,'triangle']];
const somC=()=>MN.ac||(MN.ac=new(window.AudioContext||webkitAudioContext)());
function toca(l){if(!MN.som)return;try{const c=somC(),em=Date.now(),vai=()=>l.forEach(([f,s,tp])=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+s;if(tp)o.type=tp;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(tp?.2:.12,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.34)});
 /* Som preso pelo aparelho não fica guardado para tocar tudo junto no próximo toque */if(c.state=='running')vai();else c.resume().then(()=>{if(Date.now()-em<1500)vai()}).catch(()=>{})}catch{}}
/* O celular só deixa tocar depois de um toque da pessoa: qualquer toque no aplicativo do dono já solta o som */
for(const e of['pointerup','touchend','click','keydown'])document.addEventListener(e,()=>{if(REAL?REAL.quem?.papel!='dono':A.modo=='cliente'&&$('#monitor').hidden)return;try{const c=somC();if(c.state!='running')c.resume().catch(()=>{})}catch{}},{capture:true,passive:true});
const mnJan=h=>{const j=$('#mn-j');j.hidden=false;j.innerHTML=`<div class="mj-f" data-a="mnJF"></div><div class="mj" role="dialog" aria-modal="true"><button class="mj-x" data-a="mnJF" aria-label="Fechar">${I('x')}</button>${h}</div>`};
X.mnJF=()=>{const j=$('#mn-j');if(j){some(j);j.hidden=true;j.innerHTML=''}};
X.mnConv=i=>{const a=ag(i),c=cl(a.cli);mnJan(`<h2>${esc(nomeC(c.n))}</h2><p>${quando(a)}, ${esc(nomes(a.svs))} com ${esc(br(a.bar).c)}</p>${tagP(a)}<div class="mj-c">${conversa(a).map(m=>`<p class="${m.eu?'eu':m.sis?'sis':''}">${esc(m.t)}</p>`).join('')}</div><div class="mj-b">${['nao','muda'].includes(pres(a))?`<button class="mn-b" data-a="mnConf:${i}">Confirmar na mão</button>`:''}<button class="mn-b" data-a="mnMuda:${i}">Mudar na agenda</button></div>`)};
X.mnMuda=i=>{X.modo('painel');P.d=ag(i).d;P.v='dia';X.p('agenda');X.ev(i)};
X.mnConf=i=>{const a=ag(i);muda(a,{conf:1});X.mnJF();eco(`Você confirmou ${pnome(cl(a.cli))}, ${quando(a)}`,'check','agenda',i);upd()};
X.mnCheg=i=>{const a=ag(i);muda(a,{st:'chegou'});eco(`${pnome(cl(a.cli))} chegou`,'door','agenda',i);upd()};
X.mnPerg=()=>{if(REAL)return mnPergR();const n=doDia(MN.d).filter(a=>!a.tipo&&pres(a)=='nao').length;eco(n?`A assistente perguntou de novo para ${n} ${n>1?'pessoas':'pessoa'}`:'Só falta responder quem quer mudar','send','assist')};
/* No real a mensagem sai pela confirmação automática; aqui só abre a conversa do primeiro que falta */
const mnPergR=()=>{const a=doDia(MN.d).filter(a=>!a.tipo&&pres(a)=='nao').sort((a,b)=>a.ini-b.ini)[0];if(!a)return mnChega('Só falta responder quem quer mudar','check');X.mnConv(a.id)};
X.mnSim=()=>{if(!MN.aberto)return avisaMn('Digite o código 1234 primeiro');MN.n++;const l=doDia(MN.d).filter(a=>!a.tipo&&pres(a)=='nao'&&a.cli!==S.eu).sort((a,b)=>a.ini-b.ini),a=l[0];if(!a)return avisaMn('Neste dia todo mundo já respondeu');muda(a,{conf:MN.n%4==3?'muda':1,mex:1});eco(`${pnome(cl(a.cli))} ${a.conf===1?'confirmou':'quer mudar'} ${quando(a)}`,a.conf===1?'check':'refresh','agenda',a.id)};
/* Mostra o atraso de quem tem horário hoje. No real o aviso vem do WhatsApp */
let _at=0;X.mnAtr=()=>{if(!MN.aberto)return avisaMn('Digite o código 1234 primeiro');const a=doDia(0).filter(a=>!a.tipo&&a.st=='ok'&&!a.atraso&&a.ini>=AG).sort((a,b)=>a.ini-b.ini)[0];if(!a)return avisaMn('Hoje não falta ninguém para avisar');muda(a,{atraso:{min:[20,null,10][_at++%3],em:Date.now()}});mnAtraso(a.id)};
const avisaMn=t=>{const e=$('.mn-demo span');e.textContent=t;clearTimeout(MN.td);MN.td=setTimeout(()=>e.textContent='Demonstração',3500)};

/* ---------- Fechar e liberar horário: a assistente enxerga na hora ---------- */
/* Vários períodos de uma vez: FE.l guarda todos, e o que está no formulário é o FE.i */
let FE={l:[],i:0};
const feLe=()=>{FE.l[FE.i]={q:val('fe-b'),d:+val('fe-d'),t0:+val('fe-t'),t1:+val('fe-u')}},fePoe=()=>{const f=FE.l[FE.i];for(const[k,v]of[['b',f.q],['d',f.d],['t',f.t0],['u',f.t1]])$('#fe-'+k).value=v};
const feVe=()=>{const u=$('#fe-l');if(!u)return;const n=FE.l.length;u.hidden=n<2;u.innerHTML=n<2?'':FE.l.map((f,k)=>`<li class="${k==FE.i?'on':''}"><button data-a="feVai:${k}" ${k==FE.i?'aria-current="true"':''}><b>${diaT(f.d)}, ${hh(f.t0)} às ${hh(f.t1)}</b><span>${BR.length<2?'':f.q=='todos'?'Todos os barbeiros':esc(br(f.q).c)}</span></button><button class="ib" data-a="feSai:${k}" aria-label="Tirar ${diaT(f.d).toLowerCase()}, ${hh(f.t0)}">${I('x')}</button></li>`).join('');$$('[data-a=feOk]').forEach(b=>b.textContent=n<2?'Fechar horário':`Fechar ${n} horários`);$('#fe-e').textContent=''};
document.addEventListener('change',e=>{if(/^fe-[bdtu]$/.test(e.target.id)){feLe();feVe()}});
X.feMais=()=>{feLe();const f=FE.l[FE.i];if(f.t1<=f.t0){$('#fe-e').textContent='O fim precisa ser depois do começo.';return}
 const op=i=>[...$(i).options].map(o=>+o.value),u=FE.l.at(-1),fim=Math.max(...op('#fe-u')),ini=Math.min(...op('#fe-t')),hs=op('#fe-t'),us=op('#fe-u');
 for(const d of op('#fe-d').filter(d=>d>=u.d))for(let h=d==u.d?u.t1:ini;h+60<=fim;h+=15)if(hs.includes(h)&&us.includes(h+60)&&!FE.l.some(x=>x.q==u.q&&x.d==d&&h<x.t1&&h+60>x.t0)){FE.l.push({q:u.q,d,t0:h,t1:h+60});FE.i=FE.l.length-1;fePoe();feVe();return}
 $('#fe-e').textContent='Não há mais horário para somar nos próximos dias.'};
X.feVai=k=>{feLe();FE.i=+k;fePoe();feVe()};
X.feSai=k=>{feLe();if(FE.l.length<2)return;FE.l.splice(+k,1);FE.i=Math.min(+k<FE.i?FE.i-1:FE.i,FE.l.length-1);fePoe();feVe()};
const formFecha=(d,p='fe')=>(FE={l:[],i:0},`<ul class="bl-l" id="fe-l" aria-label="Horários para fechar" hidden></ul><p class="su">A assistente e o app param de oferecer esse horário na hora. Quando você liberar, voltam a oferecer.</p>${selB(p+'-b','Quem não atende','','<option value="todos">Todos os barbeiros</option>')}<div class="dois">${sel(p+'-d','Dia',opDs(d))}${sel(p+'-m','Motivo',['Não vou atender',...MOTS].map(m=>`<option>${m}</option>`).join(''))}</div><div class="dois">${sel(p+'-t','Começa',opHs(d==0?Math.ceil(AG/30)*30:horas0()))}${sel(p+'-u','Termina',opHs(d==0?Math.ceil(AG/30)*30+60:horas0()+60).replace(/^<option[^>]*>[^<]*<\/option>/,'')+`<option value="${horas1()}">${hh(horas1())}</option>`)}</div>${motC(p+'-x','',BR.length<2?'O cliente nunca vê.':'Só o dono e o barbeiro dessa agenda veem. O cliente nunca vê.')}<button class="bt bl-mais" data-a="feMais">${I('plus')}Fechar mais horários</button><p class="erro" id="${p}-e" role="alert"></p>`);
X.mnFecha=()=>mnJan(`<h2>Fechar horário</h2>${formFecha(MN.d)}<div class="mj-b"><button class="mn-b o" data-a="feOk">Fechar horário</button></div>`);
X.pBloq=()=>pm(`<h2>Fechar horário</h2>${formFecha(Math.max(0,P.d))}${bt('feOk','Fechar horário','pr')}`);
/* Fecha só os espaços livres; quem já está marcado continua e aparece para resolver */
X.feOk=()=>{feLe();const m=val('fe-m'),mot=val('fe-x'),novos=[],gente=new Set(),fechou=[];
 const ruim=FE.l.findIndex(f=>f.t1<=f.t0);if(ruim>=0){FE.i=ruim;fePoe();feVe();$('#fe-e').textContent='O fim precisa ser depois do começo.';return}
 for(const f of FE.l){const{q,d,t0,t1}=f,n0=novos.length;for(const b of q=='todos'?BR.map(b=>b.id):[q]){const j=jornada(b,d);if(!j)continue;let a=Math.max(t0,j[0]),z=Math.min(t1,j[1]);if(d==0)a=Math.max(a,Math.ceil(AG/15)*15);if(z<=a)continue;
  /* O que outro período desta mesma lista já fecha não entra duas vezes */
  const oc=[...doDia(d,b).filter(vivo),...novos.filter(x=>x[0]==b&&x[3]==d).map(([,ini,dur])=>({ini,dur,tipo:'bloq'}))].filter(x=>x.ini<z&&x.ini+x.dur>a).sort((x,y)=>x.ini-y.ini);let t=a;for(const x of oc){if(!x.tipo)gente.add(x);if(x.ini>t)novos.push([b,t,x.ini-t,d]);t=Math.max(t,x.ini+x.dur)}if(t<z)novos.push([b,t,z-t,d])}if(novos.length>n0)fechou.push(f)}
 const g=gente.size;if(!novos.length){$('#fe-e').textContent=g?`Esse horário já está todo marcado (${g}). Mude os clientes antes.`:'Ninguém atende nesse horário. Já está fechado.';return}
 const l=novos.map(([b,ini,dur,d])=>poeBloq(b,d,ini,dur,m,mot));X.mnJF();pmF();const diz=f=>`${diaT(f.d).toLowerCase()} das ${hh(f.t0)} às ${hh(f.t1)}${f.q=='todos'?'':' de '+br(f.q).c}`,t=fechou.length==1?'Fechou '+diz(fechou[0]):`Fechou ${fechou.length} horários`;fezBl(t,l,()=>l.forEach(x=>AGS.includes(x)&&tira(x)));if(fechou.length>1&&!REAL)S.hist[0].t=S.hist[0].t.replace(t,t+': '+fechou.map(diz).join('; '));
 eco(g?`${t}. ${g} já ${g>1?'marcados continuam':'marcado continua'} na agenda`:`${t}. A assistente já sabe`,'lock')};
X.libera=i=>{const a=ag(i);if(!a)return;tira(a);pmF();X.mnJF();const t=`Liberou ${diaT(a.d).toLowerCase()} das ${hh(a.ini)} às ${hh(a.ini+a.dur)} de ${br(a.bar).c}`;fezBl(t,[a],()=>{if(cabe(a.bar,a.d,a.ini,a.dur))add(a);else setTimeout(()=>avisa('Já entrou gente nesse horário'),0)});vagou(a.d,a.bar);eco(`${t}. A assistente voltou a oferecer`,'check')};
X.tiraBloq=X.libera;
/* Se o telefone sai do modo monitor, a tela trava ao fechar a aba; no app real também trava por tempo parado */

PRONTO=1; /* daqui em diante, todo horário marcado pelo cliente conta como novo */
/* ---------- Modo cadeira: o celular do dono deitado ----------
   Abre sozinho quando ele vira o aparelho. Letras grandes, para ler de longe com a tesoura na mão. */
const DEIT=matchMedia('(orientation:landscape) and (max-height:540px)');
/* Mantém a tela acesa enquanto o placar está aberto, quando o aparelho permite */
let _luz=null;const acesa=()=>{navigator.wakeLock?.request('screen').then(l=>{if($('#monitor').hidden)l.release();else _luz=l}).catch(()=>{})},apaga=()=>{_luz?.release().catch(()=>{});_luz=null};
const VIA=a=>a.via=='zap'?'pelo WhatsApp':a.ia||a.orig=='app'?'pelo app':a.orig=='telefone'?'por telefone':'no balcão';
if(!REAL)(function(){doDia(AMN).filter(a=>a.st=='ok'&&!a.tipo&&a.cli!==0).sort((a,b)=>a.ini-b.ini).slice(1,3).forEach((a,i)=>{a.rec=['13:52','11:08'][i];a.orig='app';if(!i){a.ia=1;a.via='zap'}})})();
function deitado(){const m=$('#monitor');avLimpa();m.hidden=false;MN.dt=1;MN.aberto=true;MN.d=0;m.className='dt';acesa();
 m.innerHTML=`<div class="mn-tab"><div id="mn"></div></div>${REAL?'':`<div class="mn-demo dt-demo"><span>Demonstração</span><button data-a="mnSim">${I('check')}Cliente confirma</button><button data-a="dtMarca:app">${I('phone')}Marca pelo app</button><button data-a="dtMarca:zap">${I('msg')}Marca pelo WhatsApp</button><button data-a="mnAtr">${I('clock')}Avisa que vai atrasar</button><button data-a="modo:dono">${I('refresh')}Voltar em pé</button><button data-a="verComo">Ver como</button></div>`}`;
 dtDes($('#mn'),1);if(!REDUZ&&innerWidth>999)$('.mn-tab').animate([{transform:'rotate(-90deg) scale(.72)',opacity:.3},{transform:'none',opacity:1}],{duration:620,easing:'cubic-bezier(.2,.75,.2,1)'})}
function dtDes(h,ent){const antes=mede(h),rol=$$('.dt-l',h).map(e=>e.scrollTop),av=$('#dt-av')?.innerHTML||'';
 const L=doDia(MN.d).filter(a=>!a.tipo).sort((a,b)=>a.ini-b.ini),g=k=>L.filter(a=>k.includes(pres(a))),sim=g(['sim','chegou']),nao=g(['muda','nao']).sort((a,b)=>(pres(b)=='muda')-(pres(a)=='muda')||a.ini-b.ini);
 const rec=AGS.filter(a=>!a.tipo&&vivo(a)&&(a.rec||a.novo)).sort((a,b)=>(b.novo?b.ord||1:0)-(a.novo?a.ord||1:0)||((b.rec||'')>(a.rec||'')?1:-1)).slice(0,8);
 const li=(a,k)=>{const p=pres(a),at=atrasa(a);return`<li data-k="${k}${a.id}" class="${p} ${at?'atr':''} ${MN.nova==a.id?'chegou_':''}"><button data-a="mnConv:${a.id}"><time>${k=='r'&&a.d?`<em>${a.d==1?'amanhã':SE3[wd(a.d)]}</em>`:''}${hh(a.ini)}</time><span><b>${esc(nomeC(cl(a.cli).n))}</b><small>${esc(at?atrasaT(a):k=='r'?VIA(a)+', '+br(a.bar).c:p=='muda'?'quer mudar o horário':p=='chegou'?'já chegou':nomes(a.svs)+', '+br(a.bar).c)}</small></span></button></li>`};
 const col=(c,ic,n,t,l,k,v)=>`<section class="${c}"><h2>${I(ic)}<b>${n}</b>${t}</h2><ul class="dt-l">${l.map(a=>li(a,k)).join('')||`<li class="vz">${v}</li>`}</ul></section>`;
 h.innerHTML=`<div class="dt-w ${ent?'e-fade':''}"><header>${LOGO('')}<b class="dt-h">${hh(AG)}</b><nav>${[0,AMN].map(d=>`<button data-a="dtDia:${d}" class="${MN.d==d?'on':''}">${diaT(d)}</button>`).join('')}</nav>${REAL?'':`<button class="dt-b dt-so" data-a="dtSim">${I('send')}Simular</button>`}<button class="dt-b" data-a="mnSom" aria-label="${MN.som?'Desligar som':'Ligar som'}"><span class="${MN.som?'':'off_'}">${I('bell')}</span></button><button class="dt-b" data-a="modo:dono" aria-label="Fechar modo cadeira">${I('x')}</button></header>
 <div class="dt-g">${col('s','check',sim.length,sim.length==1?'confirmou':'confirmaram',sim,'a','Ninguém confirmou ainda')}${col('n','clock',nao.length,nao.length==1?'não confirmou':'não confirmaram',nao,'a','Todo mundo respondeu')}${col('m','cal',rec.length,rec.length==1?'marcou hoje':'marcaram hoje',rec,'r','Nenhum novo hoje')}</div></div><div id="dt-av" class="${av?'ja':''}" role="status" aria-live="assertive">${av}</div><div id="mn-j" hidden></div>`;
 $$('.dt-l',h).forEach((e,i)=>e.scrollTop=rol[i]||0);if(!ent)desliza(h,antes)}
X.dtDia=d=>{MN.d=+d;mnDes(1)};
/* Aviso de tela cheia: nome enorme, some sozinho */
function dtChega({t,ic,id,atr}){const a=id&&ag(id),k=atr?'a':!a?'':a.st=='cancelado'?'x':a.conf=='muda'?'q':a.novo&&!a.visto?'m':'s';MN.nova=id;mnDes();const e=$('#dt-av');e.className='';
 const f={a:'vai atrasar',x:'cancelou',q:'quer mudar',m:'marcou',s:a&&a.st=='chegou'?'chegou':'confirmou'}[k];if(a&&!atr)a.visto=1;
 e.innerHTML=a?`<button class="dv-${k}" data-a="dtOk">${I(atr?'clock':ic)}<span><b>${esc(nomeC(cl(a.cli).n))}</b><strong>${f}</strong><small>${atr?atrasaQ(a):`${diaT(a.d)} às ${hh(a.ini)}, com ${esc(br(a.bar).c)}${k=='m'?', '+VIA(a):''}`}</small></span></button>`:`<button data-a="dtOk" class="dv-t">${I(ic)}<span><small>${esc(t)}</small></span></button>`;}
X.dtMarca=via=>{for(let d=MN.d;d<9;d++){const l=livres('any',d,45);if(!l.length)continue;const c=CLI.find(c=>c.id>8&&!c.novoS&&!ficha(c.id).fut.length)||CLI.find(c=>c.id>8&&!c.novoS);if(!c)return;c.novoS=1;const s=l[Math.floor(l.length/2)],p=precoDe(['corte'],d,s.t,c),a=add({cli:c.id,bar:s.bs[0],svs:['corte'],d,ini:s.t,dur:45,valor:p.val,plano:!!p.plano,desc:0,gor:0,prods:[],st:'ok',orig:'app',ia:via=='zap'?1:0,via,conf:1,pag:null,para:null});return eco(`${pnome(c)} marcou ${VIA(a)}: ${quando(a)}`,'cal','agenda',a.id)}};
let _sm=0;X.dtSim=()=>[()=>X.mnSim(),()=>X.mnAtr(),()=>X.dtMarca('zap'),()=>X.mnSim(),()=>X.dtMarca('app')][_sm++%5]();
/* Virou o aparelho: só abre no app do dono, já com a conta dele */
DEIT.addEventListener('change',e=>{if(e.matches&&MOD=='dono'&&tem('cadeira'))X.modo('deitado');else if(!e.matches&&MOD=='deitado'&&innerWidth<1000)X.modo('dono')});
/* Mudou o começo para depois do fim: o fim acompanha, uma hora à frente */
document.addEventListener('change',e=>{if(e.target.id!='fe-t')return;const u=$('#fe-u'),t=+e.target.value;if(u&&+u.value<=t)u.value=Math.min(horas1(),t+60)});
