// Abertura: como o Rodie-boy virou roadie. (spoiler)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, semente } from '../traco.mjs';
import { com, cola, guardadoEm, pecaN, tubo, tom, maoN, pose } from '../ferramentas.mjs';
import { caveira, falante, respingo } from '../pichacao.mjs';
import { camera } from '../plano.mjs';
import { figura, leva, pessoa } from '../gente.mjs';
import { CORPOS } from '../nanquim.mjs';
import { PELE } from '../instrumentos.mjs';
import { Casa, chapado, tijolos, neon, noite, lua, nuvem } from '../lugares/comum.mjs';
import garagem, { fundo as parede, chaoPlano, CAO, cao } from '../lugares/garagem.mjs';
import { garrafa } from '../lugares/bar.mjs';
import { rodie, caixaPizza, fatia } from './rodie.mjs';
import { musico } from './banda.mjs';
import { COMPASSO } from './som.mjs';
const guarda = guardadoEm, poe = (g, s, x, y, e = 1, a = 0) => com(g, x, y, a, () => cola(g, s), e);
const CR = [340, 460, 170, 420], roda = (g, id, x, y, e, o, a = 0, vira = 1) => com(g, x, y, a, () => cola(g, guarda('rodie/' + id, CR, e, k => rodie(k, o))), e * vira, e);
const raios = (k, x, y, n, r, cor, miolo = 0, gira = 0) => { k.fillStyle = cor; for (let i = 0; i < n; i++) { const a = gira + i / n * 6.2832, l = 3.1416 / n * ale(.7, 1.1); k.beginPath(); k.moveTo(x + Math.cos(a) * miolo, y + Math.sin(a) * miolo); k.lineTo(x + Math.cos(a - l) * r, y + Math.sin(a - l) * r); k.lineTo(x + Math.cos(a + l) * r, y + Math.sin(a + l) * r); k.fill() } };
const reticula = (k, x, y, w, h, cor, passo = 22, max = 9) => { k.fillStyle = cor; for (let j = 0; j * passo < h; j++) for (let i = 0; i * passo < w; i++) { const r = max * (j * passo / h); if (r < .8) continue; k.beginPath(); k.arc(x + i * passo + (j % 2) * passo / 2, y + j * passo, r, 0, 7); k.fill() } };
const impacto = (k, x, y, r0, r1, n, esp, cor = TINTA) => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + ale(-.08, .08), q = ale(.8, 1.2); traco(k, [[x + Math.cos(a) * r0 * q, y + Math.sin(a) * r0 * q], [x + Math.cos(a) * r1 * q, y + Math.sin(a) * r1 * q]], esp * ale(.6, 1.2), cor, false) } };
const falando = (t, seg) => t < seg && Math.floor(t * 7) % 2;

// ---------- o amplificador do Zeca: origem no chao, no meio ----------
const AMP = [380, 460, 190, 430];
const amp = vivo => guarda('amp/' + (vivo ? 'v' : 'm'), AMP, 2.35, k => { pecaN(k, ret(-130, -250, 260, 246), '#4a3266', 6); for (const x of [-104, 82]) forma(k, ret(x, -8, 22, 12), '#15101c', 3); const g = ret(-112, -234, 224, 214); forma(k, g, '#c9a869', 5); dentro(k, g, () => { hachura(k, -112, -234, 224, 214, 9, 1.6, '#9a7c44'); hachura(k, -112, -234, 224, 214, 9, 1.6, '#9a7c44', -1) }); falante(k, -55, -128, 50, { rasgado: true }); falante(k, 57, -128, 50, { fita: true });
  pecaN(k, ret(-122, -332, 244, 80), '#2f2340', 6); forma(k, ret(-110, -318, 220, 50), vivo ? '#ffc93a' : '#a58a3a', 4); for (let i = 0; i < 5; i++) { forma(k, elipse(-88 + i * 32, -293, 11), '#d8323c', 3.4); traco(k, [[-88 + i * 32, -293], [-88 + i * 32 + (i % 2 ? 7 : -5), -301]], 3, '#fff3d2', false) } forma(k, elipse(86, -293, 12), vivo ? '#ff4f3a' : '#4a2a30', 4); if (vivo) forma(k, elipse(83, -297, 4), '#fff3d2', 0); traco(k, curva([[-36, -332], [-30, -352], [30, -352], [36, -332]], false), 13); traco(k, curva([[-36, -332], [-30, -352], [30, -352], [36, -332]], false), 6, '#8a5a38', false); com(k, 60, -44, -.08, () => { forma(k, ret(-44, -13, 88, 26), '#f6ead0', 3.4); letra(k, 'ZECA', 0, 9, 24, 80, TINTA, 'Marcador') }) });

// ---------- 1. o bar ----------
const Q1 = { q: [0, 0, 1300, 1000],
  fundo(k, w, h) { com(k, -80, -60, 0, () => tijolos(k, w + 160, h + 120, ['#7c3040', '#8d3a44', '#6d2a3c', '#823443'], '#2c1230', 92, 38)); forma(k, ret(-80, 0, 800, 760), '#3a1a26', 8);
    for (const [y, n] of [[250, 13], [470, 13], [690, 13]]) { for (let i = 0; i < n; i++) { const x = -20 + i * 56 + ale(-8, 8); com(k, x, y, 0, () => garrafa(k, 0, 0, ale(66, 88), ['#3aa657', '#c9803a', '#f6ead0', '#5b8bcb', '#d8323c', '#7a4326', '#e8a32c'][Math.floor(ale(0, 6.99))]), 1.75) } forma(k, ret(-80, y, 800, 22), '#8a5a38', 6) }
    k.fillStyle = 'rgba(24,8,34,.46)'; k.fillRect(-80, -60, w + 160, h + 120); neon(k, 'ROCK', 1030, 150, 150, '#ff4f6a', 380); neon(k, 'até cair', 1165, 236, 54, '#3fd0e0', 220, 'Marcador');
    // luz do abajur em cima do balcao
    k.globalAlpha = .17; k.fillStyle = '#ffcf5a'; k.beginPath(); k.moveTo(760, -60); k.lineTo(900, -60); k.lineTo(1260, h + 60); k.lineTo(420, h + 60); k.fill(); k.globalAlpha = 1 },
  meio(g, { f, t, l, a }) { const fala = falando(t, f ? 1.7 : 1.9), bebe = f && t > 2.1, E = 4.1, o = f ? bebe ? { olho: 'fecha', boca: 'bico', cab: -.16, e: [-66, -70, 1], d: [26, -152, -1] } : { olho: 'abre', boca: fala ? 'bico' : 'riso', cab: .07, e: [-88, -88, 1], d: [70, -96, -1] } : { olho: 'abre', boca: fala ? 'bico' : 'riso', cab: t < 1.2 ? -.05 : .03, e: [-74, -74, 1], d: [66, -78, -1] };
    const id = 'bar' + f + (bebe ? 'g' : '') + o.boca + o.cab, y = 1075 + (f && !bebe ? -10 : 0); com(g, 850, y, 0, () => cola(g, guarda('rodie/' + id, [340, 460, 170, 420], E, k => { k.translate(0, 178); rodie(k, { ...o, semPernas: true, inc: .02, pega: (l, m, k) => { if (l > 0) com(k, m[0], m[1], bebe ? -1.05 : 0, () => leva(k, 'caneca', -12, 10), 1.25) } }) })), E);
    cola(g, guarda('balcao/', [1400, 330, 0, 40], 1, k => { pecaN(k, [[-20, 20], [1340, 20], [1340, 300], [-20, 300]], '#a8622f', 9, () => { for (let i = 0; i < 5; i++) traco(k, curva([[-20, 66 + i * 44], [400, 58 + i * 46], [900, 74 + i * 44], [1340, 62 + i * 46]], false), 4, '#7a4022', false) }); forma(k, ret(-20, 14, 1360, 18), '#d98a45', 6);
      // o copo vazio de quem esta ouvindo, a fita e um amendoim
      com(k, 210, 106, 0, () => { forma(k, elipse(4, 4, 62, 16), 'rgba(27,16,34,.4)', 0); pecaN(k, [[-46, -118], [46, -118], [36, 0], [-36, 0]], '#b9dbe0', 7, () => forma(k, [[-60, -20], [60, -20], [60, 10], [-60, 10]], '#ffb52b', 0)); forma(k, elipse(0, -118, 46, 11), '#e6f4f2', 5) });
      com(k, 470, 120, 0, () => { forma(k, elipse(10, 6, 66, 14), 'rgba(27,16,34,.4)', 0); pecaN(k, elipse(16, -52, 56, 58), '#8f9aa3', 7); for (const [r, c] of [[56, '#dfe6e8'], [30, '#c9a562'], [22, '#3a1c22']]) forma(k, elipse(0, -52, r, r * 1.03), c, r > 50 ? 7 : 5) }); for (const [x, y, a] of [[640, 130, .3], [700, 118, -.5], [672, 156, 1]]) com(k, x, y, a, () => { pecaN(k, curva([[-19, 0], [-10, -10], [0, -6], [11, -10], [20, 0], [10, 9], [0, 6], [-11, 10]], true, 4), '#d9a25a', 4) }) }), 0, a - 210) },
  passos: [
    { s: 4.4, falas: [{ tipo: 'balao', x: 330, y: 190, w: 420, rabo: [660, 400], t: 'Quer saber como essa banda começou?' }], som: s => { s.ambiente('bar', .5, 1.2); s.comeca({ guitarra: .1, baixo: .16, bateria: .1 }, 420) } },
    { s: 4.2, falas: [{ tipo: 'balao', x: 330, y: 520, w: 400, rabo: [650, 480], t: 'Senta aí. A cerveja é por sua conta.' }], som: s => s.toque('pop', .25) }] };

// ---------- 2. a garagem cheia ----------
const NOVE = [[-700, 640, 4, true], [-520, 700, 2, false, 'copo'], [-330, 600, 9, true], [-230, 790, 6, false], [-80, 650, 1, true], [90, 780, 11, false, 'celular'], [-830, 800, 3, false], [-640, 980, 8, true], [-400, 940, 5, true]].map(([x, z, v, par, item]) => ({ x, y: 0, z, v, par, item }));
const camQ2 = () => camera({ de: [250, 1010, 1560], olha: [-120, 60, 130], f: 1240, cy: 440 }, 920), BANDA2 = { bateria: [0, 60, -170], voz: [-330, 0, 60], guitarra: [-590, 0, 40], baixo: [360, 0, 50] };
const Q2 = { q: [1360, 0, 1840, 1000], base: 1,
  fundo(k, w, h) { k.fillStyle = '#5a3a2c'; k.fillRect(-90, -60, w + 180, h + 120); const c = new Casa(camQ2(), w, h, 3, ['STRING', 'HERO']); c.g = k; semente(3); const itens = c.poePe; c.poePe = () => { }; garagem.desenha(c, 3); c.poePe = itens; for (const x of c.itens.sort((a, b) => b.d - a.d)) { semente(x.s); x.f(k, 'a') } },
  meio(g, { f, t, b, l, a }) { const cam = camQ2(), noAr = (p, s = 1) => { const [x, y, z] = cam.em(p); return [x, y, z * s] };
    for (const q of ['bateria', 'guitarra', 'voz', 'baixo']) { const [x, y, s] = noAr(BANDA2[q]); musico(g, q, x, y, s, { b, animo: 'festa' }) }
    const par = Math.floor(b) % 2, gente = NOVE.map(p => ({ ...p, d: cam.fundo([p.x, p.y, p.z]) })).sort((a, b) => b.d - a.d); for (const p of gente) { const [x, y, s] = noAr([p.x, p.y, p.z]); com(g, x, y, 0, () => cola(g, figura(p.v, true, (par ? !p.par : p.par) ? 'fa' : 'fb', p.item, s)), s * (p.par ? 1 : -1), s) }
    // o cachorro, no tapete dele, olhando para tras
    const [x, y, s] = noAr([370, 0, 660]), late = f && t > .5 && t < 1.15; com(g, x, y, 0, () => { cola(g, guarda('tapete/', [300, 90, 150, 45], 1.6, k => { forma(k, elipse(0, 0, 132, 32), '#5b8bcb', 6); traco(k, elipse(0, 0, 108, 23), 4, '#dbe7f7') })); cola(g, guarda('cao/' + (late ? 'f' : par ? 's' : 'd'), CAO, 1.6, cao(late ? 'festa' : par ? 'sobe' : 'desce')[1])) }, s * 1.3) },
  passos: [
    { s: 4.4, falas: [{ tipo: 'caixa', x: 470, y: 90, w: 780, t: 'Primeiro show da banda. Garagem do Zeca. Umas dez mil pessoas.' }], som: s => { s.ambiente('zumbido', .02); s.camadas.guitarra ? s.camada({ guitarra: .2, baixo: .3, bateria: .26 }) : s.comeca({ guitarra: .2, baixo: .3, bateria: .26 }, 420); s.abafa(3800, .5) } },
    { s: 3.6, foco: [860, 330, 980, 620], voo: .8, falas: [{ tipo: 'caixa', x: 1420, y: 420, w: 640, d: .1, t: 'Tá bom, nove. Dez com o cachorro.' }, { tipo: 'som', x: 1040, y: 640, d: .55, giro: -.12, tam: 120, letra: '#ffc93a', t: 'AU!' }], som: s => { s.toque('latido', .8, .55); s.toque('latido', .55, .95) } }] };

// ---------- 3. os quatro, um por vez, cada um entrando na musica ----------
const tira = (i, q, cor, cor2, nome, sub, texto, cx, esc, som) => ({ q: [i * 815, 1060, 755, 1150], base: esc,
  fundo(k, w, h) { chapado(k, w + 80, h + 80, cor, null); k.fillStyle = cor; k.fillRect(-60, -60, w + 120, h + 120); raios(k, w / 2, h * .52, 15, 1100, cor2, 0, i * .3); reticula(k, -40, h * .45, w + 80, h * .62, tom(cor, -.35), 24, 10); respingo(k, w * .8, h * .3, 150, 26, TINTA, 12); respingo(k, w * .15, h * .7, 130, 20, '#fff3d2', 10) },
  meio(g, { b }) { musico(g, q, cx, q === 'bateria' ? 940 : 1090, esc, { b, animo: 'festa' }) },
  passos: [{ s: COMPASSO * 2, falas: [{ tipo: 'caixa', x: 378, y: 88, w: 600, t: texto }, { tipo: 'nome', x: 378, y: 1035, giro: -.05, d: .18, cor: cor2, t: nome, sub }], som, trava: .15, treme: true }] });
const TIRAS = [
  tira(0, 'guitarra', '#e86a24', '#ffb52b', 'ZECA FUZZ', 'guitarra', 'Sabia três acordes. Tocava os três bem alto.', 320, 2.2, s => { s.ambiente(''); s.comeca({ guitarra: .75 }); s.toque('carimbo', .7, .18) }),
  tira(1, 'baixo', '#7a3fae', '#c98af0', 'NINA NAVALHA', 'baixo', 'Cortou o próprio cabelo no escuro. Gostou.', 330, 2.2, s => { s.camada({ guitarra: .6, baixo: .9 }); s.toque('carimbo', .7, .18) }),
  tira(2, 'voz', '#1f9a8c', '#7fe0c8', 'GOGÓ', 'voz', 'Canta em inglês. Não sabe inglês.', 378, 2.25, s => { s.camada({ guitarra: .45, baixo: .75, canto: .5 }); s.toque('carimbo', .7, .18) }),
  tira(3, 'bateria', '#c4303a', '#ff8f6a', 'MARRETA', 'bateria', 'A bateria era emprestada. Era.', 378, 2.05, s => { s.camada({ guitarra: .5, baixo: .75, canto: .35, bateria: 1 }); s.toque('carimbo', .7, .18) })];

// ---------- 4. a pizza ----------
const CAIU = [[-1, 160, 560, -.6, .02], [1, 1330, 560, .8, -.03], [0, 1190, 920, 2.1, .04], [1, 330, 880, -1.9, -.02]];
const Q4 = { q: [0, 2270, 1500, 1100],
  fundo(k, w, h) { k.fillStyle = '#1d2350'; k.fillRect(-70, -60, w + 140, h + 120); noite(k, -60, -50, 640, 560, 34); lua(k, 200, 420, 74); // de fora, na porta da garagem
    forma(k, ret(560, -60, w - 460, h + 120), '#2f7d78', 8); for (let y = 40; y < h; y += 90) traco(k, [[560, y], [w + 70, y + 4]], 4, '#1d4f52', false); forma(k, ret(690, 60, 640, h), '#4a2d5e', 8); forma(k, ret(730, 100, 560, h), '#ffb03a', 8); dentro(k, ret(730, 100, 560, h), () => { raios(k, 1010, 520, 12, 900, '#ffe08a', 60); for (const [v, x, e] of [[2, 830, 1.5], [6, 1010, 1.62], [4, 1190, 1.5]]) { com(k, x, 1010, 0, () => pessoa(k, v, true, 'fb'), e) } k.fillStyle = 'rgba(94,28,20,.5)'; k.fillRect(730, 420, 560, h) }); traco(k, ret(730, 100, 560, h), 9); pecaN(k, ret(-90, 860, 700, 330), '#3a3458', 6); traco(k, [[-90, 900], [610, 900]], 5, TINTA, false) },
  meio(g, { f, t, l, a, n }) { const E = 2.75; if (f) { cola(g, guarda('estouro/' + (n >> 1) % 2, [l, a, 0, 0], 1, k => { k.fillStyle = '#ff5a2a'; k.fillRect(0, 0, l, a); raios(k, -60, 520, 17, 2200, '#ffc93a', 40, ((n >> 1) % 2) * .09); reticula(k, 0, a * .5, l, a * .5, '#d8323c', 26, 11); impacto(k, 760, 620, 470, 900, 38, 11) }));
      const v = Math.min(1, t * 3); roda(g, 'susto' + (n >> 1) % 2, 720, 1290 - 40 * Math.sin(v * 3.14), E, { roupa: 'pizza', bone: false, olho: 'arregala', boca: 'grito', vento: (n >> 1) % 2 ? 1 : .86, inc: .16, cab: .1, e: [-96, -104, 1], d: [104, -118, -1], semPernas: false }, .02);
      CAIU.forEach(([s, x, y, a, w], i) => poe(g, guarda('fatia/', [90, 120, 45, 50], 2.6, k => fatia(k, 0, 0)), 760 + (x - 760) * (.35 + .65 * v), 640 + (y - 640) * (.35 + .65 * v) + t * t * 8, 2.1, a + t * w * 9)); com(g, 1080, 720 - 30 * v, .7 + t * .1, () => cola(g, guarda('caixa/a', [170, 170, 85, 130], 2.4, k => { pecaN(k, [[-62, -8], [62, -8], [54, -112], [-54, -112]], '#fff3d2', 5, () => letra(k, 'PIZZA', 0, -48, 30, 90, '#d8323c', 'Marcador')); caixaPizza(k, 0, 0, 0, 1.06) })), 2.2) }
    else { const anda = [0, -8, 0, -8][n >> 1 & 3], assobia = n >> 2 & 1; roda(g, 'pizza' + assobia, 380, 1290 + anda, E, { roupa: 'pizza', olho: assobia ? 'fecha' : 'abre', boca: 'bico', cab: assobia ? .08 : -.05, e: [-52, -44, 1], d: [52, -44, -1], pega: (l, m, k) => l > 0 && caixaPizza(k, 0, -54) });
      const s = guarda('nota/', [70, 90, 25, 70], 1.6, k => { traco(k, curva([[12, -4], [12, -54], [34, -46]], false), 9, TINTA, false); forma(k, elipse(2, -2, 13, 9), '#ffc93a', 6) }); for (let i = 0; i < 2; i++) { const u = (t * .5 + i * .5) % 1; g.globalAlpha = Math.min(1, 4 * (1 - u)); poe(g, s, 500 + u * 110 + i * 20, 430 - u * 190, 1.4, Math.sin(u * 7) * .3); g.globalAlpha = 1 } } },
  passos: [
    { s: 4, falas: [{ tipo: 'caixa', x: 1000, y: 100, w: 720, t: 'E eu, amigo dos caras, só fui lá entregar uma pizza.' }], som: s => { s.ambiente('noite', .5, .2); s.camadas.guitarra || s.comeca({ guitarra: .5, baixo: .75, canto: .35, bateria: 1 }); s.camada({ guitarra: .5, baixo: .8, canto: .25, bateria: .7 }, .1); s.abafa(300, .08); for (let i = 0; i < 6; i++) s.toque('passo', .3, .3 + i * .55) } },
    { s: 3.4, treme: true, limpa: true, falas: [{ tipo: 'som', x: 330, y: 190, giro: -.13, tam: 210, letra: '#fff3d2', t: 'BLAAAM!' }, { tipo: 'grito', x: 1190, y: 190, w: 420, d: .45, rabo: [860, 440], t: 'PUTA QUE PARIU!' }], som: s => { s.ambiente('', 0, .1); s.toque('estouro', 1); s.abafa(18000, .03); s.camada({ guitarra: .85, baixo: 1, canto: .4, bateria: 1 }) } }] };

// ---------- 5. o conserto ----------
const cenarioGaragem = (k, w, h, x, e, y = 0) => com(k, x, y, 0, () => { parede(k); chaoPlano(k) }, e);
const Q5 = { q: [1560, 2270, 1640, 1100], base: 1.9,
  fundo(k, w, h) { semente(12); cenarioGaragem(k, w, h, 1180, 1.75, -62); k.fillStyle = 'rgba(26,15,51,.3)'; k.fillRect(-90, -60, w + 180, h + 120) },
  meio(g, { f, t, l, a, n, b }) { const vivo = f === 1 && t > 2.05 || f === 2, chuta = f === 1 && t > 1.75, X = 1300, Y = 1000, E = 2.05;
    if (vivo) cola(g, guarda('brilho/' + (n >> 1) % 2, [l, a, 0, 0], .6, k => { k.globalAlpha = .62; raios(k, X, 640, 15, 1900, '#ffc93a', 200, ((n >> 1) % 2) * .1); k.globalAlpha = 1 }));
    musico(g, 'guitarra', 280, 990, 1.9, vivo ? { b, animo: 'festa' } : { animo: 'triste', parado: true });
    com(g, X, Y, vivo && n % 2 ? .012 : 0, () => cola(g, amp(vivo)), 2); if (f === 1 && t > 2.05 && t < 2.5) cola(g, guarda('pancada/', [420, 420, 210, 210], 1.6, k => { forma(k, Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 6.2832, r = i % 2 ? 90 : ale(150, 195); return [Math.cos(a) * r, Math.sin(a) * r] }), '#fff3d2', 9) }), 1035, 850);
    if (!vivo) for (let i = 0; i < 4; i++) { const u = (t * .42 + (f ? 0 : 0) + i / 4) % 1; poe(g, guarda('fumo/' + i % 2, [130, 130, 65, 65], 1.6, k => nuvem(k, 0, 0, .5, i % 2 ? '#8a8398' : '#a7a0b4')), X - 40 + i * 30 + Math.sin(u * 6 + i) * 30, 330 - u * 330, .8 + u * 1.5) }
    // ele olha como quem entende, arma e chuta
    const RX = f ? 800 : 0; if (f) { if (!chuta) roda(g, 'pensa', RX, 1040, E, { roupa: 'pizza', bone: false, olho: 'abre', boca: 'serio', cab: t < .9 ? .1 : -.06, inc: .1, e: [-40, 4, 1], d: [22, -128, -1], pes: [[-30, 0], [30, 0]] }); else if (!vivo) roda(g, 'arma', RX - 30, 1040, E, { roupa: 'pizza', bone: false, olho: 'arregala', boca: 'forca', inc: -.2, cab: .1, e: [-90, -70, 1], d: [78, -88, -1], pes: [[4, 0], [-92, -58]] }); else if (f === 1) roda(g, 'chuta', RX, 1040, E, { roupa: 'pizza', bone: false, olho: 'fecha', boca: 'forca', inc: -.26, cab: .14, e: [-88, -96, 1], d: [70, -110, -1], pes: [[-14, 0], [96, -86]] }); else roda(g, 'orgulho' + (n >> 3) % 2, RX, 1040, E, { roupa: 'pizza', bone: false, olho: (n >> 3) % 2 ? 'fecha' : 'abre', boca: 'riso', cab: -.08, inc: 0, e: [-46, -4, 1], d: [46, -4, -1], pes: [[-36, 0], [36, 0]] }) } },
  passos: [
    { s: 3.3, falas: [{ tipo: 'caixa', x: 460, y: 84, w: 900, t: 'Aí o amplificador morreu.' }, { tipo: 'balao', x: 640, y: 330, w: 500, d: 1.1, rabo: [370, 370], t: 'Fodeu.' }], som: s => { s.desliga(.9); s.toque('morre', .8); s.ambiente('zumbido', .16, .9); s.toque('tosse', .5, 2.2) } },
    { s: 2.9, limpa: true, falas: [{ tipo: 'caixa', x: 500, y: 84, w: 1000, d: .1, t: 'Usei toda a minha experiência técnica.' }, { tipo: 'som', x: 1290, y: 210, d: 2.05, giro: -.1, tam: 230, letra: '#ff4f3a', t: 'TUM!' }], treme: true, trava: 2.05, som: s => { s.toque('chute', 1, 2.05); s.ambiente('', 0, 2) } },
    { s: 2.7, limpa: true, falas: [{ tipo: 'caixa', x: 440, y: 84, w: 900, t: 'Curso nenhum ensina isso.' }], som: s => { s.ambiente(''); s.comeca({ guitarra: .85, baixo: .9, canto: .4, bateria: 1 }) } }] };

// ---------- 6. o pedido de emprego ----------
const Q6 = { q: [0, 3430, 2000, 1100], base: 1.58,
  fundo(k, w, h) { semente(12); cenarioGaragem(k, w, h, 1080, 1.62, -62); k.fillStyle = 'rgba(26,15,51,.22)'; k.fillRect(-90, -60, w + 180, h + 120) },
  meio(g, { f, t, n, b }) { const riem = f === 2 && t > .3, o = riem ? { b: t * 2.3, animo: 'festa' } : { animo: 'normal', parado: true }, D = [['bateria', 1390, 830, 1.42], ['guitarra', 900, 975, 1.55], ['voz', 1160, 1010, 1.55], ['baixo', 1700, 1000, 1.6]]; for (const [q, x, y, s] of D) musico(g, q, x, y, s, q === 'bateria' && riem ? o : { ...o, animo: o.animo });
    const grita = f !== 1, pula = grita && t < .9 ? -46 * Math.abs(Math.sin(t * 7)) : 0; roda(g, f === 1 ? 'espera' : 'pede' + f + (n >> 2) % 2, 370, 1235 + pula, 2.5, f === 1 ? { roupa: 'pizza', bone: false, olho: 'abre', boca: 'riso', cab: .12, e: [-52, 2, 1], d: [52, 2, -1] } : { roupa: 'pizza', bone: false, olho: f ? 'fecha' : 'arregala', boca: 'grito', cab: (n >> 2) % 2 ? .08 : .02, e: f ? [-60, 0, 1] : [-92, -118, 1], d: f ? [98, -96, -1] : [94, -126, -1] }) },
  passos: [
    { s: 2.9, falas: [{ tipo: 'grito', x: 1000, y: 165, w: 900, rabo: [500, 420], t: 'VOU VIRAR ROADIE!' }], treme: true, som: s => { s.para(.5); s.ambiente('noite', .55); s.toque('carimbo', .5) } },
    { s: 2.9, falas: [{ tipo: 'balao', x: 1690, y: 170, w: 400, rabo: [1690, 440], t: 'A gente não paga nada.' }], som: s => s.toque('pop', .3) },
    { s: 2.5, limpa: true, falas: [{ tipo: 'grito', x: 960, y: 175, w: 700, tam: 96, rabo: [500, 430], t: 'FECHADO!' }], treme: true, som: s => { s.toque('carimbo', .7) } }] };

// ---------- 7. segunda-feira ----------
const PILHA = [560, 760, 280, 740];
const pilha = quem => guarda('pilha/' + quem, PILHA, 1.5, k => { com(k, 0, 0, 0, () => cola(k, amp(false)), 1); com(k, 8, -352, .05, () => { pecaN(k, ret(-104, -110, 208, 112), '#3a2a4e', 6, () => { forma(k, ret(-90, -96, 180, 84), '#574a6c', 4); caveira(k, 0, -52, .22, { traz: 9 }) }); com(k, -12, -128, 1.5, () => { pecaN(k, curva([[-26, -120], [26, -120], [22, 0], [60, 60], [40, 130], [-40, 130], [-60, 60], [-22, 0]], true, 4), '#8a4a2c', 6, () => traco(k, [[0, -110], [0, 120]], 4, '#5a2c18', false)) }) });
  for (const x of [-70, 74]) { traco(k, curva([[x, -4], [x + 6, -200], [x - 4, -470]], false), 13, TINTA, false); traco(k, curva([[x, -4], [x + 6, -200], [x - 4, -470]], false), 7, '#e8c890', false) }
  // o Marreta em cima, comendo
  com(k, 4, -500, 0, () => { for (const l of [-1, 1]) { pecaN(k, tubo([[l * 26, -6], [l * 48, 26], [l * 50, 104]], [24, 22, 15]), '#3d5b98', 5); pecaN(k, curva([[l * 50 - 17, 92], [l * 50 + 15, 92], [l * 50 + 20, 120], [l * 50 - 20, 120]], true, 4), '#43365c', 5) } }) });
const Q7 = { q: [2060, 3430, 1140, 1100], base: 0.84,
  fundo(k, w, h) { const c = ['#ffcf6a', '#ffb35a', '#ff9360', '#f0766a']; c.forEach((x, i) => { k.fillStyle = x; k.fillRect(-60, -60 + i * 190, w + 120, 800) }); raios(k, 860, 520, 18, 900, '#ffe08a', 130); forma(k, elipse(860, 520, 118), '#fff0b0', 8); nuvem(k, 250, 420, 1.3, '#ffe6c0'); nuvem(k, 1060, 250, 1, '#ffe6c0');
    for (const [x, y, w1, h1, cor] of [[-60, 420, 190, 420, '#7a4a7c'], [120, 520, 150, 360, '#8a5688'], [980, 470, 220, 320, '#8a5688'], [880, 560, 120, 200, '#7a4a7c']]) { forma(k, ret(x, y, w1, h1), cor, 7); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) forma(k, ret(x + 24 + j * 62, y + 34 + i * 82, 34, 42), (i + j) % 3 ? '#5a3462' : '#ffd23f', 4) }
    const r = [[-70, 1010], [w + 70, 700], [w + 70, h + 70], [-70, h + 70]]; forma(k, r, '#6a5a78', 9); dentro(k, r, () => { for (let i = 0; i < 6; i++) traco(k, [[-60 + i * 230, 1090 - i * 58], [60 + i * 230, 1062 - i * 58]], 11, '#ffd23f', false); hachura(k, -70, 960, w, 160, 26, 3) }); traco(k, [[1040, 730], [1040, 210]], 20); traco(k, [[1040, 730], [1040, 210]], 9, '#8a5a38', false); for (const y of [250, 300]) { traco(k, [[970, y], [1110, y - 8]], 12); traco(k, curva([[-70, y - 90], [500, y - 40], [1040, y - 4]], false), 4, TINTA, false) }
    // a moto e o bone, largados
    com(k, 215, 930, -.24, () => { for (const x of [-120, 120]) { forma(k, elipse(x, 0, 56), '#2a2136', 9); forma(k, elipse(x, 0, 30), '#cfd6d8', 6); forma(k, elipse(x, 0, 9), '#d8323c', 4) } pecaN(k, curva([[-150, -58], [-60, -84], [0, -56], [60, -70], [88, -140], [116, -132], [100, -40], [40, -12], [-60, -12]], true, 5), '#d8323c', 8); pecaN(k, curva([[-90, -104], [10, -96], [14, -76], [-84, -78]], true, 4), '#2a2136', 6); traco(k, [[92, -136], [74, -186], [40, -196]], 14); traco(k, [[92, -136], [74, -186], [40, -196]], 6, '#cfd6d8', false); forma(k, elipse(118, -120, 19), '#ffe08a', 6); pecaN(k, ret(-196, -212, 128, 112), '#ffc93a', 8, () => { letra(k, 'PIZZA', -132, -132, 40, 112, '#d8323c', 'Marcador'); traco(k, [[-196, -182], [-68, -182]], 5, TINTA, false) }); com(k, 42, -212, .4, () => { pecaN(k, curva([[-36, 0], [-34, -30], [0, -46], [34, -30], [36, 0]], true, 4), '#e23a3f', 6, () => forma(k, elipse(0, -18, 17, 20), '#ffc93a', 0)); pecaN(k, curva([[-40, -4], [40, -4], [66, 10], [0, 4]], true, 4), '#b0222c', 5) }) }) },
  meio(g, { f, t, n }) { const passo = (n >> 2) % 4, q = [[[-46, 0], [30, 0]], [[-20, 0], [10, -22]], [[14, 0], [-40, 0]], [[0, -22], [-14, 0]]][passo], x = 560 + Math.min(1, t * 0 + (f * 4 + t) / 9) * 90, y = 965 - (x - 560) * .28 + (passo % 2 ? -6 : 0), E = 1.75;
    // os outros tres na frente, de maos livres
    for (const [m, dx, s] of [['guitarra', 1070, .72], ['voz', 965, .75], ['baixo', 860, .78]]) musico(g, m, dx, 770 + (1010 - dx) * .25, s, { b: t * 1.6, animo: 'normal', costas: true, parado: false });
    com(g, x + 24, y - 168, -.1 + (passo % 2 ? .025 : -.01), () => { cola(g, pilha('')); com(g, 4, -500, 0, () => { const p = pose('normal', passo, 1), c = guarda('gordo/' + passo % 2, [360, 460, 180, 300], 1.5, k => { com(k, 0, 0, 0, () => CORPOS.bateria(k, p)); const s = passo % 2; pecaN(k, tubo([[-54, -108], [-84, -62], [-40, s ? -120 : -104]], [20, 19, 11]), PELE.bateria, 5); fatia(k, -26, s ? -132 : -114, .9, .9); maoN(k, -40, s ? -120 : -104, PELE.bateria, .3); pecaN(k, tubo([[54, -108], [92, -78], [104, -150]], [20, 19, 11]), PELE.bateria, 5); traco(k, [[98, -128], [124, -218]], 11, TINTA, false); traco(k, [[98, -128], [124, -218]], 5, '#efc98a', false); maoN(k, 104, -150, PELE.bateria, 2) }); cola(g, c) }, .92) }, .86);
    roda(g, 'carrega' + passo, x, y, E, { roupa: 'pizza', bone: false, olho: passo % 2 ? 'fecha' : 'arregala', boca: 'forca', inc: .34, cab: -.16, abaixa: 26, e: [-54, -128, 1], d: [66, -140, -1], pes: q });
    for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; poe(g, guarda('suor/', [40, 50, 20, 30], 1.6, k => forma(k, curva([[0, -22], [11, 2], [0, 13], [-11, 2]], true, 4), '#a9e4ff', 5)), x + 60 - u * 120 - i * 14, y - 330 - Math.sin(u * 3.1) * 60 + i * 12, 1, -u) } },
  passos: [
    { s: 3.4, falas: [{ tipo: 'caixa', x: 500, y: 86, w: 860, t: 'Na segunda larguei uma carreira promissora.' }], som: s => { s.ambiente('manha', .6, .5); for (let i = 0; i < 9; i++) { s.toque('passo', .5, .2 + i * .67); if (i % 3 === 1) s.toque('range', .16, .2 + i * .67) } } },
    { s: 3.6, falas: [{ tipo: 'caixa', x: 640, y: 1010, w: 860, t: 'Melhor merda que eu já fiz na vida.' }], som: s => { s.toque('pop', .25); s.comeca({ guitarra: .35, baixo: .45, bateria: .4, canto: .25 }, 1200); s.abafa(9000, 3) } }] };
export default nome => ({ pagina: [3200, 4530], quadros: [Q1, Q2, ...TIRAS, Q4, Q5, Q6, Q7] });
