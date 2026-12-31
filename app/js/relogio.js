'use strict';
/* RELÓGIO do botão Agendar. Entra depois de gestos.js e antes de palco.js.
   Marca a hora do aparelho com três ponteiros e doze marquinhas, sem números. Em volta, 60 pontinhos se completam a cada minuto.
   Cor da barbearia: var(--marca). O que fica por cima dela: var(--marca-t). */
{
const C=(r,i,n)=>[(50+r*Math.sin(i*2*Math.PI/n)).toFixed(2),(50-r*Math.cos(i*2*Math.PI/n)).toFixed(2)];
const PONTOS=Array.from({length:60},(_,i)=>{const [x,y]=C(44.5,i,60);return[x,y]}),HORAS=Array.from({length:12},(_,i)=>`M${C(i%3?34:32,i,12).join(' ')}L${C(38.5,i,12).join(' ')}`).join('');
const agora=()=>{if(REAL){/* A hora é a da barbearia */const t=TR.seg(),m=t/60%60;return{s:Math.floor(t)%60,m:m*6,h:(t/3600%12)*30,t:Math.floor(t)%43200*6}}const d=new Date(),s=d.getSeconds(),m=d.getMinutes()+s/60;return{s,m:m*6,h:(d.getHours()%12+m/60)*30,t:Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/1000)%43200*6}};
const desenho=()=>{const a=agora();return`<svg viewBox="0 0 100 100" class="rlg" aria-hidden="true"><g class="rp">${PONTOS.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="1.900" class="${i<=a.s?'on':''}"/>`).join('')}</g><path class="rm" d="${HORAS}"/><path class="rh" d="M50 55V30" style="transform:rotate(${a.h}deg)"/><path class="ri" d="M50 56V20.500" style="transform:rotate(${a.m}deg)"/><g class="rs" style="transform:rotate(${a.t}deg)"><path d="M50 61V15"/></g><circle class="rc" cx="50" cy="50" r="4.200"/><circle class="rd" cx="50" cy="50" r="1.700"/></svg>`};
const b0=barra;barra=()=>b0().replace(/(<button class="nb-c) ?("[^>]*data-a="agendar"[^>]*>)<svg[\s\S]*?<\/svg>/,(_,a,b)=>a+' ag-r'+b+desenho());
/* Um passo por segundo, no segundo certo. O ponteiro desliza entre um e outro */
const anda=()=>{const e=$('#barra .rlg');if(e&&!document.hidden){const a=agora();$('.rh',e).style.transform=`rotate(${a.h}deg)`;$('.ri',e).style.transform=`rotate(${a.m}deg)`;$('.rs',e).style.transform=`rotate(${a.t}deg)`;$$('.rp circle',e).forEach((c,i)=>c.classList.toggle('on',i<=a.s))}setTimeout(anda,1000-Date.now()%1000+4)};
anda();
}
