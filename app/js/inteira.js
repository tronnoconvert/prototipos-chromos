'use strict';
/* TELA INTEIRA: abre como aplicativo no celular. Entra depois de zoom.js e antes de palco.js.
   Só liga na página que tem <link rel="manifest">. No computador e dentro de outra página, não faz nada.
   Android: entra em tela cheia no primeiro toque e oferece instalar. iPhone e iPad: o navegador só abre sem barra pela tela de início, então mostra como colocar. */
{const ap=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,dentro=/Instagram|FBAN|FBAV/.test(navigator.userAgent),safari=/Safari\//.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA\/|DuckDuckGo/.test(navigator.userAgent)&&!dentro,
 app=()=>matchMedia('(display-mode:standalone)').matches||matchMedia('(display-mode:fullscreen)').matches&&!document.fullscreenElement||navigator.standalone===true,
 liga=!!document.querySelector('link[rel=manifest]')&&matchMedia('(pointer:coarse)').matches&&self===top,K='inst-nao';let pede=null,arm=true,fora=false,barra;
 const guarda=v=>{try{localStorage.setItem(K,v)}catch{}},adiou=()=>{try{return Date.now()-(+localStorage.getItem(K)||0)<7*864e5}catch{return false}};
 /* Primeiro toque: tela cheia. Se a pessoa sair por vontade própria, respeita */
 if(liga&&!ap&&document.fullscreenEnabled){
  document.addEventListener('click',e=>{if(!arm||app()||document.fullscreenElement||e.target.closest('input,select,textarea,a[href]'))return;arm=false;document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{})},true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)fora=!!document.fullscreenElement;else if(fora&&!document.fullscreenElement){arm=true;fora=false}});
 }
 const tira=()=>{if(barra)barra.hidden=true};
 const mostra=()=>{if(!liga||app()||adiou()||!(ap||pede))return;if(!barra){barra=document.createElement('div');barra.id='inst';barra.setAttribute('role','region');barra.setAttribute('aria-label','Usar como aplicativo');barra.innerHTML=`<span>Use em tela cheia, como aplicativo</span><button class="bt" data-a="instala">${ap?'Ver como':'Instalar'}</button><button class="x" data-a="instNao" aria-label="Agora não">${I('x')}</button>`;document.getElementById('fone').append(barra)}barra.hidden=false};
 X.instNao=()=>{guarda(Date.now());tira()};
 X.instala=async()=>{tira();if(pede){const p=pede;pede=null;p.prompt();const r=await p.userChoice.catch(()=>0);if(r?.outcome!='accepted')guarda(Date.now());return}
  const s=(d,t)=>`<li><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${t}</span></li>`;
  folha(()=>`<h2>Use como aplicativo</h2><p class="sub" style="padding:0;margin-top:6px">Um ícone d${FICHA.da.slice(1)} na sua tela, que abre sem a barra do navegador.</p><ol class="in-p">${safari?'':s('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.500l-2 5-5 2 2-5z"/>','Copie o link e abra no navegador <b>Safari</b>')}${s('<path d="M12 3v12M8 6.500L12 3l4 3.500M7 10H5v11h14V10h-2"/>','Pelo navegador <b>Safari</b>, toque em <b>Compartilhar</b>. Se não aparecer, toque antes nos três pontos')}${s('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>','Escolha <b>Adicionar à Tela de Início</b>')}${s('<path d="M5 12.500l4.500 4.500L19 7.500"/>','Toque em <b>Adicionar</b> e abra pelo ícone')}</ol>${safari?'<button class="bt lum" style="width:100%" data-a="fechaFolha">Entendi</button>':bt('instCopia','Copiar o link','pri')}`)};
 X.instCopia=async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0]);avisa('Link copiado. Abra o Safari e cole')}catch{avisa('Não deu para copiar. Copie o endereço lá em cima')}};
 addEventListener('beforeinstallprompt',e=>{if(!liga)return;e.preventDefault();pede=e;if(viu)mostra()});addEventListener('appinstalled',()=>{pede=null;tira()});
 /* O convite só aparece depois que a pessoa já usou um pouco, nunca por cima de uma folha aberta */
 let n=0,viu=false;if(liga)document.addEventListener('click',()=>{if(viu||++n<3)return;setTimeout(()=>{if(viu||A.folha||!$('#cheia').hidden||A.vista!='fone')return;viu=true;mostra()},700)});
}
/* Painel, agenda da semana: no celular abre no dia de hoje */
{const d=pDes;let ant='';pDes=function(e){d(e);const k=P.s+P.v+P.d;if(P.s=='agenda'&&P.v=='semana'&&(e||k!=ant)){const h=$('#p-ct .sm .hoje'),r=h?.closest('.rol');if(r&&!$('#p-ct [data-foco]'))r.scrollLeft=h.offsetLeft-46}ant=k}}
