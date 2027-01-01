/* Bebidas e lanches: só o dono e o barbeiro veem e lançam (pedido de 01/01/2027) */
import { expect, test } from '@playwright/test';
import {paginas} from './servidor.mjs';

const abre=async(page,modo)=>{await page.goto(paginas()[0]);await page.waitForFunction(()=>typeof X!=='undefined'&&document.querySelector('#tela .scr'));await page.evaluate(m=>X.modo(m),modo);await page.waitForTimeout(500)};
const BEB=/Água|Refrigerante|Energético|Amendoim/;
test('cliente não vê bebida em nenhuma tela e não consegue reservar',async({page})=>{
  await abre(page,'cliente');const t=page.locator('#tela');
  for(const a of['inicio','prod']){await page.evaluate(a=>a==='prod'?go('prod'):0,a);await page.waitForTimeout(400);await expect(t).not.toContainText(BEB)}
  await expect(t).toContainText('Pomada matte');
  expect(await page.evaluate(()=>{const n=S.reservas.length,e=pr('agua').est;X.poeRes('agua');return[S.reservas.length-n,pr('agua').est-e]})).toEqual([0,0]);
});
for(const modo of['barbeiro','dono'])test(`${modo} vende água e pomada na mesma conta`,async({page})=>{
  await abre(page,modo);await page.evaluate(()=>X.venda());const t=page.locator('#tela .scr:not(.saindo)');
  await expect(t.locator('.vd-h')).toHaveText(['Bebidas e petiscos','Produtos']);const e=await page.evaluate(()=>[pr('agua').est,pr('pom').est,VENDAS.length]);
  await t.locator('[data-a="vdMais:agua"]').click();await page.waitForTimeout(400);await t.locator('[data-a="vdMais:agua"]').click();await t.locator('[data-a="vdMais:pom"]').click();
  await expect(t.locator('.vd-b')).toContainText('3 itens');await expect(t.locator('.vd-b')).toContainText('63');
  await page.evaluate(()=>{X.vdRecebe();X.vdPaga('pix')});
  expect(await page.evaluate(()=>[pr('agua').est,pr('pom').est,VENDAS.length])).toEqual([e[0]-2,e[1]-1,e[2]+1]);
});
test('dono cadastra bebida: entra em Vender e o cliente não vê; virar produto mostra ao cliente',async({page})=>{
  await abre(page,'dono');await page.evaluate(()=>{go('dserv');X.siAba('b')});await page.waitForTimeout(400);
  await expect(page.locator('#tela')).toContainText('O cliente não vê');await page.evaluate(()=>X.siEd('b'));
  await page.locator('#folha #si-n').fill('Água com gás');await page.locator('#folha #si-p').fill('5');await page.locator('#folha .pri').click();
  expect(await page.evaluate(()=>{const p=PR.find(p=>p.n==='Água com gás');return[p.balcao,p.tp,prC().includes(p),cpDe(BR[0],p.id)]})).toEqual([true,'agua',false,0]);
  await page.evaluate(()=>X.siEd('b',PR.find(p=>p.n==='Água com gás').id));await page.locator('#folha #pr-cat').selectOption('p');await page.locator('#folha form').evaluate(f=>f.requestSubmit());
  expect(await page.evaluate(()=>prC().some(p=>p.n==='Água com gás'))).toBe(true);
});
test('produto reservado por cliente não vira bebida antes de resolver a reserva',async({page})=>{
  await abre(page,'dono');await page.evaluate(()=>{S.reservas.push({id:'rx',cli:0,pid:'pom',ag:null,st:'separado'});X.siEd('p','pom')});
  await page.locator('#folha #pr-cat').selectOption('b');await page.locator('#folha .pri').click();await expect(page.locator('#si-er')).toContainText('reservou');
  expect(await page.evaluate(()=>!!pr('pom').balcao)).toBe(false);
});
test('cadastro rápido e o do painel também marcam bebida',async({page},info)=>{
  await abre(page,'dono');await page.evaluate(()=>X.cProd());await page.locator('#np-n').fill('Monster');await page.locator('#np-p').fill('15');await page.locator('#np-c').fill('8');await page.locator('#folha #pr-cat').selectOption('b');await page.locator('#folha [data-a=prOk]').click();
  expect(await page.evaluate(()=>{const p=PR.find(p=>p.n==='Monster');return[p.balcao,p.tp,prC().includes(p)]})).toEqual([true,'latinha',false]);
  if(info.project.name!=='1440')return;
  await page.evaluate(()=>{X.modo('painel');X.p('prods');X.pProd()});await page.locator('#pp-n').fill('Suco');await page.locator('#pp-p').fill('8');await page.locator('#pp-c').fill('3');await page.locator('#p-mod #pr-cat').selectOption('b');await page.locator('#p-mod [data-a^=ppOk]').click();
  expect(await page.evaluate(()=>{const p=PR.find(p=>p.n==='Suco');return[p.balcao,prC().includes(p)]})).toEqual([true,false]);
});
/* Pedido de 01/01/2027: "adicionar novos produtos também, inclusive com fotos, caso eles queiram" */
test('produto novo já nasce com foto, e sem foto fica o desenho',async({page},info)=>{
  const png={name:'f.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64')};
  const tem=n=>page.evaluate(n=>!!PR.find(p=>p.n===n).img,n);
  await abre(page,'dono');await page.evaluate(()=>{go('dserv');X.siEd('p')});await page.locator('#si-n').fill('Cera');await page.locator('#si-p').fill('30');
  await page.locator('#folha [data-foto="fp:1"]').first().setInputFiles(png);await expect(page.locator('#folha #fp-v img')).toHaveCount(1);await page.locator('#folha form').evaluate(f=>f.requestSubmit());expect(await tem('Cera')).toBe(true);
  await page.evaluate(()=>X.cProd());await expect(page.locator('#folha #fp-v img')).toHaveCount(0);await page.locator('#np-n').fill('Gel');await page.locator('#np-p').fill('15');await page.locator('#np-c').fill('8');await page.evaluate(()=>X.prOk());expect(await tem('Gel')).toBe(false);
  if(info.project.name!=='1440')return;
  await page.evaluate(()=>{X.modo('painel');X.p('prods');X.pProd('pom')});await page.locator('#p-mod [data-foto="fp:1"]').first().setInputFiles(png);await expect(page.locator('#p-mod #fp-v img')).toHaveCount(1);await page.locator('#p-mod [data-a^=ppOk]').click();expect(await tem('Pomada matte')).toBe(true);
});
/* Pedido de 01/01/2027: "não é só uma bebida, né? A pessoa pode querer vender um petisco, qualquer coisa lá" */
test('petisco nasce com desenho de pacote, não de latinha',async({page})=>{
  await abre(page,'dono');expect(await page.evaluate(()=>['batata','cafe','coca cola','agua com gas'].map(n=>desB(n).tp))).toEqual(['pacote','pacote','latinha','agua']);
});
