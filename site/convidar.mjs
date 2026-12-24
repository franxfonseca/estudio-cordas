// node site/convidar.mjs Nome        cria (ou mostra) o link da pessoa
// node site/convidar.mjs --tirar Nome   cancela o link
// Os codigos ficam em ~/.segredos/estudio-cordas-convites.json; a Vercel so recebe o hash. Depois: npx vercel deploy --prod
import { createHash, randomBytes } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
const dir = homedir() + '/.segredos', arq = dir + '/estudio-cordas-convites.json', c = existsSync(arq) ? JSON.parse(readFileSync(arq, 'utf8')) : {};
const tirar = process.argv[2] === '--tirar', nome = process.argv[tirar ? 3 : 2];
if (!nome) { console.log(Object.keys(c).join(', ') || 'ninguem'); process.exit() }
if (tirar) delete c[nome]; else c[nome] ??= randomBytes(18).toString('base64url');
mkdirSync(dir, { recursive: true }); writeFileSync(arq, JSON.stringify(c, null, 1));
const valor = JSON.stringify(Object.fromEntries(Object.entries(c).map(([n, k]) => [createHash('sha256').update(k).digest('hex'), n])));
execFileSync('npx vercel env add CONVITES --environment production --force --yes --sensitive', { shell: true, input: valor, stdio: ['pipe', 'ignore', 'pipe'] });
console.log(tirar ? nome + ' sem acesso' : nome + ' convidado', '(vale depois do proximo deploy)');
