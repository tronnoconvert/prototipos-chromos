/* Esqueleto, fotos sob demanda e saídas suaves */
import {test,expect} from '@playwright/test';
import {paginas} from './servidor.mjs';

const URL_=paginas()[0],FOTO=/\/(?:img|barbearia)\/[^/]*\.webp/; /* a foto do dono pode vir da pasta da barbearia */
test.use({viewport:{width:390,height:844}});

const abre=async(page,hash='')=>{await page.goto(URL_+hash,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#tela .scr'))};
/* Espera toda foto que está à vista terminar de carregar */
const vistas=page=>page.waitForFunction(()=>{const f=document.querySelector('#tela').getBoundingClientRect();return[...document.querySelectorAll('#tela img')].filter(i=>{const r=i.getBoundingClientRect();return r.width&&r.bottom>f.top&&r.top<f.bottom&&r.right>f.left&&r.left<f.right}).every(i=>i.complete&&i.naturalWidth&&!i.matches('.ft-e'))});

for(const tema of['escuro','claro'])test(`abertura mostra o esqueleto antes do aplicativo, no tema ${tema}`,async({page})=>{
  await page.goto(URL_);await page.waitForSelector('#tela .scr');
  await page.evaluate(t=>localStorage.setItem(SLUG+'-tema',t),tema);
  let solta;const trava=new Promise(r=>solta=r);
  await page.route(/\/js\/app\.js/,async r=>{await trava;await r.continue()});
  await page.reload({waitUntil:'commit'});
  const e=page.locator('#tela>.esq');
  await expect(e).toBeVisible();
  await expect(e).toHaveAttribute('aria-hidden','true');
  await expect(page.locator('html')).toHaveAttribute('data-tema',tema);
  /* As peças ficam empilhadas dentro da tela, na ordem da primeira página */
  const topos=await page.evaluate(()=>{const t=document.querySelector('#tela').getBoundingClientRect();return[...document.querySelector('.esq').children].map(x=>{const r=x.getBoundingClientRect();return[Math.round(r.top-t.top),r.height>20&&r.left>=t.left&&r.right<=t.right]})});
  expect(topos.length).toBeGreaterThan(4);
  topos.forEach(([y,cabe],k)=>{expect(cabe).toBe(true);if(k)expect(y).toBeGreaterThan(topos[k-1][0])});
  solta();
  await expect(page.locator('#tela .scr')).toBeVisible();
  await expect(page.locator('.esq')).toHaveCount(0);
});

test('foto nova nasce sob demanda e o resto da tela vem logo depois, sem rolar',async({page})=>{
  await abre(page);
  expect(await page.evaluate(()=>im('nova'))).toContain('loading="lazy" decoding="async"');
  const faltam=()=>page.evaluate(()=>[...document.querySelectorAll('#tela img')].filter(i=>!i.complete||i.matches('.ft-e')).length);
  await expect.poll(faltam,{timeout:8000}).toBe(0);
  expect(await page.evaluate(()=>document.querySelector('#tela').scrollTop)).toBe(0);
});

test('foto atrasada mostra o esqueleto no lugar dela e ele sai quando ela chega',async({page})=>{
  let solta;const trava=new Promise(r=>solta=r);
  await page.route(FOTO,async r=>{await trava;await r.continue()});
  await abre(page);
  const f=page.locator('#tela .bars img').first();
  await expect(f).toHaveClass(/ft-e/);
  const a=await f.evaluate(i=>({larg:i.offsetWidth,fundo:getComputedStyle(i).backgroundColor}));
  expect(a.larg).toBeGreaterThan(100);
  expect(a.fundo).not.toBe('rgba(0, 0, 0, 0)');
  solta();
  await expect(f).not.toHaveClass(/ft-e/);
  expect(await f.evaluate(i=>FOTOK.has(i.getAttribute('src')))).toBe(true);
  await expect.poll(()=>f.evaluate(i=>getComputedStyle(i).opacity)).toBe('1');
});

test('foto já vista volta inteira no redesenho, sem esqueleto e sem piscar',async({page})=>{
  await abre(page);await vistas(page);
  await page.waitForTimeout(400);
  const r=await page.evaluate(async()=>{
    const olha=()=>{const f=document.querySelector('#tela').getBoundingClientRect();return[...document.querySelectorAll('#tela img[decoding]')].filter(i=>{const r=i.getBoundingClientRect();return r.bottom>f.top&&r.top<f.bottom&&r.right>f.left&&r.left<f.right}).map(i=>({ok:i.complete&&i.naturalWidth>0,esq:i.matches('.ft-e'),lazy:i.loading=='lazy',dec:i.decoding,op:getComputedStyle(i).opacity,an:i.getAnimations().length}))};
    const q=[];
    for(let v=0;v<3;v++){upd();q.push(olha());for(let k=0;k<4;k++){await new Promise(requestAnimationFrame);q.push(olha())}}
    return q});
  for(const quadro of r){expect(quadro.length).toBeGreaterThan(1);for(const i of quadro)expect(i).toEqual({ok:true,esq:false,lazy:false,dec:'sync',op:'1',an:0})}
});

test('foto que não existe fica com fundo neutro, sem ícone quebrado, também depois de redesenhar',async({page})=>{
  await page.route(/\/(?:img\/b\d+|barbearia\/dono)\.webp/,r=>r.fulfill({status:404,body:''}));
  await abre(page);
  const f=page.locator('#tela .bars img').first();
  const neutra=async()=>{
    await expect(f).toHaveClass(/ft-x/);await expect(f).not.toHaveClass(/ft-e/);
    await expect.poll(()=>f.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
    expect(await f.evaluate(i=>getComputedStyle(i).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
    expect(await f.getAttribute('alt')).not.toBe('')};
  await neutra();
  expect(await page.evaluate(()=>{upd();return document.querySelector('#tela .bars img').className})).toContain('ft-x');
  await neutra();
});

test('rolagem rápida: as fotos aparecem até o fim da comunidade e da fila de barbeiros',async({page})=>{
  await abre(page);
  await page.evaluate(()=>{const b=document.querySelector('.bars');b.scrollIntoView({block:'center'});b.scrollLeft=b.scrollWidth});
  await vistas(page);
  await page.evaluate(()=>X.aba('comu'));
  await page.evaluate(()=>{const t=document.querySelector('#tela');t.scrollTop=t.scrollHeight});
  await vistas(page);
  expect(await page.evaluate(()=>{const t=document.querySelector('#tela').getBoundingClientRect();return[...document.querySelectorAll('#tela .pf img')].filter(i=>{const r=i.getBoundingClientRect();return r.bottom>t.top&&r.top<t.bottom}).length})).toBeGreaterThan(0);
});

test('foto com opacidade própria no CSS termina com ela',async({page})=>{
  await abre(page,'#entrada');
  const boa=page.locator('#cheia .boa>img');
  await expect(boa).not.toHaveClass(/ft-e/);
  await expect.poll(()=>boa.evaluate(i=>getComputedStyle(i).opacity)).toBe('0.42');
  expect(await boa.evaluate(i=>getComputedStyle(i).animationName)).toBe('apx');
  await page.evaluate(()=>{A.entrar.p='criar';cheia(telaEntrar,'c-ent')});
  const ent=page.locator('#cheia .ent>img');
  await expect(ent).not.toHaveClass(/ft-e/);
  await expect.poll(()=>ent.evaluate(i=>getComputedStyle(i).opacity)).toBe('0.3');
});

test('fechar tela cheia: ela esvazia na hora e só uma cópia sai, sem receber toque',async({page})=>{
  await abre(page);
  await page.evaluate(()=>cheia(()=>'<div class="npo"><h1 id="so-um">Oi</h1><button data-a="nada">Tocar</button></div>'));
  await page.waitForTimeout(300);
  const r=await page.evaluate(()=>{fechaCheia();const f=document.querySelector('#cheia'),c=document.querySelector('.saindo'),m=document.querySelector('#fone').getBoundingClientRect();
    return{vazia:f.innerHTML==''&&f.hidden,estado:A.cheia,n:document.querySelectorAll('.saindo').length,id:c.id,ids:document.querySelectorAll('#so-um').length,acao:!!c.querySelector('[data-a]'),aria:c.getAttribute('aria-hidden'),inerte:c.inert,pe:getComputedStyle(c).pointerEvents,toque:!!document.elementFromPoint(m.left+m.width/2,m.top+200).closest('.saindo'),fundo:getComputedStyle(c).backgroundColor,pos:getComputedStyle(c).position}});
  expect(r).toMatchObject({vazia:true,estado:null,n:1,id:'',ids:0,acao:false,aria:'true',inerte:true,pe:'none',toque:false,pos:'absolute'});
  expect(r.fundo).not.toBe('rgba(0, 0, 0, 0)');
  await page.evaluate(()=>new Promise(r=>setTimeout(r,250)));
  await expect(page.locator('.saindo')).toHaveCount(0);
});

test('abrir outra tela logo depois de fechar: a nova fica por cima',async({page})=>{
  await abre(page);
  const r=await page.evaluate(()=>{cheia(()=>'<b>velha</b>');document.body.offsetWidth;fechaCheia();cheia(()=>'<b>nova</b>');
    const f=document.querySelector('#cheia'),c=document.querySelector('.saindo');return{txt:f.textContent,z:+getComputedStyle(f).zIndex>+getComputedStyle(c).zIndex}});
  expect(r).toEqual({txt:'nova',z:true});
  await page.waitForTimeout(300);
  await expect(page.locator('#cheia')).toHaveText('nova');
  await expect(page.locator('.saindo')).toHaveCount(0);
});

test('fechar duas vezes seguidas não deixa camada presa nem bloqueia o toque',async({page})=>{
  await abre(page);
  const r=await page.evaluate(async()=>{cheia(()=>'<b>oi</b>');document.body.offsetWidth;fechaCheia();fechaCheia();fechaTudo();const n=document.querySelectorAll('.saindo').length;
    await new Promise(r=>setTimeout(r,60));fechaCheia();await new Promise(r=>setTimeout(r,200));
    const m=document.querySelector('#fone').getBoundingClientRect(),alvo=document.elementFromPoint(m.left+m.width/2,m.top+300);
    return{n,sobra:document.querySelectorAll('.saindo').length,tela:!!alvo.closest('#tela'),fora:document.querySelector('#cheia').hidden}});
  expect(r).toEqual({n:1,sobra:0,tela:true,fora:true});
  await page.locator('#barra [data-a="aba:comu"]').click();
  await expect(page.locator('#tela .scr')).toHaveAttribute('data-t','comu');
});

test('a cópia mantém o tema e não repete animação de entrada',async({page})=>{
  await abre(page);
  await page.evaluate(()=>{X.tema('claro');S.eu=null;pedeCPF(()=>{})});
  /* Espera a entrada acabar de verdade: em máquina lenta, um tempo fixo pega a animação no meio */
  await page.waitForFunction(()=>{const f=document.querySelector('#cheia form');return f&&document.querySelector('#cheia').getAnimations({subtree:true}).every(a=>a.playState!='running'||a.effect.getComputedTiming().iterations==Infinity)&&getComputedStyle(f).opacity=='1'});
  const r=await page.evaluate(async()=>{const cor=s=>getComputedStyle(document.querySelector(s)).color,bg=s=>getComputedStyle(document.querySelector(s)).backgroundColor,a=[cor('#cheia h1'),bg('#cheia')];fechaCheia();const b=[cor('.saindo h1'),bg('.saindo')],an=document.querySelector('.saindo').getAnimations({subtree:true}).filter(x=>x.animationName&&x.playState=='running').length,f=getComputedStyle(document.querySelector('.saindo form'));return{a,b,an,op:f.opacity,tr:f.transform}});
  expect(r.b).toEqual(r.a);
  expect(r).toMatchObject({an:0,op:'1',tr:'none'});
});

test('arrastada até fora pelo dedo não sai de novo',async({page})=>{
  await abre(page);
  const n=await page.evaluate(async()=>{cheia(()=>'<b>oi</b>');const f=document.querySelector('#cheia');f.style.transform='translateX(120px)';
    const a=f.animate([{transform:'translateX(120px)'},{transform:'translateX(390px)'}],{duration:20,fill:'forwards'});await a.finished;fechaCheia();const n=document.querySelectorAll('.saindo').length;a.cancel();f.style.transform='';return n});
  expect(n).toBe(0);
});

test('aviso sai suave e o seguinte entra sem duplicar',async({page})=>{
  await page.clock.install();await abre(page);
  await page.evaluate(()=>avisa('Um'));
  /* Conta no instante em que a cópia nasce: a saída dura 180 ms e uma máquina lenta chegaria depois */
  await page.evaluate(()=>{window.foto=null;new MutationObserver(()=>{if(!window.foto&&document.querySelector('#aviso .saindo'))window.foto={c:document.querySelectorAll('#aviso .saindo').length,vivos:document.querySelectorAll('#aviso .tst:not(.saindo)').length,un:A.un}}).observe(document.querySelector('#aviso'),{childList:true,subtree:true})});
  await page.clock.runFor(3600);
  const r=await page.evaluate(()=>window.foto);
  expect(r).toEqual({c:1,vivos:0,un:null});
  await page.evaluate(()=>avisa('Dois'));
  await expect(page.locator('#aviso .tst')).toHaveCount(1);
  await expect(page.locator('#aviso .tst')).toHaveText('Dois');
});

test('festa do pagamento: o aviso com Desfazer volta uma vez só',async({page})=>{
  await abre(page,'#dono');
  await page.evaluate(()=>{const a=doDia(0).find(a=>!a.tipo&&vivo(a)&&a.st!='feito');X.fechaPg(a.id,'pix')});
  await expect(page.locator('#entrou')).toBeVisible();
  await page.waitForTimeout(800);
  const r=await page.evaluate(()=>{X.enFecha();return{t:document.querySelectorAll('#aviso .tst').length,c:document.querySelectorAll('#aviso .saindo').length,b:document.querySelectorAll('#aviso [data-a=desfaz]').length,un:!!A.un}});
  expect(r).toEqual({t:1,c:0,b:1,un:true});
  await page.waitForTimeout(400);
  await expect(page.locator('#aviso .tst')).toHaveCount(1);
  await expect(page.locator('#entrou')).toHaveCount(0);
});

test('abrir e fechar várias vezes deixa só uma cópia',async({page})=>{
  await abre(page);
  const n=await page.evaluate(()=>{for(let i=0;i<5;i++){cheia(()=>'<p>Tela '+i+'</p>');fechaCheia()}return document.querySelectorAll('.saindo').length});
  expect(n).toBe(1);
  await expect(page.locator('.saindo')).toHaveCount(0);
});

test('janela, busca e menu do painel também saem com uma cópia',async({page})=>{
  await page.setViewportSize({width:1440,height:900});await abre(page,'#painel');
  const r=await page.evaluate(()=>{const o={};const v=(k,ab,fe,s)=>{ab();document.body.offsetWidth;fe();o[k]=[document.querySelector(s).hidden,document.querySelectorAll('.saindo').length];document.querySelectorAll('.saindo').forEach(e=>e.remove())};
    v('janela',()=>pm('<h2>Oi</h2>'),pmF,'#p-mod');v('busca',X.pK,X.pkF,'#p-k');v('menu',X.verComo,X.fechaKm,'#kmenu');
    pmF();X.pkF();X.fechaKm();o.fechadas=document.querySelectorAll('.saindo').length;return o});
  expect(r).toEqual({janela:[true,1],busca:[true,1],menu:[true,1],fechadas:0});
});

test('a classe do esqueleto não muda a tabela de estoque do painel',async({page})=>{
  await page.setViewportSize({width:1440,height:900});await abre(page,'#painel');
  const r=await page.evaluate(()=>{X.p('prods');const b=document.querySelector('#painel .esq b'),c=getComputedStyle(b);return[c.backgroundImage,c.animationName,c.backgroundColor]});
  expect(r).toEqual(['none','none','rgba(0, 0, 0, 0)']);
});

test('barra de missão anda com transform e mostra a mesma parte cheia',async({page})=>{
  await abre(page,'#dono');
  const r=await page.evaluate(()=>{const d=document.createElement('div');d.style.width='200px';d.innerHTML='<span class="mso-b"><i style="--v:40%"></i></span>';document.querySelector('#tela').append(d);const b=d.firstChild.getBoundingClientRect(),i=d.querySelector('i');return{cheia:Math.round((i.getBoundingClientRect().right-b.left)/b.width*100),tr:getComputedStyle(i).transitionProperty}});
  expect(r).toEqual({cheia:40,tr:'transform'});
  expect(await page.evaluate(()=>{return[...T.jornada().matchAll(/class="mso-b"[^>]*><i style="([^"]*)/g)].map(m=>m[1].slice(0,4))})).toEqual(expect.arrayContaining(['--v:']));
});

test.describe('reduzir movimento',()=>{
  test.use({contextOptions:{reducedMotion:'reduce'}});
  test('nada sai com cópia nem entra com brilho',async({page})=>{
    await abre(page);
    expect(await page.evaluate(()=>{cheia(()=>'<b>oi</b>');fechaCheia();const a=document.querySelectorAll('.saindo').length;return[REDUZ,a,document.querySelector('#cheia').hidden]})).toEqual([true,0,true]);
    await vistas(page);
    expect(await page.evaluate(()=>[...document.querySelectorAll('#tela img')].flatMap(i=>i.getAnimations()).filter(a=>a.playState=='running'&&!a.animationName&&!a.transitionProperty).length)).toBe(0);
  });
});
