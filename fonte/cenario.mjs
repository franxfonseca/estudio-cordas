// O lugar visto por uma camera: cenario, publico e efeitos, sem a banda. Roda fora da linha principal (ver palco.mjs), para nunca atrasar as notas.
// Duas encomendas: 'fixa' (uma camera parada, com o publico em cada momento) e 'viagem' (os quadros da camera indo de um angulo a outro)
import { semente } from './traco.mjs';
import { com, cola, limpa, limite as limiteDe } from './ferramentas.mjs';
import { FASES, figura } from './gente.mjs';
import { daNome } from './instrumentos.mjs';
import { camera } from './plano.mjs';
import { Casa } from './lugares/comum.mjs';
import { LUGARES } from './lugares/todos.mjs';
import quarto from './lugares/quarto.mjs';

export const ALT = 960, BANDA = { bateria: [0, 116, -170], voz: [-400, 0, 80], guitarra: [-650, 0, 60], baixo: [445, 0, 65] };
export const lugar = k => k === 'quarto' ? quarto : LUGARES[k]; // o quarto e do treino: um musico so, com guitarra ou baixo
export const olho = (V, larg) => camera(V, larg / 2, Math.max(.72, Math.min(1.25, larg / 1920)));
const posicoes = (L, V) => L.solo ? { solo: L.solo } : { ...BANDA, ...L.banda, ...V.banda };
// onde cada musico cai na tela, visto dessa camera; do mais longe para o mais perto
export function musicos(L, V, cam, inst) {
  return Object.entries(posicoes(L, V)).filter(([, p]) => p && cam.fundo(p) > 60).map(([q, p]) => {
    const pe = cam.em(p), alto = cam.em([p[0], p[1] + 370, p[2]]), meio = cam.em([p[0], p[1] + 185, p[2]]), dx = V.de[0] - p[0], dz = V.de[2] - p[2], cos = Math.abs(dz) / (Math.hypot(dx, dz) || 1);
    return { q, inst, x: pe[0], y: pe[1], s: meio[2], sx: meio[2] * (.8 + .2 * cos), sy: Math.hypot(alto[0] - pe[0], alto[1] - pe[1]) / 370, a: Math.atan2(alto[0] - pe[0], pe[1] - alto[1]), sombra: .1 + .5 * Math.max(0, (V.de[1] - p[1]) / (cam.fundo(p) || 1)), costas: dz < 0, d: cam.fundo(p) } }).sort((a, b) => b.d - a.d) }

// ---------- a camera viajando ----------
const PADRAO = { f: 900, cx: 0, cy: 230, tomba: 0, teto: 360, bordas: 0, perto: 340, silhueta: .5 }, entre = (a, b, u) => a + (b - a) * u, giro = (a, b) => { const d = b - a; return d > Math.PI ? d - 2 * Math.PI : d < -Math.PI ? d + 2 * Math.PI : d }, rumo = V => Math.atan2(V.de[2], V.de[0]);
// ela contorna o palco, nunca corta por dentro da banda. u de 0 (camera A) a 1 (camera B); sai e chega devagar
export function caminho(L, A, B, u) {
  const e = u * u * (3 - 2 * u), a = rumo(A), g = a + giro(a, rumo(B)) * e, r = entre(Math.hypot(A.de[0], A.de[2]), Math.hypot(B.de[0], B.de[2]), e) + (L.folga || 0) * Math.sin(e * Math.PI), pa = posicoes(L, A), pb = posicoes(L, B), V = {};
  for (const k in PADRAO) V[k] = entre(A[k] ?? PADRAO[k], B[k] ?? PADRAO[k], e);
  return { ...V, de: [Math.cos(g) * r, entre(A.de[1], B.de[1], e), Math.sin(g) * r], olha: A.olha.map((x, i) => entre(x, B.olha[i], e)), banda: Object.fromEntries(Object.keys(pa).map(q => [q, pa[q].map((x, i) => entre(x, pb[q][i], e))])) } }
// da para ir de uma a outra? Nao em cenario pintado chapado, nem dando a volta inteira no palco
export const daViagem = (L, a, b) => { const A = L.cams[a], B = L.cams[b], g = Math.abs(giro(rumo(A), rumo(B))); return a !== b && !A.parada && !B.parada && g < 2.3 };

// ---------- desenho ----------
const tela = (w, h, E) => { const v = new OffscreenCanvas(w, h), g = v.getContext('2d', { willReadFrequently: true }); g.setTransform(E, 0, 0, E, 0, 0); return g };
const borras = new Map(); const borraDe = (w, h) => { const k = w + 'x' + h; if (!borras.has(k)) { if (borras.size > 3) borras.clear(); borras.set(k, tela(w, h, 1)) } return borras.get(k) };
function monta(p, V, n, g, meio) {
  const L = lugar(p.k), cam = olho(V, p.larg), casa = new Casa(cam, p.larg, ALT, n, p.nome), limite = V.limite ?? Math.min(...musicos(L, V, cam).map(m => m.d)); casa.musica = p.musica; casa.meio = meio; // meio: [a, b, quanto] quando a camera esta viajando
  casa.g = g; semente(3); L.desenha(casa, n);
  semente(31); casa.gente = (L.gente?.(casa, n) || []).map(p => ({ y: 0, ...p, d: cam.fundo([p.x, p.y, p.z]) })).filter(p => p.d > (V.perto || 340)).filter(q => { if (q.d > limite) return true; const [x, y] = cam.em([q.x, q.y + 350, q.z]); return y > (V.teto ?? 360) - (V.bordas || 0) * Math.min(1, Math.abs(x / p.larg * 2 - 1)) ** 3 })
    // cada um olha para o palco: de costas quando a camera esta atras dele
    .map(p => ({ costas: -p.x * (V.de[0] - p.x) - p.z * (V.de[2] - p.z) < 0, ...p }));
  return { L, V, casa, limite } }
const naFrente = ({ casa, limite }) => [...casa.itens, ...casa.gente].some(x => x.frente ?? x.d <= limite);
function povoa(g, E, { L, V, casa, limite }, fase, frente) {
  const { cam, larg } = casa, W = g.canvas.width, H = g.canvas.height, neblina = L.neblina || '40,24,72', escuro = V.silhueta ?? .5; let lote = [], faixa = -1;
  const pinta = () => { if (!lote.length) return; const a = faixa < 0 ? 0 : [.72, .52, .34, .16, 0, escuro][faixa]; let k = g; if (a) { k = borraDe(W, H); k.setTransform(E, 0, 0, E, 0, 0); k.clearRect(0, 0, larg, ALT) }
    for (const p of lote) { const [x, y, s] = cam.em([p.x, p.y, p.z]), F = (fase === 'a' || fase === 'b') && p.par ? (fase === 'a' ? 'b' : 'a') : fase[0] === 'f' && p.par ? (fase === 'fa' ? 'fb' : 'fa') : fase; if (x < -200 * s || x > larg + 200 * s || y - 480 * s > ALT) continue; com(k, x, y, 0, () => cola(k, figura(p.v, p.costas, F, p.item, s)), s * (p.par ? 1 : -1) * (p.item === 'placa' && !p.par ? -1 : 1), s) }
    if (a) { k.globalCompositeOperation = 'source-atop'; k.fillStyle = `rgba(${faixa === 5 ? '16,8,30' : neblina},${a})`; k.fillRect(0, 0, larg, ALT); k.globalCompositeOperation = 'source-over'; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(k.canvas, 0, 0); g.restore() } lote = [] };
  for (const x of [...casa.itens, ...casa.gente].filter(x => (x.frente ?? x.d <= limite) === frente).sort((a, b) => b.d - a.d)) { if (x.f) { pinta(); faixa = -1; semente(x.s); x.f(g, fase); continue } const s = cam.f / x.d, n = s < .15 ? 0 : s < .24 ? 1 : s < .38 ? 2 : s < .6 ? 3 : s > 1.02 && x.costas ? 5 : 4; if (n !== faixa) { pinta(); faixa = n } lote.push(x) } pinta() }

// ---------- as encomendas: cada yield e uma pausa, para poder desistir no meio ----------
let tracosDe = '';
export function* faz(p) { const id = p.E + p.nome.join(); if (p.soMeu && tracosDe !== id) { tracosDe = id; limpa(p.E); limiteDe(45e6) } daNome(p.nome); yield* (p.tipo === 'fixa' ? fixa : viagem)(p) }
function* fixa(p) {
  const { E, w, h, n, larg } = p, V = lugar(p.k).cams[n], corte = Math.min(h, Math.ceil((V.corte || 830) * E)), base = tela(w, h, E), c = monta(p, V, n, base); yield;
  const r = { chao: null, pes: null, corte, fundos: {}, frentes: {} }, tem = naFrente(c);
  // de um momento para o outro so muda a parte de cima; o chao de baixo e um so
  for (const f of p.fases || FASES) { const g = tela(w, r.chao || corte === h ? corte : h, E); g.drawImage(base.canvas, 0, 0, larg, ALT); povoa(g, E, c, f, false); c.L.clima?.(g, larg, n, c.casa);
    if (g.canvas.height > corte) { const b = tela(w, h - corte, 1); b.drawImage(g.canvas, 0, -corte); r.chao = b.canvas.transferToImageBitmap(); const t = tela(w, corte, 1); t.drawImage(g.canvas, 0, 0); r.fundos[f] = t.canvas.transferToImageBitmap() } else r.fundos[f] = g.canvas.transferToImageBitmap(); yield;
    if (tem) { const baixo = r.chao && !r.pes, q = tela(w, baixo ? h : corte, E); povoa(q, E, c, f, true);
      if (baixo) { r.pes = tela(w, h - corte, 1); r.pes.drawImage(q.canvas, 0, -corte); r.pes = r.pes.canvas.transferToImageBitmap(); const t = tela(w, corte, 1); t.drawImage(q.canvas, 0, 0); r.frentes[f] = t.canvas.transferToImageBitmap() } else r.frentes[f] = q.canvas.transferToImageBitmap(); yield } }
  yield r }
function* viagem(p) {
  const L = lugar(p.k), A = L.cams[p.a], B = L.cams[p.b], N = p.fases.length, E = p.E * p.escala, w = Math.round(p.w * p.escala), h = Math.round(p.h * p.escala);
  for (let j = 0; j < N; j++) { const u = (j + 1) / (N + 1), V = caminho(L, A, B, u), n = u < .5 ? p.a : p.b, g = tela(w, h, E), c = monta(p, V, n, g, [p.a, p.b, u * u * (3 - 2 * u)]), F = p.fases[j]; yield;
    povoa(g, E, c, F, false); for (const [m, a] of [[p.a, 1 - u], [p.b, u]]) { g.globalAlpha = a; L.clima?.(g, p.larg, m, c.casa) } let frente = null; if (naFrente(c)) { const q = tela(w, h, E); povoa(q, E, c, F, true); frente = q.canvas.transferToImageBitmap() }
    yield { j, fundo: g.canvas.transferToImageBitmap(), frente } } }

// ---------- do lado de la: quem recebe as encomendas ----------
export function trabalha() {
  let ger = 0, fila = [], ocupado = false, letras = Promise.resolve();
  onmessage = async ({ data: d }) => {
    if (d.fontes) { letras = Promise.all(d.fontes.map(async ([nome, src]) => { try { const f = new FontFace(nome, src); await f.load(); self.fonts.add(f) } catch { } })); return }
    if (d.ger !== ger) { ger = d.ger; fila = [] } if (!d.tipo) return; fila.push({ ...d, soMeu: true }); if (ocupado) return; ocupado = true; await letras;
    while (fila.length) { const p = fila.shift(); try { for (const r of faz(p)) { if (p.ger !== ger) break; if (r) postMessage({ id: p.id, ger, r }, [r.chao, r.pes, r.fundo, r.frente, ...Object.values(r.fundos || {}), ...Object.values(r.frentes || {})].filter(Boolean)); await new Promise(s => setTimeout(s)) } } catch (e) { postMessage({ id: p.id, ger, erro: String(e?.stack || e) }) } }
    ocupado = false } }
