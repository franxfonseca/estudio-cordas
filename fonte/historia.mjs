// As cenas da carreira em quadrinho. Quem chama e o menu (app/menu.js). Gera app/historia.js: npm run cena
// AVISO: daqui para baixo e em fonte/historia/ tem a historia inteira. Quem vai jogar nao deve ler.
import { Cena } from './historia/motor.mjs';
import abertura from './historia/abertura.mjs';
const CENAS = { abertura };
export const tem = id => !!CENAS[id];
export const nova = (id, onde, ac, op) => new Cena(CENAS[id](op.nome), onde, ac, op);
