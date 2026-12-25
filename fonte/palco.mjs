// A banda tocando atras da pista, como quadrinho com movimento: o traco e firme (cada pose e desenhada uma vez so e guardada)
// e o que se mexe e o musico e o publico, trocando de pose no tempo da musica. Cada lugar tem uma camera por musica. Gera app/palco.js: npm run cena
import { semente, elipse, forma } from './traco.mjs';
import { com, cola, guardado, limpa, quantos, noTronco, naCabeca } from './ferramentas.mjs';
import { CORPOS, bocaVoz } from './nanquim.mjs';
import { COSTAS } from './costas.mjs';
import { CORPO, MEIO, INCL, guitarra, baixoV, palheta, escala, kit, hastes, prato, bracoB, estalo, daNome } from './instrumentos.mjs';
import { FASES, figura } from './gente.mjs';
import { camera } from './plano.mjs';
import { Casa } from './lugares/comum.mjs';
import { LUGARES } from './lugares/todos.mjs';
import quarto from './lugares/quarto.mjs';
import { solo } from './solo.mjs';
CORPOS.solo = solo;
const lugar = k => k === 'quarto' ? quarto : LUGARES[k]; // o quarto e do treino: um musico so, com guitarra ou baixo
const ALT = 960, BANDA = { bateria: [0, 116, -170], voz: [-400, 0, 80], guitarra: [-650, 0, 60], baixo: [445, 0, 65] };
let c, g, E = 1, larg = 1920, S = null, qual = '', ultimo = '', fila = [], inteiro = true;

// ---------- poses ----------
// animo: normal, festa (x4) ou triste (errando). passo 0 = bateu no tempo, 1 = voltando, 2 = em cima, 3 = preparando. lado = -1 ou 1
const POSES = {
  normal: { abaixa: [13, 5, 0, 5], cab: [1, .35, -.25, .15], inc: [.075, .045, .02, .04] },
  festa: { abaixa: [28, 9, -3, 12], cab: [1.9, .5, -.8, -.2], inc: [.15, .08, .03, .08] },
  triste: { abaixa: [8, 8, 11, 11], cab: [1.5, 1.5, 1.7, 1.7], inc: [.05, .05, .06, .06] },
};
const poseSolo = (animo, passo, lado) => { const p = pose(animo, passo, lado); return { ...p, abaixa: p.abaixa * .2, inc: p.inc * .8 } }; // sentado, quase nao sobe nem desce
const pose = (animo, passo, lado) => { const p = POSES[animo]; return { animo, passo, lado, abaixa: p.abaixa[passo], cab: p.cab[passo], inc: p.inc[passo] * lado } };
const corpo = (q, p, costas) => guardado(`${q}/${p.animo}${p.passo}${p.lado}${costas ? 'c' : ''}`, q === 'bateria' ? [300, 420, 150, 290] : CORPO, k => (costas ? COSTAS : CORPOS)[q](k, p));
const boca = n => guardado('boca/' + n, [60, 50, 30, 25], k => bocaVoz(k, n));
const instrumento = q => guardado('instrumento/' + q, [440, 330, 180, 210], k => com(k, ...MEIO[q], INCL[q], () => (q === 'guitarra' ? guitarra : baixoV)(k)));

// ---------- montar a cena: lugar k, musica i ----------
export const quantasCenas = k => lugar(k).cams.length;
export function monta(canvas, k, i, titulo, inst = 'guitarra') { const h = Math.max(200, canvas.clientHeight || innerHeight), e = h / ALT * Math.min(1.5, devicePixelRatio || 1); c = canvas; g = c.getContext('2d'); const nome = titulo.map(x => x.toUpperCase()); daNome(nome);
  const L = lugar(k), n = i % L.cams.length, w = Math.round((canvas.clientWidth || innerWidth) * Math.round(ALT * e) / h), id = [k, n, w, Math.round(ALT * e)].join(); ultimo = ''; inteiro = true; c.height = Math.round(ALT * e); c.width = w; if (id === qual) { const m = S.banda.find(m => m.q === 'solo'); if (m && m.inst !== inst) { m.inst = inst; fila.push(...tudo([m])) } return } qual = id; E = e; larg = c.width / E;
  const V = L.cams[n], cam = camera(V, larg / 2, Math.max(.72, Math.min(1.25, larg / 1920))), casa = new Casa(cam, larg, ALT, n, nome), onde = L.solo ? { solo: L.solo } : { ...BANDA, ...L.banda, ...V.banda };
  const banda = Object.entries(onde).filter(([, p]) => p && cam.fundo(p) > 60).map(([q, p]) => { const pe = cam.em(p), alto = cam.em([p[0], p[1] + 370, p[2]]), meio = cam.em([p[0], p[1] + 185, p[2]]), dx = V.de[0] - p[0], dz = V.de[2] - p[2], costas = dz < 0, cos = Math.abs(dz) / (Math.hypot(dx, dz) || 1); return { q, inst, x: pe[0], y: pe[1], s: meio[2], sx: meio[2] * (.8 + .2 * cos), sy: Math.hypot(alto[0] - pe[0], alto[1] - pe[1]) / 370, a: Math.atan2(alto[0] - pe[0], pe[1] - alto[1]), sombra: .1 + .5 * Math.max(0, (V.de[1] - p[1]) / (cam.fundo(p) || 1)), costas, d: cam.fundo(p) } }).sort((a, b) => b.d - a.d);
  const fator = {}; for (const m of banda) { const s = Math.max(.5, Math.min(1.9, m.s * 1.05)); for (const t of m.q === 'bateria' ? ['bateria', 'kit', 'hastes', 'prato', 'bracoB', 'estalo'] : m.q === 'solo' ? ['solo', ...['guitarra', 'baixo'].flatMap(q => ['palheta' + q + 'solo', 'escala' + q + 'solo'])] : [m.q, 'palheta' + m.q, 'escala' + m.q]) fator[t] = s; fator.instrumento = Math.max(fator.instrumento || 0, s); if (m.q === 'voz') fator.boca = s } limpa(E, fator);
  const tela = () => { const v = document.createElement('canvas'); v.width = c.width; v.height = c.height; const q = v.getContext('2d'); q.setTransform(E, 0, 0, E, 0, 0); return v }, base = tela(), K = base.getContext('2d');
  S = { banda, base, fundos: {}, frentes: {}, corte: V.corte || 700 }; const s = S, limite = V.limite ?? Math.min(...banda.map(m => m.d));
  // o cenario parado; depois, para cada momento do publico, uma camada atras e outra na frente da banda
  fila = [() => { casa.g = K; semente(3 + n); L.desenha(casa, n) }, () => { semente(31 + n); casa.gente = (L.gente?.(casa, n) || []).map(p => ({ y: 0, ...p, d: cam.fundo([p.x, p.y, p.z]) })).filter(p => p.d > (V.perto || 340)).filter(p => { if (p.d > limite) return true; const [x, y] = cam.em([p.x, p.y + 350, p.z]); return y > (V.teto ?? 360) - (V.bordas || 0) * Math.min(1, Math.abs(x / larg * 2 - 1)) ** 3 })
    // cada um olha para o palco: de costas quando a camera esta atras dele
    .map(p => ({ costas: -p.x * (V.de[0] - p.x) - p.z * (V.de[2] - p.z) < 0, ...p })) }];
  for (const f of FASES) fila.push(() => { const v = s.fundos[f] = tela(), q = v.getContext('2d'); q.drawImage(base, 0, 0, larg, ALT); povoa(q, casa, f, x => x.d > limite, L, V); L.clima?.(q, larg, n, casa) }, () => { const l = [...casa.itens, ...casa.gente]; if (l.some(x => (x.frente ?? x.d <= limite))) povoa((s.frentes[f] = tela()).getContext('2d'), casa, f, x => x.d <= limite, L, V) });
  fila.push(...tudo(banda)) }
let borra = null;
function povoa(q, casa, fase, quem, L, V) { const { cam } = casa, l = [...casa.itens, ...casa.gente].filter(x => x.f && x.frente !== undefined ? x.frente === !quem({ d: 1e9 }) : quem(x)).sort((a, b) => b.d - a.d), neblina = L.neblina || '40,24,72', escuro = V.silhueta ?? .5; let lote = [], faixa = -1;
  const pinta = () => { if (!lote.length) return; const a = faixa < 0 ? 0 : [.72, .52, .34, .16, 0, escuro][faixa]; let k = q; if (a) { if (!borra || borra.width !== c.width || borra.height !== c.height) { borra = document.createElement('canvas'); borra.width = c.width; borra.height = c.height } k = borra.getContext('2d'); k.setTransform(E, 0, 0, E, 0, 0); k.clearRect(0, 0, larg, ALT) }
    for (const p of lote) { const [x, y, s] = cam.em([p.x, p.y, p.z]), F = (fase === 'a' || fase === 'b') && p.par ? (fase === 'a' ? 'b' : 'a') : fase[0] === 'f' && p.par ? (fase === 'fa' ? 'fb' : 'fa') : fase; if (x < -200 * s || x > larg + 200 * s || y - 480 * s > ALT) continue; com(k, x, y, 0, () => cola(k, figura(p.v, p.costas, F, p.item, s)), s * (p.par ? 1 : -1) * (p.item === 'placa' && !p.par ? -1 : 1), s) }
    if (a) { k.globalCompositeOperation = 'source-atop'; k.fillStyle = `rgba(${faixa === 5 ? '16,8,30' : neblina},${a})`; k.fillRect(0, 0, larg, ALT); k.globalCompositeOperation = 'source-over'; q.drawImage(borra, 0, 0, larg, ALT) } lote = [] };
  for (const x of l) { if (x.f) { pinta(); faixa = -1; semente(77 + Math.round(x.d)); x.f(q, fase); continue } const s = cam.f / x.d, n = s < .15 ? 0 : s < .24 ? 1 : s < .38 ? 2 : s < .6 ? 3 : s > 1.02 && x.costas ? 5 : 4; if (n !== faixa) { pinta(); faixa = n } lote.push(x) } pinta() }
// tudo que a banda usa nesta cena, para desenhar durante o carregamento em vez de no meio da musica
function tudo(banda) { const l = [], de = Object.fromEntries(banda.map(m => [m.q, m.costas])); for (const a of ['normal', 'festa', 'triste']) for (const s of [0, 1, 2, 3]) for (const d of [-1, 1]) for (const m of banda) l.push(() => corpo(m.q, (m.q === 'solo' ? poseSolo : pose)(a, s, d), m.costas));
  const so = banda.find(m => m.q === 'solo'); if (so) for (let n = 0; n < 4; n++) l.push(() => { if (n < 3) palheta(so.inst, n, 'solo'); escala(so.inst, n, 'solo'); instrumento(so.inst) });
  for (const q of ['guitarra', 'baixo']) if (q in de) for (let n = 0; n < 4; n++) l.push(() => { if (n < 3) palheta(q, n); escala(q, n); if (de[q]) instrumento(q) }); if (de.voz === false) for (let n = 0; n < 4; n++) l.push(() => boca(n)); if ('bateria' in de) { for (const [d, o] of [[-1, 'h'], [1, 'c'], [1, 'p']]) for (const s of [0, 1, 2]) l.push(() => bracoB(d, o, s)); l.push(() => kit(de.bateria), hastes, () => estalo(34)) } return l }
// desenha um pouco por vez enquanto a musica carrega; devolve quantos faltam
export function adianta(ms = 8) { const t = performance.now(); while (fila.length && performance.now() - t < ms) fila.shift()(); return fila.length }
export const conta = quantos;

// ---------- tempo ----------
const ate = (l, t, f = x => x) => { let a = 0, b = l.length; while (a < b) { const m = a + b >> 1; f(l[m]) <= t ? a = m + 1 : b = m } return a - 1 };
function mexe(l, t) { const i = ate(l, t, n => n.t), n = l[i], v = l[i + 1], d = n ? t - n.t : 9, f = v ? v.t - t : 9, ida = i % 2 ? 0 : 2; return { mao: d < .11 ? ida : f < .1 ? (i % 2 ? 2 : 0) : 1, casa: Math.min(3, Math.floor((f < .15 ? v.f : n?.f ?? 3) / 4)) } }

// d: t (tempo da musica), tocando, batidas [[t, forte]], bat e voz (palco.json), gui e bai (notas), animo, erro ('guitarra' | 'baixo' | '')
export function quadro(d) {
  if (!c || !S) return false; const { t } = d, B = d.batidas || [], i = ate(B, t, b => b[0]), b0 = B[i]?.[0], b1 = B[i + 1]?.[0], toca = d.tocando && i >= 0 && b1 !== undefined, f = toca ? (t - b0) / (b1 - b0) : 0, passo = toca ? Math.min(3, Math.floor(f * 4)) : 2, lado = i % 2 ? 1 : -1, animo = d.animo || 'normal';
  const G = d.tocando ? mexe(d.gui || [], t) : { mao: 1, casa: 1 }, L = d.tocando ? mexe(d.bai || [], t) : { mao: 1, casa: 1 }, voz = d.tocando ? +(d.voz?.[Math.floor(t * 12)] ?? 0) : 0;
  const bat = d.tocando ? d.bat || [] : [], n = ate(bat, t, x => x[0]), ult = {}, vem = {}; for (let j = n; j >= 0 && t - bat[j][0] < .6; j--) ult[bat[j][1]] ??= t - bat[j][0]; for (let j = n + 1; j < bat.length && bat[j][0] - t < .22; j++) vem[bat[j][1]] ??= bat[j][0] - t;
  const br = q => (ult[q] ?? 9) < .09 ? 0 : (vem[q] ?? 9) < .07 ? 1 : (vem[q] ?? 9) < .2 ? 2 : 1, noPrato = (ult.p ?? 9) < .22 || (vem.p ?? 9) < .16, est = q => (ult[q] ?? 9) < .12 ? 1 : 0, bal = q => (ult[q] ?? 9) < .5 ? Math.round(3 * Math.exp(-ult[q] * 5)) * (Math.floor(ult[q] * 12) % 2 ? -1 : 1) : 0;
  const fase = animo === 'triste' ? 'triste' : !toca ? 'b' : animo === 'festa' ? (passo === 0 || passo === 3 ? 'fa' : 'fb') : passo === 0 || passo === 3 ? 'a' : 'b';
  const s = { fase, passo, lado, animo, G: [G.mao, G.casa], L: [L.mao, L.casa], voz, bh: br('h'), bc: br('c'), bp: br('p'), noPrato, eb: est('b'), ec: est('c'), ep: est('p'), vh: bal('h'), vp: bal('p'), erro: d.erro || '', so: S.banda[0].inst, W: c.width, ok: !!S.fundos[fase] }, chave = JSON.stringify(s); if (chave === ultimo) return false; ultimo = chave;
  const ps = (q, l = lado) => pose(d.erro === q ? 'triste' : animo, passo, l);
  // so a parte de cima se mexe; o chao de baixo e pintado uma vez
  g.setTransform(E, 0, 0, E, 0, 0); g.save(); if (!inteiro) { g.beginPath(); g.rect(0, 0, larg, S.corte); g.clip() } g.drawImage(S.fundos[fase] || S.base, 0, 0, larg, ALT);
  const bateria = m => { const v = () => { if (m.costas) cola(g, kit(true)); cola(g, hastes()); com(g, 132, -208, .16 + s.vp * .09, () => cola(g, prato('p', 48))); com(g, -100, -226, -.14, () => cola(g, prato('p', 48))); if (!m.costas) { com(g, 0, -88, 0, () => cola(g, corpo('bateria', ps('bateria')))); com(g, 0, s.eb ? 2 : 0, 0, () => cola(g, kit())) }
      com(g, -138, -130, s.vh * .06, () => { cola(g, prato('h', 36), 0, 5); cola(g, prato('h', 36), 0, -2) }); cola(g, bracoB(-1, 'h', s.bh)); cola(g, noPrato ? bracoB(1, 'p', s.bp) : bracoB(1, 'c', s.bc)); if (s.ep) cola(g, estalo(34), 132, -212); if (s.ec && animo === 'festa') cola(g, estalo(34), 56, -120); if (m.costas) com(g, 0, -92, 0, () => cola(g, corpo('bateria', ps('bateria'), true))) }; com(g, 0, 0, 0, v, m.costas ? -.87 : .87, .87) };
  const sozinho = m => { const p = poseSolo(d.erro === 'solo' ? 'triste' : animo, passo, lado), M = m.inst === 'baixo' ? L : G; cola(g, corpo('solo', p)); noTronco(g, p, () => { cola(g, instrumento(m.inst)); cola(g, escala(m.inst, M.casa, 'solo')); cola(g, palheta(m.inst, M.mao, 'solo')) }) };
  // na festa eles pulam, um de cada vez
  const pulo = animo === 'festa' && toca ? [0, -16, -26, -12][passo] : 0, musico = m => { const { q } = m, sobe = q === 'guitarra' && lado > 0 || q === 'baixo' && lado < 0 ? pulo : 0, v = (q === 'baixo' ? -1 : 1) * (m.costas ? -1 : 1), p = ps(q, v * lado); forma(g, elipse(0, 2, 62, 62 * m.sombra), 'rgba(12,6,18,.42)', 0);
    com(g, 0, sobe, 0, () => { const maos = () => noTronco(g, p, () => { cola(g, escala(q, (q === 'baixo' ? L : G).casa)); cola(g, palheta(q, (q === 'baixo' ? L : G).mao)) });
      if (q === 'voz') { cola(g, corpo(q, p, m.costas)); if (!m.costas) noTronco(g, p, () => naCabeca(g, { ...p, cab: p.cab * .55 }, () => cola(g, boca(voz), 0, -17))) } else if (m.costas) { noTronco(g, p, () => cola(g, instrumento(q))); maos(); cola(g, corpo(q, p, true)) } else { cola(g, corpo(q, p)); maos() } }, v, 1) };
  for (const m of S.banda) com(g, m.x, m.y, m.a, () => m.q === 'bateria' ? bateria(m) : m.q === 'solo' ? sozinho(m) : musico(m), m.sx, m.sy);
  if (S.frentes[fase]) g.drawImage(S.frentes[fase], 0, 0, larg, ALT);
  g.restore(); inteiro = false; return true }
// escurece as bordas: em cima fica o texto do jogo, embaixo comeca a pista. Fica numa camada parada, para nao refazer a cada pose
export function sombra(g, larg, ALT) { const a = g.createLinearGradient(0, 0, 0, ALT); a.addColorStop(0, 'rgba(0,0,0,.86)'); a.addColorStop(.08, 'rgba(0,0,0,.6)'); a.addColorStop(.19, 'rgba(0,0,0,.1)'); a.addColorStop(.5, 'rgba(0,0,0,.1)'); a.addColorStop(.8, 'rgba(0,0,0,.7)'); a.addColorStop(1, 'rgba(0,0,0,.94)'); const b = g.createLinearGradient(0, 0, larg, 0); b.addColorStop(0, 'rgba(0,0,0,.88)'); b.addColorStop(.12, 'rgba(0,0,0,.62)'); b.addColorStop(.2, 'rgba(0,0,0,0)'); b.addColorStop(.88, 'rgba(0,0,0,0)'); b.addColorStop(.95, 'rgba(0,0,0,.85)'); b.addColorStop(1, '#000'); for (const q of [a, b]) { g.fillStyle = q; g.fillRect(0, 0, larg, ALT) } }
