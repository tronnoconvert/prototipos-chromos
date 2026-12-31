'use strict';
/* Tamanho da agenda do barbeiro. Entra depois de agenda.js.
   A agenda SEMPRE abre em 3 dias lado a lado (pedido do usuário). Semana e Um por vez abrem no tamanho normal.
   Botões de menos e mais, pinça com dois dedos, ou Ctrl com a roda do mouse: vale até fechar o aplicativo.
   Diminuindo, aparecem 2 e depois 3 dias. Na Semana, aparecem 2 semanas. */
const ZP=[.55,.68,.85,1,1.15,1.3,1.5,1.8],zLim=z=>Math.min(1.8,Math.max(.55,z));
const zMin=()=>AGV=='foco'||AGV=='semana'?.68:.55,zIni=()=>AGV=='foco'||AGV=='semana'?1:.55;
let ZG=zIni();
const zVar=()=>AGV!='foco'&&AGV!='semana',zDias=(z=ZG)=>!zVar()?1:z<.6?3:z<.76?2:1,zDuas=(z=ZG)=>AGV=='semana'&&z<.76;
/* Com mais de um dia na tela, a letra para de diminuir para continuar legível */
const zEf=()=>zDias()==3?.64:zDias()==2?.74:zDuas()?.86:ZG;
const zNome=(z=ZG)=>zDias(z)>1?zDias(z)+' dias':zDuas(z)?'2 semanas':Math.round(z*100)+'%';
const zProx=(d,n)=>{const r=[d];for(let x=d+1;r.length<n&&x<=27;x++)if(jornada(EUB,x))r.push(x);return r};
const zCol=d=>AGV=='lista'?`<div class="las">${agTudo(d).map(x=>agLinha(d,x)).join('')||agNada(d)}</div>`:AGT[AGV](d);
const zCtl=c=>`<div class="${c}" role="group" aria-label="Tamanho da agenda"><button data-a="zMenos" aria-label="Diminuir" ${ZG<=zMin()?'disabled':''}>${I('menosz')}</button><output aria-live="polite">${zNome()}</output><button data-a="zMais" aria-label="Aumentar" ${ZG>=ZP[ZP.length-1]?'disabled':''}>${I('plus')}</button></div>`;
IC.menosz='<path d="M5 12h14"/>';
{const h=T.bagenda;T.bagenda=()=>{let o=h();const d=A.bd,i=o.indexOf('</div>',o.indexOf('class="bj-r"'))+6;let cab=o.slice(0,i),c=o.slice(i);const n=zDias(),z=zEf();
 if(n>1){const D=zProx(d,n),q=soma(D,x=>agDia(x).filter(a=>!a.tipo).length);cab=cab.replace(/(class="bj-r"><span>)[^<]*/,`$1${conte(q,'atendimento','atendimentos')} em ${D.length} dias`)+`<div class="za">${agAcao(d)}</div>`}
 if(n>1)c=`<div class="zd zd${n}">${zProx(d,n).map(x=>`<section class="bj-t bj-${AGV}_"><button class="zd-t ${x==d?'on':''}" data-a="bdia:${x}">${x==0?'Hoje':cap(SE3[wd(x)])}<b>${dt(x).getDate()}</b></button>${zCol(x)}</section>`).join('')}</div>${tem('ia')?'':iaLin()}`;
 if(AGV=='semana'){const f='</div></div><div class="tt">';if(zDuas()&&d+7<=27){const s=AGT.semana(d+7),g=s.slice(s.indexOf('<div class="bj-7">'),s.indexOf(f)).replace('class="on','class="').replace('aria-pressed="true"','aria-pressed="false"')+'</div>',fim=s.match(/<header>[\s\S]*?<b>([\s\S]*?)<\/b><button/)[1].split(' a ')[1];c=c.replace(f,'</div>'+g+f.slice(6)).replace(/ a \d+ de [^<]*<\/b><button/,` a ${fim}</b><button`)}
  else if(ZG>1.2){let k=0;const s=d-(wd(d)+6)%7;c=c.replace(/<div style="height:250px">([\s\S]*?)<\/div>/g,(m,q)=>{const l=agDia(s+k++);let j=0;return m.replace(q,q.replace(/><\/i>/g,()=>{const a=l[j++];return`>${a.tipo||a.dur<45?'':esc((a.para||cl(a.cli).n).split(' ')[0])}</i>`}))})}
  return cab+`<div class="zs ${ZG>1?'gr':''}" style="--z:${z}">${c}</div>`+zCtl('zf')}
 return cab+`<div class="zc ${ZG>1.2?'gr':''}" style="zoom:${z.toFixed(3)}">${c}</div>`+zCtl('zf')};
 const v=X.agVer;X.agVer=()=>{v();const f0=A.folha;A.folha=()=>f0().replace('<div class="bj-e">',zLinha()+'<div class="bj-e">');$('#folha .fo-c').innerHTML=A.folha()};
 const c=X.bConf;X.bConf=()=>{c();const f0=A.folha;A.folha=()=>f0()+zLinha();$('#folha .fo-c').innerHTML=A.folha()}}
const zLinha=()=>`<div class="zl"><div><b>Tamanho da agenda</b>${zCtl('zb')}</div>${bt('zVolta',zVar()?'Voltar para 3 dias':'Voltar ao tamanho original','',Math.abs(ZG-zIni())<.01?'disabled':'')}<p>Na agenda, dá para abrir e fechar com dois dedos.</p></div>`;
/* Muda o tamanho sem perder o horário que a pessoa estava olhando */
const zPoe=z=>{const t=$('#tela'),r=t.scrollTop/Math.max(1,t.scrollHeight-t.clientHeight);ZG=Math.max(zMin(),zLim(z));agIr=0;desenha();if(t.scrollTop>0||r>0)t.scrollTop=r*(t.scrollHeight-t.clientHeight);if(A.folha)$('#folha .fo-c').innerHTML=A.folha()};
const zPasso=s=>zPoe(s<0&&ZG<=zMin()?ZG:s>0?ZP.find(x=>x>ZG+.02)??1.8:[...ZP].reverse().find(x=>x<ZG-.02)??.55);
X.zMais=()=>zPasso(1);X.zMenos=()=>zPasso(-1);X.zVolta=()=>{zPoe(zIni());avisa(zVar()?'Agenda em 3 dias':'Agenda no tamanho original')};
/* Trocar o jeito da agenda ou entrar de novo como barbeiro começa no tamanho de abertura */
{const a=X.agPoe;X.agPoe=k=>{const m=zIni();AGV=AGJ[k]?k:AGV;if(zIni()!=m)ZG=zIni();a(k)}}
/* Pinça */
{const t=$('#tela'),na=()=>A.modo=='barbeiro'&&topo().t=='bagenda'&&!A.folha&&!A.cheia,ds=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);let p=null;
 const vivo_=z=>{p.z=zLim(z);const e=$('.zc',t)||$('.zs',t);if(e){e.style.transformOrigin='50% '+p.y+'px';e.style.transform=`scale(${(p.z/p.z0).toFixed(3)})`}const o=$('.zf output',t);if(o)o.textContent=zNome(p.z);$('.zf',t)?.classList.add('at')};
 const fim=()=>{if(!p)return;const z=[1,...ZP].find(x=>Math.abs(x-p.z)<.035)??p.z,m=p.z!=p.z0;p=null;m?zPoe(z):desenha()};
 const ini=y=>{const e=$('.zc',t)||$('.zs',t);p={z0:ZG,z:ZG,y:y-(e?e.getBoundingClientRect().top:0)}};
 t.addEventListener('touchstart',e=>{if(e.touches.length==2&&na()){e.preventDefault();ini((e.touches[0].clientY+e.touches[1].clientY)/2);p.d=ds(e)}},{passive:false});
 t.addEventListener('touchmove',e=>{if(p&&e.touches.length==2){e.preventDefault();vivo_(p.z0*ds(e)/p.d)}},{passive:false});
 for(const n of['touchend','touchcancel'])t.addEventListener(n,()=>{if(p&&p.d){fim();tq=Date.now()}});
 let tq=0,wt;t.addEventListener('click',e=>{if(Date.now()-tq<350){e.stopPropagation();e.preventDefault()}},true);
 for(const n of['gesturestart','gesturechange'])t.addEventListener(n,e=>{if(na())e.preventDefault()});
 t.addEventListener('wheel',e=>{if(!e.ctrlKey||!na())return;e.preventDefault();if(!p)ini(e.clientY);vivo_(p.z*Math.exp(-e.deltaY/260));clearTimeout(wt);wt=setTimeout(fim,220)},{passive:false})}
/* zoomEntrar: palco.js cria X.modo depois deste arquivo */
addEventListener('DOMContentLoaded',()=>{const m=X.modo;if(m)X.modo=k=>{if(k=='barbeiro')ZG=zIni();m(k)}});
