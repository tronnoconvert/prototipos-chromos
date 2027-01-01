'use strict';
/* FICHA: tudo que muda de uma barbearia para outra. O resto do aplicativo é igual para todas.
   A ficha vem do arquivo barbearia.js de cada barbearia ou da prévia do painel (window.name). */
/* REAL: aplicativo de verdade, ligado ao servidor (js/real/abre.js). Sem ele, tudo aqui é o protótipo de exemplo */
const REAL=window.REAL||null;
const fichaDe=(f,previa)=>{
 const base={slug:'modelo',nome:'Sua Barbearia',completo:'',da:'',dono:'dono',art:'o',cor:'#c4f02e',tema:'escuro',logo:'',marca:'',fotoDono:'',instagram:'',logoFundo:'',funcoes:{},servicos:{},equipe:{},barbeiros:5,donoAtende:false,presenteIA:false,mensalidade:null};
 const r={...base,...f},t=(v,m)=>String(v??'').replace(/[<>&"`]/g,'').trim().slice(0,m);
 /* Texto vindo de fora nunca vira código na tela */
 r.nome=t(r.nome,28)||base.nome;r.slug=t(r.slug,40).toLowerCase().replace(/[^a-z0-9-]/g,'')||'modelo';r.dono=t(r.dono,28)||'dono';r.art=r.art=='a'?'a':'o';
 r.completo=t(r.completo,40)||(/barbearia|barber|sal[aã]o|est[uú]dio/i.test(r.nome)?r.nome:'Barbearia '+r.nome);
 r.da=t(r.da,44)||(/^(sal|est)/i.test(r.completo)?'do ':'da ')+r.completo;
 if(!/^#[0-9a-f]{6}$/i.test(r.cor))r.cor=base.cor;if(r.tema!='claro')r.tema='escuro';if(!/^[A-Za-z0-9._]{1,30}$/.test(r.instagram))r.instagram='';
 for(const k of['logo','marca','fotoDono'])if(previa?!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(r[k]):/[<>"`]/.test(r[k]))r[k]='';
 if(REAL)r.donoAtende=false;
 r.barbeiros=Math.min(5,Math.max(1,Math.round(+r.barbeiros)||5));if(previa){r.servicos={};r.equipe={}}r.presenteIA=r.presenteIA===true;
 /* Aviso da mensalidade: dias que faltam (negativo = vencida) e link de pagamento. Prévia nunca mostra */
 {const m=r.mensalidade;r.mensalidade=!previa&&m&&Number.isInteger(m.faltam)?{faltam:m.faltam,link:/^https:\/\/[^\s<>"'`]+$/.test(m.link||'')?m.link:'',...(REAL?{iaPausada:!!m.iaPausada,bloqueada:!!m.bloqueada}:{})}:null}
 r.emb=previa&&f.emb===1;return r};
const FICHA=(()=>{let f=window.BARBEARIA||{},previa=false;
 if(!window.BARBEARIA)try{const n=JSON.parse(window.name||'0');if(n&&n.conqor===1){f=n;previa=true}}catch{}
 return fichaDe(f,previa)})();
/* Nome, cor e logo podem mudar com a tela aberta (marcaNova, no fim da marca), por isso não são const */
const SLUG=FICHA.slug;let NOME,NOMEC,NOMEM,DA,DONO,ODONO,ODONOC,ELE,ELEC,LETRA;
const nomesF=()=>{NOME=FICHA.nome;NOMEC=FICHA.completo;NOMEM=NOME.toUpperCase();DA=FICHA.da;
 DONO=FICHA.dono[0].toUpperCase()+FICHA.dono.slice(1);ODONO=FICHA.art+' '+FICHA.dono;ODONOC=ODONO[0].toUpperCase()+ODONO.slice(1);ELE=FICHA.art=='a'?'ela':'ele';ELEC=FICHA.art=='a'?'Ela':'Ele';
 /* Sem logo enviada, o aplicativo desenha uma com a inicial */
 LETRA=(NOME.replace(/^(?:[ao]s?\s+)?(?:(?:barbearia|barber|sal[aã]o|est[uú]dio)\s+)?(?:(?:d?[ao]s?|de)\s+)?/i,'')[0]||'B').toUpperCase()};nomesF();
/* Quantos barbeiros o exemplo mostra. Barbearia de um só ganha o botão "+1", para mostrar como fica com mais um */
const SOZINHO=FICHA.barbeiros==1,NBARB=(()=>{if(!SOZINHO)return FICHA.barbeiros;try{return sessionStorage.getItem(SLUG+'-mais')=='1'?2:1}catch{return 1}})();
const tem=k=>FICHA.funcoes?.[k]!==false;
/* Pasta do aplicativo mãe, para as imagens abrirem de qualquer endereço */
const RAIZ=document.currentScript.getAttribute('src').replace(/js\/ficha\.js.*$/,'');
/* Cor da marca: troca o matiz de todos os tons e mantém o brilho de cada um, então a leitura continua igual */
const TONS=/*TONS*/["2a2317","33291a","3a2e1755","3a3020","3d3220","4a3a18","4a3a1800","4a4030","544123","57503f","5b4517","5c430f","6b4d14","7a5a1c","7a5e2f","7f5d1b","8a651d","8d6a24","8d6a2b","8f6b22","a07d3f","a67c33","b08a3f","b58d42","b79a5e","b98f45","c49a4e","c9a45c","c9a45c00","cba75f","cfae6a","d3b46c","d9b873","dcbc78","e0bd74","e0c283","e3c27c","e3c686","e6d09c","e6d5ab","e9cf97","e9d9b4","ecd9ab","f0d9a2","f0dfb4","f0e4c8","f3dda6","f3e3ba","f3e8cf","f4ead3"]/*FIM*/;
let pintou=0;const corDe=()=>{const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),L=a=>{const[r,g,b]=a.map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
 const[R,G,B]=rgb(FICHA.cor),x=Math.max(R,G,B),n=Math.min(R,G,B),l=(x+n)/2,s=x==n?0:(x-n)/(1-Math.abs(2*l-1)),h=x==n?0:60*(x==R?((G-B)/(x-n)+6)%6:x==G?(B-R)/(x-n)+2:(R-G)/(x-n)+4);
 const hsl=l=>{const a=s*Math.min(l,1-l);return[0,8,4].map(q=>{const k=(q+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))})},hex=a=>'#'+a.map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
 const brilho=y=>{let a=0,b=1;for(let i=0;i<18;i++){const m=(a+b)/2;L(hsl(m))<y?a=m:b=m}return hex(hsl((a+b)/2))};
 const padrao=FICHA.cor.toLowerCase()=='#c9a45c',yb=L([R,G,B]),f=c=>{if(padrao)return c;const y=L(rgb(c));/* tom médio chega mais perto da cor da marca, sem perder a leitura */return brilho(y>.24&&y<.6?Math.max(.24,Math.min(y,yb)):y)};
 if(padrao&&pintou){const e=document.documentElement.style;for(const c of TONS)e.removeProperty('--q-'+c);e.removeProperty('--marca');e.removeProperty('--marca-t');pintou=0}
 if(!padrao){pintou=1;const e=document.documentElement.style;for(const c of TONS){let q=c;if(q.length<5)q=[...q].map(z=>z+z).join('');e.setProperty('--q-'+c,f('#'+q.slice(0,6))+q.slice(6))}
  const y=yb,m=y<.06?brilho(.06):FICHA.cor,ym=L(rgb(m));e.setProperty('--marca',m);e.setProperty('--marca-t',1.05/(ym+.05)>=(ym+.05)/.056?'#fff':'#14100c')}
 return f('#cba75f')};
let CORM=corDe();
const SELO=c=>`<svg class="${c} selo" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.500" fill="#0d0d0e"/><circle cx="24" cy="24" r="20.500" fill="none" stroke="#c9c9cf" stroke-width="1.600"/><text x="24" y="24.500" text-anchor="middle" dominant-baseline="central" font-family="Jost,Futura,sans-serif" font-weight="600" font-size="23" fill="${CORM}">${LETRA}</text></svg>`;
{const h=document.documentElement,sem=['ia','comunidade','produtos','monitor','cadeira'].filter(k=>!tem(k));if(sem.length)h.dataset.sem=sem.join(' ');if(FICHA.logoFundo)h.dataset.logo=FICHA.logoFundo;if(FICHA.emb)h.classList.add('emb');
 /* O tema entra antes do primeiro desenho, para o esqueleto da abertura não piscar escuro. app.js confirma depois */
 {let t;try{t=!FICHA.emb&&localStorage.getItem(SLUG+'-tema')}catch{}h.dataset.tema=(t||FICHA.tema)=='claro'?'claro':'escuro'}
 document.title=REAL?NOMEC:NOMEC+' protótipo'}
/* No real: o dono trocou nome, cor ou logo em algum aparelho. Entra na hora, sem recarregar. Diz se mudou */
const MARCA_=['nome','completo','da','dono','art','cor','logo','marca','fotoDono','logoFundo'],marcaNova=f=>{const n=fichaDe(f,false);if(MARCA_.every(k=>n[k]===FICHA[k]))return false;
 for(const k of MARCA_)FICHA[k]=n[k];nomesF();CORM=corDe();const h=document.documentElement;if(FICHA.logoFundo)h.dataset.logo=FICHA.logoFundo;else delete h.dataset.logo;document.title=NOMEC;return true};
