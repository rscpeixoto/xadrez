/* Demonstração (endereço com ?demo): jogadores e troféus de mentira, em separado do progresso de verdade. Recomeça a cada abertura. */
const COPASD=[['Copa das Férias','mata',['Bia','Caio','Duda']],['Torneio dos Dinossauros','grupos',['Bia','Caio','Duda','Nina','Tom','Lara','Gael']],['Copa de Natal','pontos',['Caio']],['Desafio dos Reis','grupos',['Bia','Caio','Duda','Nina','Tom']],['Copa Relâmpago','mata',['Duda','Tom','Nina']]];let iDemo=0;
const trofD=(dias,nv)=>{const[nome,fmt,adv]=COPASD[iDemo%COPASD.length];return{id:'demo'+iDemo++,nome,fmt,adv,em:Date.now()-dias*864e5,...(nv?{nv:1}:{})}};
function dadosDemo(){iDemo=0;const j=(id,nome,tema,vit,emp,der)=>({id,nome,idade:18,tema,layout:'direto',vit,emp,der,xp:40*vit});const v=j('d1','Visitante','dino',14,3,5);v.trof=[trofD(40),trofD(21),trofD(9),trofD(0,1)];v.copas=4;return{v:DADOS_V,ativo:'d1',perfis:[v,j('d2','Bia','mar',12,4,6),j('d3','Caio','espaco',9,2,8),j('d4','Duda','floresta',5,5,7)],copas:[],cartas:[],tors:[]}}
const painelDemo=n=>`<section class="painel"><div class="linha"><button class="bt" id="dnovo">Entregar um troféu</button><button class="bt claro" id="dtroca">${n?'Ver a sala vazia':'Ver a sala cheia'}</button></div></section>`;
let guardaD=null;
function ligaDemo(){const p=P();$('#dnovo').onclick=()=>{const q=trofD(0,1);p.trof.push(q);entrega(p,q)};$('#dtroca').onclick=()=>{if(p.trof.length){guardaD=p.trof;p.trof=[]}else p.trof=guardaD||[trofD(3)];mostra()}}
if(DEMO){if(!location.hash)history.replaceState(null,'',location.search+'#trofeus');
 const f=document.createElement('div');f.className='faixa-demo';f.innerHTML='<span>Demonstração</span><button>Voltar ao meu jogo</button>';f.lastChild.onclick=()=>{location.href='./'};document.body.prepend(f);
 /* o toque em "Começar" também libera o som, que os navegadores bloqueiam até a primeira ação */
 addEventListener('load',()=>{entregando=true;janela('<h2>Demonstração</h2><p>Veja o Zequinha entregar troféus e conheça a sala. Os jogadores e as taças são de mentira, e o seu progresso não muda.</p>',[['Começar',1]],{fixa:true}).then(()=>{entregando=false;pendente()})})}
