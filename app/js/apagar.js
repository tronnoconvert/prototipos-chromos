'use strict';
/* A pagar, no Financeiro do dono pelo celular. Três jeitos de ver, escolha do usuário entre 10 layouts:
   Linha do tempo (o que abre de fábrica), Calendário e Deslizar para pagar. O aparelho lembra o último usado */
const APJ={linha:'Linha do tempo',cal:'Calendário',des:'Deslizar'},APK=SLUG+'-apagar',AP5=35;
let APV='linha',APD=null;try{const v=localStorage.getItem(APK);if(Object.hasOwn(APJ,v))APV=v}catch{}
X.apVe=k=>{if(!Object.hasOwn(APJ,k))return;APV=k;try{localStorage.setItem(APK,k)}catch{}desenha()};
const apS=l=>soma(l,c=>c.v),apSem=d=>SE3[wd(d)];
const apSub=c=>ctSub(c).slice(brl(c.v).length).replace(/^, /,'').replace(/^./,x=>x.toUpperCase());
const apDia=c=>`<time><b>${dt(c.d).getDate()}</b>${apSem(c.d)}</time>`;
const apNome=c=>`<button class="ct-a" data-a="conta_:${c.id}"><b>${esc(c.n)}</b><small>${apSub(c)}</small></button>`;
/* Até domingo, semana que vem e depois */
const apGrupos=l=>{const s=(7-wd(0))%7;return[['Venceu',c=>c.d<0],['Até domingo',c=>c.d>=0&&c.d<=s],['Semana que vem',c=>c.d>s&&c.d<=s+7],['Depois',c=>c.d>s+7]].map(([n,f])=>[n,l.filter(f)]).filter(x=>x[1].length)};
const apLinha=l=>apGrupos(l).map(([n,g])=>`<h3 class="${n=='Venceu'?'v':''}">${n}<span>${brl(apS(g))}</span></h3>${g.map(c=>`<div class="ap-i ${c.d<0?'v':''}" data-i="${c.id}"><button class="ap-b" data-a="apPg:${c.id}" aria-label="Paguei ${esc(c.n)}"><i>${I('check')}</i></button>${apDia(c)}${apNome(c)}<strong>${brl(c.v)}</strong></div>`).join('')}`).join('');
const apLi=c=>`<div class="ap-r" data-i="${c.id}">${apNome(c)}<strong>${brl(c.v)}</strong><button class="bt" data-a="apPg:${c.id}">Paguei</button></div>`;
/* No calendário entra cada vez do gasto que se repete, não só a próxima */
const apCal=l=>{const o=(wd(0)+6)%7,t=CT.filter(c=>!c.pago&&c.d>=0&&c.d<AP5-o),por=d=>t.filter(c=>c.d==d),v=l.filter(c=>c.d<0),z=l.filter(c=>c.d>=AP5-o);if(APD==null||APD<0||!por(APD).length)APD=t.length?Math.min(...t.map(c=>c.d)):null;
 const mx=Math.max(1,...t.map(c=>apS(por(c.d))));
 return`${v.length?`<h3 class="v">Venceu<span>${brl(apS(v))}</span></h3>${v.map(apLi).join('')}`:''}<div class="ap-s" aria-hidden="true">${[1,2,3,4,5,6,0].map(k=>`<span>${SE3[k]}</span>`).join('')}</div><div class="ap-g">${Array.from({length:AP5},(_,i)=>{const d=i-o,g=por(d),s=apS(g),n=dt(d).getDate();return d<0?`<span class="n">${n}</span>`:g.length?`<button data-a="apDe:${d}" class="c ${d==APD?'on':''} ${d?'':'h'}" aria-pressed="${d==APD}" aria-label="${diaT(d)}, ${brl(s)}"><b>${n}</b><i style="height:${18+Math.sqrt(s/mx)*62}%"></i></button>`:`<span class="${d?'':'h'}"><b>${n}</b></span>`}).join('')}</div>${APD==null?'':`<h3>${diaT(APD)}</h3><div class="ap-d">${por(APD).map(apLi).join('')}</div>`}${z.length?`<p class="su">Depois destas semanas: ${brl(apS(z))}</p>`:''}`};
X.apDe=d=>{APD=+d;desenha()};
const apDes=l=>l.map(c=>`<div class="ap-z ${c.d<0?'v':''}" data-i="${c.id}"><span class="ap-f"></span><span class="ap-p" aria-hidden="true">Paga</span><button class="ap-k" data-a="apToca:${c.id}" aria-label="Deslize para pagar ${esc(c.n)}">${I('next')}</button>${apDia(c)}${apNome(c)}<strong>${brl(c.v)}</strong></div>`).join('');
const AP1=12,apBloco=l=>{const p=APV=='cal'||A.ctT?l:l.slice(0,AP1);return`<div class="tt"><h2>A pagar</h2><button class="bt tt-b" data-a="gasto">${I('plus')}Lançar gasto</button></div><div class="esb ap-j" role="group" aria-label="Como ver as contas">${Object.entries(APJ).map(([k,n])=>`<button data-a="apVe:${k}" class="${k==APV?'on':''}" aria-pressed="${k==APV}">${n}</button>`).join('')}</div>${l.length?`<div class="ap ap-${APV}">${({linha:apLinha,cal:apCal,des:apDes})[APV](p)}</div>${APV!='cal'&&l.length>AP1?`<div class="pd">${bt('ctTudo',A.ctT?'Mostrar menos':`Ver as ${l.length} contas`)}</div>`:''}`:'<p class="su ap-0">Tudo pago. Nada vencendo.</p>'}`};
/* Pagar: o movimento vem antes, e a conta é paga mesmo que a tela mude no meio */
const apVai=new Set,apPaga=(i,ms)=>{if(apVai.has(i))return;apVai.add(i);const e=$(`#tela [data-i="${i}"]`);e?.classList.add('ok');setTimeout(()=>{apVai.delete(i);if(A.modo=='dono')X.pagar(i)},REDUZ||!e?0:ms)};
X.apPg=i=>apPaga(i,420);
/* Só tocar não paga: o botão mostra para onde vai */
X.apToca=i=>{const k=$(`#tela [data-i="${i}"] .ap-k`);if(k&&!REDUZ&&!apVai.has(i)&&Date.now()-apFim>400)k.animate([{translate:'0'},{translate:'26px'},{translate:'0'}],{duration:420,easing:'cubic-bezier(.2,.7,.3,1)'})};
let apM=null,apFim=0;{const t=$('#tela'),poe=(m,v)=>{m.x=Math.max(0,Math.min(v,m.l));m.e.style.setProperty('--x',m.x+'px');m.e.style.setProperty('--q',m.x/m.l)},vai=e=>{e.style.setProperty('--x',e.clientWidth-e.querySelector('.ap-k').offsetWidth-12+'px');e.style.setProperty('--q',1);apPaga(e.dataset.i,480)};
 /* O gesto de voltar não pode pegar este arraste */
 t.addEventListener('touchstart',e=>{if(e.target.closest('.ap-k'))e.stopPropagation()},{passive:true});
 t.addEventListener('pointerdown',e=>{const k=e.target.closest('.ap-k');if(!k||e.button||apM)return;const p=k.parentNode;if(apVai.has(p.dataset.i))return;apM={k,e:p,id:e.pointerId,x0:e.clientX,y0:e.clientY,x:0,l:p.clientWidth-k.offsetWidth-12}});
 addEventListener('pointermove',e=>{const m=apM;if(!m||e.pointerId!=m.id)return;const x=e.clientX-m.x0;if(!m.on){if(Math.abs(x)<6)return;if(Math.abs(e.clientY-m.y0)>Math.abs(x)){apM=null;return}m.on=1;m.e.classList.add('mao')}poe(m,x)});
 const fim=e=>{const m=apM;if(!m||e.pointerId!=m.id)return;apM=null;if(!m.on)return;apFim=Date.now();m.e.classList.remove('mao');if(e.type=='pointerup'&&m.x/m.l>.72&&m.e.isConnected)vai(m.e);else poe(m,0)};
 addEventListener('pointerup',fim);addEventListener('pointercancel',fim);
 t.addEventListener('keydown',e=>{const k=e.target.closest?.('.ap-k');if(k&&e.key=='Enter'){e.preventDefault();if(!e.repeat)vai(k.parentNode)}})}
