'use strict';
/* Gasto que se repete e compra fiada. Cada vez é uma conta de verdade (com dia e valor), ligada às outras por `sr`.
   rp: de quanto em quanto tempo. vz e vt: qual vez é e de quantas (sem vt, não tem fim). fi: a quem deve. d0: o primeiro dia, para o dia 31 não virar 28 para sempre */
const REPS=[['','Não se repete'],['s','Toda semana'],['q','A cada 15 dias'],['m','Todo mês'],['b','A cada 2 meses'],['a','Todo ano']],REPF=90,REPM=60;
const repDia=(d0,rp,k)=>{if(rp=='s')return d0+7*k;if(rp=='q')return d0+15*k;const a=dt(d0),m=a.getMonth()+k*({m:1,b:2,a:12}[rp]),u=new Date(a.getFullYear(),m+1,0).getDate(),z=new Date(a.getFullYear(),m,Math.min(a.getDate(),u));return d0+Math.round((z-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5)};
const SEMT=['Todo domingo','Toda segunda','Toda terça','Toda quarta','Toda quinta','Toda sexta','Todo sábado'];
const repT=c=>{if(!c.rp)return'';const x=dt(c.d0??c.d);return c.rp=='s'?SEMT[x.getDay()]:c.rp=='q'?'A cada 15 dias':c.rp=='m'?`Todo dia ${x.getDate()}`:c.rp=='b'?`Dia ${x.getDate()}, a cada 2 meses`:`Todo ano, ${x.getDate()} de ${MES[x.getMonth()]}`};
/* O que vai embaixo do nome, na lista */
const ctSub=c=>[brl(c.v),c.vt?`${c.vz} de ${c.vt}`:'',repT(c).replace(/^./,x=>x.toLowerCase()),c.fi?`fiado com ${esc(c.fi)}`:''].filter(Boolean).join(', ');
/* Completa a fila até 90 dias à frente, e sempre com pelo menos a próxima. Devolve as que criou */
const repFila=c=>{if(!c.rp||c.fim)return[];const l=CT.filter(x=>x.sr==c.sr);let u=Math.max(...l.map(x=>x.vz||1));const no=[];while(no.length<REPM&&!(c.vt&&u>=c.vt)){const d=repDia(c.d0,c.rp,u);if(!c.vt&&d>REPF&&(no.length||l.some(x=>!x.pago)))break;const n={id:c.sr+'-'+(u+1),n:c.n,v:c.v,cat:c.cat,sr:c.sr,rp:c.rp,d0:c.d0,vz:u+1,d,pago:false,dp:null};if(c.vt)n.vt=c.vt;if(c.fi)n.fi=c.fi;CT.push(n);no.push(n);u++}return no};
const ctTira=l=>l.forEach(c=>{const i=CT.indexOf(c);if(i>=0)CT.splice(i,1)});
/* Na lista entra tudo que já venceu e só a próxima de cada uma que se repete */
const aPagar=()=>{const v=new Set;return CT.filter(c=>!c.pago).sort((a,b)=>a.d-b.d||(a.vz||0)-(b.vz||0)).filter(c=>{if(!c.sr||c.d<0)return true;if(v.has(c.sr))return false;v.add(c.sr);return true})};
/* Os campos, iguais no celular e no painel. `p`: começo do id */
const repCampos=p=>`${sel(p+'-r','Este gasto se repete?',REPS.map(([k,n])=>`<option value="${k}">${n}</option>`).join(''))}<div id="${p}-rx" hidden>${sel(p+'-k','Por quantas vezes','<option value="">Sempre, até eu parar</option>'+Array.from({length:REPM-1},(_,i)=>`<option value="${i+2}">${i+2} vezes</option>`).join(''))}<p class="su" id="${p}-rt" aria-live="polite"></p></div><label class="chk"><input type="checkbox" id="${p}-f"><span>Comprei fiado</span></label><div id="${p}-fx" hidden>${inp(p+'-fi','Com quem','maxlength="40" placeholder="Ex.: distribuidora do João"')}</div>`;
const repLe=p=>{const rp=val(p+'-r'),vt=+val(p+'-k')||0,fi=$('#'+p+'-f').checked?val(p+'-fi'):'';return{rp,vt:rp?vt:0,fi}};
const repVe=p=>{const r=$('#'+p+'-r');if(!r)return;const{rp,vt}=repLe(p),d=+val(p+'-d'),v=dinheiro(val(p+'-v'));$(`#${p}-rx`).hidden=!rp;$(`#${p}-fx`).hidden=!$(`#${p}-f`).checked;if(!rp)return;const z=vt?repDia(d,rp,vt-1):0;
 $(`#${p}-rt`).textContent=`${repT({rp,d})}, a partir de ${diaT(d).toLowerCase()}.`+(vt?` A última é em ${dma(z)}/${dt(z).getFullYear()}.`+(v>0?` No total, ${brl(v*vt)}.`:''):'')};
for(const t of['input','change'])document.addEventListener(t,e=>{const p=/^(gs|ct)-(r|k|d|v|f)$/.exec(e.target.id||'')?.[1];if(p)repVe(p)});
/* Grava o gasto novo com as vezes que faltam. Devolve o desfazer e a frase */
const ctNova=(c,{rp,vt,fi})=>{if(fi)c.fi=fi;if(rp)Object.assign(c,{rp,sr:c.id,d0:c.d,vz:1},vt?{vt}:{});CT.push(c);const l=[c,...repFila(c)];return[()=>ctTira(l),`Lançou ${c.n}: ${brl(c.v)}${rp?`. ${repT(c)}${vt?`, ${vt} vezes`:''}`:''}`]};
/* Abre uma conta da lista: o que é, de quanto em quanto tempo, e parar */
X.conta_=i=>{const c=CT.find(x=>x.id==i);if(!c)return;const pr=c.sr?CT.filter(x=>x.sr==c.sr&&!x.pago&&x!=c&&x.d>=c.d).sort((a,b)=>a.d-b.d):[],h=()=>`<h2>${esc(c.n)}</h2><p>${ctSub(c)}</p><p class="su">${c.d<0?`Venceu ${diaT(c.d).toLowerCase()}`:`Vence ${diaT(c.d).toLowerCase()}`}${pr.length?`. Depois: ${pr.slice(0,3).map(x=>dma(x.d)).join(', ')}`:''}.</p>${bt('ctPg:'+c.id,'Paguei','pri')}${c.rp?bt('repPara:'+c.id,'Parar de repetir'):''}${bt('ctApaga:'+c.id,c.rp?'Apagar só esta':'Apagar este gasto')}`;A.vista=='painel'?pm(h()):folha(h)};
const ctFecha=()=>A.vista=='painel'?pmF():fechaFolha();
X.ctPg=i=>{ctFecha();X.pagar(i)};
X.repPara=i=>{const c=CT.find(x=>x.id==i);if(!c?.sr)return;const l=CT.filter(x=>x.sr==c.sr),f=l.filter(x=>!x.pago&&x!=c&&x.d>c.d);l.forEach(x=>x.fim=1);ctTira(f);ctFecha();fez(`Parou de repetir ${c.n}. A de ${dma(c.d)} continua na lista`,()=>{l.forEach(x=>delete x.fim);CT.push(...f)})};
X.ctApaga=i=>{const c=CT.find(x=>x.id==i);if(!c||c.pago)return;const no=c.sr?repFila(c):[];ctTira([c]);ctFecha();fez(`Apagou ${c.n}: ${brl(c.v)}`,()=>{ctTira(no);CT.push(c)})};
