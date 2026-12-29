'use strict';
/* ERROS: guarda na memória do aparelho os últimos 50 erros do aplicativo, para achar o defeito. É o primeiro a carregar.
   Cada um: q = tipo (js, promessa ou arquivo), o = mensagem ou caminho, h = quando. O mais novo fica no fim.
   Não envia nada para fora e não guarda o que a pessoa digitou: sai o que vem entre aspas, e-mail e número comprido. */
(()=>{
const lista=window.ERROS=[],MAX=50;
const limpo=t=>String(t).slice(0,1000).replace(/"[^"]*"?/g,'"…"').replace(/'[^']*'/g,"'…'").replace(/\S+@\S+/g,'…').replace(/\d[\d.\-\/() ]{2,}\d/g,'…').slice(0,200);
const guarda=(q,o)=>{lista.push({q,o,h:Date.now()});if(lista.length>MAX)lista.shift()};
/* Só a mensagem de um erro de verdade; valor solto pode ser algo digitado */
const mensagem=e=>{try{return e instanceof Error||e instanceof DOMException?limpo(e.name+': '+e.message):'erro sem mensagem'}catch{return'erro sem mensagem'}};
const caminho=u=>{try{const x=new URL(u,document.baseURI);return/^(https?|file):$/.test(x.protocol)?x.pathname.slice(-200):x.protocol}catch{return'endereço inválido'}};
addEventListener('error',e=>{const a=e.target;
 if(a&&a!==window&&a.nodeType===1)guarda('arquivo',caminho(a.currentSrc||a.src||a.href||''));
 else guarda('js',e.error==null&&e.message?limpo(e.message):mensagem(e.error))},true);
addEventListener('unhandledrejection',e=>guarda('promessa',mensagem(e.reason)));
})();
