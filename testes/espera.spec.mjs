/* Lista de espera no protótipo: a mesma folha de hora ou faixa, só na memória. */
import {expect,test} from '@playwright/test';
import {paginas} from './servidor.mjs';

const toca=(page,a)=>page.locator(`[data-a="${a}"]:visible`).last().click();
for(const p of paginas())test(`espera com hora: entra, recebe a vaga que cabe e responde ${p}`,async({page})=>{
  const er=[];page.on('pageerror',e=>er.push(e.message));await page.goto(p);await page.waitForFunction(()=>typeof X==='object'&&typeof X.esperaA==='function');
  const D=await page.evaluate(()=>{X.modo('cliente');if(S.eu==null)S.eu=1;S.espera.length=0;const d=[...Array(9).keys()].slice(2).find(d=>BR.some(b=>jornada(b.id,d)));for(const b of BR){const j=jornada(b.id,d);if(!j)continue;AGS.filter(a=>a.d===d&&a.bar===b.id).forEach(a=>tira(a));for(let t=j[0];t<j[1];t+=60)add({tipo:'bloq',bar:b.id,d,ini:t,dur:Math.min(60,j[1]-t),st:'ok'})}iniciaB({svs:[SV[0].id],bar:UM,d,passo:3});go('agendar');return d});
  await toca(page,'esperaA:'+D);await toca(page,'espM:hora');await page.locator('#es-h').selectOption('900');await toca(page,'espOk');await expect(page.locator('#aviso')).toContainText('avisamos você');await expect(page.locator('.mk-v')).toContainText(/às 15:00/i);
  /* Vaga de manhã não serve; a das 15h serve */
  const abre=t=>page.evaluate(([d,t])=>{const b=BR.find(b=>faz(b.id,[SV[0].id])&&jornada(b.id,d)).id;AGS.filter(a=>a.d===d&&a.bar===b&&a.ini<t+60&&a.ini+a.dur>t).forEach(a=>tira(a));vagou(d,b);return!!S.espera[0].vaga},[D,t]);
  expect(await abre(600)).toBe(false);expect(await abre(900)).toBe(true);
  await page.evaluate(()=>X.esperaV(S.espera[0].id));await expect(page.locator('#folha .fo-c')).toContainText('15:00');await page.locator('#folha [data-a^="espDiz:"][data-a$=":1"]').click();
  await expect(page.locator('#tela')).toContainText('15:00');expect(await page.evaluate(()=>[A.B.ini,A.B.passo])).toEqual([900,4]);expect(er).toEqual([]);
});
for(const p of paginas())test(`link embaixo das horas; hora livre não entra na lista; plano não promete prioridade ${p}`,async({page})=>{
  await page.goto(p);await page.waitForFunction(()=>typeof X==='object'&&typeof X.esperaA==='function');
  await page.evaluate(()=>{X.modo('cliente');if(S.eu==null)S.eu=1;S.espera.length=0;iniciaB({svs:[SV[0].id],bar:UM,passo:3});poeDia();go('agendar')});
  await page.locator('.mk-q').click();const t=await page.evaluate(()=>lvB(A.B.d)[0].t);await page.locator('#es-h').selectOption(String(t));await toca(page,'espOk');await expect(page.locator('#aviso')).toContainText('Tem horário livre');expect(await page.evaluate(()=>S.espera.length)).toBe(0);
  expect(await page.evaluate(()=>PL.length>0&&PL.every(p=>p.tem.length>0)&&!/prioridade|lista de espera/i.test(JSON.stringify(PL)))).toBe(true);
});
