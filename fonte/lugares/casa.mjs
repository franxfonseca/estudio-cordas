// Casa de show: parede preta de lambe-lambe, bandeirao da banda, trelica, globo espelhado e mezanino lotado
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, pecaN, tom, tubo, com, caveira, raio, falante, pichado, riscos, chapado, lambes, tijolos, tabuas, neon, cortina, som, cabecote, fileiras, marca, veuCor } from './comum.mjs';
const H = 130, ESC = ['#4a2f6e', '#432a64', '#523678', '#3c265a'];
const fundo = C => (k, w, h) => { tijolos(k, w, h, ESC, '#1c1030', 100, 40); for (const x of [0, w - 460]) cortina(k, x, 0, 460, h, '#a8245a', 66); forma(k, ret(w / 2 - 520, 30, 1040, h - 150), '#e63f6a', 8); dentro(k, ret(w / 2 - 520, 30, 1040, h - 150), () => { for (let i = 0; i < 22; i++) { const a = i * .2856; forma(k, [[w / 2, 460], [w / 2 + Math.cos(a) * 900, 460 + Math.sin(a) * 900], [w / 2 + Math.cos(a + .143) * 900, 460 + Math.sin(a + .143) * 900]], '#ff8f2a', 0) } for (const l of [-1, 1]) caveira(k, w / 2 + l * 370, 420, .5, { moicano: '#3fd0e0', giro: l * .12 }); marca(k, w / 2, 430, .8, C.nome) }); traco(k, ret(w / 2 - 520, 30, 1040, h - 150), 9) };
const lado = (k, w, h) => { tijolos(k, w, h, ESC, '#1c1030', 100, 40); lambes(k, w, h, 14, 330, 520); lambes(k, w, h, 14, 520, 620); for (let x = 300; x < w; x += 560) { forma(k, [[x - 30, 150], [x + 30, 150], [x + 16, 210], [x - 16, 210]], '#ffd23f', 5); k.globalAlpha = .2; forma(k, [[x - 16, 210], [x + 16, 210], [x + 130, 560], [x - 130, 560]], '#ff9a4a', 0); k.globalAlpha = 1 } neon(k, w > 1 ? 'BAR' : '', w * .62, 220, 150, '#3fd0e0', 320); pichado(k, 'VOLUME 11', w * .3, 260, 120, '#5fd0c0', { pingos: 5 }) };
const tras = (k, w, h) => { tijolos(k, w, h, ESC, '#1c1030', 100, 40); forma(k, ret(w / 2 - 300, h - 380, 600, 380), '#1c1030', 8); neon(k, 'SAÍDA', w / 2, h - 400, 70, '#5fd0c0', 260); lambes(k, 700, h, 5, 400, 560); com(k, w - 700, 0, 0, () => lambes(k, 700, h, 5, 400, 560)) };
const teto = (k, w, h) => { chapado(k, w, h, '#241638', ['#2b1b42', '#1f1230'], 40, 900, 40); for (let y = 160; y < h; y += 420) forma(k, ret(0, y, w, 40), '#4a4060', 6) };
const chao = (k, w, h) => { chapado(k, w, h, '#4a3a5e', ['#544268', '#403152'], 90, 700, 34); riscos(k, w, h, 90, '#2c2040', 6, 240) };
export default {
  neblina: '60,18,86', banda: { bateria: [0, 130, -230], voz: [-370, 0, 110], guitarra: [-660, 0, 60], baixo: [450, 0, 60] },
  desenha(C, n) { C.sala({ x: [-1500, 1500], y: [-H, 1000], z: [-520, 2500], teto, fundo: fundo(C), esq: lado, dir: lado, tras, chao });
    // mezanino atras: a laje, o guarda-corpo e o neon
    C.poe([0, 330, 2100], k => { C.caixa([0, 300, 2250], [3000, 60, 500], '#5a3f86', { costas: (q, w) => { for (let x = 60; x < w; x += 160) { k.globalAlpha = 1; forma(q, elipse(x, 30, 14), '#ffd23f', 4) } } }, k) });
    C.poe([0, 470, 1990], k => { C.linha([-1500, 480, 1995], [1500, 480, 1995], 13, '#ffd23f', k); C.linha([-1500, 420, 1995], [1500, 420, 1995], 7, '#aeb8c0', k); for (let x = -1500; x <= 1500; x += 150) C.linha([x, 360, 1995], [x, 480, 1995], 8, '#aeb8c0', k) });
    C.caixa([0, -H, -90], [2000, H, 800], '#2a1c40', { frente: (k, w, h) => { for (let x = 40; x < w; x += 240) { forma(k, ret(x, 24, 200, h - 48), '#3f2c5e', 5); com(k, x + 100, h / 2, 0, () => raio(k, 0, 0, .5, .1, '#e63f6a')) } }, topo: (k, w, h) => tabuas(k, w, h, '#6d4a66') });
    C.caixa([0, 0, -270], [560, 130, 300], '#1c1030', { frente: (k, w, h) => { for (let i = 0; i < 8; i++) forma(k, elipse(40 + i * 69, h / 2, 20), '#ffd23f', 5) }, topo: (k, w, h) => chapado(k, w, h, '#a8245a', ['#b83068'], 12, 200) });
    for (const x of [-1, 1]) { C.poeCaixa([x * 880, 0, -330], [220, 200, 130], '#3a3048', { frente: som(1) }, false); C.poeCaixa([x * 880, 200, -330], [200, 80, 120], '#d8323c', { frente: cabecote('#ffc93a') }, false); C.poeCaixa([x * 1210, -H, 180], [260, 640, 240], '#2a2136', { frente: som(4), costas: k => { forma(k, ret(20, 20, 220, 600), '#1c1428', 4) }, esq: k => riscos(k, 240, 640, 20, '#574a6c', 4, 160), dir: k => riscos(k, 240, 640, 20, '#574a6c', 4, 160) }) }
    for (const z of [120, -400]) C.trelica([-1100, 720, z], [1100, 720, z], 34); const cor = ['#ff4f8b', '#ffd23f', '#3fd0e0', '#ff8f2a', '#9558d6', '#ff4f8b']; cor.forEach((c, i) => { const x = -900 + i * 360; C.refletor([x, 680, 120], c); C.facho([x, 660, 110], [x * .8, 0, 0], 150, c, .1) });
    // globo espelhado
    C.poePe([0, 640, 620], k => { traco(k, [[0, -140], [0, -300]], 5, TINTA, false); forma(k, elipse(0, -60, 80), '#cfe4ee', 7); dentro(k, elipse(0, -60, 80), () => { for (let i = -4; i < 5; i++) { traco(k, [[-90, -60 + i * 20], [90, -60 + i * 20]], 3, TINTA, false); traco(k, elipse(0, -60, Math.abs(i) * 20 + 1, 80), 3) } for (let i = 0; i < 22; i++) forma(k, ret(ale(-70, 60), ale(-130, 0), 15, 15), ['#ff9ac4', '#ffe27a', '#8fe6f0'][i % 3], 0) }); traco(k, elipse(0, -60, 80), 7) }, 1, C.cam.de[2] > 620 ? true : undefined);
    for (const x of [-560, -160, 260, 620]) C.retorno([x, 0, 240]) },
  gente(C, n) { return [...fileiras({ x: [-1350, 1350], z: [420, 1900], y: -H, vao: 112, fila: 112, itens: ['copo', 'celular', 'celular', 'isqueiro'], chance: .3 }), ...fileiras({ x: [-1400, 1400], z: [2080, 2260], y: 360, vao: 125, fila: 120, itens: ['copo', 'celular'], chance: .4 })] },
  clima(g, larg, n) { veuCor(g, larg, n === 4 ? '#22d0ff' : '#180630', n === 4 ? .14 : .13) },
  cams: [
    { de: [60, 300, 1150], olha: [0, 330, 0], f: 1000, cy: 205, teto: 445, bordas: 170, perto: 470 },
    { de: [0, 640, -900], olha: [0, 180, 900], f: 900, cy: 215 },
    { de: [-1060, 340, 620], olha: [150, 190, -40], f: 830, cy: 225, teto: 350 },
    { de: [260, 640, 2010], olha: [0, 160, 0], f: 1950, cy: 240, teto: 330 },
    { de: [880, 420, -470], olha: [-260, 130, 700], f: 780, cy: 225 },
  ],
};
