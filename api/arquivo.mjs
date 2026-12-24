import { get } from '@vercel/blob';
import { biblioteca, json, quem } from '../site/comum.mjs';
export async function GET(req) {
  if (!quem(req)) return json({ erro: 'convite' }, 401);
  const q = new URL(req.url).searchParams, pasta = q.get('pasta'), arquivo = q.get('arquivo');
  if (!/^\w+\.(json|mp3)$/.test(arquivo) || !(await biblioteca()).some(m => m.pasta === pasta)) return json({ erro: 'nao achei' }, 404);
  const r = await get(`musicas/${pasta}/${arquivo}`, { access: 'private', useCache: arquivo.endsWith('.mp3') });
  if (r?.statusCode !== 200) return json({ erro: 'nao achei' }, 404);
  // o endereco leva a versao da musica (?v=): o navegador guarda e nao baixa de novo
  return new Response(r.stream, { headers: { 'content-type': arquivo.endsWith('.mp3') ? 'audio/mpeg' : 'application/json', ...(r.blob.size ? { 'content-length': String(r.blob.size) } : {}), 'cache-control': q.has('v') ? 'private, max-age=31536000, immutable' : 'no-store' } });
}
