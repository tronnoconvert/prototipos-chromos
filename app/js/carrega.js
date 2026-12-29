'use strict';
/* CARREGA: esqueleto das fotos, fotos sob demanda e a cópia que sai. Entra logo antes de app.js.
   Foto já vista volta na hora, sem esqueleto, porque a tela é refeita a cada toque. */
const FOTOK=new Set(),FOTOX=new Set(),FTNADA='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
/* [classe, atributos] para a foto deste endereço. A que falhou tenta de novo a cada desenho, mas sem brilho */
/* Primeiro as fotos à vista; 1,2 s depois de a tela sossegar, as outras dela, para a rolagem já achar tudo pronto */
let _ftT;const ftResto=()=>{clearTimeout(_ftT);_ftT=setTimeout(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'),1200)};
const ftModo=u=>FOTOK.has(u)||/^(data|blob):/.test(u)?['','decoding="sync"']:(ftResto(),[FOTOX.has(u)?' ft-x':' ft-e','loading="lazy" decoding="async"']);
document.addEventListener('load',e=>{const i=e.target,u=i.tagName=='IMG'&&i.getAttribute('src');if(!u||u==FTNADA)return;
 FOTOK.add(u);FOTOX.delete(u);if(!i.matches('.ft-e,.ft-x'))return;
 i.classList.remove('ft-e','ft-x');
 /* Só o começo é dado: o fim é a opacidade que a própria foto tem no CSS */
 if(!REDUZ)i.animate([{opacity:0,offset:0}],{duration:200,easing:'ease-out'})},true);
document.addEventListener('error',e=>{const i=e.target,u=i.tagName=='IMG'&&i.getAttribute('src');if(!u||u==FTNADA||!i.matches('.ft-e,.ft-x')&&!FOTOK.has(u))return;
 FOTOK.delete(u);FOTOX.add(u);i.classList.remove('ft-e');i.classList.add('ft-x');i.removeAttribute('loading');i.src=FTNADA},true);

/* SAÍDA: o estado muda na hora; quem sai é uma cópia parada, sem id e sem toque.
   Sem id ela perderia as regras de CSS feitas por id, então essas regras são repetidas para data-i, com o mesmo peso.
   Vale enquanto todo CSS for local e entrar na abertura; se um dia não for, a tela só some sem a saída suave. */
let _smR,_smC,_smE;const _smI=new Set();
/* Separa os seletores nas vírgulas de fora dos parênteses */
const smPartes=s=>{const l=[''];let n=0;for(const k of s){if(k=='(')n++;if(k==')')n--;if(k==','&&!n)l.push('');else l[l.length-1]+=k}return l};
function smRegras(ids){
 if(!_smR){_smR=[];const anda=(l,g)=>{for(const r of l)if(r.selectorText)r.selectorText.includes('#')&&_smR.push([g,smPartes(r.selectorText),r.style.cssText]);else if(r.cssRules&&r.type!=7)anda(r.cssRules,[...g,r.cssText.slice(0,r.cssText.indexOf('{')+1)])};for(const f of document.styleSheets)anda(f.cssRules,[]);_smC=new Set(_smR.flatMap(r=>r[1].join().match(/#[\w-]+/g)))}
 const n=_smI.size;ids.forEach(i=>_smC.has('#'+i)&&_smI.add(i));if(_smI.size==n)return;
 const x=new RegExp(`#(${[..._smI].join('|')})(?![\\w-])`,'g');
 _smE??=document.head.appendChild(document.createElement('style'));
 _smE.textContent=_smR.map(([g,s,c])=>{const p=s.filter(y=>y.search(x)>=0);return p.length?g.join('')+p.map(y=>y.replace(x,':is([data-i="$1"],#_)')).join()+'{'+c+'}'+'}'.repeat(g.length):''}).join('\n')}
/* Deixa as regras prontas quando o aplicativo descansa, para a primeira saída não engasgar */
addEventListener('load',()=>setTimeout(()=>{if(!REDUZ)try{smRegras(['cheia','ed-q','p-mod','fi','p-k','pk-l','kmenu','mn-j'])}catch{}},1500));
function some(el){
 if(REDUZ||!el||el.hidden||!el.offsetWidth||!el.firstChild)return;
 const an=el.getAnimations({subtree:true}),cs=getComputedStyle(el),z=+cs.zIndex;
 /* O dedo já arrastou para fora: não sai de novo */
 if(cs.visibility=='hidden'||an.some(a=>a.effect.getTiming().fill=='forwards'&&!a.animationName&&!a.transitionProperty))return;
 try{
  const c=el.cloneNode(true),de=[el,...el.querySelectorAll('*')],pa=[c,...c.querySelectorAll('*')],ids=[],rola=[];
  de.forEach((o,k)=>{const n=pa[k];
   if(o.id&&!o.closest('svg')){ids.push(o.id);n.dataset.i=o.id;n.removeAttribute('id')}
   for(const t of['data-a','name','for','autofocus','data-f'])n.removeAttribute(t);
   if(o.scrollTop||o.scrollLeft)rola.push([n,o.scrollTop,o.scrollLeft]);
   if(o.tagName=='SELECT')n.selectedIndex=o.selectedIndex;
   if(o.tagName=='IMG')n.decoding='sync';
   /* Desenho e câmera não vão na cópia do navegador: leva o quadro atual */
   const v=o.tagName=='VIDEO';if(v||o.tagName=='CANVAS'){const w=v?o.videoWidth:o.width,h=v?o.videoHeight:o.height;let q=n;if(v){q=document.createElement('canvas');q.className=o.className;if(n.dataset.i)q.dataset.i=n.dataset.i;n.replaceWith(q);pa[k]=q}if(w&&h){q.width=w;q.height=h;q.getContext('2d').drawImage(o,0,0)}}});
  smRegras(ids);
  c.classList.add('saindo');c.inert=true;c.setAttribute('aria-hidden','true');for(const t of['role','aria-live','aria-modal'])c.removeAttribute(t);
  if(z)c.style.zIndex=z-1;   /* a tela que abrir em seguida fica por cima */
  el._sai?.remove();el._sai=c;el.after(c);rola.forEach(([n,y,x])=>{n.scrollTop=y;n.scrollLeft=x});
  /* Cada animação para no ponto em que estava; a que já acabou não repete */
  const ch=(l,a)=>l.indexOf(a.effect.target)+(a.effect.pseudoElement||'')+a.animationName,M=new Map(an.filter(a=>a.animationName).map(a=>[ch(de,a),a.currentTime]));
  c.getAnimations({subtree:true}).forEach(a=>{const t=M.get(ch(pa,a));if(t==null)a.cancel();else{a.currentTime=t;a.pause()}});
  const p={duration:180,easing:'cubic-bezier(.2,.7,.2,1)',fill:'forwards'},m=c.querySelector(':scope>.pm,:scope>.pk,:scope>.km,:scope>.mj'),desce=[{transform:'none'},{transform:'translateY(6px)'}];
  c.animate([{opacity:cs.opacity},{opacity:0}],p);(m||c).animate(desce,p);
  setTimeout(()=>c.remove(),190)
 }catch(e){document.querySelectorAll('.saindo').forEach(c=>c.remove());console.warn('saída sem cópia',e)}}
