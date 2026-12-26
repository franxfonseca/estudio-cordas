// Pausar nao pode tirar nada da partida, e a volta conta 1 2 3 4. Tambem: menu de pausa, teclas e botoes. O relogio da musica e adiantado para o teste ser rapido
import { abre, dorme } from './navegador.mjs';
const { js, tecla, fecha, erros } = await abre({ webgl: false, limite: 90 }); let ruim = 0;
const diz = (nome, ok, extra = '') => { if (!ok) ruim++; console.log(ok ? 'ok  ' : 'RUIM', nome, typeof extra === 'string' ? extra : JSON.stringify(extra)) };
await js("audio();vaiar=()=>{};anT=ac.createAnalyser();anT.fftSize=4096;anF=ac.createAnalyser();anF.fftSize=8192;bf=new Float32Array(4096);0");
const abreMusica = async (de, m, i) => { await js(`telaAtual='${de}';(async()=>{jogar(musicas.find(x=>x.pasta==='${m}'),'${i}');for(let i=0;i<400&&($('play').disabled||$('cortina').className);i++)await new Promise(r=>setTimeout(r,50))})()`); await dorme(300) };
await abreMusica('carreira', 'dosed', 'bass');
await js("window.zz=ms=>new Promise(r=>setTimeout(r,ms));window.ate=s=>{inicio-=s-agora()};window.volta1=()=>{inicio-=Math.max(0,retoma.de-.05-agora())};window.pausa=async i=>{ate(grupos[i].t+.03);await zz(70);await alternar();await zz(60);await alternar();await zz(60);volta1();await zz(120)};0");
const ve = () => js("({menu:noMenu(),tocando,base:+base.toFixed(2),dentro:$('pausa').classList.contains('dentro'),foco:document.activeElement?.id||'',jogo:!$('jogo').hidden})");
const caso = async (nome, vale, meio) => {
  await js("guarda('hist','[]');recomecar()"); await dorme(300); await js(`(async()=>{${meio}})()`); await dorme(150); await js('ate(dur-.3);0'); await dorme(1300);
  const r = await js("({n:historia().length,fim:!$('fim').hidden,falta:grupos.filter(x=>!x.r).length})"); diz(nome, r.fim && r.n === (vale ? 1 : 0) && (!vale || !r.falta), r) };
await caso('sem pausa', true, '');
await caso('uma pausa logo depois da nota', true, 'await pausa(40)');
await caso('tres pausas', true, 'await pausa(40);await pausa(90);await pausa(150)');
await caso('pausou de novo durante a contagem', true, 'ate(grupos[60].t+.03);await zz(70);await alternar();await alternar();await zz(200);await alternar();await alternar();await zz(60);volta1();await zz(100)');
await caso('pulou um trecho', false, 'ate(20);pula(60)');
await caso('pausa e pulou', false, 'await pausa(40);pula(60)');
await caso('tocou sem instrumento e ligou depois', false, 'const a=anT;anT=null;ate(40);await zz(200);await alternar();anT=a;await alternar()');
// a contagem: o ponto da volta, as quatro batidas, e o que ja foi julgado continua julgado
await js('recomecar()'); await dorme(200);
const v = await js("(async()=>{ate(30);await zz(150);for(const x of grupos)if(x.t<29)x.r='ok';const antes=grupos.filter(x=>x.r).length,pts=conta().pts;await tocando&&0;await alternar();const parou=base;await zz(80);await alternar();const nums=[],t0=performance.now();while(agora()<retoma.de+.1&&performance.now()-t0<9000){const n=$('conta').hidden?0:+$('conta').textContent;if(n&&n!==nums.at(-1))nums.push(n);await zz(20)}return {parou:+parou.toFixed(2),de:+retoma.de.toFixed(2),nums,naBatida:retoma.conta.every(c=>D.grade.some(b=>b[0]===c.t)),passo:+(retoma.conta[1].t-retoma.conta[0].t).toFixed(2),seg:+((performance.now()-t0)/1000).toFixed(1),pts,depois:conta().pts,antes,jul:grupos.filter(x=>x.r).length}})()");
diz('conta 1 2 3 4 nas batidas', v.nums?.join('') === '1234' && v.naBatida, v); diz('volta de onde parou, com os pontos', v.parou - v.de < 1.2 && v.de <= v.parou + .01 && v.depois === v.pts);
// teclas
await tecla('Escape'); await dorme(150); let q = await ve(); diz('Esc pausa e abre o menu', q.menu && !q.tocando && q.foco === 'continua', q); const b0 = q.base;
await tecla('ArrowDown'); await tecla('ArrowDown'); q = await ve(); diz('setas andam', q.foco === 'bafina', q);
await js("$('bajustes').click()"); q = await ve(); diz('Ajustes abre dentro do menu', q.dentro && await js("$('ajustes').offsetHeight>100&&$('opc').offsetHeight===0"), q);
diz('Rodie-boy nos ajustes', await js("figura===figuras.fita")); await tecla('Escape'); q = await ve(); diz('Esc volta as opcoes', q.menu && !q.dentro, q);
await js("$('bafina').click()"); await dorme(100); diz('Afinador abre por cima', await js("!$('afina').hidden&&noMenu()&&figura===figuras.baixo")); await tecla('Escape'); q = await ve(); diz('Esc fecha so o afinador', q.menu && await js("figura===figuras.oi") && await js("$('afina').hidden"), q);
await tecla('KeyT'); await tecla('ArrowRight'); q = await ve(); diz('T nao faz nada, e a partida segue valendo', q.menu && q.base === b0 && !(await js('pulou')) && !(await js("!!$('btab')||!!$('visao')")));
await tecla('Escape'); await dorme(150); q = await ve(); diz('Esc continua a musica', !q.menu && q.tocando, q);
await tecla('Space'); await dorme(100); q = await ve(); diz('espaco pausa', q.menu); await tecla('Space'); await dorme(100); q = await ve(); diz('espaco continua', !q.menu && q.tocando);
await js("$('play').click()"); await dorme(100); await js("$('voltar').click()"); await dorme(1600); diz('Sair volta a carreira', await js("$('jogo').hidden&&telaAtual==='carreira'"));
await js("ir('opcoes');0"); await dorme(900); diz('Ajustes aparece em Opcoes', await js("$('ajustes').offsetHeight>100"));
// treino: pausar deixa o cursor livre, e o menu abre no botao
await js("ir('treino');0"); await dorme(900); await abreMusica('treino', '505', 'guitar'); diz('treino usa a tablatura', await js("treino&&!!folhaTab"));
await js('alternar();0'); await dorme(300); await js('ate(20);0'); await dorme(100); await js('alternar()'); q = await ve(); diz('treino: pausar nao abre menu', !q.menu && !q.tocando, q);
await js("$('bmenu').click()"); q = await ve(); diz('treino: Menu abre', q.menu, q); await tecla('Escape'); q = await ve(); diz('treino: Esc fecha e fica parado', !q.menu && !q.tocando && q.jogo, q);
await js('alternar()'); await dorme(200); diz('treino: volta contando', await js('contandoVolta()&&agora()<retoma.de'));
console.log(ruim ? ruim + ' ruim' : 'tudo certo', erros.slice(0, 5)); await fecha(); process.exit(ruim ? 1 : 0);
