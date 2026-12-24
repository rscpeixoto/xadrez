/* Apagar um jogador deste aparelho, com volta atrás enquanto o jogo estiver aberto.
   O que precisa sair da internet (ranking e save) fica anotado em DB.pend e é repetido até dar certo. */
let APAG=null,escolheApaga=false;
const pendA=()=>{const x=DB.pend=DB.pend&&typeof DB.pend=='object'?DB.pend:{};x.rk=Array.isArray(x.rk)?x.rk:[];x.n=Array.isArray(x.n)?x.n:[];return x};
const gravaA=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(DB))}catch(e){}};
let limpandoA=null;
function limpaA(){if(!DB.pend||!navigator.onLine)return Promise.resolve();return limpandoA=limpandoA||(async()=>{const x=pendA();
 if(temRk())for(const k of[...x.rk])try{await patchRk({['k/'+k.i]:null,['kx/'+k.i]:{s:k.s,n:{'.sv':'timestamp'}}});delete marcaRk[k.i];x.rk=x.rk.filter(y=>y!==k);rkCache(l=>delete l[k.i])}catch(e){}
 if(temNuvem())for(const c of[...x.n])try{await pedeN((await chaveN(c)).u+'.json?print=silent',{method:'DELETE'});x.n=x.n.filter(y=>y!=c)}catch(e){}
 gravaA()})().finally(()=>limpandoA=null)}
addEventListener('online',()=>limpaA());setTimeout(()=>limpaA(),4000);

const abertosA=p=>DB.tors.filter(t=>t.doc&&Object.keys(t.meus).some(i=>t.meus[i]==p.id&&partT(t,i))&&!(t.doc.ini&&contaT(t).fim));
/* pergunta, explica o que se perde e apaga. Devolve true quando apagou */
async function apagaJogador(p){if(!p)return false;const nv=!!p.nuvem?.cod&&temNuvem(),tn=(p.trof||[]).length,ab=abertosA(p),and=ab.filter(t=>t.doc.ini);
 const r=await janela(`<div class="pilha centro">${mascote(bi(p),'pensa')}<h2>Apagar ${esc(p.nome)}?</h2><p>Saem deste aparelho as estrelas, as medalhas, as partidas${tn?`, ${tn==1?'o troféu':`os ${tn} troféus`}`:''} e ${pontosT(rk(p))} de ${esc(p.nome)}. Os outros jogadores não mudam.</p>${nv?`<p class="peqtxt"><b>Este jogador tem save online.</b> Se apagar só daqui, ele volta com o código <b>${codN(p.nuvem.cod)}</b>. Se apagar também da internet, ele sai do ranking e o código deixa de valer. Se ele estiver em outro aparelho, apague lá também.</p>`:temRk()&&p.rk?'<p class="peqtxt">O nome também sai do ranking de todos.</p>':''}${and.length?`<p class="peqtxt"><b>Atenção:</b> ${esc(p.nome)} está no campeonato ${esc(and[0].doc.nome)}, que ainda não terminou. O organizador vai precisar marcar os jogos que faltam.</p>`:''}<p class="peqtxt">Se mudar de ideia, toque em Desfazer antes de fechar o jogo.</p></div>`,[['Não apagar',0],...(nv?[['Apagar só deste aparelho',1,'claro'],['Apagar também da internet',2,'claro']]:[[`Apagar ${esc(p.nome)}`,2,'claro']])]);
 if(!r||!DB.perfis.includes(p))return false;
 clearTimeout(zRk[p.id]);const v=APAG={p,i:DB.perfis.indexOf(p),ativo:DB.ativo==p.id,tudo:r==2,tors:[]};
 for(const t of ab)if(!t.doc.ini)for(const i in t.meus)if(t.meus[i]==p.id){v.tors.push({t,i,parte:partT(t,i)});delete t.meus[i];if(ehOrg(t)){t.doc.parts=t.doc.parts.filter(x=>x.id!=i);t.doc.v++}if(TL?.t===t)mandaT()}
 DB.perfis=DB.perfis.filter(x=>x!==p);if(v.ativo){DB.ativo=null;J=null}
 if(r==2){const x=pendA();if(p.rk)x.rk.push({i:p.rk.i,s:p.rk.s});if(p.nuvem?.cod)x.n.push(p.nuvem.cod)}
 salva();som('toque');
 /* se o save estava subindo agora, espera terminar para ele não voltar depois de apagado */
 for(let k=0;k<40&&emCurso[p.id];k++)await espera(100);if(APAG===v)limpaA();return true}
async function desfazA(){const v=APAG;if(!v)return;APAG=null;const{p}=v;if(DB.pend){const x=pendA();x.rk=x.rk.filter(k=>k.i!=p.rk?.i);x.n=x.n.filter(c=>c!=p.nuvem?.cod)}
 if(!DB.perfis.some(q=>q.id==p.id)){DB.perfis.splice(Math.min(v.i,DB.perfis.length),0,p);if(v.ativo&&!DB.ativo)DB.ativo=p.id}
 for(const{t,i,parte}of v.tors){if(!DB.tors.includes(t)||t.doc?.ini)continue;t.meus[i]=p.id;if(ehOrg(t)&&!partT(t,i)&&t.doc.parts.length<Chaves.MAXP){t.doc.parts.push(parte);t.doc.v++}if(TL?.t===t)mandaT()}
 salva();som('certo');aviso(p.nome+' voltou!');escolheApaga=false;telaPerfis();await limpandoA;if(v.tudo){if(p.rk)delete marcaRk[p.rk.i];delete marcaN[p.id];enviaRk(p,true);sincroniza(p,true)}}
const faixaA=()=>APAG&&!DB.perfis.some(p=>p.id==APAG.p.id)?`<div class="painel centro" role="status"><p>${esc(APAG.p.nome)} saiu deste aparelho.</p><button class="bt claro" id="desf">Desfazer</button></div>`:'';
