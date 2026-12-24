/* Ranking de todos os jogadores. Fica público no banco: nome, pontos, partidas, troféus e mascote. Nada mais.
   Cada linha tem uma chave secreta, guardada em lugar que ninguém lê: só quem a criou consegue mudar a própria linha. */
const temRk=()=>!!FB&&!noClaude;
const chaveRk=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');
const marcaRk={};let zRk={},carregou=0,buscando=null;
const masRk=m=>Object.hasOwn(TEMAS,m)?m:'dino';
const linhaRk=p=>({n:String(p.nome).slice(0,18),v:p.vit,e:p.emp,d:p.der,p:rk(p),t:(p.trof||[]).length,m:masRk(p.tema)});
const jogou=p=>p.vit+p.emp+p.der>0||(p.trof||[]).length>0;
const patchRk=o=>pedeN(FB+'/.json?print=silent',{method:'PATCH',body:JSON.stringify(o)});
async function tiraRk(p){if(!temRk()||!p.rk)return;const{i,s}=p.rk;delete marcaRk[i];try{await patchRk({['k/'+i]:null,['kx/'+i]:{s,n:{'.sv':'timestamp'}}});rkCache(l=>delete l[i])}catch(e){}}
async function mandaRk(p){if(!temRk()||!navigator.onLine)return;if(p.cfg.rank===false)return tiraRk(p);if(!jogou(p))return;if(!p.rk){p.rk={i:chaveRk(8),s:chaveRk(16)};/* sem salva(): criar a linha não torna este aparelho o mais recente */try{localStorage.setItem(CHAVE,JSON.stringify(DB))}catch(e){}}const l=linhaRk(p),j=JSON.stringify(l);if(marcaRk[p.rk.i]==j)return;
 try{await patchRk({['k/'+p.rk.i]:{...l,u:{'.sv':'timestamp'}},['kx/'+p.rk.i]:{s:p.rk.s,n:{'.sv':'timestamp'}}});marcaRk[p.rk.i]=j;rkCache(x=>x[p.rk.i]={...l,u:Date.now()})}catch(e){}}
/* espera um instante para juntar mudanças seguidas */
function enviaRk(p,ja){if(!temRk())return;clearTimeout(zRk[p.id]);zRk[p.id]=setTimeout(()=>mandaRk(p),ja?50:1500)}
const enviaTodosRk=()=>{if(temRk())DB.perfis.forEach(p=>enviaRk(p))};addEventListener('online',enviaTodosRk);
/* última lista recebida, para mostrar mesmo sem internet */
const RKC='profxadrez.ranking';let RK=null;const lerRk=()=>{if(!RK)try{RK=JSON.parse(localStorage.getItem(RKC))}catch(e){}return RK||(RK={l:{},em:0})};
function rkCache(f){const r=lerRk();f(r.l);try{localStorage.setItem(RKC,JSON.stringify(r))}catch(e){}}
const boaRk=x=>x&&typeof x.n=='string'&&x.n.trim()&&[x.v,x.e,x.d,x.p,x.t].every(q=>Number.isInteger(q)&&q>=0)&&x.p==PTV*x.v+PTE*x.e;
async function buscaRk(){if(!temRk())return false;if(buscando)return buscando;return buscando=(async()=>{try{const d=await pedeN(FB+'/k.json')||{},l={};for(const i in d)if(/^\w{8,24}$/.test(i)&&boaRk(d[i]))l[i]=d[i];RK={l,em:Date.now()};try{localStorage.setItem(RKC,JSON.stringify(RK))}catch(e){}return true}catch(e){return false}finally{buscando=null}})()}
/* lista pronta: pontos, depois troféus, vitórias e nome. Quem empata em tudo divide a posição. Os daqui entram com o número mais novo */
function listaRk(){const l={...lerRk().l};for(const p of DB.perfis)if(jogou(p)&&p.cfg.rank!==false)l[p.rk?.i||'x'+p.id]={...linhaRk(p),eu:p.id};else if(p.rk)delete l[p.rk.i];const a=Object.values(l).sort((a,b)=>b.p-a.p||b.t-a.t||b.v-a.v||a.n.localeCompare(b.n,'pt'));a.forEach((x,i)=>{const q=a[i-1];x.pos=q&&q.p==x.p&&q.t==x.t&&q.v==x.v?q.pos:i+1});return a}
const linhaT=(x,p)=>`<tr class="${x.eu==p.id?'passa':''}"><td>${x.pos}º</td><td><div class="quem">${mascote(masRk(x.m))}<span>${esc(x.n.slice(0,18))}</span></div></td><td>${x.t}</td><td><b>${x.p}</b></td></tr>`;
const cabRk='<thead><tr><th></th><th>Jogador</th><th>Troféus</th><th>Pontos</th></tr></thead>';
const cartaoRk=()=>{if(!temRk())return'';const l=listaRk(),e=l.find(x=>x.eu==P().id);return`<button class="cartao" data-ir="ranking"><span class="fig" style="color:var(--cor)">${ico('taca','fig')}</span><div><h3>Ranking de todos</h3><span class="peqtxt">${e?`Você está em ${e.pos}º lugar, com ${e.p} pontos.`:'Veja quem tem mais pontos.'}</span></div></button>`};
function resumoRanking(){const p=P(),l=listaRk().slice(0,5);return l.length?`<section class="painel"><h2>Ranking de todos</h2><table class="rkt" id="rk5">${cabRk}<tbody>${l.map(x=>linhaT(x,p)).join('')}</tbody></table>${temRk()?'<button class="bt claro larga" data-ir="ranking" style="margin-top:12px">Ver o ranking completo</button>':''}</section>`:''}
/* atualiza o que estiver na tela quando a lista nova chega */
function atualizaRk(){if(!temRk())return;const t=T;buscaRk().then(ok=>{const e=$('#rk5 tbody');if(ok&&vivo(t)&&e)e.innerHTML=listaRk().slice(0,5).map(x=>linhaT(x,P())).join('')})}
ROTAS.ranking=()=>{const p=P(),t=T;if(!temRk())return ir('trofeus',true);
 const mostraR=(st='')=>{const l=listaRk(),e=l.find(x=>x.eu==p.id),y=scrollY,pd=[1,0,2].map(i=>[l[i],i+1]);
  app.innerHTML=topo('Ranking de todos','inicio')+`<div class="pilha">${l.length>2?`<div class="podio">${pd.map(([x,i])=>`<div class="l${i}">${mascote(masRk(x.m),i==1?'feliz':'')}<b>${esc(x.n.slice(0,18))}</b><div class="bloco">${x.pos}º<small>${x.p} pontos</small></div></div>`).join('')}</div>`:''}
  <section class="painel"><p><b>${e?`${esc(p.nome)}, você está em ${e.pos}º lugar de ${l.length}, com ${e.p} pontos.`:p.cfg.rank===false?'Você escolheu não aparecer no ranking. Dá para mudar em Ajustes.':'Termine uma partida para entrar no ranking!'}</b></p>${l.length?`<table class="rkt">${cabRk}<tbody>${l.map(x=>linhaT(x,p)).join('')}</tbody></table>`:'<p>Ainda não há ninguém aqui. A primeira partida pode ser a sua!</p>'}<p class="peqtxt" style="margin-top:10px">Vitória vale ${PTV}, empate vale ${PTE} e derrota, 0. No empate de pontos, contam os troféus e depois as vitórias.</p></section>
  <p class="sobre peqtxt" role="status">${st||(lerRk().em?'Atualizado em '+new Date(lerRk().em).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})+'.':'')}</p><div class="linha"><button class="bt" id="rkb">Atualizar</button><button class="bt claro" data-ir="trofeus">Sala de troféus</button></div><p class="sobre peqtxt">Todos que usam o jogo veem nome, pontos e troféus. Para não aparecer, vá em Ajustes.</p></div>`;scrollTo(0,y);$('#rkb').onclick=()=>puxa()};
 const puxa=async()=>{mostraR('Buscando a lista mais nova…');await mandaRk(p);const ok=await buscaRk();if(vivo(t))mostraR(ok?'':'Sem conexão agora. Esta é a última lista que recebi.')};puxa()};

/* ---------- atualização do jogo, a pedido ---------- */
async function atualiza(b){b.disabled=true;b.textContent='Procurando…';const volta=x=>{b.disabled=false;b.textContent=x};try{const tx=await(await fetch('sw.js?t='+Date.now(),{cache:'no-store'})).text(),v=tx.match(/VERSAO='xadrez-([\d.]+)'/)?.[1];if(!v)throw 0;if(v==VERSAO){aviso('Você já está na versão mais nova!');return volta('Procurar atualização')}b.textContent='Baixando a versão '+v+'…';
  const r=await navigator.serviceWorker.getRegistration();await r?.update();const fim=Date.now()+40000;while(Date.now()<fim){if((await caches.keys()).includes('xadrez-'+v)&&r?.active&&!r.installing){location.hash='inicio';return location.reload()}if(r&&!r.installing&&!r.waiting&&Date.now()>fim-30000)break;await espera(700)}aviso('A versão nova ainda está chegando aos servidores. Tente de novo em alguns minutos.');volta('Tentar de novo')}catch(e){aviso('Não consegui procurar agora. Confira a internet.');volta('Tentar de novo')}}
