/* Partida do aplicativo */
le();ligaMotor();if('speechSynthesis'in self)speechSynthesis.getVoices();
if(P())conta('v');mostra();
try{navigator.storage?.persist?.()}catch(e){}
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)&&!noClaude){const tinha=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').then(r=>{const v=()=>{if(!document.hidden&&navigator.onLine)r.update().catch(()=>{})};document.addEventListener('visibilitychange',v);addEventListener('online',v);setInterval(v,18e5)}).catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!tinha)return;novaVersao=true;if(naHome())location.reload();else aviso('Nova versão pronta! Ela entra quando você voltar ao Início.')})}
