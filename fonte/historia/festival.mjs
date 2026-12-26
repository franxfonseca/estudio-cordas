// Antes do Festival. (spoiler)
import { TINTA, ale, ret, elipse, curva, traco, forma, dentro, hachura, letra } from '../traco.mjs';
import { com, cola, pecaN, tom } from '../ferramentas.mjs';
import { caveira, respingo } from '../pichacao.mjs';
import { noite, neon, nuvem } from '../lugares/comum.mjs';
import { CAO, cao } from '../lugares/garagem.mjs';
import { raios, reticula, impacto, falando, tudo, guarda, poe, pisca, pancada, fumaca, notaM, COISAS, quarto, mesa, perua, estrela } from './coisas.mjs';
import { rod, ator, alguem } from './elenco.mjs';
const cachorro = (g, x, y, e, f, vira = 1, a = 0) => poe(g, guarda('cao/' + f, CAO, e, cao(f)[1]), x, y, e, a, vira);

// ---------- 1. a vaga ----------
const Q1 = { q: [0, 0, 1500, 1000], base: 2,
  fundo(k, w, h) { quarto(k, w, h, '#33306a', '#3b3878', '#4a3a5e', 780); com(k, 1290, 250, .05, () => { pecaN(k, ret(-150, -130, 300, 260), '#d8323c', 8); letra(k, 'ARENA', 0, -10, 90, 270, '#ffd23f', 'Pincel', 12); letra(k, 'ESGOTADO', 0, 80, 50, 260, '#fff3d2', 'Marcador') }) },
  meio(g, { f, t, n }) { ator(g, 'bateria', 170, 1000, 1.8, { passo: 2, animo: 'normal', e: [-80, -130], d: [58, 0, -1] }); ator(g, 'voz', 430, 1000, 1.8, { boca: 1, d: [44, -112], maoD: 'mic', e: [-50, 0, 1] }); ator(g, 'baixo', 730, 1010, 2, { animo: falando(t, 2.6) ? 'festa' : 'normal', passo: 2, e: [-46, 0, 1], d: [88, -70, -1] }); rod(g, 1130, 1030, 2, { colete: true, toca: true, bone: false, olho: 'arregala', boca: 'riso', e: [-24, -34, 1], d: [100, -78, -1] }); com(g, 1390, 960, 0, () => cola(g, guarda('esf/', [240, 320, 120, 130], 1.4, k => COISAS.esfregao(k))), 1.1) },
  passos: [{ s: 4, falas: [{ tipo: 'balao', x: 520, y: 105, w: 960, rabo: [660, 385], t: 'Você tocou pra caralho. A vaga é tua.' }], som: s => { s.ambiente('multidao', .2, .4); s.toque('uhu', .4); s.toque('pop', .3) } }] };

// ---------- 2. o sonho ----------
const Q2 = { q: [1560, 0, 1640, 1000],
  fundo(k, w, h) { tudo(k, w, h, '#7a2f8a'); raios(k, 820, 560, 20, 1500, '#e2559a', 0); reticula(k, -40, 500, w + 80, 560, '#5a1f6a', 26, 12); for (let i = 0; i < 30; i++) forma(k, estrela(ale(0, w), ale(0, 800), ale(10, 34), 5, .45), '#ffd23f', 4); letra(k, 'RODIE FUZZ', 820, 230, 230, 1400, '#ffcf2e', 'Pincel', 34) },
  meio(g, { f, t, n, b }) { const e = 2.1 + Math.sin(t * 2) * .03; for (const l of [-1, 1]) for (let i = 0; i < 3; i++) alguem(g, i % 2 ? 'fa1' : 'fa2', 820 + l * (420 + i * 170), 1130 + i * 20 - Math.abs(Math.sin(t * 6 + i)) * 24, 1.5, { olho: 'arregala', boca: 'grito', e: [-70, -140], d: [70, -140] }); com(g, 820, 1060, 0, () => { rod(g, 0, 0, e, { colete: true, toca: true, bone: false, olho: 'fecha', boca: 'grito', vento: n >> 2 & 1 ? .5 : .62, inc: -.1, cab: -.1, e: [-24, -34 - (n >> 1 & 1) * 14, 1], d: [100, -78, -1], pes: [[-70, 0], [66, 0]] }) }) },
  passos: [
    { s: 3.8, falas: [{ tipo: 'caixa', x: 820, y: 935, w: 1300, t: 'Eu, rockstar. Pensei nisso uns quatro segundos.' }], som: s => { s.comeca({ guitarra: .9, baixo: .8, canto: .4, bateria: 1 }); s.ambiente('multidao', .5, .1); s.toque('uhu', .8) } },
    { s: 1.8, limpa: true, falas: [{ tipo: 'caixa', x: 820, y: 935, w: 700, t: 'Foram bons.' }], som: s => { s.desliga(1.4); s.ambiente('', 0, 1.4) } }] };

// ---------- 3. as cartas ----------
const Q3 = { q: [0, 1060, 1500, 1050],
  fundo(k, w, h) { mesa(k, -90, -90, w + 180, h + 180, '#4a3a4e'); // o case aberto, de cima
    com(k, 420, 590, -.12, () => { pecaN(k, ret(-330, -330, 660, 660), '#2a2136', 12); forma(k, ret(-280, -280, 560, 560), '#a8245a', 7); hachura(k, -280, -280, 560, 560, 30, 3, '#7a1a40') }); for (const [x, y, a] of [[250, 470, -.5], [430, 700, .4], [330, 820, -.2]]) com(k, x, y, a, () => COISAS.carta(k), 2.6);
    com(k, 1010, 540, .05, () => { k.fillStyle = 'rgba(16,8,28,.5)'; k.fillRect(-352, -424, 736, 900); pecaN(k, ret(-370, -440, 740, 890), '#fffaf0', 9); forma(k, ret(-330, -404, 660, 104), '#d8323c', 5); letra(k, 'AVISO DE LEILÃO', 0, -330, 66, 620, '#fff3d2', 'Pincel'); const L = [['Casa da vó Dita', 50], ['(com a garagem)', 38], ['Penhorada por Zeca para pagar:', 34], ['1 baixo roxo', 38], ['1 perua (não anda)', 38], ['214 cervejas', 38], ['1 hotel, 1 TV, 1 limousine', 38], ['1000 balas (roxas)', 38]]; L.forEach(([x, s], i) => { letra(k, x, 0, -232 + i * 68, s, 660, i === 2 ? '#d8323c' : TINTA, 'Marcador') }); com(k, 200, 370, -.2, () => { traco(k, ret(-130, -44, 260, 88), 9, '#d8323c'); letra(k, 'VENCIDO', 0, 22, 58, 230, '#d8323c', 'Pincel') }) }) },
  meio() { },
  passos: [
    { s: 3.6, falas: [{ tipo: 'caixa', x: 480, y: 80, w: 900, t: 'Aí, guardando a guitarra, achei as cartas.' }], som: s => { s.ambiente('zumbido', .04, .3); s.comeca({ dedilhado: .8 }) } },
    { s: 5, limpa: true, foco: [600, 60, 830, 900], voo: .8, som: s => s.toque('carimbo', .3, 2.4) },
    { s: 4.2, foco: [0, 0, 1500, 1050], voo: .7, falas: [{ tipo: 'caixa', x: 560, y: 960, w: 1040, t: 'Ele não foi atrás de dinheiro. Foi pagar a gente.' }] }] };

// ---------- 4. domingo na TV ----------
const Q4 = { q: [1560, 1060, 1640, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#3fb8dc'); raios(k, 820, 620, 18, 1500, '#7fd8ee', 0); for (let i = 0; i < 17; i++) { const a = 3.1416 + i / 16 * 3.1416; forma(k, elipse(820 + Math.cos(a) * 700, 760 + Math.sin(a) * 560, 34), i % 2 ? '#ffd23f' : '#ff8fb8', 6) } letra(k, 'DOMINGO É SHOW', 820, 280, 140, 1200, '#fff3d2', 'Pincel', 26); forma(k, ret(-90, 850, w + 180, 300), '#e2559a', 10); for (let i = 0; i < 14; i++) forma(k, elipse(60 + i * 118, 850, 20), '#fff6d0', 5) },
  meio(g, { f, t, n }) { ator(g, 'guitarra', 820, 1010, 1.75, { animo: 'triste', passo: n >> 3 & 1 ? 2 : 0, lado: n >> 3 & 1 ? 1 : -1, d: [70, -110], maoD: 'maionese', e: [-34, -96], maoE: 'mic' }); alguem(g, 'lucro', 1500, 1030, 1.5, { boca: 'riso', e: [-76, -100], d: [48, -40, -1], maoD: 'tijolao' }); notaM(g, 640, 560, t, 3, '#ff8fb8'); for (const [x, q] of [[190, 'fa1'], [400, 'fa2']]) alguem(g, q, x, 1030, 1.5, { olho: 'fecha', boca: 'serio', e: [-60, -110], d: [60, -110], maoE: 'maionese', maoD: 'maionese' }, (n >> 3 & 1 ? .05 : -.05)) },
  passos: [
    { s: 4.4, falas: [{ tipo: 'caixa', x: 520, y: 80, w: 900, t: 'Domingo, ao vivo, pro Brasil inteiro.' }, { tipo: 'balao', x: 1165, y: 415, w: 500, d: 1.2, rabo: [880, 500], t: '♪ É a maionese do amoooor…' }], som: s => { s.ambiente(''); s.comeca({ teclado: .6 }) } }] };

// ---------- 5. o playback ----------
const maquina = (k, vivo) => { pecaN(k, ret(-240, -520, 480, 500), '#5a5168', 9); for (const x of [-110, 110]) { forma(k, elipse(x, -380, 96), '#2a2136', 8); for (let i = 0; i < 3; i++) forma(k, elipse(x + Math.cos(i * 2.09) * 52, -380 + Math.sin(i * 2.09) * 52, 22), '#8b93a3', 5); forma(k, elipse(x, -380, 16), '#d8323c', 4) } forma(k, ret(-200, -250, 400, 90), vivo ? '#9fe07a' : '#2f3a2f', 6); letra(k, 'PLAYBACK', 0, -182, 66, 380, vivo ? TINTA : '#5a6a5a', 'Marcador'); for (let i = 0; i < 6; i++) forma(k, ret(-196 + i * 68, -130, 50, 46), i % 2 ? '#ffc93a' : '#d8323c', 5) };
const Q5 = { q: [0, 2170, 1460, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#3a2c54'); for (const x of [60, 330, 1300]) { traco(k, [[x, -90], [x + 30, 900]], 14, '#241a3a', false) } k.globalAlpha = .25; forma(k, [[-90, -90], [420, -90], [160, 1140], [-90, 1140]], '#3fb8dc', 0); k.globalAlpha = 1; forma(k, ret(-90, 880, w + 180, 260), '#2a2040', 9); com(k, 180, 230, -.05, () => { pecaN(k, ret(-130, -56, 260, 112), '#d8323c', 7); letra(k, 'NO AR', 0, 30, 78, 230, '#fff3d2', 'Pincel') }) },
  meio(g, { t, l, a, n }) { const v = t > 1.55, arma = t > 1.2; if (v) pisca(g, 'luz', l, a, n, (k, i) => { k.fillStyle = '#ff5a2a'; k.fillRect(0, 0, l, a); raios(k, 960, 640, 15, 1700, '#ffc93a', 60, i * .1) }); com(g, 1080 + (v && n % 2 ? 8 : 0), 990, v ? .05 : 0, () => cola(g, guarda('maq/' + v, [520, 560, 260, 540], 1.4, k => maquina(k, !v))), 1.3); if (v) fumaca(g, 1090, 300, t, 5, 260);
    rod(g, arma ? v ? 560 : 520 : 560, 1010, 2.1, v ? { olho: 'fecha', boca: 'forca', inc: -.26, cab: .14, e: [-88, -96, 1], d: [70, -110, -1], pes: [[-14, 0], [96, -86]] } : arma ? { olho: 'arregala', boca: 'forca', inc: -.2, cab: .1, e: [-90, -70, 1], d: [78, -88, -1], pes: [[4, 0], [-92, -58]] } : { olho: 'abre', boca: 'serio', cab: .08, e: [-48, 0, 1], d: [24, -128], pes: [[-30, 0], [30, 0]] }); if (v && t < 2) pancada(g, 790, 830, 1) },
  passos: [{ s: 3.2, treme: true, trava: 1.55, falas: [{ tipo: 'caixa', x: 730, y: 80, w: 1100, t: 'Aí eu usei toda a minha experiência técnica.' }, { tipo: 'som', x: 1100, y: 250, d: 1.55, giro: -.1, tam: 210, letra: '#ff4f3a', t: 'TUM!' }], som: s => { s.camada({ teclado: .35 }, .1); s.toque('chute', 1, 1.55); setTimeout(() => s.desliga(.9), 1550) } }] };

// ---------- 6. cara a cara ----------
const Q6 = { q: [1520, 2170, 1680, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#2f7f9a'); raios(k, 840, 520, 14, 1300, '#3a93b0', 60); reticula(k, -40, 580, w + 80, 540, '#1f5a72', 24, 9) },
  meio(g, { f, t, n }) { const abraca = f === 2; if (abraca) { ator(g, 'voz', 590, 1230, 2.2, { boca: 1, e: [-50, 0, 1], d: [88, -96], cab: .2 }); ator(g, 'bateria', 1150, 1240, 2.3, { animo: 'triste', passo: 2, cab: 0, e: [-110, -84, 1], d: [66, 0, -1] }); ator(g, 'guitarra', 940, 1260, 2.3, { animo: 'triste', cab: .6, e: [-70, -60, 1], d: [40, -20, -1] }); ator(g, 'baixo', 750, 1260, 2.35, { passo: 0, e: [-30, -40, 1], d: [96, -84, -1] }); cachorro(g, 1430, 1000, 1.7, 'festa') }
    else { ator(g, 'baixo', 470, 1270, 2.6, { animo: f !== 1 && falando(t, 2.4) ? 'festa' : f === 1 ? 'triste' : 'normal', passo: 2, e: [-50, 0, 1], d: f === 0 ? [94, -70, -1] : [46, 0, -1] }); ator(g, 'guitarra', 1210, 1270, 2.6, { animo: 'triste', passo: 2, cab: f === 1 ? 1.7 : 1.1, e: [-52, 6, 1], d: [52, 6, -1] }) } },
  passos: [
    { s: 3.4, falas: [{ tipo: 'balao', x: 860, y: 130, w: 620, rabo: [560, 420], t: 'Por que você não falou, porra?' }], som: s => { s.ambiente(''); s.toque('pop', .3) } },
    { s: 3, limpa: true, falas: [{ tipo: 'balao', x: 960, y: 170, w: 400, rabo: [1170, 440], t: 'Vergonha.' }], som: s => { s.comeca({ dedilhado: .8 }); s.toque('pop', .2) } },
    { s: 4.4, limpa: true, falas: [{ tipo: 'balao', x: 840, y: 100, w: 1300, rabo: [795, 470], t: 'Idiota. A garagem é de todo mundo.' }], som: s => { s.toque('pop', .3) } }] };

// ---------- 7. o contrato ----------
const Q7 = { q: [0, 3280, 1760, 1050],
  fundo(k, w, h) { tudo(k, w, h, '#2f7d5a'); raios(k, 1100, 520, 16, 1500, '#3a9a6e', 0); reticula(k, -40, 580, w + 80, 540, '#1d5640', 24, 10) },
  meio(g, { f, t, n }) { alguem(g, 'lucro', 1240, 1200, 2.4, { boca: f ? 'forca' : 'grito', olho: f ? 'arregala' : 'abre', cab: f ? .1 : -.05, e: f === 0 ? [-108, -66] : [-104, -90], maoE: f === 0 ? 'contrato' : undefined, d: [70, -110], maoD: 'tijolao', grande: true }); if (f === 0) cachorro(g, 330, 980, 2, 'sobe'); else if (f === 1) { const u = Math.min(1, t * 5); poe(g, guarda('contr/', [120, 150, 60, 120], 3, k => COISAS.contrato(k)), 900, 640, 2.2, -.2); cachorro(g, 330 + 470 * u, 980 - 330 * Math.sin(u * 1.5), 2.2, 'festa', 1, -.35) } else { cachorro(g, 470, 1000, 2.4, n >> 2 & 1 ? 'desce' : 'sobe'); com(g, 345, 790, .3, () => cola(g, guarda('resto/', [120, 90, 60, 45], 2.4, k => { pecaN(k, [[-40, -30], [30, -34], [42, -6], [20, 4], [30, 24], [-6, 14], [-22, 30], [-44, 10]], '#fffaf0', 4); for (const y of [-18, -8, 2]) traco(k, [[-30, y], [20, y]], 2, '#8a7ba0', false) })), 1.5) } },
  passos: [
    { s: 3, falas: [{ tipo: 'grito', x: 1370, y: 170, w: 620, rabo: [1290, 440], t: 'TEM CONTRATO! TÁ ASSINADO!' }], som: s => { s.camada({ dedilhado: 0 }, .2); s.toque('carimbo', .7) } },
    { s: 1.7, limpa: true, treme: true, trava: .2, falas: [{ tipo: 'som', x: 640, y: 260, d: .2, giro: -.12, tam: 230, letra: '#ffc93a', t: 'NHAC!' }], som: s => { s.toque('mordida', 1, .2); s.toque('rasga', .9, .3) } },
    { s: 3.6, limpa: true, falas: [{ tipo: 'caixa', x: 640, y: 90, w: 1100, t: 'O melhor advogado que a gente já teve.' }], som: s => { s.toque('latido', .5, .6); s.comeca({ guitarra: .5, baixo: .7, bateria: .7 }, 6000) } }] };

// ---------- 8. de volta para a estrada ----------
const Q8 = { q: [1820, 3280, 1380, 1050],
  fundo(k, w, h) { ['#6a3f8e', '#c0588e', '#f0806a', '#ffb35a', '#ffd88a'].forEach((c, i) => { k.fillStyle = c; k.fillRect(-90, -90 + i * 150, w + 180, 1300) }); raios(k, 690, 640, 18, 1300, '#ffe8a0', 150); forma(k, elipse(690, 640, 140), '#fff0b0', 9); const p = [[-90, 700]]; for (let i = 0; i <= 10; i++) p.push([-90 + i * 156, 690 + Math.sin(i * 1.3) * 50]); p.push([w + 90, 1200], [-90, 1200]); forma(k, p, '#8a4a7a', 8); forma(k, [[600, 700], [780, 700], [1400, 1150], [-20, 1150]], '#574a6c', 9); for (let i = 0; i < 5; i++) { const y = 740 + i * i * 22; forma(k, [[690 - 4 - i * 3, y], [690 + 4 + i * 3, y], [690 + 7 + i * 4, y + 14 + i * 9], [690 - 7 - i * 4, y + 14 + i * 9]], '#ffd23f', 0) } com(k, 1120, 330, .04, () => { traco(k, [[0, 0], [0, 490]], 18); traco(k, [[0, 0], [0, 490]], 9, '#8a5a38', false); pecaN(k, [[-190, -70], [150, -70], [220, 0], [150, 70], [-190, 70]], '#fff3d2', 8); letra(k, 'FESTIVAL', -10, 30, 82, 320, '#e63f5a', 'Pincel') }) },
  meio(g, { t, n }) { perua(g, 640 + t * 14, 960, 1.05, n, { roda: t * 12 }); cachorro(g, 520 + t * 14, 470 + [0, -3, 1, -4][n % 4], .95, n % 6 < 3 ? 'sobe' : 'desce') },
  passos: [{ s: 4.8, falas: [{ tipo: 'caixa', x: 620, y: 110, w: 1080, t: 'Faltava o dinheiro da casa. Por sorte, tinha um festival no caminho.' }], som: s => { s.ambiente('motor', .3, .3); s.camada({ guitarra: .75, baixo: .85, canto: .4, bateria: 1 }, .3); s.abafa(18000, .5); s.toque('buzina', .35, 2.2) } }] };
export default () => ({ pagina: [3200, 4330], quadros: [Q1, Q2, Q3, Q4, Q5, Q6, Q7, Q8] });
