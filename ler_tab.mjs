// Le Guitar Pro/MusicXML. Uso: node ler_tab.mjs arquivo [numero_da_faixa]  -> JSON (sem numero: lista as faixas)
import fs from 'node:fs';
import * as at from '@coderline/alphatab';
const [,, arq, faixa] = process.argv, conf = new at.Settings();
const score = at.importer.ScoreLoader.loadScoreFromBytes(new Uint8Array(fs.readFileSync(arq)), conf);
const afin = t => [...t.staves[0].tuning].reverse();
if (faixa === undefined) {
  console.log(JSON.stringify(score.tracks.map((t, i) => ({ i, nome: t.name, cordas: afin(t) }))));
} else {
  const gen = new at.midi.MidiFileGenerator(score, conf, new at.midi.AlphaSynthMidiFileHandler(new at.midi.MidiFile()));
  gen.generate();                       // resolve repeticoes e mudancas de andamento
  const compassos = gen.tickLookup.masterBars, mapa = [];
  for (const c of compassos) for (const m of c.tempoChanges) mapa.push([m.tick, m.tempo]);
  const seg = tick => { let s = 0; for (let i = 0; i < mapa.length && mapa[i][0] < tick; i++) s += (Math.min(tick, mapa[i + 1]?.[0] ?? Infinity) - mapa[i][0]) * 60 / (mapa[i][1] * 960); return s; };
  const t = score.tracks[+faixa], notas = [], ultima = {};
  // Tecnica fica na nota de chegada: h hammer, p pull-off, s slide sem palhetar, S slide palhetando de novo; de = casa de onde vem
  const tec = new Map();
  for (const b of t.staves[0].bars) for (const v of b.voices) for (const be of v.beats) for (const n of be.notes) {
    const h = n.isHammerPullOrigin && n.hammerPullDestination, tipo = n.slideOutType, a = n.slideTarget;
    if (h && h.fret !== n.fret) tec.set(h, { l: h.fret > n.fret ? 'h' : 'p', de: n.fret });
    if (a && a.fret !== n.fret && (tipo === at.model.SlideOutType.Legato || tipo === at.model.SlideOutType.Shift)) tec.set(a, { l: tipo === at.model.SlideOutType.Legato ? 's' : 'S', de: n.fret });
  }
  for (const c of compassos) for (const v of t.staves[0].bars[c.masterBar.index].voices) for (const b of v.beats) for (const n of b.notes) {
    const ini = c.start + b.playbackStart, fim = seg(ini + b.playbackDuration), corda = n.string - 1;
    if (n.isTieDestination && ultima[corda]) { ultima[corda].d = fim; continue; }
    notas.push(ultima[corda] = { t: seg(ini), d: fim, n: n.realValue, c: corda, f: n.fret, x: n.isDead ? 1 : 0, ...tec.get(n) });
  }
  notas.sort((a, b) => a.t - b.t);
  console.log(JSON.stringify({ nome: `${score.artist} - ${score.title}`, artista: score.artist, faixa: t.name, cordas: afin(t), notas, compassos: compassos.map(c => seg(c.start)), batidas: compassos.flatMap(c => Array.from({ length: c.masterBar.timeSignatureNumerator }, (_, i) => [seg(c.start + i * 3840 / c.masterBar.timeSignatureDenominator), i ? 0 : 1])), secoes: compassos.flatMap((c, i) => c.masterBar.section ? [[c.masterBar.section.text || c.masterBar.section.marker, i + 1]] : []) }));
}
