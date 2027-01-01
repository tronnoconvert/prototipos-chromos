/* Conqor Academy: uma matéria por dia, só para quem corta */
import {test,expect} from '@playwright/test';
import {paginas} from './servidor.mjs';
const abre=async page=>{await page.goto(paginas()[0],{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#tela .scr'))};

test('barbeiro: aba no menu, matéria do dia, leitura inteira e marca de lida',async({page})=>{
  await abre(page);await page.evaluate(()=>X.modo('barbeiro'));
  await page.locator('#barra [data-a="aba:academy"]').click();
  await expect(page.locator('#tela h1')).toHaveText('Conqor Academy');
  const m=await page.evaluate(()=>acHoje()),on=page.locator('#tela .ac-r .on');await expect(on.locator('h2')).toHaveText(m.t);await expect(on).toHaveCount(1);await on.locator('button').click();
  await expect(page.locator('#tela .ac-m h2')).toHaveText(m.t);
  await expect(page.locator('#tela .ac-m aside')).toContainText(m.uso);
  await page.evaluate(()=>volta());await expect(on.locator('button')).toHaveText('Ler de novo');
  /* A capa ocupa a tela inteira, rola de dia em dia, e o voltar da leitura cai no mesmo dia */
  expect(await page.evaluate(()=>{const t=$('#tela'),r=$('.ac-r');return[Math.abs(r.clientHeight-t.clientHeight)<2,t.scrollHeight-t.clientHeight<2,$$('section',r).length==acAntes().length+1]})).toEqual([true,true,true]);
  await page.locator('#tela .ac-g button').nth(2).click();const a=await page.evaluate(()=>acAntes()[1].m);await expect(on.locator('h2')).toHaveText(a.t);await expect(page.locator('#tela .ac-g .on')).toHaveCount(1);
  await on.locator('button').click();await expect(page.locator('#tela .ac-m h2')).toHaveText(a.t);await page.evaluate(()=>volta());await expect(on.locator('h2')).toHaveText(a.t);
  await on.locator('button').click();const n=await page.evaluate(()=>acAntes()[2].m);await page.locator('#tela .ac-n').click();await expect(page.locator('#tela .ac-m h2')).toHaveText(n.t);await page.evaluate(()=>volta());await expect(on.locator('h2')).toHaveText(n.t);
  /* Abriu a leitura com a tela ainda rolando: o aviso atrasado não pode trocar o dia guardado */
  expect(await page.evaluate(async()=>{const r=$('.ac-r'),k=acK;go('dfin');r.dispatchEvent(new Event('scroll'));await new Promise(f=>setTimeout(f,50));return[k>0,acK==k]})).toEqual([true,true]);
});
test('dono entra pela faixa; cliente não tem aba, faixa nem leitura',async({page})=>{
  await abre(page);await page.evaluate(()=>{X.modo('dono');X.aba('comu')});
  await page.locator('#tela .ac-f').click();await expect(page.locator('#tela h1')).toHaveText('Conqor Academy');
  const r=await page.evaluate(()=>{X.modo('cliente');const o=[];for(const[t,p]of[['inicio'],['comu'],['academy'],['mat',MATS[0].id]]){go(t,p);o.push(document.querySelector('#tela').innerHTML+document.querySelector('#barra').innerHTML)}return o.some(h=>h.includes('Academy')||h.includes('class="ac-'))});
  expect(r).toBe(false);
});
test('cada dia traz uma matéria diferente e as anteriores não se repetem',async({page})=>{
  await abre(page);
  const r=await page.evaluate(()=>{const a=acAntes().map(x=>x.m.id),k=acDia();return{rep:new Set([acHoje().id,...a]).size==a.length+1,ids:new Set(MATS.map(m=>m.id)).size==MATS.length,muda:MATS[k%MATS.length].id!=MATS[(k+1)%MATS.length].id,foto:MATS.every(m=>m.f),ok:MATS.every(m=>m.t&&m.sub&&m.uso&&m.p.length>3&&m.fontes.length>1&&m.fontes.every(f=>/^https:\/\//.test(f.u)))}});
  expect(r).toEqual({rep:true,ids:true,muda:true,foto:true,ok:true});
});
