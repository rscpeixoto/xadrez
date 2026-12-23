/* Dados salvos, sons, voz, festa e utilidades. Os dados ficam só neste aparelho. */
const VERSAO='1.0',CHAVE='profxadrez.dados',DADOS_V=1;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sorteia=a=>a[Math.random()*a.length|0],novoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),espera=ms=>new Promise(r=>setTimeout(r,ms)),lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const hoje=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const noClaude=!!(self.claude&&self.claude.hot)||/claude/.test(location.hostname);
let DB={v:DADOS_V,perfis:[],ativo:null,copas:[],cartas:[]},guardaOk=true;
/* Versões futuras: acrescente aqui um passo por versão, sem apagar campos antigos. */
function migra(d){if(!d||typeof d!='object')return null;d.v=d.v||1;d.perfis=Array.isArray(d.perfis)?d.perfis.filter(x=>x&&x.id&&x.nome).map(completa):[];d.copas=Array.isArray(d.copas)?d.copas:[];d.cartas=Array.isArray(d.cartas)?d.cartas:[];if(!d.perfis.some(p=>p.id==d.ativo))d.ativo=d.perfis[0]?.id||null;return d}
function completa(p){const b={id:'',nome:'',idade:8,gen:'x',cor:'#1f74d6',tema:'dino',layout:'aventura',nivel:0,ini:0,aulas:{},prob:{},xp:0,gemas:0,conq:{},terr:[],dias:{},partidas:[],bot:0,copas:0,semDica:0,vit:0,emp:0,der:0,cfg:{},aberta:null,criado:hoje(),at:0},o={...b,...p};
 o.prob={r:[450,650,900,1200][o.nivel]||450,n:0,ok:0,seq:0,seqMax:0,previ:0,vidas:0,feitos:[],...o.prob};o.cfg={som:true,voz:o.idade<7,ritual:o.idade<13?'guiado':'confirma',rosto:o.idade<13,dicas:3,mov:true,...o.cfg};if(!TEMAS[o.tema])o.tema='dino';if(!/^#[0-9a-f]{6}$/i.test(o.cor))o.cor='#1f74d6';return o}
function le(){try{const t=localStorage.getItem(CHAVE);if(t)DB=migra(JSON.parse(t))||DB}catch(e){guardaOk=false}}
function salva(){if(P())P().at=Date.now();try{localStorage.setItem(CHAVE,JSON.stringify(DB));guardaOk=true}catch(e){if(guardaOk){guardaOk=false;aviso('Não consegui salvar neste navegador. Faça um backup em Eu.')}}}
const P=()=>DB.perfis.find(p=>p.id==DB.ativo);
const G=(t,p=P())=>t.replace(/\{([^{}|]*)\|([^{}|]*)\|([^{}|]*)\}/g,(_,m,f,x)=>p?.gen=='m'?m:p?.gen=='f'?f:x).replace(/\{n\}/g,p?.nome||'craque');
const frase=k=>G(sorteia(FRASES[k]));
const LET_PT={K:'R',Q:'D',R:'T',B:'B',N:'C'},pt=s=>s.replace(/[KQRBN]/g,x=>LET_PT[x]);
/* aparência */
function pinta(tema,cor){const t=TEMAS[tema]||TEMAS.dino,r=document.documentElement.style;for(const k in t.v)r.setProperty('--'+k,t.v[k]);r.setProperty('--tit',`'${t.f}'`);r.setProperty('--cor',cor);r.setProperty('--corT',tintaDe(cor));$('meta[name=theme-color]').content=t.v.fundo}
function vestir(){const p=P();pinta(p?.tema||'dino',p?.cor||'#1f74d6');document.body.classList.toggle('parado',p?!p.cfg.mov:false)}
/* sons sintetizados */
let AC;const nota=(f,t=0,d=.14,tp='triangle',v=.16)=>{try{AC=AC||new(self.AudioContext||webkitAudioContext)();if(AC.state=='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain(),a=AC.currentTime+t;o.type=tp;o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g).connect(AC.destination);o.start(a);o.stop(a+d)}catch(e){}};
const SONS={move:()=>nota(320,0,.07,'sine',.25),cap:()=>{nota(210,0,.1,'square',.1);nota(150,.05,.12,'square',.09)},xeque:()=>{nota(660,0,.1);nota(880,.1,.16)},certo:()=>[523,659,784].forEach((f,i)=>nota(f,i*.08,.2)),errado:()=>{nota(240,0,.16,'sine');nota(190,.12,.22,'sine')},estrela:()=>{nota(988,0,.1);nota(1319,.08,.22)},gema:()=>{nota(1568,0,.12,'sine',.12);nota(2093,.09,.25,'sine',.1)},festa:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>nota(f,i*.11,.26)),triste:()=>[392,349,311].forEach((f,i)=>nota(f,i*.18,.3,'sine')),toque:()=>nota(520,0,.04,'sine',.1)};
const som=n=>{if(!P()||P().cfg.som)SONS[n]()};
function voz(t,forca){if(!('speechSynthesis'in self)||(!forca&&!P()?.cfg.voz))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices();u.lang='pt-BR';u.voice=v.find(x=>/pt[-_]BR/i.test(x.lang))||v.find(x=>/^pt/i.test(x.lang))||null;u.rate=.96;u.pitch=1.08;speechSynthesis.speak(u)}catch(e){}}
const cala=()=>{try{speechSynthesis.cancel()}catch(e){}};
/* mascote falando */
const diz=(m,t,c='',est='')=>`<div class="diz">${mascote(m,est)}<div class="balao ${c}"><span>${esc(t)}</span><button data-fala="${esc(t)}" aria-label="Ouvir">${ico('som')}</button></div></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-fala]');if(b)voz(b.dataset.fala,true)});
/* avisos e janelas */
function aviso(t,ic=''){const d=document.createElement('div');d.className='aviso';d.innerHTML=ic+`<span>${esc(t)}</span>`;$('#avisos').append(d);setTimeout(()=>d.remove(),3600)}
let fechaDlg;function janela(html,bts=[],{fixa}={}){return new Promise(r=>{const d=$('#dlg');if(d.open){d.close();fechaDlg&&fechaDlg(null)}d.innerHTML=`<div class="pilha">${html}<div class="linha">${bts.map((b,i)=>`<button class="bt ${b[2]||''}" data-i="${i}">${b[0]}</button>`).join('')}</div></div>`;
 const fim=v=>{fechaDlg=null;if(d.open)d.close();r(v)};fechaDlg=r;d.onclick=e=>{const b=e.target.closest('[data-i],[data-v]');if(b)fim(b.dataset.v??bts[b.dataset.i][1]);else if(e.target==d&&!fixa)fim(null)};d.oncancel=e=>{e.preventDefault();if(!fixa)fim(null)};d.showModal()})}
/* festa: cada mundo tem o seu confete */
const CONF={dino:['#69bd4f','#ff9f43','#fff6df','#ffcf3f'],espaco:['#ffe08a','#53d8f3','#ff5d73','#fff'],medieval:['#ffd36b','#e4574c','#fff','#7a2e3a'],floresta:['#e4483d','#ffb02e','#eef7ab','#2f7d4a'],mar:['#e6fbff','#ff8fb1','#ffd23f','#5fe0e6'],imperios:['#f2b632','#c8323e','#fff6df','#2f78b7'],classico:['#c9a24b','#fff','#a33b36','#7c8f83']};
function festa(gde){const c=$('#festa'),p=P(),tema=p?.tema||'dino';if(matchMedia('(prefers-reduced-motion:reduce)').matches||(p&&!p.cfg.mov))return;c.hidden=false;c.width=innerWidth;c.height=innerHeight;const x=c.getContext('2d'),cs=[...CONF[tema],p?.cor||'#1f74d6'],n=gde?150:55,q=[];const est=new Path2D('M0-10l2.900 6.200 6.800.8-5 4.700 1.300 6.700L0 5.100l-6 3.300 1.300-6.700-5-4.700 6.800-.8z'),forma={espaco:0,mar:1,floresta:2,dino:3,medieval:4,imperios:5,classico:4}[tema];
 for(let i=0;i<n;i++){const l=i%2;q.push({x:gde?(l?0:c.width):c.width/2+(Math.random()-.5)*120,y:gde?c.height*.75:c.height*.45,vx:gde?(l?1:-1)*(3+Math.random()*11):(Math.random()-.5)*13,vy:-6-Math.random()*(gde?15:9),r:Math.random()*6,vr:(Math.random()-.5)*.3,s:.7+Math.random()*1.100,c:sorteia(cs)})}
 const g=tema=='mar'?.12:.36;let t0=performance.now();(function f(t){x.clearRect(0,0,c.width,c.height);const k=(t-t0)/(gde?3800:2000);for(const a of q){a.vy+=g;a.vx*=.985;a.x+=a.vx;a.y+=a.vy;a.r+=a.vr;x.save();x.globalAlpha=lim(3-k*3,0,1);x.translate(a.x,a.y);x.rotate(a.r);x.scale(a.s,a.s);x.fillStyle=x.strokeStyle=a.c;x.beginPath();
  if(forma==0)x.fill(est);else if(forma==1){x.lineWidth=2.500;x.arc(0,0,8,0,7);x.stroke()}else if(forma==2){x.moveTo(-10,0);x.quadraticCurveTo(0,-10,10,0);x.quadraticCurveTo(0,10,-10,0);x.fill()}else if(forma==3){x.ellipse(0,4,6,5,0,0,7);x.moveTo(-5,-3);x.ellipse(-7,-4,2.500,4,-.5,0,7);x.ellipse(0,-7,2.500,4,0,0,7);x.ellipse(7,-4,2.500,4,.5,0,7);x.fill()}else if(forma==5){x.arc(0,0,8,0,7);x.fill();x.fillStyle='#0003';x.beginPath();x.arc(0,0,4.500,0,7);x.fill()}else x.fillRect(-6,-4,12,8);x.restore()}
  if(k<1)requestAnimationFrame(f);else c.hidden=true})(t0);
 if(gde){$$('.corre').forEach(e=>e.remove());const d=document.createElement('div');d.className='corre';d.innerHTML=mascote(tema);document.body.append(d);setTimeout(()=>d.remove(),3700)}}
/* motor em segundo plano, com reserva na própria página */
let trab,pend={},seqT=0;function ligaMotor(){try{trab=new Worker('js/motor.js');trab.onmessage=e=>{const r=pend[e.data.id];delete pend[e.data.id];r&&r.r(e.data.r)};trab.onerror=e=>{e.preventDefault?.();trab=null;for(const k in pend){const q=pend[k];q.r(Motor[q.f](...q.a))}pend={}}}catch(e){trab=null}}
const motor=(f,...a)=>new Promise(r=>{if(trab){const id=++seqT;pend[id]={r,f,a};trab.postMessage({id,f,a})}else setTimeout(()=>r(Motor[f](...a)),30)});
/* progresso */
const titulo=x=>{let i=0;while(i+1<TITULOS.length&&x>=TITULOS[i+1][0])i++;return{i,n:TITULOS[i][1],de:TITULOS[i][0],ate:TITULOS[i+1]?.[0]||x}};
const dia=()=>{const p=P(),h=hoje();return p.dias[h]||(p.dias[h]={})};
function conta(k,n=1){const d=dia();d[k]=(d[k]||0)+n}
function ganha(xp,gem=0){const p=P(),a=titulo(p.xp).i;p.xp+=xp;p.gemas+=gem;if(gem)som('gema');const b=titulo(p.xp);if(b.i>a){setTimeout(()=>{festa(true);som('festa');aviso('Novo título: '+b.n+'!')},900)}}
const estrelas=p=>Object.values(p.aulas).reduce((a,b)=>a+b,0);
function resumo(p){return{aulas:Object.keys(p.aulas).length,un:u=>UNIDADES.find(x=>x.id==u).aulas.every(a=>p.aulas[a.id]),estrelas:estrelas(p),prob:p.prob.ok,seqMax:p.prob.seqMax,previ:p.prob.previ,vit:p.vit,bot:p.bot,gemas:p.gemas,semDica:p.semDica,terr:p.terr.length,copas:p.copas,dias:Object.keys(p.dias).length}}
function conquistas(){const p=P(),s=resumo(p);let k=0;for(const[id,n,,pc,f]of CONQ)if(!p.conq[id]&&f(s)){p.conq[id]=hoje();p.xp+=25;setTimeout(()=>{aviso('Medalha: '+n,medalha(pc,true));som('estrela');festa()},700+k++*1500)}missoes();salva()}
const POOL=[['aulas','Complete 1 aula',1],['prob','Resolva 5 desafios',5],['prob','Resolva 8 desafios',8],['partidas','Jogue 1 partida até o fim',1],['gemas','Ganhe 4 gemas de pensador',4],['previ','Adivinhe 3 respostas do adversário',3],['treinos','Vença 1 treino especial',1]];
function missoes(){const p=P(),d=dia();let s=0;for(const c of hoje()+p.id)s=(s*31+c.charCodeAt(0))>>>0;const l=[],u=new Set;while(l.length<3){s=(s*1103515245+12345)>>>0;const i=(s>>>8)%POOL.length;if(u.has(POOL[i][0]))continue;if(POOL[i][0]=='aulas'&&AULAS.every(a=>p.aulas[a.id]))continue;u.add(POOL[i][0]);l.push(i)}
 return l.map(i=>{const[k,t,n]=POOL[i],v=Math.min(d[k]||0,n),ok=v>=n;if(ok&&!(d.pagas||[]).includes(i)){d.pagas=[...(d.pagas||[]),i];p.xp+=20;setTimeout(()=>{aviso('Missão cumprida! Mais 20 pontos',est(true));som('estrela')},500)}return{t,n,v,ok}})}
