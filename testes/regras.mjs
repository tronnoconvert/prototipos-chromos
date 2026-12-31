/* Carrega a ficha, os ícones e os dados do aplicativo fora do navegador, para testar só as contas.
   O dia é sempre terça-feira, 10 de março de 2026, 10h: nenhum teste depende do relógio do computador. */
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import vm from 'node:vm';
import {RAIZ} from './servidor.mjs';

export const NOMES=['dinheiro','dinT','din0','FICHA','NOMEC','DA','LETRA','NBARB','UM','esc','brl','brl0','hh','durT','diaT','diaL','dma','falta','wd','aberto','feriado','jornada','cabe','livres','faz','precoDe','cobre','emCombo','juntaC','cobreTudo','add','muda','tira','ag','comis','comL','txMuda','taxas','fat','result','cfQ','cfMsg','nomes','tabela','duracao','pnome','quem','SV','BR','PR','CLI','POSTS','STO','S','AGS','VENDAS','CT'];

export function carrega(barbearia={}){
  const agora=new Date(2026,2,10,10).getTime();
  class Dia extends Date{constructor(...a){if(a.length)super(...a);else super(agora)}static now(){return agora}}
  const raiz={style:{setProperty(){}},dataset:{},classList:{add(){}}};
  const mundo={window:{BARBEARIA:barbearia,name:''},document:{currentScript:{getAttribute:()=>'app/js/ficha.js?v=0'},documentElement:raiz,querySelector:()=>null,querySelectorAll:()=>[]},sessionStorage:{getItem:()=>null},Date:Dia,console};
  vm.createContext(mundo);
  for(const f of ['ficha.js','icones.js','dados.js'])vm.runInContext(readFileSync(join(RAIZ,'app/js',f),'utf8'),mundo,{filename:f});
  return vm.runInContext(`({${NOMES.join(',')}})`,mundo);
}
