// Depois do ultimo encore. (spoiler)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra } from '../traco.mjs';
import { com, cola, pecaN, tom } from '../ferramentas.mjs';
import { caveira } from '../pichacao.mjs';
import { tijolos, neon } from '../lugares/comum.mjs';
import { CAO, cao } from '../lugares/garagem.mjs';
import { garrafa } from '../lugares/bar.mjs';
import { raios, reticula, falando, tudo, guarda, poe, pisca, pancada, suor, fumaca, COISAS, mesa, amp, noLugar, verDe, noPalco, estrela, turma, pula } from './coisas.mjs';
import { rod, ator, alguem } from './elenco.mjs';
import { musico } from './banda.mjs';
const cachorro = (g, x, y, e, f, vira = 1) => poe(g, guarda('cao/' + f, CAO, e, cao(f)[1]), x, y, e, 0, vira);

// ---------- 1. o ultimo show ----------
const V1 = { de: [0, 430, 1500], olha: [0, 330, 0], f: 1500, cy: 560 }, cam1 = () => verDe(V1, 3200), P1 = { bateria: [0, 160, -270], voz: [-330, 0, 140], guitarra: [-690, 0, 70], baixo: [430, 0, 70] };
const Q1 = { q: [0, 0, 3200, 1200], base: 1, fundo: (k, w, h) => noLugar(k, w, h, 7, V1, { gente: false, n: 4 }),
  meio(g, { f, t, b, l, a }) { const c = cam1(), m = f === 1; noPalco(g, c, P1, m ? { animo: 'triste', parado: true } : { b }); const [x, y, s] = c.em([-940, 0, 0]); com(g, x, y, 0, () => cola(g, amp(!m)), s); if (m) { g.fillStyle = 'rgba(16,6,34,.38)'; g.fillRect(0, 0, l, a); fumaca(g, x, y - 340 * s, t, 5, 300) } },
  passos: [
    { s: 4.2, falas: [{ tipo: 'caixa', x: 1600, y: 130, w: 1900, tam: 74, t: 'Último show. Última música. Oitenta mil pessoas.' }], som: s => { s.ambiente('multidao', .5, .4); s.comeca({ guitarra: .9, baixo: .9, canto: .45, bateria: 1, palma: .5 }) } },
    { s: 3.4, limpa: true, foco: [180, 260, 1500, 900], voo: .5, falas: [{ tipo: 'balao', x: 1210, y: 400, w: 400, d: 1.2, rabo: [980, 620], t: 'Fodeu.' }], som: s => { s.desliga(.9); s.toque('morre', .9); s.ambiente('zumbido', .15, .8); s.toque('tosse', .6, 2.4) } }] };

// ---------- 2. os tecnicos ----------
const Q2 = { q: [0, 1260, 1540, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#2a2f55'); raios(k, 770, 520, 15, 1300, '#353b68', 60); for (let i = 0; i < 5; i++) { const x = 60 + i * 340; pecaN(k, ret(x, 120, 240, 420), '#3a3048', 8, () => { for (let j = 0; j < 7; j++) { forma(k, ret(x + 20, 145 + j * 56, 200, 38), '#574a6c', 4); for (let q = 0; q < 4; q++) forma(k, elipse(x + 46 + q * 34, 164 + j * 56, 8), (i + j + q) % 3 ? '#d8323c' : '#ffc93a', 3) } }) } forma(k, ret(-90, 880, w + 180, 260), '#1f2342', 9) },
  meio(g, { t, n }) { com(g, 760, 1000, 0, () => cola(g, amp(false)), 1.5); fumaca(g, 760, 480, t, 4, 300); const L = [[200, 1030, { maoD: 'laptop', d: [40, -50, -1], e: [-60, -130] }], [520, 1010, { d: [80, -120], maoD: 'fone', e: [-80, -60, 1] }], [1060, 1010, { e: [-88, -40, 1], maoE: 'laptop', d: [66, -130] }], [1350, 1030, { e: [-70, -132], d: [70, -132] }]]; L.forEach(([x, y, o], i) => { const g1 = (n + i * 3) >> 2 & 1; alguem(g, 'tec', x + (g1 ? 7 : -7), y, 1.9, { ...o, olho: 'arregala', boca: g1 ? 'grito' : 'forca', cab: g1 ? .08 : -.08 }); suor(g, x + 30, 430, t + i * .3, 2) }) },
  passos: [{ s: 4.4, falas: [{ tipo: 'caixa', x: 500, y: 72, w: 900, t: 'Doze técnicos. Nove computadores. Nada.' }, { tipo: 'balao', x: 400, y: 225, w: 340, d: .9, rabo: [262, 440], t: 'Reinicia!' }, { tipo: 'balao', x: 1150, y: 225, w: 700, d: 1.8, rabo: [1122, 440], t: 'Já reiniciei até o cabo!' }], som: s => { s.toque('pop', .3, .9); s.toque('pop', .3, 1.8); s.ambiente('multidao', .12, .5) } }] };

// ---------- 3. a caminhada ----------
const V3 = { de: [0, 620, -1300], olha: [0, 180, 1500], f: 1100, cy: 480 }, cam3 = () => verDe(V3, 1600);
const Q3 = { q: [1600, 1260, 1600, 1050], base: 1.4, fundo: (k, w, h) => noLugar(k, w, h, 7, V3, { n: 1, fase: 'a', veu: 'rgba(16,8,40,.34)' }),
  meio(g, { t, n, l, a }) { cola(g, guarda('foco/', [1600, 1050, 0, 0], .5, k => { k.globalAlpha = .3; forma(k, [[1180, -90], [1300, -90], [1010, 1060], [560, 1060]], '#fff3b0', 0); k.globalAlpha = 1 })); const p = (n >> 2) % 4, q = [[[-40, 0], [26, 0]], [[-16, 0], [8, -20]], [[14, 0], [-36, 0]], [[0, -20], [-12, 0]]][p], u = Math.min(1, t / 4.4); rod(g, 260 + u * 500, 1010 - u * 60, 2.05 - u * .2, { olho: 'abre', boca: 'serio', cab: .05, e: p % 2 ? [-52, -10, 1] : [-40, 4, 1], d: p % 2 ? [40, 4, -1] : [54, -10, -1], pes: q }); com(g, 1250, 960, 0, () => cola(g, amp(false)), 1.5); cachorro(g, 90 + u * 430, 1020 - u * 50, 1.35, p % 2 ? 'sobe' : 'desce') },
  passos: [{ s: 4.4, falas: [{ tipo: 'caixa', x: 500, y: 86, w: 900, d: .6, t: 'Aí eu fui andando.' }], som: s => { s.ambiente('zumbido', .1, .6); for (let i = 0; i < 9; i++) s.toque('passo', .8, .2 + i * .47) } }] };

// ---------- 4. a experiencia tecnica ----------
const Q4 = { q: [0, 2370, 1240, 1100],
  fundo(k, w, h) { tudo(k, w, h, '#1d1640'); raios(k, 620, 560, 15, 1300, '#2a2058', 80) },
  meio(g, { t, l, a, n }) { const v = t > 1.9, arma = t > 1.55; if (v) pisca(g, 'luz', l, a, n, (k, i) => { k.fillStyle = '#ff5a2a'; k.fillRect(0, 0, l, a); raios(k, 760, 720, 17, 1700, '#ffc93a', 60, i * .1); reticula(k, 0, 560, l, 560, '#d8323c', 26, 11) }); com(g, 960 + (v && n % 2 ? 8 : 0), 1060, v ? .05 : 0, () => cola(g, amp(v)), 2.05);
    rod(g, arma && !v ? 370 : 410, 1070, 2.3, v ? { olho: 'fecha', boca: 'forca', inc: -.26, cab: .14, e: [-88, -96, 1], d: [70, -110, -1], pes: [[-14, 0], [96, -86]] } : arma ? { olho: 'arregala', boca: 'forca', inc: -.2, cab: .1, e: [-90, -70, 1], d: [78, -88, -1], pes: [[4, 0], [-92, -58]] } : { olho: t > .7 && t < .95 ? 'fecha' : 'abre', boca: 'serio', cab: .08, inc: .06, e: [-44, 2, 1], d: [24, -128], pes: [[-30, 0], [30, 0]] }); if (v && t < 2.35) pancada(g, 665, 870, 1.1) },
  passos: [{ s: 3.2, treme: true, trava: 1.9, falas: [{ tipo: 'caixa', x: 620, y: 86, w: 1100, t: 'Usei toda a minha experiência técnica.' }, { tipo: 'som', x: 860, y: 270, d: 1.9, giro: -.1, tam: 260, letra: '#fff3d2', t: 'TUM!' }], som: s => { s.ambiente('', 0, .4); s.toque('chute', 1, 1.9); s.toque('estouro', .6, 1.95) } }] };

// ---------- 5. rodie, rodie ----------
const G5 = turma(12, { x: [-1000, 1000], z: [560, 760], y: -140, vao: 170, itens: ['celular', 'isqueiro', 'bandeira'], chance: .5 }), V5 = { de: [0, 420, 1250], olha: [0, 290, 0], f: 1230, cy: 560 }, cam5 = () => verDe(V5, 1900), P5 = { bateria: [0, 160, -270], voz: [-330, 0, 120], guitarra: [-560, 0, 60], baixo: [400, 0, 60] };
const Q5 = { q: [1300, 2370, 1900, 1100], base: 1.3, fundo: (k, w, h) => noLugar(k, w, h, 7, V5, { gente: false, n: 4, veu: 'rgba(255,150,60,.14)' }),
  meio(g, { t, b, n, l, a }) { pisca(g, 'raio', l, a, n, (k, i) => { k.globalAlpha = .22; raios(k, 950, 500, 18, 1700, '#ffe08a', 120, i * .1); k.globalAlpha = 1 }); const c = cam5(); noPalco(g, c, P5, { b }); const pu = Math.abs(Math.sin(b * 3.1416 / 2)); rod(g, 960, 990 - pu * 60, 1.7, { olho: 'fecha', boca: 'grito', vento: .5, e: [-76, -146], d: [78, -146], pes: [[-44, -14], [44, -14]] }); cachorro(g, 1180, 940 - (1 - pu) * 50, 1.2, 'festa'); pula(g, c, G5, b);
    for (let i = 0; i < 26; i++) { const u = (t * .32 + i * .137) % 1, x = (i * 397) % l; poe(g, guarda('papel/' + i % 4, [40, 30, 20, 15], 1.4, k => forma(k, ret(-13, -8, 26, 16), ['#ffd23f', '#ff4f8b', '#3fd0e0', '#fff3d2'][i % 4], 3)), x + Math.sin(u * 9 + i) * 40, u * 1160 - 30, 1.1, u * 14 + i) } },
  passos: [
    { s: 3.4, treme: true, falas: [{ tipo: 'som', x: 950, y: 110, giro: -.02, tam: 125, letra: '#fff3d2', t: 'RO-DIE! RO-DIE! RO-DIE!' }], som: s => { s.comeca({ guitarra: .95, baixo: 1, canto: .5, bateria: 1, palma: .9 }); s.ambiente('multidao', .8, .1); s.toque('uhu', 1); s.toque('uhu', .8, 1.6) } },
    { s: 3, limpa: true, falas: [{ tipo: 'caixa', x: 950, y: 90, w: 1000, t: 'Curso nenhum ensina isso.' }] }] };

// ---------- 6. a primeira fila ----------
const Q6 = { q: [0, 3530, 1500, 1100],
  fundo(k, w, h) { tudo(k, w, h, '#2a1c50'); raios(k, 700, 460, 16, 1300, '#4a2f7a', 60); reticula(k, -40, 600, w + 80, 560, '#1a1038', 26, 11) },
  meio(g, { t, b, n }) { const par = Math.floor(b) % 2; alguem(g, 'osvaldo', 1220, 1190 - par * 16, 2.1, { olho: 'fecha', boca: 'grito', e: [-86, -136], d: [84, -140], maoD: 'baquetas' }); alguem(g, 'vo', 250, 1180 - (1 - par) * 20, 2.1, { olho: 'arregala', boca: 'grito', e: [-74, -140], d: [74, -140] }); alguem(g, 'cida', 1010, 1180 - (1 - par) * 12, 1.95, { olho: 'fecha', boca: 'riso', e: [-86, -130], d: [86, -130], maoD: 'coxinha' }); alguem(g, 'mae', 640, 1260 - par * 10, 2.55, { olho: 'abre', boca: falando(t - .9, 2) ? 'grito' : 'riso', cab: .05, e: [-74, -130], d: [66, -92], maoD: 'pizza' }); com(g, 0, 990, 0, () => cola(g, guarda('grade6/', [1600, 180, 50, 20], 1, k => { forma(k, ret(-40, 0, 1580, 40), '#aeb8c0', 9); for (let x = 20; x < 1500; x += 110) forma(k, ret(x, 40, 22, 140), '#8b93a3', 6) }))) },
  passos: [
    { s: 4.4, falas: [{ tipo: 'caixa', x: 480, y: 80, w: 800, t: 'E na primeira fila…' }, { tipo: 'balao', x: 1010, y: 190, w: 760, d: 1, rabo: [715, 430], t: 'Filho! Você esqueceu a pizza!' }], som: s => { s.camada({ guitarra: .4, baixo: .5, canto: .2, bateria: .5, palma: .4 }, .3); s.abafa(2600, .3); s.ambiente('multidao', .35, .3); s.toque('pop', .3, 1) } }] };

// ---------- 7. o bar ----------
const barzinho = (k, w, h) => { tijolos(k, w + 90, h + 90, ['#7c3040', '#8d3a44', '#6d2a3c', '#823443'], '#2c1230', 92, 38); for (const y of [330, 560]) { for (let i = 0; i < 12; i++) com(k, 90 + i * 60, y, 0, () => garrafa(k, 0, 0, ale(66, 88), ['#3aa657', '#c9803a', '#f6ead0', '#5b8bcb', '#d8323c'][i % 5]), 1.7); forma(k, ret(50, y, 740, 22), '#8a5a38', 6) } k.fillStyle = 'rgba(24,8,34,.4)'; k.fillRect(-90, -90, w + 180, h + 180) };
const Q7 = { q: [1560, 3530, 1640, 1100],
  fundo(k, w, h) { barzinho(k, w, h); neon(k, 'BAR DA ESQUINA', 1120, 150, 100, '#ff4f6a', 760); const p = ret(1080, 240, 440, 760); forma(k, ret(1046, 206, 508, 830), '#4a2d5e', 9); forma(k, p, '#ffb03a', 8); dentro(k, p, () => raios(k, 1300, 560, 12, 700, '#ffe08a', 40)); forma(k, ret(-90, 1000, w + 180, 200), '#4a2d3e', 9) },
  meio(g, { f, t, n }) { if (f) ator(g, 'baixo', 1290, 1030, 1.75, { animo: f === 1 ? 'festa' : 'normal', passo: f === 1 && n >> 2 & 1 ? 1 : 2, e: [-70, -128], d: [70, -128] }); const b = f === 0 && t > 2.4; rod(g, 480, 1440, 2.95, { olho: f === 1 ? 'arregala' : b || f === 2 ? 'fecha' : 'abre', boca: b ? 'bico' : f === 0 && falando(t, 2.2) || f === 2 && falando(t, 1) ? 'bico' : 'riso', cab: f ? .1 : -.05, e: [-66, -70, 1], d: b ? [26, -150] : [66, -88, -1], maoD: 'caneca', semPernas: true }); cola(g, guarda('balc7/', [1100, 260, 90, 30], 1, k => mesa(k, -80, 0, 1010, 220)), 0, 900) },
  passos: [
    { s: 4, falas: [{ tipo: 'balao', x: 760, y: 180, w: 620, rabo: [560, 480], t: 'E foi isso. A cerveja continua por sua conta.' }], som: s => { s.para(.6); s.ambiente('bar', .5, .5); s.toque('pop', .3) } },
    { s: 3, limpa: true, treme: true, falas: [{ tipo: 'grito', x: 960, y: 190, w: 1050, rabo: [1225, 500], t: 'RODIE! O AMPLIFICADOR MORREU!' }], som: s => { s.toque('carimbo', .8); s.toque('morre', .5) } },
    { s: 2.6, limpa: true, falas: [{ tipo: 'balao', x: 780, y: 200, w: 420, rabo: [560, 480], t: 'Já vou, porra.' }], som: s => s.toque('pop', .3) }] };

// ---------- 8. quem estava ouvindo ----------
const Q8 = { q: [0, 4690, 1900, 1100],
  fundo(k, w, h) { barzinho(k, w, h); k.fillStyle = 'rgba(255,180,60,.1)'; k.fillRect(-90, -90, w + 180, h + 180); forma(k, ret(-90, 960, w + 180, 260), '#4a2d3e', 9) },
  meio(g, { f, t, l, a, n }) { if (f !== 1) pisca(g, 'clar', l, a, n, (k, i) => { k.fillStyle = '#d8323c'; k.fillRect(0, 0, l, a); raios(k, 560, 560, 17, 2000, '#ffc93a', 60, i * .1) }); const pula = f !== 1 && t < .9 ? -46 * Math.abs(Math.sin(t * 7)) : 0; alguem(g, 'guri', 520, 1230 + pula, 2.5, { olho: f === 1 ? 'abre' : f ? 'fecha' : 'arregala', boca: f === 1 ? 'riso' : 'grito', cab: .04, e: f === 1 ? [-52, 0, 1] : [-80, -140], d: f === 1 ? [70, -60, -1] : [84, -128], maoD: f === 0 ? undefined : f === 1 ? 'pizza' : undefined }); if (f === 0) poe(g, guarda('pz/', [170, 60, 85, 40], 2.6, k => COISAS.pizza(k)), 830 + t * 30, 330 - Math.sin(Math.min(1, t) * 3.1) * 90 + t * t * 60, 2.2, t * 1.6);
    rod(g, 1370, 1250, 2.4, { olho: f === 2 ? 'fecha' : 'abre', boca: f === 1 && falando(t, 1.8) ? 'bico' : 'riso', cab: -.1, e: f === 2 ? [-70, -130] : [-48, -4, 1], d: [50, -4, -1] }) },
  passos: [
    { s: 3.2, treme: true, falas: [{ tipo: 'grito', x: 1000, y: 180, w: 900, rabo: [620, 440], t: 'VOU VIRAR ROADIE!' }], som: s => { s.toque('carimbo', .8); s.toque('pop', .3) } },
    { s: 3, limpa: true, falas: [{ tipo: 'balao', x: 1080, y: 170, w: 460, rabo: [1310, 440], t: 'A gente não paga nada.' }], som: s => s.toque('pop', .3) },
    { s: 2.6, limpa: true, treme: true, falas: [{ tipo: 'grito', x: 980, y: 190, w: 700, tam: 100, rabo: [620, 440], t: 'FECHADO!' }], som: s => { s.toque('carimbo', .9); s.comeca({ guitarra: .9, baixo: .95, canto: .5, bateria: 1 }) } }] };

// ---------- 9. fim ----------
const Q9 = { q: [1960, 4690, 1240, 1100],
  fundo(k, w, h) { tudo(k, w, h, '#d8323c'); raios(k, 620, 470, 18, 1300, '#ff8f2a', 60); reticula(k, -40, 620, w + 80, 560, '#8a1a2c', 26, 12); letra(k, 'FIM', 620, 860, 330, 900, '#fff3d2', 'Pincel', 44); letra(k, 'nenhum amplificador foi consertado direito', 620, 985, 48, 1120, '#fff3d2', 'Marcador', 12) },
  meio(g, { t, b, n }) { poe(g, guarda('cav/', [520, 520, 260, 260], 1.6, k => caveira(k, 0, 0, 1.5, { traz: 6, moicano: '#ffd23f' })), 620, 330 + (Math.floor(b) % 2 ? 8 : -8), 1.05, Math.sin(b * 1.57) * .05); cachorro(g, 1080, 850, 1.3, Math.floor(b) % 2 ? 'sobe' : 'desce', 1) },
  passos: [{ s: 5, treme: true, som: s => { s.toque('carimbo', 1); s.toque('latido', .6, 2.6); s.toque('latido', .4, 3) } }] };
export default () => ({ pagina: [3200, 5790], quadros: [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8, Q9] });
