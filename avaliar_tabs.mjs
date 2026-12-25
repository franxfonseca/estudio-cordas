// Compara versoes de tab. Uso: node avaliar_tabs.mjs pasta_com_subpastas  -> uma linha por arquivo: duracao, guitarras e baixos com notas e trecho coberto
import fs from 'node:fs';
import path from 'node:path';
import * as at from '@coderline/alphatab';
const raiz = process.argv[2], res = [];
for (const m of fs.readdirSync(raiz).sort()) { const d = path.join(raiz, m); if (!fs.statSync(d).isDirectory()) continue;
  for (const f of fs.readdirSync(d).filter(f => /\.gp\w?$/.test(f)).sort()) try {
    const conf = new at.Settings(), score = at.importer.ScoreLoader.loadScoreFromBytes(new Uint8Array(fs.readFileSync(path.join(d, f))), conf);
    const gen = new at.midi.MidiFileGenerator(score, conf, new at.midi.AlphaSynthMidiFileHandler(new at.midi.MidiFile())); gen.generate();
    const cs = gen.tickLookup.masterBars, mapa = cs.flatMap(c => c.tempoChanges.map(x => [x.tick, x.tempo]));
    const seg = k => { let s = 0; for (let i = 0; i < mapa.length && mapa[i][0] < k; i++) s += (Math.min(k, mapa[i + 1]?.[0] ?? Infinity) - mapa[i][0]) * 60 / (mapa[i][1] * 960); return s };
    const g = [], b = [];
    for (const t of score.tracks) { const st = t.staves[0], af = [...st.tuning]; if (st.isPercussion || !af.length || Math.min(...af) <= 0) continue; let n = 0; const usados = new Set();
      cs.forEach((c, i) => { for (const v of st.bars[c.masterBar.index].voices) for (const be of v.beats) if (be.notes.length) { n += be.notes.length; usados.add(i) } });
      if (n) (Math.min(...af) < 35 && af.length <= 5 ? b : af.length >= 6 ? g : []).push({ nome: t.name.trim(), n, cobre: Math.round(usados.size / cs.length * 100) }) }
    const fim = cs.at(-1); res.push({ m, f, dur: Math.round(seg(fim.end)), g, b });
  } catch (e) { res.push({ m, f, erro: String(e.message || e).slice(0, 90) }) } }
fs.writeFileSync(path.join(raiz, 'avaliacao.json'), JSON.stringify(res));
const q = a => a.sort((x, y) => y.n - x.n).slice(0, 4).map(x => `${x.nome.slice(0, 16)}:${x.n}/${x.cobre}%`).join(', ') || 'NENHUM';
for (const r of res) console.log(r.erro ? `${r.f}  ERRO ${r.erro}` : `${r.f}  ${Math.floor(r.dur / 60)}:${String(r.dur % 60).padStart(2, 0)}  G[${q(r.g)}]  B[${q(r.b)}]`);
