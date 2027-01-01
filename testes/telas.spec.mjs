/* Testes de tela: abre o aplicativo de verdade no navegador, em 340, 390 e 1440 pixels. */
import {test as base,expect} from '@playwright/test';
import {APP,ENDERECO,paginas} from './servidor.mjs';

/* Toda página aberta aqui é vigiada: erro de código, arquivo que falta, botão sem função e pedido para outro endereço reprovam.
   A data começa sempre na terça-feira, 10 de março de 2026, 10h, e anda normalmente.
   Só a data muda: o relógio falso do Playwright (page.clock) engole os erros que acontecem dentro de setTimeout. */
const test=base.extend({
  vigia:[async({page},use)=>{
    const v={problemas:[],fora:[],esperaErro:false};
    page.on('pageerror',e=>v.problemas.push('erro: '+e.message));
    page.on('console',m=>m.type()==='error'&&v.problemas.push('console: '+m.text()));
    page.on('response',r=>r.status()>=400&&v.problemas.push(`${r.status()}: ${r.url()}`));
    page.on('request',r=>/^(https?|wss?):/.test(r.url())&&!r.url().startsWith(ENDERECO+'/')&&v.fora.push(r.url()));
    await page.addInitScript(inicio=>{
      const Real=Date,dif=inicio-Real.now();
      window.Date=class extends Real{constructor(...a){if(a.length)super(...a);else super(Real.now()+dif)}static now(){return Real.now()+dif}};
    },Date.parse('2026-03-10T10:00:00-03:00'));
    await use(v);
    expect(v.fora,'pedido para outro endereço').toEqual([]);
    if(!v.esperaErro){
      expect(v.problemas).toEqual([]);
      expect(await page.evaluate(()=>window.ERROS)).toEqual([]);
    }
  },{auto:true}]
});
/* "Continuar" pulsa sem parar e nunca fica quieto para o clique comum do Playwright */
const pulsa=l=>l.dispatchEvent('click');

/* Confere, dentro da página, o que está à vista: texto quebrado, botão sem função e sobra para o lado */
const preparaConfere=page=>page.addInitScript(largura=>{
  window.confereTela=nome=>{
    const r=[],doc=document.documentElement;
    /* Animação de entrada no meio do caminho parece sobra: leva ao fim as que têm fim */
    for(const a of document.getAnimations())if(Number.isFinite(a.effect?.getComputedTiming().endTime))a.finish();
    for(const s of ['#tela','#cheia','#folha','#painel','#p-ct','#monitor','#monet']){
      const e=document.querySelector(s);if(!e||e.hidden||!e.offsetWidth)continue;
      const ruim=e.innerText.match(/.{0,20}\b(undefined|NaN|null|\[object Object\]).{0,20}/);if(ruim)r.push(`${nome} ${s}: texto "${ruim[0]}"`);
      if(e.scrollWidth-e.clientWidth>1)r.push(`${nome} ${s}: sobra ${e.scrollWidth-e.clientWidth} px`);
      for(const b of e.querySelectorAll('[data-a]')){const a=b.dataset.a.split(':')[0];if(typeof X[a]!=='function')r.push(`${nome} ${s}: botão sem função ${a}`)}
    }
    if(!document.querySelector('#tela').innerHTML)r.push(nome+': tela vazia');
    if(doc.scrollWidth>largura+1)r.push(`${nome}: página com ${doc.scrollWidth} px`);
    return r};
},page.viewportSize().width);

const TELAS_DE={
  cliente:['inicio','barb','horarios','agendar','ok','comu','post','notif','prod','perfil','hist','fid','plano','indica','salvos','priv','ia','avs'],
  barbeiro:['bagenda','bcom','comu','feed','rbarb','academy','mat','jornada','vender'],
  dono:['dhoje','dagenda','dfin','dmod','dserv','dcom','dcomb','dtaxa','comu','feed','jornada','vender']
};

async function marca(page){
  await page.locator('#barra [data-a="agendar"]').click();
  await page.locator('#tela [data-a="bSoma:corte"]').click();
  await pulsa(page.locator('#tela [data-a="bCont"]'));
  await expect(page.locator('#tela .mk-h')).toBeVisible();
  /* Amanhã: não depende de quantas horas ainda sobram hoje */
  await page.locator('#tela [data-a="bDia:1"]').click();
  await page.locator('#tela .mk-h [data-a^="bHora:"]').first().click();
  await pulsa(page.locator('#tela [data-a="bSegue"]'));
  await expect(page.locator('#tela h1',{hasText:'Tudo certo?'})).toBeVisible();
  const pedido=await page.evaluate(()=>({d:A.B.d,ini:A.B.ini,svs:[...A.B.svs]}));
  expect(pedido).toMatchObject({d:1,svs:['corte']});
  await page.getByRole('button',{name:'Confirmar horário'}).click();
  await expect(page.locator('#tela h1',{hasText:'Fechado. Te esperamos.'})).toBeVisible();
  await expect(page.locator('#tela .okt')).toContainText(await page.evaluate(m=>hh(m),pedido.ini));
  /* O horário entrou na agenda da casa, uma vez, para o cliente da demonstração */
  expect(await page.evaluate(p=>AGS.filter(a=>a.cli===S.eu&&a.d===p.d&&a.ini===p.ini&&a.st==='ok'&&String(a.svs)==='corte').length,pedido)).toBe(1);
  /* Este botão nasce onde estava o Confirmar: toque em menos de 350 ms conta como toque duplo e não vale */
  await page.waitForTimeout(400);
  await page.getByRole('button',{name:'Voltar ao início'}).click();
  await expect(page.locator('#tela .scr[data-t="inicio"]')).toBeVisible();
}

for(const pagina of paginas())test.describe(pagina,()=>{
  const abre=async page=>{await page.goto(pagina);await expect(page.locator('#tela .scr')).toBeVisible()};

  test('telas do cliente, do barbeiro e do dono',async({page})=>{
    await preparaConfere(page);await abre(page);
    /* Tela nova precisa entrar na lista de cima */
    expect((await page.evaluate(()=>Object.keys(T))).filter(t=>!Object.values(TELAS_DE).flat().includes(t))).toEqual([]);
    const ruins=await page.evaluate(telas=>{
      const r=[],p={barb:BR[0].id,dcomb:BR[0].id,dtaxa:BR[0].id,post:POSTS[0].id,rbarb:'r:v1',mat:MATS[0].id};
      for(const modo in telas){X.modo(modo);for(const t of telas[modo]){
        try{A.pilha=t===raiz()?[{t}]:[{t:raiz()},{t,p:p[t]}];desenha();
          if(document.querySelector('#tela .scr').dataset.t!==t)r.push(`${modo}/${t}: abriu outra tela`);
          r.push(...confereTela(modo+'/'+t))}catch(e){r.push(`${modo}/${t}: ${e.message}`)}}}
      return r},TELAS_DE);
    expect(ruins).toEqual([]);
  });

  test('todos os jeitos de "Ver o app como"',async({page})=>{
    await preparaConfere(page);await abre(page);
    const modos=await page.evaluate(()=>MODOS.map(m=>m[0]).filter(modVe));
    expect(modos.length).toBeGreaterThan(8);
    for(const m of modos){
      await page.evaluate(m=>X.modo(m),m);
      expect(await page.evaluate(m=>confereTela(m),m)).toEqual([]);
    }
  });

  test('presente da IA só aparece quando o Conqor liga na ficha',async({page})=>{
    const olha=()=>page.evaluate(()=>{X.modo('semia');const abriu=!$('#cheia').hidden;fechaCheia();const dias=T.jornada();X.presDono();
      return{abriu,promete:/Dia 15|presDono/.test(dias),depois:!$('#cheia').hidden,convite:!!$('#tela .ia-cv,#tela .ia-l')}});
    await abre(page);
    expect(await olha()).toEqual({abriu:false,promete:false,depois:false,convite:true});
    await page.route('**/barbearia.js*',async r=>{const f=await r.fetch();await r.fulfill({response:f,body:await f.text()+'\n;window.BARBEARIA.presenteIA=true;'})});
    await abre(page);
    expect(await olha()).toEqual({abriu:true,promete:true,depois:true,convite:true});
  });

  test('aviso da mensalidade: só o dono, só com a ficha ligada, e alerta com 1 dia',async({page})=>{
    let campo='null';
    await page.route('**/barbearia.js*',async r=>{const f=await r.fetch();await r.fulfill({response:f,body:await f.text()+`\n;window.BARBEARIA.mensalidade=${campo};`})});
    const olha=()=>page.evaluate(()=>{const ve=m=>{X.modo(m);return[!!$('#tela .mz2'),!!$('#tela .mz7'),!!$('#fone>.mz-p7')]};return{cliente:ve('cliente'),barbeiro:ve('barbeiro'),dono:ve('dono')}});
    const nada=[false,false,false],casos=[['null',nada],['{faltam:6}',nada],['{faltam:5}',[true,false,false]],['{faltam:2}',[true,false,false]],['{faltam:1}',[false,true,true]],['{faltam:-2}',[false,true,true]]];
    for(const[c,dono]of casos){campo=c;await abre(page);expect(await olha(),c).toEqual({cliente:nada,barbeiro:nada,dono})}
    /* Link que não é https nunca vira endereço */
    campo="{faltam:1,link:'javascript:alert(1)'}";await abre(page);await page.evaluate(()=>X.modo('dono'));
    await pulsa(page.locator('#tela .mz'));
    await expect(page.locator('#folha a.bt')).toHaveCount(0);
    await pulsa(page.locator('#folha [data-a="mensOk"]'));
    await expect(page.locator('#tela .mz')).toHaveCount(0);await expect(page.locator('#fone>.mz-p7')).toHaveCount(0);
  });

  test('páginas do painel',async({page})=>{
    await preparaConfere(page);await abre(page);
    const r=await page.evaluate(()=>{
      const r=[],vistas=new Set(),abre=k=>{vistas.add(k);try{X.p(k);if(P.s!==k)r.push(k+': abriu '+P.s);r.push(...confereTela('painel/'+k))}catch(e){r.push(`painel/${k}: ${e.message}`)}};
      X.modo('painel');for(const [k] of [...TELAS])if(k!=='monitor')abre(k);
      /* "iaup" só existe no menu enquanto a secretária virtual está desligada */
      poeIA(0);X.modo('painel');abre('iaup');poeIA(1);
      return{r,faltou:Object.keys(Q).filter(k=>!vistas.has(k))}});
    expect(r).toEqual({r:[],faltou:[]});
  });

  test('painel: ativar a secretária virtual e voltar não quebra',async({page})=>{
    await abre(page);
    await page.evaluate(()=>{poeIA(0);X.modo('painel');X.p('iaup')});
    await page.locator('#p-ct [data-a="iaOk"]').click();
    await expect(page.locator('#p-ct .p-pg')).toHaveAttribute('data-s','whats');
    /* É o que o gesto de voltar faz: abre de novo a página anterior, que saiu do menu */
    await page.evaluate(()=>X.p('iaup'));
    await expect(page.locator('#p-ct .p-pg')).toHaveAttribute('data-s','geral');
  });

  test('marca um horário do começo ao fim',async({page})=>{
    await abre(page);await marca(page);
  });

  test('com "reduzir movimento" a marcação também termina',async({page})=>{
    await page.emulateMedia({reducedMotion:'reduce'});
    await abre(page);expect(await page.evaluate(()=>REDUZ)).toBe(true);
    await marca(page);
  });

  test('barbearia de um barbeiro já entra com ele escolhido',async({page})=>{
    await page.route('**/barbearia.js*',async r=>{const o=await r.fetch();await r.fulfill({response:o,body:await o.text()+'\nwindow.BARBEARIA.barbeiros=1;'})});
    await abre(page);
    expect(await page.evaluate(()=>BR.length)).toBe(1);
    await page.locator('#barra [data-a="agendar"]').click();
    expect(await page.evaluate(()=>A.B.bar===BR[0].id)).toBe(true);
    await page.locator('#tela [data-a="bSoma:corte"]').click();
    await pulsa(page.locator('#tela [data-a="bCont"]'));
    await expect(page.locator('#tela .mk-b [aria-pressed="true"]')).toHaveCount(1);
    await expect(page.locator('#tela')).not.toContainText(/qualquer (um|barbeiro)|\bdono\b/i);
  });

  test('cadastro: "Usar exemplo" preenche as seis etapas e cada pessoa tem o seu número',async({page})=>{
    await abre(page);
    for(const eu of[0,1]){
      await page.evaluate(eu=>{X.modo('cadastro');Object.assign(CZ,czNovo());if(eu)CZ.eq=[{...czEq(),n:'',dono:1}];czDes()},eu);
      for(let p=0;p<6;p++){
        await page.evaluate(p=>{CZ.p=p;czDes()},p);
        await page.locator('#cheia [data-a="czEx"]').click();
        await expect(page.locator('#cheia .cz h1')).toBeVisible();
        if(p==4){const q=await page.evaluate(()=>CZ.eq.map(e=>[e.id,e.n]));
          expect(await page.locator('#cheia .cz-e [data-cz$=".n"]').count()).toBe(q.length);
          expect(q.every(([id,n])=>id&&n)).toBe(true);expect(new Set(q.map(x=>x[0])).size).toBe(q.length)}
      }
    }
  });

  test('cadastro: "Você também corta ou realiza o procedimento?" liga e guarda o nome',async({page})=>{
    await abre(page);
    await page.evaluate(()=>{X.modo('cadastro');CZ.p=4;czDes()});
    const chave=page.getByRole('switch',{name:'Você também corta ou realiza o procedimento?'}),nome=page.locator('#cheia [data-cz="eq.0.n"]');
    const continuar=page.locator('#cheia').getByRole('button',{name:'Continuar',exact:true});
    await expect(chave).toHaveAttribute('aria-checked','false');
    await chave.click();
    await expect(chave).toHaveAttribute('aria-checked','true');
    await pulsa(continuar);
    await expect(page.locator('#cheia .cz-er')).toHaveText('Escreva o seu nome.');
    await nome.fill('Beto');
    /* Desligar e ligar de novo não perde o nome */
    await chave.click();await expect(chave).toHaveAttribute('aria-checked','false');
    await chave.click();await expect(nome).toHaveValue('Beto');
    await pulsa(continuar);
    expect(await page.evaluate(()=>({p:CZ.p,n:CZ.eq[0].n,dono:CZ.eq[0].dono}))).toEqual({p:5,n:'Beto',dono:1});
  });

  for(const modo of ['barbeiro','dono'])test(`receber pagamento mostra a festa até a pessoa tocar (${modo})`,async({page})=>{
    await abre(page);
    const {id,antes}=await page.evaluate(modo=>{X.modo(modo);
      const a=doDia(0,modo==='barbeiro'?'rafa':null).find(a=>!a.tipo&&vivo(a)&&a.st!=='feito'&&!a.plano);X.fechar(a.id);
      return{id:a.id,antes:modo==='barbeiro'?comis('rafa',0,0):fat(0,0).tot}},modo);
    const pix=page.locator(`#folha [data-a="fechaPg:${id}:pix"]`),festa=page.locator('#entrou');
    await expect(pix).toBeVisible();
    /* Um segundo toque sem querer, logo depois de "Pix", não fecha a festa */
    await pix.evaluate(b=>{b.click();document.querySelector('#entrou').click()});
    await expect(festa).toBeVisible();
    const ganho=await page.evaluate(([modo,antes])=>brl(Math.round(((modo==='barbeiro'?comis('rafa',0,0):fat(0,0).tot)-antes)*100)/100),[modo,antes]);
    expect(ganho).not.toMatch(/^R\$\s0$/);
    await expect(festa.locator('.ent-v')).toHaveText('+'+ganho);
    expect(await page.evaluate(id=>[ag(id).st,ag(id).pag],id)).toEqual(['feito','pix']);
    await page.waitForTimeout(3000);
    await expect(festa).toBeVisible();
    await expect(festa).toContainText('Toque na tela para continuar');
    await festa.click();
    await expect(festa).toHaveCount(0);
    await expect(page.locator('#aviso [data-a="desfaz"]')).toBeVisible();
    await page.locator('#aviso [data-a="desfaz"]').click();
    expect(await page.evaluate(id=>ag(id).st,id)).not.toBe('feito');
  });

  for(const reducedMotion of ['no-preference','reduce'])test(`toque repetido na festa não trava o aplicativo (${reducedMotion==='reduce'?'reduzir movimento':'normal'})`,async({page})=>{
    await page.emulateMedia({reducedMotion});await abre(page);
    for(const ms of [0,30,90]){
      await page.evaluate(()=>{X.modo('barbeiro');const a=doDia(0,'rafa').find(a=>!a.tipo&&vivo(a)&&a.st!=='feito'&&!a.plano);X.fechaPg(a.id,'pix')});
      await expect(page.locator('#entrou')).toBeVisible();
      /* A festa ignora toques nos primeiros 600 ms. Os toques saem de dentro da página para o intervalo ser exato */
      await page.waitForTimeout(700);
      await page.evaluate(async ms=>{const f=document.querySelector('#entrou').getBoundingClientRect();
        for(let i=0;i<3;i++){document.elementFromPoint(f.left+f.width/2,f.top+f.height/2)?.closest('#entrou')?.click();if(ms)await new Promise(r=>setTimeout(r,ms))}},ms);
      await expect(page.locator('#entrou'),`toques a cada ${ms} ms`).toHaveCount(0,{timeout:2000});
      await page.evaluate(()=>X.desfaz());
    }
  });

  test('claro e escuro trocam e o aparelho lembra',async({page})=>{
    await abre(page);
    const tema=()=>page.evaluate(()=>document.documentElement.dataset.tema),cor=()=>page.evaluate(()=>getComputedStyle(document.querySelector('#tela')).color);
    const t0=await tema(),outro=t0==='claro'?'escuro':'claro',c0=await cor();
    await page.locator('#tela [data-a="tema"]').first().click();
    expect(await tema()).toBe(outro);
    await expect.poll(cor).not.toBe(c0);
    await page.reload();expect(await tema()).toBe(outro);
    await page.locator('#tela [data-a="tema"]').first().click();
    expect(await tema()).toBe(t0);await expect.poll(cor).toBe(c0);
  });

  test('erro de código, de promessa e de arquivo ficam registrados só no aparelho',async({page,vigia})=>{
    vigia.esperaErro=true;await abre(page);
    const ultimo=()=>page.evaluate(()=>window.ERROS.at(-1));
    expect(await page.evaluate(()=>window.ERROS)).toEqual([]);
    await page.evaluate(()=>{setTimeout(()=>{throw new Error('teste')})});
    await expect.poll(ultimo).toMatchObject({q:'js',o:expect.stringContaining('teste'),h:expect.any(Number)});
    await page.evaluate(()=>{Promise.reject(new Error('recusada'))});
    await expect.poll(ultimo).toMatchObject({q:'promessa',o:expect.stringContaining('recusada')});
    await page.evaluate(()=>{const i=new Image();i.src='nao-existe.webp?x=1';document.body.append(i)});
    await expect.poll(ultimo).toMatchObject({q:'arquivo',o:expect.stringMatching(/\/nao-existe\.webp$/)});
    /* Nada do que a pessoa digitou pode ficar guardado */
    await page.evaluate(()=>{setTimeout(()=>JSON.parse('{Maria da Silva'));Promise.reject('Maria da Silva');setTimeout(()=>{throw new Error('CPF 123.456.789-09 de "Maria" maria@teste')})});
    await expect.poll(()=>page.evaluate(()=>window.ERROS.length)).toBe(6);
    expect(await page.evaluate(()=>JSON.stringify(window.ERROS.map(e=>e.o)))).not.toMatch(/maria|silva|exemplo|123|789/i);
    /* Guarda no máximo 50, com o mais novo no fim */
    await page.evaluate(()=>{for(let i=0;i<60;i++)setTimeout(()=>{throw new Error('n'+i)})});
    await expect.poll(async()=>(await ultimo()).o).toContain('n59');
    expect(await page.evaluate(()=>window.ERROS.length)).toBe(50);
    /* Um erro que se repete sem parar não apaga os outros */
    await page.evaluate(()=>{for(let i=0;i<80;i++)setTimeout(()=>{throw new Error('igual')})});
    await expect.poll(async()=>(await ultimo()).n).toBe(80);
    expect(await page.evaluate(()=>window.ERROS.some(e=>e.o.includes('n59')))).toBe(true);
  });

  test('arquivo do aplicativo que quebra ao carregar fica registrado',async({page,vigia})=>{
    vigia.esperaErro=true;
    await page.route('**/icones.js*',r=>r.abort());
    await page.route('**/dados.js*',r=>r.fulfill({contentType:'text/javascript',body:'throw new Error("quebrou")'}));
    await page.goto(pagina);
    const e=await page.evaluate(()=>window.ERROS);
    expect(e.some(x=>x.q==='arquivo'&&/icones\.js$/.test(x.o))).toBe(true);
    expect(e.some(x=>x.q==='js'&&/quebrou/.test(x.o))).toBe(true);
  });
});

/* Defeitos que o aplicativo de verdade mostrou e que também existiam aqui */
test('valor com ponto, barra até 100%, toque duplo e fundo parado',async({page})=>{
  await page.goto(paginas()[0]);await expect(page.locator('#tela .scr')).toBeVisible();
  await page.evaluate(()=>{X.modo('painel');X.p('fin');X.pConta()});await page.locator('#ct-n').fill('Reforma');await page.locator('#ct-v').fill('1.500');
  expect(await page.evaluate(()=>document.querySelector('.p-sh').inert)).toBe(true);
  await page.evaluate(()=>{const b=document.querySelector('[data-a=ctOk]');b.click();b.click();X.ctOk()});expect(await page.evaluate(()=>CT.filter(c=>c.n=='Reforma').map(c=>c.v))).toEqual([1500]);
  await expect.poll(()=>page.evaluate(()=>document.querySelector('.p-sh').inert)).toBe(false);
  await page.evaluate(()=>{CT.push({id:'grande',n:'Obra',v:900000,d:0,cat:'Outros',pago:true,dp:0});P.per=0;V++;X.p('fin')});
  const w=await page.evaluate(()=>[...document.querySelectorAll('#painel .p-pg [style*="width:"]')].map(e=>parseFloat(e.style.width)));expect(w.length).toBeGreaterThan(0);expect(Math.max(...w)).toBeLessThanOrEqual(100);
});

test('nenhuma tela, folha ou janela fala de caixa ou gaveta',async({page})=>{
  await page.goto(APP);await page.waitForFunction(()=>typeof X=='object'&&typeof Q=='object');
  const ruins=await page.evaluate(()=>{
    const r=[],R=/\bcaixa\b|gaveta|\btroco\b|\bbateu\b/i,ve=(n,h)=>{const d=document.createElement('div');d.innerHTML=String(h);const t=d.textContent+[...d.querySelectorAll('[aria-label],[placeholder]')].map(e=>' '+(e.getAttribute('aria-label')||'')+' '+(e.placeholder||'')).join('');/* "na caixa" do kit é a embalagem do produto */const m=t.replace(/Óleo, balm e pente na caixa/g,'').match(new RegExp('.{0,30}('+R.source+').{0,30}','i'));if(m)r.push(n+': '+m[0])};
    let n=0;for(const[k,f]of[...Object.entries(T).map(([k,f])=>['T.'+k,f]),...Object.entries(Q).map(([k,f])=>['Q.'+k,f])])try{ve(k,f());n++}catch{}
    for(const modo of['dono','painel'])for(const a of['pConta','pVenda','gasto','pagar:'+CT.find(c=>!c.pago)?.id,'fin:'+AGS.find(x=>!x.tipo&&x.st=='chegou')?.id]){try{X.modo(modo);const[k,...v]=a.split(':');X[k]?.(...v);ve(modo+' '+a,document.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g,''));fechaTudo()}catch{}}
    if(typeof PASSOS!='undefined')ve('apresentação',JSON.stringify(PASSOS));
    return{r,n,cx:'caixa'in S,q:'caixa'in Q}});
  expect(ruins.r).toEqual([]);expect(ruins.n).toBeGreaterThan(15);expect([ruins.cx,ruins.q]).toEqual([false,false]);
});
