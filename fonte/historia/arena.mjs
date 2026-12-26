// Antes da Arena. (spoiler)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra } from '../traco.mjs';
import { com, cola, pecaN, tom } from '../ferramentas.mjs';
import { caveira } from '../pichacao.mjs';
import { noite, neon, tijolos } from '../lugares/comum.mjs';
import { CAO, cao } from '../lugares/garagem.mjs';
import { guitarra } from '../instrumentos.mjs';
import { raios, reticula, falando, tudo, guarda, poe, pisca, suor, chuva, COISAS, quarto, mesa, amp, noLugar, verDe, pintaLimo } from './coisas.mjs';
import { rod, ator, alguem, livre } from './elenco.mjs';
import { musico } from './banda.mjs';
const cachorro = (g, x, y, e, f, vira = 1) => poe(g, guarda('cao/' + f, CAO, e, cao(f)[1]), x, y, e, 0, vira);

// ---------- 1. o balcao ----------
const Q1 = { q: [0, 0, 1100, 1000],
  fundo(k, w, h) { tijolos(k, w + 90, h + 90, ['#5a2430', '#682c36', '#4e1e2c', '#602834'], '#1d0c22', 92, 38); neon(k, 'ROCK', 860, 170, 130, '#a83a4e', 330); k.fillStyle = 'rgba(20,6,30,.45)'; k.fillRect(-90, -90, w + 180, h + 180); k.globalAlpha = .2; k.fillStyle = '#ffcf5a'; k.beginPath(); k.moveTo(480, -60); k.lineTo(620, -60); k.lineTo(960, 1080); k.lineTo(120, 1080); k.fill(); k.globalAlpha = 1 },
  meio(g, { t, l, a }) { rod(g, 530, 1430, 3.15, { olho: t > 2.6 ? 'fecha' : 'triste', boca: falando(t, 2) ? 'bico' : 'serio', cab: .1, e: [-60, -52, 1], d: [44, -58, -1], maoD: 'caneca', semPernas: true }); cola(g, guarda('balc/', [1300, 260, 90, 30], 1, k => mesa(k, -80, 0, 1260, 220)), 0, 850) },
  passos: [{ s: 4, falas: [{ tipo: 'balao', x: 800, y: 115, w: 460, rabo: [610, 420], t: 'Essa parte eu conto baixinho.' }], som: s => { s.ambiente('bar', .22, 1); s.comeca({ dedilhado: .7 }); s.toque('pop', .2) } }] };

// ---------- 2. o bilhete ----------
const Q2 = { q: [1160, 0, 2040, 1000], base: 1.6,
  fundo(k, w, h) { quarto(k, w, h, '#33306a', '#3b3878', '#4a3a5e', 780); com(k, 300, 270, -.04, () => { pecaN(k, ret(-190, -170, 380, 340), '#d8323c', 9); letra(k, 'ARENA', 0, -50, 110, 340, '#ffd23f', 'Pincel', 14); letra(k, 'HOJE', 0, 40, 70, 300, '#fff3d2', 'Pincel'); letra(k, 'ESGOTADO', 0, 122, 60, 320, '#fff3d2', 'Marcador') }); // o suporte com a guitarra, sozinho na luz
    k.globalAlpha = .22; forma(k, [[1010, -90], [1130, -90], [1420, 960], [720, 960]], '#ffe9a0', 0); k.globalAlpha = 1; forma(k, elipse(1070, 900, 250, 42), 'rgba(255,233,160,.3)', 0); for (const x of [-90, 90]) { traco(k, [[1070, 760], [1070 + x, 900]], 18); traco(k, [[1070, 760], [1070 + x, 900]], 8, '#8b93a3', false) } com(k, 1050, 690, -1.5, () => guitarra(k), 2.3);
    com(k, 1190, 620, .1, () => { pecaN(k, ret(-120, -84, 240, 168), '#fffaf0', 6); for (const y of [-40, 0, 40]) traco(k, [[-104, y + 14], [104, y + 14]], 2, '#a9c4e8', false); letra(k, 'Fui.', -40, -26, 52, 200, '#2f4fae', 'Mao'); letra(k, 'Desculpa.', -8, 22, 52, 220, '#2f4fae', 'Mao'); letra(k, 'Z.', 76, 68, 50, 200, '#2f4fae', 'Mao'); forma(k, ret(-24, -100, 48, 26), 'rgba(255,207,90,.8)', 3) }) },
  meio(g, { f, t }) { ator(g, 'bateria', 1890, 1010, 1.9, { animo: 'triste', passo: 2, cab: 0 }); ator(g, 'voz', 1640, 1010, 1.9, { boca: 1, d: [52, 0, -1], maoD: 'mic', e: [-50, 0, 1] }); ator(g, 'baixo', 1455, 1010, 1.95, { passo: 2, e: [-46, 0, 1], d: [46, 0, -1], cab: .2 }); rod(g, 640, 1020, 1.9, { olho: 'arregala', boca: 'triste', cab: .14, e: [-48, 0, 1], d: [48, 0, -1] }); cachorro(g, 440, 960, 1.5, 'desce', 1) },
  passos: [
    { s: 4.2, falas: [{ tipo: 'caixa', x: 860, y: 78, w: 1300, t: 'Dia da arena. Dezoito mil ingressos. E no lugar do Zeca, um bilhete.' }], som: s => { s.ambiente('multidao', .1, .5) } },
    { s: 2.8, foco: [960, 420, 480, 380], voo: .7, limpa: true, som: s => s.camada({ dedilhado: 1 }, .5) }] };

// ---------- 3. a limousine ----------
const Q3 = { q: [0, 1060, 1900, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#1a2148'); for (const [x, y, q, H] of [[-40, 260, 260, 600], [250, 380, 220, 500], [520, 200, 260, 660], [1240, 320, 280, 560], [1560, 220, 300, 640]]) { forma(k, ret(x, y, q, H), '#2a3266', 7); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) if ((i * 3 + j * 5 + x) % 4 < 1.5) forma(k, ret(x + 30 + j * 70, y + 40 + i * 88, 38, 46), '#ffd23f', 4) } neon(k, 'ARENA', 330, 190, 150, '#ff4f8b', 420); forma(k, ret(-90, 800, w + 180, 400), '#262a4e', 9); for (let i = 0; i < 14; i++) { k.globalAlpha = .4; forma(k, elipse(ale(0, w), ale(860, 1030), ale(60, 160), 8), '#5a6ab0', 0) } k.globalAlpha = 1 },
  meio(g, { f, t, l, a, n }) { const x = 780 + (f * 3.8 + t) * 46; com(g, x, 960 + (n % 4 < 2 ? 0 : 3), 0, () => { cola(g, guarda('limo/', [1240, 340, 620, 300], 1.5, k => { pintaLimo(k); })) // na janela de tras, o Zeca; na da frente, o doutor
      ; poe(g, guarda('janela/z', [260, 150, 130, 75], 2.2, k => { const j = curva([[-62, -34], [58, -36], [58, 32], [-76, 32]], true, 3); forma(k, j, '#5a4a7a', 7); dentro(k, j, () => com(k, -6, 328, 0, () => livre(k, 'guitarra', { animo: 'triste', cab: 0, passo: 2 }), .98)); traco(k, j, 7) }), -236, -214); poe(g, guarda('janela/l' + (n >> 2 & 1), [420, 300, 210, 230], 1.6, k => { const j = ret(-84, -34, 168, 68); forma(k, j, '#5a4a7a', 7); com(k, 0, 4, 0, () => { k.save(); k.beginPath(); k.rect(-210, -230, 420, 264); k.clip(); alguemK(k, n >> 2 & 1); k.restore() }); forma(k, ret(-90, 30, 180, 14), '#fbf6ea', 5) }), 112, -214) }, 1.5); chuva(g, l, a, n) },
  passos: [
    { s: 3.6, falas: [{ tipo: 'grito', x: 1250, y: 200, w: 900, rabo: [1040, 520], t: 'CARREIRA SOLO, BEBÊ!' }], som: s => { s.ambiente('chuva', .5, .3); s.camada({ dedilhado: .45 }, .3); s.toque('carimbo', .5); s.toque('buzina', .3, 1.4) } },
    { s: 4, limpa: true, foco: [250, 420, 820, 560], voo: 1, falas: [{ tipo: 'caixa', x: 640, y: 500, w: 700, d: .5, t: 'Ele olhou pra trás. Só eu vi.' }], som: s => s.camada({ dedilhado: .9 }, .8) }] };
import { boneco, GENTE } from './elenco.mjs';
const alguemK = (k, s) => com(k, 0, 250, 0, () => boneco(k, GENTE.lucro, { boca: 'grito', cab: -.1, e: [-94, s ? -126 : -112], d: [46, -60, -1], maoD: 'tijolao', semPernas: true }), .9);

// ---------- 4. quem ficou ----------
const Q4 = { q: [1960, 1060, 1240, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#5a1f3a'); raios(k, 620, 520, 16, 1300, '#7a2a4a', 60); reticula(k, -40, 560, w + 80, 560, '#3a1026', 24, 10) },
  meio(g, { f, t, n }) { ator(g, 'bateria', 210, 1230, 2.35, { animo: 'triste', e: [-34, -112], d: [60, -4, -1], semPernas: false }); for (const x of [165, 262]) { const u = (t * .9 + x / 300) % 1; poe(g, guarda('lagrima/', [50, 70, 25, 30], 2, k => forma(k, curva([[0, -26], [14, 6], [0, 20], [-14, 6]], true, 4), '#8fdcf4', 5)), x, 440 + u * 220, 1) } ator(g, 'voz', 1000, 1240, 2.35, { boca: f && t < 1.6 ? 2 : 0, passo: 2, d: [44, -114], maoD: 'mic', e: [-50, 0, 1] }); ator(g, 'baixo', 610, 1240, 2.5, { animo: f ? 'triste' : 'festa', passo: f ? 2 : n >> 2 & 1 ? 2 : 1, e: f ? [-46, 0, 1] : [-84, -140], d: f ? [46, 0, -1] : [84, -140] }) },
  passos: [
    { s: 2.6, treme: true, falas: [{ tipo: 'grito', x: 620, y: 180, w: 760, rabo: [620, 430], t: 'FILHO DA PUTA!' }], som: s => { s.ambiente('multidao', .12, .3); s.toque('carimbo', .9); s.toque('estouro', .4) } },
    { s: 4, limpa: true, falas: [{ tipo: 'balao', x: 960, y: 130, w: 360, rabo: [1010, 390], t: 'E agora?' }, { tipo: 'caixa', x: 480, y: 940, w: 1000, d: 1.2, t: 'Foi a primeira vez que o Gogó falou português.' }], som: s => s.toque('pop', .3) }] };

// ---------- 5. o espelho ----------
const Q5 = { q: [0, 2170, 1260, 1100],
  fundo(k, w, h) { quarto(k, w, h, '#8a2f4f', '#9a3a5c', '#5a3a4a', 860); forma(k, ret(180, 150, 900, 780), '#c9a24a', 12); forma(k, ret(226, 196, 808, 690), '#6a90ac', 8); for (const x of [420, 860]) traco(k, [[x, 220], [x - 160, 860]], 16, '#86acc4', false); for (let i = 0; i < 8; i++) for (const x of [203, 1057]) { k.globalAlpha = .3; forma(k, elipse(x, 230 + i * 90, 30), '#fff3b0', 0); k.globalAlpha = 1; forma(k, elipse(x, 230 + i * 90, 17), '#fff6d0', 5) } },
  meio(g, { f, t, n }) { const v = f === 1 && t > .7; rod(g, 630, 1400, 3.1, v ? { peruca: true, colete: true, toca: true, olho: 'arregala', boca: 'forca', e: [-24, -34, 1], d: [100, -78, -1], cab: (n >> 3) % 2 * .05, semPernas: true, bone: false } : { toca: true, olho: f ? 'fecha' : 'abre', boca: 'serio', cab: f ? 0 : .16, e: [-24, -34, 1], d: [100, -78, -1], semPernas: true }); if (v) suor(g, 700, 380, t, 3); if (f === 1 && t > .35 && t < .75) poe(g, guarda('puf/', [560, 460, 280, 230], 1.4, k => { for (let i = 0; i < 9; i++) forma(k, elipse(Math.cos(i * .7) * 150, Math.sin(i * .7) * 110, 90), '#fff3d2', 8); forma(k, elipse(0, 0, 160, 120), '#fff3d2', 0) }), 630, 400, 1.2) },
  passos: [
    { s: 4.2, falas: [{ tipo: 'caixa', x: 630, y: 90, w: 1050, t: 'Eu afinava aquela guitarra toda noite. Sabia tudo de cor.' }], som: s => { s.ambiente('multidao', .15); s.camada({ dedilhado: .8 }, .3) } },
    { s: 4, limpa: true, falas: [{ tipo: 'caixa', x: 630, y: 90, w: 1100, d: .8, t: 'Um esfregão. Um colete. Um cagaço enorme.' }], som: s => { s.toque('vira', .6, .3); s.toque('carimbo', .6, .7); s.ambiente('multidao', .4, 1.5) } }] };

// ---------- 6. a arena ----------
const V6 = { de: [40, 520, -1060], olha: [0, 210, 1400], f: 1240, cy: 470 }, cam6 = () => verDe(V6, 1880), P6 = { bateria: [-70, 150, -230], voz: [330, 0, 160], baixo: [-440, 0, 90] };
const Q6 = { q: [1320, 2170, 1880, 1100], base: 1.2, fundo: (k, w, h) => noLugar(k, w, h, 5, V6, { n: 1 }),
  meio(g, { f, t, n, b }) { const c = cam6(); for (const q of ['voz', 'baixo', 'bateria']) { const [x, y, s] = c.em(P6[q]); musico(g, q, x, y, s, { b, animo: 'festa', costas: true }) }
    const pisa = f === 1; rod(g, 1480, 1290, 2.6, { peruca: true, colete: true, toca: true, bone: false, olho: pisa ? (t > 1.9 ? 'fecha' : 'abre') : 'arregala', boca: pisa ? 'bico' : (n >> 2 & 1) ? 'grito' : 'forca', cab: Math.floor(b) % 2 ? .1 : -.06, inc: Math.floor(b) % 2 ? .06 : -.03, e: pisa ? [6, -148, 1] : [-24, -34 - (Math.floor(b * 2) % 2) * 14, 1], d: [100, -78, -1] }) },
  passos: [
    { s: 3.8, falas: [{ tipo: 'caixa', x: 640, y: 90, w: 1100, t: 'Se você jura que viu o Zeca tocar na arena…' }], som: s => { s.comeca({ guitarra: .85, baixo: .9, canto: .4, bateria: 1, palma: .5 }); s.ambiente('multidao', .5, .2); s.toque('uhu', .9) } },
    { s: 4, limpa: true, falas: [{ tipo: 'caixa', x: 520, y: 90, w: 700, t: '…não viu.' }, { tipo: 'balao', x: 1080, y: 330, w: 300, d: 1, rabo: [1400, 480], t: 'Shhh.' }], som: s => s.toque('pop', .4, 1) }] };
export default () => ({ pagina: [3200, 3270], quadros: [Q1, Q2, Q3, Q4, Q5, Q6] });
