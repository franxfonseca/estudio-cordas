// A abertura da musica: antes do som, o tempo do jogo corre negativo. O lugar aparece com o cartao da musica, a contagem cai nas batidas dela e o braco surge
// Na primeira vez a camera viaja pelo lugar; no Recomecar a abertura e mais curta
let entrada=null,cheia=true;
// Quando contar. b: batidas da tab [[t, forte]]; som: primeiro instante com som ou nota. Um compasso inteiro antes de o som entrar;
// se ele entra no meio de um compasso, a conta segue ate ele (1 2 3 4, 1 2 e entra). Musica rapida ganha antes um compasso pela metade (1 . 2 .)
function contagem(b,som){
  if(!b||b.length<9)b=Array.from({length:40},(_,i)=>[som+i*.6,i%4?0:1]);
  const meio=l=>[...l].sort((x,y)=>x-y)[l.length>>1],ini=b.slice(0,40),p=meio(ini.slice(1,17).map((x,i)=>x[0]-ini[i][0])),fortes=ini.flatMap((x,i)=>x[1]?[i]:[]),n=fortes.length>1?meio(fortes.slice(1,9).map((x,i)=>x-fortes[i])):4,f0=fortes[0]??0;
  // a grade continua para tras, no mesmo andamento
  const antes=[];for(let k=1;b[0][0]-k*p>-16;k++)antes.unshift([b[0][0]-k*p,(k+f0)%n?0:1]);
  const grade=[...antes,...b],entra=grade.findLastIndex(x=>x[1]&&x[0]<=som+p*.55),conta=[];let de=Math.max(0,entra-n);
  while(de>0&&!(grade[de+n-1][0]<som-.12))de--; // tab com batidas tortas no comeco: garante o compasso inteiro

  if(p<.36&&n===4&&de>=4)conta.push({t:grade[de-4][0],n:1,dura:2*p},{t:grade[de-2][0],n:2,dura:2*p});
  for(let i=de,k=0;grade[i][0]<som-.12;i++){k=grade[i][1]?1:k+1;conta.push({t:grade[i][0],n:k,dura:p})}
  return {grade,conta,p,som}}
// o som comeca onde o volume sai do silencio, ou na primeira nota
const comecoDoSom=()=>{const i=volume.findIndex(v=>v>.06);return Math.max(0,Math.min(i<0?0:i/100,D.notas[0]?.t??0))};

function preparaAbertura(){
  const c=contagem(D.batidas,comecoDoSom()),t1=c.conta[0].t,monta=min=>{const ini=Math.min(0,t1-Math.max(2*c.p,min));return{ini,braco:Math.max(ini,t1-.45)}};
  entrada={...c,longa:monta(2.6),curta:monta(1.1)};cheia=true;jaTocou=false;D.grade=c.grade;
  const {ini,braco}=entrada.longa;Palco.abertura?.(Math.round((braco-ini)*12));
  const i=infos[musica.pasta]||{},x=cria('div');x.append(cria('b','',i.nome||musica.nome),cria('span','',i.artista||''),cria('small','',i.album||''));
  $('abertura').firstElementChild.replaceChildren(capaDe(musica),x);numero=-1}
const tempos=()=>cheia?entrada.longa:entrada.curta;

// Volta da pausa: 1 2 3 4 nas quatro batidas antes do ponto em que a musica parou (musica rapida conta uma batida sim, outra nao)
function contaVolta(de){
  const p=entrada.p,k=p<.36?2:1,b=D.grade.filter(x=>x[0]<=de-.12).slice(-4*k),conta=[0,1,2,3].map(i=>({t:b[i*k]?.[0]??de-(4-i)*k*p,n:i+1,dura:k*p}));
  return {de,conta,ini:conta[0].t-.45}}
const contandoVolta=()=>!!retoma&&tocando&&t<retoma.de;

// ---------- som: um toque de baquetas em cada numero ----------
let baqueta;
function toqueBaqueta(){
  if(baqueta?.sampleRate===ac.sampleRate)return baqueta;const n=Math.round(ac.sampleRate*.09),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++){const s=i/ac.sampleRate;d[i]=(Math.sin(2*Math.PI*1750*s)*.5+Math.sin(2*Math.PI*2630*s)*.35+(Math.random()-.5)*.7*Math.exp(-s*400))*Math.exp(-s*70)*Math.min(1,i/20)}
  return baqueta=b}
function sonsDaConta(){return (retoma||entrada).conta.filter(c=>c.t>=base).map(c=>{const f=ac.createBufferSource(),v=ac.createGain();f.buffer=toqueBaqueta();f.playbackRate.value=c.n===1?1.12:1;v.gain.value=c.n===1?.75:.55;f.connect(v).connect(gr);f.start(inicio+c.t-base);return f})}

// ---------- imagem ----------
let numero=-1,saiu=null;
// quanto do braco ja surgiu, de 0 a 1. Antes do primeiro Tocar ele ainda nao esta la
const esperando=()=>!!entrada&&!tocando&&base<=0&&cheia&&!treino;
const quantoBraco=()=>!entrada||treino||tocando&&retoma?1:vaiou?1-trava((ms-vaiou)/650)**2:esperando()?0:t<entrada.som&&tocando?trava((t-tempos().braco)/.75):1;
// para o palco: por onde anda a camera (0 a 1). null = a musica ja comecou
function cameraDaAbertura(){
  if(!entrada||treino||tocando&&retoma)return null;if(esperando())return{u:1,parada:true};if(!tocando||t>=Math.min(0,entrada.som))return null;
  const {ini,braco}=tempos();return{u:trava((t-ini)/(braco-ini||1)),cheia}}
function mostraAbertura(){
  const e=$('abertura'),surge=quantoBraco(),cartao=surge===0&&!vaiou&&$('fim').hidden;
  $('c').style.opacity=$('veu').style.opacity=$('palco').hidden?1:trava(surge*2.5);$('jogo').classList.toggle('abrindo',surge<.5);
  if(saiu!==!cartao){saiu=!cartao;e.classList.toggle('foi',saiu)}
  const de=retoma||entrada,i=tocando&&de&&t<(retoma?retoma.de:entrada.som)?de.conta.findLastIndex(c=>t>=c.t&&t<c.t+c.dura*.96):-1;
  if(i!==numero){numero=i;const q=$('conta');q.hidden=i<0;if(i>=0){const c=de.conta[i];q.textContent=c.n;q.style.color=COR[(c.n-1)%6];if(!parado.matches)q.animate([{transform:'scale(1.9) rotate(-9deg)',opacity:0},{transform:'scale(.94) rotate(-3deg)',opacity:1,offset:.22},{transform:'scale(1) rotate(-4deg)',opacity:1,offset:.7},{transform:'scale(.9) rotate(-4deg)',opacity:0}],{duration:c.dura*960,easing:'ease-out',fill:'both'})}}
  return surge}
// o braco sobe de baixo, passa um pouco do lugar e assenta
const subida=u=>parado.matches?0:(1-(1+2.2*(u-1)**3+1.2*(u-1)**2))*H*.62;
// e as cordas vibram uma por uma, da mizona a mizinha, como numa palhetada
function rasgueio(c){if(!entrada||treino||retoma||!tocando||t>=entrada.som||parado.matches)return 0;const d=t-tempos().braco-.5-c*.055;return d<0?0:.8*Math.exp(-d*3.4)}
