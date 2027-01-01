import {test,expect} from '@playwright/test';

import {paginas} from './servidor.mjs';
/* Mensagens prontas dos dois planos: 30 minutos antes, quem faltou e casa fechada */
test('o dono vê as três mensagens, desliga uma e desfaz',async({page})=>{
 const erros=[];page.on('pageerror',e=>erros.push(e.message));
 await page.goto(paginas()[0]);await page.evaluate(()=>X.cfIr());
 const s=page.locator('.rc-s');await expect(s.getByRole('switch')).toHaveCount(3);
 await expect(s).toContainText('Daqui a pouco, às 15h');await expect(s).toContainText('Te esperamos aqui:');await expect(s).toContainText('Sentimos sua falta');await expect(s).toContainText('não tem ninguém online');
 const f=s.getByRole('switch',{name:/Para quem faltou/});await expect(f).toHaveAttribute('aria-checked','true');await f.click();await expect(f).toHaveAttribute('aria-checked','false');
 await page.getByRole('button',{name:'Desfazer'}).first().click();await expect(f).toHaveAttribute('aria-checked','true');
 expect(erros).toEqual([]);
});
test('cabe no celular pequeno',async({page})=>{
 await page.setViewportSize({width:340,height:720});await page.goto(paginas()[0]);await page.evaluate(()=>X.cfIr());
 expect(await page.evaluate(()=>document.querySelector('.rc-s').scrollWidth<=document.querySelector('.rc-s').clientWidth+1)).toBe(true);
});
