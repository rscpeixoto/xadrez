/* Sons, músicas originais e vozes. Tudo é gerado na hora pelo navegador, sem arquivos. */
let AC,gFx,gMus;
function audio(){if(AC)return AC;try{AC=new(self.AudioContext||webkitAudioContext)();gFx=AC.createGain();gMus=AC.createGain();gMus.gain.value=0;const c=AC.createDynamicsCompressor();gFx.connect(c);gMus.connect(c);c.connect(AC.destination)}catch(e){AC=null}return AC}
const nota=(f,t=0,d=.14,tp='triangle',v=.16,f2=0,g=gFx)=>{if(!audio())return;try{g=g||gFx;const o=AC.createOscillator(),n=AC.createGain(),a=AC.currentTime+t;o.type=tp;o.frequency.setValueAtTime(f,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+d);n.gain.setValueAtTime(.0001,a);n.gain.exponentialRampToValueAtTime(v,a+.012);n.gain.exponentialRampToValueAtTime(.0005,a+d);o.connect(n).connect(g);o.start(a);o.stop(a+d+.03)}catch(e){}};
const SONS={move:()=>nota(320,0,.07,'sine',.25),cap:()=>{nota(210,0,.1,'square',.1);nota(150,.05,.12,'square',.09)},xeque:()=>{nota(660,0,.1);nota(880,.1,.16)},certo:()=>[523,659,784].forEach((f,i)=>nota(f,i*.08,.2)),errado:()=>{nota(240,0,.16,'sine');nota(190,.12,.22,'sine')},estrela:()=>{nota(988,0,.1);nota(1319,.08,.22)},gema:()=>{nota(1568,0,.12,'sine',.12);nota(2093,.09,.25,'sine',.1)},festa:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>nota(f,i*.11,.26)),triste:()=>[392,349,311].forEach((f,i)=>nota(f,i*.18,.3,'sine')),sino:()=>[784,1047,1319,1047,1319,1568].forEach((f,i)=>nota(f,i*.16,.42,'triangle',.4)),toque:()=>nota(520,0,.04,'sine',.1)};
const mudo=()=>!!DB.mudo;
const som=n=>{if(!mudo()&&(!P()||P().cfg.som))SONS[n]()};
/* o jeitinho de cada mascote: um som curto antes de falar */
const BICHO={dino:()=>{nota(150,0,.28,'sawtooth',.07,95);nota(190,.05,.24,'square',.03,110)},espaco:()=>{nota(880,0,.06,'square',.04);nota(1320,.08,.06,'square',.04);nota(990,.16,.09,'square',.04)},medieval:()=>{nota(300,0,.16,'sawtooth',.05,520);nota(520,.15,.18,'sawtooth',.05,240)},floresta:()=>{nota(420,0,.18,'sine',.12,380);nota(420,.26,.32,'sine',.12,350)},mar:()=>[0,.09,.17].forEach((t,i)=>nota(380+i*140,t,.09,'sine',.11,760+i*160)),imperios:()=>{nota(260,0,.4,'sawtooth',.06,620)},classico:()=>{for(let i=0;i<5;i++)nota(720-i*70,i*.06,.07,'triangle',.09,620-i*60)},sombra:()=>nota(120,0,.5,'sawtooth',.06,70),tuba:()=>{nota(90,0,.16,'sawtooth',.1,110);nota(95,.24,.16,'sawtooth',.1,120);nota(420,.45,.05,'square',.07,180)},titi:()=>{nota(170,0,.34,'sawtooth',.08,90);nota(230,.06,.26,'square',.03,120)},fafa:()=>{nota(420,0,.36,'sawtooth',.05,760);nota(640,.02,.32,'triangle',.05,980)},chico:()=>[0,.1,.2,.3].forEach((t,i)=>nota(i%2?760:520,t,.09,'triangle',.12,i%2?520:820)),queijinho:()=>[0,.09].forEach(t=>nota(2100,t,.07,'sine',.08,2700)),palito:()=>{nota(300,0,.05,'square',.05);nota(600,.07,.05,'square',.05);nota(450,.14,.1,'square',.05,900)},caca:()=>{nota(520,0,.1,'sawtooth',.06,620);nota(620,.11,.09,'sawtooth',.06,700);nota(700,.21,.13,'sawtooth',.07,980);nota(980,.35,.34,'sawtooth',.07,480)},tuca:()=>[0,.13,.26].forEach(t=>nota(640,t,.09,'square',.05,420)),lola:()=>{nota(900,0,.14,'sawtooth',.06,1350);nota(1300,.16,.2,'sawtooth',.06,760)},zeca:()=>[0,.17].forEach(t=>{nota(620,t,.1,'sawtooth',.1,250);nota(980,t,.06,'square',.04,420)})};
const bicho=m=>{if(!mudo()&&(!P()||P().cfg.som))(BICHO[m]||BICHO.classico)()};

/* ---------- vozes ---------- */
const JEITO={dino:[1.35,1],espaco:[.75,1.02],medieval:[.9,1],floresta:[1.15,.92],mar:[1.5,1.03],imperios:[.7,.92],classico:[.95,.94],sombra:[.5,.88],aranha:[1.6,1.05],zeca:[1.7,1.08],tuba:[.9,1],titi:[1.4,1.03],fafa:[1.2,.93],chico:[1.5,1.08],queijinho:[1.9,1.12],palito:[1.35,1.05],caca:[1.15,1.06],tuca:[1.55,1],lola:[1.8,1.12]};
const NOME_SAN={R:'rei',D:'dama',T:'torre',B:'bispo',C:'cavalo'};
/* transforma "Cxe5+" em "cavalo captura em e5, xeque" */
const falado=t=>t.replace(/\bO-O-O\b/g,'roque grande').replace(/\bO-O\b/g,'roque pequeno').replace(/\b([RDTBC])([a-h]?[1-8]?)(x?)([a-h][1-8])(\+|#)?/g,(_,p,o,x,c,f)=>`${NOME_SAN[p]} ${x?'captura em ':''}${c}${f=='#'?', xeque-mate':f=='+'?', xeque':''}`).replace(/\b([a-h])x([a-h][1-8])(=([DTBC]))?(\+|#)?/g,(_,a,c,q,n,f)=>`peão captura em ${c}${n?' e vira '+NOME_SAN[n]:''}${f=='#'?', xeque-mate':f=='+'?', xeque':''}`).replace(/\b([a-h][1-8])=([DTBC])/g,(_,c,n)=>`${c} e vira ${NOME_SAN[n]}`).replace(/([a-h][1-8])\+/g,'$1, xeque').replace(/([a-h][1-8])#/g,'$1, xeque-mate');
let falando=null,espFala=null,solto=false,tocando=[],gVoz;
/* vozes gravadas: [quem grava, pequeno ajuste de tom] para cada mascote */
const DUBLA={dino:['dora',1.06],mar:['dora',1.03],floresta:['dora',1],espaco:['alex',1.04],medieval:['alex',1],imperios:['alex',.94],classico:['alex',.97],sombra:['alex',.9],aranha:['dora',1.16],zeca:['zequinha',1],...Object.fromEntries(['tuba','titi','fafa','chico','queijinho','palito','caca','tuca','lola'].map(b=>[b,[b,1]]))},PASTA=RAIZ+'vozes/1/';
const clipes=new Map;
function clipe(v,k){const u=PASTA+v+'/'+k+'.mp3';if(!clipes.has(u)){if(clipes.size>120)clipes.delete(clipes.keys().next().value);const q=fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((r,j)=>AC.decodeAudioData(b,r,j)));q.catch(()=>clipes.delete(u));clipes.set(u,q)}return clipes.get(u)}
const natural=()=>!noClaude&&(!P()||P().cfg.tipo!='aparelho');
/* deixa prontas as falas que vêm a seguir, para responder na hora */
function prepara(ts,m){if(!natural()||mudo()||!audio()||(P()&&!P().cfg.voz))return;const v=(DUBLA[m||bi(P())]||DUBLA.dino)[0];for(const t of ts)for(const k of(t&&roteiro(t,m))||[])clipe(v,k).catch(()=>{})}
async function dubla(ks,m,tok){const[v,tom]=DUBLA[m]||DUBLA.dino,bs=await Promise.all(ks.map(k=>clipe(v,k)));if(falando!==tok)return;if(!gVoz){gVoz=AC.createGain();gVoz.gain.value=1.5;gVoz.connect(AC.destination)}let t=AC.currentTime+.04;for(const b of bs){const s=AC.createBufferSource();s.buffer=b;s.playbackRate.value=tom;s.connect(gVoz);s.start(t);tocando.push(s);t+=b.duration/tom+.1}tok.fim=setTimeout(()=>{if(falando===tok){falando=null;tocando=[];volMus()}},(t-AC.currentTime)*1000)}
const paraVoz=()=>{for(const s of tocando)try{s.stop()}catch(e){}tocando=[];try{speechSynthesis.cancel()}catch(e){}};
function voz(t,forca,m){if(mudo()||(!forca&&P()&&!P().cfg.voz))return;if(!solto){espFala=[t,forca,m];return}m=m||(P()?bi(P()):'dino');paraVoz();const tok={};falando=tok;volMus();
 const ks=natural()&&audio()?roteiro(t,m):null;if(ks&&!ks.length){falando=null;volMus();return}if(ks)dubla(ks,m,tok).catch(()=>{if(falando===tok)doAparelho(t,m,tok)});else doAparelho(t,m,tok)}
/* reserva: a melhor voz em português que o aparelho tiver, com entonação por frase */
const notaVoz=v=>(/pt[-_]BR/i.test(v.lang)?50:/^pt/i.test(v.lang)?20:-99)+(/natural|neural|premium|enhanced|aprimorad|online/i.test(v.name)?30:0)+(/google|luciana|francisca/i.test(v.name)?10:0)-(/eloquence|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name)?25:0);
function doAparelho(t,m,tok){const fim=()=>{if(falando===tok){falando=null;volMus()}};if(!('speechSynthesis'in self))return fim();try{const v=speechSynthesis.getVoices().map(x=>[notaVoz(x),x]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0])[0]?.[1],j=JEITO[m]||[1,1],l=frasesDe(falado(t));setTimeout(()=>{if(falando!==tok)return;l.forEach((f,i)=>{const u=new SpeechSynthesisUtterance(f),e=/!$/.test(f)?[1.1,1.04]:/\?$/.test(f)?[1.07,.98]:[1,.97];u.lang='pt-BR';if(v)u.voice=v;u.pitch=lim((1+(j[0]-1)*.5)*e[0],.5,1.6);u.rate=j[1]*e[1];if(i==l.length-1)u.onend=u.onerror=fim;tok['u'+i]=u;speechSynthesis.speak(u)})},70);setTimeout(fim,2500+t.length*110)}catch(e){fim()}}
const cala=()=>{falando=null;espFala=null;paraVoz();volMus()};
/* guarda todas as falas da voz atual no aparelho */
async function baixaVozes(ao){const eu_=bi(P()),v=(DUBLA[eu_]||DUBLA.dino)[0],l=[...VOZES].filter(k=>v=='dora'||!VOZES_DE.aranha.has(k)).map(k=>v+'/'+k).concat((VOZES_IN[eu_]||[]).map(k=>v+'/'+k),[...VOZES_DE.zeca].map(k=>'zequinha/'+k),[...VOZES_DE.aranha].map(k=>'dora/'+k));l.splice(0,l.length,...new Set(l));let i=0,ok=0;const um=async()=>{while(i<l.length){const k=l[i++];try{const r=await fetch(PASTA+k+'.mp3');if(r.ok){await r.arrayBuffer();ok++}}catch(e){}ao(ok,l.length)}};await Promise.all([um(),um(),um(),um()]);return ok==l.length}
/* celulares só liberam som depois do primeiro toque na tela */
function solta(){if(audio()&&AC.state!='running')AC.resume?.().catch?.(()=>{});if(!solto){solto=true;if('speechSynthesis'in self&&!mudo())try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}if(espFala){const f=espFala;espFala=null;setTimeout(()=>{if(!falando)voz(...f)},350)}}musica()}
for(const e of['pointerup','keydown','touchend'])addEventListener(e,solta,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cala();AC?.suspend?.()}else if(solto){AC?.resume?.();musica()}});

/* ---------- músicas: uma melodia original por mundo ----------
   mel: compassos com uma nota por tempo (0-9,a-e = graus da escala, - segura, . pausa) · ac: grau do acorde de cada compasso */
const MUS={
 dino:{b:108,r:60,e:[0,2,4,5,7,9,11],ac:[0,3,4,0,5,3,4,0],mel:['0.2.4.2.','3.5.7-5.','4.6.8.6.','7.4.2---','9.7.5.4.','5.3.5.7.','6.4.6.8.','7---0---'],t:'triangle',bx:'sine',arp:0,bat:1},
 espaco:{b:76,r:57,e:[0,2,3,5,7,9,10],ac:[0,5,3,4,0,5,6,0],mel:['4---7---','9---7-5-','7---5---','4-------','2---4---','5---7-9-','8---6---','7-------'],t:'sine',bx:'triangle',arp:2,bat:0},
 medieval:{b:112,r:62,e:[0,2,3,5,7,9,10],ac:[0,6,0,4,0,6,4,0],mel:['4-4567','6-5432','4-3210','1-----','4-4567','8-6765','4-5321','0-----'],t:'square',bx:'triangle',arp:0,bat:2},
 floresta:{b:88,r:67,e:[0,2,4,5,7,9,11],ac:[0,5,3,4,0,5,3,0],mel:['4--2--0-','5--4--2-','3-5-7-5-','4-------','7--4--2-','9--7--5-','5-4-3-1-','0-------'],t:'sine',bx:'sine',arp:1,bat:0},
 mar:{b:92,r:53,e:[0,2,4,5,7,9,11],ac:[0,3,0,4,5,3,4,0],mel:['7-4-2-','9-7-5-','4---7-','8-----','9-b-9-','7-5-3-','4-6-8-','7-----'],t:'sine',bx:'triangle',arp:1,bat:0},
 imperios:{b:96,r:52,e:[0,1,4,5,7,8,10],ac:[0,0,1,0,3,1,6,0],mel:['4-5-4321','2--1--0-','1-2-3-5-','4-------','7-8-7654','5--4--2-','6-5-3-1-','0-------'],t:'triangle',bx:'sine',arp:0,bat:3},
 classico:{b:80,r:63,e:[0,2,4,5,7,9,11],ac:[0,5,1,4,0,3,4,0],mel:['2-4-7-6-','5---4---','3-5-8-7-','6-------','7-9-b-9-','a---7-5-','6-4-3-1-','0-------'],t:'triangle',bx:'sine',arp:2,bat:0}};
let mT=null,mId='',mPos=0,mProx=0,mVolta=0;
const volMus=()=>{if(!AC||!gMus)return;const p=P(),c=p?p.cfg.musica:'baixa',v=mudo()||!c?0:(c=='alta'?1.7:.85)*(falando?.3:1)*(document.body.classList.contains('foco')&&p?.7:1);gMus.gain.cancelScheduledValues(AC.currentTime);gMus.gain.setTargetAtTime(v,AC.currentTime,.12)};
const quer=()=>solto&&!document.hidden&&!mudo()&&(!P()||!!P().cfg.musica);
function musica(){volMus();if(!quer()){clearInterval(mT);mT=null;return}const id=document.documentElement.dataset.mundo||'dino';if(id!=mId){mId=id;mPos=0;mVolta=0;mProx=0}if(!mT&&audio()){mProx=0;mT=setInterval(toca,120)}}
function toca(){if(!quer()){clearInterval(mT);mT=null;return}if(AC.state!='running')return;const m=MUS[mId],pas=30/m.b;if(mProx<AC.currentTime)mProx=AC.currentTime+.08;
 while(mProx<AC.currentTime+.5){const n=m.mel[0].length,c=Math.floor(mPos/n)%8,i=mPos%n,t=mProx-AC.currentTime,hz=(g,o=0)=>440*2**((m.r+o*12+12*Math.floor(g/7)+m.e[((g%7)+7)%7]-69)/12),N=(f,d,tp,v,f2)=>nota(f,t,d,tp,v,f2,gMus);const ac=m.ac[c],passo=mVolta%4;
  /* melodia descansa em uma de cada quatro voltas, para não cansar */
  if(passo!=2){const l=m.mel[c],x=l[i];if(x!='-'&&x!='.'){let d=1;while(l[i+d]=='-')d++;N(hz(parseInt(x,16),passo==3?1:0),pas*d*.95+.12,m.t,m.t=='square'?.035:.1)}}
  if(i==0)N(hz(ac,-2),pas*n*.8,m.bx,.13);if(i==n/2)N(hz(ac+(n==6?4:4),-2),pas*n*.35,m.bx,.08);
  if(m.arp&&i%(m.arp==1?2:1)==0)N(hz(ac+[0,2,4,7,4,2,4,2][i%8]),pas*1.6,'sine',.032);else if(!m.arp&&i%2==1)for(const k of[2,4])N(hz(ac+k,-1),pas*.6,'triangle',.028);
  if(m.bat==1){if(i%4==0)N(120,.12,'sine',.12,60);if(i%4==2||i==7)N(230,.06,'sine',.06,170)}if(m.bat==2&&(i==0||i==3||i==4))N(i?180:110,.09,'sine',.09,70);if(m.bat==3){if(i==0||i==3)N(95,.16,'sine',.14,55);if(i==2||i==5||i==6)N(300,.05,'triangle',.05,240)}
  mProx+=pas;if(++mPos>=n*8){mPos=0;mVolta++}}}
function trocaSom(){DB.mudo=!DB.mudo;if(DB.mudo)cala();else{solta();SONS.estrela()}musica();try{localStorage.setItem(CHAVE,JSON.stringify(DB))}catch(e){}$$('[data-som]').forEach(b=>b.outerHTML=btSom());aviso(DB.mudo?'Silencioso ligado: sem música, vozes e efeitos.':'Som ligado!')}
const btSom=()=>`<button class="redondo" data-som aria-pressed="${mudo()}" aria-label="${mudo()?'Ligar o som':'Deixar no silencioso'}">${ico(mudo()?'mudo':'som')}</button>`;
document.addEventListener('click',e=>{if(e.target.closest('[data-som]'))trocaSom()});
