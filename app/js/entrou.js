'use strict';
/* ENTROU: a festa do dinheiro quando o pagamento é marcado no celular. Entra depois de blocos.js e antes de palco.js.
   O barbeiro vê quanto ELE ganhou; o dono vê quanto entrou na casa. O valor sai da mesma conta das outras telas, antes e depois.
   Rápida: o pagamento bate em 0,2 s e tudo está na tela em 0,7 s. Fica aberta até a pessoa tocar na tela. Sem som. */
{
const ESPERA=600; /* toque repetido logo depois de escolher o pagamento não fecha */
const cart=c=>`<rect x="-28" y="-18" width="56" height="36" rx="6" fill="${c}"/><rect x="-28" y="-10" width="56" height="7" fill="#0005"/><rect x="-21" y="3" width="13" height="9" rx="2" fill="#fff9"/>`;
const PECA={pix:'<rect x="-19" y="-19" width="38" height="38" rx="9" transform="rotate(45)" fill="#3cc7b4"/><text y="5.500" text-anchor="middle" font-size="16" fill="#06302a">Pix</text>',debito:cart('#ffb36b'),credito:cart('#bba4ff'),dinheiro:'<rect x="-31" y="-17" width="62" height="34" rx="4" fill="#79c267"/><rect x="-27" y="-13" width="54" height="26" rx="2" fill="none" stroke="#3f7d33" stroke-width="1.600"/><circle r="9" fill="#3f7d33"/><text y="4" text-anchor="middle" font-size="10" fill="#e6f7dd">R$</text>'};
const barb=()=>A.modo=='barbeiro',soma0=()=>barb()?comis(EUB,0,0):fat(0,0).tot;
let vez=0,tira,desde=0,depois_=null,missao=null;const guardaMissao=()=>{const m=$('#fone>.mf');if(m)missao=m.cloneNode(true)};
/* Ao fechar, o aviso com Desfazer e o de missão feita aparecem inteiros: o tempo deles só começa agora */
const fecha=quieto=>{const e=$('#entrou');if(!e||e.classList.contains('some'))return;/* toque duplo: o segundo não pode cancelar a remoção */vez++;clearTimeout(tira);e.classList.add('some');$$('#fone>.mf').forEach(m=>m.remove());if(!quieto){if(depois_)avisa(depois_.t,depois_.un);if(missao){const n=missao;$('#fone').append(n);setTimeout(()=>n.remove(),3200)}}depois_=missao=null;tira=setTimeout(()=>e.remove(),REDUZ?0:180)};
X.enFecha=()=>{if(performance.now()-desde>=ESPERA)fecha()};
document.addEventListener('keydown',e=>{if($('#entrou')&&['Escape','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();X.enFecha()}},true);
/* Confete no canvas: estouro do meio e dois canhões de baixo */
const festa=(cv,eu)=>{const W=cv.clientWidth,H=cv.clientHeight,Q=Math.min(2,devicePixelRatio||1),c=cv.getContext('2d'),L=[],marca=getComputedStyle(document.documentElement).getPropertyValue('--marca').trim()||'#c4f02e',COR=['#c4f02e','#ffffff',marca,'#bba4ff','#ffd84a'];cv.width=W*Q;cv.height=H*Q;
 const solta=(x,y,n,a0,a1,f)=>{for(let i=0;i<n;i++){const a=a0+Math.random()*(a1-a0),v=f*(.45+Math.random()*.75);L.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6,g:(Math.random()-.5)*18,t:7+Math.random()*9,c:COR[i%5],m:i%6==0,b:Math.random()*6})}};
 solta(W/2,H*.37,80,0,6.283,W*2.3);setTimeout(()=>{if(vez!=eu)return;solta(0,H*.86,38,-1.45,-.75,H*1.75);solta(W,H*.86,38,-2.4,-1.7,H*1.75)},150);
 const ini=performance.now();let u=ini;const f=t=>{if(vez!=eu||!cv.isConnected)return;const d=Math.min(.03,(t-u)/1000);u=t;c.setTransform(Q,0,0,Q,0,0);c.clearRect(0,0,W,H);if(t-ini>900&&!L.some(p=>p.y<=H+20))return;for(const p of L){p.vy+=H*2.1*d;p.vx*=1-1.7*d;p.vy*=1-.9*d;p.x+=p.vx*d;p.y+=p.vy*d;p.r+=p.g*d;if(p.y>H+20)continue;c.save();c.translate(p.x,p.y);c.rotate(p.r);if(p.m){c.beginPath();c.arc(0,0,p.t,0,7);c.fillStyle='#c99a1f';c.fill();c.beginPath();c.arc(0,0,p.t*.78,0,7);c.fillStyle='#f6cf4e';c.fill()}else{c.scale(1,Math.cos(t/90+p.b));c.fillStyle=p.c;c.fillRect(-p.t/2,-p.t*.32,p.t,p.t*.64)}c.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)};
const festeja=(antes,pago,forma,depois=soma0())=>{const v=cent(depois-antes);if(!(v>0)||A.vista=='painel')return;
 $('#entrou')?.remove();clearTimeout(tira);desde=performance.now();{const m=$('#aviso .tst span');depois_=m&&A.un?{t:m.innerHTML,un:A.un}:null;clearTimeout(_av)}missao=null;guardaMissao();const eu=++vez,L=doDia(0,barb()?EUB:null).filter(a=>!a.tipo&&vivo(a)),ft=L.filter(a=>a.st=='feito').length,k=L.length?ft/L.length:1,C=590.6,fim='+'+brl(v),e=document.createElement('div');
 e.id='entrou';e.dataset.a='enFecha';e.setAttribute('role','status');e.style.setProperty('--n',Math.max(6,fim.length));
 e.innerHTML=`<i class="ent-r"></i><canvas aria-hidden="true"></canvas><div class="ent-c"><svg viewBox="-120 -120 240 240" aria-hidden="true"><circle r="94" class="ent-t"/><circle r="94" class="ent-a" transform="rotate(-90)" style="--de:${(C*(1-(L.length?Math.max(0,ft-1)/L.length:0))).toFixed(1)};--ate:${(C*(1-k)).toFixed(1)}"/><circle r="70" class="ent-o"/><circle r="70" class="ent-o d"/><g class="ent-ok"><circle r="66"/><path d="M-30 2l21 21 41-45"/></g><g class="ent-p">${PECA[forma]||PECA.pix}</g></svg><b class="ent-v" aria-label="${fim}">${fim}</b><p>${barb()?'para você':'na barbearia'}${barb()&&pago>0?`, de ${brl(pago)}`:forma?',':''} ${{pix:'no Pix',debito:'no débito',credito:'no crédito',dinheiro:'em dinheiro'}[forma]||''}</p><small>Hoje: ${brl(cent(depois))}${L.length?`, ${ft} de ${conte(L.length,'atendimento','atendimentos')}`:''}</small></div><span class="ent-s">Toque na tela para continuar</span><i class="ent-f"></i>`;
 $('#fone').append(e);setTimeout(()=>{if(vez==eu)guardaMissao()},500);if(REDUZ)return;
 const n=$('.ent-v',e);n.textContent='+'+brl0(0);
 setTimeout(()=>{if(vez!=eu)return;navigator.vibrate?.([14,28,34]);festa($('canvas',e),eu);const t0=performance.now(),f=t=>{if(vez!=eu)return;const q=Math.min(1,(t-t0)/420);n.textContent=q<1?'+'+brl0(v*(1-(1-q)**2)):fim;if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)},200)};
/* No real a festa espera o sim do servidor. O valor é o da hora do toque */
const festaS=(u,...x)=>{if(!REAL)return festeja(...x);const p=TR.ultimo();if(p!==u)p.then(ok=>ok&&festeja(...x))},ultS=()=>REAL?TR.ultimo():0;
{const h=X.fechaPg;X.fechaPg=(i,p)=>{const antes=soma0(),a=ag(i),u=ultS();h(i,p);festaS(u,antes,a.plano?0:a.valor-a.desc+soma(a.prods,q=>q[1]*q[2]),p,soma0())}}
{const h=X.vdPaga;X.vdPaga=k=>{const antes=soma0(),n=VENDAS.length,u=ultS();h(k);if(VENDAS.length>n)festaS(u,antes,soma(VENDAS.at(-1).itens,q=>q[1]*q[2]),k,soma0())}}
{const h=X.desfaz;X.desfaz=()=>{if($('#entrou'))fecha(1);h()}}
}
