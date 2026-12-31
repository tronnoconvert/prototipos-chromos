/* Pausar a secretária: para na hora de responder, sem mexer em plano, preço nem na ligação do WhatsApp. Só o dono. A pausa de uma conversa em que a equipe escreveu é outra coisa e continua sozinha */
const pzDe=()=>zwDono()&&tem('ia'),pzPara=()=>pzDe()&&(REAL?!!S.zap?.pausa:!!WA.pausa);let PZ=0;
const pzC=()=>pzPara()?`<div class="wa-e pz-p" role="status"><i></i><div><b>Secretária pausada</b><p>Você responde pelo seu WhatsApp. A agenda, os avisos e os lembretes continuam.</p></div></div><div class="wa-b">${bt('pzVolta','Voltar a atender','pri pr')}</div>`
 :PZ?`<div class="wa-e"><i></i><div><b>Pausar a secretária?</b><p>Ela para de responder. Você responde pelo seu WhatsApp. A agenda, os avisos e os lembretes continuam.</p></div></div><div class="wa-b">${bt('pzOk','Pausar agora','pri pr')}${bt('pzNao','Cancelar')}</div>`
 :`<div class="wa-e on"><i></i><div><b>Secretária virtual: atendendo</b><p>Quer responder você mesmo? É só pausar.</p></div></div><div class="wa-b">${bt('pzPausa','Pausar')}</div>`;
const pzCd=()=>pzDe()?`<section class="cd pz"><div data-pz>${pzC()}</div></section>`:'',pzDes=()=>$$('[data-pz]').forEach(e=>{const f=e.contains(document.activeElement);e.innerHTML=pzC();if(f)$('button',e)?.focus({preventScroll:true})});
const pzAviso=()=>pzPara()?`<div class="pz-h" role="status"><span>Secretária pausada</span><button data-a="pzVolta">Voltar a atender</button></div>`:'';
/* Só muda na tela depois que o servidor disse que mudou: "pausada" não pode ser promessa */
async function pzMuda(p){if(pzMuda.vai)return;pzMuda.vai=1;
 try{if(REAL)await NET.chama('iaPausa',{pausa:p});PZ=0;if(REAL)S.zap={...S.zap,pausa:p};else{WA.pausa=p;S.hist.unshift({q:QUEMFAZ(),t:p?'Pausou a secretária':'A secretária voltou a atender',h:'Hoje, '+hh(AG)})}V++;upd();waDes();pzDes();avisa(p?'Secretária pausada':'A secretária voltou a atender')}
 catch(e){avisa(esc(e.message))}finally{pzMuda.vai=0}}
X.pzPausa=()=>{PZ=1;pzDes()};X.pzNao=()=>{PZ=0;pzDes()};X.pzOk=()=>pzMuda(true);X.pzVolta=()=>pzMuda(false);
{const h=T.dhoje;T.dhoje=()=>{const c=pzAviso(),x=h();return c?x.replace(/(<section class="h4-v">)/,(_,a)=>c+a):x}}
{const g=Q.geral;Q.geral=()=>pzAviso()+g()}
