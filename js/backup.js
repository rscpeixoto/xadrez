/* Backup: guardar, compartilhar e juntar o progresso de vários aparelhos */
const textoBackup=()=>JSON.stringify({app:'professor-de-xadrez',versao:VERSAO,feito:new Date().toISOString(),...DB});
const marcaBackup=t=>{DB.backup=hoje();salva();aviso(t)};
/* .txt porque vários navegadores não deixam compartilhar .json */
const arqBackup=()=>new File([textoBackup()],`xadrez-backup-${hoje()}.txt`,{type:'text/plain'});
const podeEnviar=f=>{try{return!!navigator.canShare?.({files:[f]})}catch(e){return false}};
function baixa(f){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000)}
async function fazBackup(){const f=arqBackup();/* no iPhone, o ícone da tela inicial não baixa arquivos: a janela do sistema tem "Salvar em Arquivos" */
 if(ehApple()&&podeEnviar(f))try{await navigator.share({files:[f]});return marcaBackup('Backup feito!')}catch(e){if(e.name=='AbortError')return}
 baixa(f);marcaBackup('Backup salvo na pasta Downloads.')}
async function enviaBackup(){const f=arqBackup();if(podeEnviar(f))try{await navigator.share({files:[f],title:'Backup do Professor de Xadrez'});return marcaBackup('Backup compartilhado!')}catch(e){if(e.name=='AbortError')return}
 const r=await janela('<h2>Compartilhar backup</h2><p>Este navegador não abre a janela de compartilhar. Baixe o arquivo e anexe no WhatsApp, no e-mail ou na nuvem.</p>',[['Cancelar',0,'claro'],['Copiar como texto',2,'claro'],['Baixar arquivo',1]]);if(r==1){baixa(f);marcaBackup('Arquivo salvo na pasta Downloads. Agora é só anexar.')}else if(r==2)copia(textoBackup(),'Texto copiado! Cole em uma mensagem ou nota.',true)}

/* junta dois saves do mesmo jogador sem perder conquista de nenhum lado. Pontos e contagens: fica o maior, para não contar duas vezes */
function mescla(a,b){const novo=(b.at||0)>=(a.at||0)?b:a,velho=novo===b?a:b,num=x=>Number(x)||0,r=completa({...velho,...novo,id:a.id});
 r.cfg={...velho.cfg,...novo.cfg};r.aulas={...velho.aulas};for(const k in novo.aulas)r.aulas[k]=Math.max(num(r.aulas[k]),num(novo.aulas[k]));
 r.conq={...a.conq};for(const k in b.conq)if(!r.conq[k]||b.conq[k]<r.conq[k])r.conq[k]=b.conq[k];r.terr=[...new Set([...a.terr,...b.terr])];
 r.dias={...a.dias};for(const d in b.dias){const x={...r.dias[d]},y=b.dias[d];for(const k in y)x[k]=Array.isArray(y[k])?[...new Set([...(x[k]||[]),...y[k]])]:typeof y[k]=='number'?Math.max(num(x[k]),y[k]):y[k];r.dias[d]=x}
 const tm={};for(const x of[...(a.tors||[]),...(b.tors||[])])if(x&&/^T\w{8}$/.test(x.c)&&/^\w{1,20}$/.test(x.i)&&!tm[x.c])tm[x.c]={c:x.c,i:x.i};r.tors=Object.values(tm);
 for(const k of['xp','gemas','bot','copas','semDica','vit','emp','der'])r[k]=Math.max(num(a[k]),num(b[k]));
 const p=num(a.prob.n)>num(b.prob.n)?a.prob:b.prob;r.prob={...p,feitos:[...new Set([...(a.prob.feitos||[]),...(b.prob.feitos||[])])]};for(const k of['ok','seqMax','previ','vidas'])r.prob[k]=Math.max(num(a.prob[k]),num(b.prob[k]));
 if(a.prob.recs||b.prob.recs){r.prob.recs={...a.prob.recs};for(const k in b.prob.recs)r.prob.recs[k]=Math.max(num(r.prob.recs[k]),num(b.prob.recs[k]))}
 const v=new Set;r.partidas=[...a.partidas,...b.partidas].filter(x=>{const k=JSON.stringify(x);return!v.has(k)&&v.add(k)}).sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0).slice(-80);r.at=Math.max(a.at||0,b.at||0);return r}
/* arquivo que veio de fora: só entra o que tem a forma certa */
function leBackup(tx){let c=null,d=null;try{c=JSON.parse(tx.replace(/^\uFEFF/,'').trim());if(!c||!Array.isArray(c.perfis))return null;const ok=x=>x&&/^[\w-]{1,40}$/.test(x.id);d=migra({...c,perfis:c.perfis.filter(ok),copas:(c.copas||[]).filter(ok),cartas:(c.cartas||[]).filter(ok),tors:(c.tors||[]).filter(x=>ok(x)&&/^T\w{8}$/.test(x.cod)&&x.meus&&x.nomes&&x.res)})}catch(e){return null}
 if(!d||!d.perfis.length)return null;for(const p of d.perfis){p.nome=String(p.nome).slice(0,18);for(const k of['xp','gemas','bot','copas','semDica','vit','emp','der','idade'])p[k]=Number(p[k])||0;if(!Array.isArray(p.terr))p.terr=[];if(!Array.isArray(p.partidas))p.partidas=[]}d.feito=typeof c.feito=='string'?c.feito:'';return d}
const semelhante=t=>t.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
async function restaura(){const pr=janela(`<h2>Restaurar backup</h2><p>Escolha o arquivo <b>xadrez-backup</b>. Nada do que já está neste aparelho é apagado: os progressos são somados.</p><input type="file" id="arq" accept=".txt,.json,application/json,text/plain" class="campo fino" aria-label="Arquivo do backup"><textarea class="campo" id="col" aria-label="Texto do backup" placeholder="Ou cole aqui o texto copiado"></textarea>`,[['Cancelar',0,'claro'],['Restaurar',1]]);
 let ler=Promise.resolve('');$('#arq').onchange=e=>{const f=e.target.files[0];ler=f&&f.size<2e7?f.text().catch(()=>''):Promise.resolve('')};const campo=$('#col');if(!await pr)return;const tx=campo.value.trim()||await ler;if(!tx)return aviso('Escolha o arquivo do backup ou cole o texto.');
 const d=leBackup(tx);if(!d)return aviso('Esse conteúdo não é um backup do Professor de Xadrez, ou veio incompleto.');
 const q=d.feito&&!isNaN(new Date(d.feito))?new Date(d.feito).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'';
 if(!await janela(`<h2>É este backup?</h2>${q?`<p>Feito em ${esc(q)}.</p>`:''}<table><tbody>${d.perfis.map(p=>`<tr><td><b>${esc(p.nome)}</b></td><td>${p.xp} pontos</td><td>${estrelas(p)} estrelas</td></tr>`).join('')}</tbody></table>`,[['Cancelar',0,'claro'],['Restaurar',1]]))return;
 try{localStorage.setItem(CHAVE+'.anterior',JSON.stringify(DB))}catch(e){}
 let n=0,ult=null;for(const b of d.perfis){let i=DB.perfis.findIndex(p=>p.id==b.id);
  /* mesmo nome criado separadamente em dois aparelhos: pode ser a mesma pessoa */
  if(i<0){const j=DB.perfis.findIndex(p=>semelhante(p.nome)==semelhante(b.nome)&&!d.perfis.some(x=>x.id==p.id));if(j>=0&&await janela(`<h2>É a mesma pessoa?</h2><p>Já existe <b>${esc(DB.perfis[j].nome)}</b> neste aparelho, com ${DB.perfis[j].xp} pontos. O backup também tem <b>${esc(b.nome)}</b>, com ${b.xp} pontos.</p>`,[['São pessoas diferentes',0,'claro'],['Sim, juntar',1]]))i=j}
  if(i<0){DB.perfis.push(b);ult=b.id}else{const a=DB.perfis[i],m=mescla(a,b);if(a.id!=b.id&&!d.perfis.some(x=>x!==b&&x.id==b.id)){/* os dois aparelhos passam a usar o mesmo código de jogador */for(const c of DB.copas)c.parts?.forEach(x=>{if(x.pid===a.id)x.pid=b.id});for(const c of DB.tors)for(const z in c.meus)if(c.meus[z]==a.id)c.meus[z]=b.id;if(DB.ativo==a.id)DB.ativo=b.id;m.id=b.id}DB.perfis[i]=m;ult=m.id}n++}
 for(const k of['copas','cartas'])for(const x of d[k]){const i=DB[k].findIndex(y=>y.id==x.id);if(i<0)DB[k].push(x);else if((x.at||0)>(DB[k][i].at||0))DB[k][i]=x}
 for(const x of d.tors)if(!DB.tors.some(y=>y.cod==x.cod))DB.tors.push(x);
 N=null;if(!P())DB.ativo=DB.perfis.length==1?ult:null;try{localStorage.setItem(CHAVE,JSON.stringify(DB))}catch(e){aviso('Não consegui salvar neste navegador.');return}som('certo');aviso(n==1?'1 jogador restaurado.':n+' jogadores restaurados.');ir(P()?'eu':'perfis')}

/* os três botões, usados em Eu e na página de backup */
const botoesBackup=()=>`<div class="pilha" style="gap:10px">${(noClaude?[['texto','link','Copiar backup como texto','Cole em uma nota ou mensagem.']]:[['faz','baixar','Fazer backup','Salva um arquivo neste aparelho.'],['envia','compart','Compartilhar backup','WhatsApp, e-mail, Google Drive, iCloud ou outro aparelho.']]).concat([['volta','gira','Restaurar backup','Traz o progresso de um arquivo para cá.']]).map(([k,i,t,d],n)=>`<button class="bt larga bkp ${n?'claro':''}" data-bk="${k}">${ico(i)}<span>${t}<small>${d}</small></span></button>`).join('')}</div><p class="peqtxt">${DB.backup?'Último backup: '+DB.backup.split('-').reverse().join('/')+'.':'Você ainda não fez nenhum backup.'}</p>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-bk]');if(b)({faz:fazBackup,envia:enviaBackup,volta:restaura,texto:()=>copia(textoBackup(),'Texto copiado! Cole em uma mensagem ou nota.',true)})[b.dataset.bk]()});
ROTAS.backup=()=>{app.innerHTML=topo('Backup e aparelhos','eu')+`<div class="pilha">${diz(P().tema,'Aqui você guarda o seu progresso e leva para outro aparelho.')}${painelN()}<section class="painel pilha">${botoesBackup()}</section>
 <section class="painel pilha"><h2>Usar o mesmo progresso em vários aparelhos</h2><p>O arquivo é igual no Android, no iPhone e no computador.</p>${psos([['compart','No aparelho em que você jogou, toque em <b>Compartilhar backup</b> e mande para você mesmo.'],['gira','No outro, salve o arquivo, abra o jogo e toque em <b>Restaurar backup</b>.'],['ok','Jogou nos dois? Pode restaurar mesmo assim. Aulas, estrelas, medalhas e territórios dos dois lados se juntam. Nos pontos, fica o maior.']])}<p class="peqtxt">A cópia não é automática: repita quando trocar de aparelho. O arquivo leva os nomes e o progresso de todos os jogadores daqui, então mande só para quem você confia.</p><div class="linha"><button class="bt claro peq" data-bk="texto">Copiar como texto</button><button class="bt claro peq" data-ir="ajuda">Passo a passo</button></div></section></div>`};
