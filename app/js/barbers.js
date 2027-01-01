'use strict';
/* Comunidade Barbers: só barbeiro e dono veem e publicam, e junta todas as barbearias do aplicativo.
   O Feed continua sendo da barbearia e é o que o cliente vê. As duas listas nunca se misturam: POSTS é do Feed, RPOSTS é da Comunidade Barbers.
   No aplicativo real ela só liga quando o servidor mandar a lista (window.REDE_REAL); até lá a equipe vê o Feed, como antes */
const REDE=!REAL||!!window.REDE_REAL;
/* No painel do computador quem está é o dono, mesmo que o celular da demonstração esteja no modo cliente */
const daEquipe=()=>A.vista=='painel'||A.modo=='barbeiro'||A.modo=='dono';
/* Gente de exemplo de outras barbearias, com inicial no lugar do rosto */
const REDEB=REAL?{}:{
 v1:{n:'Marcelo Dutra',loja:'Barbearia Ponto Certo',cid:'Contagem, MG',esp:'Degradê e navalhado'},
 v2:{n:'Jonas Prado',loja:'Navalha 27',cid:'Campinas, SP',esp:'Barba e toalha quente'},
 v3:{n:'Wesley Amorim',loja:'Barbearia do Cais',cid:'Vitória, ES',esp:'Corte crespo e risco'},
 v4:{n:'Bruna Salles',loja:'Oficina da Barba',cid:'Curitiba, PR',esp:'Tesoura e acabamento'},
 v5:{n:'Íris Camargo',loja:'Barbearia Trilho',cid:'Goiânia, GO',esp:'Clássicos e pigmentação'}};
/* Quem é a pessoa logada aqui dentro: barbeiro com o nome dele; dono que corta também é barbeiro */
const euR=()=>A.modo=='barbeiro'&&A.vista!='painel'?'b:'+EUB:FICHA.donoAtende===true?'b:'+BR[0].id:'dn';
const meuR=q=>/^(b:|dn$)/.test(q);
const quemR=q=>{if(q=='dn')return{n:DONO,img:'dono',loja:NOME,dono:1};if(q[0]=='b'){const b=quem(q);return{...b,loja:NOME,esp:br(q.slice(2)).esp}}const r=REDEB[q.slice(2)];return r?{...r,ini:1,sel:1}:{n:'Barbeiro',ini:1,loja:''}};
const BRq=i=>'b:'+(BR[i]||BR[0]).id;
const RPOSTS=REAL?[]:[
 ['r:v3','p6','Risco feito na mão livre, sem marcar antes.',1,212,[['r:v1','Mão firme demais'],[BRq(1),'Qual lâmina você usou?']]],
 [BRq(1),'p5','Volume em cima e pele na lateral. Duas máquinas e paciência.',3,148,[['r:v4','Transição limpa. Parabéns']]],
 ['r:v2','p3','Barba desenhada na navalha depois da toalha quente.',5,176,[]],
 ['r:v4','p8','Tudo na tesoura. Quem aí ainda faz assim?',9,231,[['r:v2','Aqui toda semana'],['r:v5','Sempre que o cliente deixa']]],
 ['r:v1','p2','Degradê alto em 35 minutos. Dica: comece pela marcação de trás.',20,194,[]],
 [BRq(0),'p15','Máquina baixa e contorno marcado. Aceito dica de pente.',26,97,[['r:v3','Testa o 1,5 aberto na transição']]],
 ['r:v5','p7','Topete clássico para casamento.',31,120,[]],
 ['r:v3','p12','Cabelo crespo pede calma na hora de pentear.',52,143,[]]
].map(([q,f,t,h,l,com],i)=>({id:'rd'+i,rede:1,q,f,t,h,l,eu:false,sal:false,bar:null,s:null,com:com.map(([q,t])=>({q,t}))}));
/* Com um barbeiro só, as duas publicações da casa não podem virar conversa dele com ele mesmo */
if(!REAL&&BR.length==1)RPOSTS.forEach(p=>p.com=p.com.filter(c=>c.q!=p.q));
const redeV=()=>REDE&&daEquipe()?RPOSTS.filter(p=>!OCULTOS.has(p.id)&&!BLOQ.has(p.q)):[];
const publicaR=p=>{const x={id:novoId('rd'),rede:1,h:0,l:0,eu:false,sal:false,com:[],bar:null,s:null,...p,q:euR()};RPOSTS.unshift(x);V++;return x};

/* A tela da equipe */
const telaRede=()=>{const l=redeV();return`<header class="cab-c rd-c"><h1>Comunidade Barbers</h1><div>${temaI('ib im1')}<button class="ib mais" data-a="criar" aria-label="Criar">${I('plus')}</button></div></header>
 <div class="rd-t"><p>Só barbeiros e donos, de todas as barbearias.</p><button data-a="go:feed">Ver o Feed${I('next')}</button></div>
 <div class="feed">${l.map(post).join('')||`<div class="vaz">${I('image')}<h2>Nada publicado ainda</h2><p>Seja o primeiro a mostrar um trabalho.</p></div>`}${l.length?`<p class="dica">${REAL?'Você chegou ao fim.':'Você chegou ao fim. Publicações de exemplo.'}</p>`:''}</div>`};
/* Quem é o barbeiro: barbearia, cidade e os trabalhos dele */
T.rbarb=q=>{const b=quemR(q),l=redeV().filter(p=>p.q==q);return cab(b.dono?'Dono':'Barbeiro')+`<div class="pf-c">${av(b,'gg')}<div><h2>${esc(b.n)}${SELV(b)}</h2><p>${esc([b.loja,b.cid].filter(Boolean).join(', '))}</p>${b.esp?`<p>${esc(b.esp)}</p>`:''}</div>${igIc(q[0]=='r'?(REAL?'':IGEX):q[0]=='b'?igBar(br(q.slice(2))):igCasa(),'de '+b.n)}</div><div class="tt"><h2>Trabalhos</h2></div>${l.length?`<div class="mos tr">${l.map(p=>`<button data-a="verPost:${p.id}" aria-label="Abrir foto">${im(p.f,'')}</button>`).join('')}</div>`:`<div class="vaz">${I('image')}<h2>Nada publicado ainda</h2></div>`}`};
X.verBarb=(a,b)=>go('rbarb',b==null?a:a+':'+b);

/* Onde publicar: a equipe escolhe, o cliente publica sempre no Feed */
const ONDE=[['rede','team','Comunidade Barbers','Só barbeiros e donos, de todas as barbearias'],['feed','grid','Feed','Seus clientes veem']];
const ondeB=(v,a)=>`<fieldset class="ond"><legend>Onde publicar?</legend>${ONDE.map(([k,i,n,d])=>`<button type="button" data-a="${a}:${k}" class="${v==k?'on':''}" aria-pressed="${v==k}">${I(i)}<span><b>${n}</b><small>${d}</small></span><i>${v==k?I('check'):''}</i></button>`).join('')}</fieldset>`;
/* Já vem escolhido só quando a pessoa está dentro de um dos dois. De outra tela, ela decide */
const ondeIni=()=>!REDE||!daEquipe()?'feed':{comu:'rede',rbarb:'rede',feed:'feed'}[topo().t]||null;
X.npO=k=>{npG();A.np.on=k;npR()};
