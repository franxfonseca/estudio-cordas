// Bar da esquina: tijolo, neon, balcao de garrafas, sinuca e piso xadrez. Palco baixinho
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, pecaN, tom, tubo, com, caveira, raio, falante, pichado, chapado, janela, noite, lua, lambe, lambes, tijolos, tabuas, xadrez, neon, som, cabecote, fileiras, veuCor } from './comum.mjs';
const H = 50, TIJ = ['#a8472f', '#c05a35', '#93392b', '#b04f30'];
const garrafa = (k, x, y, h, cor) => { pecaN(k, curva([[x - 11, y], [x - 11, y - h * .55], [x - 5, y - h * .72], [x - 5, y - h], [x + 5, y - h], [x + 5, y - h * .72], [x + 11, y - h * .55], [x + 11, y]], true, 3), cor, 4); forma(k, ret(x - 9, y - h * .42, 18, h * .22), '#f6ead0', 2.4) };
const fundo = (k, w, h) => { tijolos(k, w, h, TIJ); forma(k, ret(w / 2 - 420, 0, 840, h), '#5a1f2c', 7); for (let x = w / 2 - 420; x < w / 2 + 420; x += 84) traco(k, [[x, 0], [x, h]], 4, '#3a121d', false);
  neon(k, 'ROCK', w / 2 - 190, 190, 170, '#ff4f6a', 330); neon(k, 'BAR', w / 2 + 210, 190, 170, '#3fd0e0', 300); traco(k, ret(w / 2 - 395, 24, 790, 210), 14); traco(k, ret(w / 2 - 395, 24, 790, 210), 6, '#ffd23f'); com(k, 330, 170, -.1, () => { forma(k, elipse(0, 0, 74), '#f6ead0', 7); caveira(k, 0, -6, .4) }); lambe(k, 520, 190, 130, 170, '#ffcf2e', .06, 'raio', 'AO VIVO'); lambe(k, w - 520, 180, 130, 170, '#5fd0c0', -.07, 'disco', 'JUKEBOX'); com(k, w - 300, 190, .05, () => { pecaN(k, ret(-90, -60, 180, 120), '#3aa657', 6); letra(k, 'PROIBIDO', 0, -12, 40, 160, '#fff3d2', 'Marcador'); letra(k, 'PAGODE', 0, 36, 44, 160, '#ffd23f', 'Marcador') }) };
// balcao e prateleira de garrafas (parede esquerda; comeca no fundo do bar)
const esq = (k, w, h) => { tijolos(k, w, h, TIJ); forma(k, ret(260, 40, 1180, 330), '#4a2418', 7); for (const y of [160, 270, 360]) { let x = 290; while (x < 1410) { garrafa(k, x, y, ale(66, 98), ['#3aa657', '#c9803a', '#f6ead0', '#5b8bcb', '#d8323c', '#7a4326'][Math.floor(ale(0, 5.99))]); x += ale(28, 46) } forma(k, ret(260, y, 1180, 14), '#8a5a38', 5) } neon(k, 'CHOPP', 1620, 190, 100, '#ffb52b', 300) };
const dir = (k, w, h) => { tijolos(k, w, h, TIJ); for (const x of [560, 1080]) janela(k, x, 80, 360, 250, q => { noite(q, x, 80, 360, 130, 20); for (let i = 0; i < 4; i++) { const px = x + i * 95; forma(q, ret(px, 190 - i % 2 * 40, 90, 200), ['#3a2c6e', '#4b3a86'][i % 2], 4); for (let j = 0; j < 4; j++) forma(q, ret(px + 14 + j % 2 * 34, 210 + (j >> 1) * 44 - i % 2 * 30, 20, 26), '#ffd23f', 2.4) } }, '#5a1f2c'); lambes(k, 460, h, 3, 160, 220); neon(k, 'ABERTO', 1640, 180, 90, '#5fd0c0', 300) };
const tras = (k, w, h) => { tijolos(k, w, h, TIJ); forma(k, ret(w / 2 - 170, 70, 340, h), '#3a121d', 7); for (const l of [-1, 1]) pecaN(k, ret(w / 2 + (l < 0 ? -156 : 6), 86, 150, h), '#c4342f', 6, () => { forma(k, elipse(w / 2 + l * 80, 190, 44), '#a9e4ff', 5) }); neon(k, 'SAÍDA', w / 2, 50, 54, '#5fd0c0', 260); lambes(k, 700, h, 5, 170, 260); com(k, w - 420, 190, 0, () => { forma(k, elipse(0, 0, 90), TINTA, 6); for (const [r, c] of [[80, '#f1e6c8'], [58, '#d8323c'], [36, '#f1e6c8'], [15, '#3aa657']]) forma(k, elipse(0, 0, r), c, 4); for (let i = 0; i < 10; i++) { const a = i * .628; traco(k, [[0, 0], [Math.cos(a) * 80, Math.sin(a) * 80]], 2.6, TINTA, false) } traco(k, [[10, -8], [46, -40]], 6, '#ffd23f', false) }); pichado(k, 'FIADO SÓ AMANHÃ', w - 160 - 700, 180, 56, '#f1e6c8', { pingos: 2 }) };
const teto = (k, w, h) => { chapado(k, w, h, '#3a1f22', ['#43262a', '#33191c'], 40); for (let y = 100; y < h; y += 260) pecaN(k, ret(0, y, w, 50), '#6d3d2a', 6) };
const chao = (k, w, h) => xadrez(k, w, h, '#e6d6b4', '#6e2a35', 130);
export default {
  neblina: '70,20,30', banda: { bateria: [0, 90, -190], voz: [-360, 0, 60], guitarra: [-610, 0, 30], baixo: [420, 0, 30] },
  desenha(C, n) { C.sala({ x: [-1150, 1150], y: [-H, 520], z: [-420, 1500], teto, fundo, esq, dir, tras, chao });
    // balcao com banquetas
    C.poeCaixa([-1000, -H, 640], [130, 190, 1100], '#8a4a2c', { dir: (k, w, h) => { for (let x = 20; x < w; x += 180) pecaN(k, ret(x, 34, 150, h - 60), '#a85a38', 5) }, topo: (k, w, h) => { for (let y = 80; y < h; y += 210) forma(k, elipse(66, y, 18, 18), '#ffb52b', 4) }, costas: (k, w, h) => forma(k, ret(16, 30, w - 32, h - 50), '#a85a38', 5) });
    for (let z = 260; z < 1200; z += 230) C.poe([-850, -H, z], k => { for (const [a, b] of [[-26, -26], [26, 26], [-26, 26], [26, -26]]) C.linha([-850 + a, -H, z + b], [-850 + a * .5, -H + 118, z + b * .5], 6, '#aeb8c0', k); C.caixa([-850, -H + 118, z], [70, 18, 70], '#d8323c', {}, k) });
    C.caixa([0, -H, -160], [1640, H, 520], '#7a4326', { frente: (k, w, h) => { for (let x = 0; x < w; x += 90) traco(k, [[x, 0], [x, h]], 4, '#3a1c12', false) }, topo: (k, w, h) => tabuas(k, w, h, '#a8693a') });
    C.caixa([0, 0, -230], [500, 90, 270], '#3a2a4e', { frente: k => forma(k, ret(12, 14, 476, 62), '#54406c', 4), topo: (k, w, h) => chapado(k, w, h, '#7a2436', ['#8c2c40'], 12, 200) });
    C.poeCaixa([-740, 0, -300], [190, 210, 110], '#d9a04a', { frente: (k, w, h) => { forma(k, ret(12, 66, w - 24, h - 78), '#574a6c', 4); falante(k, 56, 138, 42); falante(k, 136, 138, 42, { rasgado: true }); cabecote('#ffc93a')(k, w, 56) } }, false);
    C.poeCaixa([690, 0, -300], [180, 270, 110], '#3a3048', { frente: som(2, { fita: 1 }) }, false);
    // mesa de sinuca, jukebox
    if (n !== 0) C.poeCaixa([720, -H, 1060], [330, 130, 520], '#6d3420', { topo: (k, w, h) => { forma(k, ret(24, 24, w - 48, h - 48), '#1f9a5a', 6); for (const [x, y, c] of [[110, 150, '#fff'], [200, 330, '#d8323c'], [170, 380, '#ffc93a'], [225, 380, '#3f82dd'], [200, 430, '#15101c']]) forma(k, elipse(x, y, 13), c, 3); traco(k, [[60, 90], [140, 420]], 9, '#e8c890', false) } });
    C.poePe([1010, -H, 330], k => { pecaN(k, curva([[-85, 0], [-85, -230], [-50, -310], [0, -330], [50, -310], [85, -230], [85, 0]], true, 4), '#e2559a', 7, () => { forma(k, curva([[-60, -150], [-60, -225], [0, -290], [60, -225], [60, -150]], true, 4), '#ffd23f', 5); for (let i = 0; i < 5; i++) forma(k, ret(-46 + i * 20, -210, 14, 46), ['#d8323c', '#5fd0c0', '#9558d6'][i % 3], 3); forma(k, ret(-60, -130, 120, 100), '#5a1f4a', 5); for (const y of [-110, -84, -58]) traco(k, [[-48, y], [48, y]], 5, '#ff9ac4', false) }) });
    for (const x of [-560, 0, 560]) C.linha([x, 520, 330], [x, 420, 330], 4); for (const x of [-560, 0, 560]) C.refletor([x, 420, 330], '#ffd23f');
    C.varal([-1140, 470, -40], [1140, 470, -40], 70, 26, ['#ffd23f', '#ffb03a']); if (n === 0 || n === 4) for (const x of [-200, 250]) C.retorno([x, 0, 60]) },
  gente(C, n) { const l = fileiras({ x: [-760, 1000], z: [230, 1250], y: -H, vao: 140, fila: 130, itens: ['caneca', 'caneca', 'copo', 'celular'], chance: .5, some: .2, livre: p => p.x > 520 && p.z > 760 }); l.push(...[260, 490, 950].map((z, i) => ({ x: -790, y: -H, z, v: [3, 6, 9][i], par: !!(i % 2), item: 'caneca' }))); return l },
  clima(g, larg, n) { veuCor(g, larg, n === 4 ? '#ff2f6a' : '#2a0a1c', n === 4 ? .15 : .14) },
  cams: [
    { de: [-40, 380, 1060], olha: [0, 330, 0], f: 960, cy: 200, teto: 400 },
    { de: [1010, 370, 560], olha: [-120, 170, -20], f: 800, cy: 225, teto: 330 },
    { de: [30, 560, -860], olha: [0, 170, 640], f: 930, cy: 215 },
    { de: [-660, 640, 1250], olha: [30, 150, -60], f: 1150, cy: 235, teto: 385, bordas: 120 },
    { de: [120, 330, 1240], olha: [-10, 230, 0], f: 1200, cy: 210, teto: 330, bordas: 170, perto: 250 },
  ],
};
