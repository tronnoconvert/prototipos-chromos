/* Regras do dono do produto de 29/12/2026. Valem no protótipo e no aplicativo de verdade; aqui, o protótipo. */
import {test,expect} from '@playwright/test';
import {APP,MAE,paginas} from './servidor.mjs';

const larg=i=>+i.project.name;
const abre=async page=>{const e=[];page.on('pageerror',x=>e.push(x.message));
  await page.addInitScript(t=>{const R=Date,k=t-R.now();window.Date=class extends R{constructor(...a){super(...(a.length?a:[R.now()+k]))}static now(){return R.now()+k}}},Date.parse('2026-03-10T10:00:00-03:00'));
  await page.goto(paginas()[0]);await expect(page.locator('#tela .scr').first()).toBeVisible();return e};

test('1: nenhum preço junto do horário, nem a opção de ligar',async({page})=>{
  const e=await abre(page);
  await page.evaluate(()=>{X.modo('cliente');S.precoHora=true;A.pilha=[{t:'inicio'},{t:'agendar'}];iniciaB({svs:['corte'],bar:'any',d:1,passo:3,rap:1});desenha()});
  await expect(page.locator('.mk-h button').first()).toBeVisible();
  expect(await page.locator('.mk-h').innerText()).not.toContain('R$');expect(await page.locator('.mk-r').innerText()).not.toContain('R$');
  await page.evaluate(()=>{X.modo('dono');go('dserv')});expect(await page.locator('body').innerText()).not.toMatch(/preço nos horários/i);
  await page.evaluate(()=>{X.modo('painel');X.p('servs')});expect(await page.locator('#painel').innerText()).not.toMatch(/preço nos horários|Tela de marcação/i);
  expect(e).toEqual([]);
});
test('2: Horários e cadeiras não conta horários livres por barbeiro',async({page})=>{
  const e=await abre(page);await page.evaluate(()=>{X.modo('cliente');X.verHor();A.H.d=1;desenha()});
  await expect(page.locator('#tela .scr[data-t=horarios]')).toBeVisible();expect(await page.locator('#tela').innerText()).not.toMatch(/\d+ livre/);
  expect(e).toEqual([]);
});
test('3: "Qualquer um" segue a ordem do dono, com setas para mudar',async({page})=>{
  test.skip(!MAE,'precisa de uma equipe, e a barbearia pode ter uma pessoa só');
  const e=await abre(page);
  const r=await page.evaluate(()=>{const v=(d,svs)=>{const s=livres('any',d,duracao(svs),null,svs).find(s=>s.bs.length>2);return{todos:s.bs.slice(),fica:escolheBar({svs,d,ini:s.t})}};
    const ids=BR.map(b=>b.id),a=v(1,['corte']);ORD.push(ids[2],ids[1]);V++;const b=v(1,['corte']);return{ids,a,b}});
  expect(r.a.fica).toBe(r.a.todos[0]);expect(r.a.todos).toEqual(r.ids.filter(i=>r.a.todos.includes(i)));
  const quer=[r.ids[2],r.ids[1],...r.ids.filter(i=>i!==r.ids[2]&&i!==r.ids[1])].filter(i=>r.b.todos.includes(i));
  expect(r.b.todos).toEqual(quer);expect(r.b.fica).toBe(quer[0]);
  /* Quem não faz todos os serviços não entra, mesmo sendo o primeiro */
  expect(await page.evaluate(()=>{const p=ORD[0];SV.find(s=>s.id==='barba').bars=BR.map(b=>b.id).filter(i=>i!==p);V++;return livres('any',2,60,null,['corte','barba']).some(s=>s.bs.includes(p))})).toBe(false);
  await page.evaluate(()=>{ORD.length=0;X.modo('painel');X.p('equipe')});
  const l=page.locator('#painel .ordb');await expect(l.locator('.es')).toHaveCount(r.ids.length);
  await expect(l.locator('button').first()).toBeDisabled();await l.locator('[data-a^="ordB:"][data-a$=":1"]').first().click();
  expect(await page.evaluate(()=>ORD.slice(0,2))).toEqual([r.ids[1],r.ids[0]]);
  /* A seta de subir existe na tela e desfaz a troca */
  await l.locator('[data-a$=":-1"]:not([disabled])').first().click();expect(await page.evaluate(()=>ORD.slice(0,2))).toEqual([r.ids[0],r.ids[1]]);
  expect(e).toEqual([]);
});
test('4: barbeiro indica uma barbearia, e o desconto é da barbearia',async({page})=>{
  const e=await abre(page);await page.evaluate(()=>{X.modo('barbeiro');go('bcom',null,'e-fade',1)});
  await page.locator('#tela [data-a=indica]').click();
  await expect(page.locator('#folha')).toContainText('O desconto é da barbearia');expect(await page.locator('#folha').innerText()).not.toContain('R$');
  expect(e).toEqual([]);
});
test('5: nomes, preço e presente dos planos',async({page},info)=>{
  const e=await abre(page);
  const v=await page.evaluate(()=>[planoV(3),planoV(5),planoV(6),planoV(8),IAV.vale]);expect(v).toEqual([447,447,497,597,15]);
  await page.evaluate(()=>{poeIA(0);X.modo('dono');X.iaUp()});const t=await page.locator('body').innerText();
  expect(await page.evaluate(()=>[...document.querySelectorAll('.ia-q>div')].filter(d=>d.offsetParent&&d.scrollWidth>d.clientWidth+1).length)).toBe(0);
  expect(t).toContain('App de Agendamento e Gestão');expect(t).toContain('App de Agendamento + Secretária virtual com IA');expect(t).toMatch(/R\$\s447/);expect(t).not.toContain('499');
  if(larg(info)===1440){await page.evaluate(()=>{fechaTudo();X.modo('barbeiro');go('bcom')});expect(await page.locator('#tela').innerText()).not.toMatch(/R\$\s447|R\$\s50 /)}
  expect(e).toEqual([]);
});
test('7: foto e story só saem com a confirmação de que não é de menor',async({page})=>{
  const e=await abre(page);
  await page.evaluate(()=>{X.modo('cliente');S.eu=0;X.novoPost();X.npF('f','p2')});
  await expect(page.locator('#cheia')).toContainText('Não é foto de menor de 18 anos');expect(await page.locator('#cheia').innerText()).not.toMatch(/responsável/i);
  const n=await page.evaluate(()=>{const k=()=>POSTS.length+S.mod.length,a=k();X.npOk();return k()-a});expect(n).toBe(0);
  await page.locator('#np-ok').check();expect(await page.evaluate(()=>{const k=()=>POSTS.length+S.mod.length,a=k();X.npOk();return k()-a})).toBe(1);
  await page.evaluate(()=>{X.novoStory();X.stEx('t1');X.edPub()});await expect(page.locator('#folha')).toContainText('Não é foto de menor de 18 anos');
  const h=await page.evaluate(()=>{const k=()=>STO.reduce((n,s)=>n+s.it.length,0),a=k();X.edPubOk();const b=k();document.querySelector('#ed-ok').checked=true;X.edPubOk();return[b-a,k()-a]});expect(h).toEqual([0,1]);
  expect(e).toEqual([]);
});
test('7: quem tem menos de 18 anos não publica',async({page})=>{
  const e=await abre(page);
  const r=await page.evaluate(()=>{X.modo('cliente');S.eu=0;eu().nasc=[1,1,2012];X.novoPost();X.npF('f','p2');document.querySelector('#np-ok').checked=true;const k=()=>POSTS.length+S.mod.length,a=k();X.npOk();return k()-a});
  expect(r).toBe(0);await expect(page.locator('#aviso')).toContainText('18 anos');expect(e).toEqual([]);
});
test('continua: 12 marcas, três caixinhas iguais, sem sorteio, e nada de cartão ou sinal para o cliente',async({page})=>{
  const e=await abre(page);
  expect(await page.evaluate(()=>{X.modo('cliente');S.eu=0;return anelJ(3).match(/<path/g).length})).toBe(12);
  await page.evaluate(()=>{PRC.on=true;delete PRESG[0];X.presCli()});await expect(page.locator('.jg')).toBeVisible();
  const pr=await page.evaluate(()=>JO.pr);for(const i of [0,1,2])expect(await page.evaluate(()=>JO.pr),String(i)).toBe(pr);
  expect(await page.locator('body').innerText()).not.toMatch(/sorteio|sorte\b|chance/i);
  await page.evaluate(()=>{fechaTudo();A.pilha=[{t:'inicio'},{t:'agendar'}];iniciaB({svs:['corte'],bar:BR[0].id,d:1,ini:600,passo:4});desenha()});
  expect(await page.locator('#tela').innerText()).not.toMatch(/\bsinal\b|cartão|pagar agora/i);
  expect(e).toEqual([]);
});
test('painel: o cartão das fotos não pega o estilo da lista de espera, e a ordem não encosta no cartão de cima',async({page})=>{
  await page.goto(APP);await page.waitForFunction(()=>typeof X=='object'&&typeof Q=='object');
  const r=await page.evaluate(()=>{X.modo('painel');const o={};for(const k of['servs','prods']){X.p(k);const c=document.querySelector('#painel .cd.mk-q'),b=getComputedStyle(c),p=b.padding;c.classList.remove('mk-q');o[k]=b.textAlign!='center'&&b.padding==p}
    X.p('equipe');const c=document.querySelector('#painel .ordb')?.closest('.cd');/* Uma pessoa só não tem ordem para escolher */o.ordem=!c?BR.length<2:c.getBoundingClientRect().top-c.previousElementSibling.getBoundingClientRect().bottom>=10;return o});
  expect(r).toEqual({servs:true,prods:true,ordem:true});
});
