// O cara do treino: sozinho, sentado na beira da cama. Mesmo jeito da banda; o quadril fica na mesma altura do resto, so as pernas dobram.
// O instrumento e os bracos vao por cima (palco.mjs)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura } from './traco.mjs';
import { caveira, penas } from './pichacao.mjs';
import { pecaN, tom, tubo, com, noTronco, naCabeca, QUADRIL } from './ferramentas.mjs';
import { rosto, olhos, nariz, bocaN, mecha } from './nanquim.mjs';
import { PELE } from './instrumentos.mjs';
const GORRO = '#e8a32c', CAB = '#33202a', CALCA = '#3f8f78', MANGA = '#d8323c';
const cabeca = (k, f) => com(k, 0, -37, 0, () => f(k), .3);
// meia furada num pe, chinelo no outro. sobe: a ponta do pe batendo o tempo
function pe(k, x, y, l, sobe) { com(k, x, y, -l * sobe, () => { if (l < 0) { pecaN(k, curva([[-13, -26], [12, -26], [13, -12], [10, 0], [-24, 1], [-34, -5], [-28, -14], [-14, -17]], true, 4), '#f1e6c8', 4.4, () => { for (const d of [-23, -18]) traco(k, [[-15, d], [14, d]], 3, MANGA, false) }); forma(k, elipse(-29, -5, 5.5, 5), PELE.solo, 2.8) }
  else { pecaN(k, curva([[-12, -26], [12, -26], [14, -16], [28, -13], [34, -5], [24, 0], [-12, 0]], true, 4), PELE.solo, 4.4); forma(k, curva([[-15, -3], [34, -4], [37, 2], [-14, 4]], true, 3), '#2f62b0', 3.4); traco(k, curva([[9, -18], [19, -15], [25, -3]], false), 6, TINTA, false); traco(k, curva([[9, -18], [19, -15], [25, -3]], false), 3, '#5b8bcb', false) } }) }
export function solo(k, p) { const triste = p.animo === 'triste', festa = p.animo === 'festa', pl = PELE.solo, Q = QUADRIL + p.abaixa, bate = [0, .1, .26, .2][p.passo] * (triste ? 0 : 1);
  // pernas: a coxa vem para a frente e a canela desce ate o chao
  for (const l of [-1, 1]) { const q = [l * 19, Q - 2], j = [l * (festa ? 70 : 62), -150], f = [l * 58, -84]; pecaN(k, tubo([j, [(j[0] + f[0]) / 2 + l * 3, (j[1] + f[1]) / 2], f], [18, 16, 15]), CALCA, 5, () => { for (const y of [-134, -112]) traco(k, [[l * 40, y], [l * 90, y + 3]], 3, tom(CALCA, -.4), false); traco(k, [[l * 62, -160], [l * 60, -80]], 3, '#f2d264', false) }); pe(k, f[0], -72, l, l > 0 ? bate : 0);
    pecaN(k, tubo([q, [(q[0] + j[0]) / 2, (q[1] + j[1]) / 2 - 3], j], [23, 23, 21]), CALCA, 5, () => { for (let i = 0; i < 4; i++) { const u = .2 + i * .24, x = q[0] + (j[0] - q[0]) * u, y = q[1] + (j[1] - q[1]) * u; traco(k, [[x - l * 6, y - 26], [x + l * 8, y + 26]], 3, tom(CALCA, -.4), false) } traco(k, [[q[0], q[1] - 4], [j[0], j[1] - 6]], 3, '#f2d264', false) }); traco(k, curva([[j[0] - 13, j[1] + 8], [j[0], j[1] + 14], [j[0] + 13, j[1] + 7]], false), 3, TINTA, false) }
  noTronco(k, p, () => {
    pecaN(k, curva([[-44, -118], [-16, -129], [16, -129], [44, -118], [41, -70], [38, 8], [-38, 8], [-41, -70]], true, 5), '#efe2c4', 5, () => { caveira(k, 6, -84, .2, { traz: 12 }); hachura(k, 16, -60, 34, 70, 8, 1.8); for (const y of [-24, -8]) traco(k, curva([[-40, y], [-18, y + 7], [2, y]], false), 2.6, TINTA, false) });
    traco(k, curva([[-17, -127], [0, -115], [17, -127]], false), 5, MANGA, false);
    traco(k, curva([[-42, -116], [-10, -70], [30, -22]], false), 10, TINTA, false); traco(k, curva([[-42, -116], [-10, -70], [30, -22]], false), 5.5, '#5fd0c0', false);
    naCabeca(k, p, () => { pecaN(k, [[-10, -14], [10, -14], [13, 8], [0, 14], [-13, 8]], tom(pl, -.16), 3.6); cabeca(k, () => { const v = triste ? 0 : [16, 8, -4, 2][p.passo];
      for (const l of [-1, 1]) for (const [x, y, w] of [[92, 66, 22], [74, 92, 18]]) mecha(k, [[l * 70, -50], [l * (x + 6), 0], [l * (x + v * .5), y + v]], [w, w * .9], CAB);
      for (const l of [-1, 1]) forma(k, curva([[l * 82, -20], [l * 104, -26], [l * 104, 8], [l * 82, 20]], true, 4), pl, 9);
      rosto(k, 'magro', pl, 0); olhos(k, triste ? 'triste' : p.passo === 0 ? 'fecha' : festa ? 'arregala' : 'abre', { d: 37, y: -10 }); nariz(k, 13);
      if (festa) bocaN(k, 'grito', 64, 30, false); else if (triste) bocaN(k, 'triste', 66, 28, false); else { bocaN(k, 'meio', 64, 30, false); if (p.passo !== 2) pecaN(k, curva([[4, 60], [26, 55], [30, 74], [18, 84], [6, 76]], true, 4), '#d8455c', 6) }
      for (let i = 0; i < 26; i++) { const x = ale(-54, 54); traco(k, [[x, 84 + ale(0, 22) - Math.abs(x) * .3], [x * .96, 92 + ale(0, 18) - Math.abs(x) * .3]], 3.4, TINTA, false) }
      // franja saindo do gorro, gorro caido e o cigarro guardado na orelha
      for (const [a, b, c] of [[-62, -84, -30], [-34, -44, -18], [-4, -14, -26], [30, 24, -20], [60, 78, -30]]) mecha(k, [[a, -82], [(a + b) / 2, -54], [b + v * .4, c]], [17, 13], CAB);
      pecaN(k, curva([[-94, -48], [-96, -96], [-66, -142], [-10, -166], [40, -170 + v * .3], [84, -150 + v], [112, -108 + v], [98, -84], [94, -48]], true, 5), GORRO, 12, () => { for (let i = -4; i <= 5; i++) traco(k, curva([[i * 20, -46], [i * 19 + 4, -110], [i * 11 + 26, -172]], false), 4.5, tom(GORRO, -.42), false) });
      pecaN(k, curva([[-104, -36], [-102, -72], [0, -88], [102, -72], [104, -36], [0, -54]], true, 5), tom(GORRO, -.18), 12, () => { for (let i = -6; i <= 6; i++) traco(k, [[i * 16, -90], [i * 16, -30]], 5, tom(GORRO, -.5), false) });
      com(k, 92, -26, -.34, () => { pecaN(k, ret(-34, -6, 62, 12), '#fff6dd', 6); forma(k, ret(12, -6, 18, 12), '#e88324', 5) }) }) }) }) }
