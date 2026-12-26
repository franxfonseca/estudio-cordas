// Antes da Festa da faculdade. (spoiler)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, semente } from '../traco.mjs';
import { com, cola, pecaN, tom } from '../ferramentas.mjs';
import { noite, lua, nuvem } from '../lugares/comum.mjs';
import { CAO, cao } from '../lugares/garagem.mjs';
import { raios, reticula, falando, tudo, guarda, poe, pisca, suor, fumaca, noLugar, verDe, turma, pula, perua, pintaOrelhao, impacto } from './coisas.mjs';
import { rod, ator, alguem } from './elenco.mjs';
const ceu = (k, w, cores, y0, passo) => cores.forEach((c, i) => { k.fillStyle = c; k.fillRect(-90, y0 + i * passo, w + 180, 1400) });
const cachorro = (g, x, y, e, f, vira = 1) => poe(g, guarda('cao/' + f, CAO, e, cao(f)[1]), x, y, e, 0, vira);

// ---------- 1. a Jurema ----------
const Q1 = { q: [0, 0, 1560, 1000],
  fundo(k, w, h) { ceu(k, w, ['#8fd0e6', '#a9dcea', '#c9ebe6'], -90, 260); nuvem(k, 300, 210, 1.5); nuvem(k, 1250, 330, 1.1); forma(k, ret(-90, 760, w + 180, 340), '#c98f5a', 9); for (let i = 0; i < 26; i++) forma(k, elipse(ale(0, w), ale(790, 990), ale(5, 14), ale(3, 7)), '#8a5a34', 0);
    for (let x = -60; x < w + 60; x += 150) { traco(k, [[x, 770], [x, 560]], 16); traco(k, [[x, 770], [x, 560]], 8, '#8b93a3', false) } for (const y of [590, 670]) traco(k, [[-90, y], [w + 90, y - 4]], 6, '#5a5168', false);
    pecaN(k, ret(960, 90, 520, 170), '#d8323c', 10); letra(k, 'SEMINOVOS', 1220, 170, 84, 470, '#fff3d2', 'Pincel'); letra(k, 'quase todos andam', 1220, 228, 46, 470, '#ffc93a', 'Marcador'); for (const x of [1000, 1440]) { traco(k, [[x, 260], [x, 770]], 18); traco(k, [[x, 260], [x, 770]], 9, '#8b93a3', false) } },
  meio(g, { f, t, n }) { perua(g, 640, 900, 1.35, n, { gente: false, bagagem: false, treme: false, roda: 0 }); const cai = f ? Math.min(1, Math.max(0, t - .5) * 2.2) : 0; com(g, 700, 470, -.05, () => cola(g, guarda('placa/a', [420, 170, 210, 85], 1.2, k => { pecaN(k, ret(-196, -70, 392, 140), '#fff3d2', 8); letra(k, 'ANDAVA', 0, 34, 104, 350, '#d8323c', 'Pincel') }))); if (cai < 1) com(g, 700 - 188, 470 - 60, -.05 + cai * cai * 1.5, () => cola(g, guarda('placa/b', [430, 180, 10, 20], 1.2, k => { pecaN(k, ret(-6, -8, 392, 140), '#ffc93a', 8); letra(k, 'ANDA!', 190, 94, 104, 340, '#1f7a4a', 'Pincel') }))); if (cai === 1) com(g, 420, 905, 1.35, () => cola(g, guarda('placa/b', [430, 180, 10, 20], 1.2, () => { })), .7);
    const o = f && t > .8; rod(g, 1320, 965, 1.75, { boca: o ? 'triste' : 'riso', olho: o ? 'arregala' : 'abre', cab: -.08, e: [-46, -4, 1], d: o ? [46, 2, -1] : [70, -128], maoD: 'chave' }) },
  passos: [
    { s: 4.6, falas: [{ tipo: 'caixa', x: 480, y: 100, w: 800, t: 'Dívida paga, compramos a Jurema. Único dono. Ninguém mais quis.' }], som: s => { s.ambiente('manha', .5, .5); s.comeca({ guitarra: .15, baixo: .2, bateria: .2 }, 700) } },
    { s: 2.6, treme: true, trava: 1, som: s => { s.toque('range', .5, .4); s.toque('carimbo', .9, 1) } }] };

// ---------- 2. a estrada ----------
const Q2 = { q: [1620, 0, 1580, 1000],
  fundo(k, w, h) { ceu(k, w, ['#ff9a5a', '#ffb35a', '#ffcf6a', '#ffe08a'], -90, 170); raios(k, 1180, 470, 18, 1300, '#ffdf8a', 130); forma(k, elipse(1180, 470, 116), '#fff0b0', 9); for (const [c, y, q] of [['#c06a7a', 560, 3], ['#8a5080', 640, 5]]) { const p = [[-90, 900]]; for (let i = 0; i <= 14; i++) p.push([-90 + i * (w + 180) / 14, y + Math.sin(i * q * .47) * 60]); p.push([w + 90, 900]); forma(k, curva(p, true, 5), c, 8) } forma(k, ret(-90, 730, w + 180, 400), '#574a6c', 9) },
  meio(g, { f, t, T, n, l }) { const v = T * 900; for (let i = 0; i < 4; i++) { const x = ((i * 620 - v * .55) % 2480 + 2480) % 2480 - 300; poe(g, guarda('poste/', [160, 640, 80, 620], 1, k => { traco(k, [[0, 0], [0, -560]], 20); traco(k, [[0, 0], [0, -560]], 10, '#8a5a38', false); traco(k, [[-64, -520], [64, -530]], 12) }), x, 742) } for (let i = 0; i < 6; i++) { const x = ((i * 380 - v) % 2280 + 2280) % 2280 - 300; poe(g, guarda('faixa/', [260, 40, 0, 20], 1, k => forma(k, [[14, -9], [220, -9], [206, 9], [0, 9]], '#ffd23f', 4)), x, 930) }
    perua(g, 760, 890, 1.42, n, { roda: T * 13 }); cachorro(g, 590 + 0, 226 + [0, -4, 1, -5][n % 4], 1.25, f && t > 1.5 && t < 2.2 ? 'festa' : n % 6 < 3 ? 'sobe' : 'desce', -1); fumaca(g, 190, 800, T * 1.6, 4, 180) },
  passos: [
    { s: 4, falas: [{ tipo: 'caixa', x: 1180, y: 88, w: 860, t: 'Estrada. Liberdade. Cheiro de pé.' }], som: s => { s.ambiente('motor', .4, .3); s.comeca({ guitarra: .7, baixo: .8, canto: .35, bateria: .85 }); s.toque('buzina', .3, 1.6) } },
    { s: 3.6, limpa: true, falas: [{ tipo: 'balao', x: 1190, y: 130, w: 420, rabo: [960, 420], t: 'Quem peidou?' }, { tipo: 'balao', x: 330, y: 130, w: 420, d: 1.2, rabo: [360, 430], t: 'Foi o cachorro.' }], som: s => { s.toque('pop', .3); s.toque('pop', .3, 1.2); s.toque('latido', .5, 1.8) } }] };

// ---------- 3 e 4. o telefone ----------
const Q3 = { q: [0, 1060, 980, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#1d2350'); noite(k, -40, -60, w + 80, 620, 46); lua(k, 170, 330, 78); forma(k, ret(-90, 820, w + 180, 400), '#3a3458', 9); hachura(k, -90, 830, w + 180, 260, 30, 3); k.globalAlpha = .2; forma(k, [[330, 200], [900, 200], [1000, 1000], [180, 1000]], '#ffcf5a', 0); k.globalAlpha = 1; com(k, 680, 1010, 0, () => pintaOrelhao(k), 1.62) },
  meio(g, { t, n }) { const m = falando(t, 1.8); rod(g, 470, 1150, 2.2, { boca: m ? 'grito' : 'riso', olho: 'abre', cab: .1, e: [-50, -6, 1], d: [48, -136], maoD: 'fone' }); traco(g, curva([[575, 905], [640, 960], [690, 700], [688, 560]], false), 9, TINTA, false) },
  passos: [{ s: 4.4, falas: [{ tipo: 'caixa', x: 420, y: 80, w: 720, t: 'Toda noite eu ligava pra minha mãe.' }, { tipo: 'balao', x: 250, y: 240, w: 380, d: 1, rabo: [430, 430], t: 'Tô entregando, mãe!' }], som: s => { s.para(.3); s.ambiente('noite', .55, .3); s.toque('pop', .3, 1) } }] };
const Q4 = { q: [1040, 1060, 900, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#f0b8a0'); for (let x = -40; x < w + 60; x += 90) for (let y = 30; y < 760; y += 100) forma(k, elipse(x + (y / 100 & 1) * 45, y, 12), '#e58a7a', 0); com(k, 150, 340, -.04, () => { pecaN(k, ret(-90, -110, 180, 220), '#8a5a38', 8); forma(k, ret(-70, -90, 140, 180), '#a9e4ff', 5); forma(k, elipse(0, -10, 38, 44), '#efb98e', 6); forma(k, curva([[-44, -20], [-36, -66], [0, -78], [36, -66], [44, -20], [0, -46]], true, 4), '#e9b93c', 6); traco(k, curva([[-14, 12], [0, 20], [14, 12]], false), 5, TINTA, false) }); forma(k, ret(-90, 860, w + 180, 300), '#7a9a5a', 9) },
  meio(g, { t }) { alguem(g, 'mae', 470, 1290, 2.65, { boca: falando(t, 2.6) ? 'riso' : 'serio', olho: 'abre', cab: -.08, e: [-54, -30, 1], d: [52, -130], maoD: 'fone', semPernas: false }) },
  passos: [{ s: 3.8, falas: [{ tipo: 'balao', x: 500, y: 130, w: 640, rabo: [430, 455], t: 'Filho, faz quatro meses. Essa pizza não esfriou, não?' }], som: s => { s.ambiente(''); s.toque('pop', .3) } }] };

// ---------- 5. as fas ----------
const Q5 = { q: [2000, 1060, 1200, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#241a4e'); noite(k, -40, -60, w + 80, 520, 40); forma(k, ret(-90, 830, w + 180, 400), '#3a2f4e', 9); for (const x of [120, 1090]) { traco(k, [[x, 850], [x, 420]], 30); traco(k, [[x, 850], [x, 420]], 16, '#7a4a30', false); pecaN(k, curva([[x - 150, 430], [x - 160, 270], [x - 40, 150], [x + 100, 190], [x + 160, 330], [x + 110, 450]], true, 5), '#2f7d5a', 9) } },
  meio(g, { f, t, n }) { perua(g, 620, 850, 1.12, 0, { treme: false, roda: 0 }); alguem(g, 'fa1', 360, 1020, 1.72, { boca: !f && falando(t, 1.9) ? 'riso' : 'meio', cab: .06, e: [-52, -30, 1], d: f ? [50, -128] : [70, -84, -1] }); alguem(g, 'fa2', 690, 1030, 1.7, { boca: 'riso', olho: f && (n >> 3) % 2 ? 'fecha' : 'abre', e: [-46, -20, 1], d: [48, -26, -1], cab: -.05 }); rod(g, 1010, 1030, 1.75, { olho: f ? 'fecha' : 'arregala', boca: f ? 'riso' : 'forca', cab: f ? -.12 : .05, e: f ? [-18, -40, 1] : [-52, 0, 1], d: f ? [24, -60, -1] : [52, 0, -1] }); if (!f) suor(g, 1040, 420, t) },
  passos: [
    { s: 4, falas: [{ tipo: 'caixa', x: 600, y: 72, w: 1000, t: 'Uma noite, duas fãs bateram na porta da Jurema.' }, { tipo: 'balao', x: 560, y: 205, w: 1000, d: 1.2, rabo: [385, 440], t: 'A gente pode conhecer ela por dentro?' }], som: s => { s.ambiente('noite', .5, .2); s.toque('passo', .8, .2); s.toque('passo', .8, .45); s.toque('pop', .3, 1.2) } },
    { s: 3, limpa: true, falas: [{ tipo: 'caixa', x: 600, y: 80, w: 1000, t: 'Um cavalheiro não conta detalhe.' }], som: s => { s.comeca({ baixo: .55, bateria: .2 }, 700) } }] };

// ---------- 6. a noite inteira ----------
const Q6 = { q: [0, 2170, 1700, 1150],
  fundo(k, w, h) { ceu(k, w, ['#3a2a6e', '#6a3f7e', '#b0587e', '#f08a6a'], -90, 230); noite(k, -40, -60, w + 80, 330, 40); const r = [[-90, 1130], [w + 90, 560], [w + 90, h + 90], [-90, h + 90]]; forma(k, r, '#574a6c', 10); dentro(k, r, () => { for (let i = 0; i < 7; i++) traco(k, [[-40 + i * 280, 1190 - i * 89], [110 + i * 280, 1140 - i * 89]], 13, '#ffd23f', false); hachura(k, -90, 700, w + 180, 500, 40, 3) }) },
  meio(g, { f, t, n }) { const x = 1010 + (f * 3.6 + t) * 9 + (n % 6 < 3 ? 6 : 0), a = -.318; com(g, x, 860 - (x - 1010) * .33, a, () => { perua(g, 0, 0, 1.2, n >> 1, { gente: false, roda: t * .4 }); // todo mundo empurrando
      const p = n >> 2 & 1, S = [['alguem', 'fa1', -905], ['ator', 'bateria', -745], ['alguem', 'fa2', -625], ['rod', '', -520]]; for (const [q, m, dx] of S) { const o = { inc: .42, cab: -.2, abaixa: 12 + p * 4, olho: p ? 'fecha' : 'arregala', boca: q === 'alguem' && f ? 'grito' : 'forca', e: [58, -84, 1], d: [84, -76, -1], pes: p ? [[-90, 0], [-10, 0]] : [[-50, 0], [-70, 0]] }; if (q === 'ator') ator(g, m, dx, 10, 1.3, { inc: .4, cab: .2, animo: p ? 'festa' : 'normal', lado: 1, e: [70, -88, 1], d: [104, -80, -1] }); else if (q === 'rod') rod(g, dx, 10, 1.3, o); else alguem(g, m, dx, 10, 1.3, o) } }); suor(g, 420, 640, t, 4); suor(g, 620, 560, t + .4, 4) },
  passos: [
    { s: 4, falas: [{ tipo: 'caixa', x: 640, y: 88, w: 1100, t: 'Só digo que foi suor e gemido até de manhã.' }, { tipo: 'som', x: 520, y: 330, d: 1, giro: -.12, tam: 130, letra: '#ff9ac4', t: 'HNNNNG!' }], som: s => { s.toque('range', .5, .6); s.toque('range', .6, 1.6); s.toque('range', .5, 2.6) } },
    { s: 2.6, limpa: true, treme: true, falas: [{ tipo: 'grito', x: 600, y: 200, w: 700, rabo: [300, 700], t: 'EMPURRA, PORRA!' }], som: s => { s.toque('carimbo', .6); s.toque('range', .7, .5) } }] };

// ---------- 7. o jeito que a gente chegou ----------
const V7 = { de: [520, 640, 1900], olha: [980, -20, 300], f: 1150, cy: 640 }, cam7 = () => verDe(V7, 1440), G7 = turma(4, { x: [150, 860], z: [1180, 1420], y: -45, vao: 190, itens: ['copo'], chance: .9 });
const Q7 = { q: [1760, 2170, 1440, 1150], fundo: (k, w, h) => noLugar(k, w, h, 2, V7, { n: 2, mexe: p => p.z < 1150 }),
  meio(g, { f, t, b, n }) { const c = cam7(), [X, Y] = c.em([1290, -45, 760]); if (!f) { const u = Math.min(1, t / 1.9); g.save(); perua(g, -300 + (X + 300) * u, 60 + (Y - 40) * u * u - 200 * u * (1 - u), .85, n, { a: -.35 + u * 1, roda: t * 20 }); g.restore() }
    else { g.save(); g.beginPath(); g.rect(0, 0, 1440, Y + 6); g.clip(); perua(g, X, Y + 130 + Math.sin(t * 3) * 7, .85, 0, { a: .2 + Math.sin(t * 2.2) * .03, treme: false }); g.restore(); const u = Math.min(1, t * 1.6); poe(g, guarda('onda/', [760, 200, 380, 100], 1, k => { pecaN(k, curva([[-350, 10], [-250, -36], [-140, 4], [-30, -34], [90, 6], [200, -34], [340, 8], [260, 54], [-260, 58]], true, 5), '#5fc4e4', 8); traco(k, curva([[-280, 22], [-120, 30], [60, 22], [250, 28]], false), 7, '#e6f9ff', false) }), X, Y + 26, 1); if (t < 1.1) for (let i = 0; i < 11; i++) { const a = -2.7 + i * .23; poe(g, guarda('gota/', [60, 80, 30, 40], 1.4, k => forma(k, curva([[0, -30], [15, 2], [0, 18], [-15, 2]], true, 4), '#8fdcf4', 6)), X + Math.cos(a) * 520 * u, Y + Math.sin(a) * 520 * u + 420 * u * u, 1.4, a + 1.57) } } pula(g, c, G7, f ? b || t * 2.3 : 0, f ? {} : { fase: 'a' }) },
  passos: [
    { s: 1.9, falas: [{ tipo: 'caixa', x: 760, y: 90, w: 1100, t: 'Aí acabou a subida. E o freio.' }], som: s => { s.ambiente('multidao', .15, .2); s.toque('buzina', .6, .2); s.toque('buzina', .6, 1.1); s.para(.2) } },
    { s: 2.2, treme: true, falas: [{ tipo: 'som', x: 700, y: 330, giro: -.1, tam: 210, letra: '#8fdcf4', t: 'TCHIBUM!' }], som: s => { s.toque('splash', 1); s.toque('estouro', .4) } },
    { s: 4, limpa: true, falas: [{ tipo: 'caixa', x: 640, y: 90, w: 1100, t: 'E foi assim que a gente chegou na festa da faculdade.' }, { tipo: 'grito', x: 420, y: 330, w: 700, d: 1.3, rabo: [330, 640], t: 'CHEGOU A BANDA!' }], som: s => { s.comeca({ guitarra: .75, baixo: .85, canto: .4, bateria: 1 }); s.ambiente('multidao', .35, .2); s.toque('uhu', .8, 1.2) } }] };
export default () => ({ pagina: [3200, 3320], quadros: [Q1, Q2, Q3, Q4, Q5, Q6, Q7] });
