'use strict';
/* Conqor Academy: uma matéria por dia para quem corta. Só barbeiro e dono veem; os textos ficam em materias.js.
   O dia escolhe a matéria, igual para todas as barbearias, e as que já passaram ficam guardadas */
const ACN='Conqor Academy',ACI=[2026,11,26];
const acDia=()=>{const h=dt(0);return Math.max(0,Math.round((Date.UTC(h.getFullYear(),h.getMonth(),h.getDate())-Date.UTC(...ACI))/864e5))};
const acHoje=()=>MATS[acDia()%MATS.length];
const acAntes=()=>{const k=acDia();return Array.from({length:Math.min(k,MATS.length-1)},(_,i)=>({d:-i-1,m:MATS[(k-i-1)%MATS.length]}))};
const acLeu=(()=>{const c=SLUG+'-academy';let s=[];try{s=JSON.parse(localStorage.getItem(c)||'[]')}catch{}if(!Array.isArray(s))s=[];
 return{tem:i=>s.includes(i),poe:i=>{if(s.includes(i))return;s.push(i);try{localStorage.setItem(c,JSON.stringify(s))}catch{}}}})();
const acMin=m=>Math.max(1,Math.round(m.p.join(' ').split(/\s+/).length/170))+' min de leitura';
T.academy=()=>{if(!daEquipe())return T.inicio();const m=acHoje(),l=acAntes(),c=`<h1>${ACN}</h1><div>${temaI('ib im1')}</div>`;
 return`${A.modo=='barbeiro'?`<header class="cab-c rd-c">${c}</header>`:cab(ACN)}<p class="ac-d">${cap(diaL(0))}</p>
 <button class="ac-h" data-a="mat:${m.id}">${im(m.f,'')}<span><em>${esc(m.tema)}</em><b>${esc(m.t)}</b><small>${esc(m.sub)}</small><i>${acLeu.tem(m.id)?I('check')+'Lida':acMin(m)}</i></span></button>
 ${l.length?`<div class="tt"><h2>Dos dias anteriores</h2></div><div class="ac-l">${l.map(({d,m})=>`<button data-a="mat:${m.id}">${im(m.f,'')}<span><em>${esc(m.tema)}, ${dt(d).getDate()} de ${MES[dt(d).getMonth()]}</em><b>${esc(m.t)}</b>${acLeu.tem(m.id)?`<small>${I('check')}Lida</small>`:`<small>${acMin(m)}</small>`}</span></button>`).join('')}</div>`:''}<p class="dica">Amanhã tem outra.</p>`};
T.mat=i=>{const m=MATS.find(m=>m.id==i);if(!m||!daEquipe())return T.inicio();
 return`${cab(ACN)}<article class="ac-m">${im(m.f,'')}<em>${esc(m.tema)}</em><h2>${esc(m.t)}</h2><p class="ac-s">${esc(m.sub)}</p>${m.p.map(x=>`<p>${esc(x)}</p>`).join('')}<aside><b>Para usar na cadeira</b><p>${esc(m.uso)}</p></aside><footer><b>De onde veio</b>${m.fontes.map(f=>`<a href="${esc(f.u)}" target="_blank" rel="noopener noreferrer">${esc(f.n)}</a>`).join('')}</footer></article>`};
X.mat=i=>{go('mat',i);acLeu.poe(i)};
/* O dono já tem cinco botões embaixo: entra por uma faixa no alto da Comunidade Barbers (ou do Feed, enquanto ela não liga) */
const acFaixa=()=>{const m=acHoje();return`<button class="ac-f" data-a="go:academy">${im(m.f,'')}<span><em>${ACN}</em><b>${esc(m.t)}</b></span>${I('next')}</button>`};
{const h=T.comu;T.comu=()=>{const o=h();if(A.modo!='dono')return o;const i=o.indexOf('</header>')+9;return o.slice(0,i)+acFaixa()+o.slice(i)}}
