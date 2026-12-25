// Um cartaz de show por lugar. Area do desenho: x 26 a 454, y 112 a 520, numa folha de 480 x 700.
import { TINTA, ale, semente, ret, elipse, curva, traco, forma, dentro, hachura, pinceladas, letra } from './traco.mjs';
const X = 26, Y = 112, W = 428, H = 408, FUNDO = Y + H;
const raios = (k, cx, cy, n, a, b, r0 = 0) => { for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2, d = Math.PI / n; k.fillStyle = i % 2 ? a : b; k.beginPath(); k.moveTo(cx + Math.cos(t - d) * r0, cy + Math.sin(t - d) * r0); k.lineTo(cx + Math.cos(t - d) * 620, cy + Math.sin(t - d) * 620); k.lineTo(cx + Math.cos(t + d) * 620, cy + Math.sin(t + d) * 620); k.fill() } };
function mao(k, x, y, e, cor, vira = 1, chifre = true) { // mao fazendo chifrinho, ou punho
  const m = p => p.map(([a, b]) => [x + a * e * vira, y + b * e]);
  forma(k, m([[-15, 150], [-12, 30], [16, 30], [22, 150]]), cor, 5 * e + 1);
  if (chifre) { forma(k, m(curva([[-20, 4], [-24, -46], [-14, -54], [-6, -44], [-5, 4]])), cor, 5 * e + 1); forma(k, m(curva([[16, 4], [20, -36], [29, -40], [33, -30], [29, 8]])), cor, 5 * e + 1) }
  forma(k, m(curva([[-23, 6], [-12, -8], [22, -8], [32, 6], [29, 32], [14, 46], [-12, 44], [-24, 28]])), cor, 5 * e + 1);
  for (const a of [-4, 9]) traco(k, m([[a, -5], [a + 1, 15]]), 3.5 * e, TINTA, false); traco(k, m(curva([[-20, 24], [-2, 17], [17, 23], [8, 31], [-6, 31]], false)), 4 * e, TINTA, false) }
const multidao = (k, y, cor) => { forma(k, curva([[X - 30, FUNDO + 30], [X - 20, y + 20], ...Array.from({ length: 13 }, (_, i) => [X + i * 37, y + (i % 2 ? 20 : -4) + ale(-6, 6)]), [X + W + 30, y + 20], [X + W + 30, FUNDO + 30]], true, 5), cor, 6) };
const DESENHO = [
  k => { // garagem com o amplificador dentro
    k.fillStyle = '#2fa7a0'; k.fillRect(X, Y, W, H); raios(k, 240, 330, 13, '#2fa7a0', '#48c0b2');
    forma(k, [[X - 20, 240], [240, 138], [X + W + 20, 240], [X + W + 20, FUNDO + 20], [X - 20, FUNDO + 20]], '#e9703a', 7); dentro(k, [[X, 240], [240, 138], [X + W, 240], [X + W, FUNDO], [X, FUNDO]], () => { for (let y = 200; y < FUNDO; y += 26) traco(k, [[X, y], [X + W, y + ale(-3, 3)]], 2.5, '#a8431d', false) });
    traco(k, [[X - 6, 246], [240, 140], [X + W + 6, 246]], 20, TINTA, false); traco(k, [[X - 6, 243], [240, 137], [X + W + 6, 243]], 9, '#ffd23f', false);
    forma(k, ret(104, 262, 272, 262), '#3a1b52', 7); forma(k, ret(104, 262, 272, 74), '#f6ead0', 6); for (const y of [286, 310]) traco(k, [[108, y], [372, y]], 4, TINTA, false);
    k.fillStyle = '#ffd23f'; k.beginPath(); k.moveTo(170, 340); k.lineTo(310, 340); k.lineTo(372, 516); k.lineTo(108, 516); k.fill();
    forma(k, ret(172, 372, 136, 138), '#d92f3c', 6); forma(k, ret(184, 410, 112, 88), '#f6ead0', 5); for (const x of [212, 268]) { forma(k, elipse(x, 454, 23, 25), '#7a4a86', 5); forma(k, elipse(x, 454, 8), TINTA, 0) } for (let i = 0; i < 5; i++) forma(k, elipse(192 + i * 24, 391, 6), '#ffd23f', 3);
    traco(k, curva([[300, 480], [340, 470], [352, 502], [410, 494], [456, 516]], false), 7, TINTA, false) },
  k => { // caneco de cerveja
    k.fillStyle = '#e0383e'; k.fillRect(X, Y, W, H); raios(k, 225, 320, 17, '#e0383e', '#f4603f');
    forma(k, ret(X - 10, 468, W + 20, 70), '#7b3b26', 6); for (const y of [484, 502]) traco(k, [[X, y], [X + W, y + 3]], 2.5, '#4d2018', false);
    traco(k, curva([[306, 262], [384, 256], [396, 330], [374, 402], [304, 404]], false), 46, TINTA, false); traco(k, curva([[306, 262], [384, 256], [396, 330], [374, 402], [304, 404]], false), 28, '#f6ead0', false);
    const c = [[128, 214], [318, 214], [308, 482], [140, 482]]; forma(k, c, '#ffb52b', 9); dentro(k, c, () => { k.fillStyle = '#f08a1c'; k.fillRect(262, 200, 70, 300); k.fillStyle = '#ffdf7a'; k.fillRect(146, 250, 20, 200); hachura(k, 262, 250, 60, 230, 13, 3); for (let i = 0; i < 15; i++) forma(k, elipse(ale(180, 290), ale(280, 465), ale(4, 9)), '#ffe9a8', 2.5) });
    forma(k, curva([[106, 220], [98, 178], [134, 152], [170, 166], [204, 128], [248, 148], [290, 134], [336, 164], [340, 206], [318, 232], [296, 224], [286, 268], [264, 262], [254, 226], [190, 236], [160, 228], [150, 290], [128, 282]]), '#fff6df', 8); for (const [x, y] of [[160, 192], [214, 166], [280, 180]]) traco(k, curva([[x - 18, y], [x, y + 11], [x + 20, y - 3]], false), 4, TINTA, false) },
  k => { // festa: varal de luzes, caixa de som e copos vermelhos
    raios(k, 240, 300, 15, '#5a2f9e', '#7444bd'); forma(k, ret(X - 10, 452, W + 20, 90), '#e9a24a', 6); for (const y of [474, 498]) traco(k, [[X, y], [X + W, y + 3]], 2.5, '#9a5426', false);
    for (const [y, d] of [[132, 46], [176, 58]]) { const f = u => [X + W * u, y + Math.sin(u * Math.PI) * d]; traco(k, Array.from({ length: 15 }, (_, i) => f(i / 14)), 5, TINTA, false); for (let i = 0; i < 8; i++) { const [x, z] = f((i + .5) / 8); forma(k, elipse(x, z + 15, 11, 14), ['#ffd23f', '#ff6a5a', '#5fd0c0', '#ff9ac4'][(i + (d > 50)) % 4], 4) } }
    forma(k, ret(158, 262, 164, 226), '#2c2a55', 8); forma(k, elipse(240, 322, 38), '#c98f4e', 6); forma(k, elipse(240, 322, 13), TINTA, 0); forma(k, elipse(240, 420, 56), '#c98f4e', 7); dentro(k, elipse(240, 420, 56), () => hachura(k, 236, 370, 60, 110, 11, 3)); forma(k, elipse(240, 420, 20), '#ffd23f', 5);
    for (const [x, y, e, g] of [[92, 414, 1.1, -.1], [388, 408, 1.15, .12], [356, 452, .85, -.05]]) { const c = Math.cos(g) * e, s = Math.sin(g) * e, m = p => p.map(([a, b]) => [x + a * c - b * s, y + a * s + b * c]); forma(k, m([[-34, -46], [34, -46], [24, 54], [-24, 54]]), '#e0383e', 7); for (const b of [-8, 14]) traco(k, m([[-29, b], [29, b]]), 3.5, '#8f1a2c', false); forma(k, m(elipse(0, -46, 36, 10)), '#fff6df', 6) }
    for (let i = 0; i < 26; i++) { const x = ale(X + 8, X + W - 8), y = ale(230, 440); if (x > 145 && x < 335) continue; const a = ale(0, 3); forma(k, [[x - 7 * Math.cos(a), y - 7 * Math.sin(a)], [x + 7 * Math.cos(a), y + 7 * Math.sin(a)], [x + 7 * Math.cos(a) - 5 * Math.sin(a), y + 7 * Math.sin(a) + 5 * Math.cos(a)], [x - 7 * Math.cos(a) - 5 * Math.sin(a), y - 7 * Math.sin(a) + 5 * Math.cos(a)]], ['#ffd23f', '#ff6a5a', '#5fd0c0'][i % 3], 2) } },
  k => { // microfone na frente dos raios
    raios(k, 240, 262, 19, '#ffcf2e', '#ff8f2a'); forma(k, elipse(240, 262, 148), '#e63f6a', 7); dentro(k, elipse(240, 262, 148), () => hachura(k, 260, 240, 140, 180, 12, 3));
    traco(k, [[240, 370], [240, FUNDO + 20]], 30); traco(k, [[240, 370], [240, FUNDO + 20]], 14, '#9fc7d8', false);
    const p = a => { const c = Math.cos(-.35), s = Math.sin(-.35); return a.map(([x, y]) => [240 + x * c - y * s, 300 + x * s + y * c]) };
    forma(k, p([[-34, 0], [34, 0], [22, 146], [-22, 146]]), '#2c2a55', 8); traco(k, p([[-16, 18], [-9, 124]]), 7, '#7f86d6', false); forma(k, p(curva([[-58, -20], [-62, -86], [-32, -132], [32, -132], [62, -86], [58, -20], [0, -4]])), '#c9dbe2', 9);
    dentro(k, p(curva([[-58, -20], [-62, -86], [-32, -132], [32, -132], [62, -86], [58, -20], [0, -4]])), () => { for (let i = -5; i < 7; i++) { traco(k, p([[i * 17 - 40, -140], [i * 17 + 40, 0]]), 3.4, TINTA, false); traco(k, p([[i * 17 + 40, -140], [i * 17 - 40, 0]]), 3.4, TINTA, false) } }); forma(k, p(ret(-62, -32, 124, 24)), '#ffcf2e', 7); multidao(k, 476, '#2c1b45') },
  k => { // cortina do teatro e um facho de luz numa guitarra
    k.fillStyle = '#1f2f6b'; k.fillRect(X, Y, W, H); k.fillStyle = '#ffe27a'; k.beginPath(); k.moveTo(214, Y); k.lineTo(266, Y); k.lineTo(356, 470); k.lineTo(124, 470); k.fill(); forma(k, ret(X - 10, 462, W + 20, 80), '#b5652e', 6); forma(k, elipse(240, 484, 110, 18), '#fff0a8', 0);
    traco(k, [[250, 206], [238, 372]], 24); traco(k, [[250, 206], [238, 372]], 12, '#e8b26a', false); forma(k, [[238, 164], [268, 160], [262, 214], [240, 212]], '#e8b26a', 6);
    forma(k, curva([[222, 350], [196, 330], [184, 362], [200, 392], [176, 436], [204, 480], [262, 482], [296, 446], [278, 400], [288, 370], [276, 342], [254, 356]]), '#2bb5a0', 8); forma(k, curva([[226, 372], [212, 420], [232, 456], [266, 436], [256, 372]]), '#fff6df', 5); for (const y of [390, 414]) traco(k, [[228, y], [254, y + 3]], 8, TINTA, false);
    for (const l of [0, 1]) { const m = p => p.map(([x, y]) => [l ? 480 - x : x, y]), c = m(curva([[10, 100], [176, 100], [160, 210], [104, 320], [70, 350], [92, 420], [96, 540], [10, 540]], true, 5)); forma(k, c, '#3f7fe0', 8); dentro(k, c, () => { for (let i = 0; i < 6; i++) { const p = m(curva([[34 + i * 26, 100], [30 + i * 21, 220], [30 + i * 12, 345], [30 + i * 14, 530]], false)); traco(k, p, i % 2 ? 5 : 13, i % 2 ? TINTA : '#2a52b0', false) } }); traco(k, m([[22, 340], [92, 356]]), 22, TINTA, false); traco(k, m([[22, 340], [92, 356]]), 12, '#ffcf2e', false) }
    forma(k, curva([[X - 20, Y - 20], [X - 20, 168], [80, 192], [134, 166], [188, 192], [240, 166], [292, 192], [346, 166], [400, 192], [X + W + 20, 166], [X + W + 20, Y - 20]], true, 5), '#2a52b0', 7) },
  k => { // plateia da arena
    k.fillStyle = '#ff8a24'; k.fillRect(X, Y, W, H); for (const [x, a, c] of [[90, 200, '#ffd23f'], [190, 60, '#ffb03a'], [300, 420, '#ffd23f'], [390, 260, '#ffb03a']]) { k.fillStyle = c; k.beginPath(); k.moveTo(x - 10, Y); k.lineTo(x + 10, Y); k.lineTo(a + 75, 430); k.lineTo(a - 75, 430); k.fill() }
    traco(k, [[X, 134], [X + W, 134]], 9, TINTA, false); traco(k, [[X, 160], [X + W, 160]], 9, TINTA, false); for (let x = X; x < X + W; x += 38) traco(k, [[x, 134], [x + 19, 160], [x + 38, 134]], 4, TINTA, false); for (const x of [90, 190, 300, 390]) forma(k, elipse(x, 170, 19, 15), '#fff0a8', 6);
    forma(k, ret(118, 300, 244, 130), '#8a2f7a', 6); for (const x of [138, 296]) { forma(k, ret(x, 312, 46, 104), '#ff5d4d', 5); for (const y of [340, 388]) forma(k, elipse(x + 23, y, 15), TINTA, 0) } forma(k, elipse(240, 372, 38, 36), '#fff6df', 6); forma(k, elipse(240, 372, 13), '#ff5d4d', 4);
    multidao(k, 432, '#b0384a'); mao(k, 120, 400, .95, '#f4b183', -1); mao(k, 356, 384, 1.05, '#8a5236'); mao(k, 240, 442, .85, '#e79a68', 1, false); multidao(k, 492, '#3a1b52') },
  k => { // festival ao ar livre
    raios(k, 240, 372, 21, '#7a45c8', '#9d63e0'); forma(k, elipse(240, 372, 108), '#ffcf2e', 8); dentro(k, elipse(240, 372, 108), () => { k.fillStyle = '#ff8f2a'; for (const y of [330, 360, 392]) k.fillRect(120, y, 240, 12) });
    forma(k, curva([[X - 30, 440], [90, 372], [190, 410], [300, 398], [396, 356], [X + W + 30, 420], [X + W + 30, 560], [X - 30, 560]], true, 6), '#2fa36b', 7);
    for (const [x, y, e, c] of [[112, 376, 1, '#e63f5a'], [350, 366, 1.08, '#2f8fe0']]) { const m = p => p.map(([a, b]) => [x + a * e, y + b * e]), t = m([[0, -66], [64, 4], [54, 76], [-54, 76], [-64, 4]]); forma(k, t, '#fff6df', 7); dentro(k, t, () => { for (const i of [-1.5, .1, 1.5]) forma(k, m([[0, -66], [i * 34 - 14, 80], [i * 34 + 14, 80]]), c, 0) }); traco(k, t, 7); forma(k, m([[-10, 76], [0, 16], [16, 76]]), TINTA, 0); traco(k, m([[0, -66], [0, -98]]), 5, TINTA, false); forma(k, m([[0, -98], [30, -88], [0, -76]]), '#ffcf2e', 5) }
    multidao(k, 470, '#46256e'); mao(k, 236, 450, .8, '#f4b183') },
  k => { // aviao dando a volta no mundo
    raios(k, 240, 360, 17, '#ff8fb8', '#ffb3cf'); const R = 142, cx = 240, cy = 372; forma(k, elipse(cx, cy, R), '#3f82dd', 9);
    dentro(k, elipse(cx, cy, R), () => { for (const p of [[[120, 300], [160, 258], [214, 262], [226, 300], [196, 322], [186, 352], [150, 344]], [[186, 372], [226, 384], [232, 424], [206, 478], [188, 440]], [[268, 262], [330, 256], [384, 300], [376, 344], [338, 330], [306, 346], [280, 312]], [[282, 358], [326, 362], [338, 404], [308, 456], [284, 410]]]) forma(k, curva(p), '#3aa657', 6); for (const r of [.38, .78]) traco(k, elipse(cx, cy, R * r, R), 2.6, '#1f4f9a'); traco(k, [[90, cy], [390, cy]], 2.6, '#1f4f9a', false); hachura(k, 290, 320, 110, 200, 13, 3) }); traco(k, elipse(cx, cy, R), 9);
    const rota = curva([[52, 470], [96, 500], [230, 470], [360, 372], [404, 262]], false); for (let i = 0; i < rota.length - 1; i += 3) traco(k, [rota[i], rota[Math.min(i + 1, rota.length - 1)]], 24, '#fff6df', false);
    const c = Math.cos(-.62), s = Math.sin(-.62), m = p => p.map(([a, b]) => [330 + (a * c - b * s) * 1.12, 214 + (a * s + b * c) * 1.12]);
    forma(k, m([[-14, -8], [-62, -92], [-34, -92], [36, -10]]), '#c9dbe2', 7); forma(k, m([[-86, -4], [-114, -50], [-92, -50], [-60, -8]]), '#e0383e', 6); forma(k, m(curva([[-104, 4], [-60, -18], [40, -22], [92, -10], [104, 6], [84, 18], [20, 24], [-60, 18]])), '#fff6df', 8); forma(k, m([[-18, 8], [-70, 86], [-40, 88], [38, 12]]), '#e2f0f4', 7); for (let i = 0; i < 5; i++) forma(k, m(elipse(-44 + i * 22, -4, 5)), '#3f82dd', 3); forma(k, m([[74, -12], [94, -6], [88, 2], [70, 0]]), '#26316f', 4);
    for (const [x, y] of [[76, 170], [150, 150]]) forma(k, curva([[x - 40, y + 12], [x - 24, y - 10], [x, y - 18], [x + 24, y - 8], [x + 42, y + 12], [x, y + 18]]), '#fff6df', 6) },
];
export function pintaCartaz(c, i, d, nome, cor) {
  const k = c.getContext('2d'), e = c.width / 480; k.setTransform(e, 0, 0, e, 0, 0); semente(99 + i * 31);
  k.fillStyle = '#f7e9c8'; k.fillRect(0, 0, 480, 700); pinceladas(k, 480, 700, 40, ['#f1dfb6', '#fbf1d8'], 160, 16);
  dentro(k, ret(X, Y, W, H), () => { k.lineWidth = 1; if (d.aberto) DESENHO[i](k); pinceladas(k, 480, 700, 0, [], 1, 1) }); traco(k, ret(X, Y, W, H), 8);
  letra(k, nome, 240, 60, 46, 420); if (d.aberto) letra(k, (i + 1) + 'ª parada da turnê', 240, 95, 28, 400, '#c22f36', 'Marcador');
  if (d.aberto) letra(k, d.nome, 240, 604, 92, 416, cor, 'Pincel', 13), letra(k, d.linha, 240, 668, 32, 400, TINTA, 'Marcador');
  if (!d.aberto) { k.fillStyle = 'rgba(30,17,44,.95)'; k.fillRect(0, 0, 480, 700); hachura(k, 0, 0, 480, 700, 22, 5, 'rgba(12,6,18,.8)'); /* sem spoiler: nem nome nem desenho */ k.save(); k.translate(240, 330); k.rotate(-.17); forma(k, ret(-270, -44, 540, 88), '#ffcf2e', 7); letra(k, 'Trancado', 0, 24, 68, 400); k.restore() }
  traco(k, ret(4, 4, 472, 692), 7) }
