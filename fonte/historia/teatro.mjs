// Antes do Teatro. (spoiler)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra, semente } from '../traco.mjs';
import { com, cola, pecaN, tom } from '../ferramentas.mjs';
import { respingo, falante, caveira, raio } from '../pichacao.mjs';
import { noite, neon, tijolos, nuvem } from '../lugares/comum.mjs';
import { CAO, cao } from '../lugares/garagem.mjs';
import { raios, reticula, impacto, falando, tudo, guarda, poe, pisca, suor, fumaca, notaM, COISAS, quarto, mesa, amp, pintaAmp, AMP, estrela } from './coisas.mjs';
import { rod, ator, alguem, livre, boneco, GENTE } from './elenco.mjs';
const cachorro = (g, x, y, e, f, vira = 1) => poe(g, guarda('cao/' + f, CAO, e, cao(f)[1]), x, y, e, 0, vira);

// ---------- 1. a fama ----------
const revista = (k, x, y, a, cor, titulo, chamada, f, cor2 = '#fff3d2') => com(k, x, y, a, () => { k.fillStyle = 'rgba(27,16,34,.45)'; k.fillRect(-206, -276, 440, 580); const r = ret(-220, -290, 440, 580); pecaN(k, r, cor, 9); dentro(k, r, () => { raios(k, 0, 60, 13, 620, tom(cor, .22)); k.save(); k.translate(0, 330); k.scale(1.25, 1.25); f(k); k.restore() }); traco(k, r, 9); letra(k, titulo, 0, -196, 100, 400, cor2, 'Pincel', 16); forma(k, ret(-220, 196, 440, 74), cor2, 5); letra(k, chamada, 0, 246, 40, 410, TINTA, 'Marcador') });
const Q1 = { q: [0, 0, 1660, 1000],
  fundo(k, w, h) { tijolos(k, w + 90, h + 90, ['#4a3a6a', '#53427a', '#42345e', '#4c3c70'], '#241a3e', 110, 44); },
  meio(g, { t, l, a }) { [['a', 300, 480, -.12, 0], ['b', 1360, 500, .11, .5], ['c', 830, 520, -.02, 1]].forEach(([id, x, y, ang, d]) => { const u = Math.max(0, Math.min(1, (t - d) * 4)); if (!u) return; poe(g, guarda('revista/' + id, [560, 720, 280, 360], 1.15, k => id === 'a' ? revista(k, 0, 0, 0, '#e0561f', 'BARULHO', 'Quem são esses malucos?', k => livre(k, 'voz', { boca: 3, d: [44, -112], maoD: 'mic', e: [-80, -130] })) : id === 'b' ? revista(k, 0, 0, 0, '#2f8f8a', 'GUITARRA', 'ZECA FUZZ: gênio?', k => livre(k, 'guitarra', { animo: 'festa', e: [-74, -130], d: [74, -130] }), '#ffd23f') : revista(k, 0, 0, 0, '#a8245a', 'ROCK HOJE', 'E esse cachorro?', k => com(k, 0, -90, 0, () => cao('festa')[1](k), 1.7), '#9fe0f0')), x, y, 1.5 - .4 * u, ang + (1 - u) * .5) }) },
  passos: [{ s: 4.6, falas: [{ tipo: 'caixa', x: 830, y: 78, w: 1300, d: 1.3, t: 'Aí a gente ficou famoso. De repente, depois de três anos.' }], som: s => { s.comeca({ guitarra: .7, baixo: .8, canto: .35, bateria: .9 }); s.toque('carimbo', .7, 0); s.toque('carimbo', .7, .5); s.toque('carimbo', .8, 1); s.toque('uhu', .5, 1) } }] };

// ---------- 2. as balas ----------
const monte = (k, n, cores, w, h) => { for (let i = 0; i < n; i++) { const u = i / n, x = ale(-1, 1) * w * (1 - u * .85), y = -u * h; com(k, x, y, ale(-1.4, 1.4), () => { const c = cores[i % cores.length]; for (const l of [-1, 1]) forma(k, [[l * 12, -4], [l * 26, -13], [l * 25, 8]], c, 3); forma(k, elipse(0, 0, 15, 12), c, 4); forma(k, elipse(-4, -4, 4, 3), '#fffbe8', 0) }) } };
const Q2 = { q: [1720, 0, 1480, 1000],
  fundo(k, w, h) { quarto(k, w, h, '#8a2f4f', '#9a3a5c', '#5a3a4a', 760); // espelho de camarim
    forma(k, ret(250, 140, 900, 430), '#c9a24a', 10); forma(k, ret(290, 178, 820, 356), '#7fa8c0', 7); for (const x of [420, 560, 900]) traco(k, [[x, 200], [x - 90, 500]], 12, '#b9d8e6', false); for (let i = 0; i < 10; i++) for (const y of [158, 552]) { k.globalAlpha = .3; forma(k, elipse(300 + i * 89, y, 30), '#fff3b0', 0); k.globalAlpha = 1; forma(k, elipse(300 + i * 89, y, 17), '#fff6d0', 5) } com(k, 1300, 360, .06, () => { pecaN(k, ret(-120, -150, 240, 300), '#fff6e4', 7); letra(k, 'EXIGÊNCIAS', 0, -96, 40, 210, '#d8323c', 'Marcador'); ['1000 balas', 'SÓ AS ROXAS', '1 bolo', '1 cachorro', '(já temos)'].forEach((x, i) => letra(k, x, 0, -44 + i * 42, 32, 210, TINTA, 'Marcador')) }) },
  meio(g, { f, t, n }) { rod(g, 420, 1240, 2.4, { olho: f === 2 ? 'arregala' : f ? 'fecha' : 'abre', boca: f === 2 ? 'grito' : f && falando(t, 2.4) ? 'bico' : 'forca', cab: .12, e: [-54, -30, 1], d: f === 2 ? [70, -120] : [84, -64 - (n >> 2 & 1) * 26, -1], maoD: f === 2 ? undefined : 'bala', semPernas: true }); if (f === 2) ator(g, 'bateria', 1010, 1190, 2.2, { animo: t > .6 ? 'festa' : 'normal', e: [-84, -70], d: t > .5 ? [36, -140] : [70, -60, -1], semPernas: true });
    cola(g, guarda('mesaq/', [1700, 420, 110, 60], 1, k => { mesa(k, -90, 0, 1660, 320, '#7a4a2a') }), 0, 800); poe(g, guarda('monte/t', [560, 330, 280, 290], 1.2, k => monte(k, 210, ['#d8323c', '#ffc93a', '#3aa657', '#3f82dd', '#ff8f2a'], 240, 200)), 700, 890, 1.15); if (f < 2 || t < .5) poe(g, guarda('monte/r', [340, 200, 170, 170], 1.2, k => monte(k, 90, ['#9558d6', '#b06ae8'], 130, 110)), 1130, 900, 1.15); else if (t < 1.1) for (let i = 0; i < 8; i++) poe(g, guarda('bala1/', [70, 50, 35, 30], 1.5, k => COISAS.bala(k)), 1010 + Math.sin(i * 2.4) * (40 + t * 60), 560 - Math.cos(i * 3.1) * 60 + t * 70, 1.3, i); if (f) cachorro(g, 160, 800, 1.3, f === 2 ? 'festa' : 'desce', 1) },
  passos: [
    { s: 3.4, falas: [{ tipo: 'caixa', x: 700, y: 72, w: 1100, t: 'O contrato do Marreta exigia mil balas. Só as roxas.' }], som: s => { s.para(.4); s.ambiente('zumbido', .06) } },
    { s: 3.6, limpa: true, falas: [{ tipo: 'balao', x: 900, y: 330, w: 620, rabo: [500, 480], t: 'Novecentas e noventa e oito… novecentas e noventa e nove…' }], som: s => { for (let i = 0; i < 6; i++) s.toque('pop', .3, i * .5) } },
    { s: 2.6, limpa: true, treme: true, trava: .5, falas: [{ tipo: 'som', x: 1180, y: 330, d: .5, giro: .1, tam: 170, letra: '#c98af0', t: 'NHAC!' }, { tipo: 'balao', x: 1290, y: 620, d: 1.2, w: 300, rabo: [1090, 520], t: 'Valeu.' }], som: s => { s.toque('mordida', 1, .5); s.toque('pop', .3, 1.2) } }] };

// ---------- 3. a entrevista ----------
const Q3 = { q: [0, 1060, 1150, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#ffb52b'); raios(k, 575, 420, 16, 1200, '#ffcf5a'); reticula(k, -40, 540, w + 80, 560, '#e07a1f', 24, 10); for (let i = 0; i < 6; i++) com(k, 110 + i * 186, 170 + (i % 2) * 40, 0, () => letra(k, 'ROCK HOJE', 0, 0, 34, 160, '#c46a14', 'Pincel')) },
  meio(g, { f, t, n }) { alguem(g, 'reporter', 310, 1260, 2.45, { boca: f === 0 && falando(t, 2.2) ? 'grito' : f === 2 ? 'riso' : 'serio', olho: f === 2 ? 'arregala' : 'abre', cab: .06, e: [-40, -40, 1], maoE: 'papel', d: f ? [104, -96] : [74, -106], maoD: 'mic' }); ator(g, 'voz', 800, 1240, 2.55, { boca: f === 1 && t < .9 ? 2 : 0, passo: 2, cab: f === 1 ? -.4 : .1, d: [44, -114], maoD: 'mic', e: [-52, 0, 1] }) },
  passos: [
    { s: 3, falas: [{ tipo: 'balao', x: 420, y: 130, w: 640, rabo: [340, 420], t: 'O que querem dizer as letras?' }], som: s => { s.toque('pop', .3); s.ambiente('multidao', .1) } },
    { s: 2, limpa: true, falas: [{ tipo: 'balao', x: 800, y: 130, w: 300, rabo: [830, 370], t: 'Yes.' }], som: s => s.toque('pop', .3) },
    { s: 2.4, limpa: true, falas: [{ tipo: 'caixa', x: 575, y: 90, w: 900, t: 'Chamaram ele de gênio.' }], som: s => s.toque('carimbo', .4) }] };

// ---------- 4. o ensaio ----------
const botao = (k, max) => { forma(k, elipse(0, 0, 150), '#cfd6d8', 9); for (let i = 0; i <= 12; i++) { const a = 2.35 + i / 12 * 4.71; letra(k, String(i), Math.cos(a) * 118, Math.sin(a) * 118 + 12, 30, 50, i > 10 ? '#d8323c' : TINTA, 'Marcador') } forma(k, elipse(0, 0, 84), '#2a2136', 8); const a = 2.35 + max / 12 * 4.71; traco(k, [[Math.cos(a) * 20, Math.sin(a) * 20], [Math.cos(a) * 76, Math.sin(a) * 76]], 13, '#fff3d2', false) };
const Q4 = { q: [1210, 1060, 1990, 1050], base: 2,
  fundo(k, w, h) { tudo(k, w, h, '#3a5a7a'); for (let y = 0; y < 820; y += 130) for (let x = -40; x < w + 60; x += 130) { forma(k, ret(x, y, 118, 118), '#46688a', 4); hachura(k, x + 60, y + 60, 50, 50, 12, 2.4, '#2f4a66') } forma(k, ret(-90, 830, w + 180, 320), '#5a3a34', 9); com(k, 995, 380, -.02, () => { pecaN(k, ret(-170, -60, 340, 120), '#d8323c', 8); letra(k, 'ENSAIO', 0, 32, 90, 300, '#fff3d2', 'Pincel') }) },
  meio(g, { f, t, n, b, l, a }) { const bum = f === 2; if (bum) pisca(g, 'bum', l, a, n, (k, i) => { k.fillStyle = '#ffc93a'; k.fillRect(0, 0, l, a); raios(k, 995, 560, 17, 1600, '#ff5a2a', 200, i * .1); reticula(k, 0, 500, l, 550, '#d8323c', 26, 11) });
    const tr = n % 2 ? 4 : -4; for (const [x, v] of [[330, 1], [1660, -1]]) com(g, x + (f ? tr : 0), 960, bum ? v * .16 : 0, () => cola(g, v > 0 ? amp(!bum) : guarda('ampn/' + bum, AMP, 2.35, k => pintaAmp(k, !bum, 'NINA'))), 2); ator2(g, 'guitarra', 700, 1030, 1.75, f, bum, b); ator2(g, 'baixo', 1290, 1030, 1.75, f, bum, b); if (bum) { fumaca(g, 330, 420, t * 2, 5, 400); fumaca(g, 1660, 420, t * 2 + .3, 5, 400) }
    if (f < 2) for (const [x, m] of [[180, f ? 11 : 6 + (n >> 3) % 4], [1810, f ? 12 : 7 + (n >> 3) % 4]]) poe(g, guarda('botao/' + m, [330, 330, 165, 165], 1, k => botao(k, m)), x, 210, .95) },
  passos: [
    { s: 3.6, falas: [{ tipo: 'caixa', x: 995, y: 84, w: 1300, t: 'No ensaio, cada um queria tocar mais alto que o outro.' }], som: s => { s.ambiente(''); s.comeca({ guitarra: .8, baixo: .8 }) } },
    { s: 3.6, limpa: true, falas: [{ tipo: 'balao', x: 640, y: 120, w: 600, rabo: [715, 430], t: 'O meu vai até onze.' }, { tipo: 'grito', x: 1390, y: 130, w: 900, d: 1.4, tam: 64, rabo: [1310, 430], t: 'O MEU VAI ATÉ DOZE!' }], som: s => { s.camada({ guitarra: 1, baixo: 1.1 }, .3); s.toque('pop', .3); s.toque('carimbo', .7, 1.4) } },
    { s: 1.9, limpa: true, treme: true, falas: [{ tipo: 'som', x: 995, y: 170, giro: -.05, tam: 200, letra: '#fff3d2', t: 'KABUUUM!' }], som: s => { s.desliga(.3); s.toque('estouro', 1); s.toque('vidro', .6, .1) } }] };
import { musico } from './banda.mjs';
function ator2(g, q, x, y, e, f, bum, b) { musico(g, q, x, y, e, { b, animo: bum ? 'triste' : 'festa', parado: bum }) }

// ---------- 5. o corredor ----------
const Q5 = { q: [0, 2170, 1640, 1100],
  fundo(k, w, h) { tudo(k, w, h, '#1b1430'); const p = [[620, 200], [1100, 200], [1100, 700], [620, 700]]; forma(k, [[-90, -90], [620, 200], [620, 700], [-90, 1190]], '#3a2f5a', 8); forma(k, [[w + 90, -90], [1100, 200], [1100, 700], [w + 90, 1190]], '#2f2650', 8); forma(k, [[-90, 1190], [620, 700], [1100, 700], [w + 90, 1190]], '#4a3a4e', 8); forma(k, p, '#e8b45a', 8); dentro(k, p, () => raios(k, 860, 450, 12, 500, '#ffd88a', 30)); k.globalAlpha = .28; forma(k, [[620, 700], [1100, 700], [1420, 1190], [340, 1190]], '#ffd88a', 0); k.globalAlpha = 1; for (const [x, y, s] of [[180, 330, 1.2], [440, 390, .75]]) com(k, x, y, 0, () => { forma(k, ret(-70, -90, 140, 200), '#574a6c', 6); caveira(k, 0, 0, .3, { traz: 9 }) }, s); letra(k, 'PALCO', 860, 178, 60, 300, '#ff6a5a', 'Marcador') },
  meio(g, { f, t, n }) { g.save(); alguem(g, 'lucro', 960, 860, 1.45, { boca: f === 1 && falando(t, 2.8) ? 'grito' : 'riso', cab: -.12, e: [-96, -92, 1], d: [48, -40, -1], maoD: 'tijolao' }); ator(g, 'guitarra', 740, 850, 1.4, { animo: 'triste', d: [30, -52, -1], maoD: 'carta', e: [-20, -44, 1] }); g.restore();
    com(g, 1430, 1120, 0, () => cola(g, amp(false)), 1.75); com(g, 1240, 1160, 0, () => cola(g, guarda('caixote/', [380, 340, 190, 320], 1.2, k => { pecaN(k, ret(-170, -300, 340, 300), '#3a3048', 9, () => { for (const x of [-150, 130]) forma(k, ret(x, -300, 20, 300), '#8b93a3', 4) }); letra(k, 'FRÁGIL', 0, -120, 76, 280, '#ffd23f', 'Marcador') }))); g.save(); g.beginPath(); g.rect(1000, 0, 640, 870); g.clip(); rod(g, 1290, 1270, 2, { olho: 'arregala', boca: f === 2 ? 'triste' : 'serio', cab: -.16, inc: -.08, e: [-60, -70, 1], d: [50, -60, -1], semPernas: true }); g.restore() },
  passos: [
    { s: 4.2, falas: [{ tipo: 'caixa', x: 560, y: 80, w: 1000, t: 'O Zeca andava estranho. Recebia umas cartas e escondia.' }], som: s => { s.ambiente('zumbido', .05); s.comeca({ dedilhado: .7 }) } },
    { s: 3.6, limpa: true, falas: [{ tipo: 'balao', x: 880, y: 130, w: 760, rabo: [945, 370], t: 'Sozinho, garoto, você resolve isso num mês.' }], som: s => s.toque('pop', .2) },
    { s: 3, limpa: true, falas: [{ tipo: 'caixa', x: 560, y: 80, w: 900, t: 'Eu ouvi. E não contei pra ninguém.' }] }] };

// ---------- 6. o cartaz ----------
const Q6 = { q: [1700, 2170, 1500, 1100],
  fundo(k, w, h) { tijolos(k, w + 90, h + 90, ['#a8472f', '#b05535', '#93392b', '#a04a30'], '#3a1a33', 100, 42); k.fillStyle = 'rgba(24,8,44,.3)'; k.fillRect(-90, -90, w + 180, h + 180); com(k, 750, 380, -.015, () => { k.fillStyle = 'rgba(16,8,28,.5)'; k.fillRect(-392, -340, 810, 730); pecaN(k, ret(-405, -355, 810, 730), '#ffcf2e', 10, () => raios(k, 0, 40, 15, 900, '#ff9a2e')); letra(k, 'TEATRO MUNICIPAL', 0, -286, 60, 700, TINTA, 'Marcador'); com(k, 0, 0, -.05, () => { letra(k, 'ZECA', 0, -90, 190, 760, '#d8323c', 'Pincel', 28); letra(k, 'FUZZ', 0, 85, 220, 760, '#d8323c', 'Pincel', 28) }); letra(k, 'e banda', 60, 200, 46, 200, TINTA, 'Marcador'); letra(k, 'HOJE', 0, 320, 80, 240, '#fff3d2', 'Pincel', 12) }); forma(k, ret(-90, 1010, w + 180, 200), '#4a3a5e', 9) },
  meio(g, { f: F, t, n }) { const f = Math.max(0, F - 1); ator(g, 'bateria', 160, 1130, 1.6, { animo: 'triste', passo: 2 }); ator(g, 'voz', 380, 1140, 1.6, { boca: f ? 1 : 0, d: [52, 0, -1], maoD: 'mic', e: [-50, 0, 1], passo: 2 }); ator(g, 'baixo', 1150, 1140, 1.65, { animo: f === 1 ? 'festa' : 'normal', passo: 2, e: f === 1 ? [-84, -130] : [-46, -20, 1], d: f === 1 ? [84, -136] : [46, -20, -1] }); ator(g, 'guitarra', 1370, 1150, 1.6, { animo: 'triste', e: [-50, 6, 1], d: [50, 6, -1], cab: 1.6 }); if (f) rod(g, 945, 1190, 1.35, { olho: 'arregala', boca: 'triste', cab: .06, e: [-48, 0, 1], d: [48, 0, -1] }) },
  passos: [
    { s: 2.2, som: s => { s.toque('carimbo', .8); s.camada({ dedilhado: .4 }, .4) } },
    { s: 1.8, foco: [560, 440, 500, 340], voo: .5, som: s => s.toque('carimbo', .4, .3) },
    { s: 2.8, foco: [0, 0, 1500, 1100], voo: .3, treme: true, falas: [{ tipo: 'grito', x: 1130, y: 210, w: 600, tam: 88, rabo: [1155, 540], t: 'E BANDA?!' }], som: s => { s.toque('carimbo', .8) } },
    { s: 4.4, limpa: true, falas: [{ tipo: 'caixa', x: 750, y: 90, w: 1200, t: 'Naquela noite, no teatro, ninguém olhou pra ninguém.' }], som: s => s.camada({ dedilhado: .8 }, .5) }] };
export default () => ({ pagina: [3200, 3270], quadros: [Q1, Q2, Q3, Q4, Q5, Q6] });
