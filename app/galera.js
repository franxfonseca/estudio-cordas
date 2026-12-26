// A galera: o medidor de curtição mostra como você está tocando agora (verde, amarelo, vermelho). Muito mal por muito tempo, sem reagir, ela vaia e o show acaba
// Vale o desempenho dos ultimos ~10 s, com o mais recente pesando mais. Conferido em teste/galera.mjs
const VERDE=70,AMARELO=45,CRITICO=25,REAGIU=35,PACIENCIA=8,CHANCES=12,FOLGA=20; // paciencia: segundos e notas no critico antes da vaia; folga: no comeco ninguem vaia
function curticao(gs){
  let v=60,desde0=null,n=0,vaia=false,t0;const ult=[]; // ult: as ultimas notas; quem ja voltou a acertar nao e vaiado
  for(let i=0,a=0;i<gs.length;i++){const x=gs[i];if(!x.r)continue;t0??=x.t;ult.push(x.r==='ok'?1:0);if(ult.length>CHANCES)ult.shift();while(gs[a].t<x.t-10)a++;
    const mem=Math.max(12,Math.min(60,i-a+1));v+=((x.r==='ok'?100:0)-v)/mem;
    if(v>=REAGIU)desde0=null;else if(desde0===null&&v<CRITICO){desde0=x.t;n=0}
    vaia=false;if(desde0!==null){n++;vaia=v<CRITICO&&n>=CHANCES&&x.t-desde0>=PACIENCIA&&x.t-t0>=FOLGA&&ult.reduce((s,o)=>s+o,0)<=CHANCES/3}}
  return {v,perigo:desde0!==null,vaia,cor:v>=VERDE?'verde':v>=AMARELO?'amarelo':'vermelho'}}

// ---------- o medidor ----------
const ARCO=(a,b)=>{const p=g=>[100-78*Math.cos(g*Math.PI/180),100-78*Math.sin(g*Math.PI/180)].map(x=>x.toFixed(1)).join(' ');return `M${p(a)}A78 78 0 0 1 ${p(b)}`};
$('galera').innerHTML=`<svg viewBox="0 0 200 134" aria-hidden="true"><path class="borda" d="${ARCO(0,180)}"/><path class="z vermelho" d="${ARCO(2,58)}"/><path class="z amarelo" d="${ARCO(62,118)}"/><path class="z verde" d="${ARCO(122,178)}"/>
<g class="agulha"><path d="M100 100H34" class="fora"/><path d="M100 100H36" class="dentro"/></g><circle cx="100" cy="100" r="27" class="cara"/><circle cx="91" cy="94" r="3.6"/><circle cx="109" cy="94" r="3.6"/><path class="boca verde" d="M87 103Q100 121 113 103Z"/><path class="boca amarelo" d="M89 108H111"/><path class="boca vermelho" d="M89 113Q100 100 111 113"/></svg><span></span>`;
// cada cor ocupa um terço do arco
const angulo=v=>v<AMARELO?v/AMARELO*60:v<VERDE?60+(v-AMARELO)/(VERDE-AMARELO)*60:120+(v-VERDE)/(100-VERDE)*60;
function mostraGalera(c){
  const q=curticao(grupos),e=$('galera');animo=q.cor==='vermelho'?'triste':c.x===4?'festa':'normal';
  e.hidden=!anT||treino;e.className=q.cor+(q.perigo?' perigo':'');e.style.setProperty('--a',angulo(q.v).toFixed(1)+'deg');
  e.lastElementChild.textContent=q.perigo?'Vão te vaiar!':{verde:'Pirando',amarelo:'De boa',vermelho:'Reclamando'}[q.cor];
  if(q.vaia&&tocando&&!treino&&!pulou&&!soTab)vaiar()}

// ---------- a vaia ----------
let vaiou=0; // relogio da tela na hora da vaia; 0 = o show segue
const vaias=()=>{try{return JSON.parse(guarda('vaias'))||[]}catch{return []}};
function vaiar(){
  const onde=agora(),vez=vaiou=performance.now(),q=ac.currentTime,fim=ac.createGain();
  // a musica perde a rotacao, como um disco parando
  fim.gain.setValueAtTime(1,q);fim.gain.linearRampToValueAtTime(0,q+1);fim.connect(gr);
  for(const f of fontes)if(f.buffer!==baqueta){f.disconnect();f.connect(fim);f.playbackRate.setValueAtTime(1,q);f.playbackRate.linearRampToValueAtTime(.35,q+1);f.stop(q+1.05)}
  fontes=[];base=onde;tocando=false;$('play').textContent='Tocar';animo='triste';somDaVaia(q+.25);
  guarda('vaias',JSON.stringify([...vaias(),{d:Date.now(),m:musica.pasta,i:parte.inst}].slice(-200)));
  $('booo').replaceChildren(...[[50,24,17,-4,0],[21,38,8,-13,.25],[80,34,9,11,.4],[33,13,6,7,.6],[69,11,6.5,-8,.5]].map(([x,y,s,r,d])=>{const b=cria('b','','BOOO!');b.style.cssText=`left:${x}%;top:${y}%;font-size:${s}vh;rotate:${r}deg;animation-delay:${d}s`;return b}));$('booo').hidden=false;
  setTimeout(()=>{if(vaiou===vez&&!$('jogo').hidden){resultado(onde);$('booo').hidden=true}},2600)}
function limpaVaia(){vaiou=0;$('booo').hidden=true}
// Umas vinte vozes graves em "u", cada uma entrando e caindo no seu tempo
let vozes;
function somDaVaia(quando){
  const R=ac.sampleRate,N=Math.round(R*3.2);
  if(!vozes){vozes=ac.createBuffer(2,N,R);const E=vozes.getChannelData(0),D2=vozes.getChannelData(1);
    for(let k=0;k<22;k++){const f0=(k%3?95+Math.random()*75:190+Math.random()*70),ini=Math.random()*.45,dura=1.9+Math.random()*.8,lado=Math.random(),vib=4+Math.random()*2.5;let fa=Math.random();
      for(let i=Math.floor(ini*R),e=Math.min(N,Math.floor((ini+dura)*R));i<e;i++){const s=i/R-ini,u=s/dura,f=f0*(.94+.1*Math.min(1,s*5)-.2*u*u)*(1+.012*Math.sin(6.28*vib*s));fa+=f/R;fa-=Math.floor(fa);const x=(2*fa-1)*Math.min(1,s*7)*Math.min(1,(1-u)*4)*.05;E[i]+=x*(1-lado*.8);D2[i]+=x*(.2+lado*.8)}}
    for(let i=0,a=0,b=0;i<N;i++){const s=i/R,v=Math.min(1,s*3)*Math.min(1,(3.2-s)*1.4)*.06;a+=((Math.random()*2-1)-a)*.16;b+=((Math.random()*2-1)-b)*.16;E[i]+=a*v;D2[i]+=b*v}}
  const f=ac.createBufferSource(),v=ac.createGain();f.buffer=vozes;v.gain.value=2.4;v.connect(gr);
  // as duas ressonancias da vogal "u", e o corte do que sobra de agudo
  for(const [hz,q,g] of [[330,3,1.5],[760,5,.7]]){const b=ac.createBiquadFilter(),h=ac.createGain();b.type='bandpass';b.frequency.value=hz;b.Q.value=q;h.gain.value=g;f.connect(b).connect(h).connect(v)}
  const c=ac.createBiquadFilter(),h=ac.createGain();c.type='lowpass';c.frequency.value=520;h.gain.value=.35;f.connect(c).connect(h).connect(v);f.start(quando)}

// ---------- no resultado: a musica dividida em momentos, com a cor de cada um ----------
function momentos(onde=dur){
  const n=Math.max(8,Math.min(30,Math.round(dur/9))),v=Array.from({length:n},()=>[0,0]),e=cria('div','momentos'),l=cria('div','faixas');
  for(const x of grupos)if(x.r&&x.t<=onde){const q=v[Math.min(n-1,Math.max(0,Math.floor(x.t/dur*n)))];q[1]++;if(x.r==='ok')q[0]++}
  v.forEach(([a,b],i)=>{const p=100*a/b,k=cria('i',b?p>=VERDE?'verde':p>=AMARELO?'amarelo':'vermelho':i/n*dur>onde?'nada':'');k.title=hms(i/n*dur)+(b?': '+Math.round(p)+'%':': sem notas');l.append(k)});
  e.append(cria('small','','Como a galera curtiu, do começo ao fim'),l);return e}
