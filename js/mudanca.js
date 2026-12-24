/* A mudança da aranha: cena única, quando a sala recebe o primeiro troféu. Só aí o Zequinha entra na sala. */
const passo_=()=>{nota(70,0,.16,'sine',.5,40);nota(110,.01,.07,'square',.06,60)};
const latidao=()=>{if(!mudo()&&P().cfg.som)[0,.14,.3].forEach((t,i)=>{nota(520-i*40,t,.16,'sawtooth',.2,150);nota(260,t,.14,'square',.08,90)})};
const palcoMudanca=q=>{const teias=teia(0,0,1,1,150)+'|'+teia(400,0,-1,1,128)+'|'+teia(22,330,1,-1,70)+'|'+teia(378,196,-1,-1,58),dentro=s=>s.replace(/<svg[^>]*>|<\/svg>/g,''),po=[0,1,2,3,4].map(i=>`<circle class="po" cx="${i*16-32}" cy="${i%2*-10}" r="${12-i%3*2}" fill="#e9dccb"/>`).join('');
 return salaFundo('A aranha vai embora e o Zequinha entra com o primeiro troféu')+`<g id="mtaca" opacity="0"><svg x="44" y="104" width="80" height="93" viewBox="0 0 120 140">${dentro(taca(q,'m'))}</svg></g>${teias.split('|').map(t=>`<g class="mteia">${t}</g>`).join('')}
 <g id="mpo" opacity="0">${po}</g><g id="msap" opacity="0"><path d="M-12-14h11l3 7q11 1 11 7h-25z" fill="#ff7bac" stroke="#2a1838" stroke-width="3" stroke-linejoin="round"/></g>
 <g id="mara" style="transform:translate(200px,130px)"><path id="mfio" d="M0-400V-30" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><g id="mcorpo">${corpoAranha()}<g id="mmala" opacity="0">${MALA}</g></g></g>
 <g id="mzeca" style="transform:translate(620px,352px)"><g id="mz1"><svg x="-96" y="-294" width="192" height="300" viewBox="-160 -312 320 500" class="zeca">${dentro(zequinha(dentro(taca(q,'n'))))}</svg></g><g id="mz2" opacity="0"><svg x="-96" y="-201" width="192" height="206.400" viewBox="-160 -156 320 344" class="zeca">${dentro(zequinha())}</svg></g></g>
 <text id="mau" x="205" y="120" text-anchor="middle" font-size="86" font-weight="900" fill="#ffe48a" stroke="#2f1c05" stroke-width="9" paint-order="stroke" opacity="0" style="font-family:var(--tit)">AU!</text></svg>`};
let emCena=0;
async function cenaMudanca(p,q,rever){const t=T,eu=++emCena,calmoM=!p.cfg.mov||matchMedia('(prefers-reduced-motion:reduce)').matches;entregando=true;
 app.innerHTML=topo('Sala de troféus','eu')+`<div class="pilha"><div class="cena-t" id="mud">${palcoMudanca(q)}</div><div class="balao sobe" id="fa" role="status"><span></span></div><button class="bt claro larga" id="pula">Pular a cena</button></div>`;
 const fim=()=>{if(emCena!=eu)return;emCena++;entregando=false;cala();if(!rever){p.aranhaFoi=1;salva()}if(vivo(t))mostra()};$('#pula').onclick=fim;
 const ok=()=>{if(!vivo(t)||emCena!=eu)throw'saiu'};
 const m=async(s,fr,ms,o={})=>{ok();const e=typeof s=='string'?$(s):s,a=e.animate(fr,{duration:calmoM?1:ms,easing:'ease-in-out',fill:'forwards',...o,...(calmoM?{iterations:1,delay:0}:{})});await a.finished.catch(()=>{});ok()};
 const pos=(x,y,r=0,sx=1,sy=sx)=>({transform:`translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`}),pausa=async ms=>{await espera(calmoM?ms/3:ms);ok()},tom=n=>{try{som(n)}catch(e){}};
 const fala=async(quem,s)=>{ok();const e=$('#fa');e.querySelector('span').innerHTML=`<b>${quem=='zeca'?'Zequinha':'Aranha'}:</b> ${esc(s)}`;e.classList.toggle('dela',quem!='zeca');const f=quem=='zeca'?$('#mzeca'):$('#mcorpo');f.classList.add('ri');diz_(quem,s);const t0=Date.now();await espera(mudo()||!p.cfg.voz?900+s.length*42:700+s.length*20);while(vivo(t)&&emCena==eu&&falando&&Date.now()-t0<9000)await espera(100);f.classList.remove('ri');ok()};
 const [a1,a2,a3,a4,a5,a6]=C_ARANHA,[z1,z2,z3]=C_ZECA;
 try{
  // ela, dona do pedaço
  $('#mcorpo').animate([{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'}],{duration:1500,iterations:calmoM?1:4,direction:'alternate',easing:'ease-in-out'});await pausa(500);await fala('aranha',a1);
  // passos pesados
  for(let i=0;i<3;i++){if(!mudo()&&p.cfg.som)passo_();$('#mara').animate([pos(200,130),pos(200,112-i*8),pos(200,130)],{duration:calmoM?1:300});await m('#mud .salav',[{transform:'none'},{transform:`translateY(${5+i*2}px)`},{transform:`translateY(-${3+i}px)`},{transform:'none'}],300);await pausa(260)}
  await fala('aranha',a2);
  // entra o Zequinha, correndo com a taça
  tom('cap');await m('#mzeca',[pos(620,352,-8),pos(520,326,6),pos(450,352,-6),pos(380,330,5),pos(296,352,0)],900,{easing:'linear'});$('#mpo').animate([{...pos(330,350,0,.4),opacity:.9},{...pos(360,340,0,1.5),opacity:0}],{duration:600});tom('festa');await fala('zeca',z1);
  // susto: o fio arrebenta e ela cai sentada
  await m('#mara',[pos(200,130),pos(200,96,0,1.35),pos(200,130,0,1)],420);$('#mfio').style.opacity=0;tom('errado');await m('#mara',[pos(200,130),pos(150,302,-160)],420,{easing:'ease-in'});await m('#mara',[pos(150,302,-160,1.2,.7),pos(140,262,-280),pos(112,302,-360,1.15,.8),pos(106,298,-360)],520);await fala('aranha',a3);
  // arruma a mala: as teias e a mosca entram nela
  $('#mmala').animate([{opacity:1,transform:'scale(.1)'},{opacity:1,transform:'scale(1.25)'},{opacity:1,transform:'none'}],{duration:350,fill:'forwards'});tom('toque');$('#mara').animate([pos(106,298),pos(80,298,-7),pos(135,290,7),pos(86,298,-7),pos(128,290,7),pos(106,298)],{duration:calmoM?1:1900});
  const L=$$('.mteia');const recolhe=(async()=>{for(const g of L){tom('toque');await m(g,[{transform:'none',opacity:1},{transform:'translate(150px,330px) scale(.02)',opacity:1}],430,{easing:'ease-in'});g.style.opacity=0}})();recolhe.catch(()=>{});await fala('aranha',a4);await recolhe;
  // a ajuda que ninguém pediu
  await m('#mzeca',[pos(296,352),pos(276,338,-4),pos(258,352,0)],600);await fala('zeca',z2);$('#mara').animate([pos(106,298),pos(98,298,-4),pos(108,298,4),pos(94,298)],{duration:calmoM?1:110,iterations:calmoM?1:16,fill:'forwards'});await fala('aranha',a5);
  // AU!
  const au=async()=>{latidao();$('#mau').animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.15)'},{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.3)'}],{duration:calmoM?500:850});$('#mau').style.transformOrigin='205px 100px';$('#mzeca').animate([pos(258,352),pos(246,352,-6,1.14),pos(258,352)],{duration:calmoM?1:450})};
  au();await pausa(140);await m('#mara',[pos(94,298),pos(118,306,0,1.3,.6),pos(60,240,-200),pos(-170,150,-820)],820,{easing:'ease-in'});$('#mpo').animate([{...pos(100,320,0,.6),opacity:1},{...pos(80,300,0,2.2),opacity:0}],{duration:900});await m('#msap',[{...pos(70,150,0),opacity:1},{...pos(100,60,300),opacity:1},{...pos(128,350,720),opacity:1}],700,{easing:'linear'});tom('move');await pausa(900);
  // volta na ponta dos pés buscar o sapato
  await m('#mara',[pos(-90,298),pos(-20,298,0)],1100);await pausa(250);await m('#mara',[pos(-20,298),pos(18,292,6),pos(50,298,0)],1000);await fala('aranha',a6);await m('#msap',[{...pos(128,350,0),opacity:1},{...pos(92,322,-20),opacity:1}],260);
  au();$('#msap').animate([{...pos(92,322),opacity:1},{...pos(-160,250,-500),opacity:1}],{duration:calmoM?1:520,fill:'forwards',easing:'ease-in'});await m('#mara',[pos(50,298),pos(64,306,0,1.3,.6),pos(-190,220,-720)],560,{easing:'ease-in'});$('#mpo').animate([{...pos(50,325,0,.6),opacity:1},{...pos(30,305,0,2),opacity:0}],{duration:800});await pausa(700);
  // a taça vai para a prateleira
  $('#mz1').style.opacity=0;$('#mz2').style.opacity=1;tom('gema');await m('#mtaca',[{opacity:1,transform:'translate(175px,-46px) scale(1)'},{opacity:1,transform:'translate(80px,-80px)'},{opacity:1,transform:'none'}],700);tom('estrela');festa(true);tom('festa');await fala('zeca',z3);await pausa(900);fim()
 }catch(e){if(emCena==eu){emCena++;entregando=false}if(e!='saiu'){console.error(e);if(vivo(t)){if(!rever){p.aranhaFoi=1;salva()}mostra()}}}}
