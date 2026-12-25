// Quarto do treino: a cama desarrumada, cinzeiro e garrafas no banquinho, roupa pelo chao, um gato dormindo e um amplificador pequeno.
// As cenas 0 a 4 sao das musicas; a 5 e o fundo do menu (o papel cobre a direita)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, pecaN, tom, tubo, com, caveira, raio, falante, pichado, penas, chapado, tabuas, janela, noite, lua, lambe, respingo, veuCor } from './comum.mjs';
const PAREDE = '#3f6b93', CAMA = [0, 0, -165], BANCO = [-215, 0, 60];
const papel = (k, w, h) => { chapado(k, w, h, PAREDE, ['#467499', '#386188'], 50); for (let x = 30; x < w; x += 84) { traco(k, [[x, 0], [x, h]], 7, '#355c82', false); traco(k, [[x + 12, 0], [x + 12, h]], 2.6, '#5a88ad', false) } forma(k, ret(0, h - 26, w, 26), '#7a4326', 5) };
const garrafa = (k, x, y, e, cor, a = 0) => com(k, x, y, a, () => { pecaN(k, curva([[-15, 0], [-16, -52], [-7, -72], [-6, -96], [6, -96], [7, -72], [16, -52], [15, 0]], true, 4), cor, 4.4); forma(k, ret(-15, -46, 30, 28), '#f1e6c8', 3); caveira(k, 0, -33, .075, { traz: 18 }); forma(k, ret(-7.5, -101, 15, 8), '#cfd6d8', 2.6); traco(k, [[-9, -56], [-10, -50]], 3, '#d9f2dc', false) }, e);
const lata = (k, x, y, cor, a = 0) => com(k, x, y, a, () => { pecaN(k, ret(-12, -40, 24, 40), cor, 4, () => raio(k, 0, -20, .22, .1, '#fff3d2', 6)); forma(k, elipse(0, -40, 12, 4), '#cfd6d8', 3) });
const guimba = (k, x, y, a) => com(k, x, y, a, () => { forma(k, ret(-3.4, -20, 6.8, 20), '#fff6dd', 2.6); forma(k, ret(-3.4, -8, 6.8, 8), '#e88324', 2.4) });
// fumaca de quadrinho: duas ondas que trocam de lado na batida
const fumaca = (k, x, y, m) => { const s = m === 'a' || m === 'fa' ? 1 : -1; for (const [d, w, a] of [[0, 9, .85], [9, 6, .6]]) { const p = curva([[x + d, y], [x + d + 9 * s, y - 26], [x + d - 10 * s, y - 56], [x + d + 13 * s, y - 88], [x + d - 6 * s, y - 118]], false, 7); k.globalAlpha = a; traco(k, p, w + 4, 'rgba(27,16,34,.55)', false); traco(k, p, w * .7, '#e9e2f2', false); k.globalAlpha = 1 } };
const cinzeiro = (k, x, y, m) => { fumaca(k, x + 17, y - 30, m); for (const [d, a] of [[-14, -.5], [-3, -.12], [7, .3], [16, .75]]) guimba(k, x + d, y - 7, a); forma(k, elipse(x + 30, y - 23, 3.6), '#ff6a3c', 1.8); pecaN(k, curva([[x - 31, y - 13], [x + 31, y - 13], [x + 24, y + 3], [x - 24, y + 3]], true, 3), '#8a45c9', 4.2); forma(k, elipse(x, y - 13, 31, 6), '#5d2f88', 3); for (const d of [-16, 4, 18]) forma(k, elipse(x + d, y - 13, 5, 2), '#cfc4dc', 0) };
const roupa = (k, cor, listra) => { const p = curva([[-78, 0], [-66, -20], [-34, -30], [-8, -22], [18, -36], [52, -24], [80, -4], [60, 6], [14, 3], [-30, 7]], true, 5); pecaN(k, p, cor, 5, () => { if (listra) for (let x = -70; x < 80; x += 22) traco(k, [[x, -40], [x + 12, 10]], 5, listra, false); for (const q of [[[-50, -16], [-30, -6], [-34, 6]], [[0, -22], [12, -10], [6, 4]], [[40, -22], [44, -8], [58, 0]]]) traco(k, curva(q, false), 3.4, TINTA, false) }) };
const gato = (k, m) => { const s = m === 'a' || m === 'fa' ? 1 : 0, c = '#4a4058'; pecaN(k, tubo([[50, -12], [84, -10 - s * 8], [98, -28 - s * 12]], [9, 8, 5]), c, 4.4); pecaN(k, curva([[-52, 0], [-56, -24], [-22, -44 - s * 3], [26, -44 - s * 3], [58, -22], [56, 0]], true, 5), c, 5, () => { for (const x of [-4, 12, 28]) traco(k, curva([[x, -50], [x + 7, -34], [x + 2, -22]], false), 5, '#2b2338', false) }); com(k, -50, -18, .12, () => { pecaN(k, curva([[-27, -12], [-24, -38], [-10, -26], [10, -26], [24, -38], [27, -12], [15, 11], [-15, 11]], true, 4), c, 5); for (const l of [-1, 1]) traco(k, curva([[l * 17, -8], [l * 11, -3], [l * 5, -8]], false), 3.4, '#f2d264', false); forma(k, elipse(0, 1, 3.6, 2.8), '#ff9ac4', 2); for (const l of [-1, 1]) for (const y of [0, 5]) traco(k, [[l * 9, y], [l * 28, y - 2 + (y ? 5 : 0)]], 1.8, '#f1e6c8', false) }) };
const caixaPizza = k => { pecaN(k, [[-70, 0], [70, 0], [58, -34], [-58, -34]], '#d9a566', 5); pecaN(k, [[-58, -34], [58, -34], [66, -112], [-52, -114]], '#e6bb80', 5, () => { letra(k, 'PIZZA', 6, -62, 38, 96, '#c4342f', 'Pincel') }); pecaN(k, [[-26, -8], [22, -6], [4, -30]], '#ffc93a', 4, () => { forma(k, elipse(2, -14, 5), '#c4342f', 2) }) };
const cartazes = k => { lambe(k, 150, 205, 150, 200, '#ffcf2e', -.05, 'caveira', 'AO VIVO'); lambe(k, 306, 170, 112, 150, '#ff8f7a', .06, 'disco', 'VINIL'); lambe(k, 300, 318, 104, 116, '#5fd0c0', -.07, 'mao', 'ROCK') };
const fundo = (k, w, h) => { papel(k, w, h); cartazes(k);
  janela(k, 760, 86, 220, 200, q => { noite(q, 760, 86, 220, 200, 26); lua(q, 922, 130, 27); for (const [x, a, l] of [[760, 60, 50], [806, 94, 44], [848, 50, 50], [896, 78, 40], [934, 44, 50]]) { forma(q, ret(x, 286 - a, l, a + 4), '#2a2450', 4); for (let i = 0; i < 4; i++) forma(q, ret(x + 8 + i % 2 * 18, 296 - a + Math.floor(i / 2) * 20, 8, 10), ale() > .4 ? '#ffd23f' : '#3d3670', 2) } });
  // cortina presa so de um lado
  pecaN(k, curva([[728, 58], [812, 58], [800, 140], [752, 220], [770, 326], [716, 330], [722, 180]], true, 4), '#c4342f', 6, () => { for (const x of [744, 764, 784]) traco(k, curva([[x, 60], [x - 8, 160], [x - 18, 320]], false), 5, '#7e1c26', false) }); traco(k, [[704, 60], [1016, 60]], 13); traco(k, [[704, 60], [1016, 60]], 6, '#ffc93a', false);
  // prateleira de discos
  forma(k, ret(1060, 208, 170, 15), '#a8693a', 5); for (let i = 0; i < 10; i++) pecaN(k, ret(1066 + i * 15, 130 + i * 13 % 9, 14, 78 - i * 13 % 9), ['#d8323c', '#ffc93a', '#9558d6', '#22a6a0', '#e88324'][i % 5], 3.4); lambe(k, 1140, 316, 120, 140, '#c9a0f0', .05, 'raio', 'BIS');
  pichado(k, 'MAIS UMA VEZ', 542, 132, 45, '#1d3350', { giro: -.05, pingos: 4, gordo: .04 }); for (const [x, y] of [[470, 200], [650, 170]]) traco(k, [[x, y], [x + 18, y + 26], [x + 6, y + 44], [x + 30, y + 70]], 3.4, '#274865', false) };
const esq = (k, w, h) => { papel(k, w, h); // porta com roupa pendurada
  forma(k, ret(470, 70, 246, h - 70), '#4a2d5e', 6); pecaN(k, ret(492, 92, 202, h - 92), '#c98f4e', 6, () => { for (const [x, y, a] of [[512, 116, 130], [602, 116, 130], [512, 276, 170], [602, 276, 170]]) forma(k, ret(x, y, 74, a), '#a8693a', 4) }); forma(k, elipse(672, 290, 9), '#ffe27a', 4); pecaN(k, curva([[520, 100], [560, 92], [604, 102], [616, 250], [586, 268], [548, 256], [508, 262]], true, 4), '#4a3d58', 6, () => caveira(k, 562, 174, .3, { traz: 9 })); lambe(k, 900, 190, 136, 180, '#ff8f7a', .05, 'mao', 'ESGOTADO'); lambe(k, 330, 200, 120, 160, '#5fd0c0', -.05, 'raio', 'FESTIVAL') };
const dir = (k, w, h) => { papel(k, w, h); lambe(k, 760, 190, 150, 200, '#c9a0f0', -.05, 'caveira', 'TURNÊ'); lambe(k, 940, 210, 118, 156, '#ffcf2e', .06, 'disco', 'LADO B') };
const teto = (k, w, h) => { chapado(k, w, h, '#4b3a63', ['#54416e', '#423257'], 40); respingo(k, 500, 500, 90, 30, '#3a2c50', 8) };
const chao = (k, w, h) => { tabuas(k, w, h, '#9a5a38', true, 96); forma(k, curva([[330, 380], [640, 340], [960, 376], [1010, 560], [900, 720], [620, 752], [340, 716], [262, 560]], true, 6), '#c4342f', 7); traco(k, curva([[370, 412], [640, 376], [920, 408], [962, 560], [868, 686], [620, 714], [374, 684], [308, 560]], true, 6), 9, '#ffc93a'); for (let i = 0; i < 6; i++) forma(k, [[400 + i * 90, 560], [434 + i * 90, 522], [468 + i * 90, 560], [434 + i * 90, 598]], i % 2 ? '#ffc93a' : '#22a6a0', 4);
  // partituras espalhadas e o cabo do instrumento
  for (const [x, y, a] of [[300, 470, -.5], [760, 470, .3], [820, 620, -.2], [470, 660, .5]]) com(k, x, y, a, () => { forma(k, ret(-46, -60, 92, 120), '#fbf1d8', 4.5); for (let j = 0; j < 4; j++) for (let l = 0; l < 3; l++) traco(k, [[-36, -46 + j * 27 + l * 6], [36, -46 + j * 27 + l * 6]], 1.8, '#6a5a78', false) });
  const cabo = curva([[640, 380], [560, 470], [700, 540], [860, 470], [930, 380]], false, 8); traco(k, cabo, 9, TINTA, false) };
const pega = (k, w, h) => { for (let i = 0; i < 9; i++) traco(k, curva([[i * w / 8, 0], [i * w / 8 + 12, h * .5], [i * w / 8 - 6, h]], false), 5, '#5c2f86', false) };

export default {
  solo: [0, -80, 0], menu: 5,
  desenha(C, n) { const { g } = C;
    C.sala({ x: [-620, 620], y: [0, 450], z: [-330, 950], teto, fundo, esq, dir, chao });
    // guarda-roupa com a porta e as gavetas abertas
    C.caixa([530, 0, 60], [170, 390, 250], '#a8693a', { esq: (k, w, h) => { forma(k, ret(14, 14, 118, 250), '#3a2436', 5); traco(k, [[14, 40], [132, 40]], 6, '#cfd6d8', false); for (const [x, c] of [[28, '#d8323c'], [54, '#5b8bcb'], [82, '#3aa657'], [106, '#ffc93a']]) pecaN(k, curva([[x - 12, 52], [x, 44], [x + 14, 52], [x + 18, 170], [x - 14, 176]], true, 3), c, 4.4); pecaN(k, ret(138, 14, 100, 250), '#c98f4e', 5, () => raio(k, 180, 130, 1.1, .1, '#ffc93a', 6)); for (const y of [276, 332]) { pecaN(k, ret(16, y, w - 32, 46), '#c98f4e', 5); forma(k, elipse(w / 2, y + 24, 8), TINTA, 0) } pecaN(k, curva([[60, 262], [120, 258], [146, 280], [136, 330], [104, 316], [76, 326]], true, 4), '#ff9ac4', 4.6) }, topo: k => forma(k, ret(20, 30, 110, 120), '#c98f4e', 5), frente: k => { caveira(k, 86, 120, .34, { traz: 9 }); raio(k, 84, 250, .8, .2, '#ffc93a', 6) } });
    // cama: lencol torto, coberta embolada e travesseiros
    C.caixa([-352, 0, -165], [26, 200, 290], '#7a4326', {}); C.caixa([352, 0, -165], [26, 150, 290], '#7a4326', {});
    C.caixa(CAMA, [680, 98, 284], '#e8dcc6', { frente: (k, w, h) => { forma(k, ret(0, h - 26, w, 26), '#7a4326', 5); pecaN(k, curva([[330, -8], [w + 8, -8], [w + 8, 74], [600, 86], [540, 66], [470, 92], [400, 70], [340, 82]], true, 5), '#8a45c9', 6, () => pega(k, w, h)); for (const x of [40, 110, 190, 270]) traco(k, curva([[x, 0], [x + 10, 30], [x - 4, 66]], false), 4, '#a8977e', false) },
      topo: (k, w, h) => { for (let i = 0; i < 12; i++) { const x = ale(20, w - 40), y = ale(20, h - 30); traco(k, curva([[x, y], [x + 34, y + ale(-12, 12)], [x + 70, y + ale(-4, 18)]], false), 5, '#b7a78c', false) } pecaN(k, curva([[330, 60], [480, 20], [w, 30], [w, h], [340, h], [380, 180]], true, 5), '#8a45c9', 7, () => { for (let i = 0; i < 7; i++) traco(k, curva([[360 + i * 50, 30], [400 + i * 42, 140], [350 + i * 54, h]], false), 6, '#5c2f86', false) }) } });
    C.poePe([-250, 98, -235], k => { pecaN(k, curva([[-86, 0], [-92, -48], [-60, -66], [0, -60], [62, -70], [90, -44], [84, 0]], true, 5), '#fff3d2', 6, () => { for (const x of [-50, 10, 50]) traco(k, curva([[x, -62], [x + 8, -40], [x - 4, -20]], false), 4, '#b7a78c', false) }) }); C.poePe([165, 98, -62], (k, m) => gato(k, m), 1.05); C.poePe([140, 98, -250], k => roupa(k, '#ffc93a'), 1.1);
    // criado-mudo com abajur
    C.poeCaixa([432, 0, -235], [120, 130, 120], '#a8693a', { frente: (k, w) => { for (const y of [14, 72]) { pecaN(k, ret(12, y, w - 24, 48), '#c98f4e', 4.6); forma(k, elipse(w / 2, y + 24, 7), TINTA, 0) } } });
    C.poePe([432, 130, -235], k => { k.globalAlpha = .2; forma(k, elipse(0, -80, 150, 130), '#ffe27a', 0); k.globalAlpha = .26; forma(k, elipse(0, -80, 92, 82), '#ffe27a', 0); k.globalAlpha = 1; traco(k, [[0, -4], [0, -62]], 11); pecaN(k, elipse(0, -8, 26, 10), '#22a6a0', 4.4); pecaN(k, [[-26, -118], [26, -118], [48, -58], [-48, -58]], '#ffd970', 5); garrafa(k, 42, 4, .62, '#3f8f3c') }, 1);
    // banquinho: cinzeiro cheio, garrafa e lata, do lado de quem toca
    C.poeCaixa(BANCO, [150, 92, 104], '#c98f4e', { frente: (k, w, h) => { forma(k, ret(18, 22, w - 36, h), '#4a2436', 5); for (const y of [38, 64]) traco(k, [[0, y], [w, y]], 5, '#7a4326', false) } });
    C.poePe([BANCO[0], 92, BANCO[2]], (k, m) => { garrafa(k, -48, 0, 1, '#3f8f3c'); garrafa(k, -18, 4, .84, '#a0582c'); cinzeiro(k, 34, 8, m) });
    // amplificador pequeno
    C.poeCaixa([318, 0, 30], [138, 122, 84], '#4a3266', { frente: (k, w, h) => { forma(k, ret(8, 40, w - 16, h - 48), '#c9a869', 4.4); falante(k, w / 2, 79, 34, { fita: true }); forma(k, ret(8, 8, w - 16, 28), '#ffc93a', 4); for (let i = 0; i < 4; i++) forma(k, elipse(28 + i * 22, 22, 7.5), '#d8323c', 3); forma(k, elipse(w - 26, 22, 6), '#ff5a3c', 3) }, topo: () => {} });
    C.poePe([352, 122, 30], k => lata(k, 0, 2, '#2f62b0'));
    // bagunca no chao
    C.poePe([-420, 0, 40], k => roupa(k, '#5b8bcb', '#2f4f86'), 1.15); C.poePe([330, 0, 220], k => roupa(k, '#d8323c'), 1); C.poePe([-330, 0, 300], k => { garrafa(k, 0, 0, 1, '#3f8f3c', 1.5); lata(k, 60, 6, '#ffc93a', -1.4) }); C.poePe([-120, 0, 250], k => { garrafa(k, 0, 0, .95, '#a0582c') }); C.poePe([215, 0, 175], caixaPizza, .8);
    C.poePe([-520, 0, -200], k => { for (const [x, y, c] of [[0, 0, '#d8323c'], [6, -26, '#ffc93a'], [-4, -52, '#22a6a0'], [4, -78, '#9558d6']]) pecaN(k, ret(x - 60, y - 26, 120, 24), c, 4.4); lata(k, 20, -104, '#e88324') }, 1);
    C.varal([-610, 420, -320], [610, 420, -320], 46, 15) },
  clima(g, larg) { veuCor(g, larg, '#1a0f33', .14) },
  cams: [
    { de: [50, 235, 760], olha: [0, 175, 0], f: 1120, cy: 272 },
    { de: [-430, 150, 560], olha: [-30, 175, 0], f: 900, cy: 262, tomba: .03 },
    { de: [400, 415, 560], olha: [-20, 145, -30], f: 940, cy: 255 },
    { de: [-470, 330, 540], olha: [10, 165, -20], f: 1060, cy: 262 },
    { de: [150, 150, 470], olha: [-10, 195, 0], f: 800, cy: 235, tomba: -.05 },
    { de: [120, 250, 900], olha: [0, 165, 0], f: 1330, cx: -500, cy: 480, corte: 960 },
  ],
};
