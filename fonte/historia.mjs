// As cenas da carreira em quadrinho. Quem chama e o menu (app/menu.js). Gera app/historia.js: npm run cena
// AVISO: daqui para baixo e em fonte/historia/ tem a historia inteira. Quem vai jogar nao deve ler.
import { Cena } from './historia/motor.mjs';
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
