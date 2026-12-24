// Placar coletivo: um arquivo so, { "musica/parte": { nome: { pts, pct, maior, dia } } }. Vale a melhor pontuacao de cada um
import { put } from '@vercel/blob';
import { biblioteca, json, ler, quem } from '../site/comum.mjs';
const inteiro = (x, max) => Number.isInteger(x) && x >= 0 && x <= max;
export async function GET(req) {
  const eu = quem(req); if (!eu) return json({ erro: 'convite' }, 401);
  return json({ eu, placar: (await ler('placar.json', true))?.dado ?? {} });
}
export async function POST(req) {
  const eu = quem(req); if (!eu) return json({ erro: 'convite' }, 401);
  const x = await req.json().catch(() => ({})), parte = (await biblioteca()).find(m => m.pasta === x.pasta)?.partes.find(p => p.id === x.parte);
  if (!parte || !inteiro(x.pts, parte.notas * 400) || !inteiro(x.pct, 100) || !inteiro(x.maior, parte.notas)) return json({ erro: 'pontuacao' }, 400);
  const k = x.pasta + '/' + x.parte;
  for (let i = 0; i < 5; i++) {
    const atual = await ler('placar.json', true), p = atual?.dado ?? {}, antes = p[k]?.[eu];
    if (antes && antes.pts >= x.pts) return json({ eu, placar: p });
    (p[k] ??= {})[eu] = { pts: x.pts, pct: x.pct, maior: x.maior, dia: new Date().toISOString().slice(0, 10) };
    try { // se outra pessoa gravou no meio, le de novo e tenta outra vez
      await put('placar.json', JSON.stringify(p), { access: 'private', contentType: 'application/json', addRandomSuffix: false, ...(atual ? { allowOverwrite: true, ifMatch: atual.etag } : {}) });
      return json({ eu, placar: p });
    } catch (e) { if (i === 4) throw e; await new Promise(r => setTimeout(r, 100 + Math.random() * 300)) }
  }
}
