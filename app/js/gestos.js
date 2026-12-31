'use strict';
/* GESTOS do celular, iguais aos do iPhone. Entra depois de inteira.js e antes de palco.js.
   1. Arrastar da esquerda para a direita: volta, em qualquer tela.   2. Puxar a folha para baixo: fecha.
   3. Puxar a tela para baixo no topo: atualiza.   4. Tocar na aba aberta ou no cabeçalho: sobe ao topo.
   5. Story: segurar pausa, arrastar para o lado troca, puxar para baixo fecha.   6. Foto: dois dedos ampliam e, ao soltar, ela volta.
   O botão ou gesto de voltar do próprio aparelho faz a mesma coisa, em vez de sair do aplicativo. */
{
const CV='cubic-bezier(.2,.8,.3,1)',vis=s=>{const e=$(s);return e&&!e.hidden&&e.offsetWidth?e:null},clica=(p,s)=>{const b=$$(s,p).find(e=>e.offsetWidth&&!e.disabled);return b?()=>b.click():null};
/* Painel: lembra por onde a pessoa passou. Monitor: lembra de onde veio */
let ph=[],de='dono',ir=0;
{const p=X.p;X.p=(k,...r)=>{const a=P.s;p(k,...r);if(!ir&&!$('#painel').hidden&&a!=P.s)ph.push(a)}}
/* X.modo nasce em palco.js, que entra depois */
const ligaModo=()=>{const m=X.modo;if(!m)return;X.modo=(k,...r)=>{if(k=='monitor'&&MOD!='monitor')de=$('#painel').hidden?MOD:'painel';ph=[];const v=m(k,...r);setTimeout(sinc);return v}};
if(document.readyState=='loading')addEventListener('DOMContentLoaded',ligaModo);else ligaModo();
/* O que "voltar" quer dizer agora. null = já está na primeira tela */
function alvo(){
 if(vis('#kmenu'))return X.fechaKm;
 if(vis('#p-k'))return X.pkF;
 if(vis('#p-mod'))return pmF;
 if(vis('#mn-j'))return X.mnJF;
 if(A.folha)return fechaFolha;
 if(vis('#monet'))return()=>X.modo('cliente');
 if(vis('#monitor'))return()=>X.modo(MOD=='deitado'?'dono':de);
 if(vis('#painel')){
  if($('#painel').classList.contains('men'))return X.pMenu;
  if(!ph.length&&P.s=='geral')return null;
  return()=>{ir=1;X.p(ph.pop()||'geral');ir=0}}
 const c=vis('#cheia');
 if(c){
  if(c.matches('.c-ent')&&A.entrar?.p=='boas')return null;
  return clica(c,'[data-a=czVolta],[data-a=czEdX],[aria-label=Voltar]')||clica(c,'[data-a=czSai],[data-a=fechaCheia]')||fechaCheia}
 if(A.pilha.length<2&&topo().t==raiz())return null;
 return clica($('#tela'),'[aria-label=Voltar]')||volta}
const volte=()=>{const f=alvo();if(!f)return false;f();setTimeout(sinc);return true};

/* Botão ou gesto de voltar do aparelho */
const hist=self===top&&(REAL||matchMedia('(pointer:coarse)').matches);let marca=false;
function sinc(){if(hist&&!marca&&alvo())try{history.pushState({cq:1},'');marca=true}catch{}}
if(hist){
 document.addEventListener('click',()=>setTimeout(sinc,60));
 addEventListener('popstate',e=>{if(e.state?.cq){marca=true;return}marca=false;volte()})}

/* Arraste com um dedo */
let g=null;
const solta=(e,t,f,d=200)=>{const a=e.animate([{transform:e.style.transform||'none'},{transform:t}],{duration:REDUZ?1:d,easing:CV,fill:'forwards'});a.onfinish=()=>{f?.();a.cancel();e.style.transform=''}};
const rola=(t,x)=>{for(let p=t;p&&p!=document.body;p=p.parentElement){const s=getComputedStyle(p);if(x?p.scrollWidth>p.clientWidth+2&&/auto|scroll/.test(s.overflowX):p.scrollHeight>p.clientHeight+2&&/auto|scroll/.test(s.overflowY))return p}return null};
let puxa;
const sinal=()=>puxa||(puxa=Object.assign(document.createElement('div'),{id:'puxa',innerHTML:'<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="10" pathLength="100"/></svg>'}));
const limpa=()=>{clearTimeout(g?.seg);g=null};
/* Que parte da tela acompanha o dedo ao voltar */
const peca_=(t,fo)=>{
 if(fo)return fo;
 if(vis('#p-mod'))return $('#p-mod .pm');
 if(vis('#kmenu')||vis('#p-k')||vis('#mn-j')||vis('#monitor')||vis('#monet'))return null;
 if(vis('#painel'))return $('#painel').classList.contains('men')?null:$('#p-ct .p-pg');
 return vis('#cheia')||$('#tela .scr')};

document.addEventListener('touchstart',e=>{
 if(g?.eixo||g?.pausa)return;
 limpa();if(e.touches.length!=1)return;
 const t=e.target,o=e.touches[0];
 if(!t.closest||t.closest('input[type=range],input[type=color],video,#ed-q,.ed-t,.ed-b,.ad,.jg,.cbl,#entrou')||t==document.activeElement&&t.matches('input,textarea,[contenteditable]'))return;
 const st=!!(ST&&t.closest('.c-st'));
 g={x:o.clientX,y:o.clientY,t:Date.now(),alvo:t,eixo:0,dx:0,dy:0,st};
 if(st)g.seg=setTimeout(()=>{const a=$('.st-bs .v')?.getAnimations()[0];if(!g||g.eixo||!ST)return;clearTimeout(ST.tm);a?.pause();g.pausa=a||{};$('.st-w').classList.add('st-seg')},220);
},{passive:true});

document.addEventListener('touchmove',e=>{
 if(!g)return;
 if(e.touches.length!=1){if(!g.eixo)limpa();return}
 const o=e.touches[0],dx=g.dx=o.clientX-g.x,dy=g.dy=o.clientY-g.y,ax=Math.abs(dx),ay=Math.abs(dy);
 if(g.pausa){if(e.cancelable)e.preventDefault();return}
 if(!g.eixo){
  if(Math.max(ax,ay)<9)return;
  clearTimeout(g.seg);
  const fo=g.alvo.closest('#folha .fo'),y=rola(g.alvo),noTopo=!y||y.scrollTop<=0;
  if(g.st)g.eixo=ax>ay?'sx':dy>0?'sy':'n';
  else if(dx>0&&ax>ay*1.5){const h=rola(g.alvo,1);g.eixo=h&&(h.scrollLeft>2||g.x>36)||!alvo()?'n':'x'}
  else if(dy>0&&ay>ax*1.5&&fo&&(noTopo||g.alvo.closest('.fo-p')))g.eixo='f';
  else if(dy>0&&ay>ax*1.5&&!fo&&g.alvo.closest('#tela')&&$('#tela').scrollTop<=0&&noTopo&&!A.B)g.eixo=REAL&&puxa?.classList.contains('gira')?'n':'p';
  else g.eixo='n';
  if(g.eixo=='n')return limpa();
  g.el=g.eixo=='x'?peca_(g.alvo,fo):g.eixo=='f'?fo:g.eixo=='sy'?$('.st-w'):g.eixo=='p'?$('#tela .scr'):null;
  if(g.eixo=='p')$('#fone').append(sinal());
  g.el?.getAnimations().forEach(a=>{try{a.finish()}catch{}})}
 if(e.cancelable)e.preventDefault();
 if(g.eixo=='x'&&g.el)g.el.style.transform=`translateX(${Math.max(0,dx)}px)`;
 if(g.eixo=='f'||g.eixo=='sy')g.el.style.transform=`translateY(${Math.max(0,dy)}px)`;
 if(g.eixo=='p'){const p=g.pux=Math.min(90,Math.max(0,dy)*.45);g.el.style.transform=`translateY(${p}px)`;puxa.style.opacity=Math.min(1,p/40);puxa.style.setProperty('--p',Math.min(100,p/60*100));puxa.classList.toggle('ok',p>=60)}
},{passive:false});

/* No real, puxar busca no servidor, e o aviso diz o que deu. A tela só é refeita no fim, para não pular embaixo do dedo */
const DISSE={ok:'Atualizado',rede:'Sem internet. Mostrando o que já estava aqui.',erro:'Não deu para atualizar agora. Mostrando o que já estava aqui.'};
async function buscaP(el){
 const t=topo();A.toque=1;const[r]=await Promise.all([TR.busca().catch(()=>'erro'),new Promise(f=>setTimeout(f,REDUZ?50:650))]);A.toque=0;
 const f=()=>{puxa.remove();puxa.className=''},s=$('#tela .scr');if(!s||topo()!=t){el.style.transform='';f();return}
 s.style.transform='translateY(56px)';solta(s,'none',()=>{f();if(!A.folha&&!A.cheia)desenha();if(DISSE[r])avisa(DISSE[r])})}

const fim=e=>{
 if(!g)return;
 const q=g,ms=Math.max(1,Date.now()-q.t),anulou=e.type=='touchcancel',{el,dx,dy}=q;limpa();
 if(q.pausa){
  $('.st-w')?.classList.remove('st-seg');
  if(ST){const a=q.pausa;a.play?.();clearTimeout(ST.tm);ST.tm=setTimeout(()=>ST&&X.stProx(),Math.max(200,6000-(+a.currentTime||0)))}
  if(e.cancelable)e.preventDefault();return}
 if(!q.eixo)return;
 if(e.cancelable)e.preventDefault();
 const baixo=!anulou&&(dy>110||dy>40&&dy/ms>.5);
 if(q.eixo=='x'){
  const vai=!anulou&&(dx>innerWidth*.28||dx>45&&dx/ms>.45);
  if(!el){if(vai)volte();return}
  if(!vai)return solta(el,'none');
  return solta(el,`translateX(${innerWidth}px)`,volte,170)}
 if(q.eixo=='f'){if(!baixo)return solta(el,'none');return solta(el,'translateY(100%)',()=>{$('#folha').hidden=true;fechaFolha();$('#folha').innerHTML='';setTimeout(sinc)},180)}
 if(q.eixo=='sy')return solta(el,baixo?'translateY(100%)':'none',baixo?fechaCheia:null,180);
 if(q.eixo=='sx'){if(!anulou&&Math.abs(dx)>45)dx<0?X.stProx():X.stAnt();return}
 if(q.eixo=='p'){
  if(anulou||q.pux<60)return solta(el,'none',()=>puxa.remove());
  puxa.classList.add('gira');el.style.transform='translateY(56px)';if(REAL)return void buscaP(el);
  setTimeout(()=>{const s=$('#tela .scr'),f=()=>{puxa.remove();puxa.className=''};if(s!=el)return f();solta(s,'none',()=>{f();if(!A.folha&&!A.cheia)desenha();avisa('Atualizado')})},REDUZ?50:650)}
};
document.addEventListener('touchend',fim,{passive:false});
document.addEventListener('touchcancel',fim);
/* Segurar o story não abre o menu de imagem do celular */
document.addEventListener('contextmenu',e=>{if(e.target.closest?.('.c-st')&&matchMedia('(pointer:coarse)').matches)e.preventDefault()});

/* Tocar na aba que já está aberta, ou no cabeçalho, sobe ao topo */
const sobe=()=>$('#tela').scrollTo({top:0,behavior:REDUZ?'auto':'smooth'});
{const a=X.aba;X.aba=(k,...r)=>{if(!A.folha&&!A.cheia&&A.pilha.length<2&&topo().t==k&&$('#tela').scrollTop>40)return sobe();a(k,...r)}}
document.addEventListener('click',e=>{if(e.target.closest('.k-topo,#tela header')&&!e.target.closest('button,a,input,[data-a]'))sobe()});

/* Depois do teclado ou de um arraste, a página volta ao lugar */
if(matchMedia('(pointer:coarse)').matches){const p=()=>{if((scrollY||document.documentElement.scrollTop||document.body.scrollTop)&&!document.activeElement?.matches('input,textarea,select')){scrollTo(0,0);document.documentElement.scrollTop=document.body.scrollTop=0}};
 addEventListener('scroll',p,{passive:true});document.addEventListener('focusout',()=>setTimeout(p,80));document.addEventListener('touchend',()=>setTimeout(p,60));window.visualViewport?.addEventListener('resize',()=>setTimeout(p,80))}

/* SEM ZOOM na tela: só a agenda (zoom.js) e as fotos aumentam. O iPhone ignora parte disso, por isso são três travas */
{const v=document.querySelector('meta[name=viewport]');if(v&&!/maximum-scale/.test(v.content))v.content+=',maximum-scale=1,user-scalable=no';
 for(const n of['gesturestart','gesturechange'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
 document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false})}

/* Dois dedos na foto da comunidade */
let z=null;
const ds=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY),md=e=>[(e.touches[0].clientX+e.touches[1].clientX)/2,(e.touches[0].clientY+e.touches[1].clientY)/2];
document.addEventListener('touchstart',e=>{
 if(e.touches.length!=2)return;
 const b=e.target.closest?.('#tela [data-dbl]'),i=b&&$('img',b);if(!i||e.target.closest('.ad'))return;
 const r=i.getBoundingClientRect(),m=md(e);z={i,b,d:ds(e),m};i.style.transformOrigin=`${m[0]-r.left}px ${m[1]-r.top}px`;b.classList.add('zfoto')},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!z||e.touches.length!=2)return;
 if(e.cancelable)e.preventDefault();const m=md(e);
 z.i.style.transform=`translate(${m[0]-z.m[0]}px,${m[1]-z.m[1]}px) scale(${Math.min(4,Math.max(1,ds(e)/z.d))})`},{passive:false});
for(const n of['touchend','touchcancel'])document.addEventListener(n,()=>{if(!z)return;const q=z;z=null;solta(q.i,'none',()=>{q.b.classList.remove('zfoto');q.i.style.transformOrigin=''})});
}
