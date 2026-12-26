// O diretor: decide que camera filma a musica e quando troca. Cortes secos e viagens, sempre na cabeca do compasso.
// Conversa com o palco por: pede(n) e pedeViagem(a, b, t) encomendam o desenho; tem(n) e temViagem() dizem se ja chegou
export const QPS = 12; // quadros por segundo da camera: o mesmo passo do desenho animado
export class Diretor {
  constructor({ cams, inicio, viaja, palco, calmo = false, sorte = Math.random }) { Object.assign(this, { cams, inicio, viaja, palco, calmo, sorte, saco: [], secos: 1, ult: 0 }); this.n = inicio; this.trilho = null; this.prox = null; this.desde = 0; this.ate = this.alvo = 0; this.anda = null }
  // todas as cameras passam antes de alguma repetir
  tira(serve = () => true) { if (!this.saco.some(n => n !== this.n)) { const s = Array.from({ length: this.cams }, (_, i) => i); for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(this.sorte() * (i + 1)); [s[i], s[j]] = [s[j], s[i]] } this.saco = s.filter(n => n !== this.n) } const i = this.saco.findIndex(n => n !== this.n && serve(n)); return i < 0 ? undefined : this.saco.splice(i, 1)[0] }
  compassos(B) { if (this.deB !== B) { this.deB = B; this.comp = B.filter(b => b[1]).map(b => b[0]).filter((t, i, l) => !i || t > l[i - 1] + .4) } return this.comp }
  // o compasso mais perto da hora x, nunca antes de min
  perto(x, min) { let m; for (const t of this.comp) if (t >= min && (m === undefined || Math.abs(t - x) < Math.abs(m - x))) m = t; return m ?? Infinity }
  planeja(t, d) {
    const festa = d.animo === 'festa', [a, b] = festa ? [4, 7.5] : [7, 14], min = t + (festa ? 3 : 5), dura = a + this.sorte() * (b - a), parte = (d.secoes || []).find(s => s.t >= min && s.t < t + 16 && !/^Compassos/.test(s.nome))?.t;
    this.desde = t; this.ate = this.alvo = this.perto(parte ?? t + dura, min);
    if (!this.prox) { let n; const quer = !this.calmo && (this.secos >= 2 || this.secos && parte !== undefined); if (quer) n = this.tira(m => this.viaja(this.n, m)); const viagem = n !== undefined; n ??= this.tira(); this.prox = { n, viagem }; if (n !== undefined) this.palco.pede(n); if (viagem) this.palco.pedeViagem(this.n, n, this.ate) }
    // o quadro quase parado respira: chega perto ou se afasta de leve. Antes de viajar termina no lugar exato; depois de viajar comeca nele
    const veio = this.veioDeViagem, vai = this.prox.viagem; this.veioDeViagem = false; this.anda = this.calmo || veio && vai ? null : { de: veio ? 0 : vai ? 1 : this.sorte() < .5 ? 0 : 1, x: .3 + this.sorte() * .4 }; if (this.anda) this.anda.a = 1 - this.anda.de }
  // devolve o que esta no ar: { n, zoom, x } ou { viagem: j, u }
  quadro(t, d) {
    const B = d.batidas || []; this.compassos(B);
    // abertura da musica: a camera vem de outro ponto do lugar ate a da musica (ou so se aproxima, se a viagem nao ficou pronta)
    if (d.abertura) { const { u, parada, cheia } = d.abertura, N = cheia && !this.calmo ? this.palco.temAbertura() : 0; if (this.trilho) { this.trilho = null; this.prox = null; this.palco.chegou() } if (this.prox?.viagem) this.prox = null; this.abriu = !parada; this.comeca = false; this.ult = t;
      if (this.palco.tem(this.inicio)) this.n = this.inicio; else this.palco.pede(this.inicio); const j = Math.floor(u * N); if (N && !parada && j < N) return { viagem: j, N, a: this.palco.deOnde(), b: this.inicio }; return { n: this.n, zoom: this.calmo || parada || N ? 1 : 1 + (cheia ? .24 : .1) * (1 - u) ** 2, x: .5 } }
    if (!this.comeca || t < this.ult - .3 || t > this.ult + 2) { // comeco da musica, ou pulou para outro ponto
      if (this.trilho) { this.n = this.palco.tem(this.trilho.n) ? this.trilho.n : this.n; this.trilho = null; this.prox = null } if (t < 1 && this.palco.tem(this.inicio) && this.n !== this.inicio) { this.n = this.inicio; this.prox = null }
      this.comeca = true; this.veioDeViagem = !!this.abriu; if (this.abriu) { this.abriu = false; this.palco.chegou() } if (this.prox?.viagem) this.prox = null; this.planeja(t, d) } this.ult = t;
    if (this.trilho) { const j = Math.floor((t - this.trilho.ini) * QPS); if (j < this.trilho.N) return { viagem: Math.max(0, j), N: this.trilho.N, a: this.n, b: this.trilho.n }; const fim = this.trilho.ini + this.trilho.N / QPS; this.n = this.trilho.n; this.trilho = null; this.prox = null; this.veioDeViagem = true; this.palco.chegou(); this.planeja(fim, d) }
    if (t >= this.ate && this.prox) { const p = this.prox;
      if (p.n !== undefined && this.palco.tem(p.n) && (!p.viagem || this.palco.temViagem())) { const h = t - this.ate < .25 ? this.ate : t;
        if (p.viagem) { this.secos = 0; this.trilho = { ini: h, N: this.palco.temViagem(), n: p.n }; return { viagem: 0, N: this.trilho.N, a: this.n, b: p.n } }
        this.secos++; this.n = p.n; this.prox = null; this.planeja(h, d) }
      else this.ate = this.perto(t, t + .05) } // o desenho ainda nao chegou: fica mais um compasso
    const p = this.anda && this.alvo > this.desde ? Math.max(0, Math.min(1, (t - this.desde) / (Math.min(this.alvo, this.desde + 20) - this.desde))) : 0;
    return { n: this.n, zoom: this.anda ? 1 + .055 * (this.anda.de + (this.anda.a - this.anda.de) * p) : 1, x: this.anda?.x ?? .5 } } }
