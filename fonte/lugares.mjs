// Os lugares do palco. fundo: desenhado uma vez (x -1400 a 1400, y 0 a 960, chao em 400). atras/meio/frente: o que se mexe. prepara: poses para deixar prontas
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, pinceladas } from './traco.mjs';
import { caveira, raio, pichado, riscos, falante, respingo } from './pichacao.mjs';
import { peca, tubo, tom, com, estiloNanquim } from './palco.mjs';
import { parede } from './nanquim.mjs';

function garagem(k, nome) {
  k.fillStyle = '#2f7d78'; k.fillRect(-1400, 0, 2800, 402); pinceladasEm(k, -1400, 0, 2800, 400, 46, ['#378a83', '#2a716e', '#3c958b']);
  if (estiloNanquim()) parede(k);
  for (let x = -1380; x < 1400; x += 92) { traco(k, [[x + ale(-3, 3), 0], [x + ale(-3, 3), 400]], 3, '#1d4f52', false); if (ale() > .55) forma(k, elipse(x + 45, ale(130, 360), 5, 9), '#215a5b', 2) }
  forma(k, ret(-1400, 384, 2800, 20), '#7a4326', 5);
  // chao de cimento com rachaduras e mancha de oleo
  k.fillStyle = '#6d6478'; k.fillRect(-1400, 402, 2800, 560); pinceladasEm(k, -1400, 404, 2800, 550, 90, ['#776e83', '#625a6d']); traco(k, [[-1400, 403], [1400, 403]], 6, TINTA, false);
  for (const x of [-1100, -760, -420, 330, 700, 1060]) traco(k, [[x, 404], [x * 2.1, 960]], 3, '#463f52', false); forma(k, curva([[-880, 500], [-800, 484], [-730, 496], [-700, 514], [-780, 530], [-870, 522]]), '#2f2838', 0); for (const x of [-560, 620, 980]) traco(k, [[x, 420], [x + 24, 440], [x + 10, 458], [x + 46, 482]], 3.4, TINTA, false);
  // portao de enrolar atras da bateria
  const P = ret(-330, 56, 660, 346); forma(k, ret(-352, 34, 704, 368), '#4a2d5e', 6); peca(k, P, '#5663a8', 5, () => { for (let y = 82; y < 400; y += 27) { traco(k, [[-330, y], [330, y]], 4, '#2d3563', false); traco(k, [[-330, y + 5], [330, y + 5]], 2.6, '#7f8cd0', false) } hachura(k, 210, 60, 130, 340, 15, 3, '#2d3563'); riscos(em2(k, -330, 56), 660, 340, 20, '#8f9be0', 2.6, 70) }, [-14, -6]);
  pichado(k, 'BARULHO', -205, 172, 62, '#ff9a2a', { giro: -.1, pingos: 3, gordo: .05 }); pichado(k, 'É AQUI', 222, 178, 62, '#ff9a2a', { giro: .07, pingos: 3, gordo: .05 });
  // prateleira com latas e caixas (esquerda)
  for (const y of [150, 236]) { forma(k, ret(-690, y, 260, 13), '#a8693a', 5); for (const x of [-670, -450]) forma(k, [[x, y + 13], [x + 13, y + 13], [x, y + 40]], '#6d3d20', 4) }
  const lata = (x, y, h, cor) => { peca(k, ret(x, y - h, 36, h), cor, 4, null, [-7, 0]); forma(k, ret(x - 2, y - h - 5, 40, 8), '#cfd6d8', 3); forma(k, curva([[x + 5, y - h], [x + 12, y - h], [x + 11, y - h + 17], [x + 6, y - h + 13]]), tom(cor, .35), 2) };
  lata(-680, 150, 42, '#d8323c'); lata(-636, 150, 36, '#ffc93a'); lata(-590, 150, 44, '#3aa657'); peca(k, ret(-540, 96, 92, 54), '#c98f4e', 4.5, () => letra(k, 'NATAL', -495, 131, 26, 80, TINTA, 'Marcador')); peca(k, ret(-676, 182, 104, 54), '#c98f4e', 4.5, () => letra(k, 'FITAS K7', -626, 216, 22, 92, TINTA, 'Marcador')); lata(-552, 236, 34, '#9558d6'); peca(k, elipse(-478, 210, 25), '#e88324', 4.5, () => { traco(k, [[-505, 210], [-450, 210]], 3, TINTA, false); traco(k, curva([[-490, 184], [-472, 210], [-490, 236]], false), 3, TINTA, false) });
  // amplificador do guitarrista
  peca(k, ret(-960, 236, 172, 166), '#4a3266', 6); forma(k, ret(-948, 280, 148, 112), '#c9a869', 4.5); falante(k, -911, 336, 33, { rasgado: true }); falante(k, -838, 336, 33); forma(k, ret(-948, 246, 148, 27), '#ffc93a', 4); for (let i = 0; i < 5; i++) forma(k, elipse(-934 + i * 23, 259, 7), '#d8323c', 3);
  peca(k, ret(-1190, 118, 190, 284), '#7d5aa6', 5, () => { traco(k, [[-1190, 214], [-1000, 214]], 4, TINTA, false); caveira(k, -1095, 300, .4); }); 
  // cartaz torto e placa ignorada
  k.save(); k.translate(536, 150); k.rotate(.05); forma(k, ret(-52, -66, 104, 132), '#f6ead0', 5); letra(k, 'SILÊNCIO', 0, -34, 26, 92, TINTA, 'Pincel'); letra(k, 'depois das 22h', 0, -14, 17, 92, TINTA, 'Mao'); caveira(k, 0, 26, .22, { moicano: '#c4342f', traz: 9 }); traco(k, [[-60, -72], [58, 64]], 8, '#d8323c', false); k.restore();
  // bicicleta pendurada
  k.save(); k.translate(712, 150); k.rotate(-.1); for (const x of [-62, 62]) { traco(k, elipse(x, 20, 42), 9); traco(k, elipse(x, 20, 42), 3.4, '#8b93a3'); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI; traco(k, [[x + Math.cos(a) * 38, 20 + Math.sin(a) * 38], [x - Math.cos(a) * 38, 20 - Math.sin(a) * 38]], 1.6, TINTA, false) } } for (const [e, c] of [[11, TINTA], [5.5, '#ffc93a']]) { traco(k, [[-62, 20], [-26, -34], [36, -34], [0, 22], [-62, 20]], e, c, false); traco(k, [[-32, -48], [0, 22]], e, c, false); traco(k, [[62, 20], [32, -52], [48, -62]], e, c, false) } forma(k, curva([[-48, -54], [-18, -54], [-22, -45], [-44, -44]]), TINTA, 0); k.restore();
  // varal de lampadas de natal
  const F = u => [-1400 + 2800 * u, 66 + Math.abs(Math.sin(u * Math.PI * 5)) * 38]; traco(k, Array.from({ length: 121 }, (_, i) => F(i / 120)), 3.4, TINTA, false); for (let i = 0; i < 46; i++) { const [x, y] = F((i + .5) / 46); forma(k, elipse(x, y + 10, 6.5, 9), ['#ffd23f', '#ff6a5a', '#5fd0c0', '#ff9ac4'][i % 4], 3) }
  // tapete da bateria e cabos
  forma(k, [[-250, 384], [250, 384], [330, 470], [-330, 470]], '#a82a3c', 5); dentro(k, [[-250, 384], [250, 384], [330, 470], [-330, 470]], () => { traco(k, [[-226, 394], [226, 394], [294, 460], [-294, 460]], 7, '#ffc93a') });
  for (const v of [[[-800, 400], [-740, 452], [-600, 470], [-560, 540]], [[560, 404], [600, 460], [470, 500], [430, 545]]]) traco(k, curva(v, false), 7, TINTA, false);
}
const em2 = (k, x, y) => new Proxy(k, { get: (o, p) => { const v = o[p]; if (p === 'moveTo' || p === 'lineTo') return (a, b) => v.call(o, a + x, b + y); return typeof v === 'function' ? v.bind(o) : v }, set: (o, p, v) => { o[p] = v; return true } });
function pinceladasEm(k, x, y, w, h, n, cores) { k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); k.translate(x, y); pinceladas(k, w, h, n, cores, 420, 22); k.restore() }

// ---------- a plateia da garagem: dois amigos no sofa e o caramelo ----------
const SOFA = [470, 330, 235, 300];
function amigo(k, x, q, fase) { const [cor, pl, cabelo] = q ? ['#e88324', '#f0c49a', '#3b2447'] : ['#3aa657', '#8d5836', '#1f1512'], dy = fase === 'sobe' ? -8 : fase === 'festa' ? -16 : fase === 'triste' ? 8 : 0;
  for (const l of [-1, 1]) { peca(k, tubo([[x + l * 16, -62], [x + l * 27, -58], [x + l * 27, -12]], [17, 16, 11]), q ? '#3d5b98' : '#54496b', 4.6); peca(k, curva([[x + l * 27 - 14, -20], [x + l * 27 + 12, -20], [x + l * 32 + 15, -2], [x + l * 32 - 18, -2]], true, 4), q ? '#ffc93a' : '#f1e6c8', 4) }
  peca(k, curva([[x - 35, -140 + dy], [x, -150 + dy], [x + 35, -140 + dy], [x + 34, -56], [x - 34, -56]], true, 4), cor, 5, () => q ? raio(k, x, -100 + dy, .32, 0, '#fff3d2', 9) : letra(k, '77', x, -88 + dy, 40, 50, '#fff3d2', 'Pincel'));
  const braco = (l, m, j) => { peca(k, tubo([[x + l * 32, -134 + dy], j, m], [12, 11, 8]), cor, 4.6); peca(k, elipse(...m, 10, 9), pl, 4) };
  if (fase === 'festa') for (const l of [-1, 1]) { const m = [x + l * 50, -214 + dy]; braco(l, m, [x + l * 58, -164 + dy]); for (const d of [-6, 6]) peca(k, tubo([[m[0] + d, m[1] - 4], [m[0] + d * 1.3, m[1] - 21]], [4, 3.6]), pl, 3) }
  else if (fase === 'triste') { braco(1, [x + 6, -96], [x + 40, -96]); braco(-1, [x - 8, -92], [x - 40, -94]); peca(k, ret(x - 10, -116, 21, 30), '#2a2136', 3.6); forma(k, ret(x - 6, -112, 13, 20), '#8fd6ff', 0) }
  else { braco(-1, [x - 26, -66], [x - 46, -96]); braco(1, [x + 34, -104 + dy], [x + 52, -96]); if (!q) { peca(k, ret(x + 26, -132 + dy, 18, 30), '#d8323c', 3.6); forma(k, ret(x + 26, -122 + dy, 18, 7), '#fff3d2', 0) } }
  const hy = -160 + dy + (fase === 'desce' ? 5 : 0), rx = fase === 'desce' ? .08 : fase === 'triste' ? .14 : -.04; com(k, x, hy, rx, () => { forma(k, ret(-9, -8, 18, 22), tom(pl, -.3), 3.6); if (q) peca(k, curva([[-34, -48], [0, -76], [34, -48], [40, 8], [22, 16], [-22, 16], [-40, 8]], true, 5), cabelo, 4.6);
    peca(k, curva([[-27, -48], [0, -60], [27, -48], [28, -22], [17, 2], [0, 9], [-17, 2], [-28, -22]], true, 5), pl, 4.6);
    if (q) { peca(k, curva([[-32, -38], [-30, -62], [0, -78], [30, -62], [32, -38], [0, -45]], true, 4), '#d8323c', 4.6, () => { for (const d of [-18, -6, 6, 18]) traco(k, [[d, -76], [d * 1.2, -42]], 2.6, '#8c1f2b', false) }); forma(k, elipse(0, -80, 9), '#fff3d2', 3.6) } else { peca(k, curva([[-31, -38], [-30, -58], [0, -72], [30, -58], [31, -38], [0, -42]], true, 4), '#3f82dd', 4.6); peca(k, curva([[-30, -42], [-8, -46], [-14, -34], [-50, -30], [-52, -38]], true, 4), '#2a5fae', 4) }
    for (const l of [-1, 1]) { if (fase === 'desce' || fase === 'triste') traco(k, curva([[l * 11 - 6, -24], [l * 11, -21], [l * 11 + 6, -24]], false), 3.2, TINTA, false); else { forma(k, elipse(l * 11, -24, 5.5, 6), '#fffaf0', 2.6); forma(k, elipse(l * 11 - 1.5, -24, 2.6), TINTA, 0) } }
    if (fase === 'festa') { forma(k, elipse(0, -5, 10, 8), '#8c1f2b', 3.2); forma(k, ret(-6, -12, 12, 4), '#fffaf0', 0) } else traco(k, curva(fase === 'triste' ? [[-7, -3], [0, -7], [7, -3]] : [[-8, -9], [0, -3], [8, -9]], false), 3.2, TINTA, false) }) }
const sofa = () => [SOFA, k => { peca(k, curva([[-196, -128], [0, -138], [196, -128], [200, -40], [-200, -40]], true, 4), '#8c4a2f', 6, () => { hachura(k, 80, -130, 110, 90, 12, 2.6); traco(k, [[0, -136], [0, -40]], 4, TINTA, false) }); peca(k, ret(-178, -72, 356, 44), '#a85a38', 5.5, () => { traco(k, [[0, -72], [0, -28]], 4, TINTA, false); forma(k, ret(-120, -66, 34, 30), '#ffc93a', 3) }); for (const l of [-1, 1]) { peca(k, curva([[l * 176, -96], [l * 200, -104], [l * 222, -92], [l * 220, -12], [l * 178, -12]], true, 4), '#8c4a2f', 6); forma(k, ret(l * 200 - 8, -12, 16, 14), '#3a2016', 4) } }];
const amigos = f => [SOFA, k => { amigo(k, -128, 0, f); amigo(k, -30, 1, f === 'sobe' ? 'desce' : f === 'desce' ? 'sobe' : f) }];
const CAO = [230, 210, 115, 190], cao = f => [CAO, k => { const c = '#d9913f', d = f === 'desce' ? 6 : 0; // vira-lata caramelo
  peca(k, tubo([[52, -34], [80, -46], [f === 'sobe' ? 100 : 86, f === 'sobe' ? -66 : -84]], [9, 8, 4]), c, 4.4); peca(k, curva([[-28, -96 + d], [8, -100 + d], [48, -62], [60, -18], [52, -2], [-34, -2], [-38, -40]], true, 5), c, 5, () => forma(k, elipse(-22, -44, 20, 34), '#f4dcae', 0)); for (const x of [-26, 2]) peca(k, tubo([[x, -52], [x - 1, -8]], [11, 9]), c, 4.4); for (const x of [-30, -2, 44]) peca(k, elipse(x, -6, 15, 8), '#f4dcae', 4);
  com(k, -14, -100 + d + (f === 'triste' ? 16 : 0), f === 'festa' ? .62 : f === 'desce' ? -.1 : .05, () => { peca(k, curva([[-30, -34], [0, -46], [30, -34], [32, -4], [16, 12], [-16, 12], [-32, -4]], true, 5), c, 5); peca(k, curva([[-52, -12], [-22, -16], [-8, -2], [-16, 14], [-46, 13], [-58, 0]], true, 5), '#f4dcae', 4.6); forma(k, elipse(-53, -7, 9, 7), TINTA, 0);
    if (f === 'festa') { peca(k, curva([[-46, 12], [-18, 13], [-20, 28], [-40, 28]], true, 4), '#8c1f2b', 4) } else traco(k, curva([[-48, 8], [-34, 12], [-20, 5]], false), 3, TINTA, false); if (f === 'sobe') peca(k, curva([[-38, 10], [-26, 10], [-28, 28], [-37, 27]], true, 4), '#e2556a', 3);
    if (f === 'triste' || f === 'festa') traco(k, curva([[-18, -21], [-11, -17], [-4, -21]], false), 3.6, TINTA, false); else { forma(k, elipse(-11, -20, 5), TINTA, 0); forma(k, elipse(-12.5, -22, 1.7), '#fff', 0) }
    peca(k, curva(f === 'triste' ? [[8, -36], [24, -36], [16, 10], [-10, 16], [-6, -2]] : f === 'sobe' ? [[8, -38], [30, -36], [54, -26], [50, -10], [24, -14]] : [[8, -38], [30, -34], [42, -4], [34, 12], [20, -8]], true, 5), '#a8622a', 4.6) }); forma(k, ret(-34, -88 + d + (f === 'triste' ? 10 : 0), 40, 9), '#d8323c', 3.6); forma(k, elipse(-16, -74 + d + (f === 'triste' ? 10 : 0), 6), '#ffc93a', 3) }];

const fase = s => s.animo === 'triste' ? 'triste' : s.animo === 'festa' && s.passo > 0 ? 'festa' : s.passo === 0 || s.passo === 3 ? 'desce' : 'sobe', FASES = ['sobe', 'desce', 'festa', 'triste'];
export const LUGARES = [
  { fundo: garagem,
    prepara: G => [() => G('sofa', ...sofa()), ...FASES.flatMap(f => [() => G('amigos/' + f, ...amigos(f)), () => G('cao/' + f, ...cao(f))])],
    meio(s) { const f = fase(s), G = s.guardado; s.com(s.g, s.X(672), 462, 0, () => { s.cola(s.g, G('sofa', ...sofa())); s.cola(s.g, G('amigos/' + f, ...amigos(f))); s.com(s.g, 98, -58, 0, () => s.cola(s.g, G('cao/' + f, ...cao(f))), .86) }, .92) } },
];
