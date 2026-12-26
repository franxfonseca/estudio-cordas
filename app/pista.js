// Desenha a pista a cada quadro: cordas, notas que chegam, acertos, a barra da musica e o fundo escuro atras
const g=$('c').getContext('2d'),JANELA=3,PASSA=.45; // segundos de musica a vista, e quanto a nota errada ainda desce
// O que vale para o quadro inteiro: tela, numero de cordas, visao, tempo da musica, relogio, e as notas e grupos perto da hora
let W=0,H=0,NC=6,cn,t=0,ms=0,notas=[],perto=[];
// Baixo de 5 e guitarra de 7 cordas: a grave extra fica cinza e as outras mantem a cor
const corDe=(c,lista=COR)=>lista[c-Math.max(0,D.cordas.length-(modo==='bass'?4:6))]??'#bbb';
const mistura=(h,v)=>{const n=parseInt(h.slice(1),16),f=x=>Math.round(x+(125-x)*v);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};   // v=1: cinza
const letraPista=(peso,tam)=>g.font=`${peso} ${tam}px "Segoe UI"`,naTela=n=>n.d-n.t>.35; // naTela: nota longa, com cauda

// ---------- as duas visoes: tab deitada (notas vem da direita) e braco (notas vem do fundo, cada casa no seu lugar) ----------
let vistaDe='',vista;
// Que pedaco do braco aparece em cada momento: no minimo 8 casas, e so abre (ou anda) quando vem nota fora dele.
// Fica pronto ao abrir a musica: a escala se mexe quando a nota surge no fundo, e so fecha 3 s depois que ela passou
const FOCO=8,PASSOS=20;let focoA=[0],focoB=[FOCO]; // borda esquerda e direita, em trastes, a cada 1/20 s
function focar(notas,dur){
  const N=Math.ceil(dur*PASSOS)+PASSOS,lo=new Uint8Array(N).fill(99),hi=new Uint8Array(N),a=new Float32Array(N),b=new Float32Array(N);
  for(const n of notas)for(const f of [n.f,n.l?n.de:0])if(f>0)for(let i=Math.max(0,Math.floor((n.t-JANELA+.1)*PASSOS)),e=Math.min(N,(n.d+3)*PASSOS);i<e;i++){if(f<lo[i])lo[i]=f;if(f>hi[i])hi[i]=f}
  // olha 7 s adiante: nao fecha para abrir logo em seguida, e quando anda ja vai para onde serve por mais tempo
  let A=0,B=0;const L=7*PASSOS,vai=i=>{let l=99,h=0;for(let j=i;j<Math.min(N,i+L);j++){if(lo[j]<l)l=lo[j];if(hi[j]>h)h=hi[j]}return[l-1,h]};
  for(let j=Math.max(0,hi.findIndex(x=>x)),i=0;i<N;i++){const k=Math.max(i,j);let l=lo[k]-1,h=hi[k];
    if(h){const falta=l<A||h>B,[l2,h2]=falta||B-A>FOCO?vai(k):[l,h];if(falta?h2-l2<=FOCO:true){l=l2;h=h2}
      if(falta||B-A>FOCO&&Math.max(FOCO,h-l)<B-A-1){if(h-l>FOCO){A=l;B=h}else{A=h<=FOCO?0:Math.max(h-FOCO,Math.min(l,A));B=A+FOCO}}}
    a[i]=A;b[i]=B||FOCO}
  // duas medias de meio segundo: comeca e termina o movimento devagar
  const macio=v=>{const r=new Float32Array(N),k=PASSOS/4;for(let i=0;i<N;i++){let s=0;for(let j=-k;j<=k;j++)s+=v[Math.max(0,Math.min(N-1,i+j))];r[i]=s/(2*k+1)}return r};
  focoA=macio(macio(a));focoB=macio(macio(b))}
const foco=(l,t)=>{const x=Math.max(0,Math.min(l.length-1,t*PASSOS)),i=Math.floor(x),y=l[i];return y+((l[i+1]??y)-y)*(x-i)};
function visao(){
  const deitada=$('visao').value==='tab',A=foco(focoA,t),B=foco(focoB,t),n=B-A,de=[W,H,NC,!!banda,deitada||A.toFixed(3)+'/'+B.toFixed(3)].join();if(de===vistaDe)return vista;vistaDe=de;
  if(deitada){const X=W*.25,V=W*.65/JANELA,E=Math.min(H*.085,70),Y=H*(banda?.7:.5)+(NC-1)*E/2;return vista={deitada,larg:E*.95,alt:E*.62,cauda:E*.15,X,pos:(c,dt)=>[X+dt*V,Y-c*E,1]}}
  // corda solta: na borda esquerda, onde quer que a escala esteja
  const x=f=>f?f-.5:A,ponto=(casa,c,dt)=>{const k=1/(1+dt*1.1);return[W/2+(casa-(A+B)/2)*W*.86/n*k,(banda?H*.28+H*.52*k:H*.1+H*.7*k)-c*H*(.24/NC)*k,k]};
  // os trastes, todos com o mesmo degrade, e a cor deles
  const trastes=[],a=ponto(A,-.8,0),b=ponto(A,-.8,JANELA),cor=g.createLinearGradient(0,b[1],0,a[1]);cor.addColorStop(0,'#fff0');cor.addColorStop(.35,'#ffffff30');cor.addColorStop(1,'#ffffff30');
  for(let f=Math.ceil(A-.001);f<=B+.001;f++)trastes.push([ponto(f,-.8,0),ponto(f,-.8,JANELA)]);
  return vista={A,B,x,larg:Math.min(W*(.058+.014*trava((12-n)/4)),W*.8/n),alt:H*.044,cauda:W*.01,ponto,pos:(c,dt,f)=>ponto(x(f),c,dt),trastes,cor}}

// ---------- fundo ----------
// Com a banda atras, a pista ganha um chao quase preto que esmaece no fundo e nas beiradas
// Fica numa camada parada, pintada de novo so quando muda a cena, a tela, a visao ou o numero de cordas
let veuDe='';
function veu(){const k=banda?[banda.pasta,W,H,NC,!!cn.deitada,naTab()].join():'';if(k===veuDe)return;veuDe=k;const v=$('veu');v.hidden=!banda;if(!banda)return;v.width=W;v.height=H;const q=v.getContext('2d');Palco.sombra(q,W,H);fundoPista(q)}
function fundoPista(g){
  const faixa=(y,sobe,desce,forte)=>{const d=g.createLinearGradient(0,y-sobe,0,y+desce);d.addColorStop(0,'#0000');d.addColorStop(1,forte);g.fillStyle=d;g.fillRect(-20,y-sobe,W+40,H)};
  if(naTab())return faixa(areaTab(W,H,NC).y0,H*.07,H*.03,'#000000ee');
  if(cn.deitada)return faixa(H*.7-(NC-1)*Math.min(H*.085,70)/2,H*.13,-H*.03,'#000000e6');
  const A=cn.ponto(cn.A,NC-.2,JANELA),B=cn.ponto(cn.A,NC-.2,0),y0=A[1]-H*.01,d=g.createLinearGradient(0,y0,0,y0+H*.12);d.addColorStop(0,'#0000');d.addColorStop(.45,'#000000b8');d.addColorStop(1,'#000000ea');
  // camadas cada vez mais estreitas: a beirada sai esfumada em vez de cortada
  g.fillStyle=d;for(const [e,a] of [[.034,.3],[.022,.4],[.011,.55],[0,1]]){const x=W*e;g.globalAlpha=a;g.beginPath();g.moveTo(A[0]-x*.5,y0);g.lineTo(B[0]-x,B[1]-x*.4);g.lineTo(B[0]-x-W*.05,H+20);g.lineTo(W-B[0]+x+W*.05,H+20);g.lineTo(W-B[0]+x,B[1]-x*.4);g.lineTo(W-A[0]+x*.5,y0);g.closePath();g.fill()}g.globalAlpha=1}

// ---------- barra vertical da musica ----------
// Volume da musica a cada 10 ms, tirado do audio
let volume=[],barras=[],barraDe='',barraW=0,barraH=0;
function medir(bs){
  const n=Math.floor(bs[0].duration*100),k=bs[0].sampleRate/100,[a,b,c]=bs.map(x=>x.getChannelData(0)),v=new Float32Array(n);
  for(let i=0;i<n;i++){let m=0;for(let j=Math.floor(i*k),e=j+k;j<e;j+=3){const x=Math.abs((a[j]||0)+(b[j]||0)+(c[j]||0));if(x>m)m=x}v[i]=m}
  const topo=v.slice().sort()[Math.floor(n*.98)]||1;return v.map(x=>Math.min(1,x/topo))}
function barra(t){
  const c=$('onda');
  if(!barraDe){ // abriu outra musica ou mudou a tela
    barraW=c.width=c.clientWidth;barraH=c.height=c.clientHeight;const n=Math.floor(barraH/3),passo=volume.length/n;if(!n)return;
    barras=Array.from({length:n},(_,i)=>{let s=0,q=0;for(let j=Math.floor(i*passo);j<(i+1)*passo;j++){s+=(volume[j]||0)**2;q++}return s/q});const m=Math.max(...barras)||1;barras=barras.map(x=>(x/m)**.7)}
  const n=barras.length,cheias=Math.floor(t/dur*n+1e-9)+1,nome=D.secoes.findLast(s=>s.t<=t+.05)?.nome||'';if(nome!==$('secao').textContent)$('secao').textContent=nome;
  const de=cheias+musica.pasta;if(de===barraDe)return;barraDe=de; // so pinta quando enche mais um traco
  const k=c.getContext('2d');k.clearRect(0,0,barraW,barraH);
  for(let i=0;i<n;i++){const h=2+barras[i]*(barraW-10);k.fillStyle=i<cheias?'#fff':'#6a6a6a';k.fillRect(8+(barraW-8-h)/2,barraH-i*3-2,h,2)}   // enche de baixo para cima
  k.fillStyle='#9a9a9a';for(const s of D.secoes)k.fillRect(0,Math.min(barraH-1,Math.round(barraH-s.t/dur*barraH)),6,1)}

// ---------- pecas ----------
const linha=(a,b,cor,l,op=1)=>{g.globalAlpha=op;g.strokeStyle=cor;g.lineWidth=l;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.globalAlpha=1};
const tam=q=>Math.max(q[2],.34);   // la no fundo a nota nao encolhe a ponto de sumir o numero
const pilula=(q,esc)=>{const w=cn.larg*tam(q)*esc,h=cn.alt*tam(q)*esc;g.beginPath();g.roundRect(q[0]-w/2,q[1]-h/2,w,h,h/2)};
// a nota com o numero da casa. vazada = nao palheta (hammer, pull-off ou slide ligado)
function cabeca(n,q,cor,esc,op,oca){
  const h=cn.alt*tam(q)*esc;g.globalAlpha=op;g.fillStyle=oca?'#000':cor;pilula(q,esc);g.fill();if(oca){g.strokeStyle=cor;g.lineWidth=Math.max(1.5,h*.13);g.stroke()}
  g.fillStyle=oca?cor:'#000';g.font=`700 ${h*.78}px Bahnschrift,"Segoe UI"`;g.textAlign='center';g.textBaseline='middle';g.fillText(n.x?'X':n.f,q[0],q[1]+h*.04);
  if(oca&&(n.l==='h'||n.l==='p')){g.fillStyle='#fff';letraPista(700,Math.max(10,h*.72));g.fillText(n.l==='h'?'H':'P',q[0],q[1]-h*1.05)}g.globalAlpha=1}
// Acerto: a nota afunda (30 ms), salta com zoom e some (150 ms). Nota longa repete o zoom enquanto e consumida.
function estouro(n,q,consome){
  const cor=corDe(n.c),viva=corDe(n.c,VIVA),faz=ms-n.g.fx;
  if(faz<180){const v=Math.max(0,(faz-30)/150);if(consome)cabeca(n,q,viva,1,Math.min(1,faz/90));cabeca(n,q,faz<90?'#fff':cor,faz<30?1-.18*faz/30:.82+.85*(1-(1-v)**3),1-v*v);return}
  if(!consome)return;const v=((faz-180)%260)/260;
  cabeca(n,q,viva,1+.55*v,.55*(1-v));cabeca(n,q,viva,.96+.06*Math.cos(v*2*Math.PI),1)}
function suave(pts,r){ // poligono com as pontas arredondadas
  g.beginPath();g.moveTo((pts[0][0]+pts[3][0])/2,(pts[0][1]+pts[3][1])/2);
  for(let i=0;i<4;i++){const a=pts[i],b=pts[(i+1)%4];g.arcTo(a[0],a[1],b[0],b[1],Math.max(0,r[i]))}g.closePath();g.fill()}

// ---------- cordas ----------
// A corda so vibra enquanto a nota esta solida. Nota curta: some no estouro (180 ms), entao a corda ja parou aos 150.
// Nota longa: vibra ate o fim dela, ou ate ela se soltar (350 ms sem ouvir o som)
function forcaCorda(n){
  const faz=ms-n.g.fx,resta=naTela(n)?Math.min((n.d-t)*1000/120,(350-(ms-n.g.viva))/120):(150-faz)/90;return trava(resta)*(.65+.35*Math.exp(-faz/450))}
// Meias ondas por largura de tela: a corda da a base (na casa 1) e a cada 8 casas a onda cai pela metade.
// Na corda real sao 12; aqui e um pouco mais para dar para ver a diferenca entre casas proximas
const grave=c=>(D.cordas[c]-40)/24,ondas=(c,casa)=>Math.min(45,4*2**(grave(c)*2.17+(casa-1)/8)),ritmoCorda=c=>2*Math.PI*6*2**(grave(c)*1.1);
// Corda vibrando: quanto mais grave a corda, mais comprida, alta e lenta e a onda. De x0 (dedo) a x1 (ponte)
function vibra(c,casa,x0,x1,y,forca,apaga){
  const voltas=Math.max(1,ondas(c,casa)*(x1-x0)/(W*.86)),A=Math.min(.027,.023*2**(-grave(c)*1.3))*H*forca,cor=corDe(c,VIVA),N=Math.ceil((x1-x0)/4),bal=Math.cos(ms/1000*ritmoCorda(c)),f=new Float64Array(N+1);
  for(let i=0;i<=N;i++){const u=i/N;f[i]=Math.sin(u*Math.PI*voltas)*A*(apaga?1-u:Math.sin(Math.PI/2*Math.min(1,(1-u)*(x1-x0)/160)))}
  const traco=s=>{g.beginPath();for(let i=0;i<=N;i++)g.lineTo(x0+(x1-x0)*i/N,y+s*f[i])};
  g.fillStyle=g.strokeStyle=cor;g.globalAlpha=.16*forca;traco(1);for(let i=N;i>=0;i--)g.lineTo(x0+(x1-x0)*i/N,y-f[i]);g.fill('evenodd');
  g.lineWidth=2;g.globalAlpha=.4*forca;traco(1);g.stroke();traco(-1);g.stroke();
  g.globalAlpha=1;g.lineWidth=3;g.shadowColor=cor;g.shadowBlur=18*forca;traco(bal);g.stroke();g.shadowBlur=0}
function cordas(){
  const vib=[],chega=Array(NC).fill(0),alvos=[],ult=Array(NC).fill(t<11?0:-1e9),prox=Array(NC).fill(1e9);
  for(const n of notas){
    // cordas que estao soando agora: a ultima nota acertada de cada uma
    if(n.t<=t+.5&&n.t>=t-12&&n.g.r==='ok'&&!n.x){const f=forcaCorda(n);if(f>.02)vib[n.c]={n,f};else if(vib[n.c]?.n.g.fx<n.g.fx)vib[n.c]=undefined}
    // a corda da proxima nota acende e o alvo mostra onde ela vai cair
    if(n.t>=t&&n.t<=t+.9&&!n.g.r){const v=1-(n.t-t)/.9;chega[n.c]=Math.max(chega[n.c],v);alvos.push([n,v])}
    if(n.t<=t)ult[n.c]=Math.max(ult[n.c],n.d);else prox[n.c]=Math.min(prox[n.c],n.t)}
  g.textAlign='center';g.textBaseline='middle';
  for(let c=0;c<NC;c++){
    const a=cn.deitada?cn.pos(c,-.25):cn.ponto(cn.A,c,0),b=cn.deitada?cn.pos(c,JANELA):cn.ponto(cn.B,c,0),v=vib[c];
    // corda parada ha 10 s fica cinza; a cor volta quando a proxima nota dela aparece no fundo
    const er=ms-(falha[c]??-1e9),cinza=er<700?1-(er/700)**2:0,apagada=1-Math.max(trava(11-(t-ult[c])),trava((JANELA-prox[c]+t)/.8)),cor=cinza||apagada?mistura(corDe(c),Math.max(cinza*.85,apagada)):corDe(c),luz=1-.5*apagada;
    if(!v&&cinza){const A=H*.005*Math.max(0,1-er/420)**1.5*Math.cos(er/1000*2*Math.PI*17);g.strokeStyle=cor;g.lineWidth=2.6;g.globalAlpha=.9;g.beginPath();for(let i=0;i<=120;i++){const u=i/120;g.lineTo(a[0]+(b[0]-a[0])*u,a[1]+A*Math.sin(u*Math.PI*7))}g.stroke();g.globalAlpha=1}
    else if(!v&&!cn.deitada&&rasgueio(c)>.02)vibra(c,3,a[0],b[0],a[1],rasgueio(c));
    else if(!v)linha(a,b,cor,2.2+1.6*chega[c],(.5+.5*chega[c])*luz);
    else if(cn.deitada){linha(a,b,corDe(c),2.2,.5);if(!naTela(v.n)||v.n.d<=t)vibra(c,v.n.f,cn.X,cn.X+W*.42,a[1],v.f*.8,true)}
    else{const x0=cn.pos(c,0,v.n.f)[0];linha(a,[x0,a[1]],corDe(c),2.2,.8);vibra(c,v.n.f,x0,b[0],a[1],v.f)}
    if(cn.deitada){pilula(cn.pos(c,0),1.12);g.fillStyle='#000';g.fill();g.globalAlpha=.5*chega[c];g.fillStyle=corDe(c);g.fill();g.globalAlpha=luz;g.strokeStyle=cor;g.lineWidth=3;g.stroke()}
    g.globalAlpha=luz;g.fillStyle=cor;letraPista(400,Math.max(16,H*.021));g.fillText(TOM[D.cordas[c]%12],a[0]-(cn.deitada?26:W*.048),a[1]);g.globalAlpha=1}
  if(cn.deitada)return;
  for(const [n,v] of alvos.reverse()){pilula(cn.pos(n.c,0,n.f),1.15);g.globalAlpha=Math.min(1,v*1.6);g.fillStyle='#000';g.fill();g.globalAlpha=.45*v;g.fillStyle=corDe(n.c);g.fill();g.globalAlpha=Math.min(1,v*1.6);g.strokeStyle=corDe(n.c);g.lineWidth=3;g.stroke();g.globalAlpha=1}
  letraPista(400,Math.max(15,H*.02));for(let f=Math.max(1,Math.ceil(cn.A));f<=cn.B+1;f++){const q=cn.ponto(f-.5,-1.1,0);g.globalAlpha=trava(Math.min(f-.5-cn.A,cn.B-f+.5)*2);g.fillStyle=[3,5,7,9,12,15,17,19].includes(f)?'#fff':'#666';g.fillText(f,q[0],q[1]+H*.03)}g.globalAlpha=1}

// ---------- notas ----------
// Depois da hora: a nota espera na corda enquanto ainda da para acertar; so desce quando vira erro
const onde=n=>{const dt=n.t-t,x=n.g;if(dt>=0||!anT)return dt;if(!x.r)return valendo(x)&&dt>-1?0:dt;if(x.r==='x'){x.queda??=t;return Math.min(0,x.queda-t)}return dt};
// contorno que fecha todos os pontos (casco convexo, no sentido horario da tela)
function casco(l){const o=[...l].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),meia=q=>{const r=[];for(const c of q){while(r.length>1){const [a,b]=r.slice(-2);if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>.01)break;r.pop()}r.push(c)}return r.slice(0,-1)};return[...meia(o),...meia(o.reverse())]}
// acorde: um envoltorio transparente junta as notas que soam ao mesmo tempo, e outro na corda mostra onde ele vai cair
function envolve(ns,dt,op,morto){
  const m=ns.map(n=>cn.pos(n.c,dt,n.f)),q=tam(m[0]),r=cn.alt*q*.5,d=Math.max(0,cn.larg*q/2-r),R=r+Math.max(4,cn.alt*q*.26),b=casco(m.flatMap(([x,y])=>[[x-d,y],[x+d,y]]));if(b.length<2)return;
  const xs=m.map(z=>z[0]),ys=m.map(z=>z[1]),x0=Math.min(...xs),x1=Math.max(...xs),deLado=x1-x0>4,cor=deLado?g.createLinearGradient(x0,0,x1,0):g.createLinearGradient(0,Math.min(...ys),0,Math.max(...ys)),o=ns.map((n,i)=>[n,m[i]]).sort((a,b)=>deLado?a[1][0]-b[1][0]:a[1][1]-b[1][1]);
  o.forEach(([n],i)=>cor.addColorStop(i/(o.length-1),morto?'#777':corDe(n.c)));g.beginPath();b.forEach((B,i)=>{const A=b[(i+b.length-1)%b.length],C=b[(i+1)%b.length],a=Math.atan2(B[1]-A[1],B[0]-A[0])-Math.PI/2,c=Math.atan2(C[1]-B[1],C[0]-B[0])-Math.PI/2;g.arc(B[0],B[1],R,a,c)});g.closePath();
  g.fillStyle=cor;g.globalAlpha=op*.3;g.fill();g.strokeStyle='#fff';g.lineWidth=Math.max(1.5,3*q);g.globalAlpha=op*.75;g.stroke();g.globalAlpha=1}
function acordes(){
  for(let i=perto.length-1;i>=0;i--){const x=perto[i];if(x.notas.length<2||x.r==='ok')continue;const dt=onde(x.notas[0]);if(dt<=-PASSA)continue;
    const v=1-(x.t-t)/.9;if(!cn.deitada&&!x.r&&x.t>=t&&v>0)envolve(x.notas,0,v*.8);envolve(x.notas,dt,Math.min(1,(JANELA-dt)*2)*(dt<0?Math.max(0,1+dt/PASSA):1),dt<-.12)}}
// lugar da mao durante o slide: u vai de 0 (casa de saida) a 1 (casa de chegada)
const rampa=(n,u,dt)=>{if(cn.deitada){const q=cn.pos(n.c,dt);return[q[0],q[1]+(n.f>n.de?1:-1)*(1-2*u)*cn.alt*.36,1]}return cn.ponto(cn.x(n.de)+(cn.x(n.f)-cn.x(n.de))*u,n.c,dt)};
const segura=n=>n.g.r==='ok'&&(ms-n.g.fx<180||ms-n.g.viva<350);
// slide e uma rampa ate a casa nova; hammer e pull-off, um arco
function ligacoes(){
  for(const n of notas){if(!n.o||n.t<=t)continue;
    const viva=segura(n.o),slide=n.ini!==undefined,ini=slide?n.ini:Math.max(n.o.t,n.t-.6),a=Math.max(0,ini-t),b=n.t-t;
    g.strokeStyle=corDe(n.c,viva?VIVA:COR);g.lineCap='round';g.globalAlpha=Math.min(1,(JANELA-b)*2)*(viva?1:.9);g.beginPath();
    if(slide){const q=rampa(n,Math.max(0,(t-ini)/(n.t-ini)),a),z=rampa(n,1,b);g.lineWidth=cn.cauda*(cn.deitada?.7:1.3)*(q[2]+z[2])/2;g.moveTo(q[0],q[1]);g.lineTo(z[0],z[1])}
    else{const q=cn.pos(n.c,a,n.de),z=cn.pos(n.c,b,n.f),h=cn.alt*z[2];g.lineWidth=Math.max(2,h*.12);g.moveTo(q[0],q[1]-cn.alt*q[2]*.5);g.quadraticCurveTo((q[0]+z[0])/2,Math.min(q[1],z[1])-h*1.5,z[0],z[1]-h*.5)}
    g.stroke();g.lineCap='butt';g.globalAlpha=1}}
// cauda da nota longa: enquanto a corda soa ela acende e e consumida na linha; se nao, passa batido
function cauda(n,a,b,op,presa,passou){
  const q=cn.pos(n.c,a,n.f),z=cn.pos(n.c,b,n.f),l=cn.cauda*(presa?1.25:1),lq=l*q[2],lz=l*z[2];
  g.globalAlpha=op*(presa?1:.5);g.fillStyle=passou?'#666':corDe(n.c,presa?VIVA:COR);if(presa){g.shadowColor=g.fillStyle;g.shadowBlur=16}
  if(cn.deitada&&presa){ // na tab a propria nota longa ondula
    const on=W*.86/ondas(n.c,n.f)*2,A=Math.min(.3,.24*2**(-grave(n.c)*1.2))*cn.alt*Math.cos((ms-n.g.fx)/1000*ritmoCorda(n.c));
    g.strokeStyle=g.fillStyle;g.lineWidth=2*lq*.85;g.lineCap=g.lineJoin='round';g.beginPath();for(let X=q[0];X<z[0]-lq;X+=3)g.lineTo(X,q[1]+A*Math.sin((X-q[0])/on*4*Math.PI)*Math.min(1,(z[0]-X)/60));g.lineTo(Math.max(q[0],z[0]-lq),q[1]);g.stroke();g.lineCap='butt'}
  else if(cn.deitada){const r=Math.hypot(q[0]-z[0],q[1]-z[1])/2,cq=Math.min(lq*.95,r),cz=Math.min(lz*.95,r);suave([[q[0],q[1]-lq],[z[0],z[1]-lz],[z[0],z[1]+lz],[q[0],q[1]+lq]],[cq,cz,cz,cq])}
  else{const an=Math.atan2(z[1]-q[1],z[0]-q[0]),R=Math.min(lq*.8,cn.alt*q[2]*.44);g.beginPath();g.arc(z[0],z[1],lz*.8,an-Math.PI/2,an+Math.PI/2);g.arc(q[0],q[1],R,an+Math.PI/2,an+1.5*Math.PI);g.closePath();g.fill()}
  g.shadowBlur=0;g.globalAlpha=1}
function chegando(){
  const acertos=[];
  for(let i=notas.length-1;i>=0;i--){const n=notas[i],dt=onde(n);if(n.d<=t&&dt<=-PASSA)continue;
    const ok=n.g.r==='ok',espera=dt===0&&n.t<t&&!n.g.r,longa=naTela(n),presa=segura(n),passou=!presa&&dt<0;
    if(ok)acertos.push([n,presa&&longa&&n.d>t]);
    const a=presa?0:Math.max(-PASSA,dt),b=Math.min(JANELA,(n.vai?Math.min(n.d,n.vai.ini):n.d)-t),op=Math.min(1,(JANELA-a)*2)*(passou?Math.max(0,1+dt/PASSA):1);
    if(longa&&b>a)cauda(n,a,b,op,presa,passou);
    if(!ok)cabeca(n,cn.pos(n.c,a,n.f),passou&&dt<-.12?'#666':corDe(n.c),1,espera?Math.max(.6,1+(n.t-t)*1.5):op,n.l&&n.l!=='S')}
  for(const [n,consome] of acertos)estouro(n,n.vai&&t>n.vai.ini&&t<n.vai.t?rampa(n.vai,(t-n.vai.ini)/(n.vai.t-n.vai.ini),0):cn.pos(n.c,0,n.f),consome)}

// ---------- o quadro ----------
function quadro(){
  requestAnimationFrame(quadro);if($('jogo').hidden||!D)return;
  escutar();if(tocando&&agora()>=dur-.05)acabou();
  const c=$('c');if(W!==innerWidth||H!==innerHeight){W=c.width=innerWidth;H=c.height=innerHeight}else g.reset();
  const aqui=agora(),pos=$('pos');t=aqui-(tocando?ac.outputLatency||0:0)-(treino&&!tocando?0:$('aj').value/1000);ms=performance.now();NC=D.cordas.length;
  if(Math.abs(pos.value-aqui)>.2&&(tocando||document.activeElement!==pos))pos.value=aqui;
  barra(Math.max(0,aqui));cn=visao();
  // so o que esta a vista, o que ainda pode soar e a ultima nota de cada corda nos ultimos 11 s
  const de=t-maisLonga-12;notas=D.notas.slice(desde(D.notas,de),desde(D.notas,t+JANELA));perto=grupos.slice(desde(grupos,t-12),desde(grupos,t+JANELA));
  const tr=ms-tranco.t;
  if(tr<320){const e=tranco.f*(1-tr/320)**2,o=Math.sin(tr/320*Math.PI*5);g.translate(W/2+o*e*H*.006,H*.7);g.rotate(o*e*.0035);g.translate(-W/2,-H*.7)}
  marcaTab();mostraBanda(t,ms);veu();const surge=mostraAbertura();if(naTab())return desenhaTab(t,W,H);if(!surge)return;if(surge<1)g.translate(0,subida(surge));
  if(!cn.deitada)for(const [a,b] of cn.trastes)linha(a,b,cn.cor,1);
  // tempo da musica: a linha forte e o comeco do compasso
  const trave=dt=>cn.deitada?[cn.pos(-.5,dt),cn.pos(NC-.5,dt)]:[cn.ponto(cn.A,-.8,dt),cn.ponto(cn.B,-.8,dt)];
  for(const [b,forte] of D.grade){if(b>=t+JANELA)break;if(b>t)linha(...trave(b-t),'#fff',forte?2:1,(forte?.5:.17)*Math.min(1,(JANELA-b+t)*3))}
  if(cn.deitada)linha(...trave(0),'#fff',3,.8);
  cordas();ligacoes();acordes();chegando()}   // de baixo para cima
addEventListener('load',quadro);
