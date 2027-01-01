/* Comunidade Barbers (equipe, todas as barbearias) e Feed (cliente) são dois lugares que não se misturam */
import {test,expect} from '@playwright/test';
import {paginas} from './servidor.mjs';
const URL_=paginas()[0];
const abre=async(page,hash='')=>{await page.goto(URL_+hash,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#tela .scr'))};
const modo=(page,m)=>page.evaluate(m=>{X.modo(m);X.aba('comu')},m);
const barra=page=>page.locator('#barra [data-a="aba:comu"]');

test('cliente tem só o Feed: nenhuma publicação da Comunidade Barbers chega a ele, nem pelo número',async({page})=>{
  await abre(page);await modo(page,'cliente');
  await expect(barra(page)).toHaveText('Feed');
  await expect(page.locator('#tela h1')).toHaveText('Feed');
  const r=await page.evaluate(()=>{const ids=RPOSTS.map(p=>p.id),html=()=>document.querySelector('#tela').innerHTML,t=[];
    for(const k of['inicio','comu','feed','salvos','perfil']){go(k,null);t.push(html())}
    for(const i of ids){go('post',i);t.push(html())}
    for(const q of RPOSTS.map(p=>p.q)){go('rbarb',q);t.push(html())}
    const rua=RPOSTS.filter(p=>p.q[0]=='r').map(p=>p.t);
    return{n:ids.length,vaza:t.some(h=>rua.some(x=>h.includes(x))||ids.some(i=>h.includes(`id="${i}"`))),texto:t.some(h=>/Comunidade/.test(h)),pq:ids.some(i=>pq(i))}});
  expect(r.n).toBeGreaterThan(5);expect(r).toMatchObject({vaza:false,texto:false,pq:false});
});

for(const m of['barbeiro','dono'])test(`${m}: a aba é Comunidade Barbers, com várias barbearias e sem cliente`,async({page})=>{
  await abre(page);await modo(page,m);
  await expect(barra(page)).toContainText('Barbers');
  await expect(page.locator('#tela h1')).toHaveText('Comunidade Barbers');
  const r=await page.evaluate(()=>({casas:new Set(redeV().map(p=>quemR(p.q).loja)).size,cliente:redeV().some(p=>/^(c:|casa)/.test(p.q)||p.com.some(c=>/^(c:|casa)/.test(c.q))),fotos:document.querySelectorAll('#tela .pst').length==redeV().length,quero:document.querySelectorAll('#tela .qc,#tela .sto').length}));
  expect(r.casas).toBeGreaterThan(3);expect(r).toMatchObject({cliente:false,fotos:true,quero:0});
  await page.locator('#tela [data-a="go:feed"]').click();
  await expect(page.locator('#tela h1')).toHaveText('Feed');
  expect(await page.evaluate(()=>[...document.querySelectorAll('#tela .pst')].length==visiveis().length)).toBe(true);
});

const publica=(page,onde,leg)=>page.evaluate(([onde,leg])=>{X.novoPost();X.npF('f','p12');if(onde)X.npO(onde);document.querySelector('#np-t').value=leg;document.querySelector('#np-ok').checked=true;X.npOk()},[onde,leg]);
test('na hora de publicar a equipe escolhe, e a foto entra só no lugar escolhido',async({page})=>{
  await abre(page);await page.evaluate(()=>X.modo('barbeiro'));
  await publica(page,null,'sem lugar');
  await expect(page.locator('#aviso')).toContainText('Escolha onde publicar');
  expect(await page.evaluate(()=>[...POSTS,...RPOSTS].some(p=>p.t=='sem lugar'))).toBe(false);
  await page.evaluate(()=>X.fechaCheia());
  await publica(page,'rede','so barbeiro');
  await expect(page.locator('#tela h1')).toHaveText('Comunidade Barbers');
  await publica(page,'feed','para cliente');
  await expect(page.locator('#tela h1')).toHaveText('Feed');
  expect(await page.evaluate(()=>['so barbeiro','para cliente'].map(t=>[POSTS.filter(p=>p.t==t).length,RPOSTS.filter(p=>p.t==t).length,RPOSTS.find(p=>p.t==t)?.q=='b:'+EUB]))).toEqual([[0,1,true],[1,0,false]]);
  await modo(page,'cliente');
  await expect(page.locator('#tela')).toContainText('para cliente');
  await expect(page.locator('#tela')).not.toContainText('so barbeiro');
});

test('cliente não escolhe lugar: a foto dele vai para o Feed, mesmo se pedir a Comunidade Barbers',async({page})=>{
  await abre(page);await page.evaluate(()=>{X.modo('cliente');S.aprovar=false});
  await page.evaluate(()=>X.novoPost());
  await expect(page.locator('#cheia .ond')).toHaveCount(0);
  await page.evaluate(()=>X.fechaCheia());
  await publica(page,'rede','foto do cliente');
  expect(await page.evaluate(()=>[POSTS.some(p=>p.t=='foto do cliente'),RPOSTS.some(p=>p.t=='foto do cliente')])).toEqual([true,false]);
});

test('curtir, comentar, ver o barbeiro, denunciar e tirar do ar',async({page})=>{
  await abre(page);await modo(page,'dono');
  const r=await page.evaluate(()=>{const p=RPOSTS.find(p=>p.q[0]=='r'),l=p.l,mod=S.mod.length;X.curtir(p.id,document.querySelector('#'+p.id+' .pa button'));X.coment(p.id);document.querySelector('#cm-t').value='Trabalho limpo';comentar(p.id);const c=p.com.at(-1);X.maisPost(p.id);const op=document.querySelector('.opc').textContent;X.denOk(p.id,'Outro motivo');
    const n=RPOSTS.find(p=>p.q[0]=='b');X.maisPost(n.id);const meu=document.querySelector('.opc').textContent;fechaFolha();X.apagaPost(n.id);return{l:p.l-l,c:quemR(c.q).n==(FICHA.donoAtende===true?br(BR[0].id).n:DONO),op,meu,mod:S.mod.length-mod,some:!redeV().includes(n)}});
  expect(r).toMatchObject({l:1,c:true,mod:0,some:true});expect(r.op).not.toContain('Tirar do ar');expect(r.op).toContain('Bloquear');expect(r.meu).toContain('Tirar do ar');
  await page.locator('#tela .pst .pq').first().click();
  await expect(page.locator('#tela')).toContainText('Trabalhos');
});

test('painel: duas telas, e publicar pede o lugar',async({page})=>{
  await page.setViewportSize({width:1440,height:900});await abre(page,'#painel');
  await page.evaluate(()=>X.p('rede'));await expect(page.locator('.p-mig h1')).toHaveText('Comunidade Barbers');
  expect(await page.evaluate(()=>[document.querySelectorAll('#p-ct .cmg article').length==RPOSTS.length,RPOSTS.length>5])).toEqual([true,true]);
  await page.locator('[data-a="pPost:rede"]').click();await page.locator('#po-t').fill('do painel');await page.locator('[data-a="poOk"]').click();
  expect(await page.evaluate(()=>[RPOSTS.some(p=>p.t=='do painel'),POSTS.some(p=>p.t=='do painel')])).toEqual([true,false]);
  await expect(page.locator('#p-ct')).toContainText('do painel');
  await page.evaluate(()=>X.p('comun'));await expect(page.locator('.p-mig h1')).toHaveText('Feed');
  await expect(page.locator('#p-ct')).not.toContainText('do painel');
});

test('tocar numa notificação e marcar como lida não dá erro',async({page})=>{
  const e=[];page.on('pageerror',x=>e.push(x.message));
  await abre(page);await page.evaluate(()=>{go('notif');X.ntIr('3');go('notif');X.ntLer()});
  expect(e).toEqual([]);
});
