// Camarim desenhado por tras dos menus: a cena tem volume e camera, mas tudo sai em tinta chapada com contorno de nanquim.
// Passo 1 pinta as cores (e guarda quem e quem); passo 2 traca os contornos; passo 3 poe luz e cordas por cima. Gera app/cena.js: npm run cena
import * as T from 'three';
import { TINTA, ale, semente, ret, elipse, curva, traco, forma, dentro, hachura, pinceladas, letra } from './traco.mjs';
import { palavra } from './logo.mjs';
import { pintaCartaz } from './cartazes.mjs';
T.ColorManagement.enabled = false; // a cor do pincel vai direto para a tela
const CORES = ['#3aa657', '#d9434a', '#f0c62c', '#3f82dd', '#f08a24', '#9558d6'];
const COR_LUGAR = [...CORES, '#22a6a0', '#e2559a']; // um cartaz por lugar da carreira
let gl, cena, luz, cam, tinta, folhaTinta, camTinta, nomeJogo = ['STEEL', 'HERO'], mira = new T.Vector3(), alvoOlho = new T.Vector3(), voo = null, ativo = false, onde = 'titulo', espia = null, tocada = { i: -1, t: 0 }, mouse = [0, 0], suave = [0, 0], antes = 0, cartazes = [], cordas = [], feixes = [], valvula, telaTV, giros = [], notas = [], brilhos = [], sinal;
const semAnimar = matchMedia('(prefers-reduced-motion:reduce)');

// ---------- texturas pintadas ----------
function tex(w, h, f, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d'); f(k, w, h); k.globalAlpha = 1;
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t }
const chapa = (cor, claros, esp = 26, n = 26) => tex(512, 512, (k, w, h) => { k.fillStyle = cor; k.fillRect(0, 0, w, h); pinceladas(k, w, h, n, claros, 260, esp) });
const parede = () => tex(2048, 1434, (k, w, h) => { // reboco pintado, com o tijolo aparecendo onde caiu
  semente(21); k.fillStyle = '#2e8f96'; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 150, ['#2a868f', '#36999c', '#2b8a90'], 420, 46);
  for (const [cx, cy, n] of [[300, 330, 4], [1240, 250, 5], [1760, 640, 4], [700, 700, 5], [170, 900, 3], [1330, 930, 3]]) {
    const borda = curva(Array.from({ length: 11 }, (_, i) => { const a = i / 11 * 6.283, r = ale(.78, 1.12); return [cx + Math.cos(a) * r * n * 42, cy + Math.sin(a) * r * n * 24] }), true, 4);
    forma(k, borda.map(([x, y]) => [x + 6, y + 9]), '#1c5a68', 0); forma(k, borda, '#5a2440', 0); dentro(k, borda, () => { for (let y = -5; y < 6; y++) for (let x = -4; x < 5; x++) forma(k, ret(cx + x * 84 + (y & 1) * 42 + ale(-3, 3), cy + y * 36 + ale(-2, 2), 76, 29), ['#e2673f', '#d4553a', '#ee7d4b'][Math.floor(ale(0, 3))], 3.4) }); traco(k, borda, 7) }
  for (let i = 0; i < 8; i++) { let x = ale(100, w - 100), y = ale(80, h * .6), p = [[x, y]]; for (let j = 0; j < 5; j++) p.push([x += ale(-34, 34), y += ale(14, 40)]); traco(k, p, 4, '#1c5a68', false) }
  const y = h - 205; k.fillStyle = '#6b2f6e'; k.fillRect(0, y, w, 205); pinceladas(k, w, 1, 0, [], 1, 1); for (let x = 0; x < w; x += 128) { k.fillStyle = (x / 128) % 2 ? '#753678' : '#672c6a'; k.fillRect(x, y, 128, 205); traco(k, [[x, y + 6], [x + ale(-2, 2), h]], 5, TINTA, false) }
  k.fillStyle = '#f0a83a'; k.fillRect(0, y - 26, w, 28); traco(k, [[0, y - 27], [w, y - 27]], 6, TINTA, false); traco(k, [[0, y + 3], [w, y + 3]], 7, TINTA, false) }, 5, 1);
const chao = () => tex(1024, 1024, (k, w, h) => { semente(5); for (let i = 0; i < 6; i++) { const y = i * h / 6, H = h / 6; k.fillStyle = ['#c67a3e', '#b96d36', '#d08646', '#bd7139', '#c97f42', '#b2672f'][i]; k.fillRect(0, y, w, H); for (let j = 0; j < 6; j++) { const a = y + ale(20, H - 20), x = ale(0, w * .7); traco(k, curva([[x, a], [x + 90, a + ale(-9, 9)], [x + 200, a + ale(-6, 6)], [x + ale(260, 330), a]], false), 3.4, '#7d3f22', false) } traco(k, [[0, y + 2], [w, y + 2]], 7, TINTA, false); const x = ale(120, w - 120); traco(k, [[x, y], [x, y + H]], 7, TINTA, false); for (const d of [-22, 22]) for (const e of [30, H - 30]) forma(k, elipse(x + d, y + e, 5), TINTA, 0) } }, 8.4, 2.4);
const tapete = () => tex(1024, 640, (k, w, h) => { semente(8); forma(k, ret(0, 0, w, h), '#ffc93a', 0); forma(k, ret(26, 26, w - 52, h - 52), '#26316f', 7); forma(k, ret(86, 86, w - 172, h - 172), '#ffc93a', 7); forma(k, ret(102, 102, w - 204, h - 204), '#d8323c', 6);
  for (let i = 0; i < 24; i++) forma(k, elipse(70 + i * 38.5, 57, 9), '#ff8a4a', 3), forma(k, elipse(70 + i * 38.5, h - 57, 9), '#ff8a4a', 3); for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const x = 188 + i * 108, y = 178 + j * 142; forma(k, [[x, y - 54], [x + 40, y], [x, y + 54], [x - 40, y]], (i + j) % 2 ? '#ffc93a' : '#26316f', 6); forma(k, [[x, y - 22], [x + 16, y], [x, y + 22], [x - 16, y]], (i + j) % 2 ? '#26316f' : '#ff8a4a', 4) } pinceladas(k, w, h, 24, ['rgba(255,240,200,.16)'], 260, 12) });
const grade = () => tex(1024, 780, (k, w, h) => { semente(12); k.fillStyle = '#f3ddA4'; k.fillRect(0, 0, w, h); for (const x of [.257, .743]) for (const y of [.26, .74]) { const r = 164; forma(k, elipse(x * w, y * h, r), '#c98f4e', 7); forma(k, elipse(x * w, y * h, r * .78), '#a8683a', 5); dentro(k, elipse(x * w, y * h, r * .78), () => hachura(k, x * w - 10, y * h - 120, 150, 250, 17, 4)); forma(k, elipse(x * w, y * h, r * .32), '#e8b56c', 5); traco(k, elipse(x * w - 8, y * h - 8, r * .2, r * .2, 3.4, 4.7), 6, '#fff3cf', false) }
  k.globalAlpha = .5; for (let a = -h; a < w; a += 22) { traco(k, [[a, 0], [a + h, h]], 2.2, '#8a5a34', false); traco(k, [[a + h, 0], [a, h]], 2.2, '#8a5a34', false) } });
const caixa = (cor, claro) => tex(512, 512, (k, w, h) => { semente(31); k.fillStyle = cor; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 14, [claro], 260, 22); for (const p of [[0, 0, w, 34], [0, h - 34, w, 34], [0, 0, 34, h], [w - 34, 0, 34, h]]) forma(k, ret(...p), '#ffc93a', 5); for (const x of [0, w - 88]) for (const y of [0, h - 88]) { forma(k, ret(x, y, 88, 88), '#f08a24', 7); forma(k, elipse(x + 44, y + 44, 12), '#fff0c0', 5) } });
const logo2d = (k, x, y, larg, cores) => { const ps = nomeJogo.map((t, i) => { const p = palavra(t, i ? -1 : 1); return { ...p, e: Math.min(larg / p.L, larg / 26, larg / 11.5 / nomeJogo.length) } }); let Y = y - ps.reduce((s, p) => s + p.e * 13.2, 0) / 2; ps.forEach((p, i) => { const e = p.e; Y += e * 11.6; for (const g of p.letras) { k.beginPath(); for (const c of g) c.forEach(([a, b], j) => j ? k.lineTo(x + a * e, Y - b * e) : k.moveTo(x + a * e, Y - b * e)); k.lineJoin = 'round'; k.lineWidth = 2.6 * e; k.strokeStyle = TINTA; k.stroke(); k.fillStyle = cores[i % cores.length]; k.fill('evenodd') } Y += 1.6 * e }) };
export function lugares(dados) { dados.forEach((d, i) => { if (!cartazes[i]) return; pintaCartaz(cartazes[i].canvas, i, d, nomeJogo.join(' '), COR_LUGAR[i]); cartazes[i].tex.needsUpdate = true }) }

// ---------- tinta: todo material da cena passa por aqui ----------
const U = { passo: { value: 0 }, fP: { value: [] }, fD: { value: [] }, fC: { value: [] } }, FOCOS = [[[.6, 6.6, 4.5], [.5, 2.6, -4], 4.7], [[-13.8, 6.4, 1], [-13.7, 1.7, -4], 1.8], [[-10.6, 6.4, 1], [-10.4, 1.7, -4], 1.75], [[-7.6, 6.4, 1], [-7.3, 1.7, -4], 1.75], [[-4.6, 6.4, 1], [-4.2, 1.7, -4], 1.7], [[5.4, 6, 1.6], [5.4, 1.1, -3.6], 1.65], [[8.6, 6, 1.6], [8.6, 1.3, -3.6], 1.6]];
const TORTO = `vec3 torto(vec3 p){ float a=.034*smoothstep(1.2,2.4,abs(p.x-8.6)); return vec3((sin(p.y*2.3+p.z*1.1)+sin(p.x*1.7+p.y*.7+2.)*.7)*a,(sin(p.x*2.1+p.z*.8+1.)+sin(p.x*.9-p.y*1.3)*.7)*a*smoothstep(0.,.4,p.y),0.); }\n`;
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
const FOLHA = `uniform sampler2D tCor,tDados; uniform vec2 tam; uniform float passo; varying vec2 vUv;\n` + RUIDO + `
void main(){ float e=tam.y/1080.; vec2 px=vUv*tam/e, sm=vec2(passo*17.3,passo*9.1);
 vec2 w=(vec2(ru(px/34.+sm),ru(px/34.+sm+50.))-.5)*5.+(vec2(ru(px/9.+sm),ru(px/9.+sm+80.))-.5)*1.3, uv=vUv+w*e/tam;
 vec4 c=texture2D(tDados,uv); vec3 cor=texture2D(tCor,uv+vec2(.9,-.7)*e/tam).rgb;
 float perto=1e3,obj=0.,quina=0.; for(int i=0;i<8;i++){ float a=float(i)*.7854; perto=min(perto,texture2D(tDados,uv+vec2(cos(a),sin(a))*3.*e/tam).w); } perto=min(perto,c.w);
 float r=(1.25+1.7*ru(px/46.+3.)+.5*ru(px/12.+sm))*clamp(3.4/perto,.62,1.75)*e;
 for(int i=0;i<16;i++){ float a=float(i)*.3927+.2; vec4 d=texture2D(tDados,uv+vec2(cos(a),sin(a))*r/tam); float o=step(.5,abs(d.z-c.z)); obj+=o; quina+=(1.-o)*max(step(.34,distance(d.xy,c.xy)),step(.05*c.w+.02,abs(d.w-c.w))); }
 float t=max(smoothstep(.06,.24,obj/16.),smoothstep(.12,.34,quina/16.)*.92); t*=1.-.6*smoothstep(.9,.95,ru(px/vec2(9.,6.)));
 cor=mix(cor,vec3(.106,.063,.133),t);
 float v=length((vUv-.5)*vec2(1.15,1.05))+(ru(px/170.)-.5)*.1; cor*=1.-.16*smoothstep(.6,.606,v)-.2*smoothstep(.7,.706,v);
 cor*=.965+.06*ru(px/1.6)*ru(px/5.); gl_FragColor=vec4(cor,1.); }`;

// ---------- objetos ----------
const partes = v => Math.max(1, Math.min(48, Math.ceil(v / .22)));
function poe(geo, mat, x, y, z, pai = cena) { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m }
const bloco = (w, h, d, mat, x, y, z, pai) => poe(new T.BoxGeometry(w, h, d, partes(w), partes(h), partes(d)), mat, x, y, z, pai);
const cil = (r1, r2, h, mat, x, y, z, pai, n = 24) => poe(new T.CylinderGeometry(r1, r2, h, n, partes(h)), mat, x, y, z, pai);
const plano = (w, h, mat, x, y, z, pai) => poe(new T.PlaneGeometry(w, h, partes(w), partes(h)), mat, x, y, z, pai);
// fita fina que vibra; vive na camada de cima, sem contorno proprio
function fita(corF, larg, pai) { const g = new T.BufferGeometry(), n = 81, ix = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6), 3)); for (let j = 0; j < n - 1; j++) { const a = j * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } g.setIndex(ix);
  const m = new T.MeshBasicMaterial({ color: corF, side: T.DoubleSide, depthTest: false, transparent: true }); m.onBeforeCompile = sh => { sh.vertexShader = troca(troca(sh.vertexShader, '#include <common>', '#include <common>\n' + TORTO), '#include <project_vertex>', projeta) }; const o = new T.Mesh(g, m); o.frustumCulled = false; o.userData.l = larg; pai.add(o); return o }
function estica(o, f) { const p = o.geometry.attributes.position, l = o.userData.l; for (let j = 0; j <= 80; j++) { const [x, y, z] = f(j / 80); p.setXYZ(j * 2, x - l, y, z); p.setXYZ(j * 2 + 1, x + l, y, z) } p.needsUpdate = true }

function guitarra() {
  const g = new T.Group(), f = new T.Shape(); f.moveTo(-.1, .36);
  for (const p of [[-.14, .46, -.2, .62, -.31, .57], [-.42, .5, -.37, .3, -.3, .16], [-.25, .04, -.36, -.08, -.42, -.24], [-.5, -.5, -.26, -.66, 0, -.64], [.28, -.64, .47, -.48, .41, -.22], [.37, -.06, .24, .02, .28, .16], [.33, .3, .36, .43, .25, .47], [.16, .49, .13, .4, .1, .36]]) f.bezierCurveTo(...p); f.closePath();
  const burst = tex(512, 660, (k, w, h) => { semente(4); const an = (r, d) => curva(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 6.283, q = r * ale(.94, 1.06); return [w / 2 + Math.cos(a) * q * .92, h * .57 + Math.sin(a) * q * 1.12 + d] })); k.fillStyle = '#a81e2c'; k.fillRect(0, 0, w, h); forma(k, an(238, 0), '#e8452c', 0); forma(k, an(190, 4), '#ff8a24', 0); forma(k, an(136, 8), '#ffc93a', 0);
    traco(k, curva([[70, 400], [58, 470], [88, 548], [150, 590]], false), 15, '#fff0c0', false); traco(k, curva([[74, 340], [66, 366]], false), 13, '#fff0c0', false); traco(k, curva([[88, 90], [78, 130], [96, 170]], false), 11, '#fff0c0', false); dentro(k, ret(300, 380, 212, 280), () => { k.globalAlpha = .5; hachura(k, 330, 420, 170, 220, 17, 4, '#7a1226') }) }); burst.repeat.set(1, 1 / 1.28); burst.offset.set(.5, .68 / 1.28);
  poe(new T.ExtrudeGeometry(f, { depth: .09, bevelSize: .022, bevelThickness: .022, bevelSegments: 3, curveSegments: 18 }), [M({ map: burst }), cor('#7a1226')], 0, 0, 0, g);
  const creme = cor('#fff3d2'), cromo = cor('#cfe2ea'), preto = cor('#3a2b52'), pau = cor('#f2b45e');
  const e = new T.Shape(); e.moveTo(-.1, .33); e.bezierCurveTo(-.2, .4, -.24, .2, -.17, .08); e.bezierCurveTo(-.13, -.02, -.16, -.1, -.13, -.2); e.lineTo(.13, -.2); e.bezierCurveTo(.2, -.36, .34, -.36, .33, -.24); e.bezierCurveTo(.3, -.05, .14, .02, .19, .18); e.bezierCurveTo(.21, .32, .14, .36, .1, .33);
  poe(new T.ExtrudeGeometry(e, { depth: .006, bevelEnabled: false }), creme, 0, 0, .114, g);
  for (const y of [.2, .05, -.1]) bloco(.19, .06, .024, preto, 0, y, .128, g);
  bloco(.2, .075, .03, cromo, 0, -.27, .13, g); for (const [x, y] of [[.2, -.12], [.245, -.2], [.27, -.285]]) cil(.026, .03, .03, cor('#ffc93a'), x, y, .134, g).rotation.x = Math.PI / 2;
  const escala = tex(128, 1536, (k, w, h) => { semente(6); k.fillStyle = '#7a3b2a'; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 30, ['#8a4730'], 90, 9); for (let c = 0; c <= 21; c++) { const y = h * (1 - 2 ** (-c / 12)) / .703; traco(k, [[0, y + 5], [w, y + 5]], 9, TINTA, false); traco(k, [[0, y], [w, y]], 6, '#e8f0ee', false) } for (const c of [3, 5, 7, 9, 12, 15, 17, 19]) { const y = h * (1 - (2 ** (-c / 12) + 2 ** (-(c - 1) / 12)) / 2) / .703; for (const x of c === 12 ? [34, 94] : [64]) forma(k, elipse(x, y, 11), '#fff3d2', 4) } });
  const esc = cor('#5e2a22'); bloco(.15, 1.42, .05, pau, 0, .99, .092, g); bloco(.15, 1.42, .012, [esc, esc, esc, esc, M({ map: escala }), esc], 0, .99, .123, g).castShadow = false;
  const c = new T.Shape(); c.moveTo(-.075, 0); c.bezierCurveTo(-.09, .06, -.13, .08, -.12, .14); c.lineTo(-.1, .46); c.bezierCurveTo(-.06, .56, .1, .54, .1, .44); c.bezierCurveTo(.1, .36, .05, .3, .08, .2); c.lineTo(.075, 0);
  poe(new T.ExtrudeGeometry(c, { depth: .045, bevelEnabled: false }), pau, 0, 1.7, .068, g);
  for (let i = 0; i < 6; i++) { cil(.014, .014, .03, cromo, -.075 + i * .003, 1.86 + i * .052, .125, g, 10).rotation.x = Math.PI / 2; bloco(.055, .03, .016, cromo, -.15 + i * .004, 1.86 + i * .052, .09, g) }
  return g }
function cordasDaGuitarra(gt) { const g = new T.Group(); g.position.copy(gt.position); g.rotation.copy(gt.rotation); luz.add(g); for (let i = 0; i < 6; i++) { const b = fita('#1b1022', .0054, g), l = fita(CORES[i], .0036, g); b.renderOrder = 1; l.renderOrder = 2; cordas.push({ b, l, x: -.0575 + i * .023 }) } }
const vibra = (i, t, forte, dura) => { const d = t - tocada.t; return i === tocada.i && d < 2.2 ? forte * Math.exp(-d * dura) * Math.cos(d * (46 + i * 9)) : 0 };
function moveCordas(t) {
  cordas.forEach(({ b, l, x }, i) => { const a = vibra(i, t, .022, 1.9), f = u => [x + a * Math.sin(u * Math.PI * (2 + i)), -.27 + 1.98 * u, .147]; estica(b, f); estica(l, f); l.material.color.set(CORES[i]).lerp(BRANCO, i === tocada.i ? .55 * Math.exp(-(t - tocada.t) * 1.5) : .12) });
  notas.forEach(n => { const d = t - n.t; n.o.visible = d < 1.25; if (d < 1.25) { const e = Math.min(1, d * 7) * (d > .95 ? (1.25 - d) / .3 : 1); n.o.position.set(n.x + Math.sin(d * 5 + n.f) * .05, n.y + d * .55, -2); n.o.scale.setScalar(.24 * n.e * e); n.o.material.rotation = Math.sin(d * 4 + n.f) * .3 } }) }
const BRANCO = new T.Color('#fff');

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
  semente(7); poe(new T.PlaneGeometry(50, 7, 200, 28), M({ map: parede() }), 0, 3.5, -4); const piso = poe(new T.PlaneGeometry(50, 14, 200, 40), M({ map: chao() }), 0, 0, 2); piso.rotation.x = -Math.PI / 2; const tp = plano(5.2, 2.7, M({ map: tapete() }), .9, .012, -1.7); tp.rotation.x = -Math.PI / 2;
  const roxo = M({ map: chapa('#6a3fae', ['#7348b8', '#613aa2']) }), met = cor('#c3d6de'), preto = cor('#3a2b52'), amarelo = cor('#ffc93a'), cx = M({ map: caixa('#2f56b0', '#3a66c4') }), gr = M({ map: grade() });
  // amplificador: duas caixas e o cabecote
  for (const y of [.62, 1.82]) { bloco(1.5, 1.18, .62, roxo, 2.2, y, -3.35); bloco(1.38, 1.05, .03, [amarelo, amarelo, amarelo, amarelo, gr, amarelo], 2.2, y, -3.03); for (const dx of [-.7, .7]) for (const dy of [-.54, .54]) bloco(.13, .13, .05, amarelo, 2.2 + dx, y + dy, -3.03) }
  bloco(1.5, .5, .5, roxo, 2.2, 2.68, -3.38); const alca = poe(new T.TorusGeometry(.2, .025, 6, 14, Math.PI), preto, 2.2, 2.93, -3.38); alca.scale.y = .5;
  const painel = tex(1024, 256, (k, w, h) => { semente(14); k.fillStyle = '#ffd457'; k.fillRect(0, 0, w, h); pinceladas(k, w, h, 16, ['#ffdf7c', '#f8c540'], 400, 20); traco(k, ret(12, 12, w - 24, h - 24), 6); ['Original', 'Banda', 'Tab', 'Escuta', 'Tolerância'].forEach((t, i) => { letra(k, t, 156 + i * 144, 218, 42, 132); for (let a = 0; a < 9; a++) { const g = 2.4 + a * .586, x = 156 + i * 144, y = 106; traco(k, [[x + Math.cos(g) * 50, y + Math.sin(g) * 50], [x + Math.cos(g) * 60, y + Math.sin(g) * 60]], 4, TINTA, false) } }) });
  bloco(1.36, .34, .03, [preto, preto, preto, preto, M({ map: painel }), preto], 2.2, 2.68, -3.13);
  for (let i = 0; i < 5; i++) { const x = 1.727 + i * .191; cil(.042, .05, .05, cor('#d8323c'), x, 2.71, -3.09).rotation.x = Math.PI / 2; const g = new T.Group(); g.position.set(x, 2.71, -3.06); cena.add(g); bloco(.013, .04, .006, cor('#fff3d2'), 0, .022, 0, g); g.userData.v = 0; giros.push(g) }
  cil(.026, .026, .03, M({ color: '#ff5a3a', vivo: 1 }), 2.8, 2.7, -3.1).rotation.x = Math.PI / 2;
  // guitarra no suporte
  const gt = guitarra(); gt.position.set(.72, .98, -2.35); gt.rotation.set(-.13, -.2, .07); cena.add(gt); cordasDaGuitarra(gt); for (const x of [.5, .95]) { cil(.022, .022, .62, met, x, .31, -2.44); bloco(.04, .035, .34, met, x, .33, -2.3); bloco(.04, .035, .5, met, x, .02, -2.3) }
  // bateria
  const casco = M({ map: chapa('#e23a3f', ['#ec5048', '#d43039'], 30, 14) }), pele = cor('#fff3d2');
  const bb = cil(.46, .46, .5, casco, -1.15, .47, -3.05, cena, 36); bb.rotation.x = Math.PI / 2; poe(new T.CircleGeometry(.43, 36), M({ map: tex(512, 512, k => { semente(2); k.fillStyle = '#fff3d2'; k.fillRect(0, 0, 512, 512); pinceladas(k, 512, 512, 14, ['#f7e4b4'], 260, 24); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; forma(k, [[256 + Math.cos(a - .1) * 170, 256 + Math.sin(a - .1) * 170], [256 + Math.cos(a) * 246, 256 + Math.sin(a) * 246], [256 + Math.cos(a + .1) * 170, 256 + Math.sin(a + .1) * 170]], '#ffc93a', 5) } logo2d(k, 256, 256, 330, ['#3f82dd', '#e23a3f']) }) }), -1.15, .47, -2.795); poe(new T.TorusGeometry(.46, .026, 8, 36), amarelo, -1.15, .47, -2.8);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .3; bloco(.05, .05, .1, met, -1.15 + Math.cos(a) * .47, .47 + Math.sin(a) * .47, -2.82).rotation.z = a }
  for (const [x, y, z, r, a] of [[-1.38, 1.12, -3.05, .18, .22], [-.93, 1.12, -3.05, .18, .22], [-.42, .62, -2.95, .24, .3], [-1.92, .76, -2.8, .2, .15]]) { cil(r, r, a, casco, x, y, z).rotation.x = .2; for (const [d, c, e] of [[a / 2, amarelo, .03], [a / 2 + .012, pele, .012]]) { const p = cil(r * (c === pele ? .93 : 1.05), r * (c === pele ? .93 : 1.05), e, c, x, y + d, z + .03); p.rotation.x = .2 } if (y < 1) cil(.018, .018, y, met, x, y / 2, z - .05) } cil(.025, .025, .4, met, -1.15, 1, -3.1);
  const prato = M({ map: tex(256, 256, k => { semente(17); k.fillStyle = '#ffcf3a'; k.fillRect(0, 0, 256, 256); for (const r of [40, 70, 100]) traco(k, elipse(128, 128, r), 3, '#c07a1c'); traco(k, elipse(128, 128, 84, 84, 3.6, 4.6), 10, '#fff6cf', false) }), side: T.DoubleSide }); for (const [x, y, z, r] of [[-1.98, 1.62, -3.2, .34], [-.2, 1.72, -3.25, .38], [-2.15, 1.12, -2.6, .22]]) { cil(.015, .018, y, met, x, y / 2, z); const p = cil(.04, r, .05, prato, x, y, z, cena, 32); p.rotation.set(.26, 0, .1); for (const d of [-.25, .25]) { const t = cil(.012, .012, .5, met, x + d * .7, .13, z); t.rotation.z = d * 4 } }
  // cartazes
  for (let i = 0; i < COR_LUGAR.length; i++) { const canvas = document.createElement('canvas'); canvas.width = 960; canvas.height = 1400; const t = new T.CanvasTexture(canvas); t.anisotropy = 8;
    const m = plano(1.1, 1.6, M({ map: t }), -14.3 + i * 1.55, 1.85 + (i % 2 ? -.04 : .05), -3.96); m.rotation.z = [.02, -.025, .015, -.02, .03, -.012, .022, -.018][i]; m.userData.i = i; cartazes.push({ m, canvas, tex: t });
    for (const dx of [-.5, .5]) { const f = plano(.24, .085, cor(CORES[(i + 2) % 6]), m.position.x + dx, m.position.y + .78, -3.95); f.rotation.z = dx < 0 ? .7 : -.7 } }
  // caixote de discos
  bloco(1.5, .75, .8, cx, 5.3, .375, -3.2); const mad = M({ map: tex(512, 128, (k, w, h) => { semente(19); k.fillStyle = '#e09a4e'; k.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { const y = ale(14, h - 14); traco(k, curva([[ale(0, 90), y], [w / 2, y + ale(-9, 9)], [w - ale(0, 90), y]], false), 4, '#9a5426', false) } }) });
  for (const z of [-3.52, -2.86]) for (const y of [.84, 1.0]) bloco(1.1, .13, .03, mad, 5.3, y, z); for (const x of [4.76, 5.84]) bloco(.04, .32, .7, mad, x, .92, -3.19);
  for (let i = 0; i < 6; i++) { semente(50 + i); const c = CORES[i % 6], b = cor(c), lado = cor('#fff3d2'), arte = M({ map: tex(512, 512, k => { k.fillStyle = c; k.fillRect(0, 0, 512, 512); const q = i % 4, o = CORES[(i + 2) % 6]; if (q === 0) { for (let j = 0; j < 12; j++) { const a = j / 12 * 6.283; forma(k, [[256, 256], [256 + Math.cos(a) * 400, 256 + Math.sin(a) * 400], [256 + Math.cos(a + .26) * 400, 256 + Math.sin(a + .26) * 400]], '#fff3d2', 0) } forma(k, elipse(256, 256, 130), o, 10); forma(k, elipse(256, 256, 44), TINTA, 0) } else if (q === 1) for (let y = 60; y < 460; y += 92) traco(k, curva([[30, y], [150, y + 46], [270, y - 10], [390, y + 46], [490, y]], false), 34, '#fff3d2', false); else if (q === 2) { forma(k, elipse(256, 250, 170), o, 10); forma(k, [[290, 60], [160, 280], [250, 280], [210, 450], [370, 210], [270, 210]], '#fff3d2', 10) } else { forma(k, ret(80, 80, 352, 352), '#fff3d2', 9); letra(k, '♪', 256, 370, 330, 400, o, 'Pincel', 18) } traco(k, ret(6, 6, 500, 500), 12) }) });
    const d = bloco(.92 - ale(0, .06), .74, .03, [b, lado, lado, b, arte, b], 5.3 + ale(-.03, .03), 1.15 + ale(-.03, .04), -3.42 + i * .092); d.rotation.set(-.06 - i * .022, 0, ale(-.03, .03)) }
  // TV de tubo
  bloco(1.7, .6, .9, M({ map: caixa('#8a2f7a', '#9a3a88') }), 8.6, .3, -3.2); bloco(1.42, 1.12, .75, M({ map: chapa('#f0762c', ['#f88a3c', '#e66a24']) }), 8.6, 1.16, -3.3); bloco(1.3, 1.0, .04, cor('#4a3560'), 8.6, 1.16, -2.92);
  const ct = document.createElement('canvas'); ct.width = 320; ct.height = 240; telaTV = { c: ct, t: new T.CanvasTexture(ct), n: 0 }; plano(1.12, .84, M({ map: telaTV.t, vivo: 1 }), 8.6, 1.17, -2.895).castShadow = false;
  for (const x of [0, .06, .12]) cil(.022, .026, .03, amarelo, 9.02 + x, .69, -2.9).rotation.x = Math.PI / 2; for (const x of [-.25, .25]) { cil(.012, .012, .7, met, 8.6 + x, 2.02, -3.3).rotation.z = -x * 2; poe(new T.SphereGeometry(.04, 12, 8), cor('#e23a3f'), 8.6 + x * 1.7, 2.35, -3.3) }
  logo();
  // refletores, cabos e a luz que faz as sombras
  bloco(26, .07, .07, preto, -1, 6.42, -2.4); for (const [x, c, a] of [[-3.7, CORES[0], .3], [-1.3, CORES[1], .14], [1.5, CORES[4], -.14], [3.9, CORES[3], -.3], [-8, CORES[2], .15], [6.8, CORES[5], -.1]]) { const r = cil(.13, .2, .36, cor(c), x, 6.12, -2.4); r.rotation.z = a; for (const [q, op] of [[1, .06], [.6, .07]]) { const co = new T.Mesh(new T.ConeGeometry(1.2 * q, 6.6, 30, 1, true), new T.MeshBasicMaterial({ color: '#fff0b8', transparent: true, opacity: op, depthTest: false, depthWrite: false })); co.geometry.translate(0, -3.3, 0); co.position.set(x, 6.1, -2.4); luz.add(co); feixes.push({ co, a, r, f: x }) } }
  for (const v of [[[.7, .02, -2.1], [1.4, .02, -.9], [2.6, .02, -1.6], [2.5, .04, -3]], [[-1, .02, -2.6], [-2.6, .02, -1.2], [-4, .02, -2.4], [-6, .02, -3.7]]]) poe(new T.TubeGeometry(new T.CatmullRomCurve3(v.map(p => new T.Vector3(...p))), 40, .022, 6), preto, 0, 0, 0);
  const sol = new T.DirectionalLight('#fff', 1 * Math.PI); sol.position.set(-5.4, 9.5, 10); sol.target.position.set(-1.4, 1, -4); sol.castShadow = true; sol.shadow.mapSize.set(4096, 1536); Object.assign(sol.shadow.camera, { left: -16, right: 13, top: 6.5, bottom: -5, near: 2, far: 30 }); sol.shadow.bias = -.004; sol.shadow.normalBias = .012; cena.add(sol, sol.target);
  U.fP.value = FOCOS.map(f => new T.Vector3(...f[0])); U.fD.value = FOCOS.map(f => new T.Vector3(...f[1]).sub(new T.Vector3(...f[0])).normalize()); U.fC.value = FOCOS.map(([a, b, r]) => Math.cos(Math.atan(r / new T.Vector3(...a).distanceTo(new T.Vector3(...b)))));
  // estrelas de brilho no logo e notas que sobem quando uma corda toca
  const est = tex(128, 128, k => { k.translate(64, 64); const p = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 9 : 56; p.push([Math.cos(a) * r, Math.sin(a) * r]) } forma(k, p, '#fff', 5) }), nt = tex(128, 128, k => { k.lineCap = 'round'; for (const [c, e] of [[TINTA, 13], ['#fff', 0]]) { k.strokeStyle = k.fillStyle = c; k.lineWidth = 9 + e; k.beginPath(); k.moveTo(64, 94); k.lineTo(64, 24); k.quadraticCurveTo(76, 48, 98, 50); k.stroke(); k.beginPath(); k.ellipse(48, 96, 19 + e / 2, 14 + e / 2, -.4, 0, 7); k.fill() } });
  const sp = map => { const o = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthTest: false })); luz.add(o); return o };
  for (const [x, y, f] of [[-2.3, 5.75, 0], [1.75, 5.2, 1.3], [-.9, 4.35, 2.4], [2.1, 4.2, 3.3]]) { const o = sp(est); o.position.set(x, y, -2.9); brilhos.push({ o, f }) } for (let i = 0; i < 9; i++) { const o = sp(nt); o.visible = false; notas.push({ o, t: -9, x: 0, y: 0, f: i, e: 1 }) }
  // cada peca tem um numero: e assim que o contorno sabe onde uma termina e a outra comeca
  let n = 0; cena.traverse(o => { if (!o.isMesh) return; const id = o.userData.id || ++n; o.geometry.setAttribute('aid', new T.BufferAttribute(new Float32Array(o.geometry.attributes.position.count).fill(id), 1)) }) }

// ---------- cameras ----------
let cartaz = 0;
const LUGAR = {
  titulo: () => [[0, 1.9, 5.2], [0, 3.02, -4]], inicio: () => [[-.75, 1.35, .75], [-.35, 1.42, -3]],
  carreira: () => { const x = cartazes[cartaz].m.position.x; return [[x + .8, 1.84, -1.5], [x + .86, 1.82, -4]] },
  lib: () => [[5.75, 1.95, -.7], [6.05, 1.15, -3.3]], tplacar: () => [[8.6, 1.17, -2.895 + .42 / Math.tan(cam.fov * Math.PI / 360) / .82], [8.6, 1.17, -2.9]],
  stats: () => [[1.62, 1.4, -.55], [1.5, 1.25, -2.4]], opcoes: () => [[2.95, 2.6, -1.1], [3.05, 2.45, -3.2]],
};
const OBJ = { carreira: [-4, 1.9, -3.9], lib: [5, 1.1, -3.2], tplacar: [7, 1.4, -3], stats: [.8, 1.6, -2.3], opcoes: [2.4, 2.6, -3.2] };
const v3 = a => new T.Vector3(...a);
export function vai(nome, k) {
  if (k !== undefined) cartaz = k; if (!LUGAR[nome]) return; if (!cartazes.length || !brilhos.length) { onde = nome; return } const de = onde, [p, m] = LUGAR[nome]().map(v3), d = cam.position.distanceTo(p); onde = nome; espia = null;
  if (semAnimar.matches || !ativo) { voo = null; cam.position.copy(p); mira.copy(m); return }
  voo = { p0: cam.position.clone(), m0: mira.clone(), p, m, t: performance.now(), dur: Math.min(1350, 520 + d * 95), arco: de === nome ? 0 : Math.min(1.5, d * .16) } }
export const olha = nome => { espia = OBJ[nome] || null };
export function toca(i) { const t = performance.now() / 1000; tocada = { i, t }; if (semAnimar.matches) return; notas.sort((a, b) => a.t - b.t).slice(0, 3).forEach((n, j) => { n.t = t + j * .09; n.x = .62 + (Math.random() - .5) * .5; n.y = 1.15 + j * .28 + Math.random() * .2; n.e = .8 + Math.random() * .5; n.o.material.color.set(CORES[i]); n.o.visible = false }) }
export const gira = v => giros.forEach((g, i) => { g.userData.v = v[i] ?? 0 });
// Onde o vidro da TV fica na tela quando a camera esta parada nela
export function vidro() { if (!gl) return null; const c = cam.clone(), [p, m] = LUGAR.tplacar().map(v3); c.position.copy(p); c.lookAt(m); c.updateMatrixWorld(); const q = (x, y) => new T.Vector3(8.6 + x * .56, 1.17 + y * .42, -2.895).project(c), a = q(-1, 1), b = q(1, -1); return { x: (a.x + 1) / 2 * innerWidth, y: (1 - a.y) / 2 * innerHeight, w: (b.x - a.x) / 2 * innerWidth, h: (a.y - b.y) / 2 * innerHeight } }
export const liga = x => { ativo = x };
export function pega(x, y) { if (!gl) return -1; const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), cam); return r.intersectObjects(cartazes.map(c => c.m))[0]?.object.userData.i ?? -1 }
const macio = u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
function desenhaTV(t) { if (t - telaTV.n < .09) return; telaTV.n = t; const k = telaTV.c.getContext('2d'); k.fillStyle = '#0c3b34'; k.fillRect(0, 0, 320, 240); if (onde !== 'tplacar') { k.fillStyle = '#8dffc0'; k.textAlign = 'center'; k.font = '58px "TV"'; k.fillText('RECORDES', 160, 105); if (t % 1.2 < .75) { k.fillStyle = '#ffe04a'; k.font = '32px "TV"'; k.fillText('APERTE START', 160, 160) } } k.fillStyle = 'rgba(0,20,20,.22)'; for (let y = 0; y < 240; y += 5) k.fillRect(0, y, 320, 2); telaTV.t.needsUpdate = true }
// Placa lenta: baixa a resolucao do fundo aos poucos em vez de engasgar o menu
let fator = 1, lentos = 0; function mede(d) { if (d > 400) return; lentos = d > 24 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 45 && fator > .5) { fator -= .17; lentos = 0; tamanho() } }
function quadro(ms) {
  requestAnimationFrame(quadro); if (!ativo || document.hidden || ms - antes < 15) return; const dt = Math.min(.25, (ms - antes) / 1000), suaviza = 1 - Math.exp(-dt * 6); mede(ms - antes); antes = ms; const t = ms / 1000;
  if (voo) { const u = Math.min(1, (performance.now() - voo.t) / voo.dur), e = macio(u), a = Math.sin(u * Math.PI) * voo.arco; cam.position.lerpVectors(voo.p0, voo.p, e); cam.position.z += a; cam.position.y += a * .18; mira.lerpVectors(voo.m0, voo.m, e); if (u === 1) voo = null }
  const mexe = semAnimar.matches ? 0 : 1; for (const i of [0, 1]) suave[i] += (mouse[i] - suave[i]) * suaviza * .5;
  alvoOlho.lerp(espia && !voo ? v3(espia).sub(mira).multiplyScalar(onde === 'inicio' ? .13 : 0) : new T.Vector3(), suaviza);
  const p = cam.position.clone(), f = onde === 'tplacar' ? 0 : 1; cam.position.x += (Math.sin(t * .35) * .035 + suave[0] * .09) * mexe * f; cam.position.y += (Math.sin(t * .5) * .02 - suave[1] * .05) * mexe * f; cam.lookAt(mira.x + alvoOlho.x, mira.y + alvoOlho.y, mira.z + alvoOlho.z);
  U.passo.value = Math.floor(t * 5) % 4 * mexe; // o contorno e redesenhado cinco vezes por segundo, como em animacao a mao
  sinal.rotation.z = Math.sin(t * .8) * .008 * mexe; brilhos.forEach(({ o, f }) => { const u = (t * .45 + f) % 2.2, e = mexe ? Math.max(0, Math.sin(Math.min(1, u * 2.4) * Math.PI)) : .7; o.scale.setScalar(.62 * e + 1e-3); o.material.rotation = u * .9 });
  feixes.forEach(({ co, a, r, f }) => { r.rotation.z = co.rotation.z = a + Math.sin(t * .3 + f) * .14 * mexe }); giros.forEach(g => { g.rotation.z += (2.4 - 4.8 * g.userData.v - g.rotation.z) * .18 }); moveCordas(t); desenhaTV(t);
  gl.setRenderTarget(tinta); gl.render(cena, cam); gl.setRenderTarget(null); gl.render(folhaTinta, camTinta); gl.autoClear = false; gl.render(luz, cam); gl.autoClear = true; cam.position.copy(p) }
function tamanho() { const h = Math.min(innerHeight * devicePixelRatio, 1440); gl.setPixelRatio(h / innerHeight * fator); gl.setSize(innerWidth, innerHeight, false); const d = gl.getDrawingBufferSize(new T.Vector2()); tinta.setSize(d.x, d.y); folhaTinta.children[0].material.uniforms.tam.value.copy(d); cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 1.4 ? 58 : 46; cam.updateProjectionMatrix(); if (onde && !voo) { const [p, m] = LUGAR[onde]().map(v3); cam.position.copy(p); mira.copy(m) } }
export async function comeca(canvas, nome) {
  if (nome) nomeJogo = nome.map(t => t.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase());
  try { gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default' }) } catch { canvas.hidden = true; return false }
  // logo na abertura o navegador pode ainda nao conhecer a fonte e devolver uma lista vazia: insiste ate ela existir
  await Promise.all(['40px Pincel', '40px "TV"', '40px Marcador', '40px Mao'].map(async f => { for (let i = 0; i < 60; i++) { if ((await document.fonts.load(f).catch(() => [])).length) return; await new Promise(r => setTimeout(r, 50)) } }));
  gl.outputColorSpace = T.LinearSRGBColorSpace; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
  tinta = new T.WebGLRenderTarget(4, 4, { count: 2, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); Object.assign(tinta.textures[1], { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  camTinta = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); folhaTinta = new T.Scene(); const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: { tCor: { value: tinta.textures[0] }, tDados: { value: tinta.textures[1] }, tam: { value: new T.Vector2() }, passo: U.passo }, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: FOLHA, depthTest: false, depthWrite: false })); q.frustumCulled = false; folhaTinta.add(q);
  cena = new T.Scene(); cena.background = new T.Color('#2a1838'); luz = new T.Scene(); cam = new T.PerspectiveCamera(46, 2, .05, 40); monta(); gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true;
  const la = onde; onde = ''; tamanho(); onde = la; addEventListener('resize', tamanho); addEventListener('pointermove', e => { mouse = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1] });
  const [p, m] = LUGAR[onde]().map(v3); cam.position.copy(p); mira.copy(m); ativo = !canvas.classList.contains('fora'); requestAnimationFrame(quadro); return true }
