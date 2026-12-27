/* Tabuleiro: peças animadas, toque ou arrastar, setas. Não mostra lances sozinho: só quando pedem. */
class Tab{
 constructor(el,{lado=0,toque=()=>{},rosto}={}){this.el=el;this.toque=toque;this.rosto=rosto??P()?.cfg.rosto;this.p=new Map;this.m={};el.className='tab';el.innerHTML='<div class="casas"></div><div class="pecas"></div><svg class="setas" viewBox="0 0 80 80"></svg>';this.gira(lado);
  /* só um dedo manda por vez: o último que tocou. Os outros são ignorados. */
  let ini=null,arr=null;const limpa=()=>{ini=null;arr=null;this.assenta()};this.solta=limpa;const cs=(e,folga=0)=>{const r=el.getBoundingClientRect(),f=v=>v<0&&v>=-folga?0:v>=8&&v<8+folga?7:Math.floor(v),x=f((e.clientX-r.left)/r.width*8),y=f((e.clientY-r.top)/r.height*8);return x<0||y<0||x>7||y>7?-1:this.lado?y*16+7-x:(7-y)*16+x};
  el.addEventListener('pointerdown',e=>{if(e.button)return;limpa();const s=cs(e);ini={s,x:e.clientX,y:e.clientY,id:e.pointerId};try{el.setPointerCapture(e.pointerId)}catch(_){}});
  el.addEventListener('pointermove',e=>{if(!ini||e.pointerId!==ini.id)return;const q=this.p.get(ini.s);if(!arr){if(!q||q.fixo||Math.hypot(e.clientX-ini.x,e.clientY-ini.y)<9||!this.podeArrastar||!this.podeArrastar(ini.s))return;arr=q.el;if(this.m.sel!=ini.s)this.toque(ini.s);arr=this.p.get(ini.s)?.el;arr?.classList.add('arr')}
   if(arr){const r=el.getBoundingClientRect(),k=r.width/8;arr.style.transform=`translate(${e.clientX-r.left-k/2}px,${e.clientY-r.top-k/2}px)`}});
  const sobe=e=>{if(!ini||e.pointerId!==ini.id)return;const i=ini,s=cs(e,arr?.75:0),perto=Math.hypot(e.clientX-i.x,e.clientY-i.y)<el.clientWidth/8*.45;ini=null;if(arr){arr.classList.remove('arr');const a=arr;arr=null;this.poe(a,i.s);if(e.type=='pointerup'&&s>=0&&s!=i.s)this.toque(s,true)}else if(e.type=='pointerup'&&i.s>=0&&(s==i.s||perto))this.toque(i.s)};
  /* o navegador cria um clique logo depois do toque. O tabuleiro já respondeu: sem isto, esse clique caía na janela que acabou de abrir e a fechava */
  el.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
  el.addEventListener('pointerup',sobe);el.addEventListener('pointercancel',sobe);el.addEventListener('lostpointercapture',e=>{if(ini&&e.pointerId===ini.id)limpa()});el.addEventListener('contextmenu',e=>e.preventDefault());Tab.atual=this;
  el.addEventListener('click',e=>{if(e.detail===0){const b=e.target.closest('[data-s]');b&&this.toque(+b.dataset.s)}})}
 gira(l){this.lado=l;let h='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const s=l?y*16+7-x:(7-y)*16+x,c=s&7,r=s>>4;h+=`<button data-s="${s}" class="${(c+r)%2?'':'e'}" aria-label="${Motor.nome(s)}">${x?'':`<small class="cn">${r+1}</small>`}${y<7?'':`<small class="cl">${'abcdefgh'[c]}</small>`}</button>`}$('.casas',this.el).innerHTML=h;this.c={};$$('.casas button',this.el).forEach(b=>this.c[b.dataset.s]=b);for(const[s,q]of this.p)this.poe(q.el,s);this.setas(this.st||[]);this.marca(this.m)}
 /* devolve toda peça à casa dela */
 assenta(){for(const[s,q]of this.p){q.el.classList.remove('arr');this.poe(q.el,s)}}
 xy(s){const c=s&7,r=s>>4;return this.lado?[7-c,r]:[c,7-r]}
 poe(el,s){const[x,y]=this.xy(s);el.style.transform=`translate(${x*100}%,${y*100}%)`}
 cria(s,cod){const d=document.createElement('div');d.innerHTML=cod=='*'?est(true):svgPeca(' pnbrqk'[cod&7],cod>>3,this.rosto);if(cod=='*')d.className='estr';this.poe(d,s);$('.pecas',this.el).append(d);return{cod,el:d,fixo:cod=='*'}}
 /* leva o desenho até a posição, reaproveitando peças para animar */
 set(pos,extra=[]){const quer=new Map,b=pos.b;for(let s=0;s<120;s++)if(!(s&0x88)&&b[s])quer.set(s,b[s]);for(const s of extra)if(!quer.has(s))quer.set(s,'*');const nova=new Map,sobra=[];for(const[s,q]of this.p)if(quer.get(s)===q.cod)nova.set(s,q);else sobra.push([s,q]);
  for(const[s,c]of quer)if(!nova.has(s)){let i=sobra.findIndex(([,q])=>q.cod===c&&c!='*');if(i>=0){const q=sobra.splice(i,1)[0][1];q.el.classList.add('move');setTimeout(()=>q.el.classList.remove('move'),350);this.poe(q.el,s);nova.set(s,q)}else nova.set(s,this.cria(s,c))}
  for(const[,q]of sobra){q.el.classList.add('sai');setTimeout(()=>q.el.remove(),220)}this.p=nova;for(const[s,q]of nova)if(!q.el.classList.contains('arr'))this.poe(q.el,s);const nm=['','peão','cavalo','bispo','torre','dama','rei'];for(const s in this.c){const x=quer.get(+s);this.c[s].setAttribute('aria-label',Motor.nome(+s)+(x=='*'?', estrela':x?', '+nm[x&7]+(x>>3?' preto':' branco'):''))}}
 /* m: {sel, ult:[..], alvo:[..], perigo:[..], pend:[..]} */
 marca(m){this.m=m;for(const s in this.c){const n=+s,k=this.c[s].classList;k.toggle('sel',m.sel===n);for(const t of['ult','alvo','perigo','pend'])k.toggle(t,!!m[t]?.includes(n));k.toggle('cheio',!!m.alvo?.includes(n)&&this.p.has(n))}for(const[s,q]of this.p)q.el.classList.toggle('viva',m.sel===s)}
 setas(l){this.st=l;$('.setas',this.el).innerHTML=l.map(([u,cor],i)=>{const a=this.xy(Motor.casa(u.slice(0,2))),b=this.xy(Motor.casa(u.slice(2,4)));let x1=a[0]*10+5,y1=a[1]*10+5,x2=b[0]*10+5,y2=b[1]*10+5;const L=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/L,uy=(y2-y1)/L;x1+=ux*2.5;y1+=uy*2.5;x2-=ux*1.5;y2-=uy*1.5;const h=2.700;return`<path pathLength="100" stroke="${cor||'var(--cor)'}" style="animation-delay:${i*.18}s" d="M${x1} ${y1}L${x2} ${y2}M${x2-ux*h-uy*h} ${y2-uy*h+ux*h}L${x2} ${y2}L${x2-ux*h+uy*h} ${y2-uy*h-ux*h}"/>`}).join('')}
 treme(){this.el.classList.remove('treme');void this.el.offsetWidth;this.el.classList.add('treme')}}
/* escolha da promoção */
async function promove(cor){const v=await janela(`<h2>O peão chegou! Vira o quê?</h2><div class="premios">${[5,4,3,2].map(t=>`<button class="redondo" style="width:78px;height:78px;border-radius:20px;background:var(--escura)" data-v="${' pnbrqk'[t]}" aria-label="${NOMEP[t]}"><span style="width:66px">${svgPeca(' pnbrqk'[t],cor,P()?.cfg.rosto)}</span></button>`).join('')}</div>`,[['Voltar',0,'claro']],{fora:false});return v}
/* saiu do aplicativo, recebeu ligação ou girou a tela no meio de um arrasto */
for(const e of['blur','resize','pagehide'])addEventListener(e,()=>Tab.atual?.solta());
document.addEventListener('visibilitychange',()=>Tab.atual?.solta());
