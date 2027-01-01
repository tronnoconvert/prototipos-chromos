/* Instagram da barbearia e do barbeiro: o cliente acha e o perfil escrito pelo dono vira link certo */
import {test,expect} from '@playwright/test';
import {paginas} from './servidor.mjs';
const abre=async page=>{await page.goto(paginas()[0],{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#tela .scr'))};
test('cliente acha o Instagram no início, no barbeiro, no Feed e no perfil; exemplo não abre página de ninguém',async({page})=>{
  await abre(page);
  const r=await page.evaluate(()=>['inicio','comu','perfil','barb'].map(t=>{go(t,t=='barb'?BR[0].id:undefined);return[document.querySelectorAll('#tela .ig').length>0,document.querySelectorAll('#tela a.ig').length]}));
  expect(r).toEqual([[true,0],[true,0],[true,0],[true,0]]);
  await page.evaluate(()=>go('inicio'));expect(await page.locator('#tela .bars .ig').count()).toBe(await page.evaluate(()=>BR.length));
  await page.locator('#tela .bars .ig').first().click();await expect(page.locator('.fo-c')).toContainText('perfil de exemplo');
});
test('perfil escrito na equipe e no cadastro vira link do Instagram; escrito errado não salva',async({page})=>{
  await abre(page);
  const salva=v=>page.evaluate(v=>{X.modo('painel');X.p('equipe');X.pEq(BR[0].id);document.querySelector('#pe-i').value=v;X.peOk(BR[0].id);return BR[0].ig},v);
  expect(await salva('"><img src=x>')).toBeUndefined();
  expect(await salva('https://www.instagram.com/perfil.teste/?hl=pt')).toBe('perfil.teste');
  await page.evaluate(()=>{CZ.op.insta='casa.teste';X.modo('cliente');go('barb',BR[0].id)});
  const a=page.locator('#tela .rv-c a.ig');await expect(a).toHaveAttribute('href','https://www.instagram.com/perfil.teste/');await expect(a).toHaveAttribute('rel','noopener noreferrer');
  await page.evaluate(()=>go('inicio'));await expect(page.locator('#tela a.ig-f')).toHaveAttribute('href','https://www.instagram.com/casa.teste/');
  /* Um cartão só, logo antes dos barbeiros, com o nome da barbearia */
  await expect(page.locator('#tela .ig-p')).toHaveCount(1);await expect(page.locator('#tela .ig-p')).toContainText(/Siga a .*barbearia.* no Instagram/i);
  expect(await page.locator('#tela .ig-p').evaluate(x=>x.nextElementSibling.textContent)).toMatch(/^Barbeiro/);
  /* Cartão na cor de destaque da barbearia, e o texto com a cor que se lê em cima dela */
  expect(await page.locator('#tela .ig-p .ig-f').evaluate(x=>{const d=document.createElement('i');d.style.cssText='background:var(--mk);color:var(--mkt)';x.append(d);const a=getComputedStyle(x),b=getComputedStyle(d),c=getComputedStyle(x.querySelector('small')),r=a.backgroundColor===b.backgroundColor&&a.color===b.color&&c.color===b.color;d.remove();return r})).toBe(true);
});
