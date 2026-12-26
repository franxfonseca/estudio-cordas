// A musica aberta: carrega notas e audio, toca, pausa, e os controles da tela do jogo
let musica,modo,parte,D,grupos=[],maisLonga=0,ac,bufs,sons={},fontes=[],gb,gr,tocando=false,jaTocou=false,base=0,inicio=0,dur=0,pedido=0,pulou=false;
const agora=()=>tocando?Math.max(base,base+ac.currentTime-inicio):base;

// ---------- audio e saida de som ----------
function audio(){if(!ac){ac=new AudioContext({latencyHint:'interactive'});gb=ac.createGain();gr=ac.createGain();gb.connect(ac.destination);gr.connect(ac.destination);volumes();if(saida)usarSaida(saida)}}
function volumes(){if(gb){gb.gain.value=+$('vb').value;gr.gain.value=+$('vr').value}}
// Cada saida de som tem o seu atraso: o jogo lembra a saida e o ajuste da tab de cada uma
let saida=guarda('sai')||'';
const chaveAj=()=>saida?'aj:'+saida:'aj';
function lerAj(){$('aj').value=guarda(chaveAj())??guarda('aj')??0;$('ajv').textContent=$('aj').value+' ms'}
async function usarSaida(id){
  try{await ac.setSinkId(id);saida=id}catch(e){if(id)await ac.setSinkId('').catch(()=>{});saida='';$('msg').textContent='Essa saída não abriu; usando a padrão do Windows.'}
  guarda('sai',saida);$('sai').value=saida;lerAj()}
async function listarSaidas(){
  const l=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audiooutput'&&d.label&&!['default','communications'].includes(d.deviceId));
  if(l.length){$('sai').replaceChildren(new Option('Padrão do Windows',''),...l.map(d=>new Option(d.label,d.deviceId)));$('sai').value=l.some(d=>d.deviceId===saida)?saida:''}}
async function som(m,nome){
  if(sons[nome])return sons[nome];const daVez=sons,r=await fetch(url(m,nome+'.mp3'));if(!r.ok)throw Error('áudio '+nome);
  return daVez[nome]=await ac.decodeAudioData(await r.arrayBuffer())}

// ---------- abrir ----------
async function abrir(m,id,doInicio){
  Cena.liga(false);$('cena').classList.add('fora');$('dicas').hidden=true;
  if(doInicio)modoTab(treino);const p=++pedido,t=musica===m&&!doInicio?Math.max(0,agora()):0;if(tocando)parar();audio();ac.resume();
  // o audio aberto ocupa uns 300 MB: so o da musica atual fica guardado
  if(musica?.pasta!==m.pasta){sons={};bufs=null;D=entrada=null;g.reset()}
  musica=m;parte=m.partes.find(q=>q.id===id);modo=parte.inst;for(const x of document.querySelectorAll('.tela'))x.hidden=true;$('jogo').hidden=false;$('fim').hidden=$('afina').hidden=$('ajustes').hidden=true;$('nome').textContent=m.nome;$('play').disabled=true;$('play').textContent='Carregando';
  $('partes').replaceChildren(...m.partes.map(q=>{const b=cria('button',q===parte?'on':'',rotulo(m,q));b.onclick=()=>{if(q!==parte)abrir(m,q.id)};return b}));
  let d;
  try{ // a banda e desenhada enquanto o audio abre
    const [notas,b,g,r,s]=await Promise.all([fetch(url(m,id+'.json')).then(r=>r.json()),som(m,'bass'),som(m,'guitar'),som(m,'resto'),leJson(m,'som'),prepararPalco(m)]);
    if(p!==pedido)return;d=notas;emOrdem(d.notas);d.batidas?.sort((a,b)=>a[0]-b[0]);bufs=modo==='bass'?[b,r,g]:[g,r,b];timbre(s?.[id]);
  }catch(e){if(p===pedido)$('play').textContent='Erro no '+e.message;return}
  dur=bufs[0].duration;$('pos').max=dur;volume=medir(bufs);barraDe='';focar(d.notas,dur);maisLonga=Math.max(0,...d.notas.map(n=>n.d-n.t));
  // grupo = notas que soam juntas. vivas: as que tem altura (nao abafadas); igual: para reconhecer a mesma nota repetida
  grupos=[];for(const n of d.notas){const u=grupos.at(-1);if(u&&n.t-u.t<.03)u.notas.push(n);else grupos.push({t:n.t,notas:[n]});n.g=grupos.at(-1)}
  for(const x of grupos){x.fim=Math.max(...x.notas.map(n=>n.d));x.vivas=x.notas.filter(n=>!n.x);x.igual=x.notas.map(n=>n.n).join()}
  const ult={};for(const n of d.notas){if(n.l&&ult[n.c]?.f===n.de){n.o=ult[n.c];if(n.l==='s'||n.l==='S'){n.o.vai=n;n.ini=Math.max(n.o.t,n.t-.3)}}ult[n.c]=n}
  D=d;preparaAbertura();base=t;zerar(0,true);pulou=t>0;$('play').disabled=false;$('play').textContent='Tocar'}

// ---------- a banda atras da pista: o lugar da musica na carreira. Cada musica comeca numa camera, e passa por todas as do lugar ----------
let banda=null,animo='normal';
// musica fora da carreira ganha sempre o mesmo lugar e a mesma cena, tirados do nome
const cenaDe=p=>{const k=CARREIRA.findIndex(l=>l.musicas.includes(p));if(k>=0)return [k,CARREIRA[k].musicas.indexOf(p)];const n=[...p].reduce((s,c)=>s*31+c.charCodeAt(0)>>>0,7);return [n%CARREIRA.length,(n>>>8)%5]};
// o treino acontece no quarto, com um musico so, tocando o mesmo instrumento
const palcoDe=m=>{if(!treino)return [...cenaDe(m.pasta),NOME];return ['quarto',[...m.pasta].reduce((s,c)=>s*31+c.charCodeAt(0)>>>0,7)%5,NOME,modo==='bass'?'baixo':'guitarra']};
async function prepararPalco(m){
  if(guarda('palco')==='0'){banda=null;$('palco').hidden=true;return}
  $('palco').hidden=false;Palco.monta($('palco'),...palcoDe(m));
  const p=pedido,dados=Promise.all(['palco','guitar','bass'].map(a=>leJson(m,a)));while(Palco.adianta(12)&&p===pedido)await(Palco.soEspera()?dorme(20):respira());
  const [pal,gui,bai]=await dados;if(p===pedido)banda={pasta:m.pasta,bat:pal?.bat,voz:pal?.voz||'',gui:emOrdem(gui?.notas),bai:emOrdem(bai?.notas)}}
// x4 anima a banda; metade das ultimas 8 notas erradas desanima
const veAnimo=c=>{const u=c.f.slice(-8);animo=u.length>5&&u.filter(x=>x.r==='x').length>=4?'triste':c.x===4?'festa':'normal'};
function mostraBanda(t,ms){
  if(!banda)return;Palco.adianta(3);if(banda.de!==D){banda.de=D;banda.bat??=(D.batidas||[]).map(([t],i)=>[t,i%2?'c':'b']); // musica sem palco.json: bumbo e caixa alternam no tempo
    banda.bat=[...entrada.conta.map(c=>[c.t,'h']),...banda.bat.filter(b=>b[0]>=entrada.som-.1)]} // na contagem, o baterista marca
  Palco.quadro({...banda,...treino?{gui:D.notas,bai:D.notas}:{},t,tocando,abertura:cameraDaAbertura(),batidas:D.grade,secoes:D.secoes,animo:anT?animo:'normal',erro:ms-tranco.t<420?(treino?'solo':modo==='bass'?'baixo':'guitarra'):''})}
let ajeita;addEventListener('resize',()=>{barraDe='';clearTimeout(ajeita);ajeita=setTimeout(()=>{if(banda&&!$('jogo').hidden)Palco.monta($('palco'),...palcoDe(musica))},120)});

// ---------- tocar ----------
function parar(){base=Math.max(0,agora());tocando=false;fontes.forEach(f=>f.stop());fontes=[];$('play').textContent='Tocar'}
function tocar(){
  if(base>=dur-.1)base=0;zerar(base,base===0);$('fim').hidden=$('afina').hidden=true;inicio=ac.currentTime+.08;
  // do comeco, o tempo parte de antes do zero: e a abertura, com a contagem
  const abre=base===0;if(abre){if(jaTocou)cheia=false;jaTocou=true;base=tempos().ini}
  fontes=bufs.map((b,i)=>{const f=ac.createBufferSource();f.buffer=b;f.connect(i?gr:gb);f.start(inicio+Math.max(0,-base),Math.max(0,base));return f});if(abre)fontes.push(...sonsDaConta());
  tocando=true;$('play').textContent='Pausar'}
function acabou(){parar();if(treino){base=0;return}if(anT)for(const x of grupos)if(!x.r&&valendo(x))x.r='x';base=0;resultado()}
async function recomecar(){if($('play').disabled)return;if(tocando)parar();base=0;await ac.resume();tocar()}
// no treino, pausar deixa o cursor onde estava na tela: o som guardado para a saida ainda nao tinha sido ouvido
async function alternar(){if($('play').disabled)return;await ac.resume();if(!tocando)return tocar();parar();if(treino)base=Math.max(0,base-$('aj').value/1000)}
// vai para um ponto da musica: a partida deixa de valer
function pula(t){const v=tocando;if(v)parar();base=t;pulou=true;zerar(t);if(v)tocar()}

// ---------- paineis ----------
function painel(id,abre=$(id).hidden){for(const p of ['som','ajustes'])$(p).hidden=!(p===id&&abre)} // um aberto por vez
// Sugestao de som: so mostra, nao mexe na pedaleira nem no jogo
function timbre(s){
  $('bsom').hidden=!s;if(!s){$('som').hidden=true;return}
  $('som').replaceChildren(cria('p','',s.resumo),...s.itens.map(i=>{
    const d=cria('div','e'+(i.nivel===0?' nao':'')),t=cria('div','t');t.append(cria('b','',i.nome));
    if(i.nivel!==undefined){const b=cria('div','b'),v=cria('i');v.style.width=i.nivel*10+'%';b.append(v);t.append(cria('span','',i.nivel===0?'Sem':i.nivel<4?'Pouco':i.nivel<7?'Médio':'Bastante'),b)}
    d.append(t);if(i.dica)d.append(cria('div','',i.dica));if(i.g2nu)d.append(cria('small','',i.g2nu));return d}),
    cria('small','','São pontos de partida: ajuste de ouvido, e o volume (Level) no seu amp.'))}

// ---------- controles ----------
// clicar num botao nao pode deixar o foco nele: o espaco e do Tocar
const botao=(id,f)=>$(id).onclick=e=>{e.currentTarget.blur();f()};
botao('play',alternar);botao('recomeca',recomecar);botao('ouvir',()=>conectar());botao('bsom',()=>painel('som'));botao('bajustes',()=>painel('ajustes'));
$('vb').oninput=$('vr').oninput=volumes;$('pos').oninput=()=>pula(+$('pos').value);
$('vpalco').checked=guarda('palco')!=='0';$('vpalco').onchange=e=>{guarda('palco',e.target.checked?1:0);e.target.blur();if(musica&&D)prepararPalco(musica)};
$('visao').value=guarda('visao')==='tab'?'tab':'braco';$('visao').onchange=e=>{guarda('visao',e.target.value);e.target.blur()};
$('tol').append(...DIFS.map(([n,ms])=>new Option(n+' (±'+ms+' ms)',ms)));
const mudaDif=i=>{$('tol').selectedIndex=i;guarda('dif',i)};mudaDif(+(guarda('dif')??1));$('tol').onchange=e=>{mudaDif(e.target.selectedIndex);e.target.blur()};
// A pontuacao passou a somar o ajuste da tab: desconta uma vez de quem ja tinha compensado na Escuta
if(!guarda('latv2')){if(+guarda('lat')>100)guarda('lat',Math.max(20,+guarda('lat')-Math.max(0,+guarda('aj'))));guarda('latv2',1)}
$('lat').value=guarda('lat')??20;$('lat').oninput=()=>{$('latv').textContent=$('lat').value+' ms';guarda('lat',$('lat').value)};$('lat').oninput();
$('aj').oninput=()=>{$('ajv').textContent=$('aj').value+' ms';guarda(chaveAj(),$('aj').value)};lerAj();listarSaidas();
$('ent').onchange=()=>conectar($('ent').value);$('sai').onchange=async()=>{audio();await usarSaida($('sai').value);ligaVolta()};
onkeydown=e=>{
  if($('jogo').hidden)return;const solta=!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey,campo=/INPUT|SELECT/.test(e.target.tagName);
  if(e.code==='Space'){e.preventDefault();alternar()}
  if(e.code==='KeyR'&&solta&&!$('cortina').className)recomecar();
  if(treino){const s={ArrowLeft:[-1],ArrowRight:[1],ArrowUp:[-1,1],ArrowDown:[1,1]}[e.code];if(s&&!campo&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();anda(...s)}return}
  if(e.code==='KeyT'&&solta&&!campo&&$('fim').hidden)modoTab(!naTab());
  if((e.code==='ArrowRight'||e.code==='ArrowLeft')&&!campo){$('aj').value=+$('aj').value+(e.code==='ArrowRight'?10:-10);$('aj').oninput()}};
