'use strict';
/* CATEGORIAS do dono em Serviços e produtos (pedido de 01/01/2027). Só o dono cria, muda e apaga. Entra logo depois de servicos.js.
   Ele escolhe se o cliente vê. Mudar isso muda todos os itens dela; no real, o servidor confere e faz o mesmo. Apagar nunca apaga item. */
{
const dono=()=>A.modo=='dono'||A.vista=='painel',pn=()=>A.vista=='painel',abre=f=>pn()?pm(f()):folha(f),fecha=()=>pn()?pmF():fechaFolha();
const da=i=>PR.filter(p=>p.cat==i),temP=i=>da(i).filter(p=>!p.fora).length,CASA_=['produtos','servicos','bebidas e petiscos'];
X.catLista=()=>{if(!dono())return;pm(`<h2>Categorias</h2><ul class="ct-v">${[['','Produtos',1,secN(p=>!soCasa(p)&&!catP(p.cat))],['','Bebidas e petiscos',0,secN(p=>soCasa(p)&&!catP(p.cat))],...CATP.map(c=>[c.id,c.n,c.vis,temP(c.id)])].map(([i,n,v,q])=>`<li><div><b>${esc(n)}</b><small>${q?conte(q,'item','itens'):'Sem itens'}. ${v?'O cliente vê':'Só a equipe vê'}.</small></div>${i?bt('catEd:'+i,'Mudar'):''}</li>`).join('')}</ul>${bt('catEd',I('plus')+'Nova categoria','pr')}`)};
const secN=f=>PR.filter(p=>!p.fora&&f(p)).length;
X.catEd=i=>{if(!dono())return;const c=typeof i=='string'?catP(i):null;A.idn=c?.id||novoId('ct');
 abre(()=>`<h2>${c?'Mudar categoria':'Nova categoria'}</h2>${inp('ct-n','Nome',`maxlength="30" placeholder="Ex.: Camisetas" value="${esc(c?.n??'')}"`)}<fieldset class="si-q ct-q"><legend>Quem vê</legend>${[[0,'Só a equipe'],[1,'O cliente também']].map(([v,n])=>`<label><input type="radio" name="ct-v" value="${v}" ${(c?+c.vis:0)==v?'checked':''}><span>${n}</span></label>`).join('')}</fieldset><p class="erro" id="ct-er" role="alert"></p>${bt('catOk','Salvar','pri pr')}${c?bt('catTira:'+c.id,'Apagar categoria','per'):''}`)};
X.catOk=()=>{const e=$('#ct-n');if(!dono()||!e)return;const n=e.value.trim(),vis=$('[name=ct-v]:checked')?.value=='1',c=catP(A.idn),er=t=>{$('#ct-er').textContent=t;e.focus()};
 if(!n)return er('Escreva o nome.');if(CASA_.includes(limpa(n))||CATP.some(x=>x!==c&&limpa(x.n)==limpa(n)))return er('Já existe uma categoria com esse nome.');
 if(!c){if(CATP.length>=20)return er('São até 20 categorias. Apague uma para criar outra.');const x={id:A.idn,n,vis};CATP.push(x);SA=x.id;fecha();fez('Criou a categoria '+n,()=>CATP.splice(CATP.indexOf(x),1));return rola()}
 const l=da(c.id);if(c.vis&&!vis&&l.some(p=>pedido(p.id)))return er('Um cliente reservou um item desta categoria. Entregue ou desfaça a reserva antes.');
 const de={...c},o=l.map(p=>[p,p.balcao]);Object.assign(c,{n,vis});l.forEach(p=>p.balcao=!vis);fecha();fez('Mudou a categoria '+n,()=>{Object.assign(c,de);o.forEach(([p,b])=>p.balcao=b)});rola()};
const rola=()=>{if(!pn())abaV()};
X.catTira=i=>{const c=catP(i);if(!dono()||!c)return;const q=temP(i);abre(()=>`<h2>Apagar ${esc(c.n)}?</h2><p>${q?`${q==1?'O item dela vai':`Os ${q} itens dela vão`} para ${c.vis?'Produtos':'Bebidas e petiscos'}, com foto, preço e estoque.`:'Ela está vazia.'}</p><div class="si-x">${bt('catTiraOk:'+i,'Apagar categoria','per')}</div>`)};
X.catTiraOk=i=>{const k=CATP.findIndex(c=>c.id==i);if(!dono()||k<0)return;const c=CATP[k],l=da(i);CATP.splice(k,1);l.forEach(p=>p.cat='');if(SA==i)SA=c.vis?'p':'b';fecha();fez('Apagou a categoria '+c.n,()=>{CATP.splice(k,0,c);l.forEach(p=>p.cat=i)});rola()};
}
