// A contagem de cada musica, sem tela: numeros em ordem, espaco igual ao da batida, e o som entrando logo depois do ultimo. node teste/abertura.mjs
import fs from 'node:fs';
const s = fs.readFileSync('app/abertura.js', 'utf8').replace(/\r/g, ''), contagem = new Function(s.slice(s.indexOf('function contagem'), s.indexOf('// o som comeca')) + 'return contagem')();
let falhas = 0, n = 0; const ok = (c, ...t) => { if (!c) { falhas++; console.log('FALHOU', ...t) } };
for (const m of fs.readdirSync('musicas')) for (const q of ['guitar', 'bass']) { let d; try { d = JSON.parse(fs.readFileSync(`musicas/${m}/${q}.json`)) } catch { continue }
  const b = d.batidas?.sort((x, y) => x[0] - y[0]); for (const som of [0, .1, .4, .9, Math.max(0, Math.min(...d.notas.map(x => x.t)))]) { const { conta: c, p, grade } = contagem(b, som), u = c.at(-1); n++;
    ok(c.length >= 3 && c.length <= 11, m, q, som, 'numeros', c.length); ok(c[0].n === 1, m, q, som, 'comeca no 1'); ok(u.t < som && som - u.t < p * 1.7 + .12, m, q, som, 'o ultimo numero ficou longe do som', (som - u.t).toFixed(2), 'batida', p.toFixed(2));
    for (let i = 1; i < c.length; i++) ok(c[i].t > c[i - 1].t && (c[i].n === 1 || c[i].n === c[i - 1].n + 1), m, q, som, 'ordem'); ok(grade.every((x, i) => !i || x[0] >= grade[i - 1][0]), m, q, 'grade fora de ordem') } }
const vazia = contagem([], 0); ok(vazia.conta.length === 4, 'musica sem batidas'); console.log(n, 'casos,', falhas ? falhas + ' falhas' : 'tudo certo'); process.exit(falhas ? 1 : 0);
