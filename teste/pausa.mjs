// Pausar no meio nao pode invalidar a partida; pular um trecho, sim. O relogio da musica e adiantado para o teste ser rapido.
import { abre, dorme } from './navegador.mjs';
const { js, fecha, erros } = await abre({ webgl: false, limite: 70 }); let ruim = 0;
await js("audio();vaiar=()=>{};anT=ac.createAnalyser();anT.fftSize=4096;anF=ac.createAnalyser();anF.fftSize=8192;bf=new Float32Array(4096);0");
await js("(async()=>{jogar(musicas.find(x=>x.pasta==='dosed'),'bass');for(let i=0;i<400&&$('play').disabled;i++)await new Promise(r=>setTimeout(r,50))})()"); await dorme(800);
// ANTIGO=1 volta a regra que falhava, para provar que o teste acha o problema
if (process.env.ANTIGO) await js("{const z=zerar;zerar=(a,b)=>{z(a,b);for(const x of grupos)x.pausa=undefined}};0");
const caso = async (nome, vale, meio) => {
  await js("guarda('hist','[]');recomecar()"); await dorme(300);
  await js("window.ate=s=>{inicio-=s-agora()};window.pausa=async i=>{ate(grupos[i].t+.03);await new Promise(r=>setTimeout(r,70));await alternar();await new Promise(r=>setTimeout(r,120));await alternar()};0");
  await js(`(async()=>{${meio}})()`); await dorme(150); await js('ate(dur-.3);0'); await dorme(1500);
  const r = await js("({n:historia().length,fim:!$('fim').hidden,falta:grupos.filter(x=>!x.r).length,txt:$('fim').textContent.includes('Não valeu')})");
  const ok = r.fim && r.n === (vale ? 1 : 0); if (!ok) ruim++; console.log(ok ? 'ok  ' : 'RUIM', nome, JSON.stringify(r));
};
await caso('sem pausa', true, '');
await caso('uma pausa logo depois da nota', true, 'await pausa(40)');
await caso('tres pausas', true, 'await pausa(40);await pausa(90);await pausa(150)');
await caso('pulou um trecho', false, 'ate(20);pula(60)');
await caso('pausa e pulou', false, 'await pausa(40);pula(60)');
await caso('tocou sem instrumento e ligou depois', false, 'const a=anT;anT=null;ate(40);await new Promise(r=>setTimeout(r,200));await alternar();anT=a;await alternar()');
console.log(ruim ? 'FALHOU' : 'tudo certo', erros.slice(0, 3)); await fecha(); process.exit(ruim ? 1 : 0);
