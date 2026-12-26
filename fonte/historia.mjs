// As cenas da carreira em quadrinho. Quem chama e o menu (app/menu.js). Gera app/historia.js: npm run cena
// AVISO: daqui para baixo e em fonte/historia/ tem a historia inteira. Quem vai jogar nao deve ler.
import { Cena, fazFala } from './historia/motor.mjs';
import { rodie } from './historia/rodie.mjs';
import { segura } from './historia/coisas.mjs';
import { semente, elipse, forma, traco } from './traco.mjs';
import { pecaN } from './ferramentas.mjs';
import { noInstrumento } from './instrumentos.mjs';
import abertura from './historia/abertura.mjs';
import bar from './historia/bar.mjs';
import festa from './historia/festa.mjs';
import casa from './historia/casa.mjs';
import teatro from './historia/teatro.mjs';
import arena from './historia/arena.mjs';
import festival from './historia/festival.mjs';
import gringa from './historia/gringa.mjs';
import fim from './historia/fim.mjs';
const CENAS = { abertura, bar, festa, casa, teatro, arena, festival, gringa, fim };
// o que aparece na cortina, antes da cena
const PLACA = { abertura: ['Anos depois…', 'num bar qualquer'], fim: ['A última música', ''] };
export const tem = id => !!CENAS[id], placa = id => PLACA[id] || ['Enquanto isso…', ''];
export const nova = (id, onde, ac, op) => new Cena(CENAS[id](op.nome), onde, ac, op);
// Rodie-boy no menu de pausa: os quadros dele (parado, piscando, falando) e o balao. e: pontos da tela por unidade
// qual: oi (de caneca), guitarra ou baixo (mexendo na tarraxa) e fita (puxando a silver tape)
const mao = (q, x, y) => [...noInstrumento(q, x, y), 1], afina = q => ({ toca: q, cab: .2, inc: .02, bone: false, e: [-24, -34, 1], d: mao(q, q === 'baixo' ? 200 : 170, q === 'baixo' ? 12 : 15), fala: 'riso', boca: 'serio', texto: 'Deixa eu ver pra você isso aqui' });
const rolo = (k, [x, y]) => { pecaN(k, elipse(x + 6, y - 20, 31), '#b4bcc6', 5, () => { for (const r of [26, 21]) traco(k, elipse(x + 6, y - 20, r), 1.8, '#7d8694') }); forma(k, elipse(x + 6, y - 20, 15), '#b8864a', 4); forma(k, elipse(x + 6, y - 20, 10.5), '#4a4068', 3) };
const ATOS = { guitarra: afina('guitarra'), baixo: afina('baixo'),
  oi: { cab: .07, inc: .03, e: [-50, -18, 1], d: [108, -146, 1], pega: (l, m, k) => { if (l > 0) segura(k, 'caneca', m, .08, l) }, texto: 'Precisa de alguma coisa?' },
  fita: { cab: -.06, inc: -.03, e: [-80, -56, 1], d: [82, -74, -1], texto: 'O que vamos arrumar?',
    // a tira vai do rolo ate a outra mao, na frente dos bracos; so o rolo fica atras da mao
    pega: (l, m, k) => { if (l < 0) return; pecaN(k, [[-84, -68], [-74, -62], [-82, -55], [-73, -48], [-80, -42], [86, -72], [84, -106]], '#c3cad3', 4.6, () => { traco(k, [[-60, -64], [62, -92]], 3.4, '#f2f5f8', false); traco(k, [[-60, -50], [70, -76]], 2.2, '#8b94a2', false) }); rolo(k, m) } } };
export function ajuda(e, qual) {
  const { texto, fala = 'bico', ...ato } = ATOS[qual], quadro = o => { const c = document.createElement('canvas'); c.width = 470 * e; c.height = 470 * e; const k = c.getContext('2d'); k.scale(e, e); k.translate(150, 440); const antes = semente(77); rodie(k, { pes: [[-36, 0], [38, 0]], ...ato, ...o }); semente(antes); return c };
  return { texto, quadros: [quadro({}), quadro({ olho: 'fecha' }), quadro({ boca: fala })], balao: fazFala({ tipo: 'balao', x: 0, y: 0, w: 330, rabo: [-150, 190], t: texto }, e * .62).firstChild } }
