/* Partida do aplicativo */
le();ligaMotor();if('speechSynthesis'in self)speechSynthesis.getVoices();
if(P())conta('v');mostra();
addEventListener('hashchange',()=>{if(sessionCarta&&P()&&/^#?(inicio)?$/.test(location.hash)){const t=sessionCarta;sessionCarta=null;recebeCarta(t)}});
try{navigator.storage?.persist?.()}catch(e){}
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)&&!noClaude){const tinha=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(tinha)aviso('Nova versão pronta. Ela abre na próxima vez.')})}
