/* Regras de negócio puras. Os valores esperados foram feitos à mão, com a conta ao lado. */
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {carrega} from './regras.mjs';

/* Dia 0 = terça, 10/03/2026. Os dados de exemplo só enchem a agenda até o dia 16; o dia 21 (terça, 31/03) está vazio.
   Rafa atende das 10h às 19h (600 a 1140) e almoça das 12h às 13h (720 a 780). */
const VAZIO=21;
const nova=ficha=>{const d=carrega(ficha);d.marcar=x=>d.add({cli:1,bar:'rafa',svs:['corte'],d:VAZIO,ini:600,dur:45,valor:60,desc:0,gor:0,prods:[],st:'ok',orig:'balcão',pag:null,...x});return d};
/* O que vem do aplicativo nasce em outro ambiente: compara só o conteúdo */
const igual=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b);
const limpo=t=>t.replace(/\u00a0/g,' ');
const perto=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} deveria ser ${b}`);

test('dinheiro no formato brasileiro',()=>{const d=nova();
  assert.equal(limpo(d.brl(60)),'R$ 60');
  assert.equal(limpo(d.brl(12.5)),'R$ 12,50');
  assert.equal(limpo(d.brl(1234.5)),'R$ 1.234,50');
  assert.equal(limpo(d.brl0(-1234.6)),'-R$ 1.235');
});
test('hora e duração',()=>{const d=nova();
  assert.equal(d.hh(545),'09:05'); /* 9 × 60 + 5 */
  assert.equal(d.hh(1140),'19:00');
  assert.deepEqual([45,75,120].map(d.durT),['45 min','1h15','2h']);
});
test('nome do dia e quanto falta',()=>{const d=nova();
  assert.deepEqual([0,1,-1,3].map(d.diaT),['Hoje','Amanhã','Ontem','Sex, 13 mar']);
  assert.equal(d.diaL(0),'terça, 10 de março');
  assert.equal(d.dma(22),'01/04'); /* 10/03 + 22 dias: março tem 31 */
  /* A demonstração é sempre às 14h20 (860) */
  assert.equal(d.falta(0,840),'agora');
  assert.equal(d.falta(0,890),'30 min');
  assert.equal(d.falta(0,950),'1h30');
  assert.equal(d.falta(1,860),'1 dia');
  assert.equal(d.falta(2,870),'2 dias');
});
test('quando a casa abre e quando cada barbeiro atende',()=>{const d=nova();
  igual(d.aberto(0),[540,1200]); /* terça, 9h às 20h */
  igual(d.aberto(4),[540,1080]); /* sábado, 9h às 18h */
  assert.equal(d.aberto(5),null); /* domingo */
  assert.equal(d.aberto(42),null); /* terça, 21/04: feriado */
  igual(d.jornada('rafa',0),[600,1140]);
  igual(d.jornada('rafa',4),[540,1080]); /* sábado vale o horário da casa */
  assert.equal(d.jornada('caio',6),null); /* segunda é a folga do Caio */
});
test('ninguém divide o mesmo horário do mesmo barbeiro',()=>{const d=nova();
  const a=d.marcar({ini:840,dur:45}); /* 14h às 14h45 */
  assert.equal(d.cabe('rafa',VAZIO,840,45),false,'mesma hora');
  assert.equal(d.cabe('rafa',VAZIO,870,30),false,'começa no meio');
  assert.equal(d.cabe('rafa',VAZIO,810,45),false,'termina no meio');
  assert.equal(d.cabe('rafa',VAZIO,810,30),true,'termina quando o outro começa');
  assert.equal(d.cabe('rafa',VAZIO,885,30),true,'começa quando o outro termina');
  assert.equal(d.cabe('davi',VAZIO,840,45),true,'outro barbeiro');
  assert.equal(d.cabe('rafa',VAZIO,855,45,a.id),true,'remarcar não esbarra no próprio horário');
  d.muda(a,{st:'cancelado'});
  assert.equal(d.cabe('rafa',VAZIO,840,45),true,'cancelou, a vaga volta');
});
test('não marca no almoço nem fora do expediente',()=>{const d=nova();
  assert.equal(d.cabe('rafa',VAZIO,690,45),false,'11h30 a 12h15 entra no almoço');
  assert.equal(d.cabe('rafa',VAZIO,675,45),true,'11h15 a 12h');
  assert.equal(d.cabe('rafa',VAZIO,780,45),true,'13h, volta do almoço');
  assert.equal(d.cabe('rafa',VAZIO,570,30),false,'antes das 10h');
  assert.equal(d.cabe('rafa',VAZIO,1095,45),true,'termina às 19h em ponto');
  assert.equal(d.cabe('rafa',VAZIO,1110,45),false,'passa das 19h');
});
test('lista de horários livres',()=>{const d=nova();
  /* Combo de 75 min, de meia em meia hora: até 10h30 (acaba 11h45) antes do almoço; depois, das 13h às 17h30 (acaba 18h45) */
  assert.deepEqual(Array.from(d.livres('rafa',VAZIO,75),s=>d.hh(s.t)),['10:00','10:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30']);
  assert.equal(d.livres('any',5,45).length,0,'domingo');
  assert.equal(d.livres('any',-1,45).length,0,'dia que passou');
  assert.ok(d.livres('any',0,15).every(s=>s.t>=870),'hoje, só depois das 14h20 com 10 minutos de folga');
});
test('preço com promoção, plano e presente',()=>{const d=nova();
  const ninguem=null;
  assert.equal(d.precoDe(['corte'],VAZIO,600,ninguem).val,60);
  assert.equal(d.precoDe(['corte'],VAZIO,840,ninguem).val,51,'terça às 14h: 60 menos 15%');
  assert.equal(d.precoDe(['corte'],VAZIO,960,ninguem).val,60,'às 16h a promoção acabou');
  assert.equal(d.precoDe(['corte','sobr'],VAZIO,600,ninguem).val,85,'60 + 25');
  assert.equal(d.precoDe(['corte'],VAZIO,600,{id:1,plano:'cont'}).val,0,'corte está no plano');
  assert.equal(d.precoDe(['barba'],VAZIO,600,{id:1,plano:'cont'}).val,45,'barba não está nesse plano');
  assert.equal(d.precoDe(['combo'],VAZIO,600,{id:1,plano:'comp'}).val,0,'o completo cobre corte e barba');
});
test('comissão de serviço, produto e plano',()=>{const d=nova();
  /* Rafa ganha 45% do serviço e 10% do produto */
  d.marcar({ini:600,st:'feito',pag:'pix',prods:[['pom',1,55]]}); /* 27 + 5,50 */
  perto(d.comis('rafa',VAZIO,VAZIO),32.5);
  d.marcar({ini:660,st:'feito',pag:'pix',desc:10}); /* 45% de 50 = 22,50 */
  perto(d.comis('rafa',VAZIO,VAZIO),55);
  d.marcar({ini:780,st:'feito',plano:true,valor:0}); /* corte de plano vale 45: 45% = 20,25 */
  perto(d.comis('rafa',VAZIO,VAZIO),75.25);
  d.marcar({ini:840}); /* ainda não foi feito: não conta */
  perto(d.comis('rafa',VAZIO,VAZIO),75.25);
});
test('porcentagem nova só vale dali em diante',()=>{const d=nova();
  d.marcar({ini:600,st:'feito',pag:'pix'}); /* 27 */
  const volta=d.txMuda('rafa',{com:.5});
  d.marcar({ini:660,st:'feito',pag:'pix'}); /* 50% de 60 = 30 */
  perto(d.comis('rafa',VAZIO,VAZIO),57);
  volta();d.marcar({ini:780,st:'cancelado'}); /* mexer na agenda refaz a conta: 27 + 27 */
  perto(d.comis('rafa',VAZIO,VAZIO),54);
});
test('faturamento e taxa da maquininha',()=>{const d=nova();
  d.marcar({ini:600,st:'feito',pag:'credito',prods:[['pom',2,55]]}); /* 60 de serviço, 110 de produto */
  igual(d.fat(VAZIO,VAZIO),{serv:60,prod:110,plano:0,tot:170});
  perto(d.taxas(VAZIO,VAZIO),5.1); /* 3% de 170 */
});
test('confirmação nunca sai de noite',()=>{const d=nova();
  /* Sai 6 horas antes; entre 21h e 8h, sai às 20h da véspera */
  igual(d.cfQ({d:3,ini:1020}),{d:3,t:660,n:0}); /* 17h: sai às 11h */
  igual(d.cfQ({d:3,ini:600}),{d:2,t:1200,n:1}); /* 10h: seria às 4h */
});
test('nomes e inicial da barbearia',()=>{
  const d=nova({nome:'Barbearia Navalha'});
  assert.deepEqual([d.NOMEC,d.DA,d.LETRA],['Barbearia Navalha','da Barbearia Navalha','N']);
  const s=nova({nome:'Salão Sol'});
  assert.deepEqual([s.NOMEC,s.DA,s.LETRA],['Salão Sol','do Salão Sol','S']);
  assert.equal(nova({nome:'Tesoura'}).NOMEC,'Barbearia Tesoura');
  assert.equal(d.nomes(['corte','barba']),'Corte + Barba');
  assert.equal(d.pnome({n:'Lucas Andrade'}),'Lucas');
  assert.equal(nova({nome:'<b>Navalha</b>'}).FICHA.nome,'bNavalha/b','sinais de código saem do nome');
  assert.equal(d.esc('<a href="x">'),'&lt;a href=&quot;x&quot;&gt;');
});
test('barbearia de um barbeiro só não oferece "qualquer um"',()=>{
  const um=nova({barbeiros:1});
  assert.equal(um.UM,'rafa');
  assert.equal(um.BR.length,1);
  igual(um.SV.map(s=>s.bars.length),[1,1,1,1,1,1,1]);
  assert.equal(nova().UM,'any');
  assert.equal(nova({barbeiros:9}).BR.length,5,'o exemplo tem no máximo cinco');
});
test('mensalidade: 447 até 5 barbeiros, 50 por barbeiro a mais, presente vale 15 dias',()=>{
  const linha=readFileSync(new URL('../app/js/jogo.js',import.meta.url),'utf8').split('\n').find(l=>l.startsWith('const IAV='));
  const {IAV,planoV}=new Function(`${linha}return{IAV,planoV}`)();
  assert.deepEqual([1,5,6,8].map(planoV),[447,447,497,597]);
  assert.deepEqual([IAV.ia,IAV.bar,IAV.vale],[850,100,15]);
});
