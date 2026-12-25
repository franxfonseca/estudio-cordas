// A camera do palco. O mundo: x para a direita e z para a plateia (visto da plateia), y para cima, chao do palco em y = 0, uma pessoa tem ~370.
// Plano: um contexto de desenho que finge ser canvas 2D, mas cada ponto cai numa parede, chao ou caixa do mundo e e projetado. Assim a mesma arte serve para qualquer angulo.
const PERTO = 24;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], esc = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], vet = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], uni = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l) };
// de: onde esta; olha: para onde aponta; f: zoom; cy: altura da tela para onde ela aponta (a pista tampa a parte de baixo); tomba: inclina o quadro
export function camera({ de, olha, f = 900, cx = 0, cy = 230, tomba = 0 }, meio, aperta = 1) {
  const F = uni(sub(olha, de)), R0 = uni(vet(F, [0, 1, 0])), U0 = vet(R0, F), c = Math.cos(tomba), s = Math.sin(tomba), R = R0.map((x, i) => x * c + U0[i] * s), U = U0.map((x, i) => x * c - R0[i] * s), gira = v => [esc(v, R), esc(v, U), esc(v, F)], ve = p => gira(sub(p, de)), poe = ([X, Y, Z]) => [meio + (cx + f * X / Z) * aperta, cy - f * Y / Z, f / Z];
  return { de, F, f, gira, ve, poe, em: p => { const q = ve(p); q[2] = Math.max(PERTO, q[2]); return poe(q) }, fundo: p => esc(sub(p, de), F) } }
const corta = (A, B) => { const t = (PERTO - A[2]) / (B[2] - A[2]); return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, PERTO] };
export class Plano {
  constructor(k, cam, O, U, V, grossura = 1) { Object.assign(this, { k, cam, o: cam.ve(O), u: cam.gira(U), v: cam.gira(V), m: [1, 0, 0, 1, 0, 0], pilha: [], subs: [], grossura, lineWidth: 1 }) }
  p(x, y) { const m = this.m, a = m[0] * x + m[2] * y + m[4], b = m[1] * x + m[3] * y + m[5], { o, u, v } = this; return [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b] }
  save() { this.k.save(); this.pilha.push([[...this.m], this.lineWidth]) } restore() { this.k.restore(); [this.m, this.lineWidth] = this.pilha.pop() }
  transform(a, b, c, d, e, f) { const m = this.m; this.m = [m[0] * a + m[2] * b, m[1] * a + m[3] * b, m[0] * c + m[2] * d, m[1] * c + m[3] * d, m[0] * e + m[2] * f + m[4], m[1] * e + m[3] * f + m[5]] }
  translate(x, y) { this.transform(1, 0, 0, 1, x, y) } scale(x, y = x) { this.transform(x, 0, 0, y, 0, 0) } rotate(a) { const c = Math.cos(a), s = Math.sin(a); this.transform(c, s, -s, c, 0, 0) }
  beginPath() { this.subs = [] } moveTo(x, y) { this.subs.push([this.p(x, y)]) } lineTo(x, y) { this.subs.length ? this.subs.at(-1).push(this.p(x, y)) : this.moveTo(x, y) } closePath() { const s = this.subs.at(-1); if (s) s.push(s[0]) }
  rect(x, y, w, h) { this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath() }
  ellipse(x, y, rx, ry, g = 0, a = 0, b = 6.2832) { const n = 18, c = Math.cos(g), s = Math.sin(g); for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n, X = Math.cos(t) * rx, Y = Math.sin(t) * ry; this[i ? 'lineTo' : 'moveTo'](x + X * c - Y * s, y + X * s + Y * c) } }
  arc(x, y, r, a = 0, b = 6.2832) { this.ellipse(x, y, r, r, 0, a, Math.min(b, a + 6.2832)) }
  caminho() { const { k, cam } = this; k.beginPath(); for (const s of this.subs) { const q = []; for (let i = 0; i < s.length; i++) { const A = s[i], B = s[(i + 1) % s.length], a = A[2] >= PERTO, b = B[2] >= PERTO; if (a) q.push(A); if (a !== b) q.push(corta(A, B)) } q.forEach((P, i) => { const [x, y] = cam.poe(P); i ? k.lineTo(x, y) : k.moveTo(x, y) }); k.closePath() } }
  fill() { this.caminho(); this.k.fill() } clip() { this.caminho(); this.k.clip() } fillRect(x, y, w, h) { this.beginPath(); this.rect(x, y, w, h); this.fill() }
  stroke() { const { k, cam, m } = this, e = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) * this.grossura; for (const s of this.subs) for (let i = 0; i + 1 < s.length; i++) { let A = s[i], B = s[i + 1]; if (A[2] < PERTO && B[2] < PERTO) continue; if (A[2] < PERTO) A = corta(A, B); else if (B[2] < PERTO) B = corta(B, A); const [x, y, a] = cam.poe(A), [X, Y, b] = cam.poe(B); k.lineWidth = Math.max(.5, Math.min(26, this.lineWidth * e * ((a + b) / 2) ** .85)); k.beginPath(); k.moveTo(x, y); k.lineTo(X, Y); k.stroke() } }
  measureText(t) { return this.k.measureText(t) }
  letras(t, x, y, f) { const { k, cam } = this, L = k.measureText(t).width; let a = x - (this.textAlign === 'center' ? L / 2 : 0); for (const c of t) { const l = k.measureText(c).width, P = this.p(a + l / 2, y), X = this.p(a + l / 2 + 1, y), Y = this.p(a + l / 2, y + 1); a += l; if (P[2] < 60) continue; const p = cam.poe(P), q = cam.poe(X), r = cam.poe(Y); k.save(); k.transform(q[0] - p[0], q[1] - p[1], r[0] - p[0], r[1] - p[1], p[0], p[1]); k.textAlign = 'center'; f(k, c); k.restore() } }
  fillText(t, x, y) { this.letras(t, x, y, (k, c) => k.fillText(c, 0, 0)) } strokeText(t, x, y) { this.letras(t, x, y, (k, c) => { k.lineWidth = this.lineWidth; k.strokeText(c, 0, 0) }) }
}
for (const p of ['fillStyle', 'strokeStyle', 'lineCap', 'lineJoin', 'globalAlpha', 'font']) Object.defineProperty(Plano.prototype, p, { get() { return this.k[p] }, set(v) { this.k[p] = v } });
