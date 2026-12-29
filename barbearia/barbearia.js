/* Ficha da Chromos: só o que é dela. O resto vem do aplicativo mãe. */
{const p=document.currentScript.getAttribute('src').replace(/barbearia\.js.*$/,'');
window.BARBEARIA={
 slug:'chromos',
 nome:'Chromos',
 completo:'Barbearia Chromos',
 da:'da Chromos',
 dono:'Deivison',
 art:'o',
 cor:'#c9a45c',
 tema:'escuro',
 logo:p+'logo.webp',
 marca:p+'marca.webp',
 fotoDono:p+'dono.webp',
 simbolo:'<path d="M37 11A18.3 18.3 0 1 0 37 37" stroke-width="4"/><path d="M20 12V36M33.5 17V32M20 25H33.5" stroke-width="2.8"/>',   // desenho nas embalagens: só dela
 logoFundo:'escuro',   // a logo é prata: no tema claro ela ganha um fundo preto
 funcoes:{ia:true,comunidade:true,produtos:true,monitor:true,cadeira:true},
 servicos:{},          // exemplo: corte:{preco:60}
 barbeiros:1,          // trabalha sozinho: a agenda mostra os dias da semana
 donoAtende:true,      // o dono é o barbeiro da casa: nome e foto dele na agenda
 mensalidade:{faltam:5,link:''},   // EXEMPLO: aviso vermelho na tela do dono. Tire a linha para sumir
 equipe:{}             // exemplo: rafa:{n:'Rafa Nunes',c:'Rafa'}
}}
