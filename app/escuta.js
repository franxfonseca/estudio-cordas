// Ouve o instrumento, decide cada nota (acertou, errou), conta os pontos e mostra o resultado
let anT,anF,bf,fluxo,ultOnset=-9,ultEstalo=-9,picos=[],zero=0,tolMax=0,proximo=0;
const bt=new Float32Array(4096),bd=new Float32Array(2048),yin=new Float32Array(1002);
const tol=()=>+$('tol').value/1000,atraso=()=>(+$('lat').value+ +$('aj').value)/1000+(ac?.outputLatency||0);
const valendo=x=>x.t>=zero-.01;

// ---------- entrada ----------
function ligarEntrada(no){
  anT=ac.createAnalyser();anT.fftSize=4096;anF=ac.createAnalyser();anF.fftSize=8192;anF.smoothingTimeConstant=0;bf=new Float32Array(anF.frequencyBinCount);
  no.connect(anT);no.connect(anF);$('placar').hidden=false;zerar(agora())}
async function conectar(id){
  try{
    audio();await ac.resume();fluxo?.getTracks().forEach(t=>t.stop());
    fluxo=await navigator.mediaDevices.getUserMedia({audio:{deviceId:id?{exact:id}:undefined,echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    const l=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audioinput'&&d.deviceId!=='communications'),usb=l.find(d=>d.deviceId!=='default'&&/usb audio codec|zoom|g2/i.test(d.label)),atual=fluxo.getAudioTracks()[0],qual=atual.getSettings().deviceId;
    if(!id&&usb&&qual!==usb.deviceId)return conectar(usb.deviceId);
    $('ent').replaceChildren(...l.map(d=>new Option(d.label,d.deviceId,false,d.deviceId===qual)));listarSaidas().then(ligaVolta);
    $('lent').hidden=false;$('ouvir').hidden=true;$('msg').textContent=usb?'':'Pedaleira não encontrada: usando '+atual.label;
    atual.onended=()=>{$('msg').textContent='Instrumento desconectado';$('ouvir').hidden=false};
    ligarEntrada(ac.createMediaStreamSource(fluxo));
  }catch(e){$('msg').textContent=e.name==='NotAllowedError'?'Permita o microfone no navegador para o jogo te ouvir.':'Não consegui abrir a entrada: '+e.message}}

// ---------- retorno: o PC toca o instrumento, para quem nao tem amplificador ----------
// Quem passa o som e o retorno.py (pelo navegador atrasaria demais). Fica lembrado para aquela entrada: ligado na guitarra, nao liga sozinho num microfone
let voltaAberta;
function entradaAtual(){return fluxo?.active?fluxo.getAudioTracks()[0].label:''}
async function ligaVolta(){
  voltaAberta?.abort();voltaAberta=null;const e=entradaAtual(),quer=guarda('volta'),sim=!!quer&&(!e||quer===e),v=$('voltav');
  $('volta').checked=sim;$('lvvolta').hidden=!sim;v.textContent='';if(!sim||!e)return;
  const c=voltaAberta=new AbortController();let erro='o retorno parou';
  try{
    const r=await fetch('/api/retorno?'+new URLSearchParams({entrada:e,saida:saida?$('sai').selectedOptions[0].text:'',vol:$('vvolta').value}),{signal:c.signal}),l=r.body.pipeThrough(new TextDecoderStream()).getReader();
    for(let resto='';;){const {done,value}=await l.read();if(done)break;const p=(resto+value).split('\n');resto=p.pop();for(const x of p.map(x=>JSON.parse(x)))if(x.erro)erro=x.erro;else if(voltaAberta===c)v.textContent=x.ms+' ms'}
  }catch(x){if(c.signal.aborted)return;erro=x.message}
  if(voltaAberta!==c)return;voltaAberta=null;guarda('volta','');$('volta').checked=false;$('lvvolta').hidden=true;v.textContent='parou';
  $('msg').textContent=erro==='apito'?'O som do instrumento estourou e foi desligado. Abaixe o volume dele ou use fone.':'Não consegui tocar o instrumento: '+erro}
$('lvolta').hidden=SITE;$('volta').checked=!!guarda('volta');$('lvvolta').hidden=!guarda('volta');$('vvolta').value=guarda('vvolta')??1;
$('volta').onchange=async e=>{const liga=e.target.checked;e.target.blur();if(!liga){guarda('volta','');return ligaVolta()}
  if(!entradaAtual())await conectar();const n=entradaAtual();guarda('volta',n);await ligaVolta();if(!n)$('voltav').textContent='sem sinal'};
$('vvolta').oninput=()=>{guarda('vvolta',$('vvolta').value);if(voltaAberta)fetch('/api/retorno?vol='+$('vvolta').value,{method:'POST'}).catch(()=>{})};

// ---------- altura e acordes ----------
const rms=(a,b)=>{let s=0;for(let i=a;i<b;i++)s+=bt[i]*bt[i];return Math.sqrt(s/(b-a))};
const barraSinal=r=>Math.min(100,Math.max(0,(20*Math.log10(r+1e-6)+60)*1.8))+'%';
// YIN: altura da nota mais forte, em numero MIDI. Para na primeira repeticao boa da onda
function altura(grave=modo==='bass'?33:65){ // grave: ate onde procurar, em Hz. A D do drop D fica em 36,7 e 73,4
  for(let i=0;i<2048;i++)bd[i]=(bt[2*i]+bt[2*i+1])/2;
  const sr=ac.sampleRate/2,max=Math.min(1000,Math.floor(sr/grave)),min=Math.floor(sr/1300),ini=1024-max,d=yin;let soma=0,k=0;d[0]=0;
  for(let l=1;l<=max&&!k;l++){let s=0;for(let i=ini;i<ini+1024;i++){const x=bd[i]-bd[i+l];s+=x*x}soma+=s;d[l]=soma?s*l/soma:1;if(l-1>min&&d[l-1]<.18&&d[l-1]<=d[l])k=l-1}
  if(!k)return null;const a=d[k-1],b=d[k],c=d[k+1];
  return 69+12*Math.log2(sr/(k+((a-c)/(2*(a-2*b+c)||1)))/440)}
const faixaDe=m=>440*2**((m-69)/12)*anF.fftSize/ac.sampleRate; // em que ponto do espectro cai a nota
const pico=m=>maximo(bf,m);
// Acorde: cada nota tem de mostrar um harmonico que so ela tem ali. Assim a corda grave sozinha nao passa pelo power chord inteiro (a quinta ja mora nos harmonicos dela). Medido em teste/acordes.py
const HARM=Array.from({length:14},(_,k)=>12*Math.log2(k+1));
const proprios=ns=>ns.map(n=>HARM.slice(0,n<52?4:2).map(h=>n+h).filter(q=>!ns.some(m=>m!==n&&HARM.some(h=>Math.abs(q-m-h)<.7)))).filter(l=>l.length);
function temPico(m,topo,ns){
  const k=faixaDe(m),i0=Math.round(k);let i=i0;for(let j=i0-2;j<=i0+2;j++)if(bf[j]>bf[i])i=j;const v=bf[i];
  if(v<topo-36||v<bf[i-1]||v<bf[i+1])return false;
  const f=(i+(bf[i-1]-bf[i+1])/(2*(bf[i-1]-2*v+bf[i+1])||1))*ac.sampleRate/anF.fftSize;if(Math.abs(12*Math.log2(f/440)+69-m)>=.5||v<=Math.max(bf[i-4],bf[i+4])+5)return false;
  // vizinha de meio tom mais forte = casa errada (so onde a analise separa as duas)
  return k*.0595<3||[-1,1].every(d=>v>pico(m+d)+2||ns.some(n=>HARM.some(h=>Math.abs(m+d-n-h)<.4)))}
function acordeSoa(x,topo){const ns=x.alturas??=[...new Set(x.vivas.map(n=>n.n))],l=x.proprios??=proprios(ns),ok=l.filter(q=>q.some(m=>temPico(m,topo,ns))).length;return ok>=(l.length<3?l.length:Math.ceil(l.length*.6))}

// Nota solta com outras cordas ainda soando (dedilhado, solo cheio): a altura unica do YIN se perde, entao vale a nota que acabou de crescer no espectro
// Compara com o proprio som de 90 a 260 ms atras: corda que ja soava nao cresce, nota errada cresce em outro lugar. Medido em teste/dedilhado.mjs
const PASSADO=18;let fotos=[],agoraE=0;
const maximo=(b,m)=>{const k=faixaDe(m);let v=-200;for(let i=Math.floor(k-1);i<=k+1.5;i++)v=Math.max(v,b[i]??-200);return v};
function guardaFoto(t){if(fotos.length&&Math.abs(t-fotos.at(-1).t)<.012)return;const f=fotos.length<PASSADO?{b:new Float32Array(900)}:fotos.shift();f.t=t;f.b.set(bf.subarray(0,900));fotos.push(f)}
function cresceu(m,topo){
  const velhas=fotos.filter(f=>f.t<agoraE-.09&&f.t>agoraE-.26);if(!velhas.length||!temPico(m,topo,[m]))return false;
  const sobe=x=>pico(x)-Math.min(...velhas.map(f=>maximo(f.b,x)));
  // a propria nota cresceu, e pelo menos um harmonico dela junto
  return sobe(m)>=7&&[12,HARM[2],24].some(h=>faixaDe(m+h)<890&&pico(m+h)>=topo-40&&sobe(m+h)>=7)}

// ---------- cada quadro: o que soa agora contra as notas que estao na hora ----------
function escutar(){
  if(!anT)return;tolMax=Math.max(tolMax,+$('tol').value);anT.getFloatTimeDomainData(bt);
  const r=rms(3328,4096),t=agora()-atraso(),af=!$('afina').hidden,p=r>(af?.0012:.0025)?altura(af?(modo==='bass'?26:50):undefined):null;
  if(af)afinando(p);
  if(!$('ajustes').hidden){$('nivel').firstChild.style.width=barraSinal(r);$('nota').textContent=nomeNota(p)}
  if(!tocando)return;
  if(r>.004&&r>rms(1024,2560)*1.5&&t-ultOnset>.07){ultOnset=t;picos.push(t-.008);if(picos.length>40)picos.shift()}
  // Estalo da palheta: salto so nos agudos, mesmo com o volume constante
  const agudo=(a,b)=>{let s=0;for(let i=a;i<b;i++){const x=bt[i]-2*bt[i-1]+bt[i-2];s+=x*x}return Math.sqrt(s/(b-a))};
  if(r>.004&&agudo(3456,4096)>agudo(2048,3200)*1.25){if(t-Math.max(ultEstalo,ultOnset)>.07)picos.push(t-.008);ultEstalo=t}
  agoraE=t;anF.getFloatFrequencyData(bf);let topo=-Infinity;for(let i=4;i<900;i++)if(bf[i]>topo)topo=bf[i];
  const soando=x=>{
    if(!x.vivas.length)return true;
    if(x.vivas.length===1)return p!==null&&Math.abs(((p-x.vivas[0].n+6)%12+12)%12-6)<.6||r>.0025&&cresceu(x.vivas[0].n,topo);   // a altura aceita oitava
    if(r<=.0025)return false;
    return acordeSoa(x,topo)};
  // so as notas perto da hora, e as longas que ainda podem estar soando
  const J=tol(),PERDE=J+.1,i0=desde(grupos,t-maisLonga-PERDE-1),mudou=performance.now();let novas=false;
  for(let i=i0;i<grupos.length;i++){
    const x=grupos[i],gt=x.t;if(gt>t+J)break;const antes=grupos[i-1];
    if(x.r==='ok'){if(x.fim>t&&soando(x))x.viva=mudou;continue}
    if(x.r||gt<t-PERDE||!valendo(x))continue;
    const soa=soando(x),certa=(dt,rapida)=>{x.r='ok';x.fx=x.viva=mudou;x.dt=dt;x.rapida=rapida;novas=true};
    if(soa){x.q=(x.q||0)+1;x.ult=t;if(x.q===1&&!x.antes)x.m=t-.045}
    else if(!x.q||t-x.ult>.04){x.q=0;x.antes=false;x.m=undefined}   // a nota anterior calou: a proxima igual vale como nova
    if(soa&&x.q===1&&t<gt-J+.03)x.antes=true;      // ja vinha soando da nota anterior
    // Palhetada rapida na mesma nota: basta a altura certa e algum ataque recente
    const repete=!!antes&&gt-antes.t<.2&&x.vivas.length>0&&antes.igual===x.igual;
    if(soa&&t>=gt+.03&&repete&&t-Math.max(ultOnset,ultEstalo)<.3){certa(0,true);continue}
    if(!(x.q>=2))continue;
    let at;for(const q of picos)if(Math.abs(q-gt)<J&&(at===undefined||Math.abs(q-gt)<Math.abs(at-gt))&&!usado(q,x,i0,t+J+1))at=q;
    const quando=at??(x.vivas.length&&!x.antes?x.m:undefined);
    if(quando!==undefined&&Math.abs(quando-gt)<J&&(at===undefined||t>at+.03)){x.at=at;certa(repete?0:quando-gt,repete)}}
  // passou da hora sem soar: erro
  for(;proximo<grupos.length&&grupos[proximo].t<=t-PERDE;proximo++){const x=grupos[proximo];if(!x.r&&valendo(x)){x.r='x';errou(x);novas=true}}
  guardaFoto(t);if(novas)placar()}
// um ataque so serve para uma nota
const usado=(q,x,i0,fim)=>{for(let i=i0;i<grupos.length&&grupos[i].t<=fim;i++)if(grupos[i]!==x&&grupos[i].at===q)return true;return false};
// Erro: a tela da um tranco leve e a corda errada treme e fica cinza por um instante
let tranco={t:-1e9,f:0},falha=[];
function errou(x){
  const a=performance.now();for(const n of x.notas)falha[n.c]=a;
  if(a-tranco.t>350)tranco={t:a,f:a-tranco.t<1500?.45:1}}   // erros em sequencia tremem menos, para nao virar bagunca
function zerar(t=0,tudo=false){
  limpaVaia();if(tudo&&t===0){tolMax=0;pulou=soTab=false}falha=[];fotos=[];tranco={t:-1e9,f:0};zero=Math.max(0,t);proximo=0;ultOnset=ultEstalo=-9;picos=[];
  // pausou com a nota ainda por julgar: ela fica de fora da conta, e a partida continua valendo
  for(const x of grupos)if(!tudo&&x.t<t-.01){if(!x.r&&x.t>t-1)x.pausa=true}else x.pausa=x.r=x.queda=x.ult=x.q=x.m=x.at=x.dt=x.fx=x.viva=x.rapida=x.antes=undefined;placar()}

// ---------- pontos ----------
// Pontos da nota (pela dificuldade) vezes o multiplicador: sobe a cada NIVEL seguidas (ate x4) e volta ao inicio no erro
const NIVEL=8,multi=seq=>Math.min(4,1+Math.floor(seq/NIVEL));
// a partida vale pela dificuldade mais facil usada nela
const difDaPartida=()=>Math.max(0,DIFS.findIndex(d=>d[1]===(tolMax||+$('tol').value)));
function conta(){
  const f=[],ok=[],vale=DIFS[difDaPartida()][2];let seq=0,maior=0,pts=0;
  for(const x of grupos){if(!x.r)continue;f.push(x);if(x.r==='ok'){pts+=vale*multi(seq);seq++;ok.push(x);maior=Math.max(maior,seq)}else seq=0}
  return{f,ok,seq,maior,pts,x:multi(seq),pct:f.length?Math.round(100*ok.length/f.length):0,cedo:ok.filter(x=>x.dt<-.07).length,tarde:ok.filter(x=>x.dt>.07).length}}
let xAntes=1;
function placar(){
  const c=conta(),cheias=c.x===4?NIVEL:c.seq%NIVEL,p=$('placar');p.hidden=false;
  // o branco acende nota a nota: apagado no zero, no maximo e com brilho forte no x4
  const n=Math.min(1,c.seq/(3*NIVEL)),fraco=banda?170:88,l=Math.round(fraco+(255-fraco)*n**.8),a=n**1.3;
  p.className='n'+c.x+(banda?' palco':'');p.style.setProperty('--luz',`rgb(${l},${l},${l})`);
  p.style.setProperty('--brilho',a<.05?'0 0 0 #0000':`0 0 ${6+10*a}px rgba(255,255,255,${(.75*a).toFixed(2)}),0 0 ${14+46*a}px rgba(255,255,255,${(.6*a).toFixed(2)})`);
  p.innerHTML=`<b class="x x${c.x}${c.x>xAntes?' sobe':''}">x${c.x}</b><div class="seq">${Array.from({length:NIVEL},(_,i)=>`<i class="${i<cheias?'on':''}"></i>`).join('')}</div><b>${mil(c.pts)}</b>`+
    (anT?`${c.seq} seguidas<small>${c.cedo} adiantadas, ${c.tarde} atrasadas</small>`:'Conecte o instrumento<br>para pontuar');
  xAntes=c.x;mostraGalera(c)}

// ---------- resultado ----------
// parou: segundo em que a galera vaiou e a musica acabou antes da hora
function resultado(parou){
  if(!anT)return;const c=conta();if(!c.f.length)return;
  const tr={};for(const x of c.f){const k=Math.floor(x.t/10)*10;(tr[k]??=[0,0])[1]++;if(x.r==='x')tr[k][0]++}
  const pior=Object.entries(tr).filter(([,v])=>v[0]>1).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1])[0],dm=Math.round(med(c.ok.filter(x=>!x.rapida).map(x=>x.dt))*1000),fora=Math.abs(dm)>25&&c.ok.length>15;
  const k=musica.pasta+':'+parte.id,linhas=[...parou===undefined?[]:[`A galera perdeu a paciência e o show parou em ${hms(parou)} de ${hms(dur)}.`],`${c.pct}% no ${DIFS[difDaPartida()][0]}. Maior sequência: ${c.maior} notas.`,`${c.ok.length} de ${c.f.length} notas certas. ${c.cedo} adiantadas, ${c.tarde} atrasadas.`];
  if(valePassar(c)){
    if(c.pts>+(guarda('pts:'+k)??0))guarda('pts:'+k,c.pts);const antes=+(guarda('rec:'+k)??-1);
    if(c.pct>antes)guarda('rec:'+k,c.pct);linhas.push(c.pct<=antes?`Seu recorde é ${antes}%.`:antes<0?'Primeiro recorde desta música.':`Novo recorde! Antes era ${antes}%.`)}
  if(pior)linhas.push(`Trecho mais difícil: ${hms(+pior[0])}, com ${pior[1][0]} erros em ${pior[1][1]} notas.`);
  if(fora)linhas.push(`Você ficou em média ${Math.abs(dm)} ms ${dm>0?'atrasado':'adiantado'}. Se parecia certo no ouvido, é atraso do som.`);
  const bs=cria('div'),bt=(n,f)=>{const b=cria('button','',n);b.onclick=f;bs.append(b)},ganhou=parou===undefined?registrar(c):[],nome=assinar(c);
  $('fim').replaceChildren(cria('h2','',parou===undefined?mil(c.pts)+' pontos':'BOOO!'),...ganhou,momentos(parou),...linhas.map(l=>cria('p','',l)),...nome?[nome]:[],bs);confere();if(SITE)coletivo(c,bs);
  bt(origem==='carreira'?'Voltar à carreira':'Voltar',()=>$('voltar').click());
  bt(parou===undefined?'Tocar de novo':'Tentar de novo',recomecar);if(soTab)bt('Tocar no Braço',()=>{modoTab(false);$('visao').value='braco';$('visao').onchange({target:$('visao')});recomecar()});
  if(fora)bt('Corrigir escuta',e=>{$('lat').value=+$('lat').value+dm;$('lat').oninput();e.target.disabled=true});
  if(parou===undefined)bt('Ver a pista',()=>$('fim').hidden=true);$('fim').hidden=false}
// Placar do site. So vale musica inteira, sem pular, e com a tolerancia do placar
async function coletivo(c,antesDe){
  const caixa=cria('section'),k=musica.pasta+'/'+parte.id,nota=x=>caixa.append(cria('p','',x));antesDe.before(caixa);
  const porque=!valePassar(c)?'Para entrar no placar, toque a música inteira, sem pular.':tolMax>RANK?'Fora do placar: a tolerância precisa ficar em ±'+RANK+' ms ou menos.':'';
  const antes=ordem(k)[0]?.[0],manda={pasta:musica.pasta,parte:parte.id,pts:c.pts,pct:c.pct,maior:c.maior};
  const tenta=async()=>{caixa.replaceChildren();
    try{await verPlacar(porque?undefined:manda)}catch{nota('Não consegui falar com o placar.');const b=cria('button','','Tentar de novo');b.onclick=tenta;caixa.append(b);return}
    if(porque)nota(porque);const o=ordem(k),i=o.findIndex(e=>e[0]===eu);
    if(!porque&&i===0&&antes!==eu)nota('Você assumiu a liderança!');
    else if(i>0)nota('Faltam '+mil(o[i-1][1].pts-o[i][1].pts+1)+' pontos para passar '+o[i-1][0]+'.');
    const l=cria('ol');o.slice(0,8).forEach(([n,x],j)=>{const li=cria('li',n===eu?'eu':'');li.append(cria('span','',j+1),cria('span','',n),cria('span','',mil(x.pts)+' · '+x.pct+'%'));l.append(li)});caixa.append(l)};
  await tenta()}
