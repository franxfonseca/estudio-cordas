import { json, nomeDe } from '../site/comum.mjs';
export async function POST(req) {
  const { codigo } = await req.json().catch(() => ({})), nome = nomeDe(codigo ?? '');
  if (!nome || !/^[\w-]{16,64}$/.test(codigo)) return json({ erro: 'convite' }, 401);
  return json({ nome }, 200, { 'set-cookie': `convite=${codigo}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax` });
}
