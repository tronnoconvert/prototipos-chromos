'use strict';
/* Dados de exemplo e regras de negócio. Tudo vive só na memória: recarregar a página recomeça.
   Com REAL, nada é inventado: tudo vem do servidor por js/real/troca.js e a hora anda sozinha. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let _s=20267;const rnd=()=>{_s|=0;_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const um=a=>a[Math.floor(rnd()*a.length)],ent=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const brl=(v,c)=>'R$\u00a0'+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:c??(v%1?2:0),maximumFractionDigits:c??2});
const brl0=v=>(v<0?'-':'')+'R$\u00a0'+Math.round(Math.abs(v)).toLocaleString('pt-BR');
const num=v=>Number(v).toLocaleString('pt-BR'),pct=v=>Math.round(v*100)+'%';
/* Todo valor em reais que alguém digita passa por aqui: "1.500" são mil e quinhentos, nunca R$ 1,50. O que deixa dúvida não vira número (NaN) e a tela pede para conferir */
const dinheiro=t=>{t=String(t??'').replace(/[R$\s]/g,'');const m=/^(\d+|[1-9]\d{0,2}(?:\.\d{3})+)(?:,(\d{1,2}))?$/.exec(t)||/^(\d+)\.(\d{1,2})$/.exec(t);return m?+(m[1].replace(/\./g,'')+'.'+(m[2]||0)):NaN};
/* O campo de dinheiro: texto com teclado de número. `dinT` escreve o valor do jeito que ele lê; vazio vale zero só onde a tela deixa */
const DIN='inputmode="decimal" maxlength="18"',dinT=v=>v==null||v===''||isNaN(v)?'':v%1?(+v).toFixed(2).replace('.',','):String(v),din0=t=>String(t??'').trim()?dinheiro(t):0;
const soma=(a,f)=>a.reduce((t,x)=>t+f(x),0);

/* ---------- Tempo: dia 0 = hoje (ou o próximo dia aberto); a hora da demonstração é fixa ---------- */
let AG=REAL?REAL.min:14*60+20;
const feriado=d=>[[1,0],[21,3],[1,4],[7,8],[12,9],[2,10],[15,10],[25,11]].some(([a,b])=>d.getDate()==a&&d.getMonth()==b);
const baseDe=t=>{const[a,m,d]=t.split('-').map(Number);return new Date(a,m-1,d,12)};
let BASE=REAL?baseDe(REAL.hoje):(()=>{const d=new Date();d.setHours(12,0,0,0);while(d.getDay()==0||feriado(d))d.setDate(d.getDate()+1);return d})();
const _dt={};const dt=d=>_dt[d]||(_dt[d]=(()=>{const x=new Date(BASE);x.setDate(x.getDate()+d);return x})());
const wd=d=>dt(d).getDay();
const SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],SE3=['dom','seg','ter','qua','qui','sex','sáb'],MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],ME3=MES.map(m=>m.slice(0,3));
/* No real, a hora de abrir vem do cadastro do dono: HOR={hor:[domingo..sábado],fechados:[dias]}. Sem cadastro, ninguém atende */
let HOR=REAL?TR.hor():null;const isoD=d=>{const x=dt(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
/* Feriado que o dono ainda não disse se abre: o nome dele, ou nada. O calendário vem do servidor, que também recusa. A equipe marca */
const ferSem=d=>{if(!REAL||REAL.quem?.tipo=='equipe')return'';const i=isoD(d);return HOR?.abertos?.includes(i)||HOR?.fechados?.includes(i)?'':(NET.ficha?.feriados||[]).find(f=>f.d==i)?.n||''};
const ferDia=d=>/^v/i.test(ferSem(d))?'véspera':'feriado',ferTxt=d=>`<h2>A barbearia ainda vai confirmar se abre</h2><p>${cap(diaL(d))}: ${esc(ferSem(d))}. Escolha outro dia ou fale com a barbearia.</p>`;
const abertoR=d=>{const h=HOR?.hor?.[wd(d)];return h?.on&&h.a<h.z&&!HOR.fechados?.includes(isoD(d))&&!ferSem(d)?[h.a,h.z]:null};
const aberto=d=>REAL?abertoR(d):wd(d)==0||feriado(dt(d))?null:wd(d)==6?[540,1080]:[540,1200];
const hh=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.round(m%60)).padStart(2,'0');
const durT=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
const cap=s=>s[0].toUpperCase()+s.slice(1);
const diaT=d=>d==0?'Hoje':d==1?'Amanhã':d==-1?'Ontem':cap(SE3[wd(d)])+', '+dt(d).getDate()+' '+ME3[dt(d).getMonth()];
const diaL=d=>`${SEM[wd(d)]}, ${dt(d).getDate()} de ${MES[dt(d).getMonth()]}`;
const dma=d=>String(dt(d).getDate()).padStart(2,'0')+'/'+String(dt(d).getMonth()+1).padStart(2,'0');
const falta=(d,m)=>{let t=d*1440+m-AG;if(t<0)return'agora';if(t<60)return t+' min';if(t<1440)return durT(t);const k=Math.floor(t/1440);return k+(k>1?' dias':' dia')};

/* ---------- Cadastros ---------- */
/* Primeira e última hora da casa, em horas cheias, para grades e listas. No protótipo é sempre das 9h às 20h */
const horas0=()=>{const l=REAL?(HOR?.hor||[]).filter(h=>h.on):[];return l.length?Math.floor(Math.min(...l.map(h=>h.a))/60)*60:540},horas1=()=>{const l=REAL?(HOR?.hor||[]).filter(h=>h.on):[];return l.length?Math.ceil(Math.max(...l.map(h=>h.z))/60)*60:1200};
/* O que precisa ser refeito quando vira o dia (só no real) */
const VIRA=[];
/* Número novo: no real precisa ser único no mundo, e começa por letra para servir em seletor */
/* No protótipo é a hora; dois criados no mesmo instante não podem sair iguais */
let idUlt=0;const novoId=p=>REAL?p+crypto.randomUUID():p+(idUlt=Math.max(Date.now(),idUlt+1));
const SV0=[
 {id:'corte',n:'Corte',dur:45,preco:60,foto:'s_corte',txt:'Máquina e tesoura, lavagem inclusa'},
 {id:'combo',n:'Corte e barba',dur:75,preco:95,foto:'s_combo',txt:'O completo, com toalha quente'},
 {id:'barba',n:'Barba',dur:30,preco:45,foto:'s_barba',txt:'Navalha, toalha quente e balm'},
 {id:'acab',n:'Acabamento',dur:15,preco:25,foto:'s_acab',txt:'Nuca, pezinho e contorno'},
 {id:'sobr',n:'Sobrancelha',dur:15,preco:25,foto:'s_sobr',txt:'Limpeza na navalha'},
 {id:'inf',n:'Corte infantil',dur:30,preco:50,foto:'s_inf',txt:'Até 12 anos'},
 {id:'cam',n:'Camuflagem de brancos',dur:45,preco:80,foto:'s_cam',txt:'Tom natural, sem marcar'}
].map(s=>({...s,on:true,bars:['rafa','davi','caio','teo','gui'],/* A casa de verdade escreve a frase dela: daqui saem só o nome e o tempo */...(REAL?{txt:''}:{})})),SV=REAL?TR.foto('servicos'):SV0;
const BRX=[],BR=REAL?TR.foto('barbeiros'):[
 {id:'rafa',n:'Rafa Nunes',c:'Rafa',esp:'Navalha e barba cheia',f:'1',j:[600,1140],alm:720,com:.45,cor:'#257de0',meta:11000,folga:null},
 {id:'davi',n:'Davi Rocha',c:'Davi',esp:'Degradê e cabelo crespo',f:'2',j:[540,1080],alm:780,com:.45,cor:'#f47230',meta:11000,folga:null},
 {id:'caio',n:'Caio Lima',c:'Caio',esp:'Tesoura e cortes clássicos',f:'3',j:[660,1200],alm:840,com:.4,cor:'#00b894',meta:10000,folga:1},
 {id:'teo',n:'Téo Martins',c:'Téo',esp:'Infantil e camuflagem',f:'4',j:[540,1080],alm:720,com:.4,cor:'#6a4ce2',meta:9000,folga:2},
 {id:'gui',n:'Gui Torres',c:'Gui',esp:'Social e finalização',f:'5',j:[600,1140],alm:780,com:.4,cor:'#d6457f',meta:9000,folga:4}];
const PR=REAL?TR.foto('produtos'):[
 {id:'pom',n:'Pomada matte',preco:55,custo:22,est:14,min:6,cor:'#2b2b2d',tp:'lata',txt:'Fixação forte, sem brilho. 100 g'},
 {id:'ole',n:'Óleo de barba',preco:48,custo:18,est:9,min:6,cor:'#4a2c1c',tp:'gota',txt:'Hidrata sem pesar. 30 ml'},
 {id:'sha',n:'Shampoo 2 em 1',preco:42,custo:16,est:11,min:5,cor:'#23302c',tp:'frasco',txt:'Cabelo e barba. 250 ml'},
 {id:'bal',n:'Balm pós-barba',preco:52,custo:20,est:4,min:5,cor:'#c3c3c9',tp:'lata',txt:'Acalma depois da navalha. 60 g'},
 {id:'ton',n:'Tônico capilar',preco:68,custo:28,est:7,min:4,cor:'#35404d',tp:'gota',txt:'Uso diário. 60 ml'},
 {id:'pen',n:'Pente de madeira',preco:35,custo:11,est:3,min:4,cor:'#8a5a34',tp:'pente',txt:'Dentes largos, não quebra o fio'},
 {id:'kit',n:'Kit barba completa',preco:139,custo:62,est:5,min:3,cor:'#a8833d',tp:'kit',txt:'Óleo, balm e pente na caixa'},
 {id:'vale',n:'Vale-presente',preco:100,custo:0,est:99,min:0,cor:'#d6d6db',tp:'vale',txt:'Vale serviço ou produto. Sai com código'}].map(p=>({...p,on:true}));
/* Bebida e lanche (`balcao`): só o dono e o barbeiro veem e lançam. O cliente nunca vê, nem para reservar */
const prC=()=>PR.filter(p=>p.on&&!p.balcao),soCasa=p=>!!p?.balcao;
/* Categorias que o dono cria: {id, n, vis}. Só a equipe vê quando `vis` é falso, e aí o produto leva `balcao` também.
   `secP` divide uma lista nos títulos de Vender, das porcentagens e dos produtos do cliente */
const CATP=[],catP=i=>CATP.find(c=>c.id==i),
 secP=l=>[['Bebidas e petiscos',p=>soCasa(p)&&!catP(p.cat)],...CATP.map(c=>[c.n,p=>p.cat==c.id]),['Produtos',p=>!soCasa(p)&&!catP(p.cat)]].map(([t,f])=>[t,l.filter(f)]).filter(([,g])=>g.length);
const PL=REAL?TR.foto('planos'):[
 {id:'ritmo',n:'Plano Ritmo',preco:149,txt:'Até 3 cortes por mês',tem:['3 cortes por mês']},
 {id:'cont',n:'Plano Contínuo',preco:199,txt:'Cortes sem limite',tem:['Cortes sem limite','10% nos produtos']},
 {id:'comp',n:'Plano Completo',preco:299,txt:'Corte e barba sem limite',tem:['Corte e barba sem limite','15% nos produtos','Um convidado por mês']}];
if(!REAL)BR.splice(NBARB);
/* Preços, nomes e equipe podem mudar na ficha de cada barbearia */
if(!REAL){SV.forEach(s=>Object.assign(s,FICHA.servicos[s.id]));BR.forEach(b=>Object.assign(b,FICHA.equipe[b.id]))}/* Dono que também corta: ele é o primeiro barbeiro, com o nome e a foto dele */
if(FICHA.donoAtende===true)Object.assign(BR[0],{n:DONO,c:DONO,esp:'Barbeiro',...(FICHA.fotoDono?{f:'dono'}:{})});if(!REAL)SV.forEach(s=>s.bars=s.bars.filter(i=>BR.some(b=>b.id==i)));
const PG={pix:['Pix',0],debito:['Débito',.012],credito:['Crédito',.03],dinheiro:['Dinheiro',0]};
/* As formas que a casa aceita, na ordem de sempre. `sim` deixa passar outra que já tem dinheiro para mostrar */
const pagC=(sim=()=>false)=>{const l=REAL&&typeof CZ!='undefined'?CZ.pag:[];return Object.entries(PG).filter(([k])=>!l.length||l.includes(k)||sim(k))};
const REFPLANO=45,COMPROD=REAL?0:.1;
/* Barbeiro desligado continua com nome no que já foi feito (BRX). O que foi apagado vira um lugar vazio, sem quebrar a tela */
const BRN={id:'',n:'Barbeiro',c:'Barbeiro',esp:'',f:'',j:[540,1200],alm:null,com:0,cor:'#8a8a90',meta:0,folga:null};
const sv=i=>SV.find(x=>x.id==i),br=i=>BR.find(x=>x.id==i)||(REAL?BRX.find(x=>x.id==i)||(i==null||i=='any')&&BR[0]||BRN:BR[0]),pr=i=>PR.find(x=>x.id==i)||(REAL?{id:i,n:'Produto',preco:0,custo:0,est:0,min:0,cor:'#8a8a90',tp:'lata',txt:'',on:false}:undefined),pl=i=>PL.find(x=>x.id==i)||(REAL?{id:i,n:'Plano',preco:0,txt:'',tem:[]}:undefined);
/* Quem está usando como barbeiro. No protótipo é sempre o primeiro */
let EUB=REAL?REAL.quem.barbeiro||BR[0]?.id||'':'rafa';
const tabela=a=>soma(a,i=>sv(i)?.preco||0),duracao=a=>soma(a,i=>sv(i)?.dur||0),nomes=a=>a.map(i=>sv(i)?.n||'Serviço').join(' + ');

/* ---------- Clientes ---------- */
const N1='Lucas André Gabriel Pedro Vitor Bruno Gustavo Thiago Mateus Marcelo Sérgio Paulo Igor Samuel Otávio Renan Fábio Arthur Diego Felipe Henrique João Leandro Murilo Nathan Rodrigo Saulo Tiago Wesley Yuri'.split(' '),
 N2='Andrade Barbosa Cardoso Dias Esteves Ferraz Gomes Hollanda Iglesias Jardim Klein Lopes Moraes Neves Oliveira Prado Queiroz Reis Siqueira Tavares Uchoa Viana Wagner Xavier Zanetti'.split(' ');
const CLI=[];let _s1=0,NB=0;if(REAL)TR.foto('clientes',CLI);else{
for(let i=0;i<720;i++){const a=i%30,b=(i*7+Math.floor(i/30)*3)%25;
 CLI.push({id:i,n:N1[a]+' '+N2[i==0?0:b],f:i<18?'c'+i:null,tel:'(00) 90000-'+String(1000+i*11%9000).slice(-4),nasc:[ent(1,28),ent(1,12),ent(1968,2006)],int:Math.min(60,Math.max(14,Math.round(24+(rnd()+rnd()+rnd()-1.5)*18))),pref:um(['rafa','rafa','davi','davi','caio','teo']),gosto:um(['corte','corte','corte','combo','combo','combo','barba','inf','corte']),plano:null,nota:'',desde:i<560?-400:-Math.floor(rnd()*115),fid:ent(0,11),_px:0})}
CLI[0].nasc=[14,3,1994];CLI[0].cpf='12345678909';CLI[0].pref='rafa';CLI[0].gosto='combo';CLI[0].desde=-420;CLI[0].fid=7;
CLI[0].nota='Máquina 1 na lateral, subindo pra 2. Tesoura em cima, sem tirar volume. Barba quadrada, sem afinar o bigode.';
CLI[3].nota='Prefere tesoura. Não usar máquina abaixo do 3.';CLI[7].nota='Risco na lateral só quando pedir.';CLI[11].nota='Pele sensível: sem loção com álcool.';
for(let i=1;i<=Math.round(44*NBARB/5);i++){const c=CLI[i*9%560+1];c.plano=um(['ritmo','cont','cont','comp']);c.pdia=ent(0,29);c.int=ent(10,16);if(c.plano=='comp')c.gosto='combo';else c.gosto='corte'}
CLI.forEach(c=>c._px=c.desde>-130?c.desde:-122+Math.floor(rnd()*c.int));
/* Clientes do quinto barbeiro: sorteio à parte, para a agenda dos outros quatro continuar igual */
_s1=_s;NB=CLI.length;_s=5501;for(let i=0;i<90;i++)CLI.push({id:NB+i,n:N1[i%30]+' '+['Silva','Souza','Santos'][Math.floor(i/30)],f:null,tel:'(00) 90000-'+String(1000+(NB+i)*11%9000).slice(-4),nasc:[ent(1,28),ent(1,12),ent(1968,2006)],int:ent(15,32),pref:'gui',gosto:um(['corte','corte','corte','combo','barba']),plano:null,nota:'',desde:i<70?-400:-ent(1,110),fid:ent(0,11),_px:-122+ent(0,28)});_s=_s1;
CLI.forEach(c=>{if(!BR.some(b=>b.id==c.pref))c.pref=BR[c.id%BR.length].id});
/* Equipe menor atende menos gente: o resto dos clientes de exemplo não existe */
if(NBARB<5)CLI.forEach(c=>{if(c.id>18&&!c.plano&&c.id%5>=NBARB)c._fim=1})}
const cl=i=>CLI[i]||(REAL?{id:-1,n:'Cliente',f:null,tel:'',nasc:null,int:25,pref:'',gosto:'',plano:null,nota:'',desde:0,fid:0}:undefined);const pnome=c=>c.n.split(' ')[0];

/* ---------- Agenda ---------- */
let V=1,_id=1;const AGS=[],DIA={};
const doDia=(d,b)=>(DIA[d]||[]).filter(a=>!b||a.bar==b);
let PRONTO=0;
const add=a=>{a.id=a.id||(REAL?novoId('a'):'a'+_id++);if(PRONTO&&!a.tipo&&a.orig=='app'){a.novo=1;a.ord=++PRONTO}AGS.push(a);(DIA[a.d]=DIA[a.d]||[]).push(a);V++;return a};
const tira=a=>{AGS.splice(AGS.indexOf(a),1);DIA[a.d].splice(DIA[a.d].indexOf(a),1);V++};
const muda=(a,p)=>{const old={};for(const k in p)old[k]=a[k];if('d'in p&&p.d!=a.d){DIA[a.d].splice(DIA[a.d].indexOf(a),1);(DIA[p.d]=DIA[p.d]||[]).push(a)}Object.assign(a,p);V++;return old};
const ag=i=>AGS.find(a=>a.id==i);
const vivo=a=>a.st!='cancelado'&&a.st!='falta';
const jornadaR=(x,o,d)=>{if(!o||!x.id||x.on===false||x.folga===wd(d)||x.dias&&!x.dias.includes(wd(d)))return null;const a=Math.max(o[0],x.j[0]),z=Math.min(o[1],x.j[1]);return a<z?[a,z]:null};
const jornada=(b,d)=>{const o=aberto(d),x=br(b);if(REAL)return jornadaR(x,o,d);if(!o||x.folga===wd(d))return null;return[Math.max(o[0],wd(d)==6?540:x.j[0]),Math.min(o[1],wd(d)==6?1080:x.j[1])]};
/* TOM: horário que o servidor acabou de recusar, até a agenda nova chegar */
/* Regra central: ninguém divide o mesmo horário do mesmo barbeiro. No app real quem garante é o servidor. */
const TOM=new Map(),tomado=(b,d,ini)=>TOM.set([b,d,ini].join(),Date.now()+6e4);
const cabe=(b,d,ini,dur,menos)=>{if(TOM.size&&TOM.get([b,d,ini].join())>Date.now())return false;const j=jornada(b,d);if(!j||ini<j[0]||ini+dur>j[1])return false;const al=br(b).alm;if(al!=null&&ini<al+60&&ini+dur>al)return false;return!doDia(d,b).some(a=>a.id!=menos&&vivo(a)&&ini<a.ini+a.dur&&ini+dur>a.ini)};
/* Com um barbeiro só, não existe "qualquer um": é sempre ele */
let UM=BR.length<2?BR[0]?.id||'any':'any';
const UM_=()=>{UM=BR.length<2?BR[0]?.id||'any':'any';if(REAL)EUB=REAL.quem.barbeiro||BR[0]?.id||''};
/* Ordem que o dono escolheu para "Qualquer um". Quem não está nela vai para o fim, na ordem do cadastro */
const ORD=REAL?(TR.conf('ordem')?.ids||[]).filter(i=>typeof i=='string'):[];
const naOrdem=(l=BR)=>{const k=x=>{const i=ORD.indexOf(x.id);return i<0?1e9:i};return[...l].sort((a,z)=>k(a)-k(z))};
/* Só entra em "qualquer um" quem faz todos os serviços pedidos */
const faz=(b,svs)=>!svs||svs.every(i=>!sv(i)||sv(i).bars.includes(b));
const livres=(b,d,dur,menos,svs)=>{const bs=b=='any'||!b?naOrdem().map(x=>x.id).filter(x=>faz(x,svs)):[b],o={};if(!aberto(d))return[];
 for(const x of bs){const fins=new Set(doDia(d,x).filter(vivo).map(a=>a.ini+a.dur));const l0=REAL?0:540,l1=REAL?1440:1200;for(let t=l0;t<l1;t+=15){if(d<0||d==0&&t<AG+10)continue;if((t%30==0||fins.has(t))&&cabe(x,d,t,dur,menos))(o[t]=o[t]||[]).push(x)}
  /* Atendimento de 40 minutos termina fora dos 15 em 15: esse fim também é um começo, como no servidor */
  if(REAL)for(const t of fins)if(t%15&&d>=0&&!(d==0&&t<AG+10)&&cabe(x,d,t,dur,menos))(o[t]=o[t]||[]).push(x)}
 return Object.keys(o).map(t=>({t:+t,bs:o[t]}))};
const proximo=(b,dur,svs)=>{for(let d=0;d<21;d++){const l=livres(b,d,dur,null,svs);if(l.length)return{d,...l[0]}}return null};

/* Promoções mexem no preço de verdade */
const PROMO=REAL?TR.foto('promos'):[{id:1,t:'Tarde com desconto',txt:'Segunda a quinta, das 13h às 16h: 15% a menos em qualquer serviço.',dias:[1,2,3,4],h0:780,h1:960,desc:.15,on:true,usos:0},{id:2,t:'Dose dupla',txt:'Pai e filho no mesmo dia: 20% no corte infantil. Combine no balcão.',dias:[6],h0:540,h1:720,desc:0,on:false,usos:0}];
const promoDe=(d,t)=>(REAL?[...PROMO].sort((a,b)=>b.desc-a.desc):PROMO).find(p=>p.on&&p.desc&&p.dias.includes(wd(d))&&t>=p.h0&&t<p.h1);
const cobre=(c,svs)=>{if(!c||!c.plano)return false;if(REAL&&!PL.some(p=>p.id==c.plano))return false;const ok=REAL&&pl(c.plano).cobre||(c.plano=='comp'?['corte','barba','combo']:!REAL||c.plano=='cont'||c.plano=='ritmo'?['corte']:[]);/* O plano que cobre as partes cobre o combo delas, e o contrário */return REAL?cobreTudo(svs,ok):svs.every(s=>ok.includes(s))};
/* Presente do cliente: vale para um horário, até a data, e não soma com promoção (fica o menor preço). Cancelou, o presente volta. */
const PRESG={},presDe=(c,d,menos)=>{const g=c&&PRESG[c.id];return g&&d<=g.ate&&!AGS.some(a=>a.pres&&a.cli==c.id&&a.id!=menos&&a.st!='cancelado')?g:null};
/* O plano cobre só quem assina, e um horário por dia: a mesma conta do servidor */
/* A mensalidade venceu além do que o dono tolera: quem diz é o servidor */
const planoVenc=c=>REAL&&!!c&&!!S.venc?.includes(c.uid);
const planoVale=(c,d,menos,para)=>!REAL||!para&&!planoVenc(c)&&!AGS.some(a=>a.cli==c?.id&&a.d==d&&a.plano&&a.id!=menos&&!['cancelado','falta'].includes(a.st));
const precoDe=(svs,d,t,c,menos,para)=>{const tb=tabela(svs);if(cobre(c,svs)&&planoVale(c,d,menos,para))return{tab:tb,val:0,plano:true};const p=promoDe(d,t),r=p?{tab:tb,val:Math.round(tb*(1-p.desc)),promo:p}:{tab:tb,val:tb},g=presDe(c,d,menos);if(!g)return r;if(g.tp=='mimo')return{...r,pres:g.txt};const v=Math.max(0,Math.round(g.tp=='pct'?tb*(1-g.v/100):tb-g.v));return v<r.val?{tab:tb,val:v,pres:g.txt}:r};

/* ---------- Combo: o menor preço que a casa cadastrou para o que a pessoa escolheu ----------
   É a mesma conta de servidor/app/combo.ts, e a prova compara as duas (testes/regras.test.mjs). Mudou lá, muda aqui.
   Combo é o serviço que junta outros, com qualquer id: o dono diz quais em `partes`, e sem resposta dele vale o nome. A tela já manda o serviço trocado. */
const cent_=v=>Math.round(+v*100),svAtivos=()=>SV.filter(s=>s.on&&!s.fora),svCom=svs=>[...svAtivos(),...svs.map(sv).filter(s=>s&&(!s.on||s.fora))];
const limpaN=n=>` ${String(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[,+&/;]+/g,' e ').replace(/[^a-z0-9]+/g,' ').trim().replace(/^(?:combo|pacote|kit) (?:de )?/,'')} `;
/* Lê o nome com os avulsos `l`. Sobrou palavra ("sem", "infantil", "só terça") ou há dois com o mesmo nome: não é combo */
function peloNome(n,l){const N=l.map(s=>({s,x:limpaN(s.n)})).filter(y=>y.x.trim()).sort((a,b)=>b.x.length-a.x.length),tem=x=>N.some(y=>y.x==x),r=[];let t=tem(' corte ')&&!tem(' cabelo ')?limpaN(n).replace(' cabelo ',' corte '):limpaN(n);
 for(const{s,x}of N)if(t.includes(x)){if(N.filter(y=>y.x==x).length>1)return[];t=t.replace(x,' | ');r.push(s)}
 return r.length>1&&/^ \|(?: (?:e|com|mais))+(?: \|(?: (?:e|com|mais))+)* \| $/.test(t)?r:[]}
/* Os avulsos que cada combo junta; vazio em quem não é combo */
function mapaC(l){const m=new Map,so=[];
 for(const s of[...l].sort((a,b)=>limpaN(a.n).length-limpaN(b.n).length)){const p=peloNome(s.n,so).map(x=>x.id),dito=s.partes?s.partes.length>1:null;if(!dito)m.set(s.id,dito===null?p:[]);if(!dito&&!p.length)so.push(s)}
 const abre=(s,ja)=>{if(m.has(s.id))return m.get(s.id).length?m.get(s.id):[s.id];if(ja.includes(s.id))return null;const p=s.partes.map(i=>l.find(x=>x.id==i)).map(x=>x?abre(x,[...ja,s.id]):null);if(p.some(x=>!x))return null;const f=p.flat();return new Set(f).size==f.length?f:null};
 for(const s of l)if(!m.has(s.id))m.set(s.id,abre(s,[])??[]);return m}
/* As partes de um serviço; o que não é combo é só ele mesmo */
const partesDe=i=>{const p=sv(i)?mapaC(svCom([i])).get(i):[];return p?.length?[...p]:[i]};
function cartasC(L,svs){if(!svs.length||svs.length>10||svs.some(i=>!L.some(x=>x.id==i)))return null;const m=mapaC(L),de=i=>m.get(i).length?m.get(i):[i],u=svs.flatMap(de);if(new Set(u).size!=u.length||u.length>20)return null;
 return{l:L.map(s=>({s,b:de(s.id).reduce((t,i)=>u.includes(i)&&t>=0?t|1<<u.indexOf(i):-1,0)})).filter(x=>x.b>0),tudo:2**u.length-1}}
/* O jeito mais barato de ter exatamente o que foi pedido, com combos e avulsos. Com `b`, só o que esse barbeiro faz; sem, o que algum faz inteiro. Um serviço sozinho fica como foi escolhido */
function emCombo(svs,b){const k=svs.length>1?cartasC(svCom(svs),svs):null;if(!k)return svs;if(b=='any')b=null;let v=svs.reduce((t,i)=>t+cent_(sv(i).preco),0),melhor=svs,chave='';
 for(const q of b?[b]:BR.map(x=>x.id)){const l=k.l.filter(x=>x.s.bars.includes(q)),anda=(falta,custo,p)=>{
   if(!falta){const c=String(p.length).padStart(2,'0')+p.map(x=>x.s.id).sort().join();if(custo<v||custo==v&&melhor!=svs&&c<chave){v=custo;chave=c;melhor=p.map(x=>x.s.id)}return}
   if(custo>v)return;const um=falta&-falta;for(const x of l)if(x.b&um&&(x.b&falta)==x.b)anda(falta^x.b,custo+cent_(x.s.preco),[...p,x])};
  anda(k.tudo,0,[])}
 return melhor}
/* O plano que cobre `ids` cobre o pedido se dá para montá-lo inteiro com eles, sem sobra */
function cobreTudo(svs,ids){if(svs.every(i=>ids.includes(i)))return true;const k=svs.every(sv)?cartasC(svCom(svs),svs):null;if(!k)return false;const l=k.l.filter(x=>ids.includes(x.s.id)),anda=f=>!f||l.some(x=>x.b&f&-f&&(x.b&f)==x.b&&anda(f^x.b));return anda(k.tudo)}
const juntaC=(svs,b)=>emCombo(svs,b);
/* O que o nome `n` sugere que o serviço `i` junta, pela mesma conta */
const sugereC=(n,i)=>mapaC([...svAtivos().filter(s=>s.id!=i),{id:'novo.',n,partes:null}]).get('novo.');

/* ---------- Histórico gerado ---------- */
const VENDAS=[],PLPG=[],H0=wd(0)==6?990:1050; /* horário de exemplo do Lucas */
if(!REAL)(function(){
 const vis=(d,ini,svs,bar,st)=>add({cli:0,bar,svs,d,ini,dur:duracao(svs),valor:tabela(svs),desc:0,gor:0,prods:[],st,orig:'app',pag:st=='feito'?'pix':null});
 let k=0;for(let d=-20;d>-118;d-=21){let x=d;while(!aberto(x))x--;vis(x,[1050,1020,630,1050,960][k%5],k%3==2?['corte']:['combo'],k==3&&NBARB>1?'davi':'rafa','feito');k++}
 vis(0,H0,['combo'],'rafa','ok');
 add({cli:3,bar:'rafa',svs:['corte'],d:0,ini:840,dur:45,valor:60,desc:0,gor:0,prods:[],st:'atendendo',orig:'app',pag:null});CLI[3]._px=26;
 let cheio=2;while(wd(cheio)!=6||!aberto(cheio))cheio++;
 const dow={1:.4,2:.46,3:.54,4:.62,5:.76,6:.84},hr={9:.8,10:.95,11:1,12:.95,13:.7,14:.62,15:.7,16:.9,17:1.12,18:1.2,19:1.1};
 let gui=0;const fila=()=>gui?CLI.slice(NB):CLI.slice(1,NB);
 const enche=()=>{for(let d=-120;d<=16;d++){if(!aberto(d))continue;
  const usados=new Set(doDia(d).map(a=>a.cli)),due=fila().filter(c=>c._px<=d&&!c._fim).sort((a,b)=>a._px-b._px);
  if(NBARB<5&&CLI[1].pref!='_'){}for(const b of BR){if((b.id=='gui')!=!!gui)continue;const j=jornada(b.id,d);if(!j)continue;let t=j[0];
   while(t<j[1]){
    if(t>=b.alm&&t<b.alm+60){t=b.alm+60;continue}
    const h=Math.floor(t/60),lot=d==cheio,p=lot?1:(dow[wd(d)]*(hr[h]||1))*(d>0?Math.max(.12,.8-d*.055):d==0&&t>AG?.62:1);
    if(rnd()>p){t+=30;continue}
    let c=due.find(c=>!usados.has(c.id)&&c.pref==b.id)||due.find(c=>!usados.has(c.id));
    if(!c){if(d>0||lot){c=fila().find(c=>!usados.has(c.id)&&!c._fim&&c._px-d<9&&!c._fut)}if(!c&&lot)c=um(fila().filter(c=>!usados.has(c.id)));if(!c){t+=30;continue}}
    let svs=[c.gosto];if(rnd()<.08&&c.gosto=='corte'&&!c.plano)svs=['corte','sobr'];if(rnd()<.05&&!c.plano)svs=[um(['acab','cam','sobr'])];
    let dur=duracao(svs);if(!cabe(b.id,d,t,dur)){svs=['barba'];dur=30;if(!cabe(b.id,d,t,dur)){svs=['acab'];dur=15;if(!cabe(b.id,d,t,dur)){t+=15;continue}}}
    usados.add(c.id);const pc=precoDe(svs,d<0?d:d,t,c),r=rnd();
    let st=d<0||d==0&&t+dur<=AG?(r<.045?'falta':r<.08?'cancelado':'feito'):d==0&&t<=AG?'atendendo':'ok';
    const a={cli:c.id,bar:b.id,svs,d,ini:t,dur,valor:pc.val,plano:!!pc.plano,desc:0,gor:0,prods:[],st,orig:um(['app','app','app','app','app','app','telefone','telefone','balcão','balcão']),pag:null};
    if(st=='feito'){a.pag=um(['pix','pix','pix','credito','credito','debito','dinheiro']);if(rnd()<.17){const p=um(PR.slice(0,7).concat(PR[0],PR[0],PR[1]));a.prods.push([p.id,1,p.preco])}if(rnd()<.12)a.gor=um([5,10,10])}
    add(a);if(d>0)c._fut=1;c._px=d+Math.max(9,Math.round(c.int*(.8+rnd()*.45)));if(d<0&&rnd()<.022)c._fim=1;
    t+=dur;if(rnd()<.1&&!lot)t+=15}}
  if(d<=0&&!gui){const q=ent(0,2);for(let i=0;i<(NBARB<3?q&&d%3==0?1:0:q);i++){const p=um(PR);VENDAS.push({id:'v'+_id++,d,min:d==0?ent(550,AG-10):ent(560,1060),cli:null,itens:[[p.id,1,p.preco]],pag:um(['pix','credito','dinheiro']),bar:null})}}}};enche();
 CLI.filter(c=>c.plano).forEach(c=>{for(let d=-120+c.pdia;d<=0;d+=30)if(d>=c.desde)PLPG.push({id:'g'+_id++,d,cli:c.id,plano:c.plano,val:pl(c.plano).preco,st:d>-9&&rnd()<.28?'atrasado':'pago'})});
 const s0=_s;gui=1;_s=9907;enche();_s=s0;
 /* Entram depois do sorteio dos exemplos, para não mudar o resto */
 PR.push(...[['agua','Água',4,1.5,26,12,'#5aa9d6','agua'],['refri','Refrigerante lata',7,3.2,18,10,'#b3262b','latinha'],['energ','Energético',14,7.5,5,6,'#2f6b46','latinha'],['amen','Amendoim',6,2.5,12,5,'#c77a1e','pacote']].map(([id,n,preco,custo,est,min,cor,tp])=>({id,n,preco,custo,est,min,cor,tp,txt:'',on:true,balcao:true})));
 for(let d=-28;d<0;d++){const i=['agua','refri','energ','agua','amen'][-d%5];VENDAS.push({id:'v'+_id++,d,min:640+(-d*37)%360,cli:null,itens:[[i,d%3?1:2,pr(i).preco]],pag:d%2?'pix':'dinheiro',bar:null})}
})();

/* Contas da casa: repetem a cada 30 dias */
const CT=[];if(!REAL)[['Aluguel do ponto',4800,-12,'Espaço'],['Recepção (salário e encargos)',3100,-8,'Equipe'],['Impostos',2700,-5,'Impostos'],['Reposição de produtos',1900,-17,'Estoque'],['Energia',980,-10,'Espaço'],['Marketing',850,-20,'Marketing'],['Limpeza e toalhas',920,-3,'Espaço'],['Água e internet',410,-14,'Espaço'],['Manutenção das cadeiras',460,-23,'Espaço']].forEach(([n,v,d,cat])=>{if(NBARB<3&&cat=='Equipe')return;if(NBARB<5)v=Math.max(60,Math.round(v*(.1+.18*NBARB)/10)*10);for(let k=-3;k<=1;k++){const i='c'+_id++,rp=/^(Reposição|Manutenção)/.test(n)?'':'m';CT.push({id:i,n,v,d:d+k*30,cat,pago:k<=0,dp:k<=0?d+k*30:null,...(rp&&k>0?{rp,sr:i,d0:d+k*30,vz:1}:{})})}});

/* Confirmação automática: texto pronto pelo WhatsApp, nos dois planos. O dono escolhe quantas horas antes.
   De noite não sai mensagem: o que cairia entre 21h e 8h sai às 20h do dia anterior ao horário. */
const CF={on:true,h:6,txt:'Oi, {nome}! Seu horário é {dia} às {hora}, com {barbeiro}. Confirme ou mude aqui: {link}'},cfT=h=>h==1?'1 hora':h+' horas';
const cfQ=a=>{let d=a.d,t=a.ini-CF.h*60,n=0;while(t<0){t+=1440;d--}if(t<480){d--;t=1200;n=1}else if(t>=1260){t=1200;n=1}return{d,t,n}};
/* As outras mensagens prontas, também sem IA. O dono liga e desliga; o texto é fixo */
const RC={chegar:true,faltou:true,fora:true};
const cfMsg=a=>{const q=cfQ(a),v={nome:(a.para||cl(a.cli).n).split(' ')[0],dia:a.d==q.d?'hoje':a.d==q.d+1?'amanhã':'dia '+dma(a.d),hora:hh(a.ini),barbeiro:br(a.bar).c,servico:nomes(a.svs),link:'conqor.com.br/'+SLUG};return CF.txt.replace(/\{(\w+)\}/g,(m,k)=>v[k]??m)};

/* ---------- Contas ---------- */
const memo=(f)=>{const m={};let v=0;return(...a)=>{if(v!=V){for(const k in m)delete m[k];v=V}const k=a.join('|');return k in m?m[k]:m[k]=f(...a)}};
/* Uma linha por dinheiro que entrou. Vendas, financeiro, equipe e visão geral somam daqui. */
/* A hora em que o dinheiro entrou: a da conclusão, que o servidor guarda. Sem ela, a do fim marcado, nunca uma hora que ainda não chegou */
const horaF=a=>{const f=a.ini+a.dur;if(!REAL)return f;const c=a.desfaz?.ate&&TR.quandoM(a.desfaz.ate-6e5);return c?c.d==a.d?c.min:f:a.d==0?Math.min(a.fim_??f,AG):f};
/* O cliente não recebe o cadastro das bebidas: na conta dele aparece como consumo */
/* Atendimento já pago, no real: o que a pessoa levou, a gorjeta e quanto deu ao todo */
const pagoL=(a,semD)=>{if(!REAL||a.st!='feito'||a.tipo||!(a.prods?.length||a.desc||a.gor))return'';const l=a.prods||[],t=a.valor-a.desc+soma(l,p=>p[1]*p[2]);return`<dl class="p-dl r-pg">${a.desc&&!semD?`<div><dt>Desconto</dt><dd>-${brl(a.desc)}</dd></div>`:''}${l.map(([p,q,v])=>`<div><dt>${q} ${esc(PR.some(x=>x.id==p)?pr(p).n:'Consumo na barbearia')}</dt><dd>${brl(q*v)}</dd></div>`).join('')}<div><dt>Total pago</dt><dd>${brl(t)}</dd></div>${a.gor?`<div><dt>Gorjeta, à parte</dt><dd>${brl(a.gor)}</dd></div>`:''}</dl>`};
const linhas=memo(()=>{const L=[];
 for(const a of AGS)if(a.st=='feito'&&!a.tipo){if(!a.plano||a.valor-a.desc>0)L.push({d:a.d,min:horaF(a),tp:'serv',t:nomes(a.svs),cli:a.cli,bar:a.bar,pag:a.pag,val:a.valor-a.desc,ag:a.id});a.prods.forEach(([p,q,v])=>L.push({d:a.d,min:horaF(a),tp:'prod',t:pr(p).n,pid:p,q,cli:a.cli,bar:a.bar,pag:a.pag,val:v*q}))}
 for(const x of VENDAS)x.itens.forEach(([p,q,v])=>L.push({d:x.d,min:x.min,tp:'prod',t:pr(p).n,pid:p,q,cli:x.cli,bar:x.bar,pag:x.pag,val:v*q}));
 for(const g of PLPG)if(g.st=='pago')L.push({d:g.dp??g.d,min:540,tp:'plano',t:pl(g.plano).n,cli:g.cli,bar:null,pag:REAL?g.pag:'credito',val:g.val});
 return L.sort((a,b)=>b.d-a.d||b.min-a.min)});
const lin=memo((d0,d1)=>linhas().filter(l=>l.d>=d0&&l.d<=d1));
const fat=(d0,d1)=>{const L=lin(d0,d1),f=t=>soma(L.filter(l=>l.tp==t),l=>l.val);const s=f('serv'),p=f('prod'),g=f('plano');return{serv:s,prod:p,plano:g,tot:s+p+g}};
const atend=memo((d0,d1,b)=>AGS.filter(a=>!a.tipo&&a.d>=d0&&a.d<=d1&&(!b||a.bar==b)));
const feitos=(d0,d1,b)=>atend(d0,d1,b||'').filter(a=>a.st=='feito');
/* Comissão, linha por linha. t é a porcentagem que valia quando foi feito: a guardada no item (tc) ou a atual do barbeiro.
   b.com vale para serviços e b.cp guarda a de cada produto; sem nada em b.cp, vale COMPROD. */
/* Bebida não paga comissão até o dono escrever uma */
const cpDe=(t,p)=>t.cp?.[p]??(soCasa(pr(p))?0:COMPROD);
const comL=memo((b,d0,d1)=>{const x=br(b),L=[],poe=(d,tp,n,pid,q,base,tx,x)=>L.push({d,tp,t:n,pid,q,base,tx,val:base*tx,...x}),prods=(d,l,t,x)=>l.forEach(([p,q,v])=>poe(d,'prod',pr(p).n,p,q,v*q,cpDe(t,p),x));
 for(const a of feitos(d0,d1,b)){const t=a.tc||x;poe(a.d,a.plano?'plano':'serv',nomes(a.svs),'',1,a.plano?REAL?tabela(a.svs):REFPLANO:a.valor-a.desc,t.com,{min:a.ini,cli:a.cli,pag:a.plano?'':a.pag,dur:a.dur});prods(a.d,a.prods,t,{min:a.ini+a.dur,cli:a.cli,pag:a.pag})}
 for(const v of VENDAS)if(v.bar==b&&v.d>=d0&&v.d<=d1)prods(v.d,v.itens,v.tc||x,{min:v.min,cli:v.cli,pag:v.pag});return L});
const comis=(b,d0,d1)=>soma(comL(b,d0,d1),l=>l.val);
/* Muda a porcentagem só daqui para a frente. Devolve a função que desfaz */
/* Como estavam os campos que vão mudar, para o Desfazer */
const era=(x,o)=>Object.fromEntries(Object.keys(o).map(k=>[k,x[k]]));
const txMuda=(i,n)=>{const b=br(i),o=era(b,n),t={com:b.com,cp:{...b.cp}},m=[...AGS.filter(a=>a.bar==i&&a.st=='feito'&&!a.tc),...VENDAS.filter(v=>v.bar==i&&!v.tc)];m.forEach(a=>a.tc=t);Object.assign(b,n);return()=>{m.forEach(a=>delete a.tc);Object.assign(b,o)}};
const comisT=(d0,d1)=>soma(BR,b=>comis(b.id,d0,d1)),taxas=(d0,d1)=>soma(lin(d0,d1),l=>l.val*(PG[l.pag]?.[1]||0));
const contas=(d0,d1)=>CT.filter(c=>c.pago&&c.dp>=d0&&c.dp<=d1);
const result=(d0,d1)=>{const e=fat(d0,d1),co=comisT(d0,d1),tx=taxas(d0,d1),ct=soma(contas(d0,d1),c=>c.v);return{...e,co,tx,ct,sai:co+tx+ct,res:e.tot-co-tx-ct}};
const capac=(d0,d1,b)=>{let m=0;for(let d=d0;d<=d1;d++)for(const x of BR)if(!b||x.id==b){const j=jornada(x.id,d);if(j)m+=j[1]-j[0]-60;m-=soma(doDia(d,x.id).filter(a=>a.tipo),a=>a.dur)}return m};
const ocup=memo((d0,d1,b)=>{const c=capac(d0,d1,b);return c?soma(atend(d0,d1,b||'').filter(vivo),a=>a.dur)/c:0});
const ticket=(d0,d1,b)=>{const f=feitos(d0,d1,b).filter(a=>!a.plano);return f.length?soma(f,a=>a.valor-a.desc+soma(a.prods,p=>p[1]*p[2]))/f.length:0};
const ficha=memo(i=>{const c=cl(i),v=AGS.filter(a=>a.cli==i&&!a.tipo),f=v.filter(a=>a.st=='feito').sort((a,b)=>b.d-a.d),mais=(k)=>{const m={};f.forEach(a=>[].concat(a[k]).forEach(x=>m[x]=(m[x]||0)+1));return Object.keys(m).sort((a,b)=>m[b]-m[a])[0]};
 return{vis:f,n:f.length,gasto:soma(linhas().filter(l=>l.cli===c.id),l=>l.val),ult:f[0]?.d,falt:v.filter(a=>a.st=='falta').length,sv:mais('svs'),bar:mais('bar'),fut:v.filter(a=>a.st=='ok'&&(a.d>0||a.d==0&&a.ini>=AG)).sort((a,b)=>a.d-b.d||a.ini-b.ini)}});
/* No aplicativo de verdade o passado chega aos poucos. Enquanto não chega até `d` dias atrás, a tela diz que está carregando, nunca um número menor que o certo */
const FALTAP=(d=999)=>!!REAL&&!TR.temAte(d);let ESPERAP='Carregando';
const foraP=(k,um,mais)=>{const n=REAL?TR.antigos(k):0;return n?`<p class="su">E mais ${n} ${n==1?um:mais}. ${ESPERAP}.</p>`:''};
const sumidos=memo(()=>{const u={},f={};for(const a of AGS)if(!a.tipo){if(a.st=='feito'&&(u[a.cli]??-999)<a.d)u[a.cli]=a.d;if(a.st=='ok')f[a.cli]=1}return CLI.filter(c=>u[c.id]!=null&&!f[c.id]&&-u[c.id]>c.int*1.6).map(c=>({c,dias:-u[c.id]})).sort((a,b)=>b.dias-a.dias)});
/* Retorno: de quem cortou entre 60 e 31 dias atrás, quantos voltaram em até 30 dias */
const retorno=memo(()=>{let b=0,v=0,iv=0,n=0;const m={};for(const a of AGS)if(a.st=='feito'&&!a.tipo)(m[a.cli]=m[a.cli]||[]).push(a.d);for(const k in m){const s=m[k].sort((x,y)=>x-y);s.forEach((d,i)=>{if(d>=-60&&d<=-31){b++;if(s[i+1]!=null&&s[i+1]-d<=30)v++}if(i&&d>-60){iv+=d-s[i-1];n++}})}return REAL?{taxa:b?v/b:0,int:n?iv/n:0}:{taxa:v/b,int:iv/n}});
const vendProd=(p,d0,d1)=>soma(lin(d0,d1).filter(l=>l.pid==p),l=>l.q);

/* ---------- Feed (o que o cliente vê). A Comunidade Barbers fica em barbers.js ---------- */
const POSTS=REAL?[]:[
 ['b:davi','p2','Degradê alto com navalhado na lateral. Quarenta minutos de cadeira.','corte',1,48],['b:rafa','p10','Barba cheia pede paciência: toalha quente, óleo e só depois a navalha.','barba',2,63],
 ['c:7','p9',FICHA.donoAtende===true?'Corte e barba de hoje.':'Primeira vez com o Rafa. Nunca acertaram a barba assim.','combo',3,37],['casa','p13','Chegou reposição da pomada matte. Dá pra reservar e pegar no seu horário.',null,5,29],
 ['b:davi','p5','Volume em cima, pele na lateral. Crespo bem tratado é outro nível.','corte',7,91],['b:caio','p8','Textura na tesoura, sem máquina em cima.','corte',22,44],
 ['c:15','p4','Deixei crescer oito meses. Valeu a espera.','barba',25,58],['b:rafa','p3','Linha da barba feita no detalhe.','barba',27,51],
 ['b:caio','p7','Topete clássico com lateral limpa.','corte',30,72],['casa','p14','Ferramenta limpa, lâmina nova para cada pessoa. Sempre.',null,48,40],
 ['b:teo','p17','Fim de tarde na cadeira dois.','corte',51,33],['c:13','p6','Agora com risco. O Davi mandou bem.','corte',54,85],
 ['b:gui','p11','Finalização com spray seca e segura o dia todo.','corte',74,38],['b:davi','p12','Pente, tesoura e calma.','corte',78,47],
 ['c:3','p18','Horário das 9h, a loja vazia, café na mão.','corte',99,26],['b:rafa','p15','Máquina baixa e contorno marcado.','barba',122,55],
 ['casa','p16','Sábado cheio. Obrigado pela casa.',null,146,102],['b:caio','p1','Risca feita na navalha, do jeito antigo.','corte',170,61]
].map(([q,f,t,s,h,l],i)=>({id:'p'+i,q,f,t,s,h,l,eu:false,sal:false,bar:q[0]=='b'?q.slice(2):{2:'rafa',6:'davi',11:'davi',14:'teo'}[i]||null,com:[]}));
if(!REAL)[[0,4,'Ficou absurdo'],[0,9,'Davi não erra'],[1,2,'Esse óleo tem pra vender aí?'],[1,'b:rafa','Tem sim, dá pra reservar pelo app'],[2,12,'Ficou bom demais'],[4,1,'Quero igual sábado'],[4,8,'Referência'],[6,5,'Oito meses! Respeito'],[8,17,'Topete nota dez'],[11,6,'O risco deu outra cara']].forEach(([i,q,t])=>POSTS[i].com.push({q:typeof q=='number'?'c:'+q:q,t}));
/* No real o autor é 'casa', 'b:<barbeiro>' ou 'c:<cliente>', e o servidor manda o nome que cada um pode ver */
const quem=(q,p)=>REAL?TR.autor(q,p):q=='casa'?{n:NOME,casa:1}:q[0]=='b'?{n:br(q.slice(2)).n,img:'a'+br(q.slice(2)).f,bar:q.slice(2),sel:1}:{n:cl(+q.slice(2)).n,img:cl(+q.slice(2)).f,ini:1,cli:+q.slice(2)};
const STO=REAL?[]:[
 {q:'casa',v:0,it:[{f:'hero',t:'Últimos horários de hoje',ag:1,h:1},{f:'t4',t:'Qual vem no próximo?',enq:['Barba cheia','Rosto limpo'],vt:[31,18],h:3}]},
 {q:'b:rafa',v:0,it:[{f:'t3',t:'Navalha afinada',ag:'rafa',h:2}]},{q:'b:davi',v:0,it:[{f:'t1',t:'Degradê ou tesoura?',enq:['Degradê','Tesoura'],vt:[44,21],h:4}]},{q:'b:gui',v:0,it:[{f:'t2',t:'Finalização do dia',ag:'gui',h:5}]},{q:'c:7',v:0,it:[{f:'corr',t:'Esperando a vez',h:6}]}];
/* Story de barbeiro que não está na equipe não aparece */
if(!REAL)STO.splice(0,STO.length,...STO.filter(s=>s.q[0]!='b'||BR.some(b=>'b:'+b.id==s.q)));

/* ---------- Estado ---------- */
const S=REAL?{eu:null,fila:[],espera:[],reservas:[],notif:[],mod:[],hist:[],avisos:[],textos:{ola:'Seu horário, no ponto.',conv:'Tem cadeira livre',com:'Feed',end:'',conf:'Fechado. Te esperamos.'},prazo:2,aprovar:true,metaCasa:0,indic:0,deps:[],dados:{}}:{eu:null,fila:[],espera:[{cli:9,d:3,bar:'rafa'},{cli:14,d:3,bar:UM}].map(e=>({...e})),reservas:[{id:'r1',cli:12,pid:'ole',ag:null,st:'separado'}],
 notif:[{id:1,g:'Novas',f:['c4','c9'],ic:'joia',t:'<b>Vitor e mais 8</b> curtiram seu comentário',h:'20 min',nova:1},{id:2,g:'Novas',f:['a'+BR[0].f],ic:'cal',t:`<b>Seu horário é hoje às ${hh(H0)}</b> com o ${BR[0].c}`,h:'2 h',nova:1,ac:'conf'},
  {id:3,g:'Ontem',f:['a2'],ic:'camera',t:'<b>Davi</b> publicou um degradê novo',h:'1 d',th:'p2',ac:'com'},{id:4,g:'Ontem',casa:1,ic:'tag',t:'<b>'+NOME+'</b> abriu a promoção Tarde com desconto',h:'1 d',ac:'promo'},
  {id:5,g:'Esta semana',f:['c7','c12','c2'],ic:'msg',t:`<b>Thiago, Igor e mais 3</b> comentaram no corte do ${BR[0].c}`,h:'3 d',th:'p9',ac:'com'},{id:6,g:'Esta semana',casa:1,ic:'star',t:'Você ganhou <b>1 marca</b> no cartão fidelidade',h:'4 d',ac:'fid'}],
 mod:[{id:'m1',tp:'post',q:'c:5',f:'p12',t:'Corte de hoje, valeu Caio',bar:'caio',s:'corte'},{id:'m2',tp:'denuncia',q:'c:10',post:'p14',t:'Foto mostra outra pessoa sem autorização',de:16}],
 hist:[{q:DONO,t:'Criou a promoção Tarde com desconto',h:'Ontem, 18:12'},{q:DONO,t:'Mudou o preço de Barba de R$ 42 para R$ 45',h:'Ontem, 18:05'},{q:BR[0].n,t:'Fechou a tarde de quinta',h:'Seg, 09:20'}],
 avisos:[{t:'Café novo na recepção',txt:'Chegue dez minutos antes e aproveite.',h:'há 12 dias',n:702}],
 textos:{ola:'Seu horário, no ponto.',conv:'Tem cadeira livre hoje',com:'Feed',end:'Endereço de exemplo, 100, Centro',conf:'Fechado. Te esperamos.'},
 prazo:2,aprovar:true,metaCasa:NBARB<5?soma(BR,b=>b.meta):50000,indic:2,deps:[],dados:{}};
const OCULTOS=new Set(),BLOQ=new Set();
