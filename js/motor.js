/* Motor de xadrez do Professor de Xadrez: regras completas + busca. Funciona na página e em Worker. */
(function(G){'use strict';
const WP=1,WN=2,WB=3,WR=4,WQ=5,WK=6,LET=' pnbrqk',N=[-33,-31,-18,-14,14,18,31,33],B=[-17,-15,15,17],R=[-16,-1,1,16],K=[-17,-16,-15,-1,1,15,16,17];
const VAL=[0,100,320,330,500,900,0];
const nome=s=>'abcdefgh'[s&7]+((s>>4)+1), casa=n=>(n.charCodeAt(0)-97)|((+n[1]-1)<<4);
let seed=1070372;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0};
const ZL=[],ZH=[];for(let i=0;i<16;i++){ZL.push(new Int32Array(128).map(rnd));ZH.push(new Int32Array(128).map(rnd))}
const ZS=[rnd(),rnd()],ZC=[new Int32Array(16).map(rnd),new Int32Array(16).map(rnd)],ZE=[new Int32Array(8).map(rnd),new Int32Array(8).map(rnd)];
// tabelas posicionais (linha 8 primeiro)
const T=s=>s.trim().split(/\s+/).map(Number);
const PST=[null,
T(`0 0 0 0 0 0 0 0 60 60 60 60 60 60 60 60 14 16 24 34 34 24 16 14 6 8 12 27 27 12 8 6 0 0 4 24 24 0 0 0 4 -2 -6 4 4 -8 -2 4 4 8 8 -20 -20 10 8 4 0 0 0 0 0 0 0 0`),
T(`-50 -40 -30 -30 -30 -30 -40 -50 -40 -20 0 0 0 0 -20 -40 -30 0 10 15 15 10 0 -30 -30 5 15 20 20 15 5 -30 -30 0 15 20 20 15 0 -30 -30 5 12 15 15 12 5 -30 -40 -20 0 5 5 0 -20 -40 -50 -35 -30 -30 -30 -30 -35 -50`),
T(`-20 -10 -10 -10 -10 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 10 10 5 0 -10 -10 5 5 10 10 5 5 -10 -10 0 12 10 10 12 0 -10 -10 10 10 10 10 10 10 -10 -10 6 0 2 2 0 6 -10 -20 -10 -12 -10 -10 -12 -10 -20`),
T(`0 0 0 0 0 0 0 0 8 12 12 12 12 12 12 8 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 0 0 2 6 6 4 0 0`),
T(`-20 -10 -10 -5 -5 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 5 5 5 0 -10 -5 0 5 5 5 5 0 -5 -5 0 5 5 5 5 0 -5 -10 0 5 5 5 5 0 -10 -10 0 0 2 2 0 0 -10 -20 -10 -10 -4 -5 -10 -10 -20`),
T(`-30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -20 -30 -30 -40 -40 -30 -30 -20 -10 -20 -20 -20 -20 -20 -20 -10 14 14 -6 -10 -10 -6 14 14 18 28 10 0 0 6 30 18`)];
const KE=T(`-50 -40 -30 -20 -20 -30 -40 -50 -30 -20 -10 0 0 -10 -20 -30 -30 -10 20 30 30 20 -10 -30 -30 -10 30 40 40 30 -10 -30 -30 -10 30 40 40 30 -10 -30 -30 -10 20 30 30 20 -10 -30 -30 -30 0 0 0 0 -30 -30 -50 -30 -30 -30 -30 -30 -30 -50`);
const PASS=[0,8,14,26,46,80,130,0];
const INICIO='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const CM=new Uint8Array(128).fill(15);CM[0]=13;CM[7]=14;CM[4]=12;CM[112]=7;CM[119]=11;CM[116]=3;
const F_EP=1,F_DB=2,F_RO=3;
const de=m=>m&127,para=m=>(m>>7)&127,prom=m=>(m>>14)&7,flag=m=>(m>>17)&3;
class Pos{
  constructor(f){this.b=new Uint8Array(128);this.carrega(f||INICIO)}
  carrega(f){const p=f.trim().split(/\s+/),b=this.b;b.fill(0);this.k=[-1,-1];let r=7,c=0;
    for(const x of p[0]){if(x=='/'){r--;c=0}else if(x>'0'&&x<'9')c+=+x;else{const l=x.toLowerCase(),t=LET.indexOf(l),s=r*16+c;b[s]=t|(x==l?8:0);if(t==6)this.k[x==l?1:0]=s;c++}}
    this.l=p[1]=='b'?1:0;this.c=0;for(const x of p[2]||'')this.c|={K:1,Q:2,k:4,q:8}[x]||0;
    this.ep=p[3]&&p[3]!='-'?casa(p[3]):-1;this.h=+p[4]||0;this.n=+p[5]||1;this.u=[];this.hash();this.hist=[this.zl+'|'+this.zh];return this}
  hash(){let a=0,b=0;for(let s=0;s<128;s++)if(!(s&0x88)&&this.b[s]){a^=ZL[this.b[s]][s];b^=ZH[this.b[s]][s]}if(this.l){a^=ZS[0];b^=ZS[1]}a^=ZC[0][this.c];b^=ZC[1][this.c];if(this.ep>=0){a^=ZE[0][this.ep&7];b^=ZE[1][this.ep&7]}this.zl=a;this.zh=b}
  fen(){let o='';for(let r=7;r>=0;r--){let v=0;for(let c=0;c<8;c++){const p=this.b[r*16+c];if(!p)v++;else{if(v)o+=v;v=0;const l=LET[p&7];o+=p&8?l:l.toUpperCase()}}if(v)o+=v;if(r)o+='/'}
    let c='';if(this.c&1)c+='K';if(this.c&2)c+='Q';if(this.c&4)c+='k';if(this.c&8)c+='q';return`${o} ${this.l?'b':'w'} ${c||'-'} ${this.ep>=0?nome(this.ep):'-'} ${this.h} ${this.n}`}
  atacada(s,por){const b=this.b,o=por?8:0;let t;
    t=por?s+15:s-15;if(!(t&0x88)&&b[t]==(WP|o))return true;t=por?s+17:s-17;if(!(t&0x88)&&b[t]==(WP|o))return true;
    for(const d of N){t=s+d;if(!(t&0x88)&&b[t]==(WN|o))return true}
    for(const d of K){t=s+d;if(!(t&0x88)&&b[t]==(WK|o))return true}
    for(const d of B){t=s+d;while(!(t&0x88)){const p=b[t];if(p){if(p==(WB|o)||p==(WQ|o))return true;break}t+=d}}
    for(const d of R){t=s+d;while(!(t&0x88)){const p=b[t];if(p){if(p==(WR|o)||p==(WQ|o))return true;break}t+=d}}
    return false}
  xeque(l=this.l){return this.k[l]>=0&&this.atacada(this.k[l],l^1)}
  gera(cap){const b=this.b,l=this.l,o=l?8:0,out=[];
    for(let s=0;s<120;s++){if(s&0x88){s+=7;continue}const p=b[s];if(!p||(p&8)!=o)continue;const t=p&7;
      if(t==1){const d=l?-16:16,ult=l?0:7,ini=l?6:1;let q=s+d;
        const ad=(q,f)=>{if((q>>4)==ult)for(const x of[5,2,4,3])out.push(s|q<<7|x<<14);else out.push(s|q<<7|(f||0)<<17)};
        if(!(q&0x88)&&!b[q]){if(!cap||(q>>4)==ult)ad(q);if(!cap&&(s>>4)==ini&&!b[q+d])out.push(s|(q+d)<<7|F_DB<<17)}
        for(const e of[d-1,d+1]){q=s+e;if(q&0x88)continue;if(b[q]){if((b[q]&8)!=o)ad(q)}else if(q==this.ep)out.push(s|q<<7|F_EP<<17)}
      }else if(t==2||t==6){for(const d of t==2?N:K){const q=s+d;if(q&0x88)continue;if(b[q]?(b[q]&8)!=o:!cap)out.push(s|q<<7)}
        if(t==6&&!cap&&(this.c&(l?12:3))&&!this.atacada(s,l^1)){
          if(this.c&(l?4:1)&&!b[s+1]&&!b[s+2]&&!this.atacada(s+1,l^1)&&!this.atacada(s+2,l^1))out.push(s|(s+2)<<7|F_RO<<17);
          if(this.c&(l?8:2)&&!b[s-1]&&!b[s-2]&&!b[s-3]&&!this.atacada(s-1,l^1)&&!this.atacada(s-2,l^1))out.push(s|(s-2)<<7|F_RO<<17)}
      }else for(const d of t==3?B:t==4?R:K){let q=s+d;while(!(q&0x88)){if(b[q]){if((b[q]&8)!=o)out.push(s|q<<7);break}if(!cap)out.push(s|q<<7);q+=d}}}
    return out}
  faz(m){const b=this.b,s=m&127,q=(m>>7)&127,pr=(m>>14)&7,f=(m>>17)&3,l=this.l,p=b[s];let c=b[q],cs=q;
    if(f==F_EP){cs=l?q+16:q-16;c=b[cs]}
    this.u.push([m,c,this.c,this.ep,this.h,this.zl,this.zh]);
    let a=this.zl,z=this.zh;a^=ZL[p][s];z^=ZH[p][s];b[s]=0;if(c){a^=ZL[c][cs];z^=ZH[c][cs];b[cs]=0;if((c&7)==6)this.k[l^1]=-1}
    const np=pr?pr|(p&8):p;b[q]=np;a^=ZL[np][q];z^=ZH[np][q];
    if((p&7)==6){this.k[l]=q;if(f==F_RO){const rs=q>s?q+1:q-2,rq=q>s?q-1:q+1,r=b[rs];b[rs]=0;b[rq]=r;a^=ZL[r][rs]^ZL[r][rq];z^=ZH[r][rs]^ZH[r][rq]}}
    a^=ZC[0][this.c];z^=ZC[1][this.c];this.c&=CM[s]&CM[q];a^=ZC[0][this.c];z^=ZC[1][this.c];
    if(this.ep>=0){a^=ZE[0][this.ep&7];z^=ZE[1][this.ep&7]}this.ep=-1;
    if(f==F_DB){const e=l?q+16:q-16,ini=(l?WP:WP|8);if((!((q+1)&0x88)&&b[q+1]==ini)||(!((q-1)&0x88)&&b[q-1]==ini)){this.ep=e;a^=ZE[0][e&7];z^=ZE[1][e&7]}}
    this.h=c||(p&7)==1?0:this.h+1;if(l)this.n++;this.l^=1;this.zl=a^ZS[0];this.zh=z^ZS[1]}
  volta(){const[m,c,cr,ep,h,zl,zh]=this.u.pop(),b=this.b,s=m&127,q=(m>>7)&127,f=(m>>17)&3;this.l^=1;const l=this.l;if(l)this.n--;
    let p=b[q];if((m>>14)&7)p=WP|(p&8);b[q]=0;b[s]=p;if(c)b[f==F_EP?(l?q+16:q-16):q]=c;if(c&&(c&7)==6)this.k[l^1]=q;
    if((p&7)==6){this.k[l]=s;if(f==F_RO){const rs=q>s?q+1:q-2,rq=q>s?q-1:q+1;b[rs]=b[rq];b[rq]=0}}
    this.c=cr;this.ep=ep;this.h=h;this.zl=zl;this.zh=zh}
  legais(cap){const l=this.l;return this.gera(cap).filter(m=>{this.faz(m);const ok=!this.xeque(l);this.volta();return ok})}
  acha(u){return this.legais().find(m=>uci(m)==u||(u.length==4&&uci(m)==u+'q'))||0}
  /* joga de verdade (com histórico para repetição) */
  joga(u){const m=typeof u=='string'?this.acha(u):u;if(!m)return null;const r={san:this.san(m),uci:uci(m),de:nome(de(m)),para:nome(para(m)),cap:!!(this.b[para(m)]||flag(m)==F_EP),roque:flag(m)==F_RO,prom:prom(m),ep:flag(m)==F_EP,tomou:flag(m)==F_EP?1:this.b[para(m)]&7,peca:this.b[de(m)]&7,cor:this.l};
    this.faz(m);this.hist.push(this.zl+'|'+this.zh);r.xeque=this.xeque();return r}
  desfaz(){if(this.u.length){this.volta();this.hist.pop()}}
  san(m){const s=de(m),q=para(m),t=this.b[s]&7,f=flag(m);let o;
    if(f==F_RO)o=q>s?'O-O':'O-O-O';else{const cap=this.b[q]||f==F_EP;if(t==1)o=(cap?nome(s)[0]+'x':'')+nome(q)+(prom(m)?'='+LET[prom(m)].toUpperCase():'');
      else{const ot=this.legais().filter(x=>x!=m&&para(x)==q&&(this.b[de(x)]&7)==t);let d='';if(ot.length){if(!ot.some(x=>(de(x)&7)==(s&7)))d=nome(s)[0];else if(!ot.some(x=>(de(x)>>4)==(s>>4)))d=nome(s)[1];else d=nome(s)}
        o=LET[t].toUpperCase()+d+(cap?'x':'')+nome(q)}}
    this.faz(m);if(this.xeque())o+=this.legais().length?'+':'#';this.volta();return o}
  /* '' | mate | afogado | material | 50 | repeticao */
  fim(){if(!this.legais().length)return this.xeque()?'mate':'afogado';if(this.h>=100)return'50';
    const h=this.hist,a=h[h.length-1];let n=0;for(const x of h)if(x==a)n++;if(n>=3)return'repeticao';
    const c=[];for(let s=0;s<128;s++)if(!(s&0x88)&&this.b[s]&&(this.b[s]&7)!=6)c.push([this.b[s]&7,((s>>4)+(s&7))&1]);
    if(this.k[0]>=0&&this.k[1]>=0){if(!c.length||(c.length==1&&(c[0][0]==2||c[0][0]==3)))return'material';if(c.every(x=>x[0]==3)&&c.every(x=>x[1]==c[0][1]))return'material'}
    return''}
  /* avaliação do ponto de vista de quem joga */
  aval(){const b=this.b;let mg=0,eg=0,fase=0;const bi=[0,0],pc=[new Uint8Array(8),new Uint8Array(8)];
    for(let s=0;s<120;s++){if(s&0x88){s+=7;continue}if((b[s]&7)==1)pc[b[s]>>3][s&7]++}
    let mat=[0,0];
    for(let s=0;s<120;s++){if(s&0x88){s+=7;continue}const p=b[s];if(!p)continue;const t=p&7,n=p>>3,r=s>>4,c=s&7,i=(n?r:7-r)*8+c;let x=VAL[t]+PST[t][i],y=x;mat[n]+=VAL[t];
      if(t==6){y=KE[i]}else if(t==1){y=VAL[1]+10;if(pc[n][c]>1){x-=8;y-=14}if(!(c&&pc[n][c-1])&&!(c<7&&pc[n][c+1])){x-=9;y-=9}
        let ok=true;const d=n?-16:16;for(let q=s+d;!(q&0x88)&&ok;q+=d)for(const e of[-1,0,1])if(!((q+e)&0x88)&&b[q+e]==(n?1:9))ok=false;
        if(ok){const a=n?7-r:r;x+=PASS[a]/2;y+=PASS[a]*1.3;if(b[s+d]&&(b[s+d]>>3)!=n)y-=PASS[a]*.5}
        else y+=2*(n?7-r:r)}
      else{fase+=t==5?4:t==4?2:1;
        if(t==3){bi[n]++;let m=0;for(const d of B)for(let q=s+d;!(q&0x88);q+=d){m++;if(b[q])break}x+=3*m-15;y+=3*m-15}
        else if(t==4){let m=0;for(const d of R)for(let q=s+d;!(q&0x88);q+=d){m++;if(b[q])break}x+=2*m-10;y+=3*m-14;if(!pc[n][c]){x+=pc[n^1][c]?8:18}}}
      if(n){mg-=x;eg-=y}else{mg+=x;eg+=y}}
    if(bi[0]>1){mg+=28;eg+=45}if(bi[1]>1){mg-=28;eg-=45}
    if(fase>24)fase=24;let v=(mg*fase+eg*(24-fase))/24;
    // empurrar o rei adversário para o canto quando se está ganhando sem peões
    if(this.k[0]>=0&&this.k[1]>=0&&fase<=8){const d=mat[0]-mat[1];if(Math.abs(d)>350){const g=d>0?0:1,p=this.k[g^1],q=this.k[g],cd=Math.max(3-(p&7),(p&7)-4)+Math.max(3-(p>>4),(p>>4)-4),kd=Math.abs((p&7)-(q&7))+Math.abs((p>>4)-(q>>4));const w=cd*12+(14-kd)*5;v+=g?-w:w}}
    return Math.round(this.l?-v:v)+8}
}
const uci=m=>nome(de(m))+nome(para(m))+(prom(m)?LET[prom(m)]:'');
/* ---------- busca ---------- */
const TN=1<<17,tk=new Int32Array(TN),tk2=new Int32Array(TN),td=new Int8Array(TN),tf=new Uint8Array(TN),tv=new Int16Array(TN),tm=new Int32Array(TN);
let kil,his,nos,fimT,para_,caminho;const INF=30000,MATE=29000;
function ordena(p,ms,ttm,ply){const b=p.b,sc=ms.map(m=>{if(m==ttm)return 1e9;const c=b[para(m)]&7;if(c||flag(m)==1)return 1e6+(VAL[c]||100)*10-VAL[b[de(m)]&7];if(prom(m)==5)return 9e5;if(kil[ply]&&(kil[ply][0]==m||kil[ply][1]==m))return 8e5;return his[(b[de(m)]&15)<<7|para(m)]});
  const ix=ms.map((_,i)=>i).sort((a,c)=>sc[c]-sc[a]);return ix.map(i=>ms[i])}
function quies(p,a,be,ply){if((++nos&1023)==0&&Date.now()>fimT)para_=true;if(para_)return 0;const l=p.l,xq=p.xeque();let v;
  if(!xq){v=p.aval();if(v>=be)return v;if(v>a)a=v;if(ply>40)return v}else v=-INF;
  let n=0;for(const m of ordena(p,p.gera(!xq),0,99)){if(!xq&&v+VAL[p.b[para(m)]&7]+200+(prom(m)?800:0)<a)continue;p.faz(m);if(p.xeque(l)){p.volta();continue}n++;const s=ply>60?0:-quies(p,-be,-a,ply+1);p.volta();if(para_)return 0;if(s>v){v=s;if(s>a){a=s;if(a>=be)break}}}
  if(xq&&!n)return-MATE+ply;return v}
function busca(p,d,a,be,ply,nulo){const xq=p.xeque();if(xq&&ply<50)d++;if(d<=0)return quies(p,a,be,ply);
  if((++nos&1023)==0&&Date.now()>fimT)para_=true;if(para_)return 0;
  const id=p.zl+'|'+p.zh;if(p.h>=100||caminho.includes(id))return 0;
  const i=p.zl&(TN-1),a0=a;let ttm=0;if(tk[i]==p.zl&&tk2[i]==p.zh){ttm=tm[i];if(td[i]>=d){let v=tv[i];if(v>MATE-200)v-=ply;else if(v<-MATE+200)v+=ply;if(tf[i]==0||(tf[i]==1&&v>=be)||(tf[i]==2&&v<=a))return v}}
  const l=p.l;
  if(nulo&&!xq&&d>=3&&be<MATE-300){let pe=0;for(let s=0;s<120;s++){if(s&0x88){s+=7;continue}const x=p.b[s];if(x&&(x>>3)==l&&(x&7)>1&&(x&7)<6)pe++}
    if(pe&&p.aval()>=be){const e=p.ep,z=p.zl,y=p.zh;if(e>=0){p.zl^=ZE[0][e&7];p.zh^=ZE[1][e&7];p.ep=-1}p.l^=1;p.zl^=ZS[0];p.zh^=ZS[1];const v=-busca(p,d-3,-be,-be+1,ply+1,false);p.l^=1;p.ep=e;p.zl=z;p.zh=y;if(para_)return 0;if(v>=be)return be}}
  caminho.push(id);let best=-INF,bm=0,n=0;
  for(const m of ordena(p,p.gera(),ttm,ply)){const quieto=!p.b[para(m)]&&!prom(m);p.faz(m);if(p.xeque(l)){p.volta();continue}n++;let v;
    if(n==1)v=-busca(p,d-1,-be,-a,ply+1,true);else{let r=(d>=3&&n>4&&quieto&&!xq&&!p.xeque())?(n>12?2:1):0;v=-busca(p,d-1-r,-a-1,-a,ply+1,true);if(v>a&&(r||v<be))v=-busca(p,d-1,-be,-a,ply+1,true)}
    p.volta();if(para_){caminho.pop();return 0}
    if(v>best){best=v;bm=m;if(v>a){a=v;if(a>=be){if(quieto){const k=kil[ply]||(kil[ply]=[0,0]);if(k[0]!=m){k[1]=k[0];k[0]=m}his[(p.b[de(m)]&15)<<7|para(m)]+=d*d}break}}}}
  caminho.pop();if(!n)return xq?-MATE+ply:0;
  tk[i]=p.zl;tk2[i]=p.zh;td[i]=d;tf[i]=best>=be?1:best>a0?0:2;tv[i]=best>MATE-200?best+ply:best<-MATE+200?best-ply:best;tm[i]=bm;return best}
function prep(ms){kil=[];his=new Int32Array(16<<7);nos=0;fimT=Date.now()+ms;para_=false}
/* melhor lance: {uci,v,d,pv} */
function pensa(fen,{ms=500,prof=30,hist=[],fora=[]}={}){const p=new Pos(fen);prep(ms);caminho=hist.slice(0,-1);let ms_=p.legais().filter(m=>!fora.includes(uci(m))),best=ms_[0]||0,bv=0,dd=0;if(!best)return{uci:'',v:p.xeque()&&!fora.length?-MATE:0,d:0,pv:[]};
  for(let d=1;d<=prof;d++){let a=-INF,b=0;for(const m of ms_){p.faz(m);let v;if(a==-INF)v=-busca(p,d-1,-INF,-a,1,true);else{v=-busca(p,d-1,-a-1,-a,1,true);if(v>a&&!para_)v=-busca(p,d-1,-INF,-a,1,true)}p.volta();if(para_)break;if(v>a){a=v;b=m}}
    if(b&&(!para_||a>bv)){best=b;if(!para_){bv=a;dd=d}ms_=[b,...ms_.filter(x=>x!=b)]}if(para_||Math.abs(bv)>MATE-100)break}
  const pv=[];p.faz(best);pv.push(uci(best));let k=1;for(let j=0;j<5;j++){const i=p.zl&(TN-1);if(tk[i]!=p.zl||tk2[i]!=p.zh||!tm[i])break;const m=p.legais().find(x=>x==tm[i]);if(!m)break;p.faz(m);pv.push(uci(m));k++}while(k--)p.volta();
  return{uci:uci(best),v:bv,d:dd,pv}}
/* nota de cada lance (janela cheia), para bots humanos e revisão */
function notas(fen,prof=2,ms=1500){const p=new Pos(fen);prep(ms);caminho=[];return p.legais().map(m=>{p.faz(m);const v=-busca(p,prof-1,-INF,INF,1,false);p.volta();return{uci:uci(m),v}}).sort((a,b)=>b.v-a.v)}
function nota1(fen,u,ms=200,prof=30){const p=new Pos(fen),m=p.acha(u);if(!m)return null;p.faz(m);if(!p.legais().length)return p.xeque()?MATE:0;const r=pensa(p.fen(),{ms,prof});return-r.v}
const NIVEIS=[null,{prof:1,acaso:.55,ruido:260},{prof:1,acaso:.28,ruido:150},{prof:2,acaso:.14,ruido:110},{prof:2,acaso:.05,ruido:65},{prof:3,acaso:.02,ruido:40},{ms:150,maxp:4},{ms:500,maxp:7},{ms:1800,maxp:30}];
function bot(fen,nv,hist){const c=NIVEIS[nv]||NIVEIS[4];if(c.ms)return pensa(fen,{ms:c.ms,prof:c.maxp,hist}).uci;
  const p=new Pos(fen),l=p.legais();if(!l.length)return'';if(Math.random()<c.acaso)return uci(l[Math.random()*l.length|0]);
  const n=notas(fen,c.prof,900);let b=n[0],bv=-1e9;for(const x of n){const g=(Math.random()+Math.random()+Math.random()-1.5)*c.ruido*1.6,v=(x.v>MATE-100?1e5:x.v)+g;if(v>bv){bv=v;b=x}}return b.uci}
G.Motor={Pos,uci,nome,casa,de,para,prom,flag,pensa,notas,nota1,bot,INICIO,MATE,VAL};
if(typeof document=='undefined'&&typeof G.postMessage=='function'&&typeof importScripts=='function')G.onmessage=e=>{const{id,f,a}=e.data;let r=null;try{r=G.Motor[f](...a)}catch(x){r=null}G.postMessage({id,r})};
})(typeof self!='undefined'?self:globalThis);
