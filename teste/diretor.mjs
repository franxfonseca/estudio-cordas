// O diretor das cameras, sem tela: corre uma musica inteira de mentira e confere as regras. node teste/diretor.mjs
import fs from 'node:fs';
import { Diretor, QPS } from '../fonte/diretor.mjs';
import { LUGARES } from '../fonte/lugares/todos.mjs';
import { daViagem, caminho } from '../fonte/cenario.mjs';
let falhas = 0; const ok = (c, ...t) => { if (!c) { falhas++; console.log('FALHOU', ...t) } };
for (const m of fs.readdirSync('musicas')) for (const demora of [1, 9]) { let d; try { d = JSON.parse(fs.readFileSync(`musicas/${m}/guitar.json`)) } catch { continue }
  const L = LUGARES[m.length % 8], n = m.length % L.cams.length, pronto = new Map([[n, 0]]); let agora = 0, vg = null;
  const D = new Diretor({ cams: L.cams.length, inicio: n, viaja: (a, b) => daViagem(L, a, b), palco: { pede: n => { if (!pronto.has(n)) pronto.set(n, agora + demora) }, pedeViagem: () => { vg = agora + demora * 2 }, tem: n => pronto.get(n) <= agora, temViagem: () => vg !== null && vg <= agora ? 30 : 0, chegou: () => { vg = null } } });
  const bat = d.batidas.map(b => b[0]), fim = bat.at(-1), usos = {}, trocas = []; let ant = n, corte = 0, vi = 0, era = false;
  for (agora = 0; agora < fim; agora += 1 / 60) { const q = D.quadro(agora, { ...d, animo: agora > fim * .6 ? 'festa' : 'normal' }); if (q.viagem !== undefined) { if (!era) { vi++; trocas.push(agora); ok(daViagem(L, q.a, q.b), m, 'viagem proibida') } era = true; continue }
    ok(q.zoom >= 1 && q.zoom < 1.06, m, 'zoom', q.zoom); usos[q.n] = (usos[q.n] || 0) + 1 / 60; if (q.n !== ant) { if (!era) { corte++; trocas.push(agora); ok(D.comp.some(t => Math.abs(t - agora) < .05), m, 'corte fora do compasso', agora) } ant = q.n } era = false }
  const vaos = trocas.slice(1).map((t, i) => t - trocas[i]); ok(Object.keys(usos).length === L.cams.length, m, 'cameras usadas', Object.keys(usos)); ok(Math.min(...vaos) > 2.5, m, 'troca rapida demais', Math.min(...vaos)); ok(vi >= 3, m, 'poucas viagens', vi);
  D.quadro(20, d); D.quadro(5, d); const q = D.quadro(0, d); ok(q.n === n, m, 'recomecar volta a primeira camera'); if (demora === 1) console.log(m.padEnd(36), 'cortes', corte, 'viagens', vi, 'vao medio', (vaos.reduce((a, b) => a + b, 0) / vaos.length).toFixed(1), 'maior', Math.max(...vaos).toFixed(1)) }
LUGARES.forEach((L, k) => { const p = []; L.cams.forEach((A, a) => L.cams.forEach((B, b) => { if (a < b && daViagem(L, a, b)) { p.push(a + '-' + b); for (const u of [0, 1]) { const V = caminho(L, A, B, u), C = u ? B : A; ok(V.de.every((x, i) => Math.abs(x - C.de[i]) < 1e-6), k, a, b, 'ponta fora do lugar') } } })); console.log('lugar', k, 'viagens possiveis', p.join(' ')) });
console.log(falhas ? falhas + ' falhas' : 'tudo certo'); process.exit(falhas ? 1 : 0);
