/* Partida do aplicativo */
le();ligaMotor();if('speechSynthesis'in self)speechSynthesis.getVoices();
trofeusAntigos();if(P())conta('v');mostra();if(P())sincroniza(P());setTimeout(enviaTodosRk,2500);
/* campeonato em andamento: liga em segundo plano para avisar quando houver jogo */
if(P()&&!noClaude&&!TL){const t=[...DB.tors].sort((a,b)=>b.at-a.at)[0];if(t&&Date.now()-t.at<12096e5&&!(t.doc?.ini&&contaT(t).fim))ligaT(t)}
try{navigator.storage?.persist?.()}catch(e){}
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)&&!noClaude){const tinha=!!navigator.serviceWorker.controller;navigator.serviceWorker.register(RAIZ+'sw.js').then(r=>{const v=()=>{if(!document.hidden&&navigator.onLine)r?.update().catch(()=>{})};document.addEventListener('visibilitychange',v);addEventListener('online',v);setInterval(v,18e5)}).catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!tinha)return;novaVersao=true;if(naHome())location.reload();else aviso('Nova versão pronta! Ela entra quando você voltar ao Início.')})}
