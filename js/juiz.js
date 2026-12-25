/* O juiz do campeonato online: decide quem joga agora, quem espera e quem é avisado.
   Cada aparelho faz a mesma conta com a mesma informação (tabela, resultados e quem está presente), então ninguém precisa comandar.
   Regras: uma pessoa joga um jogo por vez; um aparelho recebe um jogo por vez, mesmo com várias pessoas; quem está fora do jogo não trava os outros. */
const podeSis=()=>typeof Notification!='undefined'&&'serviceWorker'in navigator&&!DEMO,sisLigado=()=>podeSis()&&Notification.permission=='granted'&&!DB.semAviso;
/* 2: com o jogo na tela; 1: saiu há pouco e recebe aviso do sistema; 0: fora */
const nivelD=d=>!d?0:d.k&&Date.now()-d.visto<21000?2:!d.k&&d.nt&&Date.now()-d.visto<180000?1:0;
const meuNivel=()=>!document.hidden?2:sisLigado()?1:0;
function donoT(t,i){if(nvT(t,i))return null;if(meuT(t,i))return t.dev;const d=TL?.t===t?TL.devs:{},p=partT(t,i)?.d,l=Object.keys(d).filter(k=>d[k].a.includes(i)&&nivelD(d[k]));return l.includes(p)||!l.length?p:l.sort()[0]}
const nivelT=(t,i)=>{if(nvT(t,i))return 2;const d=donoT(t,i);return d===t.dev?meuNivel():TL?.t===t?nivelD(TL.devs[d]):0};
/* "Agora não": a pessoa fica 5 minutos sem ser chamada e não trava os outros */
const pausado=L=>!!L&&Date.now()-L.pausa<3e5,pausaT=(t,i)=>{if(nvT(t,i)||TL?.t!==t)return false;const d=donoT(t,i);return d===t.dev?pausado(TL):!!TL.devs[d]?.pu};
const mesaMinha=t=>typeof SL!='undefined'&&SL&&SL.c.tor==t.id&&vivo(SL.t)&&!fimSala(SL.c,lances_(SL.c)||new Motor.Pos)?SL.c:null;
const chaveJ=j=>`${j.id}/${j.w}/${j.b}`;
/* devolve {id: {est:'mesa'|'vez'|'fila'|'falta', n, devs, pq}} */
function juizT(t,o){const D=TL?.t===t?TL.devs:{},sala={};
 for(const k in D)if(nivelD(D[k])){const j=D[k].j;if(j){const s=sala[j.i]=sala[j.i]||{devs:[],n:0};s.devs.push(k);s.n=Math.max(s.n,j.n||0)}}
 const m=mesaMinha(t);if(m){const s=sala[m.jid]=sala[m.jid]||{devs:[],n:0};s.devs.push(t.dev);s.n=Math.max(s.n,m.m.length)}
 const l=o.jogos.map((j,i)=>({j,i})).filter(({j})=>!j.r&&j.w&&j.b&&!(nvT(t,j.w)&&nvT(t,j.b)));
 for(const x of l){const{j}=x;x.s=sala[j.id];x.d=[...new Set([donoT(t,j.w),donoT(t,j.b)].filter(Boolean))];x.falta=[j.w,j.b].filter(i=>!nivelT(t,i)||pausaT(t,i));x.bot=!!(nvT(t,j.w)||nvT(t,j.b));x.g=x.s?0:x.falta.length?4:x.bot?2:1}
 l.sort((a,b)=>a.g-b.g||(b.s?b.s.devs.length-a.s.devs.length||b.s.n-a.s.n:0)||a.i-b.i);
 const quemP={},quemD={},r={};
 for(const x of l){const{j}=x,cp=[j.w,j.b].find(i=>quemP[i]),cd=x.d.find(d=>quemD[d]),n=i=>nomeT(t,i),oc=cp&&quemP[cp],od=cd&&quemD[cd];let est,pq='';
  if(oc){est='fila';pq=`${n(cp)} ${oc.s?'está jogando':'joga antes'} contra ${n(oc.j.w==cp?oc.j.b:oc.j.w)}.`}
  else if(x.g==4){est='falta';const f=x.falta.filter(i=>!nivelT(t,i)),g=x.falta.filter(i=>nivelT(t,i));pq=[f.length>1?`${n(f[0])} e ${n(f[1])} não estão com o jogo aberto.`:f.length?`${n(f[0])} não está com o jogo aberto.`:'',g.length>1?`${n(g[0])} e ${n(g[1])} pediram um tempo.`:g.length?`${n(g[0])} pediu um tempo.`:''].filter(Boolean).join(' ')}
  else if(od){est='fila';const a=[j.w,j.b].find(i=>donoT(t,i)==cd);pq=`O aparelho de ${n(a)} está com o jogo ${n(od.j.w)} x ${n(od.j.b)}.`}
  else{est=x.s?'mesa':'vez';for(const i of[j.w,j.b])if(!nvT(t,i))quemP[i]=x;for(const d of x.d)quemD[d]=x}
  r[j.id]={est,pq,n:x.s?.n||0,devs:x.s?.devs||[],falta:x.falta,ordem:x.i}}
 return r}

/* ---------- avisar quem deve jogar ---------- */
let CH=null;const tituloP=document.title;
async function avisaSis(tit,txt,url){if(!document.hidden||!sisLigado())return;try{const r=await navigator.serviceWorker.ready;await r.showNotification(tit,{body:txt,tag:'xadrez-vez',renotify:true,requireInteraction:true,icon:RAIZ+'icons/icone-192.png',badge:RAIZ+'icons/icone-192.png',vibrate:[250,120,250,120,400],data:{url:location.pathname+'#'+url}})}catch(e){}}
const limpaSis=()=>{if(podeSis())navigator.serviceWorker.getRegistration().then(r=>r?.getNotifications({tag:'xadrez-vez'})).then(l=>l?.forEach(n=>n.close())).catch(()=>{})};
if('serviceWorker'in navigator&&!noClaude)navigator.serviceWorker.addEventListener('message',e=>{if(typeof e.data?.ir=='string'&&/^#[\w-]+$/.test(e.data.ir))ir(e.data.ir.slice(1))});
function fechaCh(){if(!CH)return;clearInterval(CH.bate);clearInterval(CH.pisca);CH.e.remove();document.title=tituloP;CH=null;limpaSis()}
/* faixa no alto de qualquer tela, com som e vibração, repetida até a pessoa responder */
function chamaCh(t,j,espera_){const k=chaveJ(j)+(espera_?'!':'');if(CH?.k===k)return;fechaCh();
 const a=meuT(t,j.w),b=meuT(t,j.b),eu=a?j.w:j.b,el=a?j.b:j.w,dois=a&&b,varios=Object.keys(t.meus).filter(i=>partT(t,i)).length>1;
 const tit=dois?`${nomeT(t,j.w)} x ${nomeT(t,j.b)}: é a vez de vocês!`:`${varios?nomeT(t,eu)+', é':'É'} a sua vez de jogar!`,txt=dois?'O jogo é neste aparelho.':espera_?`${nomeT(t,el)} já está na mesa esperando.`:`Seu jogo é contra ${nomeT(t,el)}.`;
 const e=document.createElement('div');e.id='chama';e.setAttribute('role','alertdialog');e.setAttribute('aria-label',tit);e.innerHTML=`${mascote(partT(t,eu)?.m||'dino','feliz')}<div><b>${esc(tit)}</b><span>${esc(txt)}</span></div><div class="linha"><button class="bt" id="chv">Ir para a mesa</button><button class="bt claro peq" id="chn">Agora não</button></div>`;document.body.append(e);
 let n=0;const toca=()=>{if(++n>8)return clearInterval(CH?.bate);if(!mudo()){som('sino');try{navigator.vibrate?.([200,100,200])}catch(x){}}if(n<3&&!document.hidden)setTimeout(()=>{if(CH?.k===k&&!(typeof J!='undefined'&&J&&!J.fim&&/^#partida/.test(location.hash)))voz('É a sua vez de jogar!')},1300);avisaSis('♟️ '+tit,txt,'torneio-'+t.id)};
 CH={k,e,j,t,bate:setInterval(toca,15000),pisca:setInterval(()=>document.title=document.title==tituloP?'🔔 '+tit:tituloP,1100)};toca();
 $('#chv').onclick=async()=>{const x=contaT(t).jogos.find(y=>y.id==j.id);if(antesSair&&!await antesSair())return;antesSair=null;fechaCh();const d=$('#dlg');if(d.open){d.close();fechaDlg&&fechaDlg(null)}abreJogoT(t,x)};
 $('#chn').onclick=()=>{fechaCh();if(TL?.t===t){TL.pausa=Date.now();mandaT(true);if(vivo(TL.tela))TL.ui?.('gente')}aviso('Tudo bem! Volto a chamar em 5 minutos, ou quando você tocar em Estou pronto, em Copas.')}}
let vzT=0;const verificaT=(t,ms=1300)=>{clearTimeout(vzT);vzT=setTimeout(()=>{if(TL?.t!==t)return;if(!t.doc?.ini)return;const L=TL,o=contaT(t);if(o.fim){if(CH?.t===t)fechaCh();return}
 const q=juizT(t,o),na=mesaMinha(t);if(L.pausa&&!pausado(L)){L.pausa=0;L.av={};mandaT(true)}const l=pausado(L)?[]:pendT(t,o).filter(j=>q[j.id]&&(q[j.id].est=='vez'||q[j.id].est=='mesa')).sort((a,b)=>(q[b.id].est=='mesa')-(q[a.id].est=='mesa'));
 if(CH?.t===t&&(na?.jid==CH.j.id||!l.some(j=>j.id==CH.j.id)))fechaCh();if(na){L.av[na.jid]=1;L.hora[na.jid]=Date.now();return}
 /* chamado que ficou mais de 20 segundos fora da vez volta a ser avisado quando a vez voltar */
 for(const i in L.av)if(l.some(j=>j.id==i))delete L.fora[i];else if(!L.fora[i])L.fora[i]=Date.now();else if(Date.now()-L.fora[i]>20000){delete L.av[i];delete L.fora[i]}
 /* saiu da mesa e continua na vez: chama de novo depois de 1 minuto */
 if(!CH)for(const j of l)if(L.av[j.id]&&Date.now()-(L.hora[j.id]||0)>(self.VOLTA_JUIZ||60000))delete L.av[j.id];
 for(const j of l){const es=q[j.id].est=='mesa'&&q[j.id].devs.some(d=>d!=t.dev),n=es?2:1;if((L.av[j.id]||0)>=n)continue;if(CH&&!es)break;L.av[j.id]=n;L.hora[j.id]=Date.now();chamaCh(t,j,es);break}},ms)};
addEventListener('hashchange',()=>setTimeout(()=>{if(TL){mandaT(true);verificaT(TL.t,500)}},250));
document.addEventListener('visibilitychange',()=>{if(!document.hidden){limpaSis();if(TL)verificaT(TL.t,1800)}});
/* campeonato em andamento que importa: o mais recente que ainda não terminou */
const atualT=()=>{const l=DB.tors.filter(t=>Date.now()-t.at<12096e5).sort((a,b)=>b.at-a.at);return l.find(t=>!(t.doc?.ini&&contaT(t).fim))||null};

/* ---------- ligar os avisos do aparelho ---------- */
function cartaoAviso(){const p=podeSis()?Notification.permission:'',ap=ehApple()&&!ehApp();
 const h=sisLigado()?'<b>Avisos ligados neste aparelho.</b><p class="peqtxt">Se você trocar de aplicativo, eu mando um aviso na hora do seu jogo. Não feche o jogo: fechado, ele não consegue avisar.</p><button class="bt claro peq" data-av="teste">Testar o aviso</button>'
  :p=='default'||p=='granted'?'<b>Quer que eu chame você na hora do jogo?</b><p class="peqtxt">Com os avisos ligados, dá para trocar de aplicativo enquanto espera. Só não feche o jogo: fechado, ele não consegue avisar.</p><button class="bt" data-av="liga">Ligar avisos</button>'
  :p=='denied'?'<b>Os avisos estão bloqueados neste aparelho.</b><p class="peqtxt">Para liberar, abra as configurações do navegador, procure Notificações e permita este site. Enquanto isso, deixe o jogo aberto na tela: eu chamo com som.</p>'
  :ap?'<b>Deixe o jogo aberto na tela.</b><p class="peqtxt">Eu chamo com som na hora do seu jogo. No iPhone e no iPad, os avisos do sistema só funcionam no jogo aberto pelo ícone da tela inicial.</p><button class="bt claro peq" data-ir="ajuda">Como criar o ícone</button>'
  :'<b>Deixe o jogo aberto na tela.</b><p class="peqtxt">Eu chamo com som na hora do seu jogo. Este navegador não permite avisos do sistema.</p>';
 return`<section class="painel pilha">${h}</section>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-av]');if(!b)return;if(b.dataset.av=='liga'){DB.semAviso=0;let r='denied';try{r=await Notification.requestPermission()}catch(x){}salva();if(r=='granted'){som('sino');aviso('Avisos ligados!')}else aviso('Os avisos não foram permitidos. Eu chamo com som enquanto o jogo estiver aberto.');mandaT(true);TL&&vivo(TL.tela)&&TL.ui?.('tudo')}
 else{som('sino');try{navigator.vibrate?.([200,100,200])}catch(x){}try{const r=await navigator.serviceWorker.ready;await r.showNotification('♟️ É assim que eu aviso!',{body:'Na hora do seu jogo, toque no aviso para ir à mesa.',tag:'xadrez-teste',icon:RAIZ+'icons/icone-192.png',data:{url:location.pathname+location.hash}})}catch(x){aviso('Não consegui mostrar o aviso. Confira as notificações nas configurações do aparelho.')}}});
/* quem está com o jogo fechado só pode ser chamado por fora */
const chamaZap=(t,i,j)=>`https://wa.me/?text=${encodeURIComponent(`♟️ ${nomeT(t,i)}, é a sua vez no campeonato "${t.doc.nome}"! O jogo é ${nomeT(t,j.w)} x ${nomeT(t,j.b)}. Abra aqui: ${location.origin+location.pathname}#t=${t.cod}`)}`;
const botaoZap=(t,j,l)=>l.filter(i=>!meuT(t,i)&&!nvT(t,i)).map(i=>`<a class="bt claro peq" target="_blank" rel="noopener" href="${chamaZap(t,i,j)}">Chamar ${esc(nomeT(t,i))} no WhatsApp</a>`).join('');

/* ---------- outra pessoa no mesmo aparelho ---------- */
async function maisUm(){const bs=Object.keys(BICHOS).filter(temBicho).slice(0,16),m0=sorteia(bs);const pr=janela(`<h2>Quem mais vai jogar neste aparelho?</h2><p class="peqtxt">Vocês dividem o aparelho: eu aviso de quem é a vez. A pessoa também ganha um perfil aqui, com pontos e troféus próprios.</p><label>Nome<input class="campo fino" id="mn" maxlength="18" autocomplete="off"></label><label>Idade<select class="campo fino" id="mi">${Array.from({length:15},(_,i)=>i+4).map(i=>`<option value="${i}"${i==18?' selected':''}>${i==18?'18 ou mais':i}</option>`).join('')}</select></label>`,[['Cancelar',0,'claro'],['Adicionar',1]]),n=$('#mn'),i=$('#mi');n.focus();if(!await pr)return null;const nome=n.value.trim();if(!nome){aviso('Escreva o nome da pessoa.');return null}
 const v=DB.perfis.find(p=>semelhante(p.nome)==semelhante(nome));if(v)return v;const p=completa({id:novoId(),nome,idade:+i.value,layout:+i.value<13?'aventura':'direto',bicho:m0,cor:P()?.cor||'#1f74d6',tema:P()?.tema||'dino'});DB.perfis.push(p);salva();return p}
