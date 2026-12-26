// Rodie-boy: roadie, narrador e amigo da banda. Mullet loiro, bigode ralo e dente separado.
// Origem no chao entre os pes, como a banda. Maos em relacao ao quadril; a cabeca e desenhada com 200 de largura e reduzida.
import { TINTA, ret, elipse, curva, traco, forma, dentro, letra } from '../traco.mjs';
import { caveira } from '../pichacao.mjs';
import { pecaN, tubo, tom, com, dobra, maoN, QUADRIL } from '../ferramentas.mjs';
import { rosto, olhos, mecha } from '../nanquim.mjs';
import { MEIO, INCL, guitarra } from '../instrumentos.mjs';
export const PELE_R = '#efb98e'; const LOIRO = '#e9b93c', LUZ = '#fff0a8', RAIZ = '#8a5a1c';
const cabeca = (k, f) => com(k, 0, -37, 0, () => f(k), .3);
// jeito: roupa 'pizza' | 'equipe'; olho e boca; inc = tronco, cab = cabeca (radianos); vento = cabelo voando; e, d = [x, y, lado do cotovelo] de cada mao; pes = [[x, y], [x, y]]
export function rodie(k, { roupa = 'equipe', olho = 'abre', boca = 'riso', inc = 0, cab = 0, abaixa = 0, vento = 0, e = [-58, 6, 1], d = [58, 6, -1], pes = [[-34, 0], [34, 0]], bone = roupa === 'pizza', atras = '', semPernas, vira = 1, noPeito, pega, colete, toca, peruca } = {}) {
  const Q = QUADRIL + abaixa, pizza = roupa === 'pizza', camisa = pizza ? '#e23a3f' : '#4a4068', V = vento;
  const perna = (l, [x, y]) => { const q = [l * 14, Q + 4], f = [x, y - 16], j = dobra(q, f, 84, 82, -l * vira), u = [(j[0] - q[0]) * .92 + q[0], (j[1] - q[1]) * .92 + q[1]];
    pecaN(k, tubo([j, [(j[0] + f[0]) / 2 + l * 2, (j[1] + f[1]) / 2], f], [12, 13, 9]), PELE_R, 4.6, () => { const m = p => [j[0] + (f[0] - j[0]) * p, j[1] + (f[1] - j[1]) * p]; for (const p of [.18, .3]) { const [a, b] = m(p); traco(k, [[a - 5, b - 3], [a - 2, b + 4]], 1.8, RAIZ, false) } });
    const c = p => [j[0] + (f[0] - j[0]) * p, j[1] + (f[1] - j[1]) * p]; pecaN(k, tubo([c(.5), c(.78), f], [13, 13, 11]), '#f6ead0', 4.2, () => { for (const p of [.56, .66]) { const [a, b] = c(p); traco(k, [[a - 18, b - 1], [a + 18, b + 2]], 4, pizza ? '#d8323c' : '#3aa657', false) } });
    pecaN(k, tubo([q, [(q[0] + u[0]) / 2, (q[1] + u[1]) / 2], u], [22, 23, 22]), '#b08d4f', 5, () => { const [a, b] = [(q[0] + u[0] * 2) / 3 + l * 5, (q[1] + u[1] * 2) / 3]; forma(k, ret(a - 11, b - 12, 22, 24), '#c9a562', 3); forma(k, ret(a - 12, b - 14, 24, 8), '#8a6a34', 2.6) });
    com(k, x, y, 0, () => { pecaN(k, curva([[-15, -30], [12, -30], [15, -16], [31, -10], [33, -1], [-16, -1], [-17, -12]], true, 4), pizza ? '#f6ead0' : '#6b3d22', 4.6); forma(k, ret(-18, -6, 53, 8), pizza ? '#d8323c' : '#15101c', 3); for (const h of [-24, -17]) traco(k, [[-3, h], [11, h + 3]], 2.4, pizza ? '#d8323c' : '#f1d9a0', false) }, vira < 0 || l < 0 && vira === 1 ? -1 : 1, 1) };
  if (!semPernas) { perna(-1, pes[0]); perna(1, pes[1]) }
  com(k, 0, Q, inc, () => {
    const braco = (l, m) => { const o = [l * 38, -106], j = dobra(o, m, 58, 56, m[2] ?? (m[1] < -92 ? l : -l)); pecaN(k, tubo([o, [(o[0] + j[0]) / 2, (o[1] + j[1]) / 2], j, m], [11, 11, 9.5, 6.5]), PELE_R, 4.6); const n = p => [o[0] + (j[0] - o[0]) * p, o[1] + (j[1] - o[1]) * p]; pecaN(k, tubo([n(-.2), n(.22), n(.62)], [15, 17, 17]), camisa, 4.8, () => { if (pizza) { const [a, b] = n(.54), [x, y] = n(.6), g = [-(y - b) * 6, (x - a) * 6]; traco(k, [[a - g[0], b - g[1]], [a + g[0], b + g[1]]], 6, '#ffc93a', false) } }); pega?.(l, m, k); maoN(k, m[0], m[1], PELE_R, l < 0 ? 2.7 : .4) };
    const cabelo = () => com(k, 0, -126, cab, () => cabeca(k, () => { for (const [x, y, w] of [[-96, 150, 30], [96, 150, 30], [-62, 196, 32], [62, 196, 32], [-20, 216, 34], [26, 212, 34]]) mecha(k, [[x * .7, -60], [x * 1.05 + V * 26, 40], [x * 1.12 + V * 110, y * .62 - Math.abs(V) * 24], [x * 1.18 + V * 210, y - Math.abs(V) * 130]], [w, w * .95, w * .7], LOIRO, LUZ) }));
    if (V < .4) cabelo(); if (atras.includes('e')) braco(-1, e); if (atras.includes('d')) braco(1, d); if (V >= .4) cabelo();
    // camiseta larga demais para ele
    const t = curva([[-43, -116], [-15, -127], [15, -127], [43, -116], [40, -70], [44, 14], [-44, 14], [-40, -70]], true, 5);
    pecaN(k, t, camisa, 5, () => { if (pizza) { for (const x of [-30, -10, 10, 30]) traco(k, [[x, -124], [x * 1.05, 16]], 5, '#b0222c', false); forma(k, ret(-3, -120, 6, 130), '#ffc93a', 2) } else { letra(k, 'EQUIPE', 0, -56, 21, 48, '#fff3d2', 'Marcador'); caveira(k, 0, -28, .11, { traz: 14 }) } for (const y of [-34, -16]) traco(k, curva([[-40, y], [-24, y + 6], [-8, y + 1]], false), 2.4, TINTA, false) });
    if (pizza) { for (const l of [-1, 1]) pecaN(k, [[0, -112], [l * 20, -130], [l * 30, -114], [l * 12, -98]], '#ffc93a', 3.8); forma(k, ret(6, -84, 27, 14), '#fff3d2', 2.6); letra(k, 'RODIE', 19.5, -73.5, 9.5, 22, TINTA, 'Marcador') }
    else { // cinto: rolo de fita e molho de chaves
      forma(k, ret(-44, 6, 88, 10), '#2a1a18', 3.4); for (const [r, c] of [[19, '#cfd6d8'], [9, '#8a7a5a']]) forma(k, elipse(-34, 28, r), c, r > 10 ? 4.2 : 3); forma(k, elipse(-34, 28, 5), '#3a2a20', 2); forma(k, elipse(34, 24, 9), null, 3.4); for (const [x, a] of [[28, .3], [35, 0], [42, -.35]]) com(k, x, 30, a, () => { forma(k, ret(-3, 0, 6, 22), '#ffc93a', 2.4); traco(k, [[2, 14], [7, 14]], 2.6, TINTA, false) }) }
    if (colete) for (const l of [-1, 1]) pecaN(k, l < 0 ? [[-48, -116], [-20, -128], [-15, -92], [-19, -40], [-21, 12], [-42, 14], [-43, -50]] : [[20, -128], [48, -116], [43, -50], [42, 14], [21, 12], [19, -40], [15, -92]], '#5b8bcb', 4.6, () => forma(k, [[l * 16, -124], [l * 36, -120], [l * 20, -84]], '#8fb4e2', 3));
    if (toca) com(k, ...MEIO.guitarra, INCL.guitarra, () => guitarra(k)); noPeito?.(k);
    pecaN(k, [[-10, -14 - 124], [10, -14 - 124], [13, -116], [0, -108], [-13, -116]], tom(PELE_R, -.16), 3.6);
    com(k, 0, -126, cab, () => cabeca(k, () => {
      for (const l of [-1, 1]) forma(k, curva([[l * 78, -22], [l * 106, -32], [l * 108, 6], [l * 80, 18]], true, 4), PELE_R, 10);
      rosto(k, 'fina', PELE_R, 0);
      for (const l of [-1, 1]) { forma(k, elipse(l * 44, 30, 17, 11), '#e58a6e', 0); for (const [x, y] of [[36, 24], [48, 30], [42, 38]]) forma(k, elipse(l * x, y, 2.6), '#a4512f', 0) }
      olhos(k, olho, { d: 36, y: -14, cor: '#2b6fae' });
      pecaN(k, curva([[-14, 2], [-6, -20], [6, -20], [17, 4], [22, 22], [2, 32], [-20, 22]], true, 5), '#f09a78', 8);
      // boca com o dente separado
      const y = 66; if (boca === 'riso' || boca === 'grito') { const h = boca === 'grito' ? 46 : 18, l = boca === 'grito' ? 34 : 40, p = curva([[-l, y - 14], [0, y - 8], [l, y - 16], [l * .8, y + h * .6], [0, y + h], [-l * .8, y + h * .6]], true, 5); forma(k, p, '#5e0f1f', 10); dentro(k, p, () => { for (const x of [-34, -18, 5, 20]) forma(k, ret(x, y - 24, x === -18 || x === 5 ? 14 : 13, boca === 'grito' ? 26 : 25), '#fff6dd', 3.4); if (boca === 'grito') forma(k, elipse(2, y + 32, 20, 13), '#e0586c', 4) }); traco(k, p, 9) }
      else if (boca === 'bico') forma(k, elipse(2, y + 4, 11, 10), '#5e0f1f', 9); else if (boca === 'forca') { const p = ret(-26, y - 8, 52, 20); forma(k, p, '#fff6dd', 9); for (const x of [-13, 0, 13]) traco(k, [[x, y - 8], [x, y + 12]], 4.5, TINTA, false); traco(k, [[-26, y + 2], [26, y + 2]], 4, TINTA, false) } else traco(k, curva([[-28, y + 4], [0, y], [26, y - 6]], false), 11, TINTA, false);
      for (const l of [-1, 1]) for (let i = 0; i < 6; i++) traco(k, [[l * (6 + i * 8), 38 + i * 1.5], [l * (10 + i * 9.4), 54 + i * 3]], 5.5, i % 2 ? RAIZ : '#c98a2a', false);
      if (peruca) { const c = '#5a2c18', v = V * 60; for (const l of [-1, 1]) for (const [x, y] of [[96, 210], [74, 236]]) mecha(k, [[l * 40, -134], [l * 92, -60], [l * x + v, 60], [l * x + v * 2, y]], [26, 24, 18], c, '#9a5a34'); forma(k, curva([[-98, -30], [-104, -90], [-60, -140], [0, -156], [60, -140], [104, -90], [98, -30], [50, -62], [0, -70], [-50, -62]], true, 5), c, 13); for (const [a, b] of [[-58, -66], [-24, -20], [26, 24], [60, 64]]) mecha(k, [[a * .5, -146], [a, -84], [b + v * .3, 4]], [24, 22, 15], c, '#9a5a34'); bone = 'nada' }
      // topete espetado; o mullet curto na frente
      if (bone === 'nada') { } else if (!bone) { const p = []; for (let i = 0; i < 9; i++) { const a = -2.95 + i * .336, r = i % 2 ? 168 : 196; p.push([Math.cos(a - .15) * 98, -52 + Math.sin(a - .15) * 66], [Math.cos(a) * r * .72 + V * 70, -50 + Math.sin(a) * r * .62 - 14]) } pecaN(k, [...p, [98, -26], [78, -58], [46, -44], [24, -70], [-8, -46], [-40, -70], [-64, -42], [-98, -26]], LOIRO, 12, () => { for (const x of [-60, -30, 4, 36, 66]) traco(k, curva([[x * .8, -70], [x, -110], [x * 1.2 + V * 40, -140]], false), 6, i(x), false) }) }
      else { pecaN(k, curva([[-98, -44], [-94, -98], [-58, -146], [0, -158], [58, -146], [94, -98], [98, -44], [0, -62]], true, 5), '#e23a3f', 13, () => { forma(k, curva([[-62, -52], [-54, -128], [0, -146], [54, -128], [62, -52]], true, 5), '#ffc93a', 7); com(k, 0, -92, .12, () => { forma(k, [[-26, -22], [28, -22], [0, 34]], '#ffe27a', 6); forma(k, ret(-29, -30, 60, 13), '#b8652a', 6); for (const [x, y] of [[-7, -4], [11, -8], [1, 13]]) forma(k, elipse(x, y, 5.5), '#c4242f', 3) }) }); pecaN(k, curva([[-100, -48], [0, -72], [100, -48], [122, -26], [60, -40], [0, -44], [-60, -40], [-122, -26]], true, 5), '#b0222c', 11) } }));
    if (!atras.includes('e')) braco(-1, e); if (!atras.includes('d')) braco(1, d) }) }
const i = x => x % 4 ? LUZ : RAIZ;
// caixa de pizza na mao, vista de lado
export const caixaPizza = (k, x, y, a = 0, e = 1) => com(k, x, y, a, () => { pecaN(k, ret(-58, -9, 116, 18), '#f6ead0', 4.4); traco(k, [[-58, 1], [58, 1]], 2.6, TINTA, false); letra(k, 'PIZZA', 0, 7, 15, 80, '#d8323c', 'Marcador') }, e);
export const fatia = (k, x, y, a = 0, e = 1) => com(k, x, y, a, () => { pecaN(k, [[-24, -26], [24, -26], [3, 38]], '#ffd45a', 4.6); pecaN(k, curva([[-28, -32], [0, -38], [28, -32], [27, -20], [0, -25], [-27, -20]], true, 4), '#c9762e', 4.4); for (const [p, q] of [[-8, -12], [9, -10], [2, 8]]) forma(k, elipse(p, q, 5.5), '#d8323c', 2.6); traco(k, curva([[3, 38], [7, 48], [4, 56]], false), 4, '#ffd45a', false) }, e);
