// Desenho a pincel em canvas: forma chapada, contorno de nanquim com espessura irregular e hachura na sombra.
export const TINTA = '#1b1022';
let s = 7;
export const semente = n => { const antes = s; s = n; return antes }; // devolve a anterior, para quem quiser voltar a ela
// semente tirada de um lugar do mundo: a mesma parede sai igual de qualquer camera
export const doLugar = (...v) => { let h = 17; for (const x of v) h = Math.imul(h ^ Math.round(x), 2654435761) + 1013904223 | 0; return Math.abs(h) % 2147483645 + 1 };
export const ale = (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + (b - a) * s / 2147483647 };
const lista = (f, n) => Array.from({ length: n }, (_, i) => f(i));
// caminhos: listas de pontos
export const ret = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const elipse = (x, y, rx, ry = rx, a = 0, b = Math.PI * 2, n = 28) => lista(i => { const t = a + (b - a) * i / (b - a > 6.2 ? n : n - 1); return [x + Math.cos(t) * rx, y + Math.sin(t) * ry] }, n);
export function curva(p, fecha = true, n = 7) { // passa uma curva por todos os pontos
  const L = p.length, g = i => fecha ? p[(i + L) % L] : p[Math.max(0, Math.min(L - 1, i))], r = [];
  for (let i = 0; i < (fecha ? L : L - 1); i++) for (let j = 0; j < n; j++) { const t = j / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; r.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))) }
  if (!fecha) r.push(p[L - 1]); return r }
const caminho = (k, p, fecha) => { k.beginPath(); p.forEach(([x, y], i) => i ? k.lineTo(x, y) : k.moveTo(x, y)); if (fecha) k.closePath() };
export function traco(k, p, esp = 5, cor = TINTA, fecha = true) {
  const q = fecha ? [...p, p[0]] : p, d = []; for (let i = 0; i < q.length - 1; i++) { const [a, b] = [q[i], q[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (esp * 3))); for (let j = 0; j < n; j++) d.push([a[0] + (b[0] - a[0]) * j / n + ale(-1, 1) * esp * .09, a[1] + (b[1] - a[1]) * j / n + ale(-1, 1) * esp * .09]) } d.push(q[q.length - 1]);
  const f = ale(0, 6), g = ale(.09, .2); k.strokeStyle = cor; k.lineCap = k.lineJoin = 'round';
  for (let i = 0; i < d.length - 1; i++) { const u = i / d.length, ponta = fecha ? 1 : Math.min(1, .3 + Math.min(u, 1 - u) * 7); k.lineWidth = esp * ponta * (.8 + .38 * Math.sin(f + i * g) + ale(-.08, .08)); k.beginPath(); k.moveTo(...d[i]); k.lineTo(...d[i + 1]); k.stroke() } }
export function forma(k, p, cor, esp = 5) { if (cor) { k.fillStyle = cor; caminho(k, p, true); k.fill() } if (esp) traco(k, p, esp) }
// pinta so dentro de uma forma
export function dentro(k, p, f) { k.save(); caminho(k, p, true); k.clip(); f(); k.restore() }
export function hachura(k, x, y, w, h, passo = 9, esp = 2.4, cor = TINTA, incl = 1) { for (let a = -h; a < w; a += passo * ale(.8, 1.2)) { const i = ale(0, .16), e = ale(.8, 1); traco(k, [[x + a + h * i * (incl > 0 ? 1 : 0) + (incl > 0 ? 0 : h * (1 - i)), y + h * i], [x + a + (incl > 0 ? h * e : h * (1 - e)), y + h * e]], esp, cor, false) } }
export function pinceladas(k, w, h, n, cores, comp, esp) { for (let i = 0; i < n; i++) { k.globalAlpha = ale(.25, .8); const x = ale(-comp / 2, w), y = ale(0, h); traco(k, curva([[x, y], [x + comp * .5, y + ale(-9, 9)], [x + comp * ale(.8, 1.2), y + ale(-9, 9)]], false, 4), ale(.5, 1.3) * esp, cores[Math.floor(ale(0, cores.length))], false) } k.globalAlpha = 1 }
export function letra(k, t, x, y, max, larg, cor = TINTA, fonte = 'Pincel', borda = 0, corB = TINTA) { let f = max; k.textAlign = 'center'; do { k.font = f + 'px ' + fonte; f -= 2 } while (k.measureText(t).width > larg && f > 8); if (borda) { k.lineJoin = 'round'; k.lineWidth = borda; k.strokeStyle = corB; k.strokeText(t, x, y) } k.fillStyle = cor; k.fillText(t, x, y); return f }
