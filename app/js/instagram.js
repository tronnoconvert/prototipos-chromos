'use strict';
/* Instagram da barbearia e de cada barbeiro, para o cliente abrir o perfil.
   Da barbearia: Dados da barbearia (cadastro) ou a ficha. Do barbeiro: Equipe. Sem perfil escrito, o botão não aparece no aplicativo real.
   No protótipo os perfis são de exemplo: o toque explica, em vez de abrir a página de uma pessoa qualquer */
const IGEX='perfil.de.exemplo',igCasa=()=>czIns(CZ.op.insta)||czIns(FICHA.instagram)||(REAL?'':IGEX),igBar=b=>czIns(b?.ig)||(REAL||!b?.id?'':IGEX);
const igUrl=u=>'https://www.instagram.com/'+encodeURIComponent(u)+'/';
/* c: desenho do botão. Perfil de exemplo nunca vira link */
const igB=(u,quem,c,dentro)=>!u?'':u==IGEX?`<button class="ig ${c}" data-a="igEx" aria-label="Instagram ${esc(quem)}">${dentro}</button>`:`<a class="ig ${c}" href="${esc(igUrl(u))}" target="_blank" rel="noopener noreferrer" aria-label="Instagram ${esc(quem)}">${dentro}</a>`;
const igIc=(u,quem,c='')=>igB(u,quem,'ig-i '+c,I('insta'));
const igFaixa=(u,quem,t)=>igB(u,quem,'ig-f',`${I('insta')}<span><b>${esc(t)}</b><small>${u==IGEX?'@perfil.de.exemplo':'@'+esc(u)}</small></span>${I('next')}`);
X.igEx=()=>folha(()=>`<h2>Instagram</h2><p class="su">Aqui é um perfil de exemplo. No aplicativo da barbearia, este toque abre o Instagram de verdade.</p>${bt('fechaFolha','Entendi','pri')}`);
/* Onde aparece: início, Feed, perfil do cliente, horário confirmado e página do barbeiro */
/* No início vem logo antes dos barbeiros, com o nome da casa */
const igSiga=()=>{const n=String(FICHA.nome||'').trim();return`Siga a ${/barbearia/i.test(n)?n:'barbearia '+n} no Instagram`.replace(/ +/g,' ')};
{const h=T.inicio;T.inicio=()=>{const o=h(),i=prepara()?-1:o.indexOf('<div class="tt"><h2>Barbeiro'),f=i<0?'':igFaixa(igCasa(),DA,igSiga());return f?o.slice(0,i)+`<div class="ig-p">${f}</div>`+o.slice(i):o}}
{const h=T.perfil;T.perfil=()=>{const o=h(),i=o.indexOf('<div class="mn">');return i<0?o:o.slice(0,i)+`<div class="ig-p">${igFaixa(igCasa(),DA,'Instagram da barbearia')}</div>`+o.slice(i)}}
{const h=T.ok;if(h)T.ok=p=>{const o=h(p),f=igFaixa(igCasa(),DA,'Siga a barbearia no Instagram');return f?o+`<div class="ig-p">${f}</div>`:o}}
