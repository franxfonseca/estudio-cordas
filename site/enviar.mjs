// Envia as musicas para o armazenamento privado. node --env-file=.env.local site/enviar.mjs [pasta]
import { get, list, put } from '@vercel/blob';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
const LIMITE = 0.95e9, so = process.argv[2], R = 'musicas/';
let blobs = [], cursor; do { const l = await list({ cursor }); blobs.push(...l.blobs); cursor = l.cursor } while (cursor);
const la = new Map(blobs.map(b => [b.pathname, b.size])); let total = blobs.reduce((s, b) => s + b.size, 0);
const velha = blobs.some(b => b.pathname === 'biblioteca.json') ? await new Response((await get('biblioteca.json', { access: 'private', useCache: false })).stream).json() : [];
const sha = x => createHash('sha256').update(x).digest('hex').slice(0, 10), bib = [];
for (const pasta of readdirSync(R)) {
  const d = R + pasta + '/', partes = readdirSync(d).filter(f => /^(bass|guitar)\w*\.json$/.test(f)).sort();
  if (!partes.length) continue;
  const lidas = partes.map(f => [f.slice(0, -5), JSON.parse(readFileSync(d + f, 'utf8'))]);
  const arqs = [...partes, 'musica.json', 'som.json', 'bass.mp3', 'guitar.mp3', 'resto.mp3'].filter(f => existsSync(d + f));
  const arquivos = Object.fromEntries(arqs.map(f => [f, sha(readFileSync(d + f))])), antiga = velha.find(m => m.pasta === pasta);
  if (so && so !== pasta) { if (antiga) bib.push(antiga); continue }
  bib.push({ pasta, nome: lidas[0][1].nome, v: sha(JSON.stringify(arquivos)), arquivos, partes: lidas.map(([id, p]) => ({ id, inst: p.inst, faixa: p.faixa || '', notas: p.notas.length })) });
  for (const f of arqs) {
    const t = statSync(d + f).size; total += t - (la.get(d + f) ?? 0);
    if (total > LIMITE) throw Error('Passaria de 0,95 GB: nao enviei ' + d + f);
    if (la.get(d + f) === t && antiga?.arquivos?.[f] === arquivos[f]) continue;
    await put(d + f, readFileSync(d + f), { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: f.endsWith('.mp3') ? 'audio/mpeg' : 'application/json' });
    console.log('enviado', d + f, (t / 1e6).toFixed(1) + ' MB');
  }
}
await put('biblioteca.json', JSON.stringify(bib), { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
console.log(bib.length, 'musica(s) na biblioteca,', (total / 1e6).toFixed(0), 'MB usados de 1000');
