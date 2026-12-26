// As 30 conquistas: [desenho em fonte/patches.mjs, nome, o que fazer, G, conta que devolve [quanto tem, quanto precisa]]. Somam 1000 G
const CONQ=[
  ['plug','Plugou, ligou','Toque uma música do começo ao fim.',5,d=>[d.h.length,1]],
  ['teste','Tá ligado?','Acenda todas as cordas no Teste de som.',5,()=>[+(guarda('testou')||0),1]],
  ['auto','Autógrafo','Escreva seu nome no placar de líderes.',5,d=>[d.nomes,1]],
  ['vaia','Tomate na cara','Leve uma vaia daquelas de parar o show.',5,d=>[vaias().length+d.h.filter(x=>x.pct<20).length,1]],
  ['raspa','Passou raspando','Passe em uma música com 70, 71 ou 72%.',10,d=>[d.h.filter(x=>x.pct>=70&&x.pct<=72).length,1]],
  ['seq50','Esquentou','Acerte 50 notas seguidas.',10,d=>[d.seq,50]],
  ['madruga','Acordou o vizinho','Toque uma música inteira entre meia-noite e 5 da manhã.',10,d=>[d.h.filter(x=>new Date(x.d).getHours()<5).length,1]],
  ['denovo','Só mais uma','Toque a mesma música 3 vezes no mesmo dia.',10,d=>[d.mais(d.h,x=>d.dia(x)+x.m),3]],
  ['notas1','Calo no dedo','Acerte 1.000 notas, somando tudo.',10,d=>[d.soma(x=>x.ok),1000]],
  ['bis','O público quer mais','Passe em um encore.',15,d=>[d.bis,1]],
  ['baixo','Grave na veia','Passe em uma música no baixo.',15,d=>[d.ok.filter(x=>x.i==='bass').length,1]],
  ['volta','Voltou do túmulo','Passe em uma música em que você já tinha reprovado.',15,d=>[d.ok.filter(x=>[...d.h.filter(y=>y.pct<PASSA_PCT),...vaias()].some(y=>y.m===x.m&&y.i===x.i&&y.d<x.d)).length,1]],
  ['coroa','Briga pela coroa','Tenha 3 nomes diferentes no placar de líderes.',20,d=>[d.nomes,3]],
  ['est5','Cinco estrelas','Ganhe 5 estrelas em uma música.',20,d=>[d.h.filter(x=>nEst(x.pct)===5).length,1]],
  ['talo','No talo','Passe em uma música no Difícil.',20,d=>[d.ok.filter(x=>x.dif===2).length,1]],
  ['seq100','Pegando fogo','Acerte 100 notas seguidas.',25,d=>[d.seq,100]],
  ['tempo','Metrônomo','Passe em uma música ficando a até 10 ms do tempo, em média.',25,d=>[d.ok.filter(x=>Math.abs(x.dt)<=10).length,1]],
  ['digitos','Seis dígitos','Faça 100 mil pontos em uma música.',25,d=>[Math.max(0,...d.h.map(x=>x.pts)),1e5]],
  ['marat','Maratona','Toque 10 músicas inteiras no mesmo dia.',25,d=>[d.mais(d.h,d.dia),10]],
  ['semana','Ensaio sagrado','Toque em 7 dias diferentes.',25,d=>[d.dif(d.h,d.dia),7]],
  ['duplo','Faz-tudo','Passe na mesma música com a guitarra e com o baixo.',25,d=>[d.ok.filter(x=>x.i==='bass'&&d.ok.some(y=>y.i==='guitar'&&y.m===x.m)).length,1]],
  ['meia','Pé na estrada','Abra 4 lugares da carreira.',30,d=>[d.lugares,4]],
  ['milhao','Disco de ouro','Some 1 milhão de pontos, contando todas as partidas.',50,d=>[d.soma(x=>x.pts),1e6]],
  ['hora','Hora extra','Toque por 5 horas, somando tudo.',50,d=>[Math.floor(d.soma(x=>x.s)/60),300]],
  ['baixo10','Dono da cozinha','Passe em 10 músicas diferentes no baixo.',60,d=>[d.dif(d.ok.filter(x=>x.i==='bass'),x=>x.m),10]],
  ['dif10','Casca-grossa','Passe em 10 músicas diferentes no Difícil.',75,d=>[d.dif(d.ok.filter(x=>x.dif===2),x=>x.m),10]],
  ['dono','A casa é sua','Ganhe 5 estrelas em todas as músicas de um lugar.',75,d=>d.casa],
  ['seq250','Ninguém segura','Acerte 250 notas seguidas.',85,d=>[d.seq,250]],
  ['perfeito','Lapidado','Acerte 100% das notas de uma música.',100,d=>[Math.max(0,...d.h.map(x=>x.ok===x.tot?100:Math.min(99,x.pct))),100]],
  ['zerou','Lenda','Passe no encore do último lugar da carreira.',150,d=>[d.fim,1]],
];
function dadosConq(){
  const h=historia(),ok=h.filter(x=>x.pct>=PASSA_PCT),is=['guitar','bass'],conta=(l,f)=>{const m={};for(const x of l){const k=f(x);m[k]=(m[k]||0)+1}return m},encores=k=>is.some(i=>{const u=CARREIRA[k].musicas.at(-1);return u&&encore(i,k)&&passou(i,u)});
  const casas=is.flatMap(i=>CARREIRA.map(l=>[l.musicas.filter(m=>m&&nEst(progresso()[i][m]?.pct??0)===5).length,l.musicas.length])).filter(c=>c[1]).sort((a,b)=>b[0]/b[1]-a[0]/a[1]);
  return {h,ok,seq:Math.max(0,...h.map(x=>x.maior)),soma:f=>h.reduce((s,x)=>s+(f(x)||0),0),dia:x=>new Date(x.d).toDateString(),mais:(l,f)=>Math.max(0,...Object.values(conta(l,f))),dif:(l,f)=>new Set(l.map(f)).size,
    nomes:new Set(is.flatMap(i=>Object.keys(lideres()[i]))).size,lugares:Math.max(...is.map(i=>CARREIRA.filter((_,k)=>aberto(i,k)).length)),bis:CARREIRA.filter((_,k)=>encores(k)).length,fim:+encores(CARREIRA.length-1),casa:casas[0]||[0,1]}}
const ganhas=()=>lerJ('conq',{}),totalG=(c=ganhas())=>CONQ.reduce((s,[id,,,g])=>s+(c[id]?g:0),0);
// Confere tudo e guarda o que foi ganho; o que ja foi ganho nunca se perde
function confere(){
  const c=ganhas(),d=dadosConq(),novas=CONQ.filter(([id,,,,f])=>{if(c[id])return false;const [v,a]=f(d);return v>=a});if(!novas.length)return;
  for(const [id] of novas)c[id]=Date.now();guarda('conq',JSON.stringify(c));mostraCase();
  fila.push(...(novas.length>4?[...novas.slice(0,3),[novas[3][0],'e mais '+(novas.length-3),'',novas.slice(3).reduce((s,n)=>s+n[3],0)]]:novas));if(!avisando)avisa()}
const desenhaPatch=(id,ab,tam)=>{const v=cria('canvas');v.width=v.height=tam;Cena.patch(v.getContext('2d'),tam/2,tam/2,tam/224,id,ab);return v};
// Aviso na hora em que ganha, um de cada vez
const fila=[];let avisando=false;
function avisa(){
  const n=fila.shift(),x=$('conquista');avisando=!!n;if(!n){x.hidden=true;return}
  const t=cria('div');t.append(cria('small','','Conquista desbloqueada'),cria('b','',n[1]));x.replaceChildren(cria('i','fundo'),desenhaPatch(n[0],true,220),t,cria('span','',n[3]+' G'));x.hidden=false;x.classList.toggle('lado',telaAtual==='conq'&&$('jogo').hidden);x.classList.remove('vem');void x.offsetWidth;x.classList.add('vem');acorde();setTimeout(avisa,4200)}
let caseFeito='';
function mostraCase(){const c=ganhas(),s='case '+Object.keys(c).join();if(s===caseFeito)return;caseFeito=s;Cena.escreveCase(CONQ.map(q=>[q[0],!!c[q[0]]]),totalG(c))}
// ---------- a pagina: patches no case a esquerda, a folha conta sobre o escolhido ----------
let qual=-1;
function telaConquistas(){
  const T=$('conq'),c=ganhas(),d=dadosConq(),cel=Cena.celulas(),grade=cria('div','patches'),det=cria('div','det');if(qual<0)qual=Math.max(0,CONQ.reduce((m,q,i)=>c[q[0]]&&(m<0||c[q[0]]>=c[CONQ[m][0]])?i:m,-1));
  const escolhe=(i,som)=>{qual=i;[...grade.children].forEach((b,j)=>b.classList.toggle('on',j===i));const [id,nome,desc,g,f]=CONQ[i],q=c[id],[v,a]=f(d),topo=cria('div','topo'),tx=cria('div'),pe=cria('div','quanto');if(som)dedilha(i%5);
    tx.append(cria('h2','',nome),cria('b','valeG',g+' G'));topo.append(desenhaPatch(id,!!q,440),tx);
    if(q)pe.append(cria('p','ganhou','Desbloqueada em '+new Date(q).toLocaleDateString('pt-BR')));else{const b=cria('div','barrinha'),n=cria('i');n.style.width=Math.min(100,100*v/a)+'%';b.append(n);pe.append(b,cria('span','',a>1?mil(Math.min(v,a))+' de '+mil(a):'Bloqueada'))}
    det.replaceChildren(topo,cria('p','desc',desc),pe)};
  CONQ.forEach(([id,nome,desc,g],i)=>{const b=cria('button','patch');b.setAttribute('aria-label',nome+', '+g+' G, '+(c[id]?'desbloqueada':'bloqueada')+'. '+desc);if(cel){const [x,y,w,h]=cel[i];b.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`}else b.append(desenhaPatch(id,!!c[id],110));b.onfocus=()=>{if(i!==qual)escolhe(i,true)};b.onpointerenter=()=>b.focus({preventScroll:true});grade.append(b)});
  const n=CONQ.filter(q=>c[q[0]]).length;T.replaceChildren(grade,folha('papel conq',cabecalho('Conquistas',cria('span','soma',totalG(c)+' de 1000 G')),det,cria('p','total',n+' de '+CONQ.length+' patches no case')));escolhe(qual);grade.children[qual].focus({preventScroll:true})}
