// Camarim desenhado por tras dos menus: a cena tem volume e camera, mas tudo sai em tinta chapada com contorno de nanquim.
// Passo 1 pinta as cores (e guarda quem e quem); passo 2 traca os contornos; passo 3 poe as cordas da guitarra por cima. Gera app/cena.js: npm run cena
import * as T from 'three';
import { TINTA, ale, semente, ret, elipse, curva, traco, forma, dentro, hachura, pinceladas, letra } from './traco.mjs';
import { palavra } from './logo.mjs';
import { pintaCartaz } from './cartazes.mjs';
import { em, rasga, penas, respingo, pingo, caveira, guitarraV, raio, pichado, adesivo, lasca, riscos, falante } from './pichacao.mjs';
import { pintaQuadro, QL, QA, BOTOES } from './quadro.mjs';
import { pintaPatch, TODOS, FUNDO_CASE } from './patches.mjs';
export { pintaPatch as patch, TODOS as patches };
T.ColorManagement.enabled = false; // a cor do pincel vai direto para a tela
const CORES = ['#3aa657', '#d9434a', '#f0c62c', '#3f82dd', '#f08a24', '#9558d6'];
const COR_LUGAR = [...CORES, '#22a6a0', '#e2559a']; // um cartaz por lugar da carreira
let gl, cena, luz, cam, tinta, folhaTinta, camTinta, nomeJogo = ['STEEL', 'HERO'], mira = new T.Vector3(), voo = null, ativo = false, onde = 'titulo', apontado = 'carreira', giro = [0, 0], antes = 0, sujo = 3, seguidos = 0, cartazes = [], pronta = false, quadroN, malote, telaTV, giros = [];
const semAnimar = matchMedia('(prefers-reduced-motion:reduce)');

const CASE = [7.75, 1.2, -3.2, 1.72, 1.92], CL = 1720, CA = 1920; // frente do case: centro, largura e altura; e o tamanho do papel
const PAREDE_D = 11.3, QUADRO = [2.42, -.5, 4.7, 2.5]; // altura, posicao ao longo da parede, largura e altura do quadro negro

// ---------- texturas pintadas ----------
function tex(w, h, f, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d'); f(k, w, h); k.globalAlpha = 1;
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t }
const chapa = (cor, claros, esp = 26, n = 26, gasto) => tex(1024, 1024, (k, w, h) => { k.fillStyle = cor; k.fillRect(0, 0, w, h); pinceladas(k, w, h, n, claros, 520, esp * 2); if (gasto) { riscos(k, w, h, 46, gasto, 4, 150); riscos(k, w, h, 30, TINTA, 4, 90); for (let i = 0; i < 9; i++) { const x = ale(0, w), y = ale(0, h), a = ale(12, 34); lasca(k, em(x, y, 1, ale(-.7, .7))(elipse(0, 0, a * 1.7, a * .5, 0, 6.2832, 9)), { fundo: gasto, base: gasto, veio: gasto, L: 3, amp: 7, passo: 11 }) } } });
// Parede pintada em pedacos de 10 metros: reboco sujo, tijolo onde caiu e pichacao. m(x, y) leva do mundo para o papel
const PU = 204.8;
const parede = (x0, buracos, arte) => tex(3072, 2151, k => {
  k.scale(1.5, 1.5); const w = 2048, h = 1434, m = (x, y) => [(x - x0) * PU, (7 - y) * PU]; k.fillStyle = '#34858a'; k.fillRect(0, 0, w, h);
  for (const d of [-w, 0]) { semente(21); k.save(); k.translate(d, 0); pinceladas(k, w * 1.2, h, 190, ['#2d7a80', '#3f9292', '#2f7f86', '#3a8b86'], 420, 40); k.restore() }
  semente(77 + Math.abs(x0)); for (let i = 0; i < 26; i++) { const x = ale(0, w), y = ale(0, h * .55), c = ale(120, 460); k.globalAlpha = ale(.18, .4); traco(k, [[x, y], [x + ale(-4, 4), y + c]], ale(8, 26), '#1f5f68', false) } k.globalAlpha = 1; respingo(k, w / 2, h / 2, w * .7, 420, '#1f5f68', 6);
  for (const [bx, by, n] of buracos) { const [cx, cy] = m(bx, by), rx = n * 40, ry = n * 27, borda = rasga(Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 6.283, r = ale(.66, 1.2); return [cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry] }), 5, 15);
    forma(k, em(5, 9)(borda), '#a8c4b4', 5); forma(k, borda, '#4a2038', 0);
    dentro(k, borda, () => { for (let y = -5; y < 6; y++) for (let x = -4; x < 5; x++) { const bx = cx + x * 84 + (y & 1) * 42 + ale(-3, 3), b = y * 36 + cy + ale(-2, 2), p = rasga(ret(bx, b, 76, 29), 1.6, 17); forma(k, p, ['#b8502f', '#a94630', '#c9623c', '#9d3f30'][Math.floor(ale(0, 4))], 3.6); penas(k, [[bx + 3, b + 28], [bx + 74, b + 28]], bx + 38, b - 60, 11, 2.4, 7); if (ale() > .7) respingo(k, bx + 38, b + 14, 26, 7, TINTA, 2.6) } penas(k, borda.slice(0, borda.length >> 1), cx, cy, 34, 6, 9); }); traco(k, borda, 6);
    for (let i = 0; i < 5; i++) { const a = ale(0, 6.283); let x = cx + Math.cos(a) * rx * .9, y = cy + Math.sin(a) * ry * .9; const p = [[x, y]]; for (let j = 0; j < 5; j++) p.push([x += Math.cos(a) * ale(14, 30) + ale(-13, 13), y += Math.sin(a) * ale(14, 30) + ale(-13, 13)]); traco(k, p, 4.4, TINTA, false) } }
  arte(k, m); // tinta velha: a parede volta a aparecer em lascas por cima da pichacao
  riscos(k, w, h * .8, 60, '#34858a', 3, 70);
  const y = h - 205; k.fillStyle = '#5a2a55'; k.fillRect(0, y, w, 205);
  for (let x = 0; x < w; x += 128) { k.fillStyle = (x / 128) % 2 ? '#643060' : '#532650'; k.fillRect(x, y, 128, 205); for (let i = 0; i < 4; i++) { const a = x + ale(16, 112); traco(k, curva([[a, y + 8], [a + ale(-6, 6), y + 70], [a + ale(-6, 6), y + 140], [a, h]], false), 2.6, '#371634', false) } traco(k, [[x, y + 6], [x + ale(-2, 2), h]], 5.5, TINTA, false); if (ale() > .5) lasca(k, elipse(x + ale(-4, 4), y + ale(20, 190), ale(5, 11), ale(18, 46), 0, 6.2832, 10), { L: 2.4, amp: 5, passo: 9, fundo: '#8d5a3c', base: '#a98058' }) }
  k.fillStyle = '#d18f33'; k.fillRect(0, y - 26, w, 28); riscos(k, w, 1, 0, TINTA); for (let i = 0; i < 9; i++) { const x = ale(0, w); lasca(k, ret(x, y - 24, ale(20, 60), 12), { L: 2.6, amp: 3, passo: 10, fundo: '#8a5428' }) } traco(k, [[0, y - 27], [w, y - 27]], 6, TINTA, false); traco(k, [[0, y + 3], [w, y + 3]], 7, TINTA, false) });
const PAREDES = () => { const e = PU / 100; // tamanho: 1 = desenho de 100 vira 1 metro
  const a = () => parede(-20, [[-18.2, 5.2, 5], [-15.6, 1.9, 4], [-11.4, 4.4, 5]], (k, m) => { caveira(k, ...m(-13.75, 4.75), 1.15 * e, { osso: '#e9dcb8', bandana: '#b3302f' }); });
  const b = () => parede(-10, [[-8.7, 5.4, 4], [-3.1, 3.2, 3.2], [-2.5, 6.1, 3], [-6.4, 1.3, 3]], (k, m) => { const [x, y] = m(-5.75, 5.35); respingo(k, x, y, 330, 260, '#e9dcb8', 5); for (const g of [-1.02, 1.02]) guitarraV(k, x, y + 40, 2.15, g, '#c4342f', 4); caveira(k, x, y, .92 * e, { osso: '#eee2c2', sombra: '#bfae88', traz: 4.6 }); for (const [a, b, c] of [[-54, 24, 150], [-38, 30, 90], [50, 28, 190], [64, 20, 110]]) pingo(k, x + a * 1.88, y + b * 1.88, c * .8, 8, TINTA); pichado(k, 'MAIS ALTO!', ...m(-.92, 2.3), 61, '#eec25a', { giro: -.05, pingos: 5, gordo: .02 }); pichado(k, 'rock', ...m(-8.6, 3.7), 170, TINTA, { giro: -.12, gordo: .03 }) });
  const c = () => parede(0, [[3.9, 5.75, 3.2], [7.6, 5.4, 4.2], [9.2, 3.2, 3]], (k, m) => { const [x, y] = m(5.35, 3.2); respingo(k, x, y - 40, 340, 300, TINTA, 6); caveira(k, x, y + 30, 1.2 * e, { osso: '#f3e8cb', sombra: '#c2ad86', moicano: '#c4342f', giro: .07, traz: 4.8 }); for (const [a, b, c] of [[-60, 28, 120], [-42, 30, 210], [46, 34, 150]]) pingo(k, x + a * 2.45, y + 30 + b * 2.45, c, 10, TINTA); raio(k, ...m(3.55, 3.9), 1.5, .2, '#e0a02e', 5); pichado(k, 'SEM', ...m(7.55, 3.95), 130, '#d8433a', { giro: .06, gordo: .03 }); pichado(k, 'VOLTA', ...m(7.6, 3.3), 130, '#d8433a', { giro: .06, gordo: .03 }) });
  const d = () => parede(20, [[20.9, 5.5, 3], [27.7, 2.5, 4.4], [28.4, 5.9, 3]], (k, m) => { pichado(k, 'QUEBRA TUDO', ...m(23.3, 4.4), 138, '#c4342f', { giro: -.07, gordo: .02, pingos: 6 }); raio(k, ...m(28.9, 3), 1.3, -.2, '#e0a02e', 5); pichado(k, 'ROCK', ...m(27.9, 4.5), 130, TINTA, { giro: .1, gordo: .02 }) });
  const A = a(); return [A, b(), c(), A, d()] };
const chao = () => tex(1024, 1024, (k, w, h) => { semente(5); for (let i = 0; i < 6; i++) { const y = i * h / 6, H = h / 6; k.fillStyle = ['#c67a3e', '#b96d36', '#d08646', '#bd7139', '#c97f42', '#b2672f'][i]; k.fillRect(0, y, w, H); for (let j = 0; j < 6; j++) { const a = y + ale(20, H - 20), x = ale(0, w * .7); traco(k, curva([[x, a], [x + 90, a + ale(-9, 9)], [x + 200, a + ale(-6, 6)], [x + ale(260, 330), a]], false), 3.4, '#7d3f22', false) } traco(k, [[0, y + 2], [w, y + 2]], 7, TINTA, false); const x = ale(120, w - 120); traco(k, [[x, y], [x, y + H]], 7, TINTA, false); for (const d of [-22, 22]) for (const e of [30, H - 30]) forma(k, elipse(x + d, y + e, 5), TINTA, 0) } }, 8.4, 2.4);
const tapete = () => tex(1024, 640, (k, w, h) => { semente(8); forma(k, ret(0, 0, w, h), '#ffc93a', 0); forma(k, ret(26, 26, w - 52, h - 52), '#26316f', 7); forma(k, ret(86, 86, w - 172, h - 172), '#ffc93a', 7); forma(k, ret(102, 102, w - 204, h - 204), '#d8323c', 6);
  for (let i = 0; i < 24; i++) forma(k, elipse(70 + i * 38.5, 57, 9), '#ff8a4a', 3), forma(k, elipse(70 + i * 38.5, h - 57, 9), '#ff8a4a', 3); for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const x = 188 + i * 108, y = 178 + j * 142; forma(k, [[x, y - 54], [x + 40, y], [x, y + 54], [x - 40, y]], (i + j) % 2 ? '#ffc93a' : '#26316f', 6); forma(k, [[x, y - 22], [x + 16, y], [x, y + 22], [x - 16, y]], (i + j) % 2 ? '#26316f' : '#ff8a4a', 4) } pinceladas(k, w, h, 24, ['rgba(255,240,200,.16)'], 260, 12) });
const grade = baixo => tex(1536, 1170, (k, w, h) => { semente(baixo ? 12 : 44); k.scale(1.5, 1.5); w /= 1.5; h /= 1.5; k.fillStyle = '#d8bf86'; k.fillRect(0, 0, w, h); const F = [.257, .743].flatMap(x => [.26, .74].map(y => [x * w, y * h])), r = 168;
  F.forEach(([x, y], i) => falante(k, x, y, r, baixo ? { fita: i === 2, amassado: i === 1 } : { rasgado: i === 1, amassado: i === 2 }));
  const trama = document.createElement('canvas'); trama.width = w; trama.height = h; const t = trama.getContext('2d'); t.fillStyle = 'rgba(216,191,134,.3)'; t.fillRect(0, 0, w, h); for (let a = -h; a < w; a += 15) { traco(t, [[a, 0], [a + h, h]], 2, '#7d5f34', false); traco(t, [[a + h, 0], [a, h]], 2, '#a88850', false) } for (let i = 0; i < 7; i++) { t.globalAlpha = .35; forma(t, curva(rasga(elipse(ale(0, w), ale(0, h), ale(30, 90), ale(20, 60), 0, 6.2832, 7), 14, 60)), '#8a6a3a', 0) } t.globalAlpha = 1;
  const furo = baixo ? rasga([[w * .5, h * .04], [w * .97, h * .03], [w * .96, h * .46], [w * .8, h * .5], [w * .66, h * .44], [w * .54, h * .3]], 9, 24) : rasga([[w * .04, h * .56], [w * .16, h * .47], [w * .36, h * .5], [w * .49, h * .6], [w * .5, h * .86], [w * .38, h * .98], [w * .1, h * .97], [w * .03, h * .8]], 9, 24);
  t.globalCompositeOperation = 'destination-out'; forma(t, furo, '#000', 0); k.drawImage(trama, 0, 0); traco(k, furo, 5); // pano desfiado na beirada do rasgo
  for (let i = 0; i < furo.length; i += 2) { const [x, y] = furo[i], a = Math.atan2(h * (baixo ? .26 : .74) - y, w * (baixo ? .743 : .257) - x) + ale(-.7, .7), c = ale(12, 40); traco(k, curva([[x, y], [x + Math.cos(a) * c * .5 + ale(-6, 6), y + Math.sin(a) * c * .5], [x + Math.cos(a) * c, y + Math.sin(a) * c + 6]], false), 3, i % 4 ? '#a88850' : TINTA, false) }
  if (baixo) { adesivo(k, em(w * .5, h * .5, 1, -.12)(elipse(0, 0, 74)), '#c4342f', () => caveira(k, w * .5, h * .5 - 6, .44, { giro: -.12 })) } else { adesivo(k, em(w * .515, h * .27, 1, .16)(ret(-88, -34, 176, 68)), '#efb52f', () => { k.save(); k.translate(w * .515, h * .27); k.rotate(.16); letra(k, 'NO 11', 0, 21, 60, 150, TINTA, 'Pincel'); k.restore() }) }
  traco(k, ret(5, 5, w - 10, h - 10), 9) });
const caixote = () => tex(1024, 512, (k, w, h) => { semente(35); k.fillStyle = '#2b4c8f'; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 18, ['#33589f', '#264483'], 420, 26); riscos(k, w, h, 40, '#7f9cc9', 3, 120); riscos(k, w, h, 26, TINTA, 3, 80); pichado(k, 'FRÁGIL', 400, 300, 120, '#e9dcb8', { giro: -.04, fonte: 'Pincel', gordo: .02, pingos: 0 }); adesivo(k, elipse(770, 230, 104), '#e0a02e', () => caveira(k, 770, 222, .62, { giro: .1 })); adesivo(k, em(210, 420, 1, .12)(ret(-90, -30, 180, 60)), '#c4342f', () => raio(k, 210, 420, .42, .3, '#f3e8cb', 6));
  for (const p of [[0, 0, w, 30], [0, h - 30, w, 30], [0, 0, 30, h], [w - 30, 0, 30, h]]) { forma(k, ret(...p), '#d6a02f', 5); riscos(k, 1, 1, 0, TINTA) } for (const x of [0, w - 84]) for (const y of [0, h - 84]) { forma(k, ret(x, y, 84, 84), '#b9c4cc', 7); hachura(k, x + 8, y + 40, 66, 38, 8, 2.6); forma(k, elipse(x + 42, y + 34, 11), '#f1e6c8', 5) } });
const caixa = (cor, claro) => tex(512, 512, (k, w, h) => { semente(31); k.fillStyle = cor; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 14, [claro], 260, 22); for (const p of [[0, 0, w, 34], [0, h - 34, w, 34], [0, 0, 34, h], [w - 34, 0, 34, h]]) forma(k, ret(...p), '#ffc93a', 5); for (const x of [0, w - 88]) for (const y of [0, h - 88]) { forma(k, ret(x, y, 88, 88), '#f08a24', 7); forma(k, elipse(x + 44, y + 44, 12), '#fff0c0', 5) } });
const logo2d = (k, x, y, larg, cores) => { const ps = nomeJogo.map((t, i) => { const p = palavra(t, i ? -1 : 1); return { ...p, e: Math.min(larg / p.L, larg / 26, larg / 11.5 / nomeJogo.length) } }); let Y = y - ps.reduce((s, p) => s + p.e * 13.2, 0) / 2; ps.forEach((p, i) => { const e = p.e; Y += e * 11.6; for (const g of p.letras) { k.beginPath(); for (const c of g) c.forEach(([a, b], j) => j ? k.lineTo(x + a * e, Y - b * e) : k.moveTo(x + a * e, Y - b * e)); k.lineJoin = 'round'; k.lineWidth = 2.6 * e; k.strokeStyle = TINTA; k.stroke(); k.fillStyle = cores[i % cores.length]; k.fill('evenodd') } Y += 1.6 * e }) };
export function lugares(dados) { dados.forEach((d, i) => { if (!cartazes[i]) return; pintaCartaz(cartazes[i].canvas, i, d, nomeJogo.join(' '), COR_LUGAR[i]); cartazes[i].tex.needsUpdate = true }); sujo = 3 }

// ---------- tinta: todo material da cena passa por aqui ----------
const U = { ancora: { value: new T.Vector2() }, fP: { value: [] }, fD: { value: [] }, fC: { value: [] } }, PORTA = [.1, 2.05, 3.7], FOCOS = [[[-12.6, 6.4, .3], [-16.4, 1.7, .1], 2.5], [[.6, 6.6, 4.5], [.5, 2.6, -4], 4.7], [[-13.8, 6.4, 1], [-13.7, 1.7, -4], 1.8], [[-10.6, 6.4, 1], [-10.4, 1.7, -4], 1.75], [[-7.6, 6.4, 1], [-7.3, 1.7, -4], 1.75], [[-4.6, 6.4, 1], [-4.2, 1.7, -4], 1.7], [[5.4, 6, 1.6], [5.4, 1.1, -3.6], 1.65], [[8.3, 6, 1.6], [8.3, 1.2, -3.6], 2]];
const TORTO = `vec3 torto(vec3 p){ float a=.012*smoothstep(1.2,2.4,abs(p.x-7.75)); return vec3((sin(p.y*2.3+p.z*1.1)+sin(p.x*1.7+p.y*.7+2.)*.7)*a,(sin(p.x*2.1+p.z*.8+1.)+sin(p.x*.9-p.y*1.3)*.7)*a*smoothstep(0.,.4,p.y),0.); }\n`;
const RUIDO = `float al(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(al(i),al(i+vec2(1,0)),f.x),mix(al(i+vec2(0,1)),al(i+vec2(1,1)),f.x),f.y); }\n`;
const projeta = `vec4 mundo=modelMatrix*vec4(transformed,1.); mundo.xyz+=torto(mundo.xyz); vec4 mvPosition=viewMatrix*mundo; gl_Position=projectionMatrix*mvPosition;`;
const troca = (t, a, b) => { if (!t.includes(a)) throw Error('three mudou: ' + a); return t.replace(a, b) };
function entinta(sh) {
  Object.assign(sh.uniforms, U);
  sh.vertexShader = troca(troca(troca(sh.vertexShader, '#include <common>', '#include <common>\nattribute float aid; varying float vAid; varying vec3 vMundo,vNM;\n' + TORTO), '#include <project_vertex>', projeta), '#include <worldpos_vertex>', '#include <worldpos_vertex>\nvAid=aid; vMundo=(modelMatrix*vec4(transformed,1.)).xyz; vNM=normalize(mat3(modelMatrix)*objectNormal);');
  sh.fragmentShader = troca(troca(sh.fragmentShader, '#include <common>', `#include <common>
layout(location=1) out highp vec4 gDados; varying float vAid; varying vec3 vMundo,vNM; uniform vec3 fP[${FOCOS.length}],fD[${FOCOS.length}]; uniform float fC[${FOCOS.length}];\n` + RUIDO + `float corte(float a,float v){ float w=fwidth(v)*.8+1e-4; return smoothstep(a-w,a+w,v); }
float linhas(float x,float l){ float w=fwidth(x)*.9; return 1.-smoothstep(l-w,l+w,abs(fract(x)-.5)); }`), '#include <opaque_fragment>', `
vec3 base=diffuseColor.rgb, an=abs(vNM); vec2 q=an.z>.6?vMundo.xy:an.y>.6?vMundo.xz:vMundo.zy; float fundura=vViewPosition.z;
#ifndef VIVO
float l=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(base,vec3(1.)),.02), n=ru(q*3.1)*.65+ru(q*11.)*.35-.5, foco=0.;
for(int i=0;i<${FOCOS.length};i++){ float c=dot(normalize(vMundo-fP[i]),fD[i]); foco=max(foco,corte(fC[i]+n*.02,c)); }
float claro=corte(.34+n*.12,l)*foco, meio=corte(.09+n*.06,l);
base*=.95+.1*corte(.52,ru(vec2(q.x*1.3+q.y*.4,q.y*9.)));
vec3 sombra=base*vec3(.4,.3,.52)+vec3(.015,.0,.035), media=base*vec3(.68,.58,.74)+vec3(.01,.0,.02);
vec3 cor=mix(mix(sombra,media,meio),base*vec3(1.06,1.03,.95),claro);
float d=(q.x+q.y)*13.+ru(q*4.)*.5, perto=smoothstep(3.6,1.6,fundura), e=.13+.07*ru(q*7.);
float risco=max(linhas(d,e),linhas(d+.5,e*perto)); // a hachura mora no objeto; de perto ganha riscos no meio
cor=mix(cor,cor*vec3(.5,.42,.6),risco*(1.-meio)*.8); cor=mix(cor,cor*vec3(.66,.58,.72),risco*(1.-claro)*meio*corte(.56,ru(q*1.7+3.))*.7);
#else
vec3 cor=base;
#endif
gl_FragColor=vec4(cor,1.); gDados=vec4(normalize(vNormal).xy,vAid,fundura);`);
}
const M = o => { const { vivo, ...r } = o, m = new T.MeshLambertMaterial(r); if (vivo) m.defines = { ...m.defines, VIVO: 1 }; m.onBeforeCompile = entinta; return m };
const cor = c => M({ color: c });
const FOLHA = `uniform sampler2D tCor,tDados; uniform vec2 tam,ancora; varying vec2 vUv;\n` + RUIDO + `
void main(){ float e=tam.y/1080.; vec2 px=vUv*tam/e-ancora; // o traco anda junto com a parede: a tremida e do desenho, nao da tela
 vec2 w=(vec2(ru(px/60.),ru(px/60.+50.))-.5)*2.6+(vec2(ru(px/11.),ru(px/11.+80.))-.5)*1.1, uv=vUv+w*e/tam;
 vec4 c=texture2D(tDados,uv); vec3 cor=texture2D(tCor,uv+vec2(.9,-.7)*e/tam).rgb;
 float perto=1e3,obj=0.,quina=0.; for(int i=0;i<8;i++){ float a=float(i)*.7854; perto=min(perto,texture2D(tDados,uv+vec2(cos(a),sin(a))*3.*e/tam).w); } perto=min(perto,c.w);
 float r=(1.1+2.*ru(px/58.+3.)+.5*ru(px/12.))*clamp(3.4/perto,.62,1.75)*e;
 for(int i=0;i<16;i++){ float a=float(i)*.3927+.2; vec4 d=texture2D(tDados,uv+vec2(cos(a),sin(a))*r*(1.+.55*cos(a-2.3))/tam); // mais grosso no lado da sombra
  float o=step(.5,abs(d.z-c.z)); obj+=o; quina+=(1.-o)*max(step(.34,distance(d.xy,c.xy)),step(.05*c.w+.02,abs(d.w-c.w))); }
 float t=max(smoothstep(.06,.24,obj/16.),smoothstep(.12,.34,quina/16.)*.92); t*=1.-.55*smoothstep(.88,.95,ru(px/vec2(12.,4.)));
 cor=mix(cor,vec3(.106,.063,.133),t);
 float v=length((vUv-.5)*vec2(1.15,1.05))+(ru(px/170.)-.5)*.1; cor*=1.-.16*smoothstep(.6,.606,v)-.2*smoothstep(.7,.706,v);
 cor*=.965+.06*ru(px/1.6)*ru(px/5.); gl_FragColor=vec4(cor,1.); }`;

// ---------- objetos ----------
const partes = v => Math.max(1, Math.min(48, Math.ceil(v / .22)));
function poe(geo, mat, x, y, z, pai = cena) { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m }
const bloco = (w, h, d, mat, x, y, z, pai) => poe(new T.BoxGeometry(w, h, d, partes(w), partes(h), partes(d)), mat, x, y, z, pai);
const cil = (r1, r2, h, mat, x, y, z, pai, n = 24) => poe(new T.CylinderGeometry(r1, r2, h, n, partes(h)), mat, x, y, z, pai);
const plano = (w, h, mat, x, y, z, pai) => poe(new T.PlaneGeometry(w, h, partes(w), partes(h)), mat, x, y, z, pai);
// junta num grupo o que entrou na cena desde n0 e muda o tamanho com os pes no chao: o ponto 'de' vai parar em 'para' (x, z)
function escala(n0, k, de, para) { const g = new T.Group(); cena.children.slice(n0).forEach(o => g.add(o)); g.scale.setScalar(k); g.position.set(para[0] - de[0] * k, 0, para[1] - de[1] * k); cena.add(g) }
// fita fina (corda de aco); vive na camada de cima, sem contorno proprio
function fita(corF, larg, pai) { const g = new T.BufferGeometry(), n = 81, ix = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); for (let j = 0; j < n - 1; j++) { const a = j * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } g.setIndex(ix);
  const m = new T.MeshBasicMaterial({ color: corF, side: T.DoubleSide, depthTest: false, transparent: true }); m.onBeforeCompile = sh => { sh.vertexShader = troca(troca(sh.vertexShader, '#include <common>', '#include <common>\n' + TORTO), '#include <project_vertex>', projeta) }; const o = new T.Mesh(g, m); o.frustumCulled = false; o.userData.l = larg; pai.add(o); return o }
function estica(o, pts) { const p = o.geometry.attributes.position, l = o.userData.l, T = pts.length - 1; for (let j = 0; j <= 80; j++) { const u = j / 80 * T, i = Math.min(T - 1, Math.floor(u)), [x, y, z] = pts[i].map((a, c) => a + (pts[i + 1][c] - a) * (u - i)); p.setXYZ(j * 2, x - l, y, z); p.setXYZ(j * 2 + 1, x + l, y, z) } p.needsUpdate = true }

const XP = i => (i - 2.5) * .029, POSTE = i => [-.056 + i * .0118, 1.71 + .108 + i * .078]; // corda i na ponte, e o poste da tarraxa dela
function guitarra() {
  const g = new T.Group(), f = new T.Shape(); f.moveTo(-.1, .36);
  for (const p of [[-.14, .46, -.2, .62, -.31, .57], [-.42, .5, -.37, .3, -.3, .16], [-.25, .04, -.36, -.08, -.42, -.24], [-.5, -.5, -.26, -.66, 0, -.64], [.28, -.64, .47, -.48, .41, -.22], [.37, -.06, .24, .02, .28, .16], [.33, .3, .36, .43, .25, .47], [.16, .49, .13, .4, .1, .36]]) f.bezierCurveTo(...p); f.closePath();
  // sunburst gasto: P leva do corpo para o papel. A tinta saiu onde o braco apoia, onde a palheta raspa e nas quinas
  const burst = tex(1024, 1320, (k, w, h) => { semente(4); const P = p => p.map(([x, y]) => [(x + .5) * w, (.6 - y) / 1.28 * h]), an = (r, d) => curva(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 6.283, q = r * ale(.94, 1.06); return [w / 2 + Math.cos(a) * q * .92, h * .57 + Math.sin(a) * q * 1.12 + d] })); k.fillStyle = '#7e1a20'; k.fillRect(0, 0, w, h); forma(k, an(470, 0), '#b5321f', 0); forma(k, an(376, 8), '#dd6a22', 0); forma(k, an(268, 16), '#efab35', 0); pinceladas(k, w, h, 26, ['rgba(60,16,20,.22)', 'rgba(255,226,160,.16)'], 460, 16);
    const borda = P(f.getPoints(14).map(q => [q.x, q.y])); penas(k, [...borda, borda[0]], w / 2, h * .57, 74, 7, 11, '#3a0f1c');
    for (const g of [[[-.56, -.06], [-.4, -.1], [-.33, -.2], [-.36, -.33], [-.27, -.42], [-.24, -.52], [-.12, -.58], [-.1, -.72], [-.56, -.72]], [[.52, .05], [.29, .05], [.27, -.03], [.34, -.1], [.38, -.2], [.52, -.22]], [[.18, .6], [.2, .43], [.27, .4], [.29, .3], [.5, .3], [.5, .6]], [[.06, -.72], [.1, -.59], [.2, -.6], [.27, -.54], [.38, -.5], [.42, -.72]], [[-.2, .02], [-.27, -.06], [-.25, -.2], [-.17, -.27], [-.13, -.2], [-.16, -.08]], [[-.42, .6], [-.4, .44], [-.31, .47], [-.26, .6]]]) lasca(k, P(g), { L: 6, amp: 10, passo: 26 });
    for (let i = 0; i < 26; i++) { const [x, y] = P([[ale(-.4, .4), ale(-.6, .5)]])[0]; lasca(k, elipse(x, y, ale(4, 15), ale(4, 12), 0, 6.2832, 7), { L: 3, amp: 3, passo: 9 }) } riscos(k, w, h, 40, '#f0dcae', 3.4, 150); riscos(k, w, h, 34, '#3a0f1c', 4, 130);
    traco(k, P(curva([[-.36, .3], [-.38, .4], [-.34, .5]], false)), 13, '#f8e6bd', false); const [ax, ay] = P([[.09, -.475]])[0]; adesivo(k, elipse(ax, ay, 66), '#1f7a6d', () => caveira(k, ax, ay - 4, .4, { giro: -.15 }), 4) }); burst.repeat.set(1, 1 / 1.28); burst.offset.set(.5, .68 / 1.28);
  poe(new T.ExtrudeGeometry(f, { depth: .09, bevelSize: .022, bevelThickness: .022, bevelSegments: 3, curveSegments: 18 }), [M({ map: burst }), cor('#6a3a24')], 0, 0, 0, g);
  const creme = cor('#e6d3a4'), cromo = cor('#a9b4b8'), preto = cor('#2a2136'), pau = cor('#c98d4a');
  const escudo = tex(768, 1024, (k, w, h) => { semente(23); const P = (x, y) => [(x + .25) / .6 * w, (.4 - y) / .8 * h]; k.fillStyle = '#e6d3a4'; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 22, ['#d6bf88', '#efe0b8', '#cdb47c'], 260, 26); riscos(k, w, h, 70, '#8a6f45', 3, 120); traco(k, [P(.2, .3), P(.13, .2), P(.16, .12), P(.1, .04)], 6, TINTA, false); traco(k, [P(.16, .12), P(.2, .1)], 5, TINTA, false); traco(k, [P(-.17, .1), P(-.12, .06), P(-.13, -.02)], 6, TINTA, false); { const [x, y] = P(.27, -.33); respingo(k, x, y, 60, 60, '#6b4a2c', 6) } { const [x, y] = P(-.11, .27); forma(k, elipse(x, y, 20, 12), '#4a2f22', 4); forma(k, elipse(x + 4, y + 2, 9, 5), TINTA, 0) } hachura(k, ...P(.12, -.1), 200, 260, 17, 4, '#8a6f45') }); escudo.repeat.set(1 / .6, 1 / .8); escudo.offset.set(.25 / .6, .4 / .8);
  const e = new T.Shape(); e.moveTo(-.1, .33); e.bezierCurveTo(-.2, .4, -.24, .2, -.17, .08); e.bezierCurveTo(-.13, -.02, -.16, -.1, -.13, -.2); e.lineTo(.13, -.2); e.bezierCurveTo(.2, -.36, .34, -.36, .33, -.24); e.bezierCurveTo(.3, -.05, .14, .02, .19, .18); e.bezierCurveTo(.21, .32, .14, .36, .1, .33);
  poe(new T.ExtrudeGeometry(e, { depth: .006, bevelEnabled: false }), [M({ map: escudo }), creme], 0, 0, .114, g);
  // captadores com os seis polos e dois parafusos
  [[.2, '#2a2136'], [.05, '#e6d3a4'], [-.1, '#2a2136']].forEach(([y, c], i) => { const lado = cor(c), frente = M({ map: tex(512, 176, (k, w, h) => { semente(60 + i); k.fillStyle = c; k.fillRect(0, 0, w, h); traco(k, ret(10, 10, w - 20, h - 20), 5, i === 1 ? '#b99f6a' : '#54466c'); for (let j = 0; j < 6; j++) { const x = 81 + j * 70; forma(k, elipse(x, h / 2, 21), '#c3ccd0', 6); traco(k, elipse(x - 2, h / 2 - 2, 11, 11, 3.4, 4.8), 5, '#ffffff', false) } for (const x of [30, w - 30]) { forma(k, elipse(x, h / 2, 9), '#8f9aa0', 4) } riscos(k, w, h, 10, i === 1 ? '#8a6f45' : '#6d6280', 3, 60) }) }); bloco(.2, .066, .026, [lado, lado, lado, lado, frente, lado], 0, y, .128, g).rotation.z = i === 2 ? .09 : 0 });
  // ponte: chapa parafusada, um carrinho por corda com a mola atras, e os furos por onde a corda entra
  const chapaP = M({ map: tex(768, 512, (k, w, h) => { semente(33); k.fillStyle = '#a9b4b8'; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 14, ['#bcc7ca', '#97a3a8'], 380, 24); for (let j = 0; j < 6; j++) { const x = 384 + (j - 2.5) * 89.1; traco(k, [[x, 210], [x, 400]], 15, TINTA, false); for (let q = 0; q < 6; q++) traco(k, [[x - 15, 232 + q * 24], [x + 15, 222 + q * 24]], 7, '#e3eaec', false); forma(k, elipse(x, 436, 21), TINTA, 0); traco(k, elipse(x, 436, 25), 6, '#6f7b82') } for (const x of [42, w - 42]) for (const y of [52, h - 52]) { forma(k, elipse(x, y, 23), '#d3dbdd', 6); traco(k, [[x - 13, y - 8], [x + 13, y + 8]], 7, TINTA, false) } riscos(k, w, h, 22, '#dfe6e8', 4, 90) }) });
  bloco(.25, .15, .018, [cromo, cromo, cromo, cromo, chapaP, cromo], 0, -.302, .122, g); for (let i = 0; i < 6; i++) bloco(.026, .042, .026, cor(i % 2 ? '#c3ccd0' : '#b3bdc2'), XP(i), -.262, .138, g);
  for (const [x, y] of [[.2, -.12], [.245, -.2], [.27, -.285]]) cil(y === -.2 ? .01 : .026, y === -.2 ? .01 : .03, .03, y === -.2 ? cromo : cor('#d6a02f'), x, y, .134, g).rotation.x = Math.PI / 2;
  // braco afinando ate a pestana: madeira clara, friso creme e a escala escura com trastes, marcacoes e desgaste
  const trap = (a, b, y0, y1) => new T.Shape([[-a, y0], [a, y0], [b, y1], [-b, y1]].map(p => new T.Vector2(...p)));
  const escala = tex(352, 2816, (k, w, h) => { semente(6); k.fillStyle = '#5f2f22'; k.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) { const x = ale(0, w), y = ale(-100, h); traco(k, curva([[x, y], [x + ale(-10, 10), y + 170], [x + ale(-10, 10), y + ale(300, 520)]], false), ale(3, 9), ['#74402c', '#4a2219', '#82492f'][i % 3], false) }
    const casa = c => h * (1 - 2 ** (-c / 12)) / .703, meio = c => (casa(c) + casa(c - 1)) / 2;
    for (const c of [1, 2, 3, 4, 5, 7, 9, 12]) for (const x of [70, 128, 186, 244, 292]) if (ale() > .35) forma(k, rasga(elipse(x + ale(-9, 9), meio(c) + ale(-14, 14), ale(12, 24), ale(26, 48), 0, 6.2832, 9), 4, 14), '#a06a44', 0); // onde o dedo gastou
    for (let c = 1; c <= 21; c++) { const y = casa(c); hachura(k, w - 74, y - 34, 74, 30, 12, 3.4); traco(k, [[0, y + 9], [w, y + 9]], 13, TINTA, false); traco(k, [[0, y], [w, y]], 13, '#b7c2c6', false); traco(k, [[14, y - 3], [w - 14, y - 3]], 4.5, '#ffffff', false) }
    for (const c of [3, 5, 7, 9, 12, 15, 17, 19]) for (const x of c === 12 ? [w * .27, w * .73] : [w / 2]) { const y = meio(c), q = c < 13 ? 27 : 20; forma(k, elipse(x, y, q), '#f1e6c8', 7); traco(k, elipse(x, y, q * .55, q * .55, 3.3, 4.9), 6, '#ffffff', false); penas(k, elipse(x, y, q, q, -.5, 1.9), x, y, q * .7, 4, 8) } riscos(k, w, h, 30, '#a06a44', 3, 80) }); escala.repeat.set(1 / .172, 1 / 1.42); escala.offset.set(.5, -.28 / 1.42);
  const reto = d => ({ depth: d, bevelEnabled: false }); poe(new T.ExtrudeGeometry(trap(.084, .068, .28, 1.71), reto(.05)), pau, 0, 0, .066, g); poe(new T.ExtrudeGeometry(trap(.086, .07, .28, 1.7), reto(.008)), creme, 0, 0, .114, g); poe(new T.ExtrudeGeometry(trap(.079, .063, .28, 1.7), reto(.01)), [M({ map: escala }), cor('#5e2a22')], 0, 0, .12, g).castShadow = false;
  bloco(.142, .024, .042, cor('#f3ead0'), 0, 1.711, .118, g); // pestana de osso
  // cabeca: veio da madeira, nome do jogo, quina lascada, tarraxas em linha e ponta de corda sem cortar
  const cab = curva([[-.066, 0], [-.074, .036], [-.108, .068], [-.112, .12], [-.084, .3], [-.054, .47], [-.046, .55], [-.012, .604], [.05, .616], [.104, .582], [.118, .51], [.092, .455], [.088, .39], [.118, .3], [.13, .2], [.114, .1], [.076, .045], [.066, 0]], false, 5);
  const rosto = tex(768, 1638, (k, w, h) => { semente(38); const P = p => p.map(([x, y]) => [(x + .15) / .3 * w, (1 - y / .64) * h]), borda = P(cab); k.fillStyle = '#dda35a'; k.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = ale(0, w), y = ale(0, h); traco(k, curva([[x, y], [x + ale(-16, 16), y + 200], [x + ale(-20, 20), y + 460]], false), ale(4, 10), ['#c98a42', '#edbb76', '#b87a38'][i % 3], false) }
    penas(k, [...borda, borda[0]], w * .5, h * .5, 84, 9, 15, '#8a5428'); lasca(k, P([[.07, .64], [.075, .585], [.1, .56], [.15, .56], [.15, .64]]), { L: 7, amp: 9, passo: 26 }); lasca(k, P([[.108, .24], [.15, .25], [.15, .15], [.112, .17]]), { L: 7, amp: 8, passo: 24 });
    { const [x, y] = P([[.074, .245]])[0]; k.save(); k.translate(x, y); k.rotate(-1.571 + .05); letra(k, nomeJogo.join(' '), 0, 34, 150, 760, '#ffcf2e', 'Pincel', 26); k.restore() } { const [x, y] = P([[.045, .535]])[0]; caveira(k, x, y, .62, { traz: 7 }) } { const p = P([[-.02, .015], [.02, .015], [.013, .085], [0, .1], [-.013, .085]]); forma(k, p, '#2a2136', 9); const [x, y] = P([[0, .034]])[0]; forma(k, elipse(x, y, 11), '#d3dbdd', 5) } }); rosto.repeat.set(1 / .3, 1 / .64); rosto.offset.set(.5, 0);
  poe(new T.ExtrudeGeometry(new T.Shape(cab.map(p => new T.Vector2(...p))), reto(.045)), [M({ map: rosto }), pau], 0, 1.71, .064, g);
  const bronze = cor('#b98a48');
  for (let i = 0; i < 6; i++) { const [x, y] = POSTE(i), z = .112, b = x - .058; cil(.023, .023, .008, cromo, x, y, z, g, 14).rotation.x = Math.PI / 2; cil(.0155, .0155, .018, bronze, x, y, z + .012, g, 12).rotation.x = Math.PI / 2; cil(.0125, .0125, .034, cor('#d3dbdd'), x, y, z + .016, g, 12).rotation.x = Math.PI / 2;
    bloco(.05, .013, .014, cromo, b - .012, y + .003, .088, g); const o = cil(.027, .027, .02, creme, b - .052, y + .004, .088, g, 16); o.rotation.x = Math.PI / 2; o.scale.set(1.15, 1, .78) }
  for (const [i, a] of [[1, [[.03, .03], [.075, .012], [.07, -.03], [.03, -.02]]], [5, [[.02, .05], [-.03, .1], [-.075, .075], [-.05, .035], [-.015, .07]]]]) { const [x, y] = POSTE(i); poe(new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0], ...a].map(([u, v], j) => new T.Vector3(x + u, y + v, .135 + j * .006))), 26, .0022, 4), cromo, 0, 0, 0, g) }
  return g }
// cordas de aco, paradas: as tres graves enroladas em bronze, as agudas lisas. Do furo da ponte ao poste da tarraxa
function cordasDaGuitarra(gt) { const g = new T.Group(); gt.matrixWorld.decompose(g.position, g.quaternion, g.scale); luz.add(g);
  for (let i = 0; i < 6; i++) { const e = [.0034, .0031, .0028, .0021, .0018, .0015][i], n = (i - 2.5) * .0212, [px, py] = POSTE(i), pts = [[XP(i), -.354, .134], [XP(i), -.262, .154], [n, 1.711, .143], [px + .012, py, .134]], total = [0, .088, 2.063, 2.063 + Math.hypot(px - n, py - 1.711)], c = u => { const d = u * total[3], j = d < total[1] ? 0 : d < total[2] ? 1 : 2, v = (d - total[j]) / (total[j + 1] - total[j]); return pts[j].map((a, q) => a + (pts[j + 1][q] - a) * v) }, linha = Array.from({ length: 81 }, (_, j) => c(j / 80));
    // garante um ponto certinho no carrinho e na pestana, onde a corda dobra
    linha[Math.round(total[1] / total[3] * 80)] = pts[1]; linha[Math.round(total[2] / total[3] * 80)] = pts[2];
    [['#1b1022', e + .0023, 1], [i < 3 ? '#cda765' : '#e6edee', e, 2], [i < 3 ? '#f3d9a0' : '#ffffff', e * .34, 3]].forEach(([cr, l, ordem]) => { const o = fita(cr, l, g); o.renderOrder = ordem; estica(o, ordem === 3 ? linha.map(([x, y, z]) => [x - e * .4, y, z]) : linha) }) } }

function logo() { // letras macicas penduradas por correntes, com as seis cordas passando por tras
  const g = new T.Group(); g.position.set(0, 4.62, -3.25); cena.add(g); sinal = g; const n = nomeJogo.length, alt = 2.5 / n;
  const aco = tex(512, 512, (k, w, h) => { semente(3); const faixa = (y, c, a) => { const p = [[0, h], [0, y]]; for (let i = 0; i <= 9; i++) p.push([i * w / 9, y + (i % 2 ? a : -a) * ale(.5, 1.2)]); p.push([w, h]); forma(k, p, c, 0) }; k.fillStyle = '#ffffff'; k.fillRect(0, 0, w, h); faixa(130, '#c9ecf6', 14); faixa(212, '#7cc6e8', 18); faixa(272, '#2c4f9e', 13); faixa(306, '#4a86d0', 16); faixa(372, '#a6dcf2', 16); faixa(440, '#ffffff', 14) });
  const brasa = tex(512, 512, (k, w, h) => { semente(9); const faixa = (y, c, a) => { const p = [[0, h], [0, y]]; for (let i = 0; i <= 11; i++) p.push([i * w / 11, y + (i % 2 ? a : -a) * ale(.6, 1.3)]); p.push([w, h]); forma(k, p, c, 0) }; k.fillStyle = '#fff3b0'; k.fillRect(0, 0, w, h); faixa(96, '#ffd23f', 22); faixa(230, '#ff9a24', 34); faixa(350, '#ee4a2c', 38); faixa(452, '#b51f3e', 22) });
  nomeJogo.forEach((t, i) => { const p = palavra(t, i < (n - 1) / 2 || n === 1 ? 1 : -1), e = Math.min(alt * .84 / 10, 5.7 / p.L), y = ((n - 1) / 2 - i) * alt - 5 * e, v = ([a, b]) => new T.Vector2(a * e, b * e + y);
    const formas = p.letras.map(([fora, ...furos]) => { const s = new T.Shape(fora.map(v)); s.holes = furos.map(h => new T.Path(h.map(v))); return s }), m = (i % 2 ? brasa : aco).clone(); m.repeat.set(1 / 1.6, 1 / (13.5 * e)); m.offset.set(0, -(y - 1.6 * e) / (13.5 * e)); m.needsUpdate = true;
    const cheio = p.letras.map(([fora]) => new T.Shape(fora.map(v)));
    poe(new T.ExtrudeGeometry(cheio, { depth: .1, bevelSize: .085, bevelThickness: .02, bevelSegments: 1, curveSegments: 4 }), [cor(i % 2 ? '#4b1a4e' : '#26235e'), cor(i % 2 ? '#33123a' : '#1a1844')], 0, 0, -.04 - i * .05, g).userData.id = 900 + i;
    poe(new T.ExtrudeGeometry(formas, { depth: .2, bevelEnabled: false }), [M({ map: m, vivo: 1 }), cor(i % 2 ? '#b3263c' : '#3f6fc0')], 0, 0, .1 + i * .06, g).userData.id = 910 + i });
  const elo = cor('#ffc93a'); const p0 = palavra(nomeJogo[0], 1), meia = Math.min(alt * .84 / 10, 5.7 / p0.L) * p0.L * .42; for (const x of [-meia, meia]) for (let i = 0; i < 9; i++) { const a = poe(new T.TorusGeometry(.055, .017, 6, 14), elo, x, 1.36 + i * .1, .02, g); a.scale.y = 1.35; a.rotation.y = i % 2 ? 1.2 : .2 }
  for (let i = 0; i < 6; i++) { const m = poe(new T.PlaneGeometry(50, .05, 200, 1), M({ color: CORES[i], vivo: 1 }), 0, 5.1 - i * .19, -3.8); m.userData.id = 1; m.rotation.z = .012 } }

function monta() {
  PAREDES().forEach((t, i, todas) => { if (i > 3) return; // a ultima pintura e das duas paredes do lado
    poe(new T.PlaneGeometry(10, 7, 40, 28), M({ map: t }), -15 + i * 10, 3.5, -4).userData.id = 800;
    if (i % 3 === 0) { const l = poe(new T.PlaneGeometry(10, 7, 40, 28), M({ map: todas[4] }), i ? PAREDE_D : -16.5, 3.5, 1); l.rotation.y = i ? -Math.PI / 2 : Math.PI / 2; l.castShadow = false } }); semente(7);
  const piso = poe(new T.PlaneGeometry(50, 14, 200, 40), M({ map: chao() }), 0, 0, 2); piso.rotation.x = -Math.PI / 2; const tp = plano(5.2, 2.7, M({ map: tapete() }), .9, .012, -1.7); tp.rotation.x = -Math.PI / 2;
  const couro = M({ map: chapa('#4a3266', ['#523a70', '#422c5c'], 26, 18, '#6f5b8c') }), met = cor('#a9b7bf'), preto = cor('#2f2542'), amarelo = cor('#d6a02f'), cx = M({ map: caixa('#2b4c8f', '#33589f') });
  // amplificador: duas caixas e o cabecote
  for (const y of [.62, 1.82]) { bloco(1.5, 1.18, .62, couro, 2.2, y, -3.35); bloco(1.38, 1.05, .03, [amarelo, amarelo, amarelo, amarelo, M({ map: grade(y < 1) }), amarelo], 2.2, y, -3.03); for (const dx of [-.7, .7]) for (const dy of [-.54, .54]) bloco(.13, .13, .05, met, 2.2 + dx, y + dy, -3.03) }
  bloco(1.5, .5, .5, couro, 2.2, 2.68, -3.38); const alca = poe(new T.TorusGeometry(.2, .025, 6, 14, Math.PI), preto, 2.2, 2.93, -3.38); alca.scale.y = .5;
  const painel = tex(1024, 256, (k, w, h) => { semente(14); k.fillStyle = '#e0b448'; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 16, ['#eac564', '#d3a336'], 400, 20); riscos(k, w, h, 36, '#8a6526', 3, 110); respingo(k, 90, 40, 120, 60, '#8a4a22', 6); traco(k, ret(12, 12, w - 24, h - 24), 6); ['Original', 'Banda', 'Tab', 'Escuta', 'Nível'].forEach((t, i) => { letra(k, t, 156 + i * 144, 218, 42, 132); for (let a = 0; a < 9; a++) { const g = 2.4 + a * .586, x = 156 + i * 144, y = 106; traco(k, [[x + Math.cos(g) * 50, y + Math.sin(g) * 50], [x + Math.cos(g) * 60, y + Math.sin(g) * 60]], 4, TINTA, false) } }) });
  bloco(1.36, .34, .03, [preto, preto, preto, preto, M({ map: painel }), preto], 2.2, 2.68, -3.13);
  for (let i = 0; i < 5; i++) { const x = 1.727 + i * .191; cil(.042, .05, .05, cor('#d8323c'), x, 2.71, -3.09).rotation.x = Math.PI / 2; const g = new T.Group(); g.position.set(x, 2.71, -3.06); cena.add(g); bloco(.013, .04, .006, cor('#fff3d2'), 0, .022, 0, g); g.userData.v = 0; g.rotation.z = 2.4; giros.push(g) }
  cil(.026, .026, .03, M({ color: '#ff5a3a', vivo: 1 }), 2.8, 2.7, -3.1).rotation.x = Math.PI / 2;
  // garrafas vazias: em cima do cabecote, no chao e uma tombada
  const vidroV = cor('#2f6b3e'), vidroM = cor('#7a4524'), rotulo = M({ map: tex(256, 128, (k, w, h) => { semente(40); k.fillStyle = '#e9dcb8'; k.fillRect(0, 0, w, h); traco(k, ret(6, 8, w - 12, h - 16), 5, '#b3302f'); for (const x of [64, 192]) caveira(k, x, 62, .34) }, 2, 1) });
  const garrafa = (x, y, z, v, deitada) => { const g = new T.Group(); g.position.set(x, y, z); if (deitada) { g.rotation.set(Math.PI / 2, 0, deitada); g.position.y += .058 } cena.add(g); poe(new T.LatheGeometry([[0, 0], [.056, 0], [.058, .02], [.058, .17], [.05, .205], [.024, .25], [.021, .33], [.027, .335], [.027, .355], [0, .355]].map(p => new T.Vector2(...p)), 20), v, 0, 0, 0, g); poe(new T.CylinderGeometry(.0595, .0595, .09, 20, 1, true), rotulo, 0, .1, 0, g) };
  garrafa(2.72, 2.93, -3.32, vidroV); garrafa(1.62, 2.93, -3.42, vidroM); garrafa(3.2, 0, -2.75, vidroM); garrafa(3.42, 0, -3, vidroV); garrafa(-3.05, 0, -2.5, vidroV); garrafa(1.9, .02, -2.1, vidroV, 1.1);
  // guitarra no suporte
  const nG = cena.children.length, gt = guitarra(); gt.position.set(.72, .98, -2.35); gt.rotation.set(-.13, -.2, .07); cena.add(gt); for (const x of [.5, .95]) { cil(.022, .022, .62, met, x, .31, -2.44); bloco(.04, .035, .34, met, x, .33, -2.3); bloco(.04, .035, .5, met, x, .02, -2.3) }
  escala(nG, .7, [.72, -2.35], [1.05, -2.35]); gt.updateWorldMatrix(true, false); cordasDaGuitarra(gt);
  // bateria
  const nB = cena.children.length, casco = M({ map: chapa('#b52f33', ['#c23f3a', '#a5272e'], 30, 14, '#e2b48c') }), pele = cor('#e9dcb8');
  const bb = cil(.46, .46, .5, casco, -1.15, .47, -3.05, cena, 36); bb.rotation.x = Math.PI / 2; poe(new T.CircleGeometry(.43, 36), M({ map: tex(512, 512, k => { semente(2); k.fillStyle = '#ecdfbd'; k.fillRect(0, 0, 512, 512); pinceladas(k, 512, 512, 18, ['#dccb9f', '#f3e8cb'], 260, 24); respingo(k, 256, 380, 200, 120, '#8a6a4a', 5); riscos(k, 512, 512, 24, '#a08a62', 2.4, 90); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; forma(k, [[256 + Math.cos(a - .1) * 170, 256 + Math.sin(a - .1) * 170], [256 + Math.cos(a) * 246, 256 + Math.sin(a) * 246], [256 + Math.cos(a + .1) * 170, 256 + Math.sin(a + .1) * 170]], '#d6a02f', 5) } logo2d(k, 256, 256, 330, ['#2f62b0', '#c4342f']); traco(k, [[404, 122], [378, 140], [388, 158], [360, 178]], 6, TINTA, false); for (const g of [.5, -.9]) forma(k, rasga(em(392, 144, 1, g)(ret(-46, -11, 92, 22)), 2, 12), '#c9cdd6', 4) }) }), -1.15, .47, -2.795); poe(new T.TorusGeometry(.46, .026, 8, 36), amarelo, -1.15, .47, -2.8);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .3; bloco(.05, .05, .1, met, -1.15 + Math.cos(a) * .47, .47 + Math.sin(a) * .47, -2.82).rotation.z = a }
  for (const [x, y, z, r, a] of [[-1.38, 1.12, -3.05, .18, .22], [-.93, 1.12, -3.05, .18, .22], [-.42, .62, -2.95, .24, .3], [-1.92, .76, -2.8, .2, .15]]) { cil(r, r, a, casco, x, y, z).rotation.x = .2; for (const [d, c, e] of [[a / 2, amarelo, .03], [a / 2 + .012, pele, .012]]) { const p = cil(r * (c === pele ? .93 : 1.05), r * (c === pele ? .93 : 1.05), e, c, x, y + d, z + .03); p.rotation.x = .2 } if (y < 1) cil(.018, .018, y, met, x, y / 2, z - .05) } cil(.025, .025, .4, met, -1.15, 1, -3.1);
  const prato = M({ map: tex(256, 256, k => { semente(17); k.fillStyle = '#d9a530'; k.fillRect(0, 0, 256, 256); respingo(k, 128, 128, 130, 90, '#8a5a1c', 5); for (const r of [40, 70, 100]) traco(k, elipse(128, 128, r), 3, '#c07a1c'); traco(k, elipse(128, 128, 84, 84, 3.6, 4.6), 10, '#fff6cf', false) }), side: T.DoubleSide }); for (const [x, y, z, r] of [[-1.98, 1.62, -3.2, .34], [-.2, 1.72, -3.25, .38], [-2.15, 1.12, -2.6, .22]]) { cil(.015, .018, y, met, x, y / 2, z); const p = cil(.04, r, .05, prato, x, y, z, cena, 32); p.rotation.set(.26, 0, .1); for (const d of [-.25, .25]) { const t = cil(.012, .012, .5, met, x + d * .7, .13, z); t.rotation.z = d * 4 } }
  escala(nB, 1.5, [-1.15, -3.05], [-.85, -2.95]);
  // cartazes
  for (let i = 0; i < COR_LUGAR.length; i++) { const canvas = document.createElement('canvas'); canvas.width = 960; canvas.height = 1400; const t = new T.CanvasTexture(canvas); t.anisotropy = 8;
    const m = plano(1.1, 1.6, M({ map: t }), -14.3 + i * 1.55, 1.85 + (i % 2 ? -.04 : .05), -3.96); m.rotation.z = [.02, -.025, .015, -.02, .03, -.012, .022, -.018][i]; m.userData.i = i; cartazes.push({ m, canvas, tex: t });
    for (const dx of [-.5, .5]) { const f = plano(.24, .085, cor(CORES[(i + 2) % 6]), m.position.x + dx, m.position.y + .78, -3.95); f.rotation.z = dx < 0 ? .7 : -.7 } }
  // quadro negro na parede da direita, com moldura, canaleta, gizes e apagador
  // porta do quarto (treino), na parede da esquerda: luz acesa la dentro, aviso torto e fita
  { const [z, w, h] = PORTA, X = -16.5, L = 700, A = Math.round(L * h / w), face = tex(L, A, (k, W, H) => { semente(53); k.fillStyle = '#c4342f'; k.fillRect(0, 0, W, H); pinceladas(k, W, H, 40, ['#d2433a', '#a92a2c'], 460, 40); for (const [x, y, l, a] of [[80, 760, 240, 400], [380, 760, 240, 400]]) { forma(k, ret(x, y, l, a), '#a3262a', 11); hachura(k, x + l * .5, y + 10, l * .45, a - 20, 26, 5, '#5e1219') } riscos(k, W, H, 34, '#7e1c22', 6, 130);
      k.save(); k.translate(350, 400); k.rotate(-.06); forma(k, ret(-236, -210, 484, 440), 'rgba(16,8,28,.5)', 0); forma(k, ret(-242, -222, 484, 440), '#fbeccb', 11); letra(k, 'NÃO', 0, -104, 112, 420, TINTA, 'Pincel'); letra(k, 'PERTURBE', 0, -14, 92, 430, '#c4342f', 'Pincel'); caveira(k, 0, 106, .62, { traz: 9 }); for (const s of [-1, 1]) { k.save(); k.translate(s * 226, -206); k.rotate(s * .7); forma(k, ret(-62, -20, 124, 40), '#ffc93a', 8); k.restore() } k.restore();
      forma(k, elipse(626, 690, 30), '#ffe27a', 9); forma(k, ret(0, H - 26, W, 26), '#ffe27a', 0) });
    const lado = (a, b, c, d) => { const q = poe(new T.PlaneGeometry(a, b, 4, 8), M({ map: d, vivo: 1 }), X + .05 + c, b / 2, z); q.rotation.y = Math.PI / 2; q.castShadow = false }, batente = tex(256, 512, (k, W, H) => { semente(54); k.fillStyle = '#ffc93a'; k.fillRect(0, 0, W, H); riscos(k, W, H, 30, '#a8693a', 5, 80); traco(k, ret(3, 3, W - 6, H - 6), 9) });
    lado(w + .36, h + .18, 0, batente); lado(w, h, .05, face) }
  { const X = PAREDE_D - .04, [y, z] = QUADRO, w = QUADRO[2], h = QUADRO[3], mold = M({ map: tex(512, 128, (k, w, h) => { semente(27); k.fillStyle = '#a8693a'; k.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const y = ale(8, h - 8); traco(k, curva([[0, y], [w / 2, y + ale(-9, 9)], [w, y]], false), 4, '#6d3d20', false) } riscos(k, w, h, 14, '#dcae7c', 3, 60) }) });
    const c = document.createElement('canvas'); c.width = QL; c.height = QA; quadroN = { c, t: new T.CanvasTexture(c) }; quadroN.t.anisotropy = 8; const q = plano(w, h, M({ map: quadroN.t, vivo: 1 }), X, y, z); q.rotation.y = -Math.PI / 2; q.castShadow = false;
    for (const s of [-1, 1]) { bloco(.09, .13, w + .26, mold, X - .02, y + s * (h / 2 + .06), z).castShadow = false; bloco(.09, h, .13, mold, X - .02, y, z + s * (w / 2 + .06)).castShadow = false; } bloco(.2, .045, w * .96, mold, X - .11, y - h / 2 - .14, z);
    CORES.forEach((a, i) => { const g = cil(.021, .021, i % 2 ? .2 : .14, cor(a), X - .13 - (i % 3) * .02, y - h / 2 - .097, z - 1.5 + i * .3); g.rotation.set(Math.PI / 2, 0, .3 - i * .13) }); bloco(.11, .08, .3, cor('#e6d3a4'), X - .12, y - h / 2 - .08, z + 1.35); bloco(.11, .035, .3, cor('#4a3266'), X - .12, y - h / 2 - .03, z + 1.35) }
  // caixote de discos
  bloco(1.5, .75, .8, [cx, cx, cx, cx, M({ map: caixote() }), cx], 5.3, .375, -3.2); const mad = M({ map: tex(512, 128, (k, w, h) => { semente(19); k.fillStyle = '#e09a4e'; k.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { const y = ale(14, h - 14); traco(k, curva([[ale(0, 90), y], [w / 2, y + ale(-9, 9)], [w - ale(0, 90), y]], false), 4, '#9a5426', false) } }) });
  for (const z of [-3.52, -2.86]) for (const y of [.84, 1.0]) bloco(1.1, .13, .03, mad, 5.3, y, z); for (const x of [4.76, 5.84]) bloco(.04, .32, .7, mad, x, .92, -3.19);
  for (let i = 0; i < 6; i++) { semente(50 + i); const c = CORES[i % 6], b = cor(c), lado = cor('#fff3d2'), arte = M({ map: tex(512, 512, k => { k.fillStyle = c; k.fillRect(0, 0, 512, 512); const q = (i + 3) % 4, o = CORES[(i + 2) % 6]; if (q === 0) { for (let j = 0; j < 12; j++) { const a = j / 12 * 6.283; forma(k, [[256, 256], [256 + Math.cos(a) * 400, 256 + Math.sin(a) * 400], [256 + Math.cos(a + .26) * 400, 256 + Math.sin(a + .26) * 400]], '#fff3d2', 0) } caveira(k, 256, 262, 1.3, { moicano: '#c4342f', traz: 6 }) } else if (q === 1) for (let y = 60; y < 460; y += 92) traco(k, curva([[30, y], [150, y + 46], [270, y - 10], [390, y + 46], [490, y]], false), 34, '#fff3d2', false); else if (q === 2) { forma(k, elipse(256, 250, 170), o, 10); forma(k, [[290, 60], [160, 280], [250, 280], [210, 450], [370, 210], [270, 210]], '#fff3d2', 10) } else { forma(k, ret(80, 80, 352, 352), '#fff3d2', 9); letra(k, '♪', 256, 370, 330, 400, o, 'Pincel', 18) } traco(k, elipse(256, 256, 214), 3, 'rgba(27,16,34,.35)'); riscos(k, 512, 512, 26, '#e9dcb8', 3, 70); for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) lasca(k, elipse(x, y, 38, 30, 0, 6.2832, 9), { L: 4, amp: 6, fundo: '#e9dcb8', veio: '#c9b38c' }); traco(k, ret(6, 6, 500, 500), 12) }) });
    const d = bloco(.92 - ale(0, .06), .74, .03, [b, lado, lado, b, arte, b], 5.3 + ale(-.03, .03), 1.15 + ale(-.03, .04), -3.42 + i * .092); d.rotation.set(-.06 - i * .022, 0, ale(-.03, .03)) }
  // case de turne com os patches das conquistas: quinas de metal, fechos, rodinhas e alca
  { const [x, y, z, w, h] = CASE, c = document.createElement('canvas'); c.width = CL; c.height = CA; malote = { c, t: new T.CanvasTexture(c) }; malote.t.anisotropy = 8; const lado = M({ map: chapa('#33283f', ['#3d3049', '#2b2136'], 26, 18, '#6f5b8c') });
    bloco(w + .1, h + .1, .7, lado, x, y, z - .36); plano(w, h, M({ map: malote.t, vivo: 1 }), x, y, z).castShadow = false;
    for (const a of [-1, 1]) { bloco(.07, h + .16, .1, met, x + a * (w / 2 + .05), y, z - .02); bloco(w + .16, .07, .1, met, x, y + a * (h / 2 + .05), z - .02); for (const b of [-1, 1]) { bloco(.2, .2, .14, amarelo, x + a * (w / 2 + .01), y + b * (h / 2 + .01), z - .02); cil(.02, .02, .02, preto, x + a * (w / 2 + .01), y + b * (h / 2 + .01), z + .055).rotation.x = Math.PI / 2 }
      cil(.07, .07, .06, preto, x + a * w * .38, .07, z - .2).rotation.z = Math.PI / 2; bloco(.16, .1, .05, amarelo, x + a * w * .28, y + h / 2 + .12, z - .1) } const al = poe(new T.TorusGeometry(.19, .03, 6, 14, Math.PI), preto, x, y + h / 2 + .08, z - .36); al.scale.y = .55 }
  // TV de tubo: mostra quantos G ja foram ganhos
  const TX = 9.95;
  bloco(1.7, .6, .9, M({ map: caixa('#8a2f7a', '#9a3a88') }), TX, .3, -3.2); bloco(1.42, 1.12, .75, M({ map: chapa('#c9602a', ['#d56e34', '#b95424'], 26, 26, '#e9b07c') }), TX, 1.16, -3.3); bloco(1.3, 1.0, .04, cor('#4a3560'), TX, 1.16, -2.92);
  const ct = document.createElement('canvas'); ct.width = 320; ct.height = 240; telaTV = { c: ct, t: new T.CanvasTexture(ct), n: '' }; plano(1.12, .84, M({ map: telaTV.t, vivo: 1 }), TX, 1.17, -2.895).castShadow = false;
  for (const x of [0, .06, .12]) cil(.022, .026, .03, amarelo, TX + .42 + x, .69, -2.9).rotation.x = Math.PI / 2; for (const x of [-.25, .25]) { cil(.012, .012, .7, met, TX + x, 2.02, -3.3).rotation.z = -x * 2; poe(new T.SphereGeometry(.04, 12, 8), cor('#e23a3f'), TX + x * 1.7, 2.35, -3.3) }
  logo();
  // refletores (parados e sem facho: Francisco nao gostou das luzes passando), cabos e a luz que faz as sombras
  bloco(26, .07, .07, preto, -1, 6.42, -2.4); for (const [x, c, a] of [[-3.7, CORES[0], .3], [-1.3, CORES[1], .14], [1.5, CORES[4], -.14], [3.9, CORES[3], -.3], [-8, CORES[2], .15], [6.8, CORES[5], -.1]]) { const r = cil(.13, .2, .36, cor(c), x, 6.12, -2.4); r.rotation.z = a; }
  for (const v of [[[1.05, .02, -2.2], [1.5, .02, -.9], [2.6, .02, -1.6], [2.5, .04, -3]], [[-1, .02, -2.6], [-2.6, .02, -1.2], [-4, .02, -2.4], [-6, .02, -3.7]]]) poe(new T.TubeGeometry(new T.CatmullRomCurve3(v.map(p => new T.Vector3(...p))), 40, .022, 6), preto, 0, 0, 0);
  const sol = new T.DirectionalLight('#fff', 1 * Math.PI); sol.position.set(-5.4, 9.5, 10); sol.target.position.set(-1.4, 1, -4); sol.castShadow = true; sol.shadow.mapSize.set(4096, 1536); Object.assign(sol.shadow.camera, { left: -16, right: 13, top: 6.5, bottom: -5, near: 2, far: 30 }); sol.shadow.bias = -.004; sol.shadow.normalBias = .012; cena.add(sol, sol.target);
  U.fP.value = FOCOS.map(f => new T.Vector3(...f[0])); U.fD.value = FOCOS.map(f => new T.Vector3(...f[1]).sub(new T.Vector3(...f[0])).normalize()); U.fC.value = FOCOS.map(([a, b, r]) => Math.cos(Math.atan(r / new T.Vector3(...a).distanceTo(new T.Vector3(...b)))));
  // cada peca tem um numero: e assim que o contorno sabe onde uma termina e a outra comeca
  let n = 0; cena.traverse(o => { if (!o.isMesh) return; const id = o.userData.id || ++n; o.geometry.setAttribute('aid', new T.BufferAttribute(new Float32Array(o.geometry.attributes.position.count).fill(id), 1)) }) }

// ---------- cameras ----------
let cartaz = 0;
const LUGAR = {
  titulo: () => [[0, 1.9, 5.2], [0, 3.02, -4]], inicio: () => [MEIO, frente(...aponta(apontado))],
  carreira: () => { const x = cartazes[cartaz].m.position.x; return [[x + .8, 1.84, -1.5], [x + .86, 1.82, -4]] },
  lib: () => [[5.75, 1.95, -.7], [6.05, 1.15, -3.3]], conq: () => { const [x, y, z, w, h] = CASE, t = Math.tan(cam.fov * Math.PI / 360), m = Math.max((h / 2 + .13) / .9, (w + .24) / cam.aspect / .97), l = x + m * cam.aspect * .5; return [[l, y - m * .05, z + m / t], [l, y - m * .05, z]] }, // o case fica na metade esquerda da tela
  treino: () => [[-13.2, 1.75, PORTA[0]], [-16.5, 1.75, PORTA[0]]],
  tplacar: () => { const [y, z, w, h] = QUADRO, t = Math.tan(cam.fov * Math.PI / 360), d = Math.max((h / 2 + .16) / .84, (w / 2 + .16) / cam.aspect / .97) / t; return [[PAREDE_D - .04 - d, y - .1, z], [PAREDE_D, y - .1, z]] }, tsom: () => [[1.7, .97, -1], [1.62, .83, -2.39]], opcoes: () => [[2.95, 2.6, -1.1], [3.05, 2.45, -3.2]],
};
// No menu a pessoa fica parada no meio da sala e so vira a cabeca para o canto da opcao marcada; ao confirmar, anda ate la
const MEIO = [0, 1.7, 2.6], OBJ = { carreira: [-6.6, 1.75, -4], treino: [-16.5, 1.7, PORTA[0]], lib: [5.3, 1.15, -3.2], conq: [8.5, 1.35, -3.2], tplacar: [PAREDE_D, 2.1, QUADRO[1]], tsom: [1.05, 1.05, -2.35], opcoes: [2.2, 1.75, -3.2] };
// o painel do menu cobre a esquerda: vira um pouco menos para o alvo cair no meio do que sobra da tela
function aponta(nome) { const o = OBJ[nome], x = o[0] - MEIO[0], z = MEIO[2] - o[2]; return [Math.atan2(x, z) - Math.atan(.4 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect), Math.atan2(o[1] - MEIO[1], Math.hypot(x, z))] }
const frente = (vira, sobe) => [MEIO[0] + Math.sin(vira) * Math.cos(sobe) * 7, MEIO[1] + Math.sin(sobe) * 7, MEIO[2] - Math.cos(vira) * Math.cos(sobe) * 7];
const v3 = a => new T.Vector3(...a);
export function vai(nome, k) {
  if (k !== undefined) cartaz = k; if (!LUGAR[nome]) return 0; if (!pronta) { onde = nome; return 0 } const [p, m] = LUGAR[nome]().map(v3), d = cam.position.distanceTo(p); onde = nome; giro = [0, 0]; sujo = 3;
  if (semAnimar.matches || !ativo) { voo = null; cam.position.copy(p); mira.copy(m); return 0 }
  voo = { p0: cam.position.clone(), m0: mira.clone(), p, m, t: performance.now(), dur: Math.min(1500, 560 + d * 105) }; return voo.dur } // quanto demora a chegar: a folha espera
export const olha = nome => { if (!OBJ[nome]) return; apontado = nome; sujo = 3; if (onde !== 'inicio' || !pronta) return; const m = v3(LUGAR.inicio()[1]); if (voo) voo.m = m; else if (semAnimar.matches) mira.copy(m) };

export const gira = v => giros.forEach((g, i) => { g.userData.v = v[i] ?? 0, sujo = 3 });
// os patches vao colados no case, 5 por linha; lista de [id, ganho]
const cela = i => [30 + i % 5 * 332, 30 + Math.floor(i / 5) * 310, 332, 310];
export function escreveCase(lista, g) { if (!malote) return; const k = malote.c.getContext('2d'); semente(71); k.fillStyle = FUNDO_CASE; k.fillRect(0, 0, CL, CA); pinceladas(k, CL, CA, 40, ['#3a2e47', '#2d2339'], 620, 60); riscos(k, CL, CA, 60, '#4d3f5c', 4, 170); riscos(k, CL, CA, 26, '#221a2c', 4, 120);
  lista.forEach(([id, ab], i) => { const [x, y, w, h] = cela(i); pintaPatch(k, x + w / 2, y + h / 2, 1.34, id, ab, ab ? [-.06, .05, .02, -.04, .07, -.02][i * 7 % 6] : 0) }); malote.t.needsUpdate = true; telaTV.g = g; sujo = 3 }
// onde fica na tela cada patch, com a camera parada na frente do case
export function celulas() { if (!gl) return null; const c = cam.clone(), [p, m] = LUGAR.conq().map(v3), [x, y, z, w, h] = CASE; c.position.copy(p); c.lookAt(m); c.updateMatrixWorld(); const q = (a, b) => { const v = new T.Vector3(x - w / 2 + a / CL * w, y + h / 2 - b / CA * h, z).project(c); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight] }; return TODOS.map((_, i) => { const [a, b, l, t] = cela(i), [x0, y0] = q(a, b), [x1, y1] = q(a + l, b + t); return [x0, y0, x1 - x0, y1 - y0] }) }
export function olhaDe(p, m) { voo = null; cam.position.set(...p); mira.set(...m); sujo = 3 } // so para o teste fotografar de perto
export const quadros = () => gl?.info.render.frame ?? 0; // para o teste saber se o desenho esta parado
// o placar de lideres vai escrito no quadro; dados vem prontos do menu
export function escreveQuadro(d) { if (!quadroN) return; pintaQuadro(quadroN.c, d, CORES); quadroN.t.needsUpdate = true; sujo = 3 }
// onde fica na tela cada botao desenhado no quadro
function naTela() { const c = cam.clone(), [p, m] = LUGAR.tplacar().map(v3); c.position.copy(p); c.lookAt(m); c.updateMatrixWorld(); const [y, z, w, h] = QUADRO; return (a, b) => { const v = new T.Vector3(PAREDE_D - .04, y + h / 2 - b / QA * h, z - w / 2 + a / QL * w).project(c); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight] } }
export function botoesQuadro() { const q = naTela(); return Object.fromEntries(Object.entries(BOTOES).map(([i, [a, b, l, t]]) => { const [x0, y0] = q(a, b), [x1, y1] = q(a + l, b + t); return [i, [x0, y0, x1 - x0, y1 - y0]] })) }
export const cantosQuadro = () => { const q = naTela(); return [...q(0, 0), ...q(QL, QA)] }
export const liga = x => { ativo = x; sujo = 3 };
export function pega(x, y) { if (!gl) return -1; const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), cam); return r.intersectObjects(cartazes.map(c => c.m))[0]?.object.userData.i ?? -1 }
const macio = u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
function desenhaTV() { const g = (telaTV.g || 0) + ' G'; if (telaTV.n === g) return; telaTV.n = g; const k = telaTV.c.getContext('2d'); k.fillStyle = '#0c3b34'; k.fillRect(0, 0, 320, 240); k.fillStyle = '#8dffc0'; k.textAlign = 'center'; k.font = '48px "TV"'; k.fillText('CONQUISTAS', 160, 82); k.fillStyle = '#ffe04a'; k.font = '92px "TV"'; k.fillText(g, 160, 170); k.fillStyle = 'rgba(0,20,20,.22)'; for (let y = 0; y < 240; y += 5) k.fillRect(0, y, 320, 2); telaTV.t.needsUpdate = true }
// Placa lenta: baixa a resolucao do fundo aos poucos em vez de engasgar o menu
let fator = 1, lentos = 0; function mede(d) { if (d > 400) return; lentos = d > 24 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 45 && fator > .5) { fator -= .17; lentos = 0; tamanho() } }
// O desenho e fixo: so redesenha quando a camera viaja ou um botao do amplificador gira
const parede0 = new T.Vector3(), raioC = new T.Vector3();
function quadro(ms) {
  requestAnimationFrame(quadro); if (!ativo || document.hidden || ms - antes < 15) return; const passou = ms - antes, dt = Math.min(.25, passou / 1000); antes = ms;
  let falta = [0, 0], agora; if (onde === 'inicio' && !voo) { const d = mira.clone().sub(cam.position).normalize(); agora = [Math.atan2(d.x, -d.z), Math.asin(d.y)]; falta = aponta(apontado).map((a, i) => a - agora[i]) }
  const virando = falta.some(a => Math.abs(a) > 4e-4) || giro.some(v => Math.abs(v) > 1e-3);
  if (!sujo && !voo && !virando && giros.every(g => Math.abs(2.4 - 4.8 * g.userData.v - g.rotation.z) < .004)) { seguidos = 0; return }
  if (sujo) sujo--; if (seguidos++ > 2) mede(passou);
  if (seguidos > 1) { cam.getWorldDirection(raioC); parede0.copy(cam.position).addScaledVector(raioC, (-4 - cam.position.z) / Math.min(-.2, raioC.z)).project(cam) } const px = parede0.x, py = parede0.y; if (seguidos > 1) parede0.unproject(cam);
  if (voo) { const u = Math.min(1, (performance.now() - voo.t) / voo.dur), e = macio(u); cam.position.lerpVectors(voo.p0, voo.p, e); mira.lerpVectors(voo.m0, voo.m, e); if (u === 1) voo = null }
  else if (virando) { const h = Math.min(dt, .05); giro = giro.map((v, i) => v + (42 * falta[i] - 13 * v) * h); mira.set(...frente(...agora.map((a, i) => a + giro[i] * h))) } // sai devagar, vira e assenta
  cam.lookAt(mira); cam.updateMatrixWorld();
  if (seguidos > 1) { parede0.project(cam); U.ancora.value.x += (parede0.x - px) * 540 * cam.aspect; U.ancora.value.y += (parede0.y - py) * 540 } // quanto a parede andou na tela
  giros.forEach(g => { g.rotation.z += (2.4 - 4.8 * g.userData.v - g.rotation.z) * .18 }); desenhaTV();
  gl.setRenderTarget(tinta); gl.render(cena, cam); gl.setRenderTarget(null); gl.render(folhaTinta, camTinta); gl.autoClear = false; gl.render(luz, cam); gl.autoClear = true }
function tamanho() { const h = Math.min(innerHeight * devicePixelRatio, 1440); gl.setPixelRatio(h / innerHeight * fator); gl.setSize(innerWidth, innerHeight, false); const d = gl.getDrawingBufferSize(new T.Vector2()); tinta.setSize(d.x, d.y); folhaTinta.children[0].material.uniforms.tam.value.copy(d); cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 1.4 ? 58 : 46; cam.updateProjectionMatrix(); if (onde && !voo) { const [p, m] = LUGAR[onde]().map(v3); cam.position.copy(p); mira.copy(m) } sujo = 3 }
export async function comeca(canvas, nome) {
  if (nome) nomeJogo = nome.map(t => t.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase());
  try { gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default' }) } catch { canvas.hidden = true; return false }
  // logo na abertura o navegador pode ainda nao conhecer a fonte e devolver uma lista vazia: insiste ate ela existir
  await Promise.all(['40px Pincel', '40px "TV"', '40px Marcador', '40px Mao'].map(async f => { for (let i = 0; i < 60; i++) { if ((await document.fonts.load(f).catch(() => [])).length) return; await new Promise(r => setTimeout(r, 50)) } }));
  gl.outputColorSpace = T.LinearSRGBColorSpace; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
  tinta = new T.WebGLRenderTarget(4, 4, { count: 2, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); Object.assign(tinta.textures[1], { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  camTinta = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); folhaTinta = new T.Scene(); const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: { tCor: { value: tinta.textures[0] }, tDados: { value: tinta.textures[1] }, tam: { value: new T.Vector2() }, ancora: U.ancora }, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: FOLHA, depthTest: false, depthWrite: false })); q.frustumCulled = false; folhaTinta.add(q);
  cena = new T.Scene(); cena.background = new T.Color('#2a1838'); luz = new T.Scene(); cam = new T.PerspectiveCamera(46, 2, .05, 40); const t0 = performance.now(); monta(); pronta = true; performance.measure('monta', { start: t0 }); gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true;
  const la = onde; onde = ''; tamanho(); onde = la; addEventListener('resize', tamanho);
  const [p, m] = LUGAR[onde]().map(v3); cam.position.copy(p); mira.copy(m); ativo = !canvas.classList.contains('fora'); requestAnimationFrame(quadro); return true }
