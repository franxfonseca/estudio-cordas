// O foco do braco, sem tela: em todas as musicas prontas, nenhuma nota pode ficar fora da escala. node teste/foco.mjs
import fs from 'node:fs';
const s = fs.readFileSync('app/pista.js', 'utf8'), a = s.indexOf('const FOCO='), b = s.indexOf('function visao()'), { focar, ve } = new Function('JANELA', s.slice(a, b) + ';return{focar,ve:t=>[foco(focoA,t),foco(focoB,t)]}')(3);
let falhas = 0;
for (const m of fs.readdirSync('musicas')) for (const arq of fs.readdirSync('musicas/' + m).filter(f => /^(guitar|bass)(_\d)?\.json$/.test(f))) {
  const n = JSON.parse(fs.readFileSync(`musicas/${m}/${arq}`)).notas.sort((x, y) => x.t - y.t); if (!n.length) continue; const dur = Math.max(...n.map(x => x.d)) + 5; focar(n, dur); let fora = 0;
  for (const x of n) if (x.f) for (const t of [x.t - 2.4, x.t - 1, x.t, x.d]) { if (t < 0) continue; const [A, B] = ve(t); if (x.f - 1 < A - .02 || x.f > B + .02) fora++ }
  let em8 = 0, soma = 0, q = 0, mov = 0, para = true, vmax = 0; for (let t = 0; t < dur; t += .05) { const [A, B] = ve(t), [C, D] = ve(t + .05), v = Math.max(Math.abs(C - A), Math.abs(D - B)) * 20; q++; soma += B - A; if (B - A < 8.01) em8++; vmax = Math.max(vmax, v); if (v > .05 && para) mov++; para = v <= .05; if (B - A < 7.99) fora++ }
  if (fora) falhas++; if (fora || !/_/.test(arq)) console.log(m.padEnd(28), arq.padEnd(12), 'em 8 casas', String(Math.round(em8 / q * 100)).padStart(3) + '%', 'media', (soma / q).toFixed(1).padStart(4), 'antes', Math.max(12, ...n.map(x => x.f)), 'movimentos/min', (mov / dur * 60).toFixed(1), fora ? 'FORA ' + fora : '') }
console.log(falhas ? falhas + ' com falha' : 'tudo certo'); process.exit(falhas ? 1 : 0);
