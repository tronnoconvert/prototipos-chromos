/* Contrato entre os arquivos do aplicativo: não abre navegador, só confere se uma peça encontra a outra.
   Funciona no aplicativo mãe e no repositório de uma barbearia. */
import assert from 'node:assert/strict';
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {dirname,join,normalize} from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import {carrega} from './regras.mjs';
import {RAIZ,paginas} from './servidor.mjs';

const le=c=>readFileSync(join(RAIZ,c),'utf8');
const JS=readdirSync(join(RAIZ,'app/js')).filter(f=>f.endsWith('.js')).sort().map(n=>({n,t:le('app/js/'+n)}));
const TUDO=JS.map(f=>f.t).join('\n');
const tem=c=>existsSync(join(RAIZ,c));

test('todo botão chama uma ação que existe',()=>{
  const acoes=new Set([...TUDO.matchAll(/\bX\.([A-Za-z_$][\w$]*)\s*=(?![=>])/g)].map(m=>m[1]));
  assert.ok(acoes.size>200,'a busca das ações X.nome parou de funcionar');
  const faltam=[];let vistos=0;
  for(const {n,t} of JS)for(const m of t.matchAll(/data-a="([A-Za-z_$][\w$]*)(?=[":])|\bbt\('([A-Za-z_$][\w$]*)[:']/g)){
    vistos++;const a=m[1]||m[2];if(!acoes.has(a))faltam.push(`${n}: ${a}`)}
  assert.ok(vistos>300,'a busca dos botões parou de funcionar');
  assert.deepEqual([...new Set(faltam)],[]);
});

/* Está solto no arquivo (e não dentro de um bloco próprio)? Declarar de novo no fim dá erro só se estiver solto. */
const solto=(t,nome)=>{try{new vm.Script(`${t}\nlet ${nome};`);return false}catch(e){if(/already been declared/.test(e.message))return true;throw e}};
const repetidos=arquivos=>{
  const onde=new Map();
  for(const {n,t} of arquivos)for(const m of t.matchAll(/^(?:const|let|(?:async )?function\*?)\s+([A-Za-z_$][\w$]*)/gm)){
    if(!onde.has(m[1]))onde.set(m[1],new Set());onde.get(m[1]).add(n)}
  const r=[];
  for(const [nome,ns] of onde){if(ns.size<2)continue;const s=[...ns].filter(n=>solto(arquivos.find(f=>f.n===n).t,nome));if(s.length>1)r.push(`${nome}: ${s.join(', ')}`)}
  return r;
};
test('nenhum nome global repetido entre arquivos',()=>{
  /* Primeiro confere a própria conferência */
  assert.deepEqual(repetidos([{n:'a',t:'function x(){}'},{n:'b',t:'const x=1'}]),['x: a, b']);
  assert.deepEqual(repetidos([{n:'a',t:'const x=1'},{n:'b',t:'{\nconst x=2;\n}'}]),[]);
  assert.deepEqual(repetidos(JS),[]);
  /* Pega também o segundo nome de uma linha "const a=1,b=2" */
  assert.doesNotThrow(()=>new vm.Script(TUDO));
});

test('toda foto dos dados e das telas existe em app/img',()=>{
  const d=carrega(),fotos=new Set();
  d.SV.forEach(s=>fotos.add(s.foto));
  d.BR.forEach(b=>fotos.add('a'+b.f).add('b'+b.f));
  d.CLI.forEach(c=>c.f&&fotos.add(c.f));
  d.POSTS.forEach(p=>p.f&&fotos.add(p.f));
  d.STO.forEach(s=>s.it.forEach(i=>i.f&&fotos.add(i.f)));
  d.S.notif.forEach(n=>[...(n.f||[]),n.th].forEach(f=>f&&fotos.add(f)));
  d.S.mod.forEach(m=>[m.f,m.post].forEach(f=>f&&fotos.add(f)));
  for(const m of TUDO.matchAll(/\bim\('([\w-]+)'(?=[,)])/g))fotos.add(m[1]);
  assert.ok(fotos.size>40,'a busca das fotos parou de funcionar');
  assert.deepEqual([...fotos].filter(f=>!tem(`app/img/${f}.webp`)),[]);
});

const paginasMontadas=paginas().map(p=>p.slice(1)+'index.html');
const locais=(pagina,exp)=>[...le(pagina).matchAll(exp)].map(m=>m[1]).filter(u=>!/^(https?:|data:|#)/.test(u));
for(const pagina of paginasMontadas){
  const pasta=dirname(pagina);
  test(`${pagina}: todo arquivo citado existe`,()=>{
    const us=locais(pagina,/<(?:script|link)\b[^>]*?(?:src|href)="([^"]+)"/g);
    assert.ok(us.length>40);
    assert.deepEqual(us.filter(u=>!tem(normalize(join(pasta,u.split('?')[0])))),[]);
  });
  test(`${pagina}: todo js do aplicativo está na página, uma vez só`,()=>{
    const js=locais(pagina,/<script\b[^>]*?src="([^"]+)"/g).filter(u=>u.includes('app/js/')).map(u=>u.split('?')[0].split('/').pop());
    assert.deepEqual([...js].sort(),JS.map(f=>f.n));
  });
  test(`${pagina}: a versão ?v= é a mesma em tudo`,()=>{
    const us=locais(pagina,/(?:src|href)="([^"]+\.(?:js|css)(?:\?[^"]*)?)"/g);
    assert.deepEqual(us.filter(u=>!/\?v=\d+$/.test(u)),[],'arquivo sem versão');
    assert.equal(new Set(us.map(u=>u.split('?v=')[1])).size,1);
  });
  test(`${pagina}: o registro de erros vem antes do resto do aplicativo`,()=>{
    const js=locais(pagina,/<script\b[^>]*?src="([^"]+)"/g);
    assert.match(js[0],/js\/erros\.js/);
  });
}
/* Só no aplicativo mãe: a página montada precisa acompanhar app/index.html */
test('as páginas montadas estão em dia com app/index.html',{skip:!tem('app/index.html')},()=>{
  const nomes=p=>locais(p,/(?:src|href)="([^"]+)"/g).filter(u=>/(?:^|\/)(?:js|css)\/[\w-]+\.(?:js|css)\?/.test(u)).map(u=>u.replace(/^.*?((?:js|css)\/[^/]+)$/,'$1'));
  for(const p of paginasMontadas)assert.deepEqual(nomes(p),nomes('app/index.html'),`${p}: rode python3 ferramentas/montar.py`);
});
