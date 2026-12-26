// Garagem: parede verde-agua descascada, portao pichado, sofa com dois amigos e o caramelo
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, pecaN, tom, tubo, com, caveira, raio, falante, pichado, riscos, penas, chapado, janela, noite, lua, lambe, tijolos, som, cabecote, fileiras, respingo, veuCor } from './comum.mjs';
import { guardado, cola } from '../ferramentas.mjs';
import { pinceladas } from '../traco.mjs';
const pinceladasEm = (k, x, y, w, h, n, cores) => { k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); k.translate(x, y); pinceladas(k, w, h, n, cores, 420, 22); k.restore() };
const em2 = (k, x, y) => new Proxy(k, { get: (o, p) => { const v = o[p]; if (p === 'moveTo' || p === 'lineTo') return (a, b) => v.call(o, a + x, b + y); return typeof v === 'function' ? v.bind(o) : v }, set: (o, p, v) => { o[p] = v; return true } });
// parede de reboco descascado e tijolo aparente, igual ao camarim do menu
function parede(k) {
  for (const [x, y, w, h] of [[-1180, 70, 420, 190], [-520, 250, 300, 150], [420, 300, 460, 120], [760, 60, 560, 190], [-760, 10, 260, 90]]) { const p = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283, r = ale(.72, 1.08); p.push([x + w / 2 + Math.cos(a) * w / 2 * r, y + h / 2 + Math.sin(a) * h / 2 * r]) } const q = curva(p, true, 4); forma(k, q, '#234f73', 0); dentro(k, q, () => hachura(k, x - 20, y - 20, w + 40, h + 40, 13, 1.8, '#17304f')) }
  for (const [x, y, r] of [[-745, 196, 50], [400, 118, 46], [905, 250, 74], [-1240, 300, 80]]) { const p = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; p.push([x + Math.cos(a) * r * 1.35 * ale(.78, 1.1), y + Math.sin(a) * r * ale(.75, 1.1)]) } traco(k, p, 13, '#8fc4b2'); forma(k, p, '#3a1a33', 6); dentro(k, p, () => { for (let j = -5; j < 6; j++) for (let i = -4; i < 5; i++) { const bx = x + i * 44 + (j % 2 ? 22 : 0), by = y + j * 20, b = ret(bx - 19, by - 7, 38, 14); forma(k, b, i * j % 3 ? '#b9472c' : '#d6602f', 3.4); penas(k, [[bx + 19, by + 7], [bx - 19, by + 7]], bx, by - 40, 10, 2.6, 4) } }); traco(k, p, 6); for (const [a, l] of [[-.7, 60], [2.4, 54]]) traco(k, [[x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * .9], [x + Math.cos(a) * (r * 1.2 + l * .5), y + Math.sin(a) * r - 14], [x + Math.cos(a) * (r * 1.2 + l), y + Math.sin(a) * (r + l * .5)]], 3.4, TINTA, false) } }

// parede do fundo: x de -1400 a 1400, y de 0 a 400
export function fundo(k) {
  k.fillStyle = '#2f7d78'; k.fillRect(-1400, 0, 2800, 402); pinceladasEm(k, -1400, 0, 2800, 400, 46, ['#378a83', '#2a716e', '#3c958b']);
  parede(k);
  for (let x = -1380; x < 1400; x += 92) { traco(k, [[x + ale(-3, 3), 0], [x + ale(-3, 3), 400]], 3, '#1d4f52', false); if (ale() > .55) forma(k, elipse(x + 45, ale(130, 360), 5, 9), '#215a5b', 2) }
  forma(k, ret(-1400, 384, 2800, 20), '#7a4326', 5);
  // portao de enrolar atras da bateria
  const P = ret(-330, 56, 660, 346); forma(k, ret(-352, 34, 704, 368), '#4a2d5e', 6); pecaN(k, P, '#5663a8', 5, () => { for (let y = 82; y < 400; y += 27) { traco(k, [[-330, y], [330, y]], 4, '#2d3563', false); traco(k, [[-330, y + 5], [330, y + 5]], 2.6, '#7f8cd0', false) } hachura(k, 210, 60, 130, 340, 15, 3, '#2d3563'); riscos(em2(k, -330, 56), 660, 340, 20, '#8f9be0', 2.6, 70) });
  pichado(k, 'BARULHO', -205, 172, 62, '#ff9a2a', { giro: -.1, pingos: 3, gordo: .05 }); pichado(k, 'É AQUI', 222, 178, 62, '#ff9a2a', { giro: .07, pingos: 3, gordo: .05 });
  // prateleira com latas e caixas (esquerda)
  for (const y of [150, 236]) { forma(k, ret(-690, y, 260, 13), '#a8693a', 5); for (const x of [-670, -450]) forma(k, [[x, y + 13], [x + 13, y + 13], [x, y + 40]], '#6d3d20', 4) }
  const lata = (x, y, h, cor) => { pecaN(k, ret(x, y - h, 36, h), cor, 4); forma(k, ret(x - 2, y - h - 5, 40, 8), '#cfd6d8', 3); forma(k, curva([[x + 5, y - h], [x + 12, y - h], [x + 11, y - h + 17], [x + 6, y - h + 13]]), tom(cor, .35), 2) };
  lata(-680, 150, 42, '#d8323c'); lata(-636, 150, 36, '#ffc93a'); lata(-590, 150, 44, '#3aa657'); pecaN(k, ret(-540, 96, 92, 54), '#c98f4e', 4.5, () => letra(k, 'NATAL', -495, 131, 26, 80, TINTA, 'Marcador')); pecaN(k, ret(-676, 182, 104, 54), '#c98f4e', 4.5, () => letra(k, 'FITAS K7', -626, 216, 22, 92, TINTA, 'Marcador')); lata(-552, 236, 34, '#9558d6'); pecaN(k, elipse(-478, 210, 25), '#e88324', 4.5, () => { traco(k, [[-505, 210], [-450, 210]], 3, TINTA, false); traco(k, curva([[-490, 184], [-472, 210], [-490, 236]], false), 3, TINTA, false) });
  // cartaz torto e placa ignorada
  k.save(); k.translate(536, 150); k.rotate(.05); forma(k, ret(-52, -66, 104, 132), '#f6ead0', 5); letra(k, 'SILÊNCIO', 0, -34, 26, 92, TINTA, 'Pincel'); letra(k, 'depois das 22h', 0, -14, 17, 92, TINTA, 'Mao'); caveira(k, 0, 26, .22, { moicano: '#c4342f', traz: 9 }); traco(k, [[-60, -72], [58, 64]], 8, '#d8323c', false); k.restore();
  // bicicleta pendurada
  k.save(); k.translate(712, 150); k.rotate(-.1); for (const x of [-62, 62]) { traco(k, elipse(x, 20, 42), 9); traco(k, elipse(x, 20, 42), 3.4, '#8b93a3'); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI; traco(k, [[x + Math.cos(a) * 38, 20 + Math.sin(a) * 38], [x - Math.cos(a) * 38, 20 - Math.sin(a) * 38]], 1.6, TINTA, false) } } for (const [e, c] of [[11, TINTA], [5.5, '#ffc93a']]) { traco(k, [[-62, 20], [-26, -34], [36, -34], [0, 22], [-62, 20]], e, c, false); traco(k, [[-32, -48], [0, 22]], e, c, false); traco(k, [[62, 20], [32, -52], [48, -62]], e, c, false) } forma(k, curva([[-48, -54], [-18, -54], [-22, -45], [-44, -44]]), TINTA, 0); k.restore();
  // varal de lampadas de natal
  const F = u => [-1400 + 2800 * u, 66 + Math.abs(Math.sin(u * Math.PI * 5)) * 38]; traco(k, Array.from({ length: 121 }, (_, i) => F(i / 120)), 3.4, TINTA, false); for (let i = 0; i < 46; i++) { const [x, y] = F((i + .5) / 46); forma(k, elipse(x, y + 10, 6.5, 9), ['#ffd23f', '#ff6a5a', '#5fd0c0', '#ff9ac4'][i % 4], 3) }
}
export function chaoPlano(k) {
  k.fillStyle = '#6d6478'; k.fillRect(-1400, 402, 2800, 560); pinceladasEm(k, -1400, 404, 2800, 550, 90, ['#776e83', '#625a6d']); traco(k, [[-1400, 403], [1400, 403]], 6, TINTA, false);
  for (const x of [-1100, -760, -420, 330, 700, 1060]) traco(k, [[x, 404], [x * 2.1, 960]], 3, '#463f52', false); forma(k, curva([[-880, 500], [-800, 484], [-730, 496], [-700, 514], [-780, 530], [-870, 522]]), '#2f2838', 0); for (const x of [-560, 620, 980]) traco(k, [[x, 420], [x + 24, 440], [x + 10, 458], [x + 46, 482]], 3.4, TINTA, false);
}
function soltos(k) {
  // amplificador do guitarrista
  pecaN(k, ret(-960, 236, 172, 166), '#4a3266', 6); forma(k, ret(-948, 280, 148, 112), '#c9a869', 4.5); falante(k, -911, 336, 33, { rasgado: true }); falante(k, -838, 336, 33); forma(k, ret(-948, 246, 148, 27), '#ffc93a', 4); for (let i = 0; i < 5; i++) forma(k, elipse(-934 + i * 23, 259, 7), '#d8323c', 3);
  pecaN(k, ret(-1190, 118, 190, 284), '#7d5aa6', 5, () => { traco(k, [[-1190, 214], [-1000, 214]], 4, TINTA, false); caveira(k, -1095, 300, .4); }); 
  // tapete da bateria e cabos
  forma(k, [[-250, 384], [250, 384], [330, 470], [-330, 470]], '#a82a3c', 5); dentro(k, [[-250, 384], [250, 384], [330, 470], [-330, 470]], () => { traco(k, [[-226, 394], [226, 394], [294, 460], [-294, 460]], 7, '#ffc93a') });
  for (const v of [[[-800, 400], [-740, 452], [-600, 470], [-560, 540]], [[560, 404], [600, 460], [470, 500], [430, 545]]]) traco(k, curva(v, false), 7, TINTA, false);
}
// ---------- a plateia da garagem: dois amigos no sofa e o caramelo ----------
const SOFA = [470, 340, 235, 300];
function amigo(k, x, q, fase) { const [cor, pl, cabelo] = q ? ['#e88324', '#f0c49a', '#3b2447'] : ['#3aa657', '#8d5836', '#1f1512'], dy = fase === 'sobe' ? -8 : fase === 'festa' ? -16 : fase === 'triste' ? 8 : 0;
  for (const l of [-1, 1]) { pecaN(k, tubo([[x + l * 16, -62], [x + l * 27, -58], [x + l * 27, -12]], [17, 16, 11]), q ? '#3d5b98' : '#54496b', 4.6); pecaN(k, curva([[x + l * 27 - 14, -20], [x + l * 27 + 12, -20], [x + l * 32 + 15, -2], [x + l * 32 - 18, -2]], true, 4), q ? '#ffc93a' : '#f1e6c8', 4) }
  pecaN(k, curva([[x - 35, -140 + dy], [x, -150 + dy], [x + 35, -140 + dy], [x + 34, -56], [x - 34, -56]], true, 4), cor, 5, () => q ? raio(k, x, -100 + dy, .32, 0, '#fff3d2', 9) : letra(k, '77', x, -88 + dy, 40, 50, '#fff3d2', 'Pincel'));
  const braco = (l, m, j) => { pecaN(k, tubo([[x + l * 32, -134 + dy], j, m], [12, 11, 8]), cor, 4.6); pecaN(k, elipse(...m, 10, 9), pl, 4) };
  if (fase === 'festa') for (const l of [-1, 1]) { const m = [x + l * 50, -214 + dy]; braco(l, m, [x + l * 58, -164 + dy]); for (const d of [-6, 6]) pecaN(k, tubo([[m[0] + d, m[1] - 4], [m[0] + d * 1.3, m[1] - 21]], [4, 3.6]), pl, 3) }
  else if (fase === 'triste') { braco(1, [x + 6, -96], [x + 40, -96]); braco(-1, [x - 8, -92], [x - 40, -94]); pecaN(k, ret(x - 10, -116, 21, 30), '#2a2136', 3.6); forma(k, ret(x - 6, -112, 13, 20), '#8fd6ff', 0) }
  else { braco(-1, [x - 26, -66], [x - 46, -96]); braco(1, [x + 34, -104 + dy], [x + 52, -96]); if (!q) { pecaN(k, ret(x + 26, -132 + dy, 18, 30), '#d8323c', 3.6); forma(k, ret(x + 26, -122 + dy, 18, 7), '#fff3d2', 0) } }
  const hy = -160 + dy + (fase === 'desce' ? 5 : 0), rx = fase === 'desce' ? .08 : fase === 'triste' ? .14 : -.04; com(k, x, hy, rx, () => { forma(k, ret(-9, -8, 18, 22), tom(pl, -.3), 3.6); if (q) pecaN(k, curva([[-34, -48], [0, -76], [34, -48], [40, 8], [22, 16], [-22, 16], [-40, 8]], true, 5), cabelo, 4.6);
    pecaN(k, curva([[-27, -48], [0, -60], [27, -48], [28, -22], [17, 2], [0, 9], [-17, 2], [-28, -22]], true, 5), pl, 4.6);
    if (q) { pecaN(k, curva([[-32, -38], [-30, -62], [0, -78], [30, -62], [32, -38], [0, -45]], true, 4), '#d8323c', 4.6, () => { for (const d of [-18, -6, 6, 18]) traco(k, [[d, -76], [d * 1.2, -42]], 2.6, '#8c1f2b', false) }); forma(k, elipse(0, -80, 9), '#fff3d2', 3.6) } else { pecaN(k, curva([[-31, -38], [-30, -58], [0, -72], [30, -58], [31, -38], [0, -42]], true, 4), '#3f82dd', 4.6); pecaN(k, curva([[-30, -42], [-8, -46], [-14, -34], [-50, -30], [-52, -38]], true, 4), '#2a5fae', 4) }
    for (const l of [-1, 1]) { if (fase === 'desce' || fase === 'triste') traco(k, curva([[l * 11 - 6, -24], [l * 11, -21], [l * 11 + 6, -24]], false), 3.2, TINTA, false); else { forma(k, elipse(l * 11, -24, 5.5, 6), '#fffaf0', 2.6); forma(k, elipse(l * 11 - 1.5, -24, 2.6), TINTA, 0) } }
    if (fase === 'festa') { forma(k, elipse(0, -5, 10, 8), '#8c1f2b', 3.2); forma(k, ret(-6, -12, 12, 4), '#fffaf0', 0) } else traco(k, curva(fase === 'triste' ? [[-7, -3], [0, -7], [7, -3]] : [[-8, -9], [0, -3], [8, -9]], false), 3.2, TINTA, false) }) }
export const sofa = () => [SOFA, k => { pecaN(k, curva([[-196, -128], [0, -138], [196, -128], [200, -40], [-200, -40]], true, 4), '#8c4a2f', 6, () => { hachura(k, 80, -130, 110, 90, 12, 2.6); traco(k, [[0, -136], [0, -40]], 4, TINTA, false) }); pecaN(k, ret(-178, -72, 356, 44), '#a85a38', 5.5, () => { traco(k, [[0, -72], [0, -28]], 4, TINTA, false); forma(k, ret(-120, -66, 34, 30), '#ffc93a', 3) }); for (const l of [-1, 1]) { pecaN(k, curva([[l * 176, -96], [l * 200, -104], [l * 222, -92], [l * 220, -12], [l * 178, -12]], true, 4), '#8c4a2f', 6); forma(k, ret(l * 200 - 8, -12, 16, 14), '#3a2016', 4) } }];
export const amigos = f => [SOFA, k => { amigo(k, -128, 0, f); amigo(k, -30, 1, f === 'sobe' ? 'desce' : f === 'desce' ? 'sobe' : f) }];
export const CAO = [230, 210, 115, 190], cao = f => [CAO, k => { const c = '#d9913f', d = f === 'desce' ? 6 : 0; // vira-lata caramelo
  pecaN(k, tubo([[52, -34], [80, -46], [f === 'sobe' ? 100 : 86, f === 'sobe' ? -66 : -84]], [9, 8, 4]), c, 4.4); pecaN(k, curva([[-28, -96 + d], [8, -100 + d], [48, -62], [60, -18], [52, -2], [-34, -2], [-38, -40]], true, 5), c, 5, () => forma(k, elipse(-22, -44, 20, 34), '#f4dcae', 0)); for (const x of [-26, 2]) pecaN(k, tubo([[x, -52], [x - 1, -8]], [11, 9]), c, 4.4); for (const x of [-30, -2, 44]) pecaN(k, elipse(x, -6, 15, 8), '#f4dcae', 4);
  com(k, -14, -100 + d + (f === 'triste' ? 16 : 0), f === 'festa' ? .62 : f === 'desce' ? -.1 : .05, () => { pecaN(k, curva([[-30, -34], [0, -46], [30, -34], [32, -4], [16, 12], [-16, 12], [-32, -4]], true, 5), c, 5); pecaN(k, curva([[-52, -12], [-22, -16], [-8, -2], [-16, 14], [-46, 13], [-58, 0]], true, 5), '#f4dcae', 4.6); forma(k, elipse(-53, -7, 9, 7), TINTA, 0);
    if (f === 'festa') { pecaN(k, curva([[-46, 12], [-18, 13], [-20, 28], [-40, 28]], true, 4), '#8c1f2b', 4) } else traco(k, curva([[-48, 8], [-34, 12], [-20, 5]], false), 3, TINTA, false); if (f === 'sobe') pecaN(k, curva([[-38, 10], [-26, 10], [-28, 28], [-37, 27]], true, 4), '#e2556a', 3);
    if (f === 'triste' || f === 'festa') traco(k, curva([[-18, -21], [-11, -17], [-4, -21]], false), 3.6, TINTA, false); else { forma(k, elipse(-11, -20, 5), TINTA, 0); forma(k, elipse(-12.5, -22, 1.7), '#fff', 0) }
    pecaN(k, curva(f === 'triste' ? [[8, -36], [24, -36], [16, 10], [-10, 16], [-6, -2]] : f === 'sobe' ? [[8, -38], [30, -36], [54, -26], [50, -10], [24, -14]] : [[8, -38], [30, -34], [42, -4], [34, 12], [20, -8]], true, 5), '#a8622a', 4.6) }); forma(k, ret(-34, -88 + d + (f === 'triste' ? 10 : 0), 40, 9), '#d8323c', 3.6); forma(k, elipse(-16, -74 + d + (f === 'triste' ? 10 : 0), 6), '#ffc93a', 3) }];

const MOMENTO = { a: 'desce', b: 'sobe', fa: 'desce', fb: 'festa', triste: 'triste' };
const TEAL = ['#378a83', '#2a716e', '#3c958b'], base = (k, w, h) => { chapado(k, w, h, '#2f7d78', TEAL, 46); for (let x = 20; x < w; x += 110) traco(k, [[x, 0], [x + ale(-3, 3), h]], 3, '#1d4f52', false); forma(k, ret(0, h - 22, w, 22), '#7a4326', 5) };
// painel de ferramentas, janela e banner: a parede do lado do guitarrista
const esq = (k, w, h) => { base(k, w, h); janela(k, 210, 90, 250, 190, q => { noite(q, 210, 90, 250, 190, 22); lua(q, 390, 150, 36) }); forma(k, ret(760, 80, 480, 230), '#c98f4e', 6); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) forma(k, elipse(790 + i * 53, 108 + j * 56, 3), TINTA, 0);
  traco(k, [[830, 130], [830, 250]], 17); traco(k, [[830, 130], [830, 250]], 9, '#d8323c', false); pecaN(k, ret(796, 112, 70, 30), '#aeb8c0', 5); traco(k, [[930, 120], [930, 260]], 20); traco(k, [[930, 120], [930, 260]], 12, '#aeb8c0', false); forma(k, elipse(930, 116, 20), '#aeb8c0', 5); forma(k, elipse(930, 104, 9), '#c98f4e', 4); pecaN(k, [[1000, 130], [1170, 200], [1000, 206]], '#cfd6d8', 5); pecaN(k, curva([[960, 150], [1004, 128], [1008, 210], [966, 204]], true, 4), '#e88324', 5); for (let x = 1010; x < 1160; x += 14) traco(k, [[x, 206], [x + 7, 214]], 3, TINTA, false);
  lambe(k, 560, 190, 120, 160, '#ffcf2e', -.06, 'caveira', 'ENSAIO'); lambe(k, 1360, 200, 116, 150, '#ff8f7a', .07, 'disco', 'VINIL') };
const dir = (k, w, h) => { base(k, w, h); lambe(k, 150, 190, 120, 160, '#5fd0c0', .06, 'mao', 'AO VIVO'); janela(k, 330, 90, 240, 190, q => noite(q, 330, 90, 240, 190, 26)); com(k, 760, 260, .12, () => { pecaN(k, curva([[0, -200], [44, -120], [52, 20], [30, 150], [0, 178], [-30, 150], [-52, 20], [-44, -120]], true, 6), '#ff9ac4', 7, () => { forma(k, ret(-14, -210, 28, 400), '#fff3d2', 3); raio(k, 0, -30, .8, 0, '#d8323c') }) }); pichado(k, 'ROCK', 1130, 230, 110, '#e2559a', { giro: -.06, pingos: 5 }) };
const tras = (k, w, h) => { base(k, w, h); forma(k, ret(1180, 70, 230, 430), '#4a2d5e', 6); pecaN(k, ret(1200, 90, 190, 410), '#e8a13a', 6, () => { for (const [x, y] of [[1220, 116], [1306, 116], [1220, 300], [1306, 300]]) forma(k, ret(x, y, 66, y < 200 ? 150 : 160), '#c97f28', 4) }); forma(k, elipse(1372, 300, 9), '#ffe27a', 4); letra(k, 'NÃO ENTRE', 1295, 60, 34, 200, '#f1e6c8', 'Marcador');
  forma(k, elipse(980, 130, 60), '#f6ead0', 7); for (let i = 0; i < 12; i++) { const a = i * .5236; traco(k, [[980 + Math.cos(a) * 46, 130 + Math.sin(a) * 46], [980 + Math.cos(a) * 54, 130 + Math.sin(a) * 54]], 4, TINTA, false) } traco(k, [[980, 130], [980, 92]], 6, TINTA, false); traco(k, [[980, 130], [1008, 142]], 6, TINTA, false);
  forma(k, ret(180, 130, 420, 16), '#a8693a', 5); for (let i = 0; i < 9; i++) pecaN(k, ret(196 + i * 43, 130 - 60 - (i * 37 % 26), 36, 60 + (i * 37 % 26)), ['#d8323c', '#ffc93a', '#5b8bcb', '#9558d6', '#e88324'][i % 5], 4); lambe(k, 740, 210, 130, 170, '#c9a0f0', .05, 'raio', 'FESTIVAL'); pichado(k, 'MAIS ALTO', 400, 270, 74, '#ff9a2a', { giro: -.04, pingos: 4 }) };
const chao = (k, w, h) => { chapado(k, w, h, '#6d6478', ['#776e83', '#625a6d'], 90); for (let x = 240; x < w; x += 480) traco(k, [[x, 0], [x, h]], 4, '#463f52', false); for (let y = 370; y < h; y += 370) traco(k, [[0, y], [w, y]], 4, '#463f52', false); forma(k, curva([[1300, 700], [1420, 660], [1520, 720], [1440, 800], [1330, 790]]), '#2f2838', 0); respingo(k, 1420, 730, 170, 40, '#2f2838', 9); for (const x of [300, 900, 1500]) traco(k, [[x, 420], [x + 60, 480], [x + 30, 540], [x + 110, 600]], 4, TINTA, false);
  forma(k, ret(640, 60, 640, 420), '#a82a3c', 6); traco(k, ret(668, 84, 584, 372), 9, '#ffc93a'); for (let i = 0; i < 9; i++) forma(k, [[700 + i * 65, 270], [726 + i * 65, 240], [752 + i * 65, 270], [726 + i * 65, 300]], i % 2 ? '#ffc93a' : '#5fd0c0', 3); for (const v of [[[330, 230], [420, 420], [620, 520], [560, 700]], [[1560, 230], [1500, 450], [1320, 560], [1440, 700]]]) traco(k, curva(v, false), 8, TINTA, false) };
const teto = (k, w, h) => { chapado(k, w, h, '#5a3a2c', ['#66432f', '#4c3026'], 40); for (let x = 0; x < w; x += 120) traco(k, [[x, 0], [x, h]], 4, '#2f1c17', false); for (let y = 120; y < h; y += 330) pecaN(k, ret(0, y, w, 46), '#8a5a38', 6) };
const turma = (C, onde, [sx, sz]) => { const de = C.cam.de[2] > sz ? 0 : 1; C.poePe([sx, 0, sz], (k, m) => { const f = MOMENTO[m]; cola(k, guardado('sofa', ...sofa())); cola(k, guardado('amigos/' + f, ...amigos(f))); com(k, 98, -58, 0, () => cola(k, guardado('cao/' + f, ...cao(f))), .86) }, 1.16) };
// sofa visto por tras: o encosto e as cabecas
const turmaCostas = (C, x, z) => C.poePe([x, 0, z], k => { pecaN(k, curva([[-206, -150], [0, -160], [206, -150], [214, -6], [-214, -6]], true, 4), '#8c4a2f', 7, () => { hachura(k, 60, -150, 150, 150, 13, 3); traco(k, [[0, -156], [0, -10]], 4, TINTA, false) }) }, 1.2);

// o sofa fica num canto em cada camera; quando ela viaja, ele escorrega junto em vez de pular
const CANTO = [[835, -186], [260, 700], [560, 420], [420, 640], [160, 470]], ondeTurma = (C, n) => { if (!C.meio) return CANTO[n]; const [a, b, e] = C.meio; return CANTO[a].map((x, i) => x + (CANTO[b][i] - x) * e) };
export default {
  desenha(C, n) { const { g, larg } = C;
    if (n === 0) { com(g, larg / 2, 0, 0, () => { fundo(g); chaoPlano(g); soltos(g) }); turma(C, 0, [835, -186]); return }
    C.sala({ x: [-960, 960], y: [0, 520], z: [-330, 1150], teto: n === 3 ? null : teto, fundo: (k, w) => { k.scale(1.2, 1.3); k.translate(w / 2.4, 0); fundo(k) }, esq, dir, tras, chao });
    C.poeCaixa([-820, 0, -200], [200, 190, 130], '#c9a869', { frente: (k, w, h) => { falante(k, 52, 118, 44, { rasgado: true }); falante(k, 148, 118, 44); com(k, 0, 0, 0, () => cabecote('#ffc93a')(k, w, 56)) }, topo: k => forma(k, ret(20, 20, 60, 40), '#d8323c', 4) }, false);
    C.poeCaixa([800, 0, -220], [180, 230, 120], '#4a3266', { frente: som(2, { fita: 0 }) }, false);
    C.poeCaixa([-870, 0, 560], [150, 150, 420], '#a8693a', { dir: (k, w, h) => { for (const x of [20, 220]) pecaN(k, ret(x, 30, 180, 90), '#c98f4e', 5, () => forma(k, elipse(x + 90, 74, 9), TINTA, 0)) }, topo: (k, w, h) => { forma(k, elipse(60, 90, 30), '#d8323c', 4); forma(k, ret(40, 200, 80, 120), '#5b8bcb', 4) } });
    if (n !== 4) turma(C, 0, ondeTurma(C, n));
    // maquina de lavar e geladeira no fundo da garagem
    C.poeCaixa([560, 0, 1080], [170, 210, 130], '#e6e0ee', { costas: (k, w, h) => { forma(k, elipse(w / 2, 125, 58), '#8b93a3', 6); forma(k, elipse(w / 2, 125, 42), '#5fb8d8', 5); forma(k, ret(14, 16, w - 28, 26), '#c9c2d6', 4); forma(k, elipse(34, 29, 8), '#d8323c', 3) } });
    C.poeCaixa([760, 0, 1070], [170, 390, 140], '#d8455c', { costas: (k, w, h) => { traco(k, [[0, 130], [w, 130]], 6, TINTA, false); for (const y of [70, 170]) forma(k, ret(18, y, 12, 46), '#f1e6c8', 4); caveira(k, 100, 240, .22, { traz: 12 }); raio(k, 110, 66, .5, 0, '#ffd23f') } });
    if (n === 4) turmaCostas(C, ...ondeTurma(C, 4)); C.varal([-900, 470, 200], [900, 470, 60], 60, 22) },
  folga: 260,
  gente(C, n) { const [sx, sz] = ondeTurma(C, 4), l = [{ x: -560, z: 900, v: 4, par: true }, { x: -300, z: 960, v: 2, item: 'caneca' }, { x: -90, z: 900, v: 9, par: true, item: 'copo' }, { x: 700, z: 860, v: 8 }, { x: 880, z: 700, v: 6, par: true, item: 'celular' }];
    if (n === 0) return [{ x: 730, z: 300, v: 8, par: true, costas: true }, { x: 560, z: 480, v: 6, costas: true }, { x: -610, z: 520, v: 4, costas: true }, { x: -500, z: 440, v: 2, par: true, costas: true, item: 'copo' }].map(p => ({ y: 0, ...p }));
    if (n === 2) return [{ x: 860, z: 560, v: 4 }, { x: 760, z: 760, v: 6, par: true, item: 'copo' }, { x: 340, z: 760, v: 2, par: true }].map(p => ({ y: 0, ...p }));
    if (n === 4) return [{ x: 40, z: 440, v: 7 }, { x: 160, z: 440, v: 1, par: true }, { x: 280, z: 440, v: 8, item: 'celular' }, { x: -420, z: 560, v: 4, par: true }, { x: -540, z: 620, v: 2, item: 'copo' }, { x: 480, z: 600, v: 6, par: true }, { x: 610, z: 540, v: 3 }].map(p => p.x > 0 && p.x < 300 ? { ...p, y: -130, x: p.x + sx - 160, z: p.z + sz - 470 } : { y: 0, ...p });
    return l.map(p => ({ y: 0, ...p })) },
  clima(g, larg, n) { if (n === 4) { veuCor(g, larg, '#e0338a', .16) } else if (n) veuCor(g, larg, '#1a0f33', .12) },
  cams: [
    { parada: true, de: [0, 300, 1080], olha: [0, 300, 0], f: 1000, cy: 225, teto: 470 },
    { de: [40, 560, -860], olha: [0, 190, 600], f: 960, cy: 215, banda: { voz: [-330, 0, 120], guitarra: [-600, 0, 40], baixo: [420, 0, 40] } },
    { de: [-1040, 330, 480], olha: [60, 190, -60], f: 780, cy: 230 },
    { de: [560, 760, 900], olha: [-90, 150, -40], f: 1080, cy: 225, banda: { voz: [-300, 0, 60], guitarra: [-560, 0, 90], baixo: [330, 0, 40] } },
    { de: [40, 420, 1140], olha: [0, 240, 0], f: 1040, cy: 215, teto: 215, silhueta: .25 },
  ],
};
