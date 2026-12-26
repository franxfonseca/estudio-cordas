// Antes da Turne na gringa. (spoiler)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra } from '../traco.mjs';
import { com, cola, pecaN, tom } from '../ferramentas.mjs';
import { caveira } from '../pichacao.mjs';
import { noite, lua, nuvem, neon } from '../lugares/comum.mjs';
import { CAO, cao } from '../lugares/garagem.mjs';
import { raios, reticula, falando, tudo, guarda, poe, pisca, suor, notaM, COISAS, quarto, mesa, pintaAviao, noLugar, verDe } from './coisas.mjs';
import { rod, ator, alguem } from './elenco.mjs';
import { musico } from './banda.mjs';
const cachorro = (g, x, y, e, f, vira = 1) => poe(g, guarda('cao/' + f, CAO, e, cao(f)[1]), x, y, e, 0, vira);

// ---------- 1. a casa da vo ----------
const Q1 = { q: [0, 0, 1700, 1000], base: 1.1,
  fundo(k, w, h) { tudo(k, w, h, '#8fd0e6'); nuvem(k, 260, 170, 1.4); nuvem(k, 1500, 130, 1.1); forma(k, ret(-90, 860, w + 180, 300), '#5b9a4a', 9); pecaN(k, ret(150, 380, 560, 500), '#f0c88a', 9, () => { for (let y = 420; y < 880; y += 44) traco(k, [[150, y], [710, y]], 3, '#c99a5a', false) }); pecaN(k, [[90, 400], [430, 170], [770, 400]], '#d8323c', 10); forma(k, ret(240, 500, 130, 130), '#ffd23f', 8); forma(k, ret(490, 560, 150, 310), '#8a5a38', 8); forma(k, elipse(614, 720, 10), '#ffc93a', 4);
    pecaN(k, ret(700, 330, 880, 550), '#2f8f88', 10); forma(k, [[670, 340], [1140, 160], [1610, 340]], '#1f6a66', 10); forma(k, ret(800, 440, 680, 440), '#ffb03a', 9); dentro(k, ret(800, 440, 680, 440), () => raios(k, 1140, 660, 14, 700, '#ffe08a', 60)); com(k, 300, 800, -.1, () => { pecaN(k, ret(-120, -50, 240, 100), '#fffaf0', 7); letra(k, 'QUITADA', 0, 26, 66, 220, '#1f7a4a', 'Pincel') }) },
  meio(g, { f, t, b, n }) { g.save(); g.beginPath(); g.rect(804, 444, 672, 434); g.clip(); for (const [q, x, y, s] of [['bateria', 1140, 800, .95], ['guitarra', 930, 870, 1.05], ['baixo', 1360, 870, 1.05], ['voz', 1080, 885, 1.05]]) musico(g, q, x, y, s, { b, animo: f && t > .5 ? 'triste' : 'festa', parado: f && t > .5 }); g.restore(); alguem(g, 'vo', 560, 1010, 1.85, { boca: f ? 'grito' : 'riso', olho: f ? 'arregala' : 'abre', e: f ? [-80, -130] : [-46, -20, 1], d: f ? [86, -126] : [62, -110], maoD: f ? undefined : 'chave' }); if (!f) notaM(g, 1420, 420, t, 3) },
  passos: [
    { s: 3.8, falas: [{ tipo: 'caixa', x: 850, y: 78, w: 1300, t: 'O festival pagou a casa. A vó agradeceu do jeito dela.' }], som: s => { s.ambiente('manha', .3, .5); s.comeca({ guitarra: .7, baixo: .8, canto: .4, bateria: .95 }); s.abafa(5000, .1) } },
    { s: 2.6, limpa: true, treme: true, falas: [{ tipo: 'grito', x: 1010, y: 190, w: 1000, rabo: [620, 400], t: 'ABAIXA ESSA MERDA!' }], som: s => { s.toque('carimbo', .8); s.desliga(.4) } }] };

// ---------- 2. o telefone ----------
const Q2 = { q: [1760, 0, 1440, 1000], base: 1.6,
  fundo(k, w, h) { quarto(k, w, h, '#d89a5a', '#e0a868', '#7a4a34', 800); com(k, 1180, 300, .04, () => { pecaN(k, ret(-130, -150, 260, 300), '#fff6e4', 7); caveira(k, 0, -10, .8) }); pecaN(k, ret(140, 380, 160, 240), '#d8323c', 9, () => { forma(k, elipse(220, 520, 58), '#fff3d2', 6); for (let i = 0; i < 10; i++) forma(k, elipse(220 + Math.cos(i * .628) * 40, 520 + Math.sin(i * .628) * 40, 9), '#2a2136', 0) }) },
  meio(g, { f, t, n }) { const toca = f === 0 && t < 1.4; ator(g, 'guitarra', 960, 1010, 1.75, { passo: 2, e: [-48, 0, 1], d: f === 1 && t < 1.4 ? [72, -110] : [48, 0, -1] }); ator(g, 'baixo', 1240, 1010, 1.75, { passo: 2, e: [-46, -20, 1], d: [46, -20, -1] }); ator(g, 'voz', 520, 1050, 2.15, { boca: toca ? 0 : f === 0 && falando(t - 1.4, 2) ? 2 : f === 1 && t > 1.5 ? 1 : 0, passo: 2, d: [54, -4, -1], maoD: 'mic', e: f === 0 && !toca ? [-52, -128] : [-52, 0, 1], maoE: f === 0 && !toca ? 'fone' : undefined }); if (f === 0 && !toca) traco(g, curva([[410, 820], [360, 900], [290, 760], [290, 600]], false), 9, TINTA, false); else poe(g, guarda('fonep/', [100, 140, 50, 70], 2.4, k => COISAS.fone(k)), 220 + (toca && n % 2 ? 7 : 0), 402 - (toca && n % 2 ? 8 : 0), 1.7, 1.571) },
  passos: [
    { s: 4.4, falas: [{ tipo: 'caixa', x: 480, y: 76, w: 800, t: 'Aí o telefone tocou. Em inglês.' }, { tipo: 'balao', x: 830, y: 225, w: 500, d: 1.8, rabo: [575, 400], t: 'Yes. Yes. Yes.' }], som: s => { s.ambiente('manha', .2); s.toque('telefone', .4); s.toque('pop', .3, 1.8) } },
    { s: 3.2, limpa: true, falas: [{ tipo: 'balao', x: 1090, y: 200, w: 400, rabo: [985, 420], t: 'Quem era?' }, { tipo: 'balao', x: 400, y: 150, w: 400, d: 1.5, rabo: [505, 340], t: 'Não sei.' }], som: s => { s.toque('pop', .3); s.toque('pop', .3, 1.5) } },
    { s: 3.6, limpa: true, falas: [{ tipo: 'caixa', x: 720, y: 76, w: 1200, t: 'Ele tinha acabado de fechar quarenta shows na gringa.' }], som: s => { s.toque('uhu', .6); s.comeca({ guitarra: .7, baixo: .8, canto: .35, bateria: .9 }) } }] };

// ---------- 3. o aeroporto ----------
const Q3 = { q: [0, 1060, 2040, 1050], base: 1.7,
  fundo(k, w, h) { quarto(k, w, h, '#b9d0dc', '#c4dae4', '#8a94a8', 830); forma(k, ret(80, 110, 1880, 420), '#8fd0e6', 10); dentro(k, ret(80, 110, 1880, 420), () => { nuvem(k, 380, 240, 1.4); nuvem(k, 1600, 200, 1.2); forma(k, ret(0, 470, w, 100), '#7a9a5a', 6); com(k, 1010, 380, 0, () => pintaAviao(k), .95) }); for (const x of [560, 1030, 1500]) traco(k, [[x, 110], [x, 530]], 14, '#5a6478', false); pecaN(k, ret(640, 20, 760, 74), '#2a2136', 7); letra(k, 'LONDRES  EMBARQUE JÁ', 1020, 74, 50, 720, '#ffd23f', 'Marcador') },
  meio(g, { f, t, n }) { ator(g, 'voz', 1790, 990, 1.6, { boca: 0, d: [44, -112], maoD: 'mic', e: [-48, 0, 1] }); ator(g, 'baixo', 1590, 1000, 1.65, { passo: 2 }); ator(g, 'guitarra', 1400, 1000, 1.65, { passo: 2 }); ator(g, 'bateria', 1090, 1040, 2, { animo: f === 1 ? 'triste' : 'normal', passo: 2, cab: f ? .8 : 0, e: f === 1 ? [-110, -60, 1] : [-60, 0, 1], maoE: f === 1 ? 'baquetas' : undefined, d: [60, 0, -1] }); const v = f ? 1 : Math.min(1, t * 1.4); alguem(g, 'osvaldo', 140 + 420 * v, 1050 - (v < 1 ? Math.abs(Math.sin(t * 14)) * 20 : 0), 2.05, { olho: f === 2 ? 'abre' : 'arregala', boca: f === 0 ? 'grito' : f === 2 && falando(t - 1, 2) ? 'riso' : 'serio', cab: f === 2 && t < 1 ? .16 : 0, e: f ? [-56, 0, 1] : [-92, -136], d: f === 0 ? [92, -136] : [70, -50, -1], maoD: f === 2 ? 'baquetas' : undefined }); cachorro(g, 820, 1000, 1.35, 'sobe', -1) },
  passos: [
    { s: 3.8, falas: [{ tipo: 'grito', x: 395, y: 170, w: 600, d: .5, rabo: [520, 440], t: 'DEVOLVE A MINHA BATERIA!' }, { tipo: 'caixa', x: 1420, y: 940, w: 1000, d: 1.2, t: 'Seu Osvaldo. Cinco anos atrás da gente.' }], som: s => { s.camada({ guitarra: .3, baixo: .4, canto: 0, bateria: .4 }, .2); s.toque('carimbo', .8, .5) } },
    { s: 2.8, limpa: true, falas: [{ tipo: 'balao', x: 810, y: 220, w: 420, d: .3, rabo: [1020, 450], t: 'Toma, seu Osvaldo…' }], som: s => { s.para(.5); s.toque('pop', .2, .3) } },
    { s: 3.8, limpa: true, falas: [{ tipo: 'balao', x: 860, y: 200, w: 700, d: 1, rabo: [635, 440], t: '…cabe mais um nesse avião?' }], som: s => { s.toque('pop', .3, 1); s.comeca({ guitarra: .6, baixo: .8, bateria: .9 }) } }] };

// ---------- 4. o voo ----------
const Q4 = { q: [2100, 1060, 1100, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#e6dcc8'); for (const x of [180, 560, 940]) { forma(k, curva([[x - 120, 130], [x + 120, 130], [x + 120, 430], [x - 120, 430]], true, 7), '#c9b99a', 8); const j = curva([[x - 84, 170], [x + 84, 170], [x + 84, 390], [x - 84, 390]], true, 7); forma(k, j, '#5fb0e0', 7); dentro(k, j, () => nuvem(k, x + 10, 330, .7)) } for (const x of [300, 830]) pecaN(k, curva([[x - 230, 1140], [x - 220, 420], [x - 130, 340], [x + 130, 340], [x + 220, 420], [x + 230, 1140]], true, 4), '#3a5a9a', 10, () => forma(k, curva([[x - 120, 470], [x - 100, 370], [x + 100, 370], [x + 120, 470]], true, 4), '#fff3d2', 5)) },
  meio(g, { t, n }) { const tr = n % 2 ? 4 : -4; rod(g, 300 + tr, 1330, 2.35, { olho: 'arregala', boca: 'forca', cab: tr * .006, e: [-84, -30, 1], d: [84, -30, -1], semPernas: true, vento: 0 }); suor(g, 350, 520, t, 4); cachorro(g, 830, 1040, 2.5, n % 24 < 12 ? 'sobe' : 'desce', -1); poe(g, guarda('ocao/', [200, 110, 100, 55], 2, k => { for (const x of [-40, 34]) forma(k, elipse(x, 0, 34, 26), '#15101c', 6); traco(k, [[-8, -4], [4, -4]], 9); for (const x of [-52, 22]) traco(k, [[x, -8], [x + 14, -14]], 5, '#a9e4ff', false) }), 868, 738 + (n % 24 < 12 ? 0 : 15), 1) },
  passos: [{ s: 4, falas: [{ tipo: 'caixa', x: 550, y: 80, w: 1000, t: 'Eu nunca tinha voado. Já o cachorro foi de boa.' }], som: s => { s.ambiente('motor', .16, .3); s.camada({ guitarra: 0, baixo: .5, bateria: .25 }, .3) } }] };

// ---------- 5 e 6. a mae ----------
const Q5 = { q: [0, 2170, 1640, 1100],
  fundo(k, w, h) { tudo(k, w, h, '#4a5a86'); noite(k, -40, -60, w + 80, 300, 20); pecaN(k, ret(160, 260, 150, 760), '#c9a25a', 9, () => { for (let y = 480; y < 1000; y += 60) traco(k, [[160, y], [310, y]], 4, '#8a6a34', false) }); forma(k, elipse(235, 370, 60), '#fff6dc', 8); traco(k, [[235, 370], [235, 330]], 8, TINTA, false); traco(k, [[235, 370], [262, 380]], 8, TINTA, false); pecaN(k, [[140, 262], [330, 262], [235, 60]], '#8a6a34', 9); for (const [x, y, q] of [[-60, 600, 220], [310, 560, 280], [1360, 500, 340]]) { forma(k, ret(x, y, q, 500), '#36446e', 7); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) forma(k, ret(x + 40 + j * 90, y + 50 + i * 110, 44, 58), '#ffd23f', 4) } forma(k, ret(-90, 960, w + 180, 260), '#3a4060', 9);
    // cabine vermelha
    pecaN(k, ret(760, 110, 520, 900), '#d8232f', 12); forma(k, curva([[750, 130], [860, 50], [1180, 50], [1290, 130]], true, 5), '#b01a26', 9); forma(k, ret(810, 150, 420, 74), '#fff3d2', 6); letra(k, 'TELEPHONE', 1020, 208, 56, 390, TINTA, 'Marcador'); forma(k, ret(810, 250, 420, 740), '#ffe6a8', 8) },
  meio(g, { t, n }) { g.save(); g.beginPath(); g.rect(814, 254, 412, 734); g.clip(); rod(g, 1010, 1150, 2.15, { olho: t < 1 ? 'triste' : 'abre', boca: falando(t - .6, 2.2) ? 'bico' : 'serio', cab: .08, e: [-48, 0, 1], d: [50, -132], maoD: 'fone' }); g.restore(); cola(g, guarda('grade/', [440, 760, 10, 10], 1, k => { for (const x of [140, 280]) traco(k, [[x, 14], [x, 726]], 15, '#d8232f', false); for (const y of [185, 370, 555]) traco(k, [[14, y], [406, y]], 15, '#d8232f', false); traco(k, ret(0, 0, 420, 740), 10) }), 810, 250); cachorro(g, 620, 1000, 1.7, 'desce') },
  passos: [{ s: 3.8, falas: [{ tipo: 'balao', x: 520, y: 170, w: 460, d: .6, rabo: [960, 430], t: 'Mãe… eu tô em Londres.' }], som: s => { s.para(.4); s.ambiente('chuva', .16, .4); s.toque('telefone', .12); s.toque('pop', .3, .6) } }] };
const Q6 = { q: [1700, 2170, 1500, 1100],
  fundo(k, w, h) { tudo(k, w, h, '#f0b8a0'); for (let x = -40; x < w + 60; x += 90) for (let y = 30; y < 820; y += 100) forma(k, elipse(x + (y / 100 & 1) * 45, y, 12), '#e58a7a', 0); com(k, 230, 360, -.04, () => { pecaN(k, ret(-130, -160, 260, 320), '#8a5a38', 9); forma(k, ret(-104, -134, 208, 268), '#ffc93a', 6); letra(k, 'ROCK HOJE', 0, -84, 40, 190, '#d8323c', 'Pincel'); caveira(k, 0, 30, .6) }); forma(k, ret(-90, 900, w + 180, 300), '#7a9a5a', 9) },
  meio(g, { f, t }) { alguem(g, 'mae', 800, 1340, 2.8, { boca: f ? (falando(t, 1.2) ? 'bico' : 'meio') : 'serio', olho: !f && t > 1 && t < 1.25 ? 'fecha' : f ? 'abre' : 'arregala', cab: f ? .1 : 0, e: [-54, -30, 1], d: [52, -130], maoD: 'fone' }) },
  passos: [
    { s: 2.2, falas: [{ tipo: 'balao', x: 1120, y: 200, w: 300, d: .5, rabo: [860, 420], t: '…' }], som: s => { s.ambiente('') } },
    { s: 3, limpa: true, falas: [{ tipo: 'balao', x: 1150, y: 200, w: 460, rabo: [860, 440], t: 'Com a pizza?' }], som: s => s.toque('pop', .3) }] };

// ---------- 7. a gringa ----------
const V7 = { de: [40, 540, -1250], olha: [0, 250, 1500], f: 1600, cy: 640 }, cam7 = () => verDe(V7, 3200), P7 = { bateria: [0, 160, -270], voz: [330, 0, 180], guitarra: [640, 0, 60], baixo: [-470, 0, 110] };
const Q7 = { q: [0, 3330, 3200, 1500], base: 1.7, fundo: (k, w, h) => noLugar(k, w, h, 7, V7, { n: 1, max: 5000 }),
  meio(g, { f, t, b, n }) { const c = cam7(); for (const q of ['voz', 'guitarra', 'baixo', 'bateria']) { const [x, y, s] = c.em(P7[q]); musico(g, q, x, y, s, { b, animo: 'festa', costas: true }) } rod(g, 420, 1560, 2.3, { olho: 'arregala', boca: 'riso', cab: .08, e: [-50, 0, 1], d: [50, 0, -1] }); cachorro(g, 790, 1440, 2, Math.floor(b) % 2 ? 'sobe' : 'desce') },
  passos: [
    { s: 3.8, foco: [0, 420, 1700, 1080], falas: [{ tipo: 'caixa', x: 900, y: 560, w: 1200, t: 'Lembra daquelas dez mil pessoas na garagem?' }], som: s => { s.comeca({ guitarra: .85, baixo: .9, canto: .45, bateria: 1, palma: .6 }); s.abafa(2500, .1); s.ambiente('multidao', .3, .4) } },
    { s: 5, foco: [0, 0, 3200, 1500], voo: 1.4, limpa: true, falas: [{ tipo: 'caixa', x: 1600, y: 160, w: 1800, tam: 78, d: .9, t: 'Dessa vez eram oitenta mil. Nem precisei mentir.' }], som: s => { s.abafa(18000, 1); s.ambiente('multidao', .6, 1); s.toque('uhu', 1, .5) } }] };
export default () => ({ pagina: [3200, 4830], quadros: [Q1, Q2, Q3, Q4, Q5, Q6, Q7] });
