/* Conectar o WhatsApp no protótipo: o mesmo passo a passo, com código que é claramente de exemplo e nenhum pedido para fora. */
import {expect,test} from '@playwright/test';
import {paginas} from './servidor.mjs';

for(const p of paginas())test(`desconectado: conecta pelo passo a passo, com código de exemplo ${p}`,async({page},info)=>{
  const er=[],fora=[];page.on('pageerror',e=>er.push(e.message));await page.goto(p);await page.waitForFunction(()=>typeof X==='object'&&typeof X.zwAbre==='function');page.on('request',r=>{if(!/\.(css|js|woff2|webp|png|jpe?g|svg)(\?|$)/.test(r.url())&&!r.url().startsWith('data:'))fora.push(r.url())});
  const toca=async a=>{await page.waitForTimeout(380);await page.locator(`#zw [data-a="${a}"]`).click()};
  await page.evaluate(()=>{X.modo('dono');X.waSaiOk();upd()});const k=page.locator('#tela .zp-c');await expect(k).toContainText('Falta conectar o WhatsApp');await k.click();await expect(page.locator('#fone #zw')).toBeVisible();
  for(const a of['zwVai','zwVai','zwVai','zwGera'])await toca(a);await expect(page.locator('.zw-c b')).toHaveText(['EXEM','PLO0']);await expect(page.locator('#zw')).toContainText('Nunca passe este código');expect(await page.evaluate(()=>{const e=document.querySelector('#zw');return e.scrollWidth<=e.clientWidth})).toBe(true);
  await toca('zwJeito');await expect(page.locator('.zw-q svg')).toBeVisible();await toca('zwFez');await expect(page.locator('#zw-h')).toHaveText('Pronto! Seu WhatsApp está conectado');await toca('zwFecha');await expect(k).toHaveCount(0);expect(await page.evaluate(()=>WA.st)).toBe('on');
  /* No painel do computador abre em QR */
  if(info.project.name==='1440'){await page.evaluate(()=>{WA.st='off';X.modo('painel');X.p('whats')});await page.locator('#p-ct [data-a=zwAbre]').first().click();await expect(page.locator('#zw [data-a=zwJeito]')).toHaveText('Estou no mesmo celular? Usar código');await page.keyboard.press('Escape');await expect(page.locator('#zw')).toHaveCount(0)}
  expect(er).toEqual([]);expect(fora).toEqual([]);
});
