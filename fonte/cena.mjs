// Camarim em 3D por tras dos menus. Tudo e desenhado aqui (texturas em canvas); nao baixa nada.
// Gera app/cena.js: npm run cena
import * as T from 'three';
const CORES = ['#3aa657', '#d9434a', '#dcbf2c', '#3f82dd', '#e88324', '#9558d6'];
let gl, cena, cam, mira = new T.Vector3(), alvoOlho = new T.Vector3(), voo = null, ativo = false, onde = 'titulo', espia = null, tocada = { i: -1, t: 0 }, mouse = [0, 0], suave = [0, 0], antes = 0, cartazes = [], cordas = [], neon, luzNeon, poeira, feixes = [], valvula, discos = [], telaTV, giros = [];
const semAnimar = matchMedia('(prefers-reduced-motion:reduce)');

// ---------- texturas ----------
let s = 7; const ale = (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + (b - a) * s / 2147483647 };
function tex(w, h, f, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4; return t }
const sujeira = (k, w, h, n, a) => { for (let i = 0; i < n; i++) { k.fillStyle = ale() < .5 ? `rgba(0,0,0,${ale(0, a)})` : `rgba(255,240,220,${ale(0, a * .5)})`; const r = ale(.5, 3); k.fillRect(ale(0, w), ale(0, h), r, r) } };
const tijolo = () => tex(512, 512, (k, w, h) => {
  k.fillStyle = '#1b1614'; k.fillRect(0, 0, w, h);
  for (let y = 0; y < 16; y++) for (let x = -1; x < 6; x++) { const v = ale(-10, 12); k.fillStyle = `rgb(${84 + v * 1.6},${50 + v},${40 + v})`; const px = x * 102.4 + (y % 2) * 51; k.fillRect(px + 3, y * 32 + 3, 96, 26); k.fillStyle = 'rgba(255,220,190,.07)'; k.fillRect(px + 3, y * 32 + 3, 96, 4) }
  sujeira(k, w, h, 5000, .22) }, 6, 1.6);
const chao = () => tex(512, 512, (k, w, h) => {
  for (let y = 0; y < 8; y++) { const v = ale(-8, 10); k.fillStyle = `rgb(${62 + v},${44 + v * .8},${32 + v * .6})`; k.fillRect(0, y * 64, w, 64); k.strokeStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 14; i++) { const a = y * 64 + ale(4, 60); k.beginPath(); k.moveTo(0, a); k.bezierCurveTo(170, a + ale(-6, 6), 340, a + ale(-6, 6), w, a); k.stroke() } k.fillStyle = '#0d0907'; k.fillRect(0, y * 64, w, 3); k.fillRect(ale(0, w), y * 64, 3, 64) }
  sujeira(k, w, h, 3000, .2) }, 7, 4);
const couro = () => tex(128, 128, (k, w, h) => { k.fillStyle = '#17161a'; k.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const v = ale(18, 46); k.fillStyle = `rgb(${v},${v},${v + 3})`; k.fillRect(ale(0, w), ale(0, h), 2, 2) } }, 3, 3);
const grade = () => tex(128, 128, (k, w, h) => { k.fillStyle = '#3a3226'; k.fillRect(0, 0, w, h); for (let y = 0; y < 128; y += 8) for (let x = 0; x < 128; x += 8) { k.fillStyle = (x + y) % 16 ? '#8c7a55' : '#5b4e37'; k.fillRect(x, y, 6, 6) } }, 4, 4);
const tapete = () => tex(512, 320, (k, w, h) => {
  k.fillStyle = '#4c1418'; k.fillRect(0, 0, w, h); for (const [m, c] of [[10, '#c79a4a'], [18, '#1c1a2e'], [44, '#c79a4a'], [50, '#6d1d22']]) { k.fillStyle = c; k.fillRect(m, m, w - 2 * m, h - 2 * m) }
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const x = 86 + i * 43, y = 82 + j * 52; k.fillStyle = (i + j) % 2 ? '#c79a4a' : '#1c1a2e'; k.beginPath(); k.moveTo(x, y - 20); k.lineTo(x + 15, y); k.lineTo(x, y + 20); k.lineTo(x - 15, y); k.fill(); k.fillStyle = '#6d1d22'; k.fillRect(x - 4, y - 4, 8, 8) } sujeira(k, w, h, 6000, .25) });
const caixa = () => tex(256, 256, (k, w, h) => { k.fillStyle = '#1d1f24'; k.fillRect(0, 0, w, h); sujeira(k, w, h, 900, .2); k.fillStyle = '#9b9ea5'; for (const p of [[0, 0, w, 14], [0, h - 14, w, 14], [0, 0, 14, h], [w - 14, 0, 14, h]]) k.fillRect(...p); k.fillStyle = '#54575e'; for (const x of [0, w - 38]) for (const y of [0, h - 38]) k.fillRect(x, y, 38, 38); k.fillStyle = '#c9ccd2'; for (const x of [19, w - 19]) for (const y of [19, h - 19]) { k.beginPath(); k.arc(x, y, 5, 0, 7); k.fill() } });
const brilho = (cor, forte = 1) => tex(128, 128, (k) => { const d = k.createRadialGradient(64, 64, 2, 64, 64, 64); d.addColorStop(0, cor); d.addColorStop(1, 'rgba(0,0,0,0)'); k.globalAlpha = forte; k.fillStyle = d; k.fillRect(0, 0, 128, 128) });

// Um cartaz de show por lugar, cada um com o seu desenho
const DESENHO = [
  (k, w, h, c) => { k.fillStyle = c; for (let i = 0; i < 7; i++) k.fillRect(60, 170 + i * 46, w - 120, 34); k.fillStyle = '#111'; k.fillRect(w / 2 - 44, 440, 88, 12) },                       // portao da garagem
  (k, w, h, c) => { k.fillStyle = c; k.beginPath(); k.arc(w / 2, 330, 150, 0, 7); k.fill(); k.fillStyle = '#111'; k.fillRect(w / 2 - 38, 270, 76, 200); k.fillRect(w / 2 - 15, 178, 30, 110); k.fillStyle = '#efe6d2'; k.fillRect(w / 2 - 38, 340, 76, 62) }, // garrafa
  (k, w, h, c) => { for (let i = 0; i < 5; i++) { k.fillStyle = i % 2 ? '#111' : c; k.beginPath(); k.moveTo(w / 2 - 12, 150); k.lineTo(w / 2 + 12, 150); const a = 30 + i * 92; k.lineTo(a + 88, 500); k.lineTo(a, 500); k.fill() } k.fillStyle = '#111'; k.beginPath(); k.arc(w / 2, 160, 34, 0, 7); k.fill() }, // refletor
  (k, w, h, c) => { k.fillStyle = c; for (let i = 0; i < 9; i++) for (const l of [0, 1]) { const x = l ? w - 40 - i * 26 : 40 + i * 26; k.globalAlpha = 1 - i * .07; k.beginPath(); k.moveTo(x, 140); k.quadraticCurveTo(x + (l ? -40 : 40), 320, l ? w - 40 - i * 9 : 40 + i * 9, 500); k.lineTo(l ? w - 40 : 40, 500); k.lineTo(l ? w - 40 : 40, 140); k.fill() } k.globalAlpha = 1 }, // cortina
  (k, w, h, c) => { k.lineWidth = 17; for (let i = 0; i < 7; i++) { k.strokeStyle = i % 2 ? '#111' : c; k.beginPath(); k.ellipse(w / 2, 330, 28 + i * 29, 18 + i * 24, 0, 0, 7); k.stroke() } },   // arena vista de cima
  (k, w, h, c) => { k.save(); k.translate(w / 2, 430); k.fillStyle = c; for (let i = 0; i < 15; i++) { k.rotate(0); k.save(); k.rotate(-Math.PI / 2 + (i - 7) * .215); k.beginPath(); k.moveTo(0, -5); k.lineTo(330, -26); k.lineTo(330, 26); k.lineTo(0, 5); k.fill(); k.restore() } k.fillStyle = '#111'; k.beginPath(); k.arc(0, 0, 96, Math.PI, 0); k.fill(); k.restore(); k.fillStyle = '#111'; k.fillRect(40, 430, w - 80, 74) }, // sol do festival
];
function pintaCartaz(c, i, d) {
  const k = c.getContext('2d'), w = c.width, h = c.height; s = 99 + i * 31; k.clearRect(0, 0, w, h);
  k.fillStyle = '#e8dcc2'; k.fillRect(0, 0, w, h); k.save(); k.beginPath(); k.rect(26, 130, w - 52, 384); k.clip(); DESENHO[i](k, w, h, CORES[i]); k.restore();
  k.fillStyle = '#111'; k.textAlign = 'center'; k.font = '34px Anton'; k.fillText('ESTÚDIO DE CORDAS', w / 2, 62); k.fillRect(26, 80, w - 52, 5);
  k.font = '22px Anton'; k.fillText('AO VIVO, ' + (i + 1) + 'ª PARADA DA TURNÊ', w / 2, 114);
  let t = 112; do { t -= 4; k.font = t + 'px Anton' } while (k.measureText(d.nome.toUpperCase()).width > w - 60); k.fillText(d.nome.toUpperCase(), w / 2, 545 + t * .72);
  k.font = '26px Anton'; k.fillText(d.linha, w / 2, h - 26); sujeira(k, w, h, 5000, .16);
  k.strokeStyle = 'rgba(60,40,20,.25)'; for (const y of [h / 3, h * 2 / 3]) { k.beginPath(); k.moveTo(0, y); k.lineTo(w, y + ale(-3, 3)); k.stroke() }
  if (!d.aberto) { k.fillStyle = 'rgba(12,10,12,.62)'; k.fillRect(0, 0, w, h); k.save(); k.translate(w / 2, h * .47); k.rotate(-.2); k.fillStyle = '#d8d2c4'; k.fillRect(-w, -46, 2 * w, 92); k.fillStyle = '#161616'; k.font = '62px Anton'; k.fillText('TRANCADO', 0, 24); k.restore() }
}
export function lugares(dados) { dados.forEach((d, i) => { if (!cartazes[i]) return; pintaCartaz(cartazes[i].canvas, i, d); cartazes[i].tex.needsUpdate = true; cartazes[i].aberto = d.aberto }) }

// ---------- objetos ----------
const M = (o) => new T.MeshPhongMaterial({ shininess: 12, specular: 0x222222, ...o });
function bloco(w, h, d, mat, x, y, z, pai = cena) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m }
function cil(r1, r2, h, mat, x, y, z, pai = cena, n = 20) { const m = new T.Mesh(new T.CylinderGeometry(r1, r2, h, n), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m }
function halo(cor, tam, x, y, z, op = .8, pai = cena) { const m = new T.Sprite(new T.SpriteMaterial({ map: brilho(cor), blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: op })); m.scale.set(tam, tam, 1); m.position.set(x, y, z); pai.add(m); return m }

function guitarra() {
  const g = new T.Group(), f = new T.Shape(); f.moveTo(-.1, .36);
  for (const p of [[-.14, .46, -.2, .62, -.31, .57], [-.42, .5, -.37, .3, -.3, .16], [-.25, .04, -.36, -.08, -.42, -.24], [-.5, -.5, -.26, -.66, 0, -.64], [.28, -.64, .47, -.48, .41, -.22], [.37, -.06, .24, .02, .28, .16], [.33, .3, .36, .43, .25, .47], [.16, .49, .13, .4, .1, .36]]) f.bezierCurveTo(...p); f.closePath();
  const burst = tex(256, 330, (k, w, h) => { const d = k.createRadialGradient(w / 2, h * .56, 12, w / 2, h * .56, 175); d.addColorStop(0, '#ffb63d'); d.addColorStop(.42, '#d8611a'); d.addColorStop(.72, '#6d1409'); d.addColorStop(1, '#150403'); k.fillStyle = d; k.fillRect(0, 0, w, h) }); burst.repeat.set(1, 1 / 1.28); burst.offset.set(.5, .68 / 1.28);
  const verniz = M({ map: burst, shininess: 95, specular: 0x998877 }), lado = M({ color: 0x1c0604, shininess: 80, specular: 0x665544 });
  const corpo = new T.Mesh(new T.ExtrudeGeometry(f, { depth: .09, bevelSize: .022, bevelThickness: .022, bevelSegments: 4, curveSegments: 18 }), [verniz, lado]); corpo.castShadow = true; g.add(corpo);
  const creme = M({ color: 0xe9dfc8, shininess: 60 }), cromo = M({ color: 0xb9bcc4, shininess: 140, specular: 0xffffff }), preto = M({ color: 0x101012, shininess: 70, specular: 0x777777 });
  const e = new T.Shape(); e.moveTo(-.1, .33); e.bezierCurveTo(-.2, .4, -.24, .2, -.17, .08); e.bezierCurveTo(-.13, -.02, -.16, -.1, -.13, -.2); e.lineTo(.13, -.2); e.bezierCurveTo(.2, -.36, .34, -.36, .33, -.24); e.bezierCurveTo(.3, -.05, .14, .02, .19, .18); e.bezierCurveTo(.21, .32, .14, .36, .1, .33);
  const esc = new T.Mesh(new T.ExtrudeGeometry(e, { depth: .006, bevelEnabled: false }), creme); esc.position.z = .114; g.add(esc);
  for (const y of [.2, .05, -.1]) { bloco(.19, .055, .022, preto, 0, y, .128, g); for (let i = 0; i < 6; i++) cil(.006, .006, .004, cromo, -.0675 + i * .027, y, .141, g, 8).rotation.x = Math.PI / 2 }
  bloco(.2, .075, .03, cromo, 0, -.27, .13, g); for (const [x, y] of [[.2, -.12], [.245, -.2], [.27, -.285]]) cil(.024, .028, .028, creme, x, y, .134, g).rotation.x = Math.PI / 2;
  const escala = tex(64, 1024, (k, w, h) => { k.fillStyle = '#2f1a10'; k.fillRect(0, 0, w, h); sujeira(k, w, h, 1500, .2); k.fillStyle = '#c8c9cf'; for (let c = 0; c <= 21; c++) k.fillRect(0, 1024 * (1 - 2 ** (-c / 12)) / .703, w, 4); k.fillStyle = '#efe6d2'; for (const c of [3, 5, 7, 9, 12, 15, 17, 19]) { const y = 1024 * (1 - (2 ** (-c / 12) + 2 ** (-(c - 1) / 12)) / 2) / .703; for (const x of c === 12 ? [16, 48] : [32]) { k.beginPath(); k.arc(x, y, 6, 0, 7); k.fill() } } });
  bloco(.15, 1.42, .05, M({ color: 0xc08a4c, shininess: 60 }), 0, .99, .092, g); const fb = bloco(.15, 1.42, .012, [M({ color: 0x2a170d }), M({ color: 0x2a170d }), M({ color: 0x2a170d }), M({ color: 0x2a170d }), M({ map: escala, shininess: 40 }), M({ color: 0x2a170d })], 0, .99, .123, g); fb.castShadow = false;
  const c = new T.Shape(); c.moveTo(-.075, 0); c.bezierCurveTo(-.09, .06, -.13, .08, -.12, .14); c.lineTo(-.1, .46); c.bezierCurveTo(-.06, .56, .1, .54, .1, .44); c.bezierCurveTo(.1, .36, .05, .3, .08, .2); c.lineTo(.075, 0);
  const cab = new T.Mesh(new T.ExtrudeGeometry(c, { depth: .045, bevelEnabled: false }), M({ color: 0xc08a4c, shininess: 60 })); cab.position.set(0, 1.7, .068); cab.castShadow = true; g.add(cab);
  for (let i = 0; i < 6; i++) { cil(.013, .013, .03, cromo, -.075 + i * .003, 1.86 + i * .052, .125, g, 10).rotation.x = Math.PI / 2; bloco(.05, .026, .016, cromo, -.15 + i * .004, 1.86 + i * .052, .09, g) }
  for (let i = 0; i < 6; i++) { // as cordas tem as cores do jogo e vibram quando o menu passa por elas
    const x = -.0575 + i * .023, geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(81 * 3), 3)); const l = new T.Line(geo, new T.LineBasicMaterial({ color: CORES[i], transparent: true })), l2 = l.clone(); l2.position.x = .0022; g.add(l, l2); cordas.push({ l, x }) }
  return g }
function moveCordas(t) { cordas.forEach(({ l, x }, i) => { const p = l.geometry.attributes.position, dt = t - tocada.t, a = i === tocada.i && dt < 2.2 ? .02 * Math.exp(-dt * 1.9) * Math.cos(dt * (46 + i * 9)) : 0; for (let j = 0; j <= 80; j++) { const u = j / 80; p.setXYZ(j, x + a * Math.sin(u * Math.PI * (2 + i)), -.27 + 1.98 * u, .147 + Math.abs(a) * .3 * Math.sin(u * Math.PI)) } p.needsUpdate = true; l.material.color.set(CORES[i]).multiplyScalar(i === tocada.i ? 1 + 1.2 * Math.exp(-dt) : .75) }) }

function monta() {
  const parede = new T.Mesh(new T.PlaneGeometry(30, 7), M({ map: tijolo() })); parede.position.set(0, 3.5, -4); parede.receiveShadow = true; cena.add(parede);
  const piso = new T.Mesh(new T.PlaneGeometry(30, 14), M({ map: chao(), shininess: 45, specular: 0x4a3a2c })); piso.rotation.x = -Math.PI / 2; piso.position.z = 2; piso.receiveShadow = true; cena.add(piso);
  const tp = new T.Mesh(new T.PlaneGeometry(5.2, 2.7), M({ map: tapete(), shininess: 2 })); tp.rotation.x = -Math.PI / 2; tp.position.set(.9, .012, -1.7); tp.receiveShadow = true; cena.add(tp);
  const cr = M({ map: couro(), shininess: 22 }), gr = M({ map: grade(), shininess: 4 }), met = M({ color: 0x9da1aa, shininess: 120, specular: 0xffffff }), preto = M({ color: 0x121214, shininess: 60, specular: 0x666666 }), cx = M({ map: caixa(), shininess: 40, specular: 0x555555 });
  // amplificador: duas caixas e o cabecote
  for (const y of [.62, 1.82]) { bloco(1.5, 1.18, .62, cr, 2.2, y, -3.35); bloco(1.36, 1.04, .03, gr, 2.2, y, -3.03); for (const dx of [-.33, .33]) for (const dy of [-.25, .25]) { const o = new T.Mesh(new T.TorusGeometry(.215, .014, 8, 28), preto); o.position.set(2.2 + dx, y + dy, -3.012); cena.add(o) } }
  bloco(1.5, .5, .5, cr, 2.2, 2.68, -3.38);
  const painel = tex(512, 128, (k, w, h) => { const d = k.createLinearGradient(0, 0, 0, h); d.addColorStop(0, '#d9b65c'); d.addColorStop(.5, '#a77f2e'); d.addColorStop(1, '#7a5a1d'); k.fillStyle = d; k.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { k.fillStyle = `rgba(255,240,190,${ale(0, .12)})`; k.fillRect(0, ale(0, h), w, 1) } k.fillStyle = '#1b1208'; k.textAlign = 'center'; ['ORIGINAL', 'BANDA', 'TAB', 'ESCUTA', 'TOLERÂNCIA'].forEach((n, i) => { let f = 23; do k.font = --f + 'px Anton'; while (k.measureText(n).width > 60); k.fillText(n, 78 + i * 72, 110) }) });
  bloco(1.36, .32, .03, [preto, preto, preto, preto, M({ map: painel, shininess: 90, specular: 0xaa9955 }), preto], 2.2, 2.68, -3.13);
  for (let i = 0; i < 5; i++) { const b = cil(.042, .05, .06, preto, 1.727 + i * .191, 2.71, -3.09); b.rotation.x = Math.PI / 2; const g = new T.Group(); g.position.set(1.727 + i * .191, 2.71, -3.057); cena.add(g); bloco(.008, .036, .004, new T.MeshBasicMaterial({ color: 0xffffff }), 0, .022, 0, g); g.userData.v = 0; giros.push(g) }
  cil(.022, .022, .03, new T.MeshBasicMaterial({ color: 0xff4a22 }), 2.8, 2.7, -3.1).rotation.x = Math.PI / 2; valvula = halo('rgba(255,60,20,1)', .26, 2.8, 2.7, -3.05, .6);
  // guitarra no suporte
  const gt = guitarra(); gt.position.set(.72, .98, -2.35); gt.rotation.set(-.13, -.2, .07); cena.add(gt); for (const x of [.5, .95]) { cil(.018, .018, .62, met, x, .31, -2.44); bloco(.036, .03, .34, met, x, .33, -2.3); bloco(.036, .03, .5, met, x, .02, -2.3) }
  // bateria ao fundo
  const casco = M({ color: 0x8f1418, shininess: 90, specular: 0xaa7777 }), pele = M({ color: 0xe6e1d5 }), bumbo = tex(256, 256, (k) => { k.fillStyle = '#e6e1d5'; k.fillRect(0, 0, 256, 256); k.fillStyle = '#141414'; k.textAlign = 'center'; k.font = '64px Anton'; k.fillText('ESTÚDIO', 128, 122); k.font = '46px Anton'; k.fillText('DE CORDAS', 128, 176) });
  const bb = cil(.46, .46, .5, casco, -1.15, .47, -3.05, cena, 32); bb.rotation.x = Math.PI / 2; const pf = new T.Mesh(new T.CircleGeometry(.43, 32), M({ map: bumbo })); pf.position.set(-1.15, .47, -2.795); cena.add(pf); const aro = new T.Mesh(new T.TorusGeometry(.46, .022, 8, 36), met); aro.position.set(-1.15, .47, -2.8); cena.add(aro);
  for (const [x, y, z, r, a] of [[-1.38, 1.12, -3.05, .17, .22], [-.95, 1.12, -3.05, .17, .22], [-.42, .62, -2.95, .24, .3], [-1.92, .76, -2.8, .2, .15]]) { cil(r, r, a, casco, x, y, z).rotation.x = .16; const p = cil(r * .97, r * .97, .01, pele, x, y + a / 2, z + .02); p.rotation.x = .16; if (y < 1) cil(.014, .014, y, met, x, y / 2, z - .05) }
  const prato = M({ color: 0xc99a35, shininess: 130, specular: 0xffe9a8, side: T.DoubleSide }); for (const [x, y, z, r] of [[-1.98, 1.62, -3.2, .32], [-.22, 1.72, -3.25, .36], [-2.15, 1.12, -2.6, .2]]) { cil(.012, .014, y, met, x, y / 2, z); const p = cil(.03, r, .035, prato, x, y, z, cena, 32); p.rotation.set(.22, 0, .1) }
  // cartazes
  for (let i = 0; i < 6; i++) { const canvas = document.createElement('canvas'); canvas.width = 480; canvas.height = 700; const t = new T.CanvasTexture(canvas); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    const m = new T.Mesh(new T.PlaneGeometry(1.1, 1.6), M({ map: t, shininess: 6 })); m.position.set(-11.2 + i * 1.55, 1.85 + (i % 2 ? -.04 : .05), -3.975); m.rotation.z = [.02, -.025, .015, -.02, .03, -.012][i]; m.userData.i = i; cena.add(m); cartazes.push({ m, canvas, tex: t });
    for (const dx of [-.5, .5]) { const f = new T.Mesh(new T.PlaneGeometry(.2, .07), new T.MeshLambertMaterial({ color: 0xcfc7ae, transparent: true, opacity: .8 })); f.position.set(m.position.x + dx, m.position.y + .78, -3.965); f.rotation.z = dx < 0 ? .7 : -.7; cena.add(f) } }
  // caixote de discos
  bloco(1.5, .75, .8, cx, 5.3, .375, -3.2); const mad = M({ color: 0x7a5230, shininess: 8 }); for (const z of [-3.52, -2.86]) for (const y of [.84, 1.0]) bloco(1.1, .13, .03, mad, 5.3, y, z); for (const x of [4.76, 5.84]) bloco(.03, .3, .68, mad, x, .92, -3.19);
  for (let i = 0; i < 15; i++) { const c = new T.Color(CORES[i % 6]).multiplyScalar(ale(.35, .95)), d = bloco(.92 - ale(0, .06), .74, .022, [M({ color: c }), M({ color: 0xd8cfbb }), M({ color: 0xd8cfbb }), M({ color: c }), M({ color: c, map: tex(256, 256, k => { k.scale(4, 4); k.fillStyle = '#fff'; k.fillRect(0, 0, 64, 64); k.strokeStyle = k.fillStyle = 'rgba(0,0,0,.7)'; k.lineWidth = 5; const q = i % 4; if (q === 0) { k.beginPath(); k.arc(32, 32, 18, 0, 7); k.stroke() } else if (q === 1) for (let y = 12; y < 60; y += 12) k.fillRect(8, y, 48, 5); else if (q === 2) { k.beginPath(); k.moveTo(32, 8); k.lineTo(56, 54); k.lineTo(8, 54); k.fill() } else k.fillRect(14, 14, 36, 36) }) }), M({ color: c })], 5.3 + ale(-.03, .03), 1.15 + ale(-.02, .03), -3.44 + i * .032); d.rotation.x = -.05 - i * .008; discos.push(d) }
  // TV de tubo
  bloco(1.7, .6, .9, cx, 8.6, .3, -3.2); bloco(1.42, 1.12, .75, M({ color: 0x6b4a30, shininess: 40 }), 8.6, 1.16, -3.3); bloco(1.3, 1.0, .04, M({ color: 0x35312c, shininess: 60, specular: 0x555555 }), 8.6, 1.16, -2.92);
  const ct = document.createElement('canvas'); ct.width = 320; ct.height = 240; telaTV = { c: ct, t: new T.CanvasTexture(ct), n: 0 }; telaTV.t.colorSpace = T.SRGBColorSpace; const vt = new T.Mesh(new T.PlaneGeometry(1.12, .84), new T.MeshBasicMaterial({ map: telaTV.t })); vt.position.set(8.6, 1.17, -2.895); cena.add(vt);
  for (const x of [-.12, 0, .12]) cil(.022, .026, .03, met, 9.1 + x * .5, .69, -2.91).rotation.x = Math.PI / 2; for (const x of [-.25, .25]) { const a = cil(.008, .008, .7, met, 8.6 + x, 2.02, -3.3); a.rotation.z = -x * 2 } halo('rgba(80,220,150,1)', 2.8, 8.6, 1.17, -2.95, .3);
  // letreiro de neon
  const tn = (aceso) => tex(1024, 320, (k, w, h) => { k.clearRect(0, 0, w, h); k.textAlign = 'center'; k.lineJoin = 'round'; const linha = (t, y, f, c) => { k.font = f + 'px Anton'; for (const [b, l, cor] of aceso ? [[46, 9, c], [22, 7, c], [0, 4, '#fff3e6']] : [[0, 9, '#26201f'], [0, 4, '#4a3f3c']]) { k.shadowColor = c; k.shadowBlur = b; k.lineWidth = l; k.strokeStyle = cor; k.strokeText(t, w / 2, y) } }; linha('ESTÚDIO', 150, 142, '#ff5a2a'); linha('DE CORDAS', 280, 104, '#ffc23a') });
  const pl = new T.PlaneGeometry(6.6, 2.06); const apag = new T.Mesh(pl, new T.MeshBasicMaterial({ map: tn(false), transparent: true })); apag.position.set(-.1, 4.3, -3.93); cena.add(apag); neon = new T.Mesh(pl, new T.MeshBasicMaterial({ map: tn(true), transparent: true, blending: T.AdditiveBlending, depthWrite: false })); neon.position.set(-.1, 4.3, -3.9); cena.add(neon); luzNeon = new T.PointLight(0xff6a30, 9, 7, 1.6); luzNeon.position.set(0, 3.9, -3.1); cena.add(luzNeon);
  // luzes de palco
  cena.add(new T.AmbientLight(0x5a5f78, .95)); const pr = new T.SpotLight(0xffd9a0, 95, 18, .62, .55, 1.5); pr.position.set(.6, 6.2, 2.6); pr.target.position.set(1, .8, -2.8); pr.castShadow = true; pr.shadow.mapSize.set(1024, 1024); pr.shadow.bias = -.002; cena.add(pr, pr.target);
  for (const [x, tx, cor, n] of [[-9, -9.4, 0xffe2b5, 60], [-5.6, -5.4, 0xffe2b5, 60], [5.2, 5.3, 0xffcf90, 52], [8.4, 8.6, 0xa8c4c0, 48]]) { const l = new T.SpotLight(cor, n, 12, .72, .8, 1.5); l.position.set(x, 5.4, 1.2); l.target.position.set(tx, 1.3, -3.9); cena.add(l, l.target) }
  const tf = tex(4, 128, (k, w, h) => { const d = k.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(255,255,255,.9)'); d.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = d; k.fillRect(0, 0, w, h) });
  for (const [x, cor, a] of [[-2.6, CORES[0], .3], [-.6, CORES[1], .12], [1.6, CORES[4], -.1], [3.6, CORES[3], -.3], [-8, CORES[2], .15], [6.8, CORES[5], -.1]]) { cil(.11, .14, .3, preto, x, 5.15, -2.4).rotation.z = a; const co = new T.Mesh(new T.ConeGeometry(1.15, 5.4, 28, 1, true), new T.MeshBasicMaterial({ map: tf, color: cor, transparent: true, opacity: .17, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); co.geometry.translate(0, -2.7, 0); co.position.set(x, 5.05, -2.4); cena.add(co); feixes.push({ co, a }) }
  const pt = new Float32Array(420 * 3); for (let i = 0; i < pt.length; i += 3) { pt[i] = ale(-12, 10); pt[i + 1] = ale(.1, 4.6); pt[i + 2] = ale(-3.7, 2) } const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pt, 3)); poeira = new T.Points(pg, new T.PointsMaterial({ size: .022, map: brilho('rgba(255,235,205,1)'), transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending })); cena.add(poeira);
  // cabos no chao
  for (const [a, b, c, d] of [[[.7, .02, -2.1], [1.4, .02, -.9], [2.6, .02, -1.6], [2.5, .04, -3]], [[-1, .02, -2.6], [-2.6, .02, -1.2], [-4, .02, -2.4], [-6, .02, -3.7]]]) { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([a, b, c, d].map(v => new T.Vector3(...v))), 40, .016, 6), preto); cena.add(m) }
}

// ---------- cameras ----------
let cartaz = 0;
const LUGAR = {
  titulo: () => [[0, 1.7, 4.9], [0, 2.4, -4]], inicio: () => [[-.75, 1.35, .75], [-.35, 1.42, -3]],
  carreira: () => { const x = cartazes[cartaz].m.position.x; return [[x + .8, 1.84, -1.5], [x + .86, 1.82, -4]] },
  lib: () => [[5.75, 1.95, -.7], [6.05, 1.15, -3.3]], tplacar: () => [[8.6, 1.17, -2.895 + .42 / Math.tan(cam.fov * Math.PI / 360) / .82], [8.6, 1.17, -2.9]],
  stats: () => [[1.62, 1.4, -.55], [1.5, 1.25, -2.4]], opcoes: () => [[2.95, 2.6, -1.1], [3.05, 2.45, -3.2]],
};
const OBJ = { carreira: [-4, 1.9, -3.9], lib: [5, 1.1, -3.2], tplacar: [7, 1.4, -3], stats: [.8, 1.6, -2.3], opcoes: [2.4, 2.6, -3.2] };
const v3 = a => new T.Vector3(...a);
export function vai(nome, k) {
  if (k !== undefined) cartaz = k; if (!LUGAR[nome]) return; if (!cartazes.length || !luzNeon) { onde = nome; return } const de = onde, [p, m] = LUGAR[nome]().map(v3), d = cam.position.distanceTo(p); onde = nome; espia = null;
  if (semAnimar.matches || !ativo) { voo = null; cam.position.copy(p); mira.copy(m); return }
  voo = { p0: cam.position.clone(), m0: mira.clone(), p, m, t: performance.now(), dur: Math.min(1350, 520 + d * 95), arco: de === nome ? 0 : Math.min(1.5, d * .16) } }
export const olha = nome => { espia = OBJ[nome] || null }, toca = i => { tocada = { i, t: performance.now() / 1000 } };
export const gira = v => giros.forEach((g, i) => { g.userData.v = v[i] ?? 0 });
// Onde o vidro da TV fica na tela quando a camera esta parada nela
export function vidro() { if (!gl) return null; const c = cam.clone(), [p, m] = LUGAR.tplacar().map(v3); c.position.copy(p); c.lookAt(m); c.updateMatrixWorld(); const q = (x, y) => new T.Vector3(8.6 + x * .56, 1.17 + y * .42, -2.895).project(c), a = q(-1, 1), b = q(1, -1); return { x: (a.x + 1) / 2 * innerWidth, y: (1 - a.y) / 2 * innerHeight, w: (b.x - a.x) / 2 * innerWidth, h: (a.y - b.y) / 2 * innerHeight } }
export const liga = x => { ativo = x };
export function pega(x, y) { if (!gl) return -1; const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), cam); return r.intersectObjects(cartazes.map(c => c.m))[0]?.object.userData.i ?? -1 }
const macio = u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
function desenhaTV(t) { if (t - telaTV.n < .09) return; telaTV.n = t; const k = telaTV.c.getContext('2d'); k.fillStyle = '#06130d'; k.fillRect(0, 0, 320, 240); if (onde !== 'tplacar') { k.fillStyle = '#6dffb0'; k.textAlign = 'center'; k.font = '46px "TV"'; k.fillText('RECORDES', 160, 100); if (t % 1.2 < .75) { k.font = '26px "TV"'; k.fillText('APERTE START', 160, 150) } } k.fillStyle = 'rgba(0,0,0,.28)'; for (let y = 0; y < 240; y += 4) k.fillRect(0, y, 320, 2); k.fillStyle = 'rgba(140,255,200,.06)'; k.fillRect(0, (t * 70) % 280 - 40, 320, 40); telaTV.t.needsUpdate = true }
// Placa lenta: baixa a resolucao do fundo aos poucos em vez de engasgar o menu
let fator = 1, lentos = 0; function mede(d) { if (d > 400) return; lentos = d > 24 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 45 && fator > .5) { fator -= .17; lentos = 0; tamanho() } }
function quadro(ms) {
  requestAnimationFrame(quadro); if (!ativo || document.hidden || ms - antes < 15) return; const dt = Math.min(.25, (ms - antes) / 1000), suaviza = 1 - Math.exp(-dt * 6); mede(ms - antes); antes = ms; const t = ms / 1000;
  if (voo) { const u = Math.min(1, (performance.now() - voo.t) / voo.dur), e = macio(u), a = Math.sin(u * Math.PI) * voo.arco; cam.position.lerpVectors(voo.p0, voo.p, e); cam.position.z += a; cam.position.y += a * .18; mira.lerpVectors(voo.m0, voo.m, e); if (u === 1) voo = null }
  const mexe = semAnimar.matches ? 0 : 1; for (const i of [0, 1]) suave[i] += (mouse[i] - suave[i]) * suaviza * .5;
  alvoOlho.lerp(espia && !voo ? v3(espia).sub(mira).multiplyScalar(onde === 'inicio' ? .13 : 0) : new T.Vector3(), suaviza);
  const p = cam.position.clone(), f = onde === 'tplacar' ? 0 : 1; cam.position.x += (Math.sin(t * .35) * .035 + suave[0] * .09) * mexe * f; cam.position.y += (Math.sin(t * .5) * .02 - suave[1] * .05) * mexe * f; cam.lookAt(mira.x + alvoOlho.x, mira.y + alvoOlho.y, mira.z + alvoOlho.z);
  const pisca = mexe && (Math.sin(t * 1.7) * Math.sin(t * 7.3) > .93 || t % 11 < .06) ? .35 : 1; neon.material.opacity = pisca; luzNeon.intensity = 9 * pisca; valvula.material.opacity = .5 + .1 * Math.sin(t * 3);
  feixes.forEach(({ co, a }, i) => { co.rotation.z = a + Math.sin(t * .3 + i * 1.9) * .16 * mexe }); giros.forEach(g => { g.rotation.z += (2.4 - 4.8 * g.userData.v - g.rotation.z) * .18 }); poeira.position.set(Math.sin(t * .07) * .5, Math.sin(t * .11) * .25, 0); moveCordas(t); desenhaTV(t);
  gl.render(cena, cam); cam.position.copy(p) }
function tamanho() { const h = Math.min(innerHeight * devicePixelRatio, 1080); gl.setPixelRatio(h / innerHeight * fator); gl.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 1.4 ? 58 : 46; cam.updateProjectionMatrix(); if (onde && !voo) { const [p, m] = LUGAR[onde]().map(v3); cam.position.copy(p); mira.copy(m) } }
export async function comeca(canvas) {
  try { gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default' }) } catch { canvas.hidden = true; return false }
  await Promise.all(['40px Anton', '40px "TV"', '40px Marcador'].map(f => document.fonts.load(f))).catch(() => {});
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap; gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15;
  cena = new T.Scene(); cena.background = new T.Color(0x07060a); cena.fog = new T.Fog(0x07060a, 6, 17); cam = new T.PerspectiveCamera(46, 2, .05, 40); monta(); gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true;
  const la = onde; onde = ''; tamanho(); onde = la; addEventListener('resize', tamanho); addEventListener('pointermove', e => { mouse = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1] });
  const [p, m] = LUGAR[onde]().map(v3); cam.position.copy(p); mira.copy(m); ativo = !canvas.classList.contains('fora'); requestAnimationFrame(quadro); return true }
