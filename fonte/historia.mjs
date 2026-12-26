// As cenas da carreira em quadrinho. Quem chama e o menu (app/menu.js). Gera app/historia.js: npm run cena
// AVISO: daqui para baixo e em fonte/historia/ tem a historia inteira. Quem vai jogar nao deve ler.
import { Cena, fazFala } from './historia/motor.mjs';
import { rodie } from './historia/rodie.mjs';
import { segura } from './historia/coisas.mjs';
import { semente } from './traco.mjs';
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
// Rodie-boy no menu de pausa: os quadros dele (parado, piscando, falando) e o balao, desenhados uma vez. e: pontos da tela por unidade
export function ajuda(e, texto) {
  const quadro = o => { const c = document.createElement('canvas'); c.width = 330 * e; c.height = 470 * e; const k = c.getContext('2d'); k.scale(e, e); k.translate(150, 440); const antes = semente(77);
    rodie(k, { cab: .07, inc: .03, e: [-50, -18, 1], d: [108, -146, 1], pes: [[-36, 0], [38, 0]], pega: (l, m, k) => { if (l > 0) segura(k, 'caneca', m, .08, l) }, ...o }); semente(antes); return c };
  return { quadros: [quadro({}), quadro({ olho: 'fecha' }), quadro({ boca: 'bico' })], balao: fazFala({ tipo: 'balao', x: 0, y: 0, w: 330, rabo: [-150, 190], t: texto }, e * .62).firstChild } }
