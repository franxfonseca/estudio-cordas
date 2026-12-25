// O que todas as partes do jogo usam: atalhos, cores, dificuldade, o que fica guardado no navegador e o placar do site
const $=i=>document.getElementById(i);
const cria=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const guarda=(k,v)=>v===undefined?localStorage.getItem(k):localStorage.setItem(k,v);
const dorme=ms=>new Promise(r=>setTimeout(r,ms)),parado=matchMedia('(prefers-reduced-motion:reduce)');
// devolve a vez para a tela, para um trabalho longo nao travar a animacao
const respira=()=>globalThis.scheduler?.yield?.()??dorme(0);
const hms=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'),mil=n=>n.toLocaleString('pt-BR'),trava=x=>Math.max(0,Math.min(1,x));
const med=a=>a.length?[...a].sort((x,y)=>x-y)[a.length>>1]:0;
// o encaixe automatico da tab pode deixar uma ou outra nota fora de ordem; o jogo todo conta com a ordem do tempo
const emOrdem=l=>l?.sort((a,b)=>a.t-b.t);
// primeiro lugar de uma lista em ordem de tempo com t >= x
const desde=(l,x)=>{let a=0,b=l.length;while(a<b){const m=a+b>>1;l[m].t<x?a=m+1:b=m}return a};
// Da corda mais grave para a mais aguda: E verde, A vermelho, D amarelo, G azul, B laranja, E roxo. VIVA = corda soando
const COR=['#3aa657','#d9434a','#dcbf2c','#3f82dd','#e88324','#9558d6'],VIVA=['#35f573','#ff3b45','#ffee2e','#3fa9ff','#ff9c1f','#c65cff'],TOM=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const nomeNota=p=>p?TOM[(Math.round(p)%12+12)%12]:'';
// Dificuldade: nome, janela de acerto em ms (para mais e para menos) e pontos por nota
const DIFS=[['Fácil',250,100],['Médio',180,150],['Difícil',120,200]];

// ---------- arquivos das musicas ----------
const url=(m,arq)=>'/musicas/'+encodeURIComponent(m.pasta)+'/'+arq+(m.v?'?v='+m.v:'');
const leJson=(m,arq)=>fetch(url(m,arq+'.json')).then(r=>r.ok?r.json():null).catch(()=>null);
const rotulo=(m,q)=>q.inst==='bass'?'Baixo':m.partes.filter(x=>x.inst===q.inst).length>1?'Guitarra: '+q.faixa:'Guitarra';

// ---------- site ----------
// No site: entra por link de convite e placar coletivo. No PC (7780) nada disso
const SITE=location.port!=='7780',RANK=150;let eu='',ranking={};
const ordem=k=>Object.entries(ranking[k]||{}).sort((a,b)=>b[1].pts-a[1].pts);
async function entrar(){
  const c=/^#convite=([\w-]+)$/.exec(location.hash);if(!c)return;history.replaceState(null,'','/');
  await fetch('/api/entrar',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({codigo:c[1]})}).catch(()=>{})}
async function verPlacar(corpo){ // sem corpo so le; com corpo manda a pontuacao e ja recebe o placar novo
  const r=await fetch('/api/placar',corpo&&{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(corpo)});if(!r.ok)throw Error('placar');({eu,placar:ranking}=await r.json())}
