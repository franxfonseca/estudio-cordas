// Ferramentas do palco: peca com sombra e penas de nanquim, membros, desenhos guardados
import { TINTA, ale, semente, curva, traco, forma, dentro } from './traco.mjs';
export const QUADRIL = -178, quadril = () => QUADRIL;
export const tom = (h, f) => { const n = parseInt(h.slice(1), 16), q = x => Math.max(0, Math.min(255, Math.round(f < 0 ? x * (1 + f) : x + (255 - x) * f))); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(x => q(x).toString(16).padStart(2, '0')).join('') };
export const sombraDe = (h, f = .52) => { const a = parseInt(h.slice(1), 16), b = 0x2a1446, m = s => Math.round((a >> s & 255) * (1 - f) + (b >> s & 255) * f); return '#' + [16, 8, 0].map(s => m(s).toString(16).padStart(2, '0')).join('') };
// forma do traco nanquim: lado direito e de baixo na sombra, com penas entrando na luz e contorno mais grosso ali
export function pecaN(k, p, cor, L = 5, extra) {
  let area = 0, per = 0; const n = p.length; for (let i = 0; i < n; i++) { const [a, b] = p[i], [c, d] = p[(i + 1) % n]; area += a * d - c * b; per += Math.hypot(c - a, d - b) }
  const gira = area > 0 ? 1 : -1, grosso = Math.abs(area) / (per || 1), off = Math.max(2, Math.min(15, grosso * .5)); forma(k, p, sombraDe(cor), 0);
  dentro(k, p, () => { forma(k, p.map(([x, y]) => [x - off, y - off * .55]), cor, 0); extra?.();
    if (grosso > 3) { let falta = 0; k.fillStyle = TINTA; for (let i = 0; i < n; i++) { const [a, b] = p[i], [c, d] = p[(i + 1) % n], l = Math.hypot(c - a, d - b); if (!l) continue; const nx = (d - b) / l * gira, ny = -(c - a) / l * gira, luz = nx * .87 + ny * .49; for (falta -= l; falta < 0; falta += 5.2 * ale(.75, 1.3)) { if (luz < .3) continue; const u = Math.min(1, Math.max(0, 1 + falta / l)), x = a + (c - a) * u, y = b + (d - b) * u, q = off * 1.75 * luz * ale(.55, 1.15), e = 1.25; k.beginPath(); k.moveTo(x - ny * -e, y - nx * e); k.lineTo(x - nx * q, y - ny * q - q * .12); k.lineTo(x + ny * -e, y + nx * e); k.fill() } } } });
  if (!L) return; traco(k, p, L * .92); // reforco do lado da sombra
  let t = []; const fim = () => { if (t.length > 2) traco(k, t, L * 1.45, TINTA, false); t = [] }; for (let i = 0; i <= n; i++) { const [a, b] = p[i % n], [c, d] = p[(i + 1) % n], l = Math.hypot(c - a, d - b) || 1; ((d - b) * .87 - (c - a) * .49) * gira / l > .35 ? t.push([a, b]) : (t.length && t.push([a, b]), fim()) } fim() }
export const peca = pecaN;
// membro: tubo que afina passando pelos pontos
export function tubo(pts, ls) { const q = curva(pts, false, 6), n = q.length - 1, a = [], b = []; q.forEach(([x, y], i) => { const [x0, y0] = q[Math.max(0, i - 1)], [x1, y1] = q[Math.min(n, i + 1)], h = Math.hypot(x1 - x0, y1 - y0) || 1, u = i / n * (ls.length - 1), j = Math.min(ls.length - 2, Math.floor(u)), l = ls[j] + (ls[j + 1] - ls[j]) * (u - j); a.push([x - (y1 - y0) / h * l, y + (x1 - x0) / h * l]); b.unshift([x + (y1 - y0) / h * l, y - (x1 - x0) / h * l]) }); return [...a, ...b] }
// onde fica o cotovelo ou o joelho entre dois pontos
export function dobra([ax, ay], [bx, by], l1, l2, s) { const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy) || 1, (l1 + l2) * .995), u = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - u * u)), m = Math.hypot(dx, dy) || 1; return [ax + dx / m * u - dy / m * h * s, ay + dy / m * u + dx / m * h * s] }
export const com = (k, x, y, a, f, sx = 1, sy = sx) => { k.save(); k.translate(x, y); k.rotate(a); k.scale(sx, sy); f(k); k.restore() };
export function maoN(k, x, y, cor, a = 0) { com(k, x, y, a, () => { pecaN(k, curva([[-13, -8], [2, -12], [13, -8], [15, 4], [8, 12], [-8, 11], [-15, 2]], true, 4), cor, 3.8); for (const d of [-5, 0, 5]) { traco(k, [[3, d], [14, d - 1]], 2.6, TINTA, false) } traco(k, curva([[-10, -7], [-1, -4], [6, -9]], false), 2.8, TINTA, false) }) }
export const mao = maoN;
export const noTronco = (k, p, f) => com(k, p.lado * p.inc * 60, QUADRIL + p.abaixa, p.inc, f), naCabeca = (k, p, f) => com(k, 0, -126 + Math.max(0, p.cab) * 9, p.lado * p.cab * .1, f);
const semNome = s => [...s].reduce((a, x) => (a * 31 + x.charCodeAt(0)) % 99991, 7) + 1;
let E = 1, base = 1, guardados = new Map(); const fator = {};
// varias prateleiras de desenhos, cada uma no seu tamanho: os quadrinhos tem uma por quadro. b: em que escala a banda aparece ali, r: pontos da tela por unidade
export const prateleira = (r, b, mapa = new Map()) => { base = b; E = r * b; return guardados = mapa };
export const guardadoEm = (id, caixa, esc, f) => guardado(id, caixa, f, esc / base);
// q: quanto cada tipo de desenho precisa ser maior que o normal (quem esta perto da camera)
export const limpa = (e, q = {}) => { E = e; guardados.clear(); for (const k in fator) delete fator[k]; Object.assign(fator, q) }, quantos = () => guardados.size;
// o publico de todas as cameras juntas nao cabe na memoria: passou do limite de pontos, sai o que esta ha mais tempo sem uso
let maximo = Infinity, pontos = 0; export const limite = n => { maximo = n; pontos = 0 };
const novaTela = (w, h) => { if (typeof document === 'undefined') return new OffscreenCanvas(w, h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c };
// desenho guardado: w x h em volta da origem (ox, oy)
export function guardado(id, [w, h, ox, oy], f, q) { let s = guardados.get(id); if (!s) { const tipo = id.split('/')[0], e = E * (q || fator[tipo] || 1), cv = novaTela(Math.ceil(w * e), Math.ceil(h * e)), k = cv.getContext('2d', maximo < Infinity ? { willReadFrequently: true } : undefined); k.scale(e, e); k.translate(ox, oy); const antes = semente(semNome(tipo)); f(k); semente(antes); s = { cv, w, h, ox, oy }; guardados.set(id, s);
    if (maximo < Infinity) { pontos += cv.width * cv.height; for (const [i, x] of guardados) { if (pontos <= maximo || x === s) break; guardados.delete(i); pontos -= x.cv.width * x.cv.height } } } else if (maximo < Infinity) { guardados.delete(id); guardados.set(id, s) } return s }
export const cola = (k, s, x = 0, y = 0) => k.drawImage(s.cv, x - s.ox, y - s.oy, s.w, s.h);
// ---------- poses da banda ----------
// animo: normal, festa (x4) ou triste (errando). passo 0 = bateu no tempo, 1 = voltando, 2 = em cima, 3 = preparando. lado = -1 ou 1
const POSES = {
  normal: { abaixa: [13, 5, 0, 5], cab: [1, .35, -.25, .15], inc: [.075, .045, .02, .04] },
  festa: { abaixa: [28, 9, -3, 12], cab: [1.9, .5, -.8, -.2], inc: [.15, .08, .03, .08] },
  triste: { abaixa: [8, 8, 11, 11], cab: [1.5, 1.5, 1.7, 1.7], inc: [.05, .05, .06, .06] },
};
export const pose = (animo, passo, lado) => { const p = POSES[animo]; return { animo, passo, lado, abaixa: p.abaixa[passo], cab: p.cab[passo], inc: p.inc[passo] * lado } };
