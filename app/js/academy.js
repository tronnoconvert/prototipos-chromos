'use strict';
/* Conqor Academy: uma matéria por dia para quem corta. Só barbeiro e dono veem; os textos ficam em materias.js.
   O dia escolhe a matéria, igual para todas as barbearias, e as que já passaram ficam guardadas */
const ACN='Conqor Academy',ACI=[2026,11,26];
const acDia=()=>{const h=dt(0);return Math.max(0,Math.round((Date.UTC(h.getFullYear(),h.getMonth(),h.getDate())-Date.UTC(...ACI))/864e5))};
const acHoje=()=>MATS[acDia()%MATS.length];
const acAntes=()=>{const k=acDia();return Array.from({length:Math.min(k,MATS.length-1)},(_,i)=>({d:-i-1,m:MATS[(k-i-1)%MATS.length]}))};
const acLeu=(()=>{const c=SLUG+'-academy';let s=[];try{s=JSON.parse(localStorage.getItem(c)||'[]')}catch{}if(!Array.isArray(s))s=[];
 return{tem:i=>s.includes(i),poe:i=>{if(s.includes(i))return;s.push(i);try{localStorage.setItem(c,JSON.stringify(s))}catch{}}}})();
/* Capa viva (escolha do usuário entre 7 layouts): cada dia ocupa a tela inteira e rola para cima */
const acFila=()=>[{d:0,m:acHoje()},...acAntes()];let acK=0;
const acCapa=({d,m})=>{const x=dt(d);return`<section aria-label="${esc(m.t)}">${im(m.f,'')}<div class="ac-x"><time><b>${x.getDate()}</b>${cap(MES[x.getMonth()])}</time><em>${esc(m.tema)}</em><h2>${m.t.split(' ').map((w,i)=>`<i style="--i:${i}">${esc(w)}</i>`).join(' ')}</h2><p>${esc(m.sub)}</p><button data-a="mat:${m.id}">${acLeu.tem(m.id)?'Ler de novo':'Ler agora'}</button></div></section>`};
T.academy=()=>{if(!daEquipe())return T.inicio();const l=acFila();
 return`<div class="ac-v"><div class="ac-r" tabindex="0" aria-label="Matérias, uma por dia">${l.map(acCapa).join('')}</div><div class="ac-c">${A.modo=='barbeiro'?`<header class="cab-c rd-c"><h1>${ACN}</h1><div>${temaI('ib im1')}</div></header>`:cab(ACN)}</div>${l.length>1?`<nav class="ac-g" aria-label="Ir para o dia">${l.slice(0,14).map(({d,m},k)=>`<button data-a="acVai:${k}" aria-label="${diaT(d)}: ${esc(m.t)}"></button>`).join('')}</nav>`:''}</div>`};
X.acVai=k=>{const r=$('.ac-r');r?.scrollTo({top:k*r.clientHeight,behavior:REDUZ?'auto':'smooth'})};
const acLiga=()=>{const r=$('#tela .ac-r'),m=$('#tela .ac-m'),t=$('#tela');
 if(r&&!r.pronto){r.pronto=1;const s=$$('section',r),g=$$('#tela .ac-g button'),on=k=>{acK=k;s.forEach((x,i)=>x.classList.toggle('on',i==k));g.forEach((x,i)=>{const o=i==Math.min(k,g.length-1);x.classList.toggle('on',o);if(o)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')})};
  acK=Math.min(acK,s.length-1);r.scrollTop=acK*r.clientHeight;on(acK);
  r.addEventListener('scroll',()=>{/* Aviso atrasado de uma tela que já saiu: mudaria o dia guardado */if(!r.isConnected)return;const h=r.clientHeight||1,k=Math.min(s.length-1,Math.max(0,Math.round(r.scrollTop/h)));if(k!=acK)on(k);if(!REDUZ)s.forEach((x,i)=>{const p=r.scrollTop/h-i;if(Math.abs(p)<1.1)$('img',x).style.translate=`0 ${p*18}%`})},{passive:true})}
 if(m&&!m.pronto){m.pronto=1;const b=$('.ac-p b',m),f=$('.ac-i img',m),q=()=>{if(!m.isConnected)return t.removeEventListener('scroll',q);const y=t.scrollTop;b.style.transform=`scaleX(${Math.min(1,y/Math.max(1,t.scrollHeight-t.clientHeight))})`;if(!REDUZ)f.style.transform=`translateY(${Math.min(150,y*.35)}px)`};t.addEventListener('scroll',q,{passive:true})}};
{const h=desenha;desenha=x=>{h(x);acLiga()}}
T.mat=i=>{const m=MATS.find(m=>m.id==i);if(!m||!daEquipe())return T.inicio();const l=acFila(),n=l[(l.findIndex(x=>x.m.id==m.id)+1)%l.length].m;
 return`<article class="ac-m"><div class="ac-p"><i><b></b></i></div><div class="ac-i">${im(m.f,'')}<div class="ac-c">${cab('')}</div><div class="ac-it"><em>${esc(m.tema)}</em><h2>${esc(m.t)}</h2></div></div><p class="ac-s">${esc(m.sub)}</p>${m.p.map(x=>`<p>${esc(x)}</p>`).join('')}<aside><b>Para usar na cadeira</b><p>${esc(m.uso)}</p></aside><footer><b>De onde veio</b>${m.fontes.map(f=>`<a href="${esc(f.u)}" target="_blank" rel="noopener noreferrer">${esc(f.n)}</a>`).join('')}</footer>${n.id==m.id?'':`<button class="ac-n" data-a="matN:${n.id}">${im(n.f,'')}<span><small>A seguir</small><b>${esc(n.t)}</b></span></button>`}</article>`};
X.mat=i=>{const k=acFila().findIndex(x=>x.m.id==i);if(k>=0)acK=k;go('mat',i);acLeu.poe(i)};
/* A seguinte entra no lugar da que está aberta: o voltar sempre cai na capa */
X.matN=i=>{A.pilha.pop();X.mat(i);$('#tela').scrollTop=0};
/* O dono já tem cinco botões embaixo: entra por uma faixa no alto da Comunidade Barbers (ou do Feed, enquanto ela não liga) */
const acFaixa=()=>{const m=acHoje();return`<button class="ac-f" data-a="go:academy">${im(m.f,'')}<span><em>${ACN}</em><b>${esc(m.t)}</b></span>${I('next')}</button>`};
{const h=T.comu;T.comu=()=>{const o=h();if(A.modo!='dono')return o;const i=o.indexOf('</header>')+9;return o.slice(0,i)+acFaixa()+o.slice(i)}}
