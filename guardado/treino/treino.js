// Treino: escolher um trecho e a velocidade, e repetir. Trechos como estavam no app/index.html (o jogo nao carrega este arquivo)

// ---- HTML: botao e painel
/*
<button id="btreino">Treino</button>
<div id="treino" class="painel" hidden><label>De <select id="de"></select></label><label>Até <select id="ate"></select></label>
<label>Velocidade <select id="vel"><option>50</option><option>60</option><option>70</option><option>80</option><option>90</option><option selected>100</option></select></label>
<label>Repetir <input id="rep" type="checkbox" checked></label><button id="comeca" class="cheio">Começar treino</button><button id="sair">Voltar à música inteira</button></div>
*/

// ---- relogio e audio na velocidade escolhida (vel vai de 0.5 a 1; treino = null ou {ini,fim} em segundos)
const agora=()=>tocando?Math.max(base,base+(ac.currentTime-inicio)*vel):base;
async function som(nome){
  const k=[musica.pasta,nome,vel].join('|');if(sons[k])return sons[k];
  const u=vel===1?url(musica,nome+'.mp3'):'/api/som?'+new URLSearchParams({pasta:musica.pasta,nome,v:Math.round(vel*100)});
  const r=await fetch(u);if(!r.ok)throw Error('áudio '+nome);const b=await ac.decodeAudioData(await r.arrayBuffer());
  const ks=Object.keys(sons);if(ks.length>5)delete sons[ks[0]];return sons[k]=b;
}

// ---- tocar o trecho em repeticao
const titulo=()=>{$('btreino').classList.toggle('on',!!treino||vel!==1);$('nome').textContent=musica.nome+(vel!==1?' '+Math.round(vel*100)+'%':'')};
async function mudarVel(v){if(v===vel)return;if(tocando)parar();vel=v;await abrir(musica,parte.id)}
async function treinar(ini,fim,v){$('fim').hidden=true;$('treino').hidden=true;if(tocando)parar();treino={ini,fim};await mudarVel(v);base=-1;titulo();await ac.resume();if(!$('play').disabled)tocar()}
const ADIANTA={50:.054,60:.035,70:.023,80:.013,90:.005}; // o audio desacelerado sai adiantado (medido, em s)
function tocar(){
  if(treino){if(base<treino.ini-2*vel-.1||base>=treino.fim)base=Math.max(0,treino.ini-2*vel);zerar(treino.ini,true)}
  else{if(base>=dur-.1){base=0}zerar(base,base===0)}
  $('fim').hidden=true;inicio=ac.currentTime+.08;
  fontes=bufs.map((b,i)=>{const f=ac.createBufferSource();f.buffer=b;f.connect(i?gr:gb);const q=base/vel-(ADIANTA[Math.round(vel*100)]||0);f.start(inicio+Math.max(0,-q),Math.max(0,q));return f});
  tocando=true;$('play').textContent='Pausar';
}
function acabou(){
  parar();if(anT)for(const x of grupos)if(!x.r&&valendo(x))x.r='x';
  if(treino&&$('rep').checked){const c=conta();if(c.f.length)$('msg').textContent='Volta anterior: '+c.pct+'%';base=-1;return tocar()}
  base=treino?treino.ini:0;resultado();
}
const valendo=x=>x.t>=zero-.01&&(!treino||x.t<treino.fim-.01);
async function recomecar(){if($('play').disabled)return;if(tocando)parar();treino=null;base=0;await ac.resume();tocar()}

// ---- botoes
  if(TREINO&&pior)bt('Treinar trecho',()=>treinar(+pior[0],Math.min(dur-1,+pior[0]+10),vel));
$('btreino').onclick=e=>{e.currentTarget.blur();painel('treino')};
$('de').onchange=()=>{if(+$('ate').value<+$('de').value)$('ate').value=$('de').value};$('ate').onchange=()=>{if(+$('ate').value<+$('de').value)$('de').value=$('ate').value};
$('comeca').onclick=()=>treinar(D.secoes[+$('de').value].t,D.secoes[+$('ate').value+1]?.t??dur-.5,+$('vel').value/100);
$('sair').onclick=async()=>{if(tocando)parar();treino=null;$('msg').textContent='';$('treino').hidden=true;await mudarVel(1);base=0;zerar(0,true);titulo()};
