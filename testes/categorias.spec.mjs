/* Pedido de 01/01/2027: "O dono da barbearia, ele consiga criar nova categoria. Igual você fez bebidas e petiscos" */
import { expect, test } from '@playwright/test';
import {paginas} from './servidor.mjs';

const abre=async(page,modo)=>{await page.goto(paginas()[0]);await page.waitForFunction(()=>typeof X!=='undefined'&&document.querySelector('#tela .scr'));await page.evaluate(m=>X.modo(m),modo);await page.waitForTimeout(500)};
const cria=async(page,n,vis)=>{await page.evaluate(()=>{go('dserv');X.siAba('p')});await page.waitForTimeout(400);await page.locator('#tela .scr:not(.saindo) [data-a=catEd]').click();await page.locator('#ct-n').fill(n);if(vis)await page.locator('[name=ct-v][value="1"]').check();await page.locator('#folha [data-a=catOk]').evaluate(b=>b.click());await page.waitForTimeout(400)};
const item=async(page,n,p)=>{await page.evaluate(()=>X.siEd(SA));await page.locator('#folha #si-n').fill(n);await page.locator('#folha #si-p').fill(p);await page.locator('#folha form').evaluate(f=>f.requestSubmit())};
const t=page=>page.locator('#tela .scr:not(.saindo)');

test('dono cria categoria só da equipe: aparece em Vender e o cliente não vê',async({page})=>{
  await abre(page,'dono');await cria(page,'Ferramentas');await expect(t(page).locator('.si-a .on')).toHaveText('Ferramentas');await expect(t(page)).toContainText('O cliente não vê');
  await item(page,'Tesoura','80');expect(await page.evaluate(()=>{const p=PR.find(p=>p.n==='Tesoura');return[p.balcao,catP(p.cat).n,prC().includes(p),cpDe(BR[0],p.id)]})).toEqual([true,'Ferramentas',false,0]);
  await page.evaluate(()=>{X.modo('barbeiro');X.venda()});await page.waitForTimeout(500);await expect(t(page).locator('.vd-h')).toHaveText(['Bebidas e petiscos','Ferramentas','Produtos']);
  await page.evaluate(()=>{X.modo('cliente');go('prod')});await page.waitForTimeout(500);await expect(t(page)).not.toContainText(/Tesoura|Ferramentas/);await expect(t(page)).toContainText('Pomada matte');
});
test('categoria que o cliente vê vira título em Produtos e dá para reservar',async({page})=>{
  await abre(page,'dono');await cria(page,'Camisetas',1);await item(page,'Camiseta preta','90');
  await page.evaluate(()=>{X.modo('cliente');go('prod')});await page.waitForTimeout(500);await expect(t(page).locator('.vd-h')).toHaveText(['Camisetas']);await expect(t(page)).toContainText('Camiseta preta');
  /* Com reserva aberta ela não pode sumir do cliente; sem reserva, todos os itens somem junto */
  await page.evaluate(()=>{X.modo('dono');S.reservas.push({id:'rx',cli:0,pid:PR.find(p=>p.n==='Camiseta preta').id,ag:null,st:'separado'});X.catEd(CATP[0].id)});
  await page.locator('[name=ct-v][value="0"]').check();await page.locator('#folha [data-a=catOk]').evaluate(b=>b.click());await expect(page.locator('#ct-er')).toContainText('reservou');
  await page.evaluate(()=>{S.reservas=S.reservas.filter(r=>r.id!=='rx')});await page.locator('#folha [data-a=catOk]').evaluate(b=>b.click());expect(await page.evaluate(()=>prC().some(p=>p.n==='Camiseta preta'))).toBe(false);
});
test('apagar a categoria guarda os itens, desfazer devolve, e nome repetido não entra',async({page})=>{
  await abre(page,'dono');await cria(page,'Camisetas');await item(page,'Camiseta preta','90');
  await page.evaluate(()=>X.catEd());for(const n of['camisetas','Produtos','']){await page.locator('#ct-n').fill(n);await page.locator('#folha [data-a=catOk]').evaluate(b=>b.click());await expect(page.locator('#ct-er')).not.toBeEmpty()}
  await page.evaluate(()=>X.fechaFolha());await page.evaluate(()=>X.catTira(CATP[0].id));await expect(page.locator('#folha')).toContainText('vai para Bebidas e petiscos');await page.locator('#folha [data-a^=catTiraOk]').click();await page.waitForTimeout(300);
  expect(await page.evaluate(()=>{const p=PR.find(p=>p.n==='Camiseta preta');return[CATP.length,p.cat,p.balcao,SA]})).toEqual([0,'',true,'b']);
  await page.locator('#aviso button').click();expect(await page.evaluate(()=>[CATP.length,PR.find(p=>p.n==='Camiseta preta').cat===CATP[0].id])).toEqual([1,true]);
});
test('barbeiro e cliente não criam nem apagam categoria',async({page})=>{
  await abre(page,'dono');await cria(page,'Camisetas');
  for(const m of['barbeiro','cliente']){await page.evaluate(m=>{X.modo(m);X.catEd();X.catTiraOk(CATP[0].id)},m);expect(await page.evaluate(()=>[CATP.length,!!document.querySelector('#ct-n')])).toEqual([1,false])}
});
test('painel: lista as categorias, cria e cadastra produto nela; Avaliações tem ícone no menu',async({page},info)=>{
  if(info.project.name!=='1440')return;
  await abre(page,'dono');await page.evaluate(()=>{X.modo('painel');X.p('prods')});await page.locator('#painel [data-a=catLista]').click();await page.locator('#p-mod [data-a=catEd]').click();await page.locator('#ct-n').fill('Camisetas');await page.locator('[name=ct-v][value="1"]').check();await page.locator('#p-mod [data-a=catOk]').click();
  await page.evaluate(()=>X.pProd());await page.locator('#pp-n').fill('Camiseta');await page.locator('#pp-p').fill('90');await page.locator('#pp-c').fill('30');await page.locator('#pr-cat').selectOption({label:'Camisetas, o cliente vê'});await page.locator('#p-mod [data-a^=ppOk]').click();
  await expect(page.locator('#painel .tb')).toContainText('Camisetas');expect(await page.evaluate(()=>[PR.find(p=>p.n==='Camiseta').balcao,document.querySelectorAll('.io:empty').length])).toEqual([false,0]);
});
