/* Página do barbeiro em capa de revista e avaliações da barbearia (v74) */
import {test,expect} from '@playwright/test';
import {paginas} from './servidor.mjs';
const abre=async page=>{await page.goto(paginas()[0],{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#tela .scr'))};
const MAU='<img src=x onerror=window.furou=1>';
test('avaliações: 5 ou mais à vista, só quem já foi atendido, uma por pessoa, muda, apaga e desfaz',async({page},i)=>{
  await abre(page);await page.evaluate(()=>{go('inicio');document.querySelector('.aes').scrollIntoView({block:'start',behavior:'instant'})});
  await expect(page.locator('#tela .ae-l')).toHaveCount(5);
  if(i.project.name==='390')expect(await page.evaluate(()=>{const z=document.querySelector('#barra').getBoundingClientRect().top;return[...document.querySelectorAll('#tela .ae-l')].filter(e=>e.getBoundingClientRect().bottom<=z).length})).toBe(5);
  await expect(page.locator('#tela .ae-l').first()).not.toContainText(await page.evaluate(()=>BR[0].n));
  const n0=await page.evaluate(()=>S.av.length);
  await page.locator('#tela .ae-b').click();await page.waitForTimeout(400);await page.locator('#folha [data-a=avOk]').click();await expect(page.locator('#aviso')).toContainText('Toque em uma nota');
  await page.locator('#folha [data-a="avNota:4"]').click();await page.locator('#av-t').fill(MAU);await page.waitForTimeout(400);await page.locator('#folha [data-a=avOk]').click();
  await expect(page.locator('#tela .ae-l').first()).toContainText(MAU);await expect(page.locator('#tela .ae-l').first()).toContainText('Sua avaliação, hoje');
  expect(await page.evaluate(()=>[S.av.length,window.furou])).toEqual([n0+1,undefined]);
  /* De novo: muda a mesma, não cria outra */
  await page.waitForTimeout(400);await page.evaluate(()=>X.avNova());await page.locator('#folha [data-a="avNota:2"]').click();await page.waitForTimeout(400);await page.locator('#folha [data-a=avOk]').click();
  expect(await page.evaluate(()=>[S.av.length,S.av.find(a=>a.cli===S.eu).n])).toEqual([n0+1,2]);
  await page.waitForTimeout(400);await page.evaluate(()=>X.avApaga());expect(await page.evaluate(()=>S.av.length)).toBe(n0);
  await page.evaluate(()=>X.desfaz());expect(await page.evaluate(()=>S.av.length)).toBe(n0+1);
  /* Quem nunca foi atendido não avalia */
  await page.evaluate(()=>{const c=CLI.find(c=>!ficha(c.id).n);S.av=S.av.filter(a=>a.cli!==c.id);S.eu=c.id;X.avNova()});await expect(page.locator('#folha')).toContainText('Avalie depois do corte');await expect(page.locator('#av-t')).toHaveCount(0);
});
test('o dono responde e esconde o recado com motivo, e a nota continua na média; cliente não consegue',async({page})=>{
  await abre(page);const v=await page.evaluate(()=>{X.modo('cliente');const a=S.av[1],m=avMed();X.avTira(a.id);X.avResp(a.id);X.avTok(a.id);return[!!a.o,A.folha===null,m,a.id]});expect(v.slice(0,2)).toEqual([false,true]);
  await page.evaluate(i=>{X.modo('painel');X.p('avals');X.avResp(i)},v[3]);await page.locator('#av-r').fill('Obrigado <b>');await page.waitForTimeout(400);await page.evaluate(i=>X.avRok(i),v[3]);
  await expect(page.locator('#painel .ae-l',{hasText:'Obrigado <b>'})).toHaveCount(1);
  await page.waitForTimeout(400);await page.evaluate(i=>{X.avTira(i);X.avTok(i)},v[3]);
  expect(await page.evaluate(()=>avMed())).toBe(v[2]);expect(await page.evaluate(()=>S.hist[0].t)).toContain('Motivo: Ofensa');
  await expect(page.locator('#painel .ae-l',{hasText:'Recado escondido'})).toHaveCount(1);
});
test('página do barbeiro: ele escreve, o cliente vê; vazio não aparece; outro barbeiro não muda',async({page})=>{
  await abre(page);const n=await page.evaluate(()=>{X.modo('barbeiro');const f=T.bcom().includes('Minha página');X.pgEd(EUB);return f});expect(n).toBe(true);
  await page.locator('#pg-t').fill('Texto '+MAU);await page.locator('#pg-n0').fill('Corte '+MAU);await page.locator('#pg-n1').fill('');await page.locator('#pg-d1').fill('');await page.locator('#pg-n2').fill('');
  await page.waitForTimeout(400);await page.evaluate(()=>X.pgOk(EUB));await expect(page.locator('#aviso')).toContainText('Escreva o nome do corte 3');
  await page.locator('#pg-d2').fill('');await page.evaluate(()=>X.pgOk(EUB));
  await page.evaluate(()=>{const b=EUB;X.modo('cliente');go('barb',b)});
  await expect(page.locator('.rv-t')).toContainText('Texto '+MAU);await expect(page.locator('.rv-l button')).toHaveCount(1);expect(await page.evaluate(()=>window.furou)).toBeUndefined();
  /* Nome comprido cabe na capa */
  expect(await page.evaluate(()=>{const b=BR[0];b.c='Wellington';b.pag=undefined;desenha();const h=document.querySelector('.rv-c h1'),r=document.createRange();r.selectNodeContents(h);const a=r.getBoundingClientRect(),c=document.querySelector('.rv-c').getBoundingClientRect();return[a.left>=c.left,a.right<=c.right,document.querySelectorAll('.rv-t,.rv-f,.rv-s').length]})).toEqual([true,true,0]);
  expect(await page.evaluate(()=>{BR.push({...BR[0],id:'outro'});A.modo='barbeiro';X.pgEd('outro');const r=A.folha===null;BR.pop();return r})).toBe(true);
});
