'use strict';
/* Dados de exemplo e regras de negócio. Tudo vive só na memória: recarregar a página recomeça. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let _s=20267;const rnd=()=>{_s|=0;_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const um=a=>a[Math.floor(rnd()*a.length)],ent=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const brl=(v,c)=>'R$\u00a0'+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:c??(v%1?2:0),maximumFractionDigits:c??2});
const brl0=v=>(v<0?'-':'')+'R$\u00a0'+Math.round(Math.abs(v)).toLocaleString('pt-BR');
const num=v=>Number(v).toLocaleString('pt-BR'),pct=v=>Math.round(v*100)+'%';
const soma=(a,f)=>a.reduce((t,x)=>t+f(x),0);

/* ---------- Tempo: dia 0 = hoje (ou o próximo dia aberto); a hora da demonstração é fixa ---------- */
const AG=14*60+20;
const feriado=d=>[[1,0],[21,3],[1,4],[7,8],[12,9],[2,10],[15,10],[25,11]].some(([a,b])=>d.getDate()==a&&d.getMonth()==b);
const BASE=(()=>{const d=new Date();d.setHours(12,0,0,0);while(d.getDay()==0||feriado(d))d.setDate(d.getDate()+1);return d})();
const _dt={};const dt=d=>_dt[d]||(_dt[d]=(()=>{const x=new Date(BASE);x.setDate(x.getDate()+d);return x})());
const wd=d=>dt(d).getDay();
const SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],SE3=['dom','seg','ter','qua','qui','sex','sáb'],MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],ME3=MES.map(m=>m.slice(0,3));
const aberto=d=>wd(d)==0||feriado(dt(d))?null:wd(d)==6?[540,1080]:[540,1200];
const hh=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.round(m%60)).padStart(2,'0');
const durT=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
const cap=s=>s[0].toUpperCase()+s.slice(1);
const diaT=d=>d==0?'Hoje':d==1?'Amanhã':d==-1?'Ontem':cap(SE3[wd(d)])+', '+dt(d).getDate()+' '+ME3[dt(d).getMonth()];
const diaL=d=>`${SEM[wd(d)]}, ${dt(d).getDate()} de ${MES[dt(d).getMonth()]}`;
const dma=d=>String(dt(d).getDate()).padStart(2,'0')+'/'+String(dt(d).getMonth()+1).padStart(2,'0');
const falta=(d,m)=>{let t=d*1440+m-AG;if(t<0)return'agora';if(t<60)return t+' min';if(t<1440)return durT(t);const k=Math.floor(t/1440);return k+(k>1?' dias':' dia')};

/* ---------- Cadastros ---------- */
const SV=[
 {id:'corte',n:'Corte',dur:45,preco:60,foto:'s_corte',txt:'Máquina e tesoura, lavagem inclusa'},
 {id:'combo',n:'Corte e barba',dur:75,preco:95,foto:'s_combo',txt:'O completo, com toalha quente'},
 {id:'barba',n:'Barba',dur:30,preco:45,foto:'s_barba',txt:'Navalha, toalha quente e balm'},
 {id:'acab',n:'Acabamento',dur:15,preco:25,foto:'s_acab',txt:'Nuca, pezinho e contorno'},
 {id:'sobr',n:'Sobrancelha',dur:15,preco:25,foto:'s_sobr',txt:'Limpeza na navalha'},
 {id:'inf',n:'Corte infantil',dur:30,preco:50,foto:'s_inf',txt:'Até 12 anos'},
 {id:'cam',n:'Camuflagem de brancos',dur:45,preco:80,foto:'s_cam',txt:'Tom natural, sem marcar'}
].map(s=>({...s,on:true,bars:['rafa','davi','caio','teo','gui']}));
const BR=[
 {id:'rafa',n:'Rafa Nunes',c:'Rafa',esp:'Navalha e barba cheia',f:'1',j:[600,1140],alm:720,com:.45,cor:'#257de0',meta:11000,folga:null},
 {id:'davi',n:'Davi Rocha',c:'Davi',esp:'Degradê e cabelo crespo',f:'2',j:[540,1080],alm:780,com:.45,cor:'#f47230',meta:11000,folga:null},
 {id:'caio',n:'Caio Lima',c:'Caio',esp:'Tesoura e cortes clássicos',f:'3',j:[660,1200],alm:840,com:.4,cor:'#00b894',meta:10000,folga:1},
 {id:'teo',n:'Téo Martins',c:'Téo',esp:'Infantil e camuflagem',f:'4',j:[540,1080],alm:720,com:.4,cor:'#6a4ce2',meta:9000,folga:2},
 {id:'gui',n:'Gui Torres',c:'Gui',esp:'Social e finalização',f:'5',j:[600,1140],alm:780,com:.4,cor:'#d6457f',meta:9000,folga:4}];
const PR=[
 {id:'pom',n:'Pomada matte',preco:55,custo:22,est:14,min:6,cor:'#2b2b2d',tp:'lata',txt:'Fixação forte, sem brilho. 100 g'},
 {id:'ole',n:'Óleo de barba',preco:48,custo:18,est:9,min:6,cor:'#4a2c1c',tp:'gota',txt:'Hidrata sem pesar. 30 ml'},
 {id:'sha',n:'Shampoo 2 em 1',preco:42,custo:16,est:11,min:5,cor:'#23302c',tp:'frasco',txt:'Cabelo e barba. 250 ml'},
 {id:'bal',n:'Balm pós-barba',preco:52,custo:20,est:4,min:5,cor:'#c3c3c9',tp:'lata',txt:'Acalma depois da navalha. 60 g'},
 {id:'ton',n:'Tônico capilar',preco:68,custo:28,est:7,min:4,cor:'#35404d',tp:'gota',txt:'Uso diário. 60 ml'},
 {id:'pen',n:'Pente de madeira',preco:35,custo:11,est:3,min:4,cor:'#8a5a34',tp:'pente',txt:'Dentes largos, não quebra o fio'},
 {id:'kit',n:'Kit barba completa',preco:139,custo:62,est:5,min:3,cor:'#a8833d',tp:'kit',txt:'Óleo, balm e pente na caixa'},
 {id:'vale',n:'Vale-presente',preco:100,custo:0,est:99,min:0,cor:'#d6d6db',tp:'vale',txt:'Vale serviço ou produto. Sai com código'}].map(p=>({...p,on:true}));
const PL=[
 {id:'ritmo',n:'Plano Ritmo',preco:149,txt:'Até 3 cortes por mês',tem:['3 cortes por mês','Prioridade na lista de espera']},
 {id:'cont',n:'Plano Contínuo',preco:199,txt:'Cortes sem limite',tem:['Cortes sem limite','10% nos produtos','Prioridade na lista de espera']},
 {id:'comp',n:'Plano Completo',preco:299,txt:'Corte e barba sem limite',tem:['Corte e barba sem limite','15% nos produtos','Um convidado por mês']}];
BR.splice(NBARB);
/* Preços, nomes e equipe podem mudar na ficha de cada barbearia */
SV.forEach(s=>Object.assign(s,FICHA.servicos[s.id]));BR.forEach(b=>Object.assign(b,FICHA.equipe[b.id]));/* Dono que também corta: ele é o primeiro barbeiro, com o nome e a foto dele */
if(FICHA.donoAtende===true)Object.assign(BR[0],{n:DONO,c:DONO,esp:'Barbeiro',...(FICHA.fotoDono?{f:'dono'}:{})});SV.forEach(s=>s.bars=s.bars.filter(i=>BR.some(b=>b.id==i)));
const PG={pix:['Pix',0],debito:['Débito',.012],credito:['Crédito',.03],dinheiro:['Dinheiro',0]};
const REFPLANO=45,COMPROD=.1;
const sv=i=>SV.find(x=>x.id==i),br=i=>BR.find(x=>x.id==i)||BR[0],pr=i=>PR.find(x=>x.id==i),pl=i=>PL.find(x=>x.id==i);
const tabela=a=>soma(a,i=>sv(i).preco),duracao=a=>soma(a,i=>sv(i).dur),nomes=a=>a.map(i=>sv(i).n).join(' + ');

/* ---------- Clientes ---------- */
const N1='Lucas André Gabriel Pedro Vitor Bruno Gustavo Thiago Mateus Marcelo Sérgio Paulo Igor Samuel Otávio Renan Fábio Arthur Diego Felipe Henrique João Leandro Murilo Nathan Rodrigo Saulo Tiago Wesley Yuri'.split(' '),
 N2='Andrade Barbosa Cardoso Dias Esteves Ferraz Gomes Hollanda Iglesias Jardim Klein Lopes Moraes Neves Oliveira Prado Queiroz Reis Siqueira Tavares Uchoa Viana Wagner Xavier Zanetti'.split(' ');
const CLI=[];
for(let i=0;i<720;i++){const a=i%30,b=(i*7+Math.floor(i/30)*3)%25;
 CLI.push({id:i,n:N1[a]+' '+N2[i==0?0:b],f:i<18?'c'+i:null,tel:'(00) 90000-'+String(1000+i*11%9000).slice(-4),nasc:[ent(1,28),ent(1,12),ent(1968,2006)],int:Math.min(60,Math.max(14,Math.round(24+(rnd()+rnd()+rnd()-1.5)*18))),pref:um(['rafa','rafa','davi','davi','caio','teo']),gosto:um(['corte','corte','corte','combo','combo','combo','barba','inf','corte']),plano:null,nota:'',desde:i<560?-400:-Math.floor(rnd()*115),fid:ent(0,11),_px:0})}
CLI[0].nasc=[14,3,1994];CLI[0].cpf='12345678909';CLI[0].pref='rafa';CLI[0].gosto='combo';CLI[0].desde=-420;CLI[0].fid=7;
CLI[0].nota='Máquina 1 na lateral, subindo pra 2. Tesoura em cima, sem tirar volume. Barba quadrada, sem afinar o bigode.';
CLI[3].nota='Prefere tesoura. Não usar máquina abaixo do 3.';CLI[7].nota='Risco na lateral só quando pedir.';CLI[11].nota='Pele sensível: sem loção com álcool.';
for(let i=1;i<=Math.round(44*NBARB/5);i++){const c=CLI[i*9%560+1];c.plano=um(['ritmo','cont','cont','comp']);c.pdia=ent(0,29);c.int=ent(10,16);if(c.plano=='comp')c.gosto='combo';else c.gosto='corte'}
CLI.forEach(c=>c._px=c.desde>-130?c.desde:-122+Math.floor(rnd()*c.int));
/* Clientes do quinto barbeiro: sorteio à parte, para a agenda dos outros quatro continuar igual */
const _s1=_s,NB=CLI.length;_s=5501;for(let i=0;i<90;i++)CLI.push({id:NB+i,n:N1[i%30]+' '+['Silva','Souza','Santos'][Math.floor(i/30)],f:null,tel:'(00) 90000-'+String(1000+(NB+i)*11%9000).slice(-4),nasc:[ent(1,28),ent(1,12),ent(1968,2006)],int:ent(15,32),pref:'gui',gosto:um(['corte','corte','corte','combo','barba']),plano:null,nota:'',desde:i<70?-400:-ent(1,110),fid:ent(0,11),_px:-122+ent(0,28)});_s=_s1;
CLI.forEach(c=>{if(!BR.some(b=>b.id==c.pref))c.pref=BR[c.id%BR.length].id});
/* Equipe menor atende menos gente: o resto dos clientes de exemplo não existe */
if(NBARB<5)CLI.forEach(c=>{if(c.id>18&&!c.plano&&c.id%5>=NBARB)c._fim=1});
const cl=i=>CLI[i];const pnome=c=>c.n.split(' ')[0];

/* ---------- Agenda ---------- */
let V=1,_id=1;const AGS=[],DIA={};
const doDia=(d,b)=>(DIA[d]||[]).filter(a=>!b||a.bar==b);
let PRONTO=0;
const add=a=>{a.id=a.id||'a'+_id++;if(PRONTO&&!a.tipo&&a.orig=='app'){a.novo=1;a.ord=++PRONTO}AGS.push(a);(DIA[a.d]=DIA[a.d]||[]).push(a);V++;return a};
const tira=a=>{AGS.splice(AGS.indexOf(a),1);DIA[a.d].splice(DIA[a.d].indexOf(a),1);V++};
const muda=(a,p)=>{const old={};for(const k in p)old[k]=a[k];if('d'in p&&p.d!=a.d){DIA[a.d].splice(DIA[a.d].indexOf(a),1);(DIA[p.d]=DIA[p.d]||[]).push(a)}Object.assign(a,p);V++;return old};
const ag=i=>AGS.find(a=>a.id==i);
const vivo=a=>a.st!='cancelado'&&a.st!='falta';
const jornada=(b,d)=>{const o=aberto(d),x=br(b);if(!o||x.folga===wd(d))return null;return[Math.max(o[0],wd(d)==6?540:x.j[0]),Math.min(o[1],wd(d)==6?1080:x.j[1])]};
/* Regra central: ninguém divide o mesmo horário do mesmo barbeiro. No app real quem garante é o servidor. */
const cabe=(b,d,ini,dur,menos)=>{const j=jornada(b,d);if(!j||ini<j[0]||ini+dur>j[1])return false;const al=br(b).alm;if(ini<al+60&&ini+dur>al)return false;return!doDia(d,b).some(a=>a.id!=menos&&vivo(a)&&ini<a.ini+a.dur&&ini+dur>a.ini)};
/* Com um barbeiro só, não existe "qualquer um": é sempre ele */
const UM=BR.length<2?BR[0].id:'any';
/* Só entra em "qualquer um" quem faz todos os serviços pedidos */
const faz=(b,svs)=>!svs||svs.every(i=>!sv(i)||sv(i).bars.includes(b));
const livres=(b,d,dur,menos,svs)=>{const bs=b=='any'||!b?BR.map(x=>x.id).filter(x=>faz(x,svs)):[b],o={};if(!aberto(d))return[];
 for(const x of bs){const fins=new Set(doDia(d,x).filter(vivo).map(a=>a.ini+a.dur));for(let t=540;t<1200;t+=15){if(d<0||d==0&&t<AG+10)continue;if((t%30==0||fins.has(t))&&cabe(x,d,t,dur,menos))(o[t]=o[t]||[]).push(x)}}
 return Object.keys(o).map(t=>({t:+t,bs:o[t]}))};
const proximo=(b,dur,svs)=>{for(let d=0;d<21;d++){const l=livres(b,d,dur,null,svs);if(l.length)return{d,...l[0]}}return null};

/* Promoções mexem no preço de verdade */
const PROMO=[{id:1,t:'Tarde com desconto',txt:'Segunda a quinta, das 13h às 16h: 15% a menos em qualquer serviço.',dias:[1,2,3,4],h0:780,h1:960,desc:.15,on:true,usos:0},{id:2,t:'Dose dupla',txt:'Pai e filho no mesmo dia: 20% no corte infantil. Combine no balcão.',dias:[6],h0:540,h1:720,desc:0,on:false,usos:0}];
const promoDe=(d,t)=>PROMO.find(p=>p.on&&p.desc&&p.dias.includes(wd(d))&&t>=p.h0&&t<p.h1);
const cobre=(c,svs)=>{if(!c||!c.plano)return false;const ok=c.plano=='comp'?['corte','barba','combo']:['corte'];return svs.every(s=>ok.includes(s))};
/* Presente do cliente: vale para um horário, até a data, e não soma com promoção (fica o menor preço). Cancelou, o presente volta. */
const PRESG={},presDe=(c,d,menos)=>{const g=c&&PRESG[c.id];return g&&d<=g.ate&&!AGS.some(a=>a.pres&&a.cli==c.id&&a.id!=menos&&a.st!='cancelado')?g:null};
const precoDe=(svs,d,t,c,menos)=>{const tb=tabela(svs);if(cobre(c,svs))return{tab:tb,val:0,plano:true};const p=promoDe(d,t),r=p?{tab:tb,val:Math.round(tb*(1-p.desc)),promo:p}:{tab:tb,val:tb},g=presDe(c,d,menos);if(!g)return r;if(g.tp=='mimo')return{...r,pres:g.txt};const v=Math.max(0,Math.round(g.tp=='pct'?tb*(1-g.v/100):tb-g.v));return v<r.val?{tab:tb,val:v,pres:g.txt}:r};

/* ---------- Histórico gerado ---------- */
const VENDAS=[],PLPG=[],H0=wd(0)==6?990:1050; /* horário de exemplo do Lucas */
(function(){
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
})();

/* Contas da casa: repetem a cada 30 dias */
const CT=[];[['Aluguel do ponto',4800,-12,'Espaço'],['Recepção (salário e encargos)',3100,-8,'Equipe'],['Impostos',2700,-5,'Impostos'],['Reposição de produtos',1900,-17,'Estoque'],['Energia',980,-10,'Espaço'],['Marketing',850,-20,'Marketing'],['Limpeza e toalhas',920,-3,'Espaço'],['Água e internet',410,-14,'Espaço'],['Manutenção das cadeiras',460,-23,'Espaço']].forEach(([n,v,d,cat])=>{if(NBARB<3&&cat=='Equipe')return;if(NBARB<5)v=Math.max(60,Math.round(v*(.1+.18*NBARB)/10)*10);for(let k=-3;k<=1;k++)CT.push({id:'c'+_id++,n,v,d:d+k*30,cat,pago:k<=0,dp:k<=0?d+k*30:null})});

/* Confirmação automática: texto pronto pelo WhatsApp, nos dois planos. O dono escolhe quantas horas antes.
   De noite não sai mensagem: o que cairia entre 21h e 8h sai às 20h do dia anterior ao horário. */
const CF={on:true,h:6,txt:'Oi, {nome}! Seu horário é {dia} às {hora}, com {barbeiro}. Confirme ou mude aqui: {link}'},cfT=h=>h==1?'1 hora':h+' horas';
const cfQ=a=>{let d=a.d,t=a.ini-CF.h*60,n=0;while(t<0){t+=1440;d--}if(t<480){d--;t=1200;n=1}else if(t>=1260){t=1200;n=1}return{d,t,n}};
const cfMsg=a=>{const q=cfQ(a),v={nome:(a.para||cl(a.cli).n).split(' ')[0],dia:a.d==q.d?'hoje':a.d==q.d+1?'amanhã':'dia '+dma(a.d),hora:hh(a.ini),barbeiro:br(a.bar).c,servico:nomes(a.svs),link:'conqor.com.br/'+SLUG};return CF.txt.replace(/\{(\w+)\}/g,(m,k)=>v[k]??m)};

/* ---------- Contas ---------- */
const memo=(f)=>{const m={};let v=0;return(...a)=>{if(v!=V){for(const k in m)delete m[k];v=V}const k=a.join('|');return k in m?m[k]:m[k]=f(...a)}};
/* Uma linha por dinheiro que entrou. Vendas, financeiro, equipe e visão geral somam daqui. */
const linhas=memo(()=>{const L=[];
 for(const a of AGS)if(a.st=='feito'&&!a.tipo){if(!a.plano||a.valor-a.desc>0)L.push({d:a.d,min:a.ini+a.dur,tp:'serv',t:nomes(a.svs),cli:a.cli,bar:a.bar,pag:a.pag,val:a.valor-a.desc,ag:a.id});a.prods.forEach(([p,q,v])=>L.push({d:a.d,min:a.ini+a.dur,tp:'prod',t:pr(p).n,pid:p,q,cli:a.cli,bar:a.bar,pag:a.pag,val:v*q}))}
 for(const x of VENDAS)x.itens.forEach(([p,q,v])=>L.push({d:x.d,min:x.min,tp:'prod',t:pr(p).n,pid:p,q,cli:x.cli,bar:x.bar,pag:x.pag,val:v*q}));
 for(const g of PLPG)if(g.st=='pago')L.push({d:g.dp??g.d,min:540,tp:'plano',t:pl(g.plano).n,cli:g.cli,bar:null,pag:'credito',val:g.val});
 return L.sort((a,b)=>b.d-a.d||b.min-a.min)});
const lin=memo((d0,d1)=>linhas().filter(l=>l.d>=d0&&l.d<=d1));
const fat=(d0,d1)=>{const L=lin(d0,d1),f=t=>soma(L.filter(l=>l.tp==t),l=>l.val);const s=f('serv'),p=f('prod'),g=f('plano');return{serv:s,prod:p,plano:g,tot:s+p+g}};
const atend=memo((d0,d1,b)=>AGS.filter(a=>!a.tipo&&a.d>=d0&&a.d<=d1&&(!b||a.bar==b)));
const feitos=(d0,d1,b)=>atend(d0,d1,b||'').filter(a=>a.st=='feito');
/* Comissão, linha por linha. t é a porcentagem que valia quando foi feito: a guardada no item (tc) ou a atual do barbeiro.
   b.com vale para serviços e b.cp guarda a de cada produto; sem nada em b.cp, vale COMPROD. */
const cpDe=(t,p)=>t.cp?.[p]??COMPROD;
const comL=memo((b,d0,d1)=>{const x=br(b),L=[],poe=(d,tp,n,pid,q,base,tx,x)=>L.push({d,tp,t:n,pid,q,base,tx,val:base*tx,...x}),prods=(d,l,t,x)=>l.forEach(([p,q,v])=>poe(d,'prod',pr(p).n,p,q,v*q,cpDe(t,p),x));
 for(const a of feitos(d0,d1,b)){const t=a.tc||x;poe(a.d,a.plano?'plano':'serv',nomes(a.svs),'',1,a.plano?REFPLANO:a.valor-a.desc,t.com,{min:a.ini,cli:a.cli,pag:a.plano?'':a.pag,dur:a.dur});prods(a.d,a.prods,t,{min:a.ini+a.dur,cli:a.cli,pag:a.pag})}
 for(const v of VENDAS)if(v.bar==b&&v.d>=d0&&v.d<=d1)prods(v.d,v.itens,v.tc||x,{min:v.min,cli:v.cli,pag:v.pag});return L});
const comis=(b,d0,d1)=>soma(comL(b,d0,d1),l=>l.val);
/* Muda a porcentagem só daqui para a frente. Devolve a função que desfaz */
const txMuda=(i,n)=>{const b=br(i),o={com:b.com,cp:b.cp},t={com:b.com,cp:{...b.cp}},m=[...AGS.filter(a=>a.bar==i&&a.st=='feito'&&!a.tc),...VENDAS.filter(v=>v.bar==i&&!v.tc)];m.forEach(a=>a.tc=t);Object.assign(b,n);return()=>{m.forEach(a=>delete a.tc);Object.assign(b,o)}};
const comisT=(d0,d1)=>soma(BR,b=>comis(b.id,d0,d1)),taxas=(d0,d1)=>soma(lin(d0,d1),l=>l.val*(PG[l.pag]?.[1]||0));
const contas=(d0,d1)=>CT.filter(c=>c.pago&&c.dp>=d0&&c.dp<=d1);
const result=(d0,d1)=>{const e=fat(d0,d1),co=comisT(d0,d1),tx=taxas(d0,d1),ct=soma(contas(d0,d1),c=>c.v);return{...e,co,tx,ct,sai:co+tx+ct,res:e.tot-co-tx-ct}};
const capac=(d0,d1,b)=>{let m=0;for(let d=d0;d<=d1;d++)for(const x of BR)if(!b||x.id==b){const j=jornada(x.id,d);if(j)m+=j[1]-j[0]-60;m-=soma(doDia(d,x.id).filter(a=>a.tipo),a=>a.dur)}return m};
const ocup=memo((d0,d1,b)=>{const c=capac(d0,d1,b);return c?soma(atend(d0,d1,b||'').filter(vivo),a=>a.dur)/c:0});
const ticket=(d0,d1,b)=>{const f=feitos(d0,d1,b).filter(a=>!a.plano);return f.length?soma(f,a=>a.valor-a.desc+soma(a.prods,p=>p[1]*p[2]))/f.length:0};
const ficha=memo(i=>{const c=cl(i),v=AGS.filter(a=>a.cli==i&&!a.tipo),f=v.filter(a=>a.st=='feito').sort((a,b)=>b.d-a.d),mais=(k)=>{const m={};f.forEach(a=>[].concat(a[k]).forEach(x=>m[x]=(m[x]||0)+1));return Object.keys(m).sort((a,b)=>m[b]-m[a])[0]};
 return{vis:f,n:f.length,gasto:soma(linhas().filter(l=>l.cli===c.id),l=>l.val),ult:f[0]?.d,falt:v.filter(a=>a.st=='falta').length,sv:mais('svs'),bar:mais('bar'),fut:v.filter(a=>a.st=='ok'&&(a.d>0||a.d==0&&a.ini>=AG)).sort((a,b)=>a.d-b.d||a.ini-b.ini)}});
const sumidos=memo(()=>{const u={},f={};for(const a of AGS)if(!a.tipo){if(a.st=='feito'&&(u[a.cli]??-999)<a.d)u[a.cli]=a.d;if(a.st=='ok')f[a.cli]=1}return CLI.filter(c=>u[c.id]!=null&&!f[c.id]&&-u[c.id]>c.int*1.6).map(c=>({c,dias:-u[c.id]})).sort((a,b)=>b.dias-a.dias)});
/* Retorno: de quem cortou entre 60 e 31 dias atrás, quantos voltaram em até 30 dias */
const retorno=memo(()=>{let b=0,v=0,iv=0,n=0;const m={};for(const a of AGS)if(a.st=='feito'&&!a.tipo)(m[a.cli]=m[a.cli]||[]).push(a.d);for(const k in m){const s=m[k].sort((x,y)=>x-y);s.forEach((d,i)=>{if(d>=-60&&d<=-31){b++;if(s[i+1]!=null&&s[i+1]-d<=30)v++}if(i&&d>-60){iv+=d-s[i-1];n++}})}return{taxa:v/b,int:iv/n}});
const vendProd=(p,d0,d1)=>soma(lin(d0,d1).filter(l=>l.pid==p),l=>l.q);

/* ---------- Comunidade ---------- */
const POSTS=[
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
[[0,4,'Ficou absurdo'],[0,9,'Davi não erra'],[1,2,'Esse óleo tem pra vender aí?'],[1,'b:rafa','Tem sim, dá pra reservar pelo app'],[2,12,'Ficou bom demais'],[4,1,'Quero igual sábado'],[4,8,'Referência'],[6,5,'Oito meses! Respeito'],[8,17,'Topete nota dez'],[11,6,'O risco deu outra cara']].forEach(([i,q,t])=>POSTS[i].com.push({q:typeof q=='number'?'c:'+q:q,t}));
const quem=q=>q=='casa'?{n:NOME,casa:1}:q[0]=='b'?{n:br(q.slice(2)).n,img:'a'+br(q.slice(2)).f,bar:q.slice(2),sel:1}:{n:cl(+q.slice(2)).n,img:cl(+q.slice(2)).f,ini:1,cli:+q.slice(2)};
const STO=[
 {q:'casa',v:0,it:[{f:'hero',t:'Últimos horários de hoje',ag:1,h:1},{f:'t4',t:'Qual vem no próximo?',enq:['Barba cheia','Rosto limpo'],vt:[31,18],h:3}]},
 {q:'b:rafa',v:0,it:[{f:'t3',t:'Navalha afinada',ag:'rafa',h:2}]},{q:'b:davi',v:0,it:[{f:'t1',t:'Degradê ou tesoura?',enq:['Degradê','Tesoura'],vt:[44,21],h:4}]},{q:'b:gui',v:0,it:[{f:'t2',t:'Finalização do dia',ag:'gui',h:5}]},{q:'c:7',v:0,it:[{f:'corr',t:'Esperando a vez',h:6}]}];
/* Story de barbeiro que não está na equipe não aparece */
STO.splice(0,STO.length,...STO.filter(s=>s.q[0]!='b'||BR.some(b=>'b:'+b.id==s.q)));

/* ---------- Estado ---------- */
const S={eu:null,fila:[],espera:[{cli:9,d:3,bar:'rafa'},{cli:14,d:3,bar:UM}].map(e=>({...e})),reservas:[{id:'r1',cli:12,pid:'ole',ag:null,st:'separado'}],
 notif:[{id:1,g:'Novas',f:['c4','c9'],ic:'joia',t:'<b>Vitor e mais 8</b> curtiram seu comentário',h:'20 min',nova:1},{id:2,g:'Novas',f:['a'+BR[0].f],ic:'cal',t:`<b>Seu horário é hoje às ${hh(H0)}</b> com o ${BR[0].c}`,h:'2 h',nova:1,ac:'conf'},
  {id:3,g:'Ontem',f:['a2'],ic:'camera',t:'<b>Davi</b> publicou um degradê novo',h:'1 d',th:'p2',ac:'com'},{id:4,g:'Ontem',casa:1,ic:'tag',t:'<b>'+NOME+'</b> abriu a promoção Tarde com desconto',h:'1 d',ac:'promo'},
  {id:5,g:'Esta semana',f:['c7','c12','c2'],ic:'msg',t:`<b>Thiago, Igor e mais 3</b> comentaram no corte do ${BR[0].c}`,h:'3 d',th:'p9',ac:'com'},{id:6,g:'Esta semana',casa:1,ic:'star',t:'Você ganhou <b>1 marca</b> no cartão fidelidade',h:'4 d',ac:'fid'}],
 mod:[{id:'m1',tp:'post',q:'c:5',f:'p12',t:'Corte de hoje, valeu Caio',bar:'caio',s:'corte'},{id:'m2',tp:'denuncia',q:'c:10',post:'p14',t:'Foto mostra outra pessoa sem autorização',de:16}],
 hist:[{q:DONO,t:'Criou a promoção Tarde com desconto',h:'Ontem, 18:12'},{q:DONO,t:'Mudou o preço de Barba de R$ 42 para R$ 45',h:'Ontem, 18:05'},{q:BR[0].n,t:'Fechou a tarde de quinta',h:'Seg, 09:20'}],
 avisos:[{t:'Café novo na recepção',txt:'Chegue dez minutos antes e aproveite.',h:'há 12 dias',n:702}],
 textos:{ola:'Seu horário, no ponto.',conv:'Tem cadeira livre hoje',com:'Comunidade',end:'Endereço de exemplo, 100, Centro',conf:'Fechado. Te esperamos.'},
 prazo:2,aprovar:true,caixa:{aberto:true,troco:200,fecho:null},metaCasa:NBARB<5?soma(BR,b=>b.meta):50000,indic:2,deps:[],dados:{}};
const OCULTOS=new Set(),BLOQ=new Set();
