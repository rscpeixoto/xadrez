/* Contas do campeonato online. Tudo sai da lista de jogadores (na ordem do sorteio) e dos resultados:
   qualquer aparelho faz a mesma conta e chega à mesma tabela, mesmo com o organizador desligado. */
(function(G){
/* rodadas de todos contra todos: em cada uma, ninguém joga duas vezes */
function liga(ids,pre){const l=[...ids],o=[];if(l.length%2)l.push(null);const n=l.length;let k=0;for(let r=0;r<n-1;r++){for(let i=0;i<n/2;i++){let a=l[i],b=l[n-1-i];if(a==null||b==null)continue;if((i?i:r)%2)[a,b]=[b,a];o.push({id:pre+k++,w:a,b,rod:r+1})}l.splice(1,0,l.pop())}return o}
const quem=j=>j.r=='1-0'?j.w:j.r=='0-1'?j.b:null,ponto=(j,x)=>j.r=='½'?.5:quem(j)==x?1:0;
/* pontos; depois confronto entre os empatados; vitórias; força de quem foi vencido; ordem do sorteio */
function tabela(ids,jogos){const f=jogos.filter(j=>j.r),t=ids.map((x,i)=>{const m=f.filter(j=>j.w==x||j.b==x);return{x,i,n:m.length,v:m.filter(j=>quem(j)==x).length,e:m.filter(j=>j.r=='½').length,pt:m.reduce((s,j)=>s+ponto(j,x),0)}}),P=Object.fromEntries(t.map(a=>[a.x,a.pt]));
 for(const a of t){const ig=t.filter(b=>b.pt==a.pt).map(b=>b.x);a.d=a.n-a.v-a.e;a.c=f.filter(j=>(j.w==a.x||j.b==a.x)&&ig.includes(j.w)&&ig.includes(j.b)).reduce((s,j)=>s+ponto(j,a.x),0);a.s=f.filter(j=>j.w==a.x||j.b==a.x).reduce((s,j)=>s+ponto(j,a.x)*P[j.w==a.x?j.b:j.w],0)}
 return t.sort((a,b)=>b.pt-a.pt||b.c-a.c||b.v-a.v||b.s-a.s||a.i-b.i)}
/* posições clássicas: os primeiros do sorteio só se cruzam no fim e recebem as folgas */
function cabecas(t){let l=[0];while(l.length<t){const n=l.length*2;l=l.flatMap(x=>[x,n-1-x])}return l}
const cara=s=>{let a=7;for(const c of s)a=(a*31+c.charCodeAt(0))>>>0;return(a>>>3)%2};
/* um confronto: empate leva a novo jogo com cores trocadas; no terceiro, o empate classifica as pretas */
function duelo(id,a,b,res){const c={id,a,b,jogos:[],v:undefined,p:undefined};if(a===null||b===null){c.folga=true;c.v=a===null?b:a;c.p=null;return c}if(a===undefined||b===undefined)return c;
 for(let k=0;k<3;k++){const j={id:id+'_'+k,k};[j.w,j.b]=(k+cara(id+a+b))%2?[b,a]:[a,b];j.r=res(j);c.jogos.push(j);if(!j.r)break;const g=j.r=='½'?(k==2?j.b:null):quem(j);if(g){c.v=g;c.p=g==a?b:a;break}}return c}
function mata(pos,res,rot){const f=[];let l=pos,r=0;while(l.length>1){const q=[];for(let i=0;i<l.length;i+=2){const c=duelo(`m${r}_${i/2}`,l[i],l[i+1],res);if(!r&&rot)c.rot=[rot[i],rot[i+1]];q.push(c)}f.push(q);l=q.map(c=>c.v);r++}
 let ter=null;if(f.length>1){const s=f[f.length-2];if(s.every(c=>!c.folga))ter=duelo('t',s[0].p,s[1].p,res)}return{fases:f,ter,camp:l[0]}}
const nomeFase=(q,tot)=>q==1?'Final':q==2?'Semifinal':q==4?'Quartas de final':q==8?'Oitavas de final':'Fase';
const MINIMO={liga:2,mata:3,grupos:6},MAXP=16,nGrupos=n=>n>=12?4:2;
/* t: {fmt, parts:[{id}], res:{id:{r,w,b}}, dec:{idem}} */
function calcula(t){const ids=t.parts.map(p=>p.id),res=j=>{for(const o of[t.dec,t.res]){const x=o&&o[j.id];if(x&&x.w==j.w&&x.b==j.b&&/^(1-0|0-1|½)$/.test(x.r)){if(o===t.dec)j.dec=true;return x.r}}return null};const o={jogos:[],grupos:[],mata:null,camp:undefined};
 const lig=(l,pre,nome)=>{const js=liga(l,pre).map(j=>({...j,fase:nome?`Chave ${nome}, rodada ${j.rod}`:`Rodada ${j.rod}`}));for(const j of js)j.r=res(j);o.jogos.push(...js);const g={nome,ids:l,jogos:js,tab:tabela(l,js),fim:js.every(j=>j.r)};o.grupos.push(g);return g};
 const eli=(pos,rot)=>{o.mata=mata(pos,res,rot);o.mata.fases.forEach(q=>q.forEach(c=>{c.fase=nomeFase(q.length);for(const j of c.jogos){j.fase=c.fase;j.mata=true;o.jogos.push(j)}}));if(o.mata.ter)for(const j of o.mata.ter.jogos){j.fase='Terceiro lugar';j.mata=true;o.jogos.push(j)}o.camp=o.mata.camp};
 if(t.fmt=='liga'){const g=lig(ids,'l','');if(g.fim)o.camp=g.tab[0].x}
 else if(t.fmt=='mata'){let n=2;while(n<ids.length)n*=2;eli(cabecas(n).map(i=>i<ids.length?ids[i]:null))}
 else{const n=nGrupos(ids.length),L='ABCD';for(let g=0;g<n;g++)lig(ids.filter((_,i)=>i%n==g),`g${g}_`,L[g]);const c=n==2?[[0,0],[1,1],[1,0],[0,1]]:[[0,0],[1,1],[2,0],[3,1],[1,0],[0,1],[3,0],[2,1]];
  eli(c.map(([g,p])=>o.grupos[g].fim?o.grupos[g].tab[p].x:undefined),c.map(([g,p])=>`${p+1}º da chave ${L[g]}`))}
 o.fim=o.camp!==undefined&&o.jogos.every(j=>j.r);return o}
G.Chaves={calcula,liga,tabela,MINIMO,MAXP,nGrupos,nomeFase}})(typeof self!='undefined'?self:globalThis);
