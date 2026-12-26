// O medidor da galera, sem tela: quem vai mal por um trecho curto se salva, quem vai muito mal sem reagir e vaiado. node teste/galera.mjs
import fs from 'node:fs';
const s = fs.readFileSync('app/galera.js', 'utf8').replace(/\r/g, ''), curticao = new Function(s.slice(s.indexOf('const VERDE'), s.indexOf('// ---------- o medidor')) + 'return curticao')();
let sem = 5; const al = () => (sem = sem * 16807 % 2147483647) / 2147483647, casos = {}, R = [];
for (const m of fs.readdirSync('musicas')) for (const q of ['guitar', 'bass']) { let d; try { d = JSON.parse(fs.readFileSync(`musicas/${m}/${q}.json`)) } catch { continue } const g = []; for (const n of d.notas.sort((a, b) => a.t - b.t)) if (!g.length || n.t - g.at(-1).t >= .03) g.push({ t: n.t }); R.push([m, q, g]) }
// acerta(x, i, lista) diz a chance de acertar; devolve em quantas musicas houve vaia e quando
function roda(nome, acerta, vezes = 1) { let v = 0, n = 0; const quando = []; for (const [, , g] of R) for (let k = 0; k < vezes; k++) { n++; let caiu = null; const l = g.map((x, i) => ({ t: x.t, r: al() < acerta(x, i, g) ? 'ok' : 'x' })); // so olha de 3 em 3 notas, para correr rapido
      for (let i = 12; i <= l.length; i += 3) if (curticao(l.slice(0, i)).vaia) { caiu = l[i - 1].t - g[0].t; break } if (caiu !== null) { v++; quando.push(caiu) } }
  casos[nome] = v / n; quando.sort((a, b) => a - b); console.log(nome.padEnd(44), (100 * v / n).toFixed(0).padStart(3) + '% vaiadas', quando.length ? 'aos ' + quando[quando.length >> 1].toFixed(0) + ' s (menor ' + quando[0].toFixed(0) + ')' : '') }
for (const p of [1, .7, .6, .5, .4, .3, .2, .1, 0]) roda('acerta sempre ' + p * 100 + '%', () => p);
const meio = g => g[g.length >> 1].t; roda('90%, mas erra tudo por 10 s no meio', (x, i, g) => x.t >= meio(g) && x.t < meio(g) + 10 ? 0 : .9); roda('90%, mas erra tudo por 40 s no meio', (x, i, g) => x.t >= meio(g) && x.t < meio(g) + 40 ? 0 : .9);
roda('erra tudo 15 s no comeco, depois 80%', (x, i, g) => x.t < g[0].t + 15 ? 0 : .8);
const ok = casos['acerta sempre 70%'] === 0 && casos['acerta sempre 60%'] === 0 && casos['acerta sempre 50%'] < .06 && casos['acerta sempre 0%'] > .95 && casos['90%, mas erra tudo por 10 s no meio'] === 0 && casos['erra tudo 15 s no comeco, depois 80%'] < .08; console.log(ok ? 'tudo certo' : 'FALHOU'); process.exit(ok ? 0 : 1);
