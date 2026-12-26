// A banda tocando atras da pista, como quadrinho com movimento: o traco e firme (cada pose e desenhada uma vez so e guardada)
// e o que se mexe e o musico, o publico e a camera. O lugar visto de cada camera e desenhado fora da linha principal (cenario.mjs);
// aqui so se cola o que ja esta pronto, com a banda no meio. Quem escolhe a camera e o diretor (diretor.mjs). Gera app/palco.js: npm run cena
import { elipse, forma } from './traco.mjs';
import { com, cola, guardado, limpa, quantos, noTronco, naCabeca, pose } from './ferramentas.mjs';
import { CORPOS, bocaVoz } from './nanquim.mjs';
import { COSTAS } from './costas.mjs';
import { CORPO, MEIO, INCL, guitarra, baixoV, palheta, escala, kit, hastes, prato, bracoB, estalo, daNome } from './instrumentos.mjs';
import { ALT, lugar, olho, musicos, caminho, daViagem, faz, trabalha } from './cenario.mjs';
import { Diretor, QPS } from './diretor.mjs';
import { solo } from './solo.mjs';
CORPOS.solo = solo;
let c, g, E = 1, larg = 1920, S = null, qual = '', ultimo = '', fila = [], tracos = '', zoomDe = '';
if (typeof document === 'undefined') trabalha(); // este mesmo arquivo, aberto pelo ajudante

// ---------- poses ----------
const poseSolo = (animo, passo, lado) => { const p = pose(animo, passo, lado); return { ...p, abaixa: p.abaixa * .2, inc: p.inc * .8 } }; // sentado, quase nao sobe nem desce
const corpo = (q, p, costas) => guardado(`${q}/${p.animo}${p.passo}${p.lado}${costas ? 'c' : ''}`, q === 'bateria' ? [300, 420, 150, 290] : CORPO, k => (costas ? COSTAS : CORPOS)[q](k, p));
const boca = n => guardado('boca/' + n, [60, 50, 30, 25], k => bocaVoz(k, n));
const instrumento = q => guardado('instrumento/' + q, [440, 330, 180, 210], k => com(k, ...MEIO[q], INCL[q], () => (q === 'guitarra' ? guitarra : baixoV)(k)));

// ---------- o ajudante que desenha os lugares ----------
let ajudante, ger = 0, conta1 = 0; const espera = new Map();
function chama() { if (ajudante !== undefined) return ajudante; try {
    ajudante = new Worker(globalThis.PALCO_URL || '/palco.js'); const letras = [...document.styleSheets].flatMap(f => { try { return [...f.cssRules] } catch { return [] } }).filter(r => r instanceof CSSFontFaceRule).map(r => [r.style.getPropertyValue('font-family').replace(/["']/g, ''), r.style.getPropertyValue('src')]);
    ajudante.postMessage({ fontes: letras }); ajudante.onmessage = ({ data: d }) => { const e = d.ger === ger && espera.get(d.id); if (!e) { solta(d.r); return } if (d.erro) { console.warn('palco:', d.erro); return } e.f(d.r) };
    ajudante.onerror = e => { e.preventDefault?.(); console.warn('palco: sem ajudante', e.message); ajudante = null; if (S) S.diretor = null; for (const { p, f } of espera.values()) if (p.tipo === 'fixa' && p.n === S?.n) aqui(p, f) } } catch { ajudante = null } return ajudante }
// sem o ajudante, a camera da musica e desenhada aqui mesmo, durante o carregamento, e fica parada
function aqui(p, f) { const passos = faz(p), anda = () => { const r = passos.next(); if (r.value) f(r.value); if (!r.done) fila.push(anda) }; fila.push(anda) }
function encomenda(p, f) { const id = ++conta1, q = { ...p, id, ger, k: S.k, musica: S.musica, larg, E, w: c.width, h: c.height, nome: S.nome }; espera.set(id, { p: q, f }); chama() ? ajudante.postMessage(q) : p.tipo === 'fixa' && aqui(q, f) }
const solta = r => { if (r) for (const b of [r.chao, r.pes, r.fundo, r.frente, ...Object.values(r.fundos || {}), ...Object.values(r.frentes || {})]) b?.close?.() };

// ---------- montar: lugar k, musica i ----------
export const quantasCenas = k => lugar(k).cams.length;
export function monta(canvas, k, i, titulo, inst = 'guitarra') { const h = Math.max(200, canvas.clientHeight || innerHeight), e = h / ALT * Math.min(1.5, devicePixelRatio || 1); c = canvas; g = c.getContext('2d'); zoomDe = c.style.transform = ''; const nome = titulo.map(x => x.toUpperCase()); daNome(nome);
  const L = lugar(k), n = i % L.cams.length, w = Math.round((canvas.clientWidth || innerWidth) * Math.round(ALT * e) / h), id = [k, n, w, Math.round(ALT * e), nome].join(); ultimo = ''; c.height = Math.round(ALT * e); c.width = w; if (id === qual) { largaViagem(); const m = S.solo; if (m && m.inst !== inst) { m.inst = inst; fila.push(...tudo([m])) } S.diretor = dirige(L, k, n); pede(n); return }
  if (S) { for (const x of S.cenas.values()) solta(x.r); largaViagem() } qual = id; E = e; larg = c.width / E; ger++; espera.clear(); fila = []; chama()?.postMessage({ ger });
  S = { k, L, n, musica: n, nome, cenas: new Map(), viagem: null, inst }; S.diretor = dirige(L, k, n);
  // os tracos da banda servem para todas as cameras do lugar: no tamanho da que chega mais perto, de frente e de costas
  const cams = S.diretor ? L.cams : [L.cams[n]], vistos = cams.flatMap(V => musicos(L, V, olho(V, larg), inst)), banda = [...new Map(vistos.map(m => [m.q + m.costas, m])).values()]; S.solo = vistos.find(m => m.q === 'solo');
  const fator = {}; for (const m of vistos) { const s = Math.max(.5, Math.min(1.9, m.s * 1.05)); for (const t of m.q === 'bateria' ? ['bateria', 'kit', 'hastes', 'prato', 'bracoB', 'estalo'] : m.q === 'solo' ? ['solo', ...['guitarra', 'baixo'].flatMap(q => ['palheta' + q + 'solo', 'escala' + q + 'solo'])] : [m.q, 'palheta' + m.q, 'escala' + m.q]) fator[t] = Math.max(fator[t] || 0, s); fator.instrumento = Math.max(fator.instrumento || 0, s); if (m.q === 'voz') fator.boca = Math.max(fator.boca || 0, s) }
  const mesmos = [k, S.diretor ? 'todas' : n, E, larg, nome].join(); if (mesmos !== tracos) { tracos = mesmos; limpa(E, fator) }
  pede(n); fila.push(...tudo(banda)) }
// as cameras prontas: a do ar, a proxima e mais uma. O resto e refeito quando voltar a vez
function pede(n) { const C = S.cenas, tem = C.get(n); if (tem) { C.delete(n); C.set(n, tem); return } const V = S.L.cams[n], x = { n, r: null, banda: musicos(S.L, V, olho(V, larg), S.inst) }; if (S.solo) x.banda = x.banda.map(m => m.q === 'solo' ? S.solo : m); C.set(n, x); encomenda({ tipo: 'fixa', n }, r => { x.r = r; ultimo = '' });
  for (const [m, y] of C) { if (C.size <= 3) break; if (m === n || m === S.noAr || m === S.diretor?.trilho?.n) continue; solta(y.r); C.delete(m) } }
const largaViagem = () => { for (const q of S.viagem?.quadros || []) solta(q); S.viagem = null };
function pedeViagem(a, b, t) { largaViagem();
  // dura perto de 2,6 s e termina numa batida
  const B = S.batidas || [], i = Math.max(0, ate(B, t + .05, x => x[0])); let fim = t + 2.6, erro = 9; for (let j = i + 1; j < B.length && B[j][0] < t + 4; j++) if (Math.abs(B[j][0] - t - 2.6) < erro) { erro = Math.abs(B[j][0] - t - 2.6); fim = B[j][0] }
  const N = Math.max(18, Math.min(38, Math.round((fim - t) * QPS))), fases = Array.from({ length: N }, (_, j) => { const h = t + (j + .5) / QPS, m = ate(B, h, x => x[0]), p = B[m + 1] ? Math.floor((h - B[m][0]) / (B[m + 1][0] - B[m][0]) * 4) : 0, noTempo = p === 0 || p === 3; return S.festa ? noTempo ? 'fa' : 'fb' : noTempo ? 'a' : 'b' }), v = S.viagem = { a, b, N, quadros: [], bandas: [] };
  encomenda({ tipo: 'viagem', a, b, fases, escala: .7 }, r => { if (S.viagem === v) v.quadros[r.j] = r; else solta(r) }) }
// a viagem da abertura: sai da camera mais longe e chega na da musica, com a plateia animada
export function abertura(N) { if (!S?.diretor) return; const V = S.L.cams, b = S.musica, longe = a => Math.hypot(...V[a].de.map((x, i) => x - V[b].de[i])), a = V.map((_, i) => i).filter(i => daViagem(S.L, i, b)).sort((x, y) => longe(y) - longe(x))[0]; if (a === undefined) return; largaViagem(); N = Math.max(12, Math.min(38, N));
  const v = S.viagem = { a, b, N, quadros: [], bandas: [], abertura: true }; encomenda({ tipo: 'viagem', a, b, fases: Array.from({ length: N }, (_, j) => j % 8 < 4 ? 'fa' : 'fb'), escala: .7 }, r => { if (S.viagem === v) v.quadros[r.j] = r; else solta(r) }) }
function dirige(L, k, n) { if (k === 'quarto' || !chama()) return null; const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  return new Diretor({ cams: L.cams.length, inicio: n, calmo, viaja: (a, b) => daViagem(L, a, b), palco: { pede, pedeViagem, tem: n => !!S.cenas.get(n)?.r, temViagem: () => { const v = S.viagem; return v && !v.abertura && v.quadros.length === v.N ? v.N : 0 }, temAbertura: () => { const v = S.viagem; return v?.abertura && v.quadros.length === v.N ? v.N : 0 }, deOnde: () => S.viagem.a, chegou: largaViagem } }) }
// tudo que a banda usa nesta cena, para desenhar durante o carregamento em vez de no meio da musica
function tudo(banda) { const l = [], lados = q => banda.filter(m => m.q === q).map(m => m.costas); for (const a of ['normal', 'festa', 'triste']) for (const s of [0, 1, 2, 3]) for (const d of [-1, 1]) for (const m of banda) l.push(() => corpo(m.q, (m.q === 'solo' ? poseSolo : pose)(a, s, d), m.costas));
  const so = banda.find(m => m.q === 'solo'); if (so) for (let n = 0; n < 4; n++) l.push(() => { if (n < 3) palheta(so.inst, n, 'solo'); escala(so.inst, n, 'solo'); instrumento(so.inst) });
  for (const q of ['guitarra', 'baixo']) if (lados(q).length) for (let n = 0; n < 4; n++) l.push(() => { if (n < 3) palheta(q, n); escala(q, n); if (lados(q).includes(true)) instrumento(q) }); if (lados('voz').includes(false)) for (let n = 0; n < 4; n++) l.push(() => boca(n)); if (lados('bateria').length) { for (const [d, o] of [[-1, 'h'], [1, 'c'], [1, 'p']]) for (const s of [0, 1, 2]) l.push(() => bracoB(d, o, s)); l.push(...lados('bateria').map(v => () => kit(v)), hastes, () => estalo(34)) } return l }
// desenha um pouco por vez enquanto a musica carrega; devolve quanto falta (contando a primeira camera, que vem do ajudante)
export function adianta(ms = 8) { const t = performance.now(); while (fila.length && performance.now() - t < ms) fila.shift()(); return fila.length + (S && !S.cenas.get(S.n)?.r ? 1 : 0) }
export const conta = quantos, soEspera = () => !fila.length; // soEspera: nada a fazer aqui, so aguardar o ajudante
export const noAr = () => ({ n: S?.noAr, viagem: S?.viagemNoAr ?? null, prox: S?.diretor?.prox, ate: S?.diretor?.ate, prontas: S ? [...S.cenas.values()].filter(x => x.r).map(x => x.n) : [], quadros: S?.viagem?.quadros.length || 0, quantos: S?.viagem?.N });

// ---------- tempo ----------
const ate = (l, t, f = x => x) => { let a = 0, b = l.length; while (a < b) { const m = a + b >> 1; f(l[m]) <= t ? a = m + 1 : b = m } return a - 1 };
function mexe(l, t) { const i = ate(l, t, n => n.t), n = l[i], v = l[i + 1], d = n ? t - n.t : 9, f = v ? v.t - t : 9, ida = i % 2 ? 0 : 2; return { mao: d < .11 ? ida : f < .1 ? (i % 2 ? 2 : 0) : 1, casa: Math.min(3, Math.floor((f < .15 ? v.f : n?.f ?? 3) / 4)) } }

// d: t (tempo da musica), tocando, batidas [[t, forte]], secoes [{ nome, t }], bat e voz (palco.json), gui e bai (notas), animo, erro ('guitarra' | 'baixo' | '')
export function quadro(d) {
  if (!c || !S) return false; const { t } = d, B = d.batidas || [], i = ate(B, t, b => b[0]), b0 = B[i]?.[0], b1 = B[i + 1]?.[0], toca = d.tocando && i >= 0 && b1 !== undefined, f = toca ? (t - b0) / (b1 - b0) : 0, passo = toca ? Math.min(3, Math.floor(f * 4)) : 2, lado = i % 2 ? 1 : -1, animo = d.animo || 'normal';
  const G = d.tocando ? mexe(d.gui || [], t) : { mao: 1, casa: 1 }, L = d.tocando ? mexe(d.bai || [], t) : { mao: 1, casa: 1 }, voz = d.tocando ? +(d.voz?.[Math.floor(t * 12)] ?? 0) : 0;
  const bat = d.tocando ? d.bat || [] : [], n = ate(bat, t, x => x[0]), ult = {}, vem = {}; for (let j = n; j >= 0 && t - bat[j][0] < .6; j--) ult[bat[j][1]] ??= t - bat[j][0]; for (let j = n + 1; j < bat.length && bat[j][0] - t < .22; j++) vem[bat[j][1]] ??= bat[j][0] - t;
  const br = q => (ult[q] ?? 9) < .09 ? 0 : (vem[q] ?? 9) < .07 ? 1 : (vem[q] ?? 9) < .2 ? 2 : 1, noPrato = (ult.p ?? 9) < .22 || (vem.p ?? 9) < .16, est = q => (ult[q] ?? 9) < .12 ? 1 : 0, bal = q => (ult[q] ?? 9) < .5 ? Math.round(3 * Math.exp(-ult[q] * 5)) * (Math.floor(ult[q] * 12) % 2 ? -1 : 1) : 0;
  const fase = animo === 'triste' ? 'triste' : !toca ? 'b' : animo === 'festa' ? (passo === 0 || passo === 3 ? 'fa' : 'fb') : passo === 0 || passo === 3 ? 'a' : 'b';
  S.batidas = B; S.festa = animo === 'festa'; const D = S.diretor?.quadro(t, d) || { n: S.n, zoom: 1, x: .5 }; let onde = '', cena, banda;
  if (D.viagem !== undefined) { const v = S.viagem, j = D.viagem; cena = v.quadros[j]; if (!v.bandas[j]) { const V = caminho(S.L, S.L.cams[D.a], S.L.cams[D.b], (j + 1) / (D.N + 1)); v.bandas[j] = musicos(S.L, V, olho(V, larg), S.inst) } banda = v.bandas[j]; onde = 'v' + D.a + D.b + '/' + j; S.viagemNoAr = j }
  else { const x = S.cenas.get(D.n); if (!x?.r) return false; cena = x.r; banda = x.banda; S.noAr = D.n; S.viagemNoAr = null; onde = D.n + '' }
  // o zoom de leve estica o desenho pronto, sem pintar de novo
  const z = D.zoom > 1 ? `scale(${D.zoom.toFixed(4)})` : ''; if (z !== zoomDe) { zoomDe = z; c.style.transformOrigin = (D.x * 100).toFixed(1) + '% 26%'; c.style.transform = z }
  const s = { fase, passo, lado, animo, G: [G.mao, G.casa], L: [L.mao, L.casa], voz, bh: br('h'), bc: br('c'), bp: br('p'), noPrato, eb: est('b'), ec: est('c'), ep: est('p'), vh: bal('h'), vp: bal('p'), erro: d.erro || '', so: S.inst + (S.solo?.inst || ''), W: c.width, onde }, chave = JSON.stringify(s); if (chave === ultimo) return false; ultimo = chave;
  const ps = (q, l = lado) => pose(d.erro === q ? 'triste' : animo, passo, l);
  const inteiro = b => g.drawImage(b, 0, 0, larg, ALT), alto = (cena.corte || 0) / E;
  g.setTransform(E, 0, 0, E, 0, 0); g.save(); if (cena.fundo) inteiro(cena.fundo); else { if (cena.chao) g.drawImage(cena.chao, 0, alto, larg, cena.chao.height / E); g.drawImage(cena.fundos[fase], 0, 0, larg, alto) }
  const bateria = m => { const v = () => { if (m.costas) cola(g, kit(true)); cola(g, hastes()); com(g, 132, -208, .16 + s.vp * .09, () => cola(g, prato('p', 48))); com(g, -100, -226, -.14, () => cola(g, prato('p', 48))); if (!m.costas) { com(g, 0, -88, 0, () => cola(g, corpo('bateria', ps('bateria')))); com(g, 0, s.eb ? 2 : 0, 0, () => cola(g, kit())) }
      com(g, -138, -130, s.vh * .06, () => { cola(g, prato('h', 36), 0, 5); cola(g, prato('h', 36), 0, -2) }); cola(g, bracoB(-1, 'h', s.bh)); cola(g, noPrato ? bracoB(1, 'p', s.bp) : bracoB(1, 'c', s.bc)); if (s.ep) cola(g, estalo(34), 132, -212); if (s.ec && animo === 'festa') cola(g, estalo(34), 56, -120); if (m.costas) com(g, 0, -92, 0, () => cola(g, corpo('bateria', ps('bateria'), true))) }; com(g, 0, 0, 0, v, m.costas ? -.87 : .87, .87) };
  const sozinho = m => { const p = poseSolo(d.erro === 'solo' ? 'triste' : animo, passo, lado), M = m.inst === 'baixo' ? L : G; cola(g, corpo('solo', p)); noTronco(g, p, () => { cola(g, instrumento(m.inst)); cola(g, escala(m.inst, M.casa, 'solo')); cola(g, palheta(m.inst, M.mao, 'solo')) }) };
  // na festa eles pulam, um de cada vez
  const pulo = animo === 'festa' && toca ? [0, -16, -26, -12][passo] : 0, musico = m => { const { q } = m, sobe = q === 'guitarra' && lado > 0 || q === 'baixo' && lado < 0 ? pulo : 0, v = (q === 'baixo' ? -1 : 1) * (m.costas ? -1 : 1), p = ps(q, v * lado); forma(g, elipse(0, 2, 62, 62 * m.sombra), 'rgba(12,6,18,.42)', 0);
    com(g, 0, sobe, 0, () => { const maos = () => noTronco(g, p, () => { cola(g, escala(q, (q === 'baixo' ? L : G).casa)); cola(g, palheta(q, (q === 'baixo' ? L : G).mao)) });
      if (q === 'voz') { cola(g, corpo(q, p, m.costas)); if (!m.costas) noTronco(g, p, () => naCabeca(g, { ...p, cab: p.cab * .55 }, () => cola(g, boca(voz), 0, -17))) } else if (m.costas) { noTronco(g, p, () => cola(g, instrumento(q))); maos(); cola(g, corpo(q, p, true)) } else { cola(g, corpo(q, p)); maos() } }, v, 1) };
  for (const m of banda) com(g, m.x, m.y, m.a, () => m.q === 'bateria' ? bateria(m) : m.q === 'solo' ? sozinho(m) : musico(m), m.sx, m.sy);
  if (cena.frente) inteiro(cena.frente); else if (cena.frentes?.[fase]) g.drawImage(cena.frentes[fase], 0, 0, larg, alto);
  if (cena.pes) g.drawImage(cena.pes, 0, alto, larg, cena.pes.height / E);
  g.restore(); return true }
// escurece as bordas: em cima fica o texto do jogo, embaixo comeca a pista. Fica numa camada parada, para nao refazer a cada pose
export function sombra(g, larg, ALT) { const a = g.createLinearGradient(0, 0, 0, ALT); a.addColorStop(0, 'rgba(0,0,0,.86)'); a.addColorStop(.08, 'rgba(0,0,0,.6)'); a.addColorStop(.19, 'rgba(0,0,0,.1)'); a.addColorStop(.5, 'rgba(0,0,0,.1)'); a.addColorStop(.8, 'rgba(0,0,0,.7)'); a.addColorStop(1, 'rgba(0,0,0,.94)'); const b = g.createLinearGradient(0, 0, larg, 0); b.addColorStop(0, 'rgba(0,0,0,.88)'); b.addColorStop(.12, 'rgba(0,0,0,.62)'); b.addColorStop(.2, 'rgba(0,0,0,0)'); b.addColorStop(.88, 'rgba(0,0,0,0)'); b.addColorStop(.95, 'rgba(0,0,0,.85)'); b.addColorStop(1, '#000'); for (const q of [a, b]) { g.fillStyle = q; g.fillRect(0, 0, larg, ALT) } }
