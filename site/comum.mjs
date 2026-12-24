// Convite: cada pessoa tem um link; aqui so fica o hash do codigo e o nome (variavel CONVITES)
import { createHash } from 'node:crypto';
import { get } from '@vercel/blob';
export const hash = c => createHash('sha256').update(c).digest('hex');
const convites = JSON.parse(process.env.CONVITES || '{}');
export const nomeDe = codigo => { const h = hash(String(codigo)); return Object.hasOwn(convites, h) ? convites[h] : null };
export const quem = req => { const m = /(?:^|;\s*)convite=([\w-]{16,64})/.exec(req.headers.get('cookie') || ''); return m ? nomeDe(m[1]) : null };
export const json = (x, status = 200, h = {}) => Response.json(x, { status, headers: { 'cache-control': 'no-store', ...h } });
export async function ler(arquivo, fresco = false) {
  const r = await get(arquivo, { access: 'private', useCache: !fresco });
  return r?.statusCode === 200 ? { dado: await new Response(r.stream).json(), etag: r.blob.etag } : null;
}
// A biblioteca muda pouco: guarda um minuto para gastar menos leituras
let bib, ate = 0;
export async function biblioteca() { if (!bib || Date.now() > ate) { bib = (await ler('biblioteca.json', true))?.dado ?? []; ate = Date.now() + 60000 } return bib }
