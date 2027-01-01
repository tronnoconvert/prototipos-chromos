/* Pedidos de 31/12/2026: vender pelo barbeiro, tempo de cada serviço e motivo livre ao fechar a agenda */
import {expect,test} from '@playwright/test';
import {paginas} from './servidor.mjs';

const MOT='Consulta <img src=x onerror="window.furou=1"> & exame\nvolto às 15h',cel=i=>i.project.name!=='1440';
const abre=async(page,modo)=>{await page.goto(paginas()[0]);await expect(page.locator('#tela .scr')).toBeVisible();await page.evaluate(m=>{X.modo('dono');for(let k=0;k<6;k++){CZ.p=k;X.czEx()}CZ.ok=1;X.modo(m)},modo)};
/* Um dia com o começo da manhã livre para o barbeiro */
const livre=page=>page.evaluate(()=>{let d=1;while(!jornada(EUB,d)||!vagos(EUB,d).some(v=>v[1]-v[0]>=60))d++;X.bdia(d);A.dd=d;return[d,...vagos(EUB,d).find(v=>v[1]-v[0]>=60)]});
/* Mede com o botão parado: a borda do pulso cresce por fora dele e não é texto cortado */
const cabe=async(page,s)=>{await page.emulateMedia({reducedMotion:'reduce'});const r=await page.locator(s).evaluateAll(l=>l.filter(e=>e.offsetWidth).map(e=>{const b=e.getBoundingClientRect(),p=e.closest('#fone,#painel').getBoundingClientRect();return[b.left>=p.left-1&&b.right<=p.right+1&&e.scrollWidth<=e.clientWidth+1,b.height]}));await page.emulateMedia({reducedMotion:null});expect(r.length).toBeGreaterThan(0);for(const[ok,h]of r){expect(ok,s+' cortado').toBe(true);expect(h).toBeGreaterThanOrEqual(44)}};

test('barbeiro vende produto pela agenda: baixa o estoque, no nome dele, e volta para a agenda',async({page},info)=>{
  test.skip(!cel(info));await abre(page,'barbeiro');const b=page.locator('#tela [data-a=venda]:visible');
  for(const j of['cartoes','lista','linha','blocos','semana','cores','trilha']){await page.evaluate(j=>X.agPoe(j),j);await expect(b,j).toHaveCount(1);await cabe(page,'#tela [data-a=venda]')}
  await page.evaluate(()=>{X.agPoe('cartoes');X.bdia(1)});await expect(b,'outro dia não vende').toHaveCount(0);await page.evaluate(()=>X.bdia(0));
  expect(await page.locator('#barra [data-a^="aba:"]').evaluateAll(l=>l.map(e=>e.dataset.a))).toEqual(['aba:bagenda','aba:comu','aba:academy','aba:bcom']);
  if(!await page.evaluate(()=>PR.some(p=>p.on&&p.est>0))){await b.click();await expect(page.locator('#tela')).toContainText('Peça ao dono para cadastrar os produtos.');return}
  const p=await page.evaluate(()=>{const p=PR.find(p=>p.on&&p.est>1);return{id:p.id,est:p.est,n:VENDAS.length}});await b.click();await page.locator(`#tela .vd-f[data-a="vdMais:${p.id}"]`).click();await page.locator('#tela [data-a=vdRecebe]').click();await page.locator('#folha [data-a="vdPaga:pix"]').click();
  await expect(b).toBeVisible();expect(await page.evaluate(i=>[pr(i).est,VENDAS.length,VENDAS.at(-1).bar===EUB,VENDAS.at(-1).itens[0][2]===pr(i).preco,S.hist[0].t.startsWith('Vendeu 1')],p.id)).toEqual([p.est-1,p.n+1,true,true,true]);
  await page.evaluate(()=>X.aba('bcom'));await expect(b).toHaveCount(1);
});
test('barbeiro de folga ainda consegue vender',async({page},info)=>{
  test.skip(!cel(info));await abre(page,'barbeiro');await page.evaluate(()=>{br(EUB).folga=wd(0);br(EUB).dias=null;desenha()});
  if(await page.evaluate(()=>!!jornada(EUB,0)))await page.evaluate(()=>{br(EUB).dias=[(wd(0)+1)%7];desenha()});await expect(page.locator('#tela [data-a=venda]:visible')).toHaveCount(1);
});
test('cliente vê o tempo de cada serviço, o tempo total e a hora em que termina',async({page},info)=>{
  test.skip(!cel(info));await abre(page,'cliente');await page.evaluate(()=>{A.B=null;X.agendar?X.agendar():go('agendar')});if(!await page.locator('#tela .lsi').count())await page.evaluate(()=>{iniciaB();A.B.passo=1;go('agendar')});
  const l=page.locator('#tela .lsi');await expect(l.first()).toBeVisible();const n=await l.count();for(let i=0;i<n;i++)await expect(l.nth(i).locator('.lev')).toHaveText(/^\s*\d+(h\d*| min)/);
  const D=await page.evaluate(()=>{A.B.svs=[];desenha();const s=SV.filter(s=>s.on&&(!A.B.quem||A.B.quem=='any'||s.bars.includes(A.B.quem)));return s.slice(0,2).map(x=>x.id)});const ok=page.locator('#tela .mk-ok');
  await page.evaluate(i=>X.bSoma(i),D[0]);await expect(ok.locator('.lev')).toHaveText('Leva '+await page.evaluate(()=>durT(duracao(A.B.svs))));await page.evaluate(i=>X.bSoma(i),D[1]);
  const t=await page.evaluate(()=>[durT(duracao(A.B.svs)),A.B.svs.length]);await expect(ok.locator('.lev')).toHaveText((t[1]>1?'Tempo total ':'Leva ')+t[0]);await cabe(page,'#tela .mk-ok .bt');expect(await ok.evaluate(e=>e.scrollWidth<=e.clientWidth)).toBe(true);
});
test('encaixe mostra quanto leva e até que horas vai, e muda com o serviço e a hora',async({page},info)=>{
  await abre(page,cel(info)?'dono':'painel');const p=cel(info)?'en':'nv',h=cel(info)?'#en-h':'#nv-t',v=page.locator(`#${p}-v`);
  await page.evaluate(()=>{const s=SV.filter(x=>x.on);s[0].dur=20;s[1].dur=240});await page.evaluate(c=>{c?X.encaixe('1'):X.novo()},cel(info));const ids=await page.evaluate(()=>SV.filter(x=>x.on).map(x=>x.id));
  await page.locator(`#${p}-s`).selectOption(ids[1]);await page.locator(h).selectOption('600');await expect(v).toHaveText(/Leva 4h\s*Vai das 10:00 às 14:00/);await page.locator(`#${p}-s`).selectOption(ids[0]);await page.locator(h).selectOption('615');await expect(v).toHaveText(/Leva 20 min\s*Vai das 10:15 às 10:35/);
  /* A hora que cai fora do quarto de hora continua escolhida */
  if(cel(info)){await page.evaluate(()=>{fechaFolha();X.encaixe('1','620')});await expect(page.locator('#en-h')).toHaveValue('620');await expect(v).toContainText('10:20 às 10:40')}
});
test('o dono escolhe quanto tempo leva, de 5 minutos a 6 horas',async({page},info)=>{
  await abre(page,cel(info)?'dono':'painel');await page.evaluate(c=>c?X.siEd('s',SV[0].id):X.pServ(SV[0].id),cel(info));const s=page.getByLabel('Quanto tempo leva').locator('visible=true');const o=await s.locator('option').evaluateAll(l=>l.map(e=>+e.value));
  for(const t of[5,10,20,25,40,50,60,75,90,180,240,360])expect(o).toContain(t);expect(o).toEqual([...o].sort((a,b)=>a-b));await s.selectOption('50');await page.evaluate(c=>c?0:X.psOk(SV[0].id),cel(info));if(cel(info))await page.locator('#folha form button.pri').last().click();await expect.poll(()=>page.evaluate(()=>SV[0].dur)).toBe(50);
});
test('fechar horário: texto livre, sem obrigação, com contador; quem fechou e o dono veem depois, inteiro ao tocar',async({page},info)=>{
  test.skip(!cel(info));await abre(page,'barbeiro');const[d,a,z]=await livre(page),fo=page.locator('#folha'),t=page.locator('#bl-m'),B=()=>page.evaluate(d=>doDia(d,EUB).filter(a=>a.tipo).map(({ini,dur,txt,mot,fechou})=>({ini,dur,txt,mot,n:fechou?.n})),d);
  /* Fechar tudo até: abre já com o espaço inteiro, e dá para fechar sem escrever nada */
  await page.locator(`#tela [data-a="vago:${d}:${a}:${z}"]`).first().click();await fo.locator('[data-a^=fechaVago]').click();await expect(t).toBeVisible();await expect(fo.locator('[data-a=blOk]')).toBeEnabled();await expect(fo.locator('.esb .on')).toHaveCount(0);await expect(fo).toContainText('O cliente nunca vê');
  await fo.locator('[data-a=blOk]').click();await expect(fo).toBeHidden();const n0=await B();expect(n0.find(x=>x.ini===a)).toMatchObject({ini:a,dur:z-a,txt:'Fechado'});expect(n0.find(x=>x.ini===a).mot).toBeUndefined();await page.evaluate(([d,a])=>tira(doDia(d,EUB).find(x=>x.tipo&&x.ini===a)),[d,a]);
  /* Texto livre junto com o motivo pronto, e o texto não some quando a folha se redesenha */
  await page.evaluate(([d,a])=>X.cHora(''+d,''+a),[d,a]);await t.fill(MOT);await expect(page.locator('#bl-m-n')).toHaveText(MOT.length+' de 300');await fo.locator('[data-a="blP:t:Curso"]').click();await expect(t).toHaveValue(MOT);await expect(fo.locator('.esb .on')).toHaveText('Curso');
  await t.fill('x'.repeat(300));await t.press('End');await t.pressSequentially('yz');expect((await t.inputValue()).length).toBe(300);await expect(page.locator('#bl-m-n')).toHaveText('300 de 300');await t.fill(MOT);await fo.locator('[data-a=blOk]').click();
  expect((await B()).find(x=>x.ini===a)).toMatchObject({txt:'Curso',mot:MOT});expect((await B()).find(x=>x.ini===a).n).toBeTruthy();await expect(page.locator('#aviso')).not.toContainText('Consulta');
  for(const j of['cartoes','lista','linha','blocos']){await page.evaluate(j=>X.agPoe(j),j);const m=page.locator('#tela .mot-l:visible').first();await expect(m,j).toContainText('Consulta');expect(await m.evaluate(e=>getComputedStyle(e).textOverflow)).toBe('ellipsis')}
  await page.evaluate(()=>X.agPoe('cartoes'));await page.locator('#tela [data-a^=agBloq]:has(.mot-l)').click();await expect(fo.locator('.mot-i')).toHaveText(MOT);await expect(fo).toContainText('Fechado por ');expect(await page.evaluate(()=>window.furou)).toBeUndefined();
  /* O dono, na agenda dele, vê o mesmo; ao liberar, o histórico guarda */
  await page.evaluate(()=>{fechaFolha();X.modo('dono')});await page.evaluate(d=>{A.dd=d;X.aba('dagenda')},d);await page.locator('#tela .la.bl [data-a^=agBloq]:has(.mot-l)').first().click();await expect(fo.locator('.mot-i')).toHaveText(MOT);await fo.locator('[data-a^=agLib]').click();
  expect(await page.evaluate(()=>S.hist[0].t)).toMatch(/^Liberou .*Motivo: Consulta/s);
});
test('painel: fechar com texto livre, inteiro ao abrir, e o monitor da barbearia não mostra o motivo',async({page},info)=>{
  test.skip(cel(info));await abre(page,'painel');const d=await page.evaluate(()=>{let d=1;while(!jornada(BR[0].id,d))d++;P.d=d;X.p('agenda');X.pBloq();return d}),m=page.locator('#p-mod');
  await m.locator('#fe-d').selectOption(''+d);await m.locator('#fe-m').selectOption('Descanso');await m.locator('#fe-x').fill(MOT);await expect(m.locator('#fe-x-n')).toHaveText(MOT.length+' de 300');await m.locator('#fe-t').selectOption('540');await m.locator('#fe-u').selectOption({index:40});await m.locator('[data-a=feOk]').click();await expect(m).toBeHidden();
  const i=await page.evaluate(d=>doDia(d).find(a=>a.mot)?.id,d);expect(i).toBeTruthy();await page.evaluate(d=>X.agDia(d),d);await expect(page.locator(`[data-ev="${i}"]`)).toContainText('Consulta');await page.evaluate(i=>X.ev(i),i);await expect(m.locator('.mot-i')).toHaveText(MOT);await expect(m).toContainText('Fechado por ');
  await page.evaluate(d=>{pmF();X.modo('monitor');MN.aberto=true;X.mnDia(d)},d);await expect(page.locator('#monitor .mn-fe li').first()).toBeVisible();await expect(page.locator('#monitor')).not.toContainText('Descanso');await expect(page.locator('#monitor')).not.toContainText('Consulta');expect(await page.evaluate(()=>window.furou)).toBeUndefined();
});
test('cliente não vê motivo nenhum, em nenhuma tela da marcação',async({page},info)=>{
  test.skip(!cel(info));await abre(page,'barbeiro');const[d]=await livre(page);await page.evaluate(d=>{for(const b of BR)for(const[a,z]of vagos(b.id,d))poeBloq(b.id,d,a,z-a,'Curso','SEGREDO-XK42');X.modo('cliente');iniciaB();A.B.svs=[SV.find(s=>s.on).id];A.B.d=d;A.B.passo=3;go('agendar')},d);
  await expect(page.locator('#tela .scr').last()).toBeVisible();const h=await page.locator('#fone').innerHTML();expect(h).not.toContain('SEGREDO-XK42');expect(await page.locator('#tela').innerText()).not.toMatch(/Curso|motivo/i);
});
test('fechar mais horários no celular: soma quantos quiser, tira um, fecha todos de uma vez e desfaz tudo junto',async({page},info)=>{
  test.skip(!cel(info));const erros=[];page.on('pageerror',e=>erros.push(e.message));
  for(const modo of['barbeiro','dono']){await abre(page,modo);const[d]=await livre(page),fo=page.locator('#folha'),li=fo.locator('.bl-l li'),n=()=>page.evaluate(()=>AGS.filter(a=>a.tipo=='bloq').length);
    await page.evaluate(()=>{for(const a of AGS)if(a.d>0)a.st='cancelado'});const n0=await n();await page.evaluate(d=>X.cHora(''+d),d);await expect(li).toHaveCount(0);
    for(let k=2;k<=6;k++){await fo.locator('[data-a=blMais]').click();await expect(li).toHaveCount(k);await expect(fo.locator('[data-a=blOk]')).toHaveText(`Fechar ${k} horários`)}
    expect(await li.evaluateAll(l=>l.every(e=>e.scrollWidth<=e.clientWidth+1))).toBe(true);await li.first().locator('[data-a^=blSai]').click();await expect(li).toHaveCount(5);
    /* Mudar o dia de um não mexe nos outros, e dois iguais não fecham duas vezes */
    const antes=await li.allInnerTexts();await li.nth(1).locator('button').first().click();const alvo=await page.evaluate(()=>A.bl.l[0]);await page.evaluate(a=>{Object.assign(A.bl,a);blR()},alvo);const dep=await li.allInnerTexts();expect(dep[2]).toBe(antes[2]);await expect(fo.locator('[data-a=blOk]')).toHaveText('Fechar 4 horários');
    await fo.locator('#bl-m').fill('Viagem');await fo.locator('[data-a=blOk]').click();await expect(fo).toBeHidden();expect(await n()).toBe(n0+4);
    expect(await page.evaluate(()=>AGS.filter(a=>a.tipo=='bloq'&&a.mot=='Viagem').every((a,i,l)=>l.every((b,j)=>i==j||a.bar!=b.bar||a.d!=b.d||a.ini+a.dur<=b.ini||b.ini+b.dur<=a.ini)))).toBe(true);expect(await page.evaluate(()=>S.hist[0].t)).toMatch(/^Fechou 4 horários: .*;.*Motivo: Viagem$/s);
    await page.locator('#aviso button').first().click();expect(await n()).toBe(n0)}
  expect(erros).toEqual([]);
});
test('fechar mais horários no painel: soma, troca, tira e fecha todos, sem repetir nem fechar cliente',async({page},info)=>{
  test.skip(cel(info));const erros=[];page.on('pageerror',e=>erros.push(e.message));await abre(page,'painel');await page.evaluate(()=>{let d=1;while(!jornada(BR[0].id,d))d++;P.d=d;X.p('agenda');X.pBloq()});
  const m=page.locator('#p-mod'),li=m.locator('.bl-l li'),n=()=>page.evaluate(()=>AGS.filter(a=>a.tipo=='bloq').length),gente=()=>page.evaluate(()=>AGS.filter(a=>!a.tipo&&vivo(a)).length),n0=await n(),g0=await gente();await expect(li).toHaveCount(0);if(await m.locator('#fe-b option').count()>1)await m.locator('#fe-b').selectOption({index:1});
  for(let k=2;k<=5;k++){await m.locator('[data-a=feMais]').click();await expect(li).toHaveCount(k)}await expect(m.locator('[data-a=feOk]')).toHaveText('Fechar 5 horários');
  await li.nth(1).locator('button').first().click();const di=await m.locator('#fe-d option').nth(8).getAttribute('value');await m.locator('#fe-d').selectOption(di);await li.first().locator('button').first().click();await expect(m.locator('#fe-d')).not.toHaveValue(di);await li.nth(4).locator('[data-a^=feSai]').click();await expect(li).toHaveCount(4);
  await m.locator('[data-a=feOk]').click();await expect(m).toBeHidden();expect(await n()).toBeGreaterThan(n0);expect(await gente()).toBe(g0);
  expect(await page.evaluate(()=>{const l=AGS.filter(a=>a.tipo=='bloq'&&a.d>0);return l.every((a,i)=>l.every((b,j)=>i==j||a.bar!=b.bar||a.d!=b.d||a.ini+a.dur<=b.ini||b.ini+b.dur<=a.ini))})).toBe(true);expect(erros).toEqual([]);
});
test('gasto que se repete: cria as próximas vezes, mostra só a próxima, paga, para e desfaz',async({page},info)=>{
  const erros=[];page.on('pageerror',e=>erros.push(e.message));const c=cel(info),p=c?'gs':'ct',cx=page.locator(c?'#folha':'#p-mod'),serie=()=>page.evaluate(()=>CT.filter(x=>x.n=='Café').sort((a,b)=>a.vz-b.vz).map(x=>[x.d,x.pago]));
  const abre_=()=>page.evaluate(c=>{fechaFolha();pmF();c?X.gasto():X.pConta()},c);
  await abre(page,c?'dono':'painel');await page.evaluate(c=>{c?go('dfin'):X.p('fin')},c);
  const n0=await page.evaluate(()=>CT.length);await abre_();await expect(cx.locator(`#${p}-rx`)).toBeHidden();await expect(cx.locator(`#${p}-fx`)).toBeHidden();
  await cx.locator(`#${p}-n`).fill('Café');await cx.locator(`#${p}-v`).fill('50');await cx.locator(`#${p}-d`).selectOption('3');await cx.locator(`#${p}-r`).selectOption('s');await expect(cx.locator(`#${p}-rt`)).toHaveText(/^Tod[ao] .*, a partir de .*\.$/);
  await cx.locator(`#${p}-k`).selectOption('4');await expect(cx.locator(`#${p}-rt`)).toContainText('200');await cx.locator(`#${p}-f`).check();await cx.locator(`#${p}-fi`).fill('João <b>');
  await cx.locator(c?'[data-a=gastoOk]':'[data-a=ctOk]').click();expect(await serie()).toEqual([[3,false],[10,false],[17,false],[24,false]]);
  const li=page.locator(c?'#tela .ap-i':'#painel .es').filter({hasText:'Café'});await expect(li).toHaveCount(1);await expect(li).toContainText('1 de 4');await expect(li).toContainText('fiado com João <b>');
  await li.locator(c?'[data-a^="apPg:"]':'[data-a^="pagar:"]').click();await expect(li).toContainText('2 de 4');expect((await serie())[0][1]).toBe(true);
  await li.locator('.ct-a').click();await expect(cx.locator('[data-a^=repPara]')).toBeVisible();await page.evaluate(()=>{const f=fez;fez=(t,u,...r)=>{window.un=u;f(t,u,...r)};X.repPara(CT.find(x=>x.n=='Café'&&!x.pago).id)});expect(await serie()).toEqual([[3,true],[10,false]]);await page.evaluate(()=>un());expect((await serie()).length).toBe(4);
  await page.evaluate(()=>{while(CT.some(x=>x.n=='Café'))CT.splice(CT.findIndex(x=>x.n=='Café'),1)});expect(await page.evaluate(()=>CT.length)).toBe(n0);
  /* Todo mês, sem fim: paga a última aberta e nasce a seguinte */
  expect(await page.evaluate(()=>{const c={id:'zz',n:'Café',v:9,d:5,cat:'Outros',pago:false,dp:null};ctNova(c,{rp:'a',vt:0,fi:''});const a=CT.filter(x=>x.sr=='zz').length;X.pagar('zz');return[a,CT.filter(x=>x.sr=='zz'&&!x.pago).length]})).toEqual([1,1]);
  /* Dia 31 cai no último dia do mês curto e volta para 31 */
  expect(await page.evaluate(()=>{let d=0;while(dt(d).getDate()!=31||dt(d).getMonth()!=0)d++;return[1,2,3].map(k=>{const x=dt(repDia(d,'m',k));return[x.getMonth(),x.getDate()>=28]}).concat([[dt(repDia(d,'m',2)).getDate()]])})).toEqual([[1,true],[2,true],[3,true],[31]]);
  expect(erros).toEqual([]);
});
test('A pagar: três jeitos de ver, o aparelho lembra o último, e deslizar até o fim é que paga',async({page},info)=>{
  test.skip(!cel(info),'tela do celular');const erros=[];page.on('pageerror',e=>erros.push(e.message));
  const vai=()=>page.evaluate(()=>go('dfin')),j=n=>page.locator('.ap-j').getByRole('button',{name:n,exact:true});
  const volta_=async()=>{await page.reload();await page.waitForFunction(()=>document.querySelector('#tela .scr'));await page.evaluate(()=>X.modo('dono'));await vai()};
  await abre(page,'dono');await page.evaluate(()=>{ctNova({id:'caf',n:'Café <b>',v:65,d:2,cat:'Espaço',pago:false,dp:null},{rp:'s',vt:4,fi:'Mercado'});CT.push({id:'vel',n:'Lâminas',v:180,d:-2,cat:'Estoque',pago:false,dp:null})});await vai();
  /* De fábrica: linha do tempo, com o vencido em cima */
  await expect(j('Linha do tempo')).toHaveAttribute('aria-pressed','true');await expect(page.locator('.ap h3').first()).toContainText('Venceu');await expect(page.locator('.ap-i[data-i=caf]')).toContainText('Café <b>');await expect(page.locator('.ap-i[data-i=caf]')).toContainText('1 de 4');
  await page.locator('.ap-i[data-i=vel] .ap-b').click();await expect(page.locator('.ap-i[data-i=vel]')).toHaveCount(0);expect(await page.evaluate(()=>CT.find(c=>c.id=='vel').pago)).toBe(true);
  /* Calendário: cada vez no seu dia */
  await j('Calendário').click();await page.locator('[data-a="apDe:9"]').click();await expect(page.locator('.ap-d')).toContainText('2 de 4');await page.locator('[data-a="apDe:2"]').click();await expect(page.locator('.ap-d')).toContainText('1 de 4');
  /* Deslizar: em ordem de dia, com o dia na frente; toque e meio caminho não pagam */
  await j('Deslizar').click();const z=page.locator('.ap-z[data-i=caf]'),pago=()=>page.evaluate(()=>CT.find(c=>c.id=='caf').pago);
  expect(await page.evaluate(()=>{const d=$$('.ap-z').map(e=>CT.find(c=>c.id==e.dataset.i));return d.every((c,i)=>!i||c.d>=d[i-1].d)&&$$('.ap-z time b').every((b,i)=>+b.textContent==dt(d[i].d).getDate())})).toBe(true);
  await z.scrollIntoViewIfNeeded();await z.locator('.ap-k').click();await page.waitForTimeout(600);expect(await pago()).toBe(false);
  const leva=async f=>{const b=await z.locator('.ap-k').boundingBox(),w=(await z.boundingBox()).width;await page.mouse.move(b.x+20,b.y+20);await page.mouse.down();await page.mouse.move(b.x+20+w*f,b.y+22,{steps:8});await page.mouse.up()};
  await leva(.4);await page.waitForTimeout(700);expect(await pago()).toBe(false);await leva(.95);await expect.poll(pago).toBe(true);
  await expect(page.locator('.ap-z').filter({hasText:'2 de 4'})).toHaveCount(1);
  /* Fecha, abre de novo: volta no último usado. Valor estranho guardado não quebra */
  await volta_();await expect(j('Deslizar')).toHaveAttribute('aria-pressed','true');
  await page.evaluate(()=>localStorage.setItem(APK,'constructor'));await volta_();await expect(j('Linha do tempo')).toHaveAttribute('aria-pressed','true');
  /* Nada a pagar */
  for(const k of['linha','cal','des']){await page.evaluate(k=>{CT.forEach(c=>{c.pago=true;c.dp=0});X.apVe(k)},k);await expect(page.locator('.ap-0')).toHaveText('Tudo pago. Nada vencendo.')}
  expect(erros).toEqual([]);
});
test('gastos do barbeiro: só dele, fora das contas da barbearia e do histórico do dono',async({page},info)=>{
  test.skip(!cel(info),'tela do celular');const erros=[];page.on('pageerror',e=>erros.push(e.message));
  await abre(page,'barbeiro');const casa=()=>page.evaluate(()=>JSON.stringify([CT,S.hist,CP])),antes=await casa();
  await page.evaluate(()=>go('bcom'));
  /* Onde o dono é o próprio barbeiro, a parte não aparece: ele lança no Financeiro */
  if(await page.evaluate(()=>FICHA.donoAtende===true&&EUB===BR[0].id)){await expect(page.locator('#tela .scr')).toBeVisible();await expect(page.locator('.gb')).toHaveCount(0);return}
  const n0=await page.locator('.gb-l').count();await expect(page.locator('.gb')).toContainText('Só você vê');
  await page.locator('[data-a=gbNovo]').click();await page.locator('#gb-n').fill('Pomada <b>');await page.locator('#gb-v').fill('0');await page.waitForTimeout(450);await page.locator('#folha [data-a=gbOk]').click();await expect(page.locator('#aviso')).toContainText('Confira o valor');
  await page.locator('#gb-v').fill('1.050,50');await page.waitForTimeout(450);await page.locator('#folha [data-a=gbOk]').click();await expect(page.locator('#aviso')).toContainText('Lançou Pomada <b>');
  await expect(page.locator('.gb-l').first()).toContainText('Pomada <b>');await expect(page.locator('.gb-l')).toHaveCount(n0+1);
  expect(await page.evaluate(()=>{const m=comis(EUB,-29,0),s=soma(gb30(),g=>g.v);return $('.gb-c b').textContent==brl(Math.abs(m-s))&&s>=1050.5})).toBe(true);
  /* Muda, apaga e desfaz */
  await page.locator('.gb-l').first().click();await page.locator('#gb-v').fill('40');await page.waitForTimeout(450);await page.locator('#folha [data-a^="gbOk:"]').click();await expect(page.locator('.gb-l').first()).toContainText(/R\$\s40$/);
  await page.locator('.gb-l').first().click();await page.waitForTimeout(450);await page.locator('#folha [data-a^="gbTira:"]').click();await expect(page.locator('.gb-l')).toHaveCount(n0);
  await page.locator('#aviso [data-a=desfaz]').click();await expect(page.locator('.gb-l')).toHaveCount(n0+1);
  /* Nada disso chega na barbearia, e o dono não vê nem abre */
  expect(await casa()).toBe(antes);
  for(const t of['dfin','dhoje']){await page.evaluate(t=>{X.modo('dono');go(t)},t);await expect(page.locator('#tela')).not.toContainText('Pomada <b>')}
  expect(await page.evaluate(()=>{const i=S.gb[0].id;X.gbVe(i);X.gbTira(i);X.gbNovo();return[gbTela(),!!A.folha,S.gb.some(g=>g.id==i)]})).toEqual(['',false,true]);
  /* O dono que também corta usa o Financeiro */
  expect(await page.evaluate(()=>{FICHA.donoAtende=true;X.modo('barbeiro');go('bcom');return $$('.gb').length})).toBe(0);
  expect(erros).toEqual([]);
});
