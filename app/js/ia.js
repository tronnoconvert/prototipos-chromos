'use strict';
/* Conversa com a assistente. No protótipo as respostas são regras simples; no app real responde a secretária do servidor
   (operação `conversa`), e estas regras ficam de reserva para quando ela estiver fora. */
const IAC={};
S.ia={confirmar:true,marcar:true,mudar:true,cancelar:true};
const iaC=()=>IAC[S.eu??'v']||(IAC[S.eu??'v']={m:[],op:[],e:null});
/* Situação de presença: uma regra só, usada no app, no painel e no monitor */
const pres=a=>a.st=='feito'?'feito':a.st=='atendendo'?'cadeira':a.st=='chegou'?'chegou':!vivo(a)?'fora':a.conf===1?'sim':a.conf=='muda'?'muda':'nao';
const PRT={sim:['check','Confirmou'],nao:['clock','Sem resposta'],muda:['refresh','Quer mudar'],chegou:['door','Chegou'],cadeira:['scissors','Na cadeira'],feito:['check','Atendido'],fora:['x','Cancelou']};
const tagP=a=>{const p=pres(a);return`<span class="cfm ${p}">${I(PRT[p][0])}${PRT[p][1]}</span>`};
const AMNa=()=>{let d=1;while(!aberto(d)&&d<60)d++;return aberto(d)?d:1};let AMN=AMNa();VIRA.push(()=>{AMN=AMNa()});
if(!REAL)(function(){ /* respostas de exemplo: a assistente já falou com quem vem hoje e amanhã */
 let k=0;for(const d of[0,AMN])doDia(d).filter(a=>a.st=='ok'&&!a.tipo&&a.cli!==0).sort((a,b)=>a.ini-b.ini).forEach(a=>{k++;a.conf=d==0?(k==4?'muda':k%3?1:0):(k%3==0?1:0)})})();
const quando=a=>`${diaT(a.d).toLowerCase()} às ${hh(a.ini)}`;
const convite=a=>`Oi, ${pnome(cl(a.cli))}. Aqui é a assistente ${DA}. Seu horário é ${quando(a)}: ${nomes(a.svs)} com ${br(a.bar).c}. Você vem?`;
/* Conversa de cada cliente, para o dono ler no monitor e no painel */
const conversa=a=>{const c=IAC[a.cli];if(c&&c.m.length)return c.m;if(REAL)return[{sis:1,t:{sim:'Confirmou que vem.',muda:'Pediu para mudar o horário.',nao:'Ainda sem resposta.',chegou:'Já chegou.',cadeira:'Está na cadeira.',feito:'Atendimento finalizado.',fora:'Cancelou o horário.'}[pres(a)]}];const p=pres(a),m=[{t:convite(a)}],n=a.cli;
 if(['sim','chegou','cadeira','feito'].includes(p))m.push({eu:1,t:['Vou sim','Confirmado','Tô dentro, valeu','Sim, pode deixar'][n%4]},{t:`Combinado. Te esperamos ${quando(a)}.`});
 if(p=='muda')m.push({eu:1,t:'Consigo ir um pouco mais tarde?'},{t:'Já avisei '+ODONO+'. Assim que '+ELE+' escolher o horário, eu te conto.'});
 if(p=='nao')m.push({sis:1,t:'Mensagem entregue. Ainda sem resposta.'});
 if(p=='fora')m.push({eu:1,t:'Hoje não vou conseguir'},{t:'Tudo bem, cancelei. O horário voltou para a agenda.'});return m};

function iaRe(){if(topo().t!='ia')return;const m=$('#ia-m'),o=$('#ia-o');if(!m)return;m.innerHTML=iaMs();o.innerHTML=iaOp();iaFim()}
const iaFim=()=>{const t=$('#tela');t.scrollTop=t.scrollHeight};
const iaMs=()=>{const c=iaC(),n=c.m.length;return`<p class="sis">Assistente automática.${REAL?' Não escreva senha nem CPF aqui.':' No protótipo, as respostas são simuladas.'}</p>`+c.m.map((x,i)=>`<p class="${x.eu?'eu':x.sis?'sis':''} ${i==n-1?'novo':''}">${esc(x.t)}</p>`).join('')+(c.dig?'<p class="dig" aria-label="Digitando"><i></i><i></i><i></i></p>':'')};
const iaOp=()=>{const c=iaC();return c.dig?'':c.op.map((o,i)=>`<button data-a="iaOp:${i}">${esc(o)}</button>`).join('')};
T.ia=()=>{const c=iaC();if(!c.m.length&&!c.dig)iaAbre(c);return`<header class="ia-h"><button class="ib" data-a="volta" aria-label="Voltar">${I('back')}</button>${av({casa:1})}<div><b>Assistente ${esc(NOME)}</b><small>Responde na hora, dia e noite</small></div></header><div class="ia-m" id="ia-m" aria-live="polite">${iaMs()}</div><div class="ia-o" id="ia-o">${iaOp()}</div><form class="ia-f" data-f="iaManda"><input id="ia-t" placeholder="Escreva aqui" autocomplete="off" maxlength="160" aria-label="Mensagem"><button aria-label="Enviar">${I('send')}</button></form>`};
X.ia=()=>{if(topo().t!='ia')go('ia');iaFim()};
function iaDiz(c,t,op=[]){c.dig=1;c.op=op;const f=()=>{c.dig=0;c.m.push({t});iaRe()};iaRe();REDUZ?f():setTimeout(f,620+Math.min(500,t.length*4))}
const INI=['Marcar horário','Ver meus horários','Quanto custa?'];
function iaAbre(c){const a=S.eu!=null&&ficha(S.eu).fut[0];
 if(a&&a.d<=AMN&&a.conf!==1){c.e={k:'conf',id:a.id,v:quando(a)};c.m.push({t:convite(a)});c.op=['Confirmo','Preciso mudar','Não vou conseguir']}
 else{c.m.push({t:`${S.eu!=null?'Oi, '+pnome(eu())+'.':'Oi.'} Sou a assistente ${DA}. Marco, mudo ou cancelo horário e tiro dúvidas. O que você precisa?`});c.op=INI}}
function iaOuve(t){t=t.trim();if(!t)return;const c=iaC();if(c.dig)return;c.m.push({eu:1,t});c.op=[];if(REAL&&!c.e)return iaServ(c,t);iaPensa(c,limpa(t),t)}
/* A secretária do servidor lê e mexe na agenda por conta própria; a tela só pergunta e depois puxa o que mudou */
function iaServ(c,t){c.dig=1;iaRe();NET.chama('conversa',{texto:t},{tempo:45000}).then(r=>{c.dig=0;c.m.push({t:String(r.resposta||'Não entendi. Pode escrever de outro jeito?').slice(0,2000)});c.op=(Array.isArray(r.ops)?r.ops:[]).filter(x=>typeof x=='string').slice(0,6).map(x=>x.slice(0,60));iaRe();TR.puxa()},x=>{c.dig=0;if(x.cod==503)return iaPensa(c,limpa(t),t);c.m.push({sis:1,t:x.cod&&x.cod<500?x.message:'A resposta não chegou. Ainda não sabemos se algo foi marcado ou mudado. Confira no Início antes de repetir.'});TR.puxa();c.op=INI;iaRe()})}
X.iaOp=i=>{const o=iaC().op[+i];if(/^Como chegar/.test(o))return X.comoChegar();if(o)iaOuve(o)};
window.PF.iaManda=()=>{const i=$('#ia-t'),v=i.value;i.value='';iaOuve(v)};

/* ---------- Entender o que a pessoa escreveu ---------- */
const leServ0=q=>/corte e barba|cabelo e barba|barba e (corte|cabelo)|combo/.test(q)?['combo']:/infantil|filho|crianca/.test(q)?['inf']:/sobrancelh/.test(q)?['sobr']:/acabament|pezinho/.test(q)?['acab']:/camuflag|brancos/.test(q)?['cam']:/barba/.test(q)?['barba']:/corte|cabelo|cortar/.test(q)?['corte']:null;
/* Serviço que o dono criou ou renomeou é reconhecido pelo nome. Desligado, ela não oferece nem marca */
const NOMS=Object.fromEntries(SV.map(s=>[s.id,s.n])),leAcha=q=>{const n=SV.filter(s=>!s.fora&&s.n!==NOMS[s.id]&&q.includes(limpa(s.n))).sort((a,b)=>b.n.length-a.n.length)[0];return n?n.id:leServ0(q)?.[0]};
const leServ=q=>{const i=leAcha(q);return i&&sv(i)?.on?[i]:null},leFora=q=>{const i=leAcha(q);return i&&sv(i)&&!sv(i).on?sv(i).n:null},iaOn=(b)=>SV.filter(s=>s.on&&(!b||b=='any'||s.bars.includes(b))).slice(0,5).map(s=>s.n);
const leBar=q=>{const b=BR.find(b=>new RegExp('\\b'+limpa(b.c).replace(/[^a-z0-9 ]/g,'.')+'\\b').test(q));return b?b.id:/qualquer|tanto faz/.test(q)?UM:null};
const leDia=q=>{if(/depois de amanha/.test(q))return 2;if(/\bamanha\b/.test(q))return 1;if(/\bhoje\b/.test(q))return 0;const s=SEM.findIndex(x=>new RegExp('\\b'+limpa(x)+'\\b').test(q));if(s>=0)for(let d=1;d<8;d++)if(wd(d)==s)return d;const m=q.match(/\bdia (\d{1,2})\b/)||q.match(/\b(\d{1,2}) (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)/);if(m)for(let d=0;d<31;d++)if(dt(d).getDate()==+m[1])return d;return null};
const leHora=(q,solto)=>{const m=q.match(/\b(\d{1,2})(?::|h)(\d{2})\b/)||q.match(/\b(\d{1,2}) ?h(?:oras?)?\b/)||q.match(/\bas (\d{1,2})\b/)||solto&&q.match(/^(\d{1,2})$/);if(!m)return null;let h=+m[1];if(h<8)h+=12;return h*60+ +(m[2]||0)};
const lePer=q=>/\bde manha\b|\bmanha cedo\b/.test(q)?[540,720]:/\btarde\b/.test(q)?[720,1080]:/\bnoite\b/.test(q)?[1080,1200]:null;
const SIM=/^(sim|s|ss|vou|confirm\w*|ok|pode|claro|beleza|blz|fechado|isso|com certeza|quero|bora)\b|confirmo|vou sim/,NAO=/^(nao|n|nn|deixa)\b/;

const horT=()=>HOR?.hor?[1,2,3,4,5,6,0].map(d=>`${cap(SEM[d])}: ${HOR.hor[d].on?`${hh(HOR.hor[d].a)} às ${hh(HOR.hor[d].z)}`:'fechado'}`).join('\n'):'Os horários ainda não estão no aplicativo. Fale com a barbearia.';
function iaPensa(c,q,t){const e=c.e;
 if(FICHA.dono&&q.includes(limpa(FICHA.dono))||/humano|atendente|falar com alguem|pessoa de verdade/.test(q)){c.e=null;if(REAL)return iaDiz(c,'Certo. Fale direto com a barbearia pelo WhatsApp ou no balcão.',INI);eco(`${S.eu!=null?pnome(eu()):'Um visitante'} quer falar com você`,'msg','assist');return iaDiz(c,'Certo. Avisei '+ODONO+', ele chama você por aqui.',INI)}
 if(/quanto|preco|valor|custa/.test(q)){const s=leServ(q),f=leFora(q);if(f)return iaDiz(c,`${f} não está disponível agora. Quer ver os outros preços?`,['Quanto custa?','Marcar horário']);return iaDiz(c,s?`${sv(s[0]).n} custa ${brl(sv(s[0]).preco)} e leva ${durT(sv(s[0]).dur)}.`:SV.filter(s=>s.on).map(s=>`${s.n}: ${brl(s.preco)}`).join('\n'),['Marcar horário','Ver meus horários'])}
 if(/endereco|onde fica|localiza|como cheg/.test(q))return iaDiz(c,S.textos.end?`Ficamos em: ${S.textos.end}.`:'O endereço ainda não está no aplicativo. Fale com a barbearia.',S.textos.end?['Como chegar?',...INI]:INI);
 if(/que horas (abre|fecha)|funcionamento|abre (no|hoje|aos)/.test(q))return iaDiz(c,REAL?horT():'De segunda a sexta, das 9h às 20h. Sábado, das 9h às 18h. Domingo fechado.',INI);
 if(/meus horarios|meu horario/.test(q)&&!e){const f=S.eu!=null?ficha(S.eu).fut:[];return iaDiz(c,f.length?f.map(a=>`${diaT(a.d)}, ${hh(a.ini)}: ${nomes(a.svs)} com ${br(a.bar).c}`).join('\n'):'Você não tem horário marcado. Quer marcar?',f.length?['Mudar horário','Cancelar horário','Marcar outro']:['Marcar horário'])}
 if(e&&e.k=='conf'){const a=ag(e.id);if(!a||a.st!='ok')c.e=null;else{
  if(/mud|remarc|outro (dia|horario)|mais tarde|atras/.test(q))return iaMuda(c,a);
  if(/nao (vou|consigo|posso)|cancel|desmarc/.test(q)||NAO.test(q))return iaPerdeu(c,a);
  if(SIM.test(q)){if(e.v&&e.v!=quando(a)){e.v=quando(a);return iaDiz(c,`Seu horário mudou, e nada foi confirmado. Agora é ${e.v}. Confirma que vem?`,['Confirmo','Preciso mudar'])}return iaConfirma(c,a)}}}
 if(e&&e.k=='cancela'){const a=ag(e.id);if(SIM.test(q)||/cancel/.test(q)&&!/nao cancel/.test(q))return e.v&&e.v!=quando(a)?iaPerdeu(c,a,1):iaCancela(c,a);if(NAO.test(q)||/manter/.test(q)){c.e={k:'conf',id:a.id,v:quando(a)};return iaDiz(c,`Mantido: ${quando(a)}. Confirma que vem?`,['Confirmo','Preciso mudar'])}}
 if(e&&e.k=='muda'){const a=ag(e.id),d=leDia(q),h=leHora(q,1);if(/deixa|manter/.test(q)){c.e=null;return iaDiz(c,`Tudo certo, continua ${quando(a)}.`,INI)}if(d!=null||h!=null||lePer(q)){if(d!=null)e.d=d;return iaMudaHora(c,a,h,lePer(q))}}
 const prox=S.eu!=null&&ficha(S.eu).fut[0];
 if(/cancel|desmarc/.test(q)&&prox)return iaPerdeu(c,prox);
 if(/mudar|remarc|trocar/.test(q)&&prox&&!(e&&/marca|ok/.test(e.k)))return iaMuda(c,prox);
 if(e&&e.k=='ok'){if(/mudar|outro/.test(q)){e.k='marca';e.ini=null;return iaMarca(c)}if(NAO.test(q)){c.e=null;return iaDiz(c,'Sem problema. Quando quiser, é só chamar.',INI)}if(SIM.test(q))return iaFecha(c)}
 const s=leServ(q),b=leBar(q),d=leDia(q),h=leHora(q,e&&e.k=='marca'),pe=lePer(q);
 if(e&&/marca|ok/.test(e.k)||s||leFora(q)||b||d!=null||h!=null||/marcar|agendar|horario|vaga/.test(q)){
  if(!S.ia.marcar){c.e=null;return iaDiz(c,'Por aqui eu não consigo marcar agora. Toque em Agendar, no menu de baixo.',['Quanto custa?'])}
  const n=e&&/marca|ok/.test(e.k)?e:(c.e={k:'marca'});n.k='marca';if(leFora(q)){n.svs=null;if(d!=null)n.d=d;if(h!=null)n.ini=h;return iaDiz(c,`${leFora(q)} não está disponível agora. Posso marcar um destes:`,iaOn(n.bar))}if(s)n.svs=s;if(b)n.bar=b;if(d!=null){n.d=d;n.ini=null}if(h!=null)n.ini=h;if(pe)n.per=pe;return iaMarca(c)}
 if(/obrigad|valeu/.test(q))return iaDiz(c,'De nada. Até logo.',INI);
 if(/^(oi|ola|bom dia|boa tarde|boa noite|opa|e ai)\b/.test(q))return iaDiz(c,'Oi. O que você precisa?',INI);
 iaDiz(c,'Não entendi essa. Posso marcar, mudar ou cancelar um horário, ou chamar '+ODONO+'.',['Marcar horário','Falar com '+ODONO])}

/* ---------- O que ela faz na agenda ---------- */
/* No real, só diz que deu certo depois que o servidor aceitou */
function iaEspera(c,k,faz_,id,ok){faz_();const a=ag(id),q=a&&k!='cancelar'?{dia:TR.diaT(a.d),ini:a.ini,bar:a.bar}:{};let ja;c.dig=1;iaRe();
 /* Sem resposta: diz uma vez que não sabe, e quando souber conta o que ficou */
 espReg('ags',id,()=>{if(ja)return;ja=1;c.dig=0;c.e=null;iaDiz(c,'Estou sem internet agora. Ainda não sabemos se deu certo. Estou conferindo, e o resultado também aparece em Próximos horários.',INI)}).then(r=>{c.dig=0;upd();if(r.ok&&agBem(k,agDe(id,r),q))return ok();c.e=null;iaDiz(c,r.ok||r.cod=='mudou'?agFala(k,id,r,q)+'.':String(r.erro),INI)})}
/* Com um pedido sem resposta, marcar ou mudar espera por ele */
const iaTrava=(c,i)=>{const d=REAL&&TR.duvidas().find(d=>d.k!='conf'&&(i==null||d.id==i));if(!d)return false;c.e=null;iaDiz(c,`Ainda não sei se o seu pedido de antes ${DUV[d.k]}. Estou conferindo. Assim que eu souber, seguimos.`,INI);return true};
function iaConfirma(c,a){if(!S.ia.confirmar)return iaDiz(c,'Recebi. '+ODONOC+' confirma com você em seguida.',INI);const certo=()=>{c.e=null;S.notif.forEach(n=>{if(n.ac=='conf')n.nova=0});upd();iaDiz(c,`Combinado, ${pnome(cl(a.cli))}. Você já está confirmado na agenda. Até ${quando(a)}.`,['Como chegar?','Preciso mudar'])};if(REAL)return iaEspera(c,'conf',()=>muda(a,{conf:1}),a.id,certo);muda(a,{conf:1});eco(`${pnome(cl(a.cli))} confirmou ${quando(a)}`,'check','agenda',a.id);certo()}
function iaPerdeu(c,a,novo){if(!S.ia.cancelar){if(REAL)return iaDiz(c,'Por aqui eu não consigo cancelar. Fale com a barbearia.',INI);eco(`${pnome(cl(a.cli))} quer cancelar ${quando(a)}`,'x');return iaDiz(c,'Avisei '+ODONO+'. '+ELEC+' fala com você sobre o cancelamento.',INI)}c.e={k:'cancela',id:a.id,v:quando(a)};iaDiz(c,`${novo?'Seu horário mudou, e nada foi cancelado. ':''}Quer cancelar ${quando(a)}, ou prefere outro horário?`,['Cancelar horário','Preciso mudar','Manter'])
 }
function iaCancela(c,a){if(iaTrava(c,a.id))return;if(REAL)return iaEspera(c,'cancelar',()=>muda(a,{st:'cancelado'}),a.id,()=>{c.e=null;iaDiz(c,'Cancelado. O horário já voltou para a agenda.',['Marcar horário'])});muda(a,{st:'cancelado'});S.reservas.forEach(r=>{if(r.ag==a.id)r.ag=null});vagou(a.d,a.bar,a.cli);c.e=null;eco(`${pnome(cl(a.cli))} cancelou ${quando(a)}`,'x','agenda',a.id);upd();iaDiz(c,'Cancelado. O horário já voltou para a agenda.',['Marcar horário'])}
function iaMuda(c,a){if(!S.ia.mudar){muda(a,{conf:'muda'});eco(`${pnome(cl(a.cli))} quer mudar ${quando(a)}`,'refresh','agenda',a.id);upd();return iaDiz(c,'Avisei '+ODONO+' que você quer mudar. '+ELEC+' responde por aqui.',INI)}c.e={k:'muda',id:a.id,d:a.d};iaMudaHora(c,a,null,null)}
const vagas=(b,d,du,per,id,n=5,svs)=>{let l=livres(b,d,du,id,svs);if(per){const f=l.filter(s=>s.t>=per[0]&&s.t<per[1]);if(f.length)l=f}const k=Math.max(1,Math.floor(l.length/n));return l.filter((_,i)=>i%k==0).slice(0,n)};
function iaMudaHora(c,a,h,per){const e=c.e,L=livres(a.bar,e.d,a.dur,a.id).filter(s=>!(e.d==a.d&&s.t==a.ini));
 if(h!=null&&L.some(s=>s.t==h)){if(iaTrava(c,a.id))return;const p=precoDe(a.svs,e.d,h,cl(a.cli),a.id),de=a.d;muda(a,{d:e.d,ini:h,valor:p.val,pres:p.pres||null,plano:!!p.plano,conf:1});if(REAL)return iaEspera(c,'remarcar',()=>{},a.id,()=>{c.e=null;upd();iaDiz(c,`Pronto, mudei para ${quando(a)} com ${br(a.bar).c}. Já está confirmado.`,INI)});vagou(de,a.bar,a.cli);c.e=null;eco(`${pnome(cl(a.cli))} mudou para ${quando(a)} e confirmou`,'refresh','agenda',a.id);upd();return iaDiz(c,`Pronto, mudei para ${quando(a)} com ${br(a.bar).c}. Já está confirmado.`,INI)}
 const v=vagas(a.bar,e.d,a.dur,per,a.id).filter(s=>L.some(x=>x.t==s.t));if(!v.length){let d=e.d+1;while(d<16&&!livres(a.bar,d,a.dur).length)d++;const x=e.d;e.d=d;const w=vagas(a.bar,d,a.dur,null,null,4);return iaDiz(c,`${br(a.bar).c} não tem outro espaço ${diaT(x).toLowerCase()}. ${diaT(d)} tem estes:`,[...w.map(s=>hh(s.t)),'Deixa como está'])}
 iaDiz(c,`${h!=null?hh(h)+' não está livre. ':''}Com ${br(a.bar).c}, ${diaT(e.d).toLowerCase()} tem estes horários:`,[...v.map(s=>hh(s.t)),e.d<AMN?'Amanhã':'Outro dia','Deixa como está'].filter(o=>o!='Outro dia'&&!(o=='Amanhã'&&AMN!=1)))}
function iaMarca(c){const e=c.e;
 if(e.svs?.some(i=>!sv(i).on))e.svs=null;if(!e.svs)return iaDiz(c,'Qual serviço?',iaOn(e.bar));if(e.bar&&e.bar!='any'&&!faz(e.bar,e.svs)){const n=br(e.bar).c;e.bar=null;return iaDiz(c,`${n} não faz ${nomes(e.svs)}. Com quem você prefere?`,['Qualquer um',...BR.filter(b=>faz(b.id,e.svs)).map(b=>b.c)])}const du=duracao(e.svs);
 if(!e.bar&&UM!='any')e.bar=UM;if(!e.bar)return iaDiz(c,`${nomes(e.svs)}, certo. Com quem?`,['Qualquer um',...BR.filter(b=>faz(b.id,e.svs)).map(b=>b.c)]);
 if(e.d==null||!livres(e.bar,e.d,du,null,e.svs).length){const o=[];for(let d=0;d<17&&o.length<8;d++)if(livres(e.bar,d,du,null,e.svs).length)o.push(d);const x=e.d;e.d=null;return iaDiz(c,(x!=null?`${diaT(x)} não tem vaga. `:'')+'Que dia fica bom?',o.map(d=>diaT(d)))}
 const L=livres(e.bar,e.d,du,null,e.svs);if(e.ini==null||!L.some(s=>s.t==e.ini)){const h=e.ini;e.ini=null;const v=vagas(e.bar,e.d,du,e.per,null,5,e.svs);return iaDiz(c,`${h!=null?hh(h)+' não está livre. ':''}${diaT(e.d)} tem estes horários:`,v.map(s=>hh(s.t)))}
 e.k='ok';const p=precoDe(e.svs,e.d,e.ini,eu());iaDiz(c,`${nomes(e.svs)}, ${diaT(e.d).toLowerCase()} às ${hh(e.ini)}, ${e.bar=='any'?'com '+br(escolheBar(e)).c:'com '+br(e.bar).c}. ${p.plano?'Entra no seu plano':'Fica '+brl(p.val)}. Posso confirmar?`,['Confirmar','Outro horário','Deixa pra lá'])}
function iaFecha(c){pedeCPF(()=>{if(iaTrava(c))return;if(IAC.v===c){IAC[S.eu]=c;delete IAC.v}if(topo().t!='ia')go('ia');const e=c.e;if(e.svs.some(i=>!sv(i).on)){e.k='marca';e.svs=null;c.m.push({t:'Esse serviço não está mais disponível.'});return iaMarca(c)}const du=duracao(e.svs),b=e.bar=='any'?escolheBar(e):e.bar;
 if(!b||!cabe(b,e.d,e.ini,du)){e.k='marca';e.ini=null;c.m.push({t:'Esse horário acabou de ser ocupado.'});return iaMarca(c)}
 if(ficha(S.eu).fut.some(a=>a.d==e.d&&a.ini<e.ini+du&&a.ini+a.dur>e.ini)){e.k='marca';e.ini=null;c.m.push({t:'Você já tem um horário marcado nessa hora.'});return iaMarca(c)}
 const p=precoDe(e.svs,e.d,e.ini,eu()),a=add({cli:S.eu,bar:b,svs:[...e.svs],d:e.d,ini:e.ini,dur:du,valor:p.val,plano:!!p.plano,desc:0,gor:0,prods:[],st:'ok',orig:'app',ia:1,conf:1,pag:null,para:null,novo:1,pres:p.pres||null});if(p.promo)p.promo.usos++;
 c.e=null;eco(`${pnome(eu())} marcou pela assistente: ${nomes(a.svs)} com ${br(b).c}, ${quando(a)}`,'cal','agenda',a.id);if(REAL)return iaEspera(c,'marcar',()=>{},a.id,()=>{upd();iaDiz(c,`Marcado e confirmado: ${quando(a)}, com ${br(b).n}. O pagamento é na barbearia.`,['Ver meus horários',...(S.textos.end?['Como chegar?']:[])])});notifica({ic:'cal',f:['a'+br(b).f],casa:0,t:`<b>Horário marcado:</b> ${quando(a)}`,ac:'conf'});upd();
 iaDiz(c,`Marcado e confirmado: ${quando(a)}, com ${br(b).n}. O pagamento é na barbearia.`,['Ver meus horários','Como chegar?'])})}
