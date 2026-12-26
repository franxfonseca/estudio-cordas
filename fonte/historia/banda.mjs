// A banda montada peca por peca para os quadrinhos: a mesma arte do palco, com a pose tirada do ponto da musica (b, em batidas)
import { com, cola, guardado, noTronco, naCabeca, pose } from '../ferramentas.mjs';
import { CORPOS, bocaVoz } from '../nanquim.mjs';
import { COSTAS } from '../costas.mjs';
import { CORPO, MEIO, INCL, guitarra, baixoV, palheta, escala, kit, hastes, prato, bracoB } from '../instrumentos.mjs';
const corpo = (q, p, costas) => guardado(`${q}/${p.animo}${p.passo}${p.lado}${costas ? 'c' : ''}`, q === 'bateria' ? [300, 420, 150, 290] : CORPO, k => (costas ? COSTAS : CORPOS)[q](k, p));
const boca = n => guardado('boca/' + n, [60, 50, 30, 25], k => bocaVoz(k, n));
const instrumento = q => guardado('instrumento/' + q, [440, 330, 180, 210], k => com(k, ...MEIO[q], INCL[q], () => (q === 'guitarra' ? guitarra : baixoV)(k)));
const POE = { guitarra: 0, baixo: 1, voz: 0, bateria: 1 };
// parado: nao toca, so espera. x, y = pes; s = tamanho
export function musico(g, q, x, y, s, { b = 0, animo = 'normal', parado, costas, a = 0, sx = s } = {}) {
  const i = Math.floor(b), passo = parado ? 2 : Math.floor((b - i) * 4), lado = (i + POE[q]) % 2 ? 1 : -1, p = pose(animo, passo, lado), oit = Math.floor(b * 2), mao = parado ? 1 : (b * 2 - oit < .5 ? (oit % 2 ? 0 : 2) : 1), casa = parado ? 1 : [1, 2, 1, 3, 1, 2, 0, 0][i % 8];
  com(g, x, y, a, () => {
    if (q === 'bateria') { const f4 = b * 4 % 4, h = parado ? 1 : b * 2 % 1 < .4 ? 0 : 2, c = parado ? 1 : i % 2 && b - i < .4 ? 0 : i % 2 ? 1 : f4 > 2 ? 2 : 1;
      if (costas) cola(g, kit(true)); cola(g, hastes()); com(g, 132, -208, .16, () => cola(g, prato('p', 48))); com(g, -100, -226, -.14, () => cola(g, prato('p', 48))); com(g, 0, -88, 0, () => cola(g, corpo(q, p, costas))); com(g, 0, !parado && i % 2 === 0 && b - i < .3 ? 2 : 0, 0, () => cola(g, kit()));
      com(g, -138, -130, h ? 0 : .06, () => { cola(g, prato('h', 36), 0, 5); cola(g, prato('h', 36), 0, -2) }); cola(g, bracoB(-1, 'h', h)); cola(g, animo === 'festa' && i % 4 === 3 ? bracoB(1, 'p', c) : bracoB(1, 'c', c)) }
    else { const maos = () => noTronco(g, p, () => { cola(g, escala(q, casa)); cola(g, palheta(q, mao)) });
      if (q === 'voz') { cola(g, corpo(q, p, costas)); if (!costas) noTronco(g, p, () => naCabeca(g, { ...p, cab: p.cab * .55 }, () => cola(g, boca(parado || animo === 'triste' ? 0 : [3, 1, 2, 1][Math.floor(b * 2) % 4]), 0, -17))) }
      else if (costas) { noTronco(g, p, () => cola(g, instrumento(q))); maos(); cola(g, corpo(q, p, true)) } else { cola(g, corpo(q, p)); maos() } } }, sx, s) }
