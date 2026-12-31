/* Servidor simples, só para os testes: entrega os arquivos da pasta do projeto neste computador. */
import {createReadStream,existsSync,readdirSync,statSync} from 'node:fs';
import {createServer} from 'node:http';
import {extname,join,normalize,resolve,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

export const RAIZ=resolve(fileURLToPath(new URL('..',import.meta.url)));
export const PORTA=Number(process.env.PORTA)||4173;
export const ENDERECO=`http://127.0.0.1:${PORTA}`;

/* Páginas a testar: no aplicativo mãe são as barbearias de exemplo; no repositório de uma barbearia é a página dela. */
export const paginas=()=>{
  const lojas=readdirSync(RAIZ).filter(d=>['barbearia.js','index.html'].every(a=>existsSync(join(RAIZ,d,a)))).sort((a,b)=>(b==='teste-barbearia')-(a==='teste-barbearia'));
  return lojas.length?lojas.map(d=>`/${d}/`):['/'];
};

/* O aplicativo sem ficha nenhuma, só no mãe. No repositório de uma barbearia, a página dela */
export const MAE=existsSync(join(RAIZ,'app/index.html'));
export const APP=MAE?'/app/index.html':paginas()[0];

const TIPOS={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};

export const servidor=()=>createServer((pedido,resposta)=>{
  let caminho;
  try{caminho=normalize(decodeURIComponent(new URL(pedido.url,ENDERECO).pathname))}catch{resposta.writeHead(400).end();return}
  let arquivo=join(RAIZ,caminho);
  if(arquivo!==RAIZ&&!arquivo.startsWith(RAIZ+sep)){resposta.writeHead(403).end();return}
  if(existsSync(arquivo)&&statSync(arquivo).isDirectory())arquivo=join(arquivo,'index.html');
  if(!existsSync(arquivo)){resposta.writeHead(404).end();return}
  resposta.writeHead(200,{'Content-Type':TIPOS[extname(arquivo)]||'application/octet-stream','Cache-Control':'no-store'});
  createReadStream(arquivo).pipe(resposta);
});

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)servidor().listen(PORTA,'127.0.0.1',()=>console.log('Servindo em '+ENDERECO));
