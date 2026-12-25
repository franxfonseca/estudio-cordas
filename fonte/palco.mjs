// A banda tocando atras da pista, como quadrinho com movimento: o traco e firme (cada pose e desenhada uma vez so e guardada)
// e o que se mexe e o musico, trocando de pose no tempo da musica. Gera app/palco.js: npm run cena
import { TINTA, ale, semente, ret, elipse, curva, traco, forma, dentro, hachura, letra } from './traco.mjs';
import { em, caveira, raio, riscos } from './pichacao.mjs';
import { LUGARES } from './lugares.mjs';
import { pecaN, maoN, CORPOSN, PELEN, bocaVoz } from './nanquim.mjs';
const T2 = Math.PI * 2, ALT = 960;
let c, g, E = 1, fundo = null, guardados = new Map(), nome = ['STRING', 'HERO'], lugar = 0, ultimo = '', fila = [], inteiro = true, nanquim = false, QUADRIL = -158;
export const estiloNanquim = () => nanquim, quadril = () => QUADRIL;

// ---------- ferramentas ----------
export const tom = (h, f) => { const n = parseInt(h.slice(1), 16), q = x => Math.max(0, Math.min(255, Math.round(f < 0 ? x * (1 + f) : x + (255 - x) * f))); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(x => q(x).toString(16).padStart(2, '0')).join('') };
// forma com sombra chapada do lado direito e contorno a nanquim
export function peca(k, p, cor, L = 5, extra, d = [-8, -4]) { if (nanquim) return pecaN(k, p, cor, L, extra); forma(k, p, tom(cor, -.34), 0); dentro(k, p, () => { forma(k, p.map(([x, y]) => [x + d[0], y + d[1]]), cor, 0); extra?.() }); if (L) traco(k, p, L) }
// membro: tubo que afina passando pelos pontos
export function tubo(pts, ls) { const q = curva(pts, false, 6), n = q.length - 1, a = [], b = []; q.forEach(([x, y], i) => { const [x0, y0] = q[Math.max(0, i - 1)], [x1, y1] = q[Math.min(n, i + 1)], h = Math.hypot(x1 - x0, y1 - y0) || 1, u = i / n * (ls.length - 1), j = Math.min(ls.length - 2, Math.floor(u)), l = ls[j] + (ls[j + 1] - ls[j]) * (u - j); a.push([x - (y1 - y0) / h * l, y + (x1 - x0) / h * l]); b.unshift([x + (y1 - y0) / h * l, y - (x1 - x0) / h * l]) }); return [...a, ...b] }
// onde fica o cotovelo ou o joelho entre dois pontos
export function dobra([ax, ay], [bx, by], l1, l2, s) { const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy) || 1, (l1 + l2) * .995), u = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - u * u)), m = Math.hypot(dx, dy) || 1; return [ax + dx / m * u - dy / m * h * s, ay + dy / m * u + dx / m * h * s] }
export const com = (k, x, y, a, f, sx = 1, sy = sx) => { k.save(); k.translate(x, y); k.rotate(a); k.scale(sx, sy); f(k); k.restore() };
const semNome = s => [...s].reduce((a, x) => (a * 31 + x.charCodeAt(0)) % 99991, 7) + 1;
// desenho guardado: w x h em volta da origem (ox, oy)
function guardado(id, [w, h, ox, oy], f) { let s = guardados.get(id); if (!s) { const cv = document.createElement('canvas'); cv.width = Math.ceil(w * E); cv.height = Math.ceil(h * E); const k = cv.getContext('2d'); k.scale(E, E); k.translate(ox, oy); semente(semNome(id.split('/')[0])); f(k); s = { cv, w, h, ox, oy }; guardados.set(id, s) } return s }
const cola = (k, s, x = 0, y = 0) => k.drawImage(s.cv, x - s.ox, y - s.oy, s.w, s.h);

// ---------- poses ----------
// animo: normal, festa (x4) ou triste (errando). passo 0 = bateu no tempo, 1 = voltando, 2 = em cima, 3 = preparando. lado = -1 ou 1
const POSES = {
  normal: { abaixa: [13, 5, 0, 5], cab: [1, .35, -.25, .15], inc: [.075, .045, .02, .04] },
  festa: { abaixa: [28, 9, -3, 12], cab: [1.9, .5, -.8, -.2], inc: [.15, .08, .03, .08] },
  triste: { abaixa: [8, 8, 11, 11], cab: [1.5, 1.5, 1.7, 1.7], inc: [.05, .05, .06, .06] },
};
const pose = (animo, passo, lado) => { const p = POSES[animo]; return { animo, passo, lado, abaixa: p.abaixa[passo], cab: p.cab[passo], inc: p.inc[passo] * lado } };
export const noTronco = (k, p, f) => com(k, p.lado * p.inc * 60, QUADRIL + p.abaixa, p.inc, f), naCabeca = (k, p, f) => com(k, 0, -126 + Math.max(0, p.cab) * 9, p.lado * p.cab * .1, f);

function pernas(k, p, { cor, abre = 40, larg = [22, 18, 13], pe, rasgo, meia }) {
  for (const l of [-1, 1]) { const q = [l * 15 + p.lado * p.inc * 60, QUADRIL + p.abaixa + 2], f = [l * abre, -16], j = dobra(q, f, 76, 76, -l), t = tubo([q, j, f], larg);
    peca(k, t, cor, 5, () => { if (rasgo) { forma(k, elipse(j[0] - 2, j[1], 12, 9), rasgo, 3); for (const d of [-4, 1, 6]) traco(k, [[j[0] - 13, j[1] + d], [j[0] + 10, j[1] + d + 1]], 1.6, '#f1e6c8', false) } hachura(k, Math.max(q[0], f[0]) - 2, -130, 26, 120, 9, 1.8); meia?.(j, f) });
    pe(k, l * abre, l) } }
const tenis = cor => (k, x, l) => { peca(k, curva([[x - 15, -24], [x + 13, -24], [x + 15 + l * 6, -12], [x + 16 + l * 16, -1], [x - 16 + l * 14, -1], [x - 17, -8]], true, 4), cor, 5); forma(k, ret(x - 19 + l * 10, -6, 39, 7), '#f1e6c8', 3.5); for (const d of [-19, -14]) traco(k, [[x - 5 + l * 4, d], [x + 8 + l * 4, d + 1]], 2.6, '#f1e6c8', false) };
const bota = (k, x, l) => { peca(k, curva([[x - 16, -58], [x + 15, -58], [x + 14, -24], [x + 18 + l * 14, -13], [x + 17 + l * 15, -1], [x - 17 + l * 13, -1], [x - 17, -20]], true, 4), '#2c2438', 5); forma(k, ret(x - 21 + l * 11, -7, 43, 9), '#15101c', 3); for (const d of [-50, -41, -32]) traco(k, [[x - 8, d], [x + 8, d + 2]], 2.6, '#cfc4dc', false) };

const pele = { guitarra: '#dca06f', baixo: '#efbf95', voz: '#a9693f', bateria: '#d98f68' };
export function mao(k, x, y, cor, a = 0) { if (nanquim) return maoN(k, x, y, cor, a); com(k, x, y, a, () => { peca(k, curva([[-12, -9], [8, -11], [14, -2], [12, 10], [-9, 11], [-15, 2]], true, 5), cor, 4.2, null, [-4, -2]); for (const d of [-3, 3]) traco(k, [[2, d], [11, d - .5]], 2.2, TINTA, false) }) }

// ---------- instrumentos (origem no meio do corpo, braco para +x) ----------
export function guitarra(k) {
  peca(k, ret(20, -8, 138, 16), '#7a4326', 4, () => { for (let i = 0; i < 9; i++) traco(k, [[38 + i * 13, -8], [38 + i * 13, 8]], 2.2, '#cfd6d8', false) }, [0, -4]);
  peca(k, curva([[156, -10], [172, -17], [196, -12], [198, 4], [180, 12], [156, 9]], true, 4), '#dda35a', 4); for (let i = 0; i < 4; i++) forma(k, elipse(166 + i * 9, -19 + i * .8, 3.6), '#f1e6c8', 2);
  peca(k, curva([[-62, -26], [-34, -44], [-6, -30], [18, -36], [40, -25], [30, -11], [34, 12], [44, 28], [22, 38], [-6, 29], [-34, 42], [-62, 26], [-70, 0]], true, 6), '#e2531f', 5, () => { forma(k, elipse(-18, 0, 38, 25), '#ff9a2a', 0); forma(k, elipse(-24, 0, 22, 14), '#ffc93a', 0); forma(k, curva([[-64, 16], [-50, 14], [-44, 30], [-60, 34]]), '#dda35a', 2.4) });
  forma(k, curva([[-24, -18], [22, -18], [26, 14], [-2, 22], [-30, 12]], true, 5), '#f1e6c8', 3); for (const x of [0, 15]) forma(k, ret(x, -10, 7, 20), '#2a2136', 2.4); forma(k, ret(-40, -11, 9, 22), '#c3ccd0', 3); forma(k, elipse(-14, 14, 4), '#ffc93a', 2.4);
  for (const y of [-5, -2, 1.5, 5]) traco(k, [[-36, y], [160, y * .7]], 1.3, '#f4f7f7', false) }
export function baixoV(k) {
  peca(k, ret(20, -8, 172, 16), '#54301f', 4, () => { for (let i = 0; i < 10; i++) traco(k, [[36 + i * 16, -8], [36 + i * 16, 8]], 2.2, '#cfd6d8', false) }, [0, -4]);
  peca(k, [[190, -10], [222, -20], [214, 0], [222, 20], [190, 10]], '#2a2136', 4); for (const [x, y] of [[204, -19], [204, 19], [217, -21], [217, 21]]) forma(k, elipse(x, y, 4), '#cfd6d8', 2);
  peca(k, [[36, -13], [36, 13], [-10, 24], [-84, 58], [-70, 26], [-34, 0], [-70, -26], [-84, -58], [-10, -24]], '#8a45c9', 5, () => { traco(k, [[30, -9], [-10, -19], [-74, -48]], 4, '#c39be8', false); hachura(k, -80, 26, 70, 30, 8, 2) });
  for (const x of [-12, 8]) forma(k, ret(x, -10, 9, 20), '#f1e6c8', 2.6); forma(k, ret(-34, -9, 8, 18), '#c3ccd0', 3); for (const y of [-5, -1.6, 1.6, 5]) traco(k, [[-30, y], [200, y]], 1.8, '#f4f7f7', false) }

// ---------- a banda ----------
const CORPO = [340, 480, 170, 445], BRACO = [330, 260, 130, 190];
export const INCL = { guitarra: -.33, baixo: -.3 }, MEIO = { guitarra: [-14, -36], baixo: [-20, -34] };
export const noInstrumento = (q, x, y = 0) => { const a = INCL[q], [cx, cy] = MEIO[q]; return [cx + Math.cos(a) * x - Math.sin(a) * y, cy + Math.sin(a) * x + Math.cos(a) * y] };
const olhoFechado = (k, x, y, l = 9) => traco(k, curva([[x - l, y], [x, y + 4], [x + l, y]], false), 3.6, TINTA, false);

const CORPOS = {
  guitarra(k, p) { // cabeludo de colete jeans, o cabelo voa na batida
    const voa = p.animo === 'triste' ? 0 : [1, .55, -.1, .2][p.passo] * (p.animo === 'festa' ? 1.7 : .8), cabelo = '#5c2f1b';
    pernas(k, p, { cor: '#3d5b98', abre: p.animo === 'festa' ? 62 : 46, pe: tenis('#d8323c'), rasgo: pele.guitarra });
    noTronco(k, p, () => {
      naCabeca(k, p, () => peca(k, curva([[-40, -68], [0, -88], [40, -68], [54 + voa * 22, -20], [58 + voa * 44, 34 - voa * 26], [34 + voa * 20, 62 - voa * 20], [0, 48], [-34 - voa * 20, 62 - voa * 20], [-58 - voa * 44, 34 - voa * 26], [-54 - voa * 22, -20]], true, 6), tom(cabelo, -.25), 5));
      peca(k, curva([[-46, -120], [-16, -130], [16, -130], [46, -120], [44, -70], [34, 8], [-34, 8], [-44, -70]], true, 5), '#241c30', 5, () => { caveira(k, 4, -78, .19, { traz: 11 }) });
      for (const l of [-1, 1]) peca(k, l < 0 ? [[-52, -118], [-24, -129], [-20, -60], [-26, 6], [-40, 8], [-46, -60]] : [[24, -129], [52, -118], [46, -60], [40, 8], [26, 6], [22, -60]], '#4f7fc2', 4.5, () => { traco(k, [[l * 34, -112], [l * 32, 0]], 1.8, '#dbe7f7', false); forma(k, ret(l * 35 - 8, -98, 16, 13), l < 0 ? '#ffc93a' : '#d8323c', 2.6) });
      forma(k, ret(-34, 0, 68, 11), '#6d3d20', 4); forma(k, ret(-9, -2, 18, 15), '#ffc93a', 3.4);
      traco(k, curva([[-44, -116], [-10, -76], [28, -36]], false), 9, TINTA, false); traco(k, curva([[-44, -116], [-10, -76], [28, -36]], false), 5, '#d8323c', false);
      naCabeca(k, p, () => { forma(k, ret(-13, -14, 26, 26), tom(pele.guitarra, -.3), 4);
        peca(k, curva([[-32, -62], [0, -74], [32, -62], [35, -34], [27, -8], [0, 8], [-27, -8], [-35, -34]], true, 5), pele.guitarra, 5);
        peca(k, curva([[-29, -22], [-13, -27], [0, -23], [13, -27], [29, -22], [23, 2], [0, 22 + voa * 4], [-23, 2]], true, 5), '#7a4326', 4); forma(k, p.animo === 'triste' ? curva([[-10, -9], [0, -13], [10, -9]]) : p.animo === 'festa' ? elipse(0, -11, 10, 8) : curva([[-11, -14], [0, -11], [11, -14], [0, -6]]), p.animo === 'festa' ? '#8c1f2b' : TINTA, 3);
        peca(k, curva([[-5, -44], [5, -44], [10, -27], [0, -23], [-9, -27]], true, 4), tom(pele.guitarra, -.08), 3);
        // franja tampa os olhos
        peca(k, curva([[-38, -36], [-42, -66], [-14, -88], [18, -88], [42, -64], [38, -34], [26 + voa * 8, -36], [22, -46], [12, -38], [4, -48], [-7, -37], [-14, -47], [-25 - voa * 8, -34]], true, 4), cabelo, 5, () => { for (const x of [-26, -12, 2, 16, 28]) traco(k, curva([[x * .5, -86], [x, -64], [x * 1.1, -40]], false), 2.4, '#8f5230', false) });
        for (const l of [-1, 1]) peca(k, curva([[l * 30, -58], [l * 42, -44], [l * (50 + voa * 26), -4 - voa * 8], [l * (54 + voa * 48), 42 - voa * 34], [l * (40 + voa * 26), 46 - voa * 22], [l * (32 + voa * 6), 10], [l * 28, -28]], true, 5), cabelo, 4.5, () => { for (const d of [0, 7]) traco(k, curva([[l * (36 - d * .4), -46], [l * (44 - d + voa * 18), -4], [l * (48 - d + voa * 34), 36 - voa * 28]], false), 2.2, '#8f5230', false) }) });
      com(k, ...MEIO.guitarra, INCL.guitarra, () => guitarra(k)) }) },
  baixo(k, p) { // moicano rosa, saia xadrez e coturno (toca espelhada)
    pernas(k, p, { cor: '#4a3a66', abre: p.animo === 'festa' ? 58 : 38, larg: [19, 14, 11], pe: bota, meia: (j, f) => { for (let y = j[1] - 40; y < f[1]; y += 11) { traco(k, [[-90, y - 12], [90, y + 12]], 1.3, '#1b1022', false); traco(k, [[-90, y + 12], [90, y - 12]], 1.3, '#1b1022', false) } } });
    noTronco(k, p, () => {
      peca(k, curva([[-30, -30], [30, -30], [40, 8], [52, 38], [26, 47], [0, 42], [-26, 47], [-52, 38], [-40, 8]], true, 4), '#c9303f', 5, () => { for (const x of [-34, -14, 6, 26]) traco(k, [[x * .7, -30], [x * 1.4, 48]], 5, '#7d1626', false); for (const y of [0, 22]) traco(k, [[-54, y], [54, y + 3]], 4, '#7d1626', false); for (const x of [-24, -4, 16, 36]) traco(k, [[x * .7, -30], [x * 1.4, 48]], 1.8, '#ffc93a', false) });
      peca(k, curva([[-40, -118], [-22, -128], [-13, -104], [13, -104], [22, -128], [40, -118], [35, -84], [36, -56], [31, -22], [-31, -22], [-36, -56], [-35, -84]], true, 4), '#2b2238', 5, () => raio(k, 4, -76, .34, .1, '#ffc93a', 10));
      forma(k, ret(-32, -28, 64, 10), '#15101c', 3.6); for (let i = 0; i < 6; i++) forma(k, elipse(-26 + i * 10.4, -23, 2.8), '#cfd6d8', 1.8);
      traco(k, curva([[-38, -114], [-8, -74], [28, -36]], false), 9, TINTA, false); traco(k, curva([[-38, -114], [-8, -74], [28, -36]], false), 5, '#f1e6c8', false);
      naCabeca(k, p, () => { const v = p.animo === 'triste' ? .7 : p.animo === 'festa' ? [.72, .95, 1.22, 1.1][p.passo] : [.88, .97, 1.05, 1][p.passo], raiz = [[-23, -56], [-12, -70], [2, -75], [15, -70], [24, -56]], pts = [];
        for (let i = 0; i < 6; i++) { const a = -2.42 + i * .33 + p.lado * p.cab * .05, R = (92 + Math.sin(i / 5 * Math.PI) * 26) * v; pts.push([Math.cos(a) * 28, -42 + Math.sin(a) * 34], [Math.cos(a + .14) * R * .62, -40 + Math.sin(a + .14) * R]) } pts.push([26, -54], [0, -48], [-26, -54]);
        peca(k, pts, '#ff4f8b', 5, () => { for (let i = 0; i < 9; i++) { const a = -2.3 + i * .2; traco(k, [[Math.cos(a) * 26, -42 + Math.sin(a) * 34], [Math.cos(a) * 52, -40 + Math.sin(a) * 82 * v]], 2.2, '#a81f55', false) } });
        forma(k, ret(-10, -14, 20, 24), tom(pele.baixo, -.3), 4); forma(k, ret(-14, -2, 28, 8), '#15101c', 3); for (const x of [-8, 0, 8]) forma(k, [[x - 3, -1], [x, -7], [x + 3, -1]], '#cfd6d8', 1.6);
        peca(k, curva([[-29, -60], [0, -72], [29, -60], [33, -38], [24, -14], [0, 2], [-24, -14], [-33, -38]], true, 5), pele.baixo, 5, () => { forma(k, curva([[-34, -46], [-22, -66], [22, -66], [34, -46], [22, -56], [-22, -56]], true, 4), '#7d5a70', 0) });
        for (const l of [-1, 1]) { if (p.animo === 'triste' || p.passo === 0) { forma(k, elipse(l * 13, -36, 11, 6), '#6a2b57', 0); olhoFechado(k, l * 13, -37) } else { forma(k, elipse(l * 13, -37, 11, 8.5), '#6a2b57', 0); forma(k, elipse(l * 13, -36, 8, 6.5), '#fffaf0', 2.8); forma(k, elipse(l * 13 + 2, -36, 3.2), TINTA, 0) } traco(k, [[l * 4, -47 + (p.animo === 'triste' ? -3 : 1)], [l * 23, -50 + (p.animo === 'triste' ? 4 : 0)]], 3.8, TINTA, false); forma(k, elipse(l * 33, -26, 5), '#ffc93a', 2.4) }
        traco(k, curva([[0, -34], [5, -23], [-1, -22]], false), 3, TINTA, false); if (p.animo === 'festa') { forma(k, elipse(0, -11, 11, 7), '#8c1f2b', 3.4); forma(k, ret(-7, -17, 14, 4), '#fffaf0', 0) } else forma(k, curva(p.animo === 'triste' ? [[-9, -9], [0, -13], [9, -9], [0, -9]] : [[-10, -13], [0, -11], [11, -15], [1, -7]]), '#b0214a', 2.8) });
      com(k, ...MEIO.baixo, INCL.baixo, () => baixoV(k)) }) },
  voz(k, p) { // magrelo de camisa aberta e oculos, agarrado no pedestal
    pernas(k, p, { cor: '#2b2238', abre: p.animo === 'festa' ? 54 : 30, larg: [17, 13, 9], pe: (k, x, l) => peca(k, curva([[x - 12, -28], [x + 11, -28], [x + 13, -10], [x + 12 + l * 22, -5], [x + 12 + l * 24, 0], [x - 14 + l * 8, 0], [x - 14, -10]], true, 4), '#c9773a', 4.5) });
    noTronco(k, p, () => {
      peca(k, curva([[-32, -122], [32, -122], [28, -60], [22, 6], [-22, 6], [-28, -60]], true, 4), pele.voz, 4.5, () => { traco(k, curva([[-13, -92], [0, -87], [13, -92]], false), 2.6, TINTA, false); traco(k, [[0, -84], [0, -44]], 2, TINTA, false); forma(k, elipse(0, -32, 2.6), TINTA, 0) });
      for (const l of [-1, 1]) peca(k, l < 0 ? [[-46, -117], [-14, -128], [-15, -70], [-22, 0], [-42, 20], [-40, -50]] : [[14, -128], [46, -117], [40, -50], [42, 20], [22, 0], [15, -70]], '#f0b52b', 4.5, () => { for (const [x, y] of [[30, -96], [34, -60], [30, -24], [22, -78], [36, 4], [26, -44]]) forma(k, elipse(l * x, y, 5), '#c4342f', 0) });
      traco(k, curva([[-14, -124], [0, -98], [14, -124]], false), 3, '#ffe9a8', false); forma(k, elipse(0, -96, 6), '#ffc93a', 2.6); forma(k, ret(-23, 0, 46, 9), '#cfd6d8', 3.6);
      naCabeca(k, { ...p, cab: p.cab * .55 }, () => { forma(k, ret(-10, -16, 20, 28), tom(pele.voz, -.3), 4);
        const cb = []; for (let i = 0; i < 15; i++) { const a = Math.PI * .86 + i / 14 * Math.PI * 1.28; cb.push([Math.cos(a) * (46 + (i % 2) * 9), -48 + Math.sin(a) * (44 + (i % 2) * 8)]) } peca(k, curva([...cb, [30, -34], [-30, -34]], true, 4), '#2f1c17', 5, () => { for (let i = 0; i < 16; i++) traco(k, elipse(ale(-42, 42), ale(-94, -50), 6, 6, 0, 4, 9), 2, '#6a4334', false) });
        peca(k, curva([[-26, -60], [0, -70], [26, -60], [29, -36], [21, -8], [0, 7], [-21, -8], [-29, -36]], true, 5), pele.voz, 5); traco(k, curva([[-2, -34], [7, -23], [-2, -20]], false), 3, TINTA, false);
        for (const l of [-1, 1]) forma(k, elipse(l * 14, -40, 13, 11), '#c4342f', 4); traco(k, [[-2, -42], [2, -42]], 4, TINTA, false); for (const l of [-1, 1]) traco(k, elipse(l * 14 - 3, -43, 6, 5, 3.3, 4.8), 2.6, '#ffd0b0', false) }) });
    // pedestal, e os dois bracos
    const x0 = p.lado * p.inc * 60, dy = QUADRIL + p.abaixa, mic = [x0 + 19 + Math.sin(p.inc) * 120, dy - 126], pe = [30, -4];
    traco(k, [mic, pe], 9, TINTA, false); traco(k, [mic, pe], 4.5, '#cfd6d8', false); traco(k, [[pe[0] - 24, 0], pe, [pe[0] + 26, 0]], 8, TINTA, false);
    com(k, ...mic, -.62, () => { peca(k, ret(-24, -7, 34, 14), '#4a4356', 4); peca(k, elipse(-28, 0, 13, 12), '#cfd6d8', 4, () => { for (const d of [-6, 0, 6]) { traco(k, [[-42, d], [-14, d]], 1.6, TINTA, false); traco(k, [[-28 + d, -13], [-28 + d, 13]], 1.6, TINTA, false) } }) });
    const braco = (o, m, s, l1 = 56, l2 = 54) => { const j = dobra(o, m, l1, l2, s); peca(k, tubo([o, [(o[0] + j[0]) / 2, (o[1] + j[1]) / 2], j], [15, 14, 12]), '#f0b52b', 4.5); peca(k, tubo([j, m], [10, 8]), pele.voz, 4.5); mao(k, ...m, pele.voz) }, om = l => [x0 + l * 38 - p.inc * -112, dy - 110];
    if (p.animo === 'triste') { braco(om(-1), [x0 - 46, dy + 8], 1); braco(om(1), [mic[0] + 6, mic[1] + 58], -1) }
    else { braco(om(1), [mic[0] + 5, mic[1] + 20], -1); if (p.animo === 'festa') { braco(om(-1), [x0 - 74, dy - 196 + p.abaixa * .8], 1); const [mx, my] = [x0 - 74, dy - 196 + p.abaixa * .8]; for (const d of [-8, 9]) peca(k, tubo([[mx + d, my - 4], [mx + d * 1.4, my - 26]], [4.5, 4]), pele.voz, 3.4) } else braco(om(-1), [mic[0] + 1, mic[1] + 42], 1) } },
  bateria(k, p) { // gigante barbudo de bandana, so da cintura para cima
    com(k, p.lado * p.inc * 40, p.abaixa * .8, p.inc * .8, () => {
      peca(k, curva([[-64, -116], [-26, -132], [26, -132], [64, -116], [66, -70], [58, 4], [-58, 4], [-66, -70]], true, 5), pele.bateria, 5);
      peca(k, curva([[-38, -124], [-26, -130], [-20, -98], [20, -98], [26, -130], [38, -124], [48, -80], [60, -56], [58, 6], [-58, 6], [-60, -56], [-48, -80]], true, 4), '#f1e6c8', 5, () => { letra(k, 'AI!', 2, -42, 40, 90, '#c4342f', 'Marcador'); hachura(k, 26, -90, 40, 96, 9, 2) });
      naCabeca(k, p, () => { forma(k, ret(-20, -14, 40, 24), tom(pele.bateria, -.3), 4); for (const l of [-1, 1]) forma(k, elipse(l * 42, -34, 8, 11), pele.bateria, 4);
        peca(k, curva([[-38, -58], [0, -80], [38, -58], [42, -32], [34, -6], [0, 10], [-34, -6], [-42, -32]], true, 5), pele.bateria, 5);
        peca(k, curva([[-41, -46], [-38, -70], [0, -90], [38, -70], [41, -46], [0, -56]], true, 5), '#c4342f', 5, () => { for (const [x, y] of [[-24, -62], [0, -72], [24, -62], [-12, -60], [12, -60]]) forma(k, elipse(x, y, 3.4), '#fff3d2', 0) }); peca(k, [[38, -58], [66, -70 + p.cab * 6], [62, -54 + p.cab * 6], [68, -42 + p.cab * 8], [40, -50]], '#c4342f', 4);
        for (const l of [-1, 1]) { if (p.passo === 0 || p.animo === 'triste') olhoFechado(k, l * 15, -36); else { forma(k, elipse(l * 15, -36, 7, 6.5), '#fffaf0', 3); forma(k, elipse(l * 15, -35, 3), TINTA, 0) } traco(k, [[l * 5, -45 + (p.animo === 'triste' ? -4 : 2)], [l * 26, -48 + (p.animo === 'triste' ? 5 : -2)]], 6, '#7a3a15', false) }
        peca(k, curva([[-40, -30], [-26, -22], [-12, -26], [0, -22], [12, -26], [26, -22], [40, -30], [40, 6], [22, 34], [0, 46], [-22, 34], [-40, 6]], true, 5), '#c4641f', 5, () => { for (const x of [-26, -14, 0, 14, 26]) traco(k, curva([[x, -14], [x * 1.05, 10], [x * .7, 34]], false), 2.6, '#7a3a15', false) });
        peca(k, curva([[-9, -36], [9, -36], [14, -24], [0, -18], [-14, -24]], true, 4), tom(pele.bateria, -.1), 3.4); forma(k, p.animo === 'triste' ? curva([[-9, -4], [0, -9], [9, -4]]) : elipse(0, -7, p.animo === 'festa' ? 15 : 10, p.animo === 'festa' ? 9 : 4.5), p.animo === 'triste' ? TINTA : '#8c1f2b', 3); if (p.animo === 'festa') forma(k, ret(-10, -14, 20, 5), '#fffaf0', 0) }) }) },
};
// boca do vocalista por cima da cabeca, na abertura da voz
const boca = n => guardado('boca/' + n, [60, 50, 30, 25], k => { if (nanquim) bocaVoz(k, n); else if (!n) traco(k, [[-9, 0], [0, 1], [9, -1]], 3.6, TINTA, false); else { const p = elipse(0, 2, 6 + n * 2.4, 2 + n * 3.4); forma(k, p, '#7a1420', 3.6); if (n > 1) { dentro(k, p, () => { forma(k, ret(-20, -14 - (3 - n) * 2, 40, 10), '#fffaf0', 0); forma(k, elipse(0, 8 + n * 2, 8, 6), '#e2556a', 0) }); traco(k, p, 3.4) } } });

const tomPele = q => (nanquim ? PELEN : pele)[q];
// mao da palheta: 0 em cima, 1 no meio, 2 embaixo. mao da escala: quanto mais aguda a casa, mais perto do corpo
const palheta = (q, n) => guardado('palheta' + q + '/' + n, BRACO, k => { const o = [-46, -108], m = noInstrumento(q, q === 'guitarra' ? 6 : 2, [-24, -4, 22][n]), j = dobra(o, m, 58, 56, 1), cor = tomPele(q); peca(k, tubo([o, [(o[0] + j[0]) / 2 - 2, (o[1] + j[1]) / 2], j], q === 'guitarra' ? [15, 14, 11] : [12, 11, 9]), cor, 4.8, () => { if (q === 'guitarra') caveira(k, (o[0] + j[0]) / 2 - 3, (o[1] + j[1]) / 2, .09, { traz: 14 }) }); peca(k, tubo([j, m], q === 'guitarra' ? [11, 8] : [9, 7]), cor, 4.8); forma(k, tubo([[j[0] + (m[0] - j[0]) * .66, j[1] + (m[1] - j[1]) * .66], [j[0] + (m[0] - j[0]) * .84, j[1] + (m[1] - j[1]) * .84]], [10, 9.5]), q === 'guitarra' ? '#d8323c' : '#15101c', 3.4); mao(k, ...m, cor, .5) });
const escala = (q, n) => guardado('escala' + q + '/' + n, BRACO, k => { const o = [46, -108], m = noInstrumento(q, (q === 'guitarra' ? [140, 116, 92, 68] : [168, 138, 108, 78])[n], 5), j = dobra(o, m, 56, 58, -1), cor = tomPele(q); if (j[1] < m[1]) j[1] = m[1] + 26; peca(k, tubo([o, [(o[0] + j[0]) / 2 + 3, (o[1] + j[1]) / 2], j], q === 'guitarra' ? [15, 13, 11] : [12, 10, 9]), cor, 4.8); peca(k, tubo([j, m], q === 'guitarra' ? [11, 8] : [9, 7]), cor, 4.8); com(k, ...m, INCL[q], () => { for (const d of [-9, -2, 5, 12]) peca(k, tubo([[d - 2, 8], [d, -9]], [4.4, 3.8]), cor, 3) }) });

// bateria: 0,0 = chao embaixo do bumbo
const KIT = [420, 380, 210, 350], maoB = { h: [-92, -150], c: [40, -140], p: [92, -196] }, pontaB = { h: [-134, -138], c: [54, -112], p: [130, -210] };
const kit = () => guardado('kit', KIT, k => { const met = '#aeb8c0', haste = (x, y) => { traco(k, [[x, y], [x, -4]], 8, TINTA, false); traco(k, [[x, y], [x, -4]], 3.6, met, false); traco(k, [[x - 20, 0], [x, -26], [x + 20, 0]], 6, TINTA, false) };
  haste(-138, -126); haste(56, -92); haste(-52, -60);
  const tambor = (x, y, r, h, cor = '#c4342f') => { peca(k, [[x - r, y], [x + r, y], [x + r * .95, y + h], [x - r * .95, y + h]], cor, 5, () => { hachura(k, x + r * .3, y, r, h, 8, 2.2); for (const d of [-.5, .1]) traco(k, [[x + r * d, y + 8], [x + r * d, y + h - 6]], 3, '#e8b9a0', false) }); forma(k, ret(x - r - 2, y + h - 6, 2 * r + 4, 8), '#d6a02f', 3.4); forma(k, elipse(x, y, r + 2, 9), '#d6a02f', 4); forma(k, elipse(x, y - 1, r - 4, 6), '#f6ead0', 2.6) };
  tambor(108, -76, 40, 66); peca(k, elipse(0, -64, 66, 64), '#c4342f', 6); forma(k, elipse(0, -64, 58, 56), '#d6a02f', 3.4); forma(k, elipse(0, -64, 52, 50), '#ecdfbd', 4); dentro(k, elipse(0, -64, 52, 50), () => { for (let i = 0; i < 12; i++) { const a = i / 12 * T2; forma(k, [[Math.cos(a - .1) * 40, -64 + Math.sin(a - .1) * 40], [Math.cos(a) * 54, -64 + Math.sin(a) * 54], [Math.cos(a + .1) * 40, -64 + Math.sin(a + .1) * 40]], '#d6a02f', 2) } letra(k, nome[0] || '', 0, -66, 32, 84, '#2f62b0', 'Pincel', 7); letra(k, nome[1] || '', 0, -38, 34, 78, '#c4342f', 'Pincel', 7) });
  tambor(-34, -152, 30, 34); tambor(-72, -92, 27, 30, '#f1e6c8'); tambor(56, -114, 34, 24, '#cfd6d8') });
const prato = (id, r) => guardado('prato/' + id, [130, 60, 65, 30], k => { peca(k, elipse(0, 0, r, r * .24), '#e0ad36', 4.6, () => { traco(k, elipse(0, 0, r * .66, r * .15), 2, '#a8751c', false); traco(k, elipse(0, 0, r * .84, r * .17, 3.4, 4.6), 4, '#fff3b8', false) }); forma(k, elipse(0, -3, 8, 5), '#c98a22', 3) });
const hastes = () => guardado('hastes', KIT, k => { for (const x of [132, -100]) { traco(k, [[x, x > 0 ? -206 : -224], [x, -4]], 8, TINTA, false); traco(k, [[x, x > 0 ? -206 : -224], [x, -4]], 3.6, '#aeb8c0', false) } });
const bracoB = (l, onde, sobe) => guardado(`bracoB/${l}${onde}${sobe}`, KIT, k => { const o = [l * 54, -196], m0 = maoB[onde], q0 = pontaB[onde], s = [0, 34, 62][sobe], m = [m0[0] + l * sobe * 4, m0[1] - s], q = [q0[0] - l * sobe * 12, q0[1] - s * 1.7], j = dobra(o, m, 48, 48, -l); if (j[1] < o[1] + 14 && !sobe) j[1] = o[1] + 34;
  peca(k, tubo([o, [(o[0] + j[0]) / 2 + l * 5, (o[1] + j[1]) / 2], j], [20, 21, 15]), tomPele('bateria'), 5, () => { if (nanquim) { const [x, y] = [(o[0] + j[0]) / 2 + l * 4, (o[1] + j[1]) / 2]; caveira(k, x, y, .1, { traz: 14 }) } }); peca(k, tubo([j, m], [15, 10]), tomPele('bateria'), 5, () => { if (nanquim) for (const u of [.4, .62]) traco(k, tubo([[j[0] + (m[0] - j[0]) * u, j[1] + (m[1] - j[1]) * u], [j[0] + (m[0] - j[0]) * (u + .08), j[1] + (m[1] - j[1]) * (u + .08)]], [15, 15]), 4) }); traco(k, [[m[0] - (q[0] - m[0]) * .3, m[1] - (q[1] - m[1]) * .3], q], 9, TINTA, false); traco(k, [[m[0] - (q[0] - m[0]) * .3, m[1] - (q[1] - m[1]) * .3], q], 4.6, '#efc98a', false); mao(k, ...m, tomPele('bateria'), l < 0 ? .4 : 2.6) });
// risquinhos de quadrinho saindo da pancada
const estalo = r => guardado('estalo/' + r, [180, 180, 90, 90], k => { for (let i = 0; i < 9; i++) { const a = -2.9 + i * .33, d = i % 2 ? 13 : 24; traco(k, [[Math.cos(a) * r, Math.sin(a) * r * .8], [Math.cos(a) * (r + d), Math.sin(a) * (r + d) * .8]], 6.5, TINTA, false); traco(k, [[Math.cos(a) * r, Math.sin(a) * r * .8], [Math.cos(a) * (r + d), Math.sin(a) * (r + d) * .8]], 3, '#fff3d2', false) } });

const corpo = (q, p) => guardado(`${q}/${p.animo}${p.passo}${p.lado}`, q === 'bateria' ? [300, 330, 150, 290] : CORPO, k => (nanquim ? CORPOSN : CORPOS)[q](k, p));
// lista de tudo que a banda usa, para desenhar durante o carregamento em vez de no meio da musica
function tudo() { const l = []; for (const a of ['normal', 'festa', 'triste']) for (const s of [0, 1, 2, 3]) for (const d of [-1, 1]) for (const q of Object.keys(CORPOS)) l.push(() => corpo(q, pose(a, s, d)));
  for (const q of ['guitarra', 'baixo']) for (let n = 0; n < 4; n++) l.push(() => { if (n < 3) palheta(q, n); escala(q, n) }); for (let n = 0; n < 4; n++) l.push(() => boca(n)); for (const [d, o] of [[-1, 'h'], [1, 'c'], [1, 'p']]) for (const s of [0, 1, 2]) l.push(() => bracoB(d, o, s)); l.push(kit, hastes, () => estalo(34)); return [...l, ...LUGARES[lugar].prepara(guardado)] }

// ---------- tempo ----------
const ate = (l, t, f = x => x) => { let a = 0, b = l.length; while (a < b) { const m = a + b >> 1; f(l[m]) <= t ? a = m + 1 : b = m } return a - 1 };
function mexe(l, t) { const i = ate(l, t, n => n.t), n = l[i], v = l[i + 1], d = n ? t - n.t : 9, f = v ? v.t - t : 9, ida = i % 2 ? 0 : 2; return { mao: d < .11 ? ida : f < .1 ? (i % 2 ? 2 : 0) : 1, casa: Math.min(3, Math.floor((f < .15 ? v.f : n?.f ?? 3) / 4)) } }

export function monta(canvas, k, titulo, traco2 = false) { const mudou = traco2 !== nanquim; nanquim = traco2; QUADRIL = nanquim ? -178 : -158; const h = Math.max(200, canvas.clientHeight || innerHeight), e = h / ALT * Math.min(1.5, devicePixelRatio || 1); c = canvas; g = c.getContext('2d'); k = LUGARES[k] ? k : 0; if (titulo) nome = titulo.map(x => x.toUpperCase());
  c.height = Math.round(ALT * e); c.width = Math.round((canvas.clientWidth || innerWidth) * c.height / h); ultimo = '';
  if (mudou || Math.abs(e - E) > .001 || k !== lugar || !fundo) { E = e; lugar = k; guardados.clear(); fundo = document.createElement('canvas'); fundo.width = Math.ceil(2800 * E); fundo.height = c.height; const q = fundo.getContext('2d'); q.scale(E, E); q.translate(1400, 0); semente(3); LUGARES[lugar].fundo(q, nome); fila = tudo() }
  inteiro = true }
// desenha um pouco por vez enquanto a musica carrega; devolve quantos faltam
export function adianta(ms = 8) { const t = performance.now(); while (fila.length && performance.now() - t < ms) fila.shift()(); return fila.length }
export const conta = () => guardados.size;

// d: t (tempo da musica), tocando, batidas [[t, forte]], bat e voz (palco.json), gui e bai (notas), animo, erro ('guitarra' | 'baixo' | '')
export function quadro(d) {
  if (!c) return false; const { t } = d, B = d.batidas || [], i = ate(B, t, b => b[0]), b0 = B[i]?.[0], b1 = B[i + 1]?.[0], toca = d.tocando && i >= 0 && b1 !== undefined, f = toca ? (t - b0) / (b1 - b0) : 0, passo = toca ? Math.min(3, Math.floor(f * 4)) : 2, lado = i % 2 ? 1 : -1, animo = d.animo || 'normal';
  const G = d.tocando ? mexe(d.gui || [], t) : { mao: 1, casa: 1 }, L = d.tocando ? mexe(d.bai || [], t) : { mao: 1, casa: 1 }, voz = d.tocando ? +(d.voz?.[Math.floor(t * 12)] ?? 0) : 0;
  const bat = d.tocando ? d.bat || [] : [], n = ate(bat, t, x => x[0]), ult = {}, vem = {}; for (let j = n; j >= 0 && t - bat[j][0] < .6; j--) ult[bat[j][1]] ??= t - bat[j][0]; for (let j = n + 1; j < bat.length && bat[j][0] - t < .22; j++) vem[bat[j][1]] ??= bat[j][0] - t;
  const br = q => (ult[q] ?? 9) < .09 ? 0 : (vem[q] ?? 9) < .07 ? 1 : (vem[q] ?? 9) < .2 ? 2 : 1, noPrato = (ult.p ?? 9) < .22 || (vem.p ?? 9) < .16, est = q => (ult[q] ?? 9) < .12 ? 1 : 0, bal = q => (ult[q] ?? 9) < .5 ? Math.round(3 * Math.exp(-ult[q] * 5)) * (Math.floor(ult[q] * 12) % 2 ? -1 : 1) : 0;
  const s = { passo, lado, animo, G: [G.mao, G.casa], L: [L.mao, L.casa], voz, bh: br('h'), bc: br('c'), bp: br('p'), noPrato, eb: est('b'), ec: est('c'), ep: est('p'), vh: bal('h'), vp: bal('p'), erro: d.erro || '', W: c.width }, chave = JSON.stringify(s); if (chave === ultimo) return false; ultimo = chave;
  const larg = c.width / E, abre = Math.max(.72, Math.min(1.25, larg / 1920)), X = x => larg / 2 + x * abre, ps = (q, l = lado) => pose(d.erro === q ? 'triste' : animo, passo, l);
  // so a parte de cima se mexe; o chao de baixo e pintado uma vez
  g.setTransform(E, 0, 0, E, 0, 0); g.save(); if (!inteiro) { g.beginPath(); g.rect(0, 0, larg, 570); g.clip() } g.drawImage(fundo, larg / 2 - 1400, 0, 2800, ALT);
  const cena = { g, X, com, cola, guardado, passo, lado, animo, toca }; LUGARES[lugar].atras?.(cena);
  // bateria no fundo, no meio
  com(g, X(0), 372, 0, () => { cola(g, hastes()); com(g, 132, -208, .16 + s.vp * .09, () => cola(g, prato('p', 48))); com(g, -100, -226, -.14, () => cola(g, prato('p', 48))); com(g, 0, -88, 0, () => cola(g, corpo('bateria', ps('bateria')))); com(g, 0, s.eb ? 2 : 0, 0, () => cola(g, kit())); com(g, -138, -130 , s.vh * .06, () => { cola(g, prato('h', 36), 0, 5); cola(g, prato('h', 36), 0, -2) }); cola(g, bracoB(-1, 'h', s.bh)); cola(g, noPrato ? bracoB(1, 'p', s.bp) : bracoB(1, 'c', s.bc)); if (s.ep) cola(g, estalo(34), 132, -212); if (s.ec && animo === 'festa') cola(g, estalo(34), 56, -120) }, .87);
  LUGARES[lugar].meio?.(cena);
  // na festa eles pulam
  const pulo = animo === 'festa' && toca ? [0, -16, -26, -12][passo] : 0, musico = (q, x, y, vira, extra, sobe = 0) => com(g, X(x), y + sobe, 0, () => { const p = ps(q, vira * lado); if (sobe) forma(g, elipse(0, 4 - sobe, 58, 9), 'rgba(12,6,18,.45)', 0); cola(g, corpo(q, p)); extra?.(p) }, vira, 1);
  musico('voz', -400, 512, 1, p => noTronco(g, p, () => naCabeca(g, { ...p, cab: p.cab * .55 }, () => cola(g, boca(voz), 0, nanquim ? -17 : -10))));
  musico('guitarra', -650, 536, 1, p => noTronco(g, p, () => { cola(g, escala('guitarra', G.casa)); cola(g, palheta('guitarra', G.mao)) }), lado > 0 ? pulo : 0);
  musico('baixo', 440, 526, -1, p => noTronco(g, p, () => { cola(g, escala('baixo', L.casa)); cola(g, palheta('baixo', L.mao)) }), lado < 0 ? pulo : 0);
  LUGARES[lugar].frente?.(cena);
  g.restore(); inteiro = false; return true }
// escurece as bordas: em cima fica o texto do jogo, embaixo comeca a pista. Fica numa camada parada, para nao refazer a cada pose
export function sombra(g, larg, ALT) { const a = g.createLinearGradient(0, 0, 0, ALT); a.addColorStop(0, 'rgba(0,0,0,.86)'); a.addColorStop(.08, 'rgba(0,0,0,.6)'); a.addColorStop(.19, 'rgba(0,0,0,.1)'); a.addColorStop(.5, 'rgba(0,0,0,.1)'); a.addColorStop(.8, 'rgba(0,0,0,.7)'); a.addColorStop(1, 'rgba(0,0,0,.94)'); const b = g.createLinearGradient(0, 0, larg, 0); b.addColorStop(0, 'rgba(0,0,0,.88)'); b.addColorStop(.12, 'rgba(0,0,0,.62)'); b.addColorStop(.2, 'rgba(0,0,0,0)'); b.addColorStop(.88, 'rgba(0,0,0,0)'); b.addColorStop(.95, 'rgba(0,0,0,.85)'); b.addColorStop(1, '#000'); for (const q of [a, b]) { g.fillStyle = q; g.fillRect(0, 0, larg, ALT) } }
