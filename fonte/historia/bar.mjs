// Antes do Bar da esquina. (spoiler)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, semente } from '../traco.mjs';
import { com, cola, pecaN, tom } from '../ferramentas.mjs';
import { respingo } from '../pichacao.mjs';
import { tijolos, neon, noite, xadrez } from '../lugares/comum.mjs';
import { garrafa } from '../lugares/bar.mjs';
import { COISAS, raios, reticula, falando, tudo, guarda, poe, pisca, suor, noLugar, verDe, noPalco, turma, pula, mesa, amp } from './coisas.mjs';
import { rod, ator, alguem } from './elenco.mjs';

// ---------- 1. o contrato ----------
const Q1 = { q: [0, 0, 1400, 1000],
  fundo(k, w, h) { mesa(k, -90, -90, w + 180, h + 180, '#a8622f'); for (const [x, y] of [[180, 830], [1240, 210]]) { traco(k, elipse(x, y, 92, 88), 12, '#7a4022'); traco(k, elipse(x + 8, y + 4, 84, 80, .4, 4), 6, '#7a4022', false) }
    com(k, 640, 520, -.07, () => { k.fillStyle = 'rgba(27,16,34,.4)'; k.fillRect(-420, -350, 860, 740); const p = Array.from({ length: 40 }, (_, i) => { const l = i / 10 | 0, u = i % 10 / 10, z = (i % 2) * 12; return [[-430 + 860 * u, -370 + z], [430 - z, -370 + 740 * u], [430 - 860 * u, 370 - z], [-430 + z, 370 - 740 * u]][l] }); pecaN(k, p, '#fffaf0', 8, () => { traco(k, ret(-392, -332, 784, 664), 4, '#e58a9a'); forma(k, elipse(250, 190, 110, 84), 'rgba(217,154,64,.35)', 0); forma(k, elipse(-300, -230, 60, 48), 'rgba(217,154,64,.3)', 0); traco(k, [[0, -370], [0, 370]], 2, '#d8cdb8', false); traco(k, [[-430, 0], [430, 0]], 2, '#d8cdb8', false) });
      letra(k, 'CONTRATO', 0, -190, 130, 700, '#2f4fae', 'Pincel'); letra(k, '1 show = 2 coxinhas', 0, -30, 84, 740, '#2f4fae', 'Marcador'); letra(k, '(frias)', 0, 80, 74, 400, '#2f4fae', 'Marcador'); traco(k, [[-300, 250], [40, 250]], 4, '#2f4fae', false); letra(k, 'Cida', -160, 238, 80, 300, '#d8323c', 'Mao'); letra(k, 'X', 170, 262, 90, 100, '#1f7a4a', 'Pincel') });
    for (const [x, y, a] of [[1190, 560, .3], [1240, 780, -.5]]) { forma(k, elipse(x + 14, y + 36, 100, 34), 'rgba(27,16,34,.4)', 0); com(k, x, y, a, () => COISAS.coxinha(k), 4) } com(k, 1080, 910, 1.2, () => COISAS.caneta(k), 4.4) },
  meio() { },
  passos: [
    { s: 4, falas: [{ tipo: 'caixa', x: 700, y: 88, w: 1180, t: 'Três semanas depois, o primeiro show pago. Com contrato e tudo.' }], som: s => { s.ambiente('bar', .4, 1); s.comeca({ guitarra: .12, baixo: .2, bateria: .14 }, 500) } },
    { s: 2.2, foco: [330, 400, 640, 420], voo: .5, som: s => s.toque('carimbo', .4, .3) }] };

// ---------- 2. na porta ----------
const Q2 = { q: [1460, 0, 1740, 1000], base: 1.9,
  fundo(k, w, h) { tijolos(k, w + 90, h, ['#7c3040', '#8d3a44', '#6d2a3c', '#823443'], '#2c1230', 92, 38); forma(k, ret(-90, 880, w + 180, 220), '#4a3a5e', 9); hachura(k, -90, 890, w + 180, 100, 24, 3); forma(k, ret(1130, 170, 520, 712), '#4a2d5e', 9); const p = ret(1166, 208, 448, 674); forma(k, p, '#ffb03a', 8); dentro(k, p, () => { raios(k, 1390, 500, 12, 700, '#ffe08a', 40); k.fillStyle = 'rgba(94,28,20,.4)'; k.fillRect(1166, 640, 448, 300) });
    neon(k, 'BAR DA ESQUINA', 1390, 118, 104, '#ff4f6a', 640); com(k, 985, 440, .05, () => { pecaN(k, ret(-120, -160, 240, 320), '#2f4a3e', 9); traco(k, ret(-120, -160, 240, 320), 14, '#8a5a38'); letra(k, 'HOJE', 0, -72, 74, 200, '#fff3d2', 'Marcador'); letra(k, 'BINGO', 0, 20, 84, 210, '#ffc93a', 'Marcador'); letra(k, '20h', 0, 104, 62, 200, '#ff9ac4', 'Marcador') }) },
  meio(g, { f, t, n }) { alguem(g, 'cida', 1400, 975, 2.15, { boca: f ? 'serio' : falando(t, 1.9) ? 'grito' : 'serio', cab: f ? .1 : .02, e: [-46, -52, 1], d: [40, -58, -1], olho: 'abre' });
    ator(g, 'bateria', 110, 930, 1.75, { passo: 2 }); ator(g, 'guitarra', 290, 950, 1.85, { e: [-52, 6, 1], d: [50, -60, -1] }); ator(g, 'baixo', 480, 960, 1.85, { e: [-44, -26, 1], d: [44, -26, -1] }); ator(g, 'voz', 680, 975, 1.9, { boca: f && t < 1 ? 2 : 0, d: f ? [44, -112] : [52, 0, -1], maoD: 'mic', e: [-50, 0, 1] });
    // ele chega depois, com tudo nas costas
    const p = n >> 2 & 1; if (f) { const x = -40 + Math.min(1, t / 1.6) * 90; com(g, x, 1000, .1, () => cola(g, amp(false)), .9); rod(g, x + 60, 1050 - p * 6, 1.5, { olho: p ? 'fecha' : 'arregala', boca: 'forca', inc: .3, cab: -.2, e: [-60, -120], d: [58, -126], bone: false }); suor(g, x + 90, 600, t) } },
  passos: [
    { s: 3.4, falas: [{ tipo: 'balao', x: 800, y: 130, w: 480, d: .3, rabo: [1280, 330], t: 'Vocês são o pessoal do bingo?' }], som: s => { s.ambiente('noite', .5, .3); s.para(.4); s.toque('pop', .3, .3) } },
    { s: 3.4, limpa: true, falas: [{ tipo: 'balao', x: 860, y: 130, w: 300, rabo: [715, 330], t: 'Yes.' }, { tipo: 'caixa', x: 400, y: 110, w: 620, d: 1.1, t: 'A gente precisava das coxinhas.' }], som: s => { s.toque('pop', .3); for (let i = 0; i < 4; i++) s.toque('passo', .5, .2 + i * .4) } }] };

// ---------- 3. ninguem se mexe ----------
const V3 = { de: [-60, 640, 1330], olha: [-20, 150, 60], f: 1330, cy: 560 }, cam3 = () => verDe(V3, 1960), P3 = { bateria: [0, 90, -190], voz: [-330, 0, 60], guitarra: [-580, 0, 30], baixo: [380, 0, 30] };
const G3 = turma(5, { x: [-720, 700], z: [420, 780], y: -50, vao: 190, itens: ['caneca'], chance: .8 });
const Q3 = { q: [0, 1060, 1960, 1050], base: 1.35, fundo: (k, w, h) => noLugar(k, w, h, 1, V3, { gente: false, n: 3 }),
  meio(g, { f, t }) { const c = cam3(); noPalco(g, c, P3, { parado: true, animo: f ? 'triste' : 'normal' }); pula(g, c, G3, 0, { fase: 'triste' }) },
  passos: [
    { s: 3.6, falas: [{ tipo: 'caixa', x: 500, y: 90, w: 800, t: 'Tocamos três músicas. Ninguém se mexeu.' }], som: s => { s.ambiente('noite', .6, .2); s.toque('tosse', .6, 1.6) } },
    { s: 2.6, limpa: true, falas: [{ tipo: 'grito', x: 1370, y: 190, w: 560, rabo: [1180, 560], t: 'E O BINGO?!' }], treme: true, som: s => s.toque('carimbo', .5) }] };

// ---------- 4. a ideia ----------
const globo = (k, a) => { for (const l of [-1, 1]) { traco(k, [[l * 150, 210], [l * 128, 0]], 20); traco(k, [[l * 150, 210], [l * 128, 0]], 10, '#8b93a3', false) } forma(k, elipse(0, 0, 124), 'rgba(207,228,238,.35)', 0); semente(8 + a); for (let i = 0; i < 17; i++) { const r = ale(10, 96), t = a * .8 + ale(0, 6.28), x = Math.cos(t) * r, y = Math.sin(t) * r * .8 + 14; forma(k, elipse(x, y, 19), ['#d8323c', '#ffc93a', '#5b8bcb', '#3aa657', '#e2559a'][i % 5], 4.4); forma(k, elipse(x, y, 9), '#fff6dd', 0) } for (let i = -3; i <= 3; i++) traco(k, elipse(0, 0, Math.abs(i) * 40 + 3, 124), 5); for (const y of [-70, 0, 70]) traco(k, [[-124 + Math.abs(y) * .3, y], [124 - Math.abs(y) * .3, y]], 5, TINTA, false); traco(k, elipse(0, 0, 124), 11) };
const Q4 = { q: [2020, 1060, 1180, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#5a1f2c'); raios(k, 480, 480, 14, 1300, '#74283a', 90); reticula(k, -40, 500, w + 80, 600, '#3a121d', 26, 11); mesa(k, -90, 880, w + 180, 300, '#8a4a2c') },
  meio(g, { f, t, l, a, n }) { if (f) pisca(g, 'clarao', l, a, n, (k, i) => { k.globalAlpha = .75; raios(k, 420, 480, 15, 1500, '#ffc93a', 160, i * .1); k.globalAlpha = 1 });
    rod(g, 400, 1430, 2.9, f ? { boca: 'grito', olho: 'arregala', cab: (n >> 2) % 2 ? .07 : 0, e: [-70, -146], d: [54, -112], maoD: 'mic', semPernas: true } : { boca: 'riso', olho: 'abre', cab: .12, e: [-34, -118], d: [92, -58, -1], semPernas: true }); const r = f ? n % 6 : 0; poe(g, guarda('globo/' + r, [340, 360, 170, 140], 1.6, k => globo(k, r)), 910, 660, 1.5);
    if (f) poe(g, guarda('bola/', [180, 180, 90, 90], 2, k => { pecaN(k, elipse(0, 0, 76), '#d8323c', 8); forma(k, elipse(0, 0, 48), '#fff6dd', 5); letra(k, '66', 0, 24, 66, 80, TINTA, 'Pincel') }), 760, 250 - Math.sin(Math.min(1, t * 2) * 3.14) * 90 + 30, 1.25, Math.sin(t * 5) * .1) },
  passos: [
    { s: 3.4, falas: [{ tipo: 'caixa', x: 590, y: 90, w: 940, t: 'Aí eu usei toda a minha experiência cultural.' }], som: s => { s.ambiente('zumbido', .1); s.toque('pop', .3) } },
    { s: 2.6, limpa: true, treme: true, falas: [{ tipo: 'grito', x: 800, y: 940, w: 700, rabo: [450, 560], t: 'SESSENTA E SEIS!' }], som: s => { s.ambiente('', 0, .1); s.toque('carimbo', .8); s.toque('range', .5) } }] };

// ---------- 5. bingo ----------
const V5 = { de: [40, 560, 1240], olha: [-20, 200, 40], f: 1330, cy: 560 }, cam5 = () => verDe(V5, 1960);
const G5 = turma(9, { x: [-700, 680], z: [330, 640], y: -50, vao: 170, itens: ['caneca'], chance: .7, livre: p => Math.abs(p.x) < 330 });
const Q5 = { q: [0, 2170, 1960, 1100], base: 1.4, fundo: (k, w, h) => noLugar(k, w, h, 1, V5, { gente: false, n: 4, veu: 'rgba(255,120,60,.12)' }),
  meio(g, { f, t, b }) { const c = cam5(); noPalco(g, c, P3, { b }); if (f) { alguem(g, 'osvaldo', 1770, 1000 - Math.abs(Math.sin(t * 6)) * 14, 1.55, { olho: 'arregala', boca: 'grito', e: [-90, -96], d: [80, -140] }) } pula(g, c, G5, b); alguem(g, 'vo', 960, 1240 - 60 * Math.abs(Math.sin(b * 3.1416 / 2)), 2.2, { olho: 'arregala', boca: 'grito', e: [-80, -146], d: [82, -146], maoE: 'papel' }) },
  passos: [
    { s: 3, treme: true, falas: [{ tipo: 'grito', x: 1400, y: 200, w: 640, rabo: [1010, 450], t: 'BINGO, CARALHO!' }], som: s => { s.comeca({ guitarra: .85, baixo: .9, canto: .4, bateria: 1 }); s.ambiente('multidao', .35, .2); s.toque('uhu', .7) } },
    { s: 4, limpa: true, falas: [{ tipo: 'caixa', x: 560, y: 86, w: 960, t: 'Foi a melhor noite da história daquele bar.' }, { tipo: 'balao', x: 1560, y: 230, w: 460, d: 1.3, rabo: [1750, 470], t: 'Ei! Essa bateria é minha!' }], som: s => s.toque('pop', .3, 1.3) }] };

// ---------- 6. a conta ----------
const Q6 = { q: [2020, 2170, 1180, 1100],
  fundo(k, w, h) { tijolos(k, w + 90, h + 90, ['#a8472f', '#c05a35', '#93392b', '#b04f30'], '#3a1a33', 92, 38); k.fillStyle = 'rgba(24,8,34,.35)'; k.fillRect(-90, -90, w + 180, h + 180); for (const y of [330, 560]) { for (let i = 0; i < 9; i++) com(k, 620 + i * 66, y, 0, () => garrafa(k, 0, 0, ale(66, 88), ['#3aa657', '#c9803a', '#f6ead0', '#5b8bcb'][i % 4]), 1.7); forma(k, ret(580, y, 700, 22), '#8a5a38', 6) } mesa(k, -90, 900, w + 180, 300) },
  meio(g, { f, t, n }) { ator(g, 'bateria', 900, 1370, 2.3, { animo: f === 2 && t < 1.2 ? 'festa' : 'normal', cab: f === 2 ? -.4 : .5, e: [-60, -120], maoE: 'caneca', d: [96, -110], maoD: 'caneca', semPernas: true }); alguem(g, 'cida', 350, 1290, 2.6, { boca: f === 1 && falando(t, 2.8) ? 'grito' : 'serio', olho: 'abre', cab: .05, e: [-52, -22, 1], d: [74, -92], maoD: 'conta', semPernas: true, grande: true });
    cola(g, guarda('canecas/', [700, 420, 0, 400], 1, k => { for (const [x, y] of [[60, 0], [150, 6], [240, -2], [330, 4], [105, -104], [195, -100], [285, -104], [150, -204], [240, -202], [195, -302]]) com(k, x, y, 0, () => { traco(k, elipse(40, -44, 24, 28), 13); traco(k, elipse(40, -44, 24, 28), 6, '#f6ead0'); pecaN(k, ret(-34, -90, 68, 90), '#dfeef0', 6); traco(k, [[-24, -78], [-22, -20]], 5, '#ffffff', false) }) }), 700, 1100) },
  passos: [
    { s: 3, falas: [{ tipo: 'caixa', x: 420, y: 86, w: 700, t: 'Nosso cachê: duas coxinhas.' }], som: s => { s.para(.2); s.ambiente('bar', .5, .3); s.toque('carimbo', .4) } },
    { s: 4.4, limpa: true, falas: [{ tipo: 'balao', x: 720, y: 150, w: 780, rabo: [440, 420], t: 'Menos duzentas e catorze cervejas. Vocês tocam aqui até pagar.' }], som: s => s.toque('pop', .3) },
    { s: 2.6, falas: [{ tipo: 'som', x: 880, y: 330, giro: -.1, tam: 130, letra: '#9fe07a', t: 'BUÁÁÁRP!' }], treme: true, som: s => { s.toque('arroto', .9); s.comeca({ guitarra: .4, baixo: .5, bateria: .45, canto: .25 }, 2500) } }] };
export default () => ({ pagina: [3200, 3270], quadros: [Q1, Q2, Q3, Q4, Q5, Q6] });
