// A historia nas trocas de lugar: quem ja jogou ve a que ficou para tras; quem passa o encore ve a cena e cai no lugar novo; o fim toca depois do ultimo. node teste/historia_troca.mjs atras|encore|fim
import { abre, camarim, dorme } from './navegador.mjs';
const caso = process.argv[2] || 'atras', { js, foto, tecla, fecha, erros } = await abre({ limite: 60, historia: true });
const ve = async q => console.log(q.padEnd(38), await js("JSON.stringify({tela:telaAtual,cena:cenaNoAr?.i,historia:!$('historia').hidden,jogo:!$('jogo').hidden,lugar,vistas:guarda('vistas'),placa:$('cortina').textContent})")), espera = async (x, t = 12000) => { for (let i = 0; i < t / 100; i++) { if (await js(x) === true) return; await dorme(100) } console.log('NAO CHEGOU:', x) };
const livre = "$('historia').hidden&&!$('cortina').className&&telaAtual==='carreira'&&!$('carreira').hidden", noAr = '!!cenaNoAr&&cenaNoAr.i>=0&&!$("cortina").className';
// passa(n): passa os n primeiros lugares inteiros; menos: deixa de fora o ultimo encore
await js(`window.passa=(n,menos)=>{const p={guitar:{},bass:{}};CARREIRA.slice(0,n).forEach((l,k)=>l.musicas.forEach((m,i)=>{if(!(menos&&k===n-1&&i===l.musicas.length-1))p.guitar[m]={pct:80,pts:1000}}));guarda('carreira',JSON.stringify(p))};inst='guitar';0`); await camarim(js);
if (caso === 'atras') {
  await js("passa(1);guarda('vistas','[\"abertura\"]')"); await js("ir('carreira');0"); await espera(noAr); await ve('ja tinha passado: toca a pendente'); await tecla('Escape'); await espera(livre); await dorme(900); await ve('caiu no lugar mais novo'); await foto('troca_atras');
  await js("ir('inicio');0"); await dorme(1200); await js("ir('carreira');0"); await dorme(1500); await ve('nao repete');
  await js("passa(3);guarda('vistas','[\"abertura\",\"bar\"]');ir('inicio');0"); await dorme(1200); await js("ir('carreira');0"); await espera(noAr); await ve('duas pendentes: a mais antiga'); await tecla('Escape'); await espera(noAr + "&&vistas().length===3"); await ve('emenda na seguinte'); await tecla('Escape'); await espera(livre); await dorme(900); await ve('chegou');
} else {
  const n = caso === 'fim' ? 8 : 2; await js(`passa(${n},true);guarda('vistas',JSON.stringify(CENA_DE.slice(0,${n})));ir('carreira');0`); await espera(livre); await dorme(1200); await ve('antes do encore');
  // finge a partida do encore: entra no jogo, marca como passado e sai pelo botao
  console.log(await js(`(async()=>{const l=CARREIRA[${n - 1}],nome=l.musicas.at(-1),m=musicas.find(m=>m.pasta===nome)||musicas[0];jogar(m,m.partes.find(p=>p.inst==='guitar').id);for(let i=0;i<150&&($('cortina').className||$('jogo').hidden);i++)await new Promise(r=>setTimeout(r,100));passa(${n});if(${n}<8)novoLugar=${n};return 'no jogo '+!$('jogo').hidden})()`));
  await js("$('voltar').onclick();0"); await espera(noAr); await ve('voltou do encore: a cena toca'); await dorme(600); await tecla('Escape'); await espera(livre); await dorme(1000); await ve('depois da cena'); await foto('troca_' + caso); await dorme(2200); await ve('ficou parado ali');
  console.log('botoes', await js("[...document.querySelectorAll('.rever')].map(b=>b.textContent).join(', ')")); await js("[...document.querySelectorAll('.rever')].at(-1).click()"); await espera(noAr); await ve('rever'); await tecla('Escape'); await espera(livre); await ve('voltou');
}
console.log('erros', erros); await fecha(); process.exit(0);
