/* Ficha da Chromos: só o que é dela. O resto vem do aplicativo mãe. */
{const p=document.currentScript.getAttribute('src').replace(/barbearia\.js.*$/,'');
window.BARBEARIA={
 slug:'chromos',
 nome:'Chromos',
 completo:'Barbearia Chromos',
 da:'da Chromos',
 dono:'Davidson',
 art:'o',
 cor:'#c9a45c',
 tema:'escuro',
 logo:p+'logo.webp',
 marca:p+'marca.webp',
 logoFundo:'escuro',   // a logo é prata: no tema claro ela ganha um fundo preto
 funcoes:{ia:true,comunidade:true,produtos:true,monitor:true,cadeira:true},
 servicos:{},          // exemplo: corte:{preco:60}
 equipe:{}             // exemplo: rafa:{n:'Rafa Nunes',c:'Rafa'}
}}
