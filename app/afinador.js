// Afinador dentro da musica: pausa, ouve uma corda por vez e mostra se falta apertar ou soltar. A afinacao e a da musica aberta
let afCorda=-1,afPresa=-1,afLidas=[],afVisto=0,afBoa=0,afFoi=[],afPecas;
const CERTA=4; // centesimos de semitom para mais ou para menos que ja contam como afinada
// Altura com precisao de afinador: mede o tamanho de varias ondas juntas, em volta do que o YIN achou
function alturaFina(p){
  const sr=ac.sampleRate,T=sr/(440*2**((p-69)/12)),m=Math.max(1,Math.floor(1900/T)),L=m*T,d=Math.max(3,Math.ceil(L*.012)),a=Math.floor(L)-d,N=4096-a-2*d-2,v=[];
  for(let l=a;l<=a+2*d+1;l++){let s=0,e=0;for(let i=0;i<N;i++){const x=bt[i],y=bt[i+l];s+=(x-y)*(x-y);e+=x*x+y*y}v.push(s/(e||1))}
  let k=1;for(let i=1;i<v.length-1;i++)if(v[i]<v[k])k=i;const x=v[k-1],y=v[k],z=v[k+1];
  return 69+12*Math.log2(sr*m/(a+k+(x-z)/(2*(x-2*y+z)||1))/440)}
const nomeCorda=c=>{const n=TOM[D.cordas[c]%12],iguais=D.cordas.filter(m=>m%12===D.cordas[c]%12);return n+(iguais.length>1?(c===D.cordas.indexOf(iguais[0])?' grave':' aguda'):'')};

function abreAfinador(){
  if($('jogo').hidden||!D)return;const tocava=tocando;if(tocando)alternar();afCorda=afPresa=-1;afLidas=[];afFoi=D.cordas.map(()=>false);afVisto=afBoa=0;
  const P=afPecas={nota:cria('b','n'),diz:cria('p','d'),quanto:cria('small'),fio:cria('div','fio'),bola:cria('i'),cordas:cria('div','cs'),liga:cria('button','cheio','Conectar instrumento'),fecha:cria('button','','Fechar')},drop=D.cordas[1]-D.cordas[0]===7;
  P.fio.append(P.bola);P.liga.onclick=()=>conectar();P.fecha.onclick=fechaAfinador;
  P.cordas.append(...D.cordas.map((_,c)=>{const b=cria('button','',TOM[D.cordas[c]%12]);b.title='Afinar só esta corda: '+nomeCorda(c);b.style.setProperty('--cor',corDe(c));b.onclick=()=>{b.blur();afPresa=afPresa===c?-1:c;afCorda=afPresa;afLidas=[];afBoa=0;mostraAfinador()};return b}));
  $('afina').replaceChildren(cria('h2','','Afinador'),cria('p','qual',drop?'Esta música é em drop D: a corda mais grave desce de E para D.':'Esta música é em afinação padrão.'),P.nota,P.fio,P.diz,P.quanto,P.cordas,P.liga,P.fecha);
  $('afina').hidden=false;if(noMenu())painel();else if(afSo=!tocava||treino)abrePausa();mostraAfinador();if(!fluxo?.active&&!anT)conectar()}
// aberto pela tecla A com a musica parada: fecha tudo junto
let afSo=false;
function fechaAfinador(){$('afina').hidden=true;chamaRodie();if(afSo){afSo=false;return fechaPausa()}if(noMenu())$('continua').focus({preventScroll:true})}

// chamado pela escuta a cada quadro, com a nota que soa agora (ou null)
function afinando(p){
  const a=performance.now();
  if(p!==null){
    const f=alturaFina(p),c=afPresa>=0?afPresa:D.cordas.reduce((m,n,i)=>Math.abs(n-f)<Math.abs(D.cordas[m]-f)?i:m,0);
    if(c!==afCorda||afLidas.length&&Math.abs(f-med(afLidas))>.6&&a-afVisto>120){afCorda=c;afLidas=[];afBoa=0}
    afLidas.push(f);if(afLidas.length>14)afLidas.shift();afVisto=a;
    const e=(med(afLidas)-D.cordas[c])*100;
    if(afLidas.length<6||Math.abs(e)>CERTA){afBoa=0;if(Math.abs(e)>CERTA*2&&afLidas.length>=6)afFoi[c]=false}else{afBoa||=a;if(a-afBoa>350)afFoi[c]=true}}
  else if(a-afVisto>1500&&afLidas.length){afLidas=[];afBoa=0;if(afPresa<0)afCorda=-1}
  mostraAfinador()}
function mostraAfinador(){
  const P=afPecas,c=afCorda,ouve=afLidas.length>=4,m=ouve?med(afLidas):0,e=ouve?(m-D.cordas[c])*100:0,boa=ouve&&Math.abs(e)<=CERTA,cor=c>=0?corDe(c,VIVA):'#fff',tudo=afFoi.every(Boolean),poe=(x,t)=>{if(x.textContent!==t)x.textContent=t};
  P.liga.hidden=!!anT;P.fio.style.setProperty('--cor',cor);P.nota.style.color=cor;P.bola.style.left=50+Math.max(-50,Math.min(50,e))+'%';P.bola.style.opacity=ouve?1:0;P.fio.classList.toggle('boa',boa);
  poe(P.nota,c>=0?nomeCorda(c):tudo?'Tudo afinado':'–');
  poe(P.diz,!anT?'Conecte o instrumento para afinar.':!ouve?(tudo?'Pode fechar e tocar.':c>=0?'Toque essa corda solta.':'Toque uma corda solta por vez.'):boa?'Afinada':e<0?'Aperte a corda':'Solte a corda');
  poe(P.quanto,!ouve||boa?'':Math.abs(e)>50?'Agora ela está soando '+nomeNota(m):Math.max(1,Math.round(Math.abs(e)))+(e<0?' abaixo':' acima'));
  [...P.cordas.children].forEach((b,i)=>{b.classList.toggle('on',i===c);b.classList.toggle('foi',afFoi[i]);b.setAttribute('aria-pressed',i===afPresa)})}

botao('bafina',()=>$('afina').hidden?abreAfinador():fechaAfinador());
// Esc fecha so o afinador; A abre e fecha. Antes dos outros atalhos, para o Esc nao sair da musica
addEventListener('keydown',e=>{
  if($('jogo').hidden||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT/.test(e.target.tagName||''))return;const aberto=!$('afina').hidden;
  if(e.code==='Escape'&&aberto){e.stopImmediatePropagation();fechaAfinador()}
  else if(e.code==='KeyA'){e.stopImmediatePropagation();aberto?fechaAfinador():abreAfinador()}},true);
