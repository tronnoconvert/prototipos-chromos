'use strict';
/* Página do barbeiro em capa de revista (escolha do usuário entre 8 layouts em 01/01/2027).
   O texto é do barbeiro: b.pag={t:quem é,c:[{n,t,p}],z:[{k,t}]}, com p = publicação dele no Feed. Sem nada escrito, a capa vale sozinha.
   Quem muda: o próprio barbeiro, na tela de comissão dele, ou o dono, em Equipe */
const PGZ=[['tesoura','Tesoura'],['maquina','Máquina'],['navalha','Navalha'],['barba','Barba'],['final','Finalização'],['cor','Cor e química']],PGT=320,PGC=3;
if(!REAL){const P={rafa:['Aprendi a navalha com o meu avô, na varanda de casa. Barba boa não tem pressa: toalha quente, óleo e só depois a lâmina. Gosto de ouvir antes de começar.',[['Barba cheia','Desenho marcado, sem perder volume','p10'],['Linha da barba','Contorno limpo, feito no detalhe','p3'],['Máquina baixa','Lateral curta com contorno marcado','p15']],[['navalha','Contorno, nuca e barba na toalha quente'],['barba','Desenho, volume e hidratação'],['maquina','Lateral baixa e média']]],
 davi:['Cresci em casa de cabelo crespo e quase ninguém sabia cortar. Fui aprender. Hoje cada degradê meu é feito com calma, olhando o desenho da sua cabeça.',[['Degradê alto','Navalhado na lateral, sem marca','p2'],['Crespo com volume','Forma em cima, pele na lateral','p5'],['Pente e tesoura','Acabamento na mão','p12']],[['maquina','Degradê baixo, médio e alto'],['tesoura','Forma e volume no crespo'],['final','Definição que dura o dia']]],
 caio:['Sou da tesoura. Gosto de corte que continua bonito um mês depois, quando cresce. Me conta a sua rotina e a gente acha o seu.',[['Textura na tesoura','Movimento em cima, sem máquina','p8'],['Topete clássico','Volume com a lateral limpa','p7'],['Risca na navalha','Do jeito antigo','p1']],[['tesoura','Corte inteiro na tesoura e no pente'],['navalha','Risca e acabamento'],['final','Pomada e secador']]],
 gui:['Comecei cortando o cabelo dos meus primos no quintal. Hoje o que me move é ver a pessoa levantar da cadeira mais confiante do que sentou.',[['Social alinhado','Lateral baixa, acabamento limpo','p11']],[['tesoura','Social e textura'],['final','Spray, pomada e secador']]],
 teo:['Fim de tarde é a minha hora. Som baixo, conversa boa e um corte sem invenção.',[['Corte do dia a dia','Prático, para sair e esquecer','p17']],[['maquina','Lateral uniforme'],['tesoura','Em cima, no comprimento que você pedir']]]};
 const ps=f=>POSTS.find(p=>p.f==f)?.id||'';BR.forEach((b,i)=>{const x=P[b.id]||P.gui;/* Onde o barbeiro é uma pessoa de verdade, o texto não inventa a vida dela */
  b.pag={t:FICHA.donoAtende===true&&!i?'Texto de exemplo. Aqui entra o que '+b.c+' escrever: como começou, o que mais gosta de fazer e como é sentar na cadeira dele.':x[0],c:x[1].map(([n,t,f])=>({n,t,p:ps(f)})),z:x[2].map(([k,t])=>({k,t}))}})}
/* Folha no celular, janela no painel */
const pgAbre=f=>A.vista=='painel'?pm(f()):folha(f),pgFecha=()=>{if(A.vista=='painel')pmF();else fechaFolha()};
const pgDe=b=>({t:b?.pag?.t||'',c:b?.pag?.c||[],z:b?.pag?.z||[]}),pgPosts=b=>POSTS.filter(p=>p.bar==b&&!OCULTOS.has(p.id)&&p.f);
T.barb=b=>{const x=br(b),g=pgDe(x),n=proximo(b,45),ps=pgPosts(b),ft=c=>ps.find(p=>p.id==c.p);
 return`<div class="rv" style="--h:${$('#tela').clientHeight||760}px"><section class="rv-c" data-capa>${im(fG(x),x.n)}<button class="ib fl" data-a="volta" aria-label="Voltar">${I('back')}</button>${igIc(igBar(x),'de '+x.c)}<h1 style="--n:${Math.max(3,[...x.c].length)}" aria-label="${esc(x.n)}">${esc(x.c)}</h1>
 <div class="rv-b">${x.esp&&!g.c.length?`<p class="rv-e">${esc(x.esp)}</p>`:''}<div class="rv-l">${g.c.map((c,i)=>`<button data-a="pgVai:${i}"><b>${esc(c.n)}</b>${c.t?`<span>${esc(c.t)}</span>`:''}</button>`).join('')}</div>
 <div class="rv-h"><p><span>${n?'Próximo horário':'Agenda'}</span><b>${n?`${diaT(n.d)} às ${hh(n.t)}`:'Sem horário livre nos próximos dias'}</b></p>${bt('agBar:'+b,'Agendar','pri',`aria-label="Agendar com ${esc(x.c)}"`)}</div></div></section>
 ${g.t?`<section class="rv-t"><h2>${esc(x.n)}</h2><p>${esc(g.t)}</p></section>`:''}
 ${g.c.map((c,i)=>{const p=ft(c);return`<article class="rv-f ${i%2?'d':''} ${p?'':'sf'}" id="rv${i}">${p?`<button data-a="verPost:${p.id}" aria-label="Abrir foto de ${esc(c.n)}">${im(p.f,c.n)}</button>`:''}<div><h3>${esc(c.n)}</h3>${c.t?`<p>${esc(c.t)}</p>`:''}</div></article>`}).join('')}
 ${g.z.length?`<section class="rv-s"><h2>Com o que trabalha</h2>${g.z.map(z=>`<div><b>${esc(PGZ.find(k=>k[0]==z.k)?.[1]||'')}</b><p>${esc(z.t)}</p></div>`).join('')}</section>`:''}
 ${ps.length?`<div class="tt"><h2>Trabalhos</h2></div><div class="mos tr">${ps.map(p=>`<button data-a="verPost:${p.id}" aria-label="Abrir foto">${im(p.f,'')}</button>`).join('')}</div>`:''}
 <div class="pd">${bt('agBar:'+b,'Agendar com '+esc(x.c),'pri')}</div></div>`};
X.pgVai=i=>$('#rv'+i)?.scrollIntoView({behavior:REDUZ?'auto':'smooth',block:'center'});

/* Escrever a página */
const pgPode=b=>!!br(b)&&(A.modo=='barbeiro'?b==EUB:A.modo=='dono'||A.vista=='painel');
X.pgEd=b=>{if(!pgPode(b))return;const x=br(b),g=pgDe(x),ps=pgPosts(b);
 pgAbre(()=>`<h2>${A.modo=='barbeiro'&&A.vista!='painel'?'Minha página':'Página de '+esc(x.c)}</h2><p class="su">É o que o cliente vê ao tocar na ${A.modo=='barbeiro'&&A.vista!='painel'?'sua foto':'foto dele'}. O que ficar vazio não aparece.</p>
 <label class="cp">Quem é você<textarea id="pg-t" rows="5" maxlength="${PGT}" placeholder="Como começou, o que gosta de fazer, como é sentar na sua cadeira">${esc(g.t)}</textarea></label>
 <h3 class="pg-h">Cortes que você mais gosta</h3>${Array.from({length:PGC},(_,i)=>{const c=g.c[i]||{};return`<fieldset class="pg-c"><legend>Corte ${i+1}</legend>${inp('pg-n'+i,'Nome',`maxlength="28" value="${esc(c.n||'')}" placeholder="${['Ex.: degradê médio','Ex.: barba desenhada','Ex.: corte na tesoura'][i]}"`)}${inp('pg-d'+i,'Uma frase',`maxlength="70" value="${esc(c.t||'')}"`)}${ps.length?`<div class="pg-p" role="radiogroup" aria-label="Foto do corte ${i+1}">${ps.slice(0,12).map(p=>`<label><input type="radio" name="pg-f${i}" value="${p.id}" ${p.id==c.p?'checked':''}>${im(p.f,'Foto do Feed')}</label>`).join('')}</div>`:''}</fieldset>`}).join('')}
 <p class="su">${ps.length?'As fotos são as que você publicou no Feed.':'Publique fotos no Feed para escolher uma para cada corte.'}</p>
 <h3 class="pg-h">Com o que você trabalha</h3>${PGZ.map(([k,n])=>{const z=g.z.find(z=>z.k==k);return`<div class="pg-z"><label class="chk"><input type="checkbox" value="${k}" ${z?'checked':''}><span>${n}</span></label><input id="pg-z-${k}" maxlength="60" value="${esc(z?.t||'')}" placeholder="Uma frase, se quiser" aria-label="Frase sobre ${n}"></div>`}).join('')}${bt('pgOk:'+b,'Salvar','pri')}`)};
X.pgOk=b=>{if(!pgPode(b)||!$('#pg-t'))return;const x=br(b),de=x.pag,c=[];
 for(let i=0;i<PGC;i++){const n=val('pg-n'+i),t=val('pg-d'+i),p=$(`[name=pg-f${i}]:checked`)?.value||'';if(!n&&t)return avisa(`Escreva o nome do corte ${i+1}`);if(n)c.push({n,t,p})}
 const z=$$('.pg-z').filter(d=>$('[type=checkbox]',d).checked).map(d=>{const k=$('[type=checkbox]',d).value;return{k,t:val('pg-z-'+k)}});
 x.pag={t:val('pg-t'),c,z};pgFecha();fez(`Mudou a página de ${x.c}`,()=>x.pag=de)};
/* Onde se abre: comissão do barbeiro e Equipe do dono */
{const h=T.bcom;T.bcom=()=>h().replace('<p class="dica">O barbeiro vê',()=>`<button class="pg-l" data-a="pgEd:${EUB}">${avB(EUB)}<span><b>Minha página</b><small>${pgDe(br(EUB)).t?'Mude o texto, os cortes e as fotos':'Conte quem é você e mostre os seus cortes'}</small></span>${I('next')}</button><p class="dica">O barbeiro vê`)}
{const q=Q.equipe;Q.equipe=()=>q().replace(/<button class="bt" data-a="verAg:([^"]+)">/g,(m,b)=>`<button class="bt" data-a="pgEd:${b}">Página</button>${m}`)}
