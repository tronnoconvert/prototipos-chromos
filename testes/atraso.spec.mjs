/* No protótipo, Simular mostra também quem avisa que vai atrasar */
import {test,expect} from '@playwright/test';
import {APP} from './servidor.mjs';
const abre=async page=>{const e=[];page.on('pageerror',x=>e.push(x.message));await page.goto(APP);await expect(page.locator('#tela .scr')).toBeVisible();return e};
test('modo cadeira: Simular passa pelo atraso e a linha guarda a marca',async({page},info)=>{
  if(info.project.name!=='1440')await page.setViewportSize({width:info.project.name==='340'?740:844,height:+info.project.name});
  const e=await abre(page);await page.evaluate(()=>X.modo('deitado'));const larga=info.project.name==='1440';
  if(larga)await page.locator('.dt-demo [data-a=mnAtr]').click();else{const s=page.locator('[data-a=dtSim]'),av=page.locator('#dt-av button');await s.click();await page.waitForTimeout(500);/* Casa pequena pode não ter mais ninguém por confirmar */if(await av.count()){await av.click();await page.waitForTimeout(400)}await s.click()}
  await expect(page.locator('#dt-av .dv-a')).toContainText('vai atrasar');await expect(page.locator('#dt-av small')).toHaveText(/^Hoje às \d\d:\d\d, uns 20 min$/);await page.waitForTimeout(400);await page.locator('#dt-av button').click();await expect(page.locator('.dt-l .atr small').first()).toHaveText('vai atrasar uns 20 min');expect(e).toEqual([])});
test('quadro da barbearia: o botão do atraso, e os botões cabem',async({page})=>{
  const e=await abre(page);await page.evaluate(()=>{X.modo('monitor');for(const k of'1234')X.mnK(k)});const b=page.locator('.mn-demo [data-a=mnAtr]');await b.click();await expect(page.locator('#mn-av .mv-a')).toContainText('vai atrasar');await expect(page.locator('.mn-li .atr em')).toHaveText('vai atrasar uns 20 min');
  expect(await page.evaluate(()=>[...document.querySelectorAll('.mn-demo button')].filter(b=>{const r=b.getBoundingClientRect();return r.left<0||r.right>innerWidth+1||r.bottom>innerHeight+1||b.scrollWidth>b.clientWidth+1}).map(b=>b.textContent))).toEqual([]);
  if(process.env.IMAGENS)await page.screenshot({path:`${process.env.IMAGENS}/proto-monitor-${test.info().project.name}.png`});expect(e).toEqual([])});
