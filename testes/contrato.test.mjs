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
/* Peças do aplicativo de verdade: só existem no aplicativo mãe */
const REAL=existsSync(join(RAIZ,'app/js/real'))?readdirSync(join(RAIZ,'app/js/real')).filter(f=>f.endsWith('.js')).map(n=>({n:'real/'+n,t:le('app/js/real/'+n)})):[];
/* Botões que o arquivo comum só desenha com window.REAL ligado: a ação mora em app/js/real, que o repositório de uma barbearia não leva */
const SO_REAL=['privPol','telTroca','provaZap','tiraMeu','saiTudo','tiraCod','desfB','soltaT','libCpf','eqConv'];
const TUDO=JS.map(f=>f.t).join('\n');
const tem=c=>existsSync(join(RAIZ,c));

test('todo botão chama uma ação que existe',()=>{
  const acoes=new Set([...(TUDO+REAL.map(f=>f.t).join('\n')).matchAll(/\bX\.([A-Za-z_$][\w$]*)\s*=(?![=>])/g)].map(m=>m[1]));
  assert.ok(acoes.size>200,'a busca das ações X.nome parou de funcionar');
  const faltam=[];let vistos=0;
  for(const {n,t} of [...JS,...REAL])for(const m of t.matchAll(/data-a="([A-Za-z_$][\w$]*)(?=[":])|\bbt\('([A-Za-z_$][\w$]*)[:']/g)){
    vistos++;const a=m[1]||m[2];if(!acoes.has(a))faltam.push(`${n}: ${a}`)}
  assert.ok(vistos>300,'a busca dos botões parou de funcionar');
  if(REAL.length){const daqui=new Set([...TUDO.matchAll(/\bX\.([A-Za-z_$][\w$]*)\s*=(?![=>])/g)].map(m=>m[1])),comuns=new Set([...TUDO.matchAll(/data-a="([A-Za-z_$][\w$]*)(?=[":])|\bbt\('([A-Za-z_$][\w$]*)[:']/g)].map(m=>m[1]||m[2]));
    assert.deepEqual([...comuns].filter(a=>!daqui.has(a)).sort(),[...SO_REAL].sort(),'a lista SO_REAL precisa acompanhar o aplicativo')}
  assert.deepEqual([...new Set(faltam)].filter(f=>REAL.length||!SO_REAL.includes(f.split(': ')[1])),[]);
});

/* O dono tirou o caixa do aplicativo: ninguém abre, fecha nem confere gaveta. A palavra só sobra onde fala de outra coisa */
test('abrir e fechar o caixa não voltam: nem texto, nem tela, nem ação, nem pedido ao servidor',()=>{
  const junta=(d,o=[])=>{for(const f of readdirSync(join(RAIZ,d),{withFileTypes:true}))if(f.isDirectory())junta(d+'/'+f.name,o);else if(/\.(js|ts|html|css)$/.test(f.name))o.push(d+'/'+f.name);return o};
  const L=['app','chromos','teste-barbearia','servidor/app','servidor/zapcasa','servidor/asaas'].filter(tem).flatMap(d=>junta(d));assert.ok(L.length>(REAL.length?60:40),'a busca dos arquivos parou de funcionar');
  const PODE=[/\ba caixa em que a pessoa estava/,/\buma cartela\|a cartela\|a caixa\|uma caixa\|/,/y != "caixa"\)/,/includes\("caixa"\)/,/tipo == "caixa" \?/,/saiu do aplicativo/,/array\['caixa'\]/,/pente na caixa/],r=[];
  for(const f of L)le(f).split('\n').forEach((l,i)=>{if((/\bcaixas?\b(?!-)|\bgaveta\b|S\.caixa|cxAbreOk|caixaFechado/i.test(l)||f.startsWith("app/")&&/\btroco\b/i.test(l))&&!PODE.some(p=>p.test(l)))r.push(`${f}:${i+1}: ${l.trim().slice(0,120)}`)});
  assert.deepEqual(r,[]);
});

/* Uma ação só troca a de outro arquivo quando os dois combinaram isso. Peça nova com nome já usado apaga a antiga sem avisar */
test('as ações da conexão e da pausa não passam por cima das de outra tela',()=>{
  const de=t=>[...t.matchAll(/\bX\.([A-Za-z_$][\w$]*)\s*=(?![=>])/g)].map(m=>m[1]),novas=JS.filter(f=>/^(conexao|pausa)\.js$/.test(f.n));
  assert.equal(novas.length,2);const minhas=novas.flatMap(f=>de(f.t));assert.ok(minhas.length>15);assert.equal(new Set(minhas).size,minhas.length);
  for(const f of novas)assert.doesNotMatch(f.t,/Object\.assign\(X,/);
  const outras=new Set([...JS,...REAL].filter(f=>!novas.includes(f)).flatMap(f=>de(f.t)));assert.deepEqual(minhas.filter(a=>outras.has(a)),[]);
});

/* Desenho com atributo que não existe some da tela sem erro nenhum: `<circle zw=12>` vira uma bolinha no canto */
test('nenhum desenho com atributo que não existe',()=>{
  const COMUM='class style id fill stroke opacity transform stroke-width stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset stroke-opacity stroke-miterlimit fill-opacity fill-rule clip-rule clip-path mask filter pathLength role tabindex vector-effect color visibility pointer-events'.split(' ');
  const SO={svg:'viewBox width height x y xmlns preserveAspectRatio focusable',path:'d',circle:'cx cy r',ellipse:'cx cy rx ry',rect:'x y width height rx ry',line:'x1 y1 x2 y2',polyline:'points',polygon:'points',g:'',defs:'',title:'',text:'x y dx dy text-anchor font-size font-weight font-family letter-spacing dominant-baseline textLength',tspan:'x y dx dy text-anchor font-size font-weight',
    linearGradient:'x1 y1 x2 y2 gradientUnits gradientTransform spreadMethod',radialGradient:'cx cy r fx fy fr gradientUnits gradientTransform',stop:'offset stop-color stop-opacity',clipPath:'clipPathUnits',mask:'x y width height maskUnits maskContentUnits',pattern:'x y width height patternUnits patternTransform viewBox',use:'href x y width height',image:'href x y width height preserveAspectRatio',symbol:'viewBox',filter:'x y width height filterUnits',animate:'attributeName from to dur begin repeatCount values keyTimes fill calcMode',foreignObject:'x y width height'};
  const PRECISA={circle:['r'],ellipse:['rx','ry'],rect:['width','height'],path:['d'],line:['x2','y2']};
  /* O `${...}` pode ter aspas e > dentro: sai antes de ler a marca. O que ele põe sozinho na marca não dá para conferir daqui */
  const semConta=t=>{let r='',n=0;for(let i=0;i<t.length;i++){if(!n&&t[i]=='$'&&t[i+1]=='{'){n=1;i++;r+='¤';continue}if(n){if(t[i]=='{')n++;else if(t[i]=='}')n--;continue}r+=t[i]}return r};
  const ruins=cru=>{const t=cru.replaceAll('\\"','"'),r=[];let q=0;for(const m of t.matchAll(new RegExp(`<(${Object.keys(SO).join('|')})(?=[\\s/>¤])`,'g'))){
      /* Do começo da marca até o > dela, passando por cima das contas */const s=semConta(t.slice(m.index,m.index+1500)),fim=s.search(/>/);if(fim<0)continue;q++;
      const marca=s.slice(m[1].length+1,fim),nomes=[...marca.replace(/=\s*("[^"]*"|'[^']*'|[^\s"'>]+)/g,'= ').matchAll(/([^\s=/¤"'`+]+)/g)].map(x=>x[1]),pode=new Set([...COMUM,...SO[m[1]].split(' ')]);
      for(const n of nomes)if(!pode.has(n)&&!/^(data-|aria-)/.test(n))r.push(`<${m[1]} ${n}>`);
      if(!marca.includes('¤'))for(const n of PRECISA[m[1]]||[])if(!nomes.includes(n))r.push(`<${m[1]}> sem ${n}`)}return[r,q]};
  assert.deepEqual(ruins('<svg viewBox="0 0 1 1"><circle zw="1" cy="$'+'{a>b?"x":`y$'+'{1}`}" r="2" class="s"/><path x="1"/></svg>')[0],['<circle zw>','<path x>','<path> sem d']);
  let vistos=0;const faltam=[];for(const f of [...JS,...REAL]){const[r,q]=ruins(f.t);vistos+=q;faltam.push(...r.map(x=>`${f.n}: ${x}`))}
  assert.ok(vistos>300,'a busca dos desenhos parou de funcionar: '+vistos);assert.deepEqual([...new Set(faltam)],[]);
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
  assert.deepEqual(repetidos([...JS,...REAL]),[]);
  /* Pega também o segundo nome de uma linha "const a=1,b=2" */
  assert.doesNotThrow(()=>new vm.Script(TUDO));
});

test('a página de verdade tem as mesmas peças do protótipo, na mesma ordem, e nada solto dentro dela',{skip:!REAL.length},()=>{
  const js=p=>[...le(p).matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]),real=[...js('app/real.html'),...(/data-js="([^"]+)/.exec(le('app/real.html'))?.[1]||'').split(' ')];
  assert.deepEqual(real.filter(u=>!u.startsWith('js/real/')),js('app/index.html'));
  assert.deepEqual(real.filter(u=>u.startsWith('js/real/')).sort(),REAL.map(f=>'js/'+f.n).sort());
  assert.doesNotMatch(le('app/real.html'),/<script(?![^>]* src=)|\son[a-z]+=|unsafe-eval/);
  const csp=/http-equiv="Content-Security-Policy" content="([^"]+)/.exec(le('app/real.html'))?.[1]||'';
  assert.match(csp,/script-src 'self'(;|$)/);assert.match(csp,/object-src 'none'/);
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
/* Duas partes feitas ao mesmo tempo pegam o mesmo número, e a ordem de aplicar passa a depender do nome */
test('cada migração tem o seu número, e o roteiro lista todas na ordem',{skip:!tem('servidor/sql')},()=>{
  const l=readdirSync(join(RAIZ,'servidor/sql')).filter(f=>f.endsWith('.sql')).sort(),n=l.map(f=>f.match(/^(\d{3})_[a-z_]+\.sql$/)?.[1]);
  assert.ok(l.length>15&&n.every(Boolean),'nome fora do padrão: '+l.filter((f,i)=>!n[i]));
  assert.deepEqual(l.filter((f,i)=>n.indexOf(n[i])!==n.lastIndexOf(n[i])),[],'dois arquivos com o mesmo número');
  assert.deepEqual([...le('servidor/publicar/roteiro-publicar.md').matchAll(/^\d+\. `(\d{3}_\w+\.sql)`/gm)].map(m=>m[1]),l,'o roteiro de publicar não bate com servidor/sql');
});
