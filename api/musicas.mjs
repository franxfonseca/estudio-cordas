import { biblioteca, json, quem } from '../site/comum.mjs';
export async function GET(req) { return quem(req) ? json(await biblioteca()) : json({ erro: 'convite' }, 401) }
