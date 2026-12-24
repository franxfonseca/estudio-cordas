// Telas fora do jogo. Usa do index.html: $, cria, guarda, zigue, rotulo, mil, abrir, biblioteca, COR, SITE, RANK
let telaAtual='inicio',origem='carreira',musicas=[],infos={},inst=guarda('inst')||'guitar',pega={};
const lerJ=(k,v)=>{try{return JSON.parse(guarda(k))??v}catch{return v}};
const progresso=()=>lerJ('carreira',{guitar:{},bass:{}}), historia=()=>lerJ('hist',[]);
const nEst=p=>ESTRELAS.find(([m])=>p>=m)?.[1]||0;
const estrelas=n=>{const d=cria('div','est');d.append(cria('i','','★'.repeat(n)),'★'.repeat(5-n));d.setAttribute('role','img');d.setAttribute('aria-label',n+' de 5 estrelas');return d};
const passou=(i,m)=>(progresso()[i][m]?.pct??0)>=PASSA_PCT;
const feitas=(i,k)=>CARREIRA[k].musicas.filter(m=>m&&passou(i,m)).length;
const aberto=(i,k)=>k===0||aberto(i,k-1)&&feitas(i,k-1)===CARREIRA[k-1].musicas.length;
// Tocar livre mostra o que ja foi liberado em algum instrumento, e o que nao faz parte da carreira
const liberada=m=>{const k=CARREIRA.findIndex(l=>l.musicas.includes(m.pasta));return k<0||aberto('guitar',k)||aberto('bass',k)};
const tem=(m,i)=>m.partes.some(p=>p.inst===i);

const MENU=[['carreira','Carreira'],['lib','Tocar livre'],['tplacar','Placar'],['stats','Estatísticas'],['opcoes','Opções']];
const cabecalho=(nome,...extra)=>{const h=cria('header','cab'),b=cria('button','','Voltar');b.onclick=()=>ir('inicio');h.append(cria('h1','',nome),...extra,b);return h};
const trocaInst=refaz=>[['guitar','Guitarra'],['bass','Baixo']].map(([i,n])=>{const b=cria('button',i===inst?'on':'',n);b.setAttribute('aria-pressed',i===inst);b.onclick=()=>{inst=i;guarda('inst',i);refaz()};return b});

async function ir(t){
  telaAtual=t;for(const x of document.querySelectorAll('.tela'))x.hidden=x.id!==t;$('jogo').hidden=true;
  if(t==='opcoes'){$('opcoes').append($('ajustes'));$('ajustes').hidden=false}
  if(!musicas.length){const r=await fetch('/api/musicas');if(r.status===401){for(const x of document.querySelectorAll('.tela'))x.hidden=x.id!=='lib';return biblioteca()}
    musicas=await r.json();await Promise.all(musicas.map(async m=>{infos[m.pasta]=await fetch(url(m,'musica.json')).then(r=>r.ok?r.json():{}).catch(()=>({}))}))}
  if(telaAtual!==t)return;
  if(SITE&&t==='tplacar')await verPlacar().catch(()=>{});
  ({inicio:telaInicio,carreira:telaCarreira,lib:biblioteca,tplacar:telaPlacar,stats:telaStats,opcoes(){}})[t]();
}
function jogar(m,parte){origem=telaAtual==='lib'?'lib':telaAtual;vel=1;treino=null;$('jogo').append($('ajustes'));abrir(m,parte,true)}

// ---------- menu: cada opcao e uma corda ----------
let sel=0,toque=0;
function telaInicio(){
  const h=historia(),k=Math.max(0,CARREIRA.findLastIndex((_,k)=>aberto(inst,k))),livres=musicas.filter(liberada).length,pct=h.length?Math.round(100*h.reduce((s,x)=>s+x.ok,0)/h.reduce((s,x)=>s+x.tot,0)):0;
  const diz=[CARREIRA[k].nome+', '+feitas(inst,k)+' de '+CARREIRA[k].musicas.length,livres===1?'1 música':livres+' músicas',SITE?'Quem pontuou mais':'Suas melhores partidas',h.length?(h.length===1?'1 partida, ':h.length+' partidas, ')+pct+'% das notas':'Nenhuma partida ainda','Som, imagem e tempo'];
  $('menu').replaceChildren(...MENU.map(([t,n],i)=>{const b=cria('button','');b.append(cria('b','',n),cria('span','',diz[i]));b.onclick=()=>ir(t);b.onpointerenter=()=>marca(i);b.onfocus=()=>marca(i);return b}));
  marca(sel,true);$('menu').children[sel].focus({preventScroll:true})}
function marca(i,forca){if(i!==sel||forca){sel=i;toque=performance.now()}[...$('menu').children].forEach((b,j)=>b.classList.toggle('on',j===i))}
const parado=matchMedia('(prefers-reduced-motion:reduce)');
function cordas(){
  requestAnimationFrame(cordas);if($('inicio').hidden||!$('menu').children.length)return;
  const c=$('cordas'),W=c.width=innerWidth,H=c.height=innerHeight,k=c.getContext('2d'),s=(performance.now()-toque)/1000;
  [...$('menu').children].forEach((b,i)=>{
    const r=b.getBoundingClientRect(),n=b.firstChild.getBoundingClientRect(),d=b.lastChild.getBoundingClientRect(),y=Math.round(r.top+r.height/2)+.5,on=i===sel,x0=n.right+26,x1=on?d.left-26:W,larg=4.6-i*.75;
    k.strokeStyle=k.fillStyle=on?COR[i]:'#343434';k.lineWidth=on?larg:Math.max(1,larg*.6);k.lineCap='round';
    k.beginPath();k.moveTo(0,y);k.lineTo(n.left-26,y);if(!on){k.moveTo(x0,y);k.lineTo(x1,y);k.stroke();return}k.stroke();
    // a corda escolhida e tocada: comeca forte e fica soando baixinho. Grave = onda longa, aguda = curta
    const voltas=[3,4,6,8,11][i],A=H*[.034,.03,.026,.022,.018][i]*(.32+.68*Math.exp(-s*1.6))*Math.min(1,s*14+.2),bal=parado.matches?1:Math.cos(s*2*Math.PI*(3+i*.9));
    const f=u=>A*Math.sin(u*Math.PI*voltas),traco=m=>{for(let j=0;j<=220;j++){const u=j/220;k[j?'lineTo':'moveTo'](x0+(x1-x0)*u,y+m*f(u))}};
    k.globalAlpha=.13;k.beginPath();traco(1);for(let j=220;j>=0;j--)k.lineTo(x0+(x1-x0)*j/220,y-f(j/220));k.fill('evenodd');
    k.globalAlpha=1;k.beginPath();traco(bal);k.stroke()})}

// ---------- carreira ----------
function onda(c,cor,forca){ // a plateia cresce de um lugar para o outro
  const W=c.width=c.clientWidth*devicePixelRatio,H=c.height=c.clientHeight*devicePixelRatio,k=c.getContext('2d');k.strokeStyle=cor;k.lineWidth=2*devicePixelRatio;k.beginPath();
  for(let x=0;x<=W;x+=2){const u=x/W;k.lineTo(x,H/2+Math.sin(u*Math.PI*(10+forca*7))*H*(.1+.066*forca)*Math.sin(u*Math.PI))}k.stroke()}
function telaCarreira(){
  const p=progresso()[inst],T=$('carreira'),rola=T.scrollTop,total=Object.keys(p).filter(m=>CARREIRA.some(l=>l.musicas.includes(m))).reduce((s,m)=>s+nEst(p[m].pct),0);
  const lista=cria('div'),ficha=cria('aside','ficha'),ondas=[];
  let atual=musicas.find(m=>m.pasta===pega[inst]);
  const abertas=CARREIRA.flatMap((l,k)=>aberto(inst,k)?l.musicas:[]).map(x=>musicas.find(m=>m.pasta===x)).filter(m=>m&&tem(m,inst));
  if(!abertas.includes(atual))atual=abertas.find(m=>!passou(inst,m.pasta))||abertas[0];
  CARREIRA.forEach((l,k)=>{
    const ok=aberto(inst,k),s=cria('section','lugar'+(ok?'':' preso')),h=cria('h2','',l.nome),c=cria('canvas');s.style.setProperty('--cor',COR[k]);
    h.append(cria('span','',ok?feitas(inst,k)+' de '+l.musicas.length:'Trancado'));s.append(h);if(ok){s.append(c);ondas.push([c,COR[k],k])}
    if(!ok){if(aberto(inst,k-1))h.lastChild.textContent='Passe as '+CARREIRA[k-1].musicas.length+' de '+CARREIRA[k-1].nome+' para liberar'}
    else{let faltam=0;
      for(const x of l.musicas){const m=musicas.find(m=>m.pasta===x);if(!m){faltam++;continue}
        const b=cria('button','faixa'+(m===atual?' on':'')),n=cria('span','',m.nome),r=p[x];n.append(cria('small','',infos[x]?.artista||''));
        b.append(n,estrelas(r?nEst(r.pct):0),cria('span','',r?mil(r.pts):''));b.disabled=!tem(m,inst);
        b.onclick=()=>{pega[inst]=x;telaCarreira()};b.ondblclick=()=>toca(m);s.append(b)}
      if(faltam)s.append(cria('p','',faltam===1?'Falta 1 música para escolher.':'Faltam '+faltam+' músicas para escolher.'))}
    lista.append(s)});
  const partesDe=m=>m.partes.filter(q=>q.inst===inst),parteDe=m=>partesDe(m).find(q=>q.id===guarda('parte:'+m.pasta))||partesDe(m)[0],toca=m=>jogar(m,parteDe(m).id);
  if(atual){
    const k=CARREIRA.findIndex(l=>l.musicas.includes(atual.pasta)),c=cria('canvas'),r=p[atual.pasta],i=infos[atual.pasta]||{},b=cria('button','cheio','Tocar');c.width=960;c.height=600;if(i.onda)zigue(c.getContext('2d'),960,600,i.onda,COR[k]);
    ficha.append(c,cria('h2','',atual.nome),cria('p','',i.artista||''),estrelas(r?nEst(r.pct):0));
    if(partesDe(atual).length>1){const l=cria('div','linha');l.append(...partesDe(atual).map(q=>{const b=cria('button',q===parteDe(atual)?'on':'',q.faixa);b.onclick=()=>{guarda('parte:'+atual.pasta,q.id);telaCarreira()};return b}));ficha.append(l)}
    ficha.append(cria('p','',r?(r.pct>=PASSA_PCT?'Passou com ':'Melhor até agora: ')+r.pct+'%, '+mil(r.pts)+' pontos.':'Acerte '+PASSA_PCT+'% das notas para passar.'));b.onclick=()=>toca(atual);ficha.append(b)}
  else ficha.append(cria('p','vazio','Nenhuma música deste instrumento aqui ainda.'));
  const d=cria('div','car');d.append(lista,ficha);
  T.replaceChildren(cabecalho('Carreira',cria('span','',total+' de '+CARREIRA.reduce((s,l)=>s+l.musicas.length*5,0)+' estrelas'),...trocaInst(telaCarreira)),d);ondas.forEach(o=>onda(...o));T.scrollTop=rola}

// Fim da musica: guarda a partida e diz o que mudou na carreira. Devolve os elementos para a tela de resultado
function registrar(c){
  const inteira=!treino&&vel===1&&!pulou&&c.f.length===grupos.length,i=parte.inst,k=CARREIRA.findIndex(l=>l.musicas.includes(musica.pasta)),sai=[];
  if(inteira){
    const porCorda={};for(const x of grupos)for(const n of x.notas){const v=porCorda[n.c]??=[0,0];v[1]++;if(x.r==='ok')v[0]++}
    const h=historia();h.push({d:Date.now(),m:musica.pasta,p:parte.id,i,pts:c.pts,pct:c.pct,maior:c.maior,ok:c.ok.length,tot:c.f.length,dt:Math.round(med(c.ok.filter(x=>!x.rapida).map(x=>x.dt))*1000),s:Math.round(dur),c:porCorda});guarda('hist',JSON.stringify(h.slice(-500)))}
  if(k<0||!aberto(i,k))return sai;
  if(!inteira||tolMax>RANK){if(origem==='carreira')sai.push(cria('p','',inteira?'Não valeu para a carreira: a tolerância precisa ficar em ±'+RANK+' ms ou menos.':'Não valeu para a carreira: toque a música inteira, sem pular.'));return sai}
  const p=progresso(),r=p[i][musica.pasta],antes=aberto(i,k+1<CARREIRA.length?k+1:k);
  // estrelas e pontos melhoram separados: uma partida pior nunca tira nada
  p[i][musica.pasta]={pct:Math.max(c.pct,r?.pct??0),pts:Math.max(c.pts,r?.pts??0)};guarda('carreira',JSON.stringify(p));
  sai.push(estrelas(nEst(c.pct)),cria('p','passou',c.pct>=PASSA_PCT?'Passou!':'Faltaram '+(PASSA_PCT-c.pct)+'% para passar.'));
  if(k+1<CARREIRA.length&&!antes&&aberto(i,k+1))sai.push(cria('p','passou',CARREIRA[k+1].nome+' liberado!'));
  return sai}

// ---------- placar ----------
let pSel;
function telaPlacar(){
  const l=musicas.filter(liberada).flatMap(m=>m.partes.map(q=>({m,q,k:m.pasta+'/'+q.id})));if(!l.some(x=>x.k===pSel))pSel=(l.find(x=>x.q.inst===inst)||l[0])?.k;
  const T=$('tplacar'),x=l.find(x=>x.k===pSel),e=cria('div');e.id='escolha';
  const ms=[...new Set(l.map(x=>x.m))];if(ms.length>1){const s=cria('select');s.setAttribute('aria-label','Música');s.append(...ms.map(m=>new Option(m.nome,m.pasta)));s.value=x.m.pasta;s.onchange=()=>{pSel=l.find(y=>y.m.pasta===s.value).k;telaPlacar()};e.append(s)}
  if(x)e.append(...x.m.partes.map(q=>{const k=x.m.pasta+'/'+q.id,b=cria('button',k===pSel?'on':'',rotulo(x.m,q));b.onclick=()=>{pSel=k;telaPlacar()};return b}));
  const o=!x?[]:SITE?ordem(pSel).map(([n,r])=>[n,r,n===eu,r.dia.split('-').reverse().join('/')]):historia().filter(h=>h.m===x.m.pasta&&h.p===x.q.id).sort((a,b)=>b.pts-a.pts).map(h=>['Você',h,false,new Date(h.d).toLocaleDateString('pt-BR')]);
  T.replaceChildren(cabecalho('Placar'),e,cria('h2','',x?x.m.nome+(SITE?', entre os convidados':', suas melhores partidas neste PC'):''),
    ...o.slice(0,10).map(([n,r,meu,dia],i)=>{const d=cria('div','pos'+(meu?' eu':''));d.append(cria('span','',i+1),cria('span','',SITE?n:dia),estrelas(nEst(r.pct)),cria('span','',r.pct+'%'),cria('span','',mil(r.pts)));return d}),
    ...o.length?[]:[cria('p','vazio','Ninguém pontuou aqui ainda. Toque a música inteira para abrir o placar.')])}

// ---------- estatisticas ----------
function telaStats(){
  const h=historia().filter(x=>x.i===inst),T=$('stats'),cab=cabecalho('Estatísticas',...trocaInst(telaStats));
  if(!h.length){T.replaceChildren(cab,cria('p','vazio','Toque uma música '+(inst==='bass'?'no baixo':'na guitarra')+' até o fim e os seus números aparecem aqui.'));return}
  const soma=f=>h.reduce((s,x)=>s+f(x),0),ok=soma(x=>x.ok),tot=soma(x=>x.tot),seg=soma(x=>x.s),dt=Math.round(soma(x=>x.dt)/h.length),dado=(n,v)=>{const d=cria('div','dado');d.append(cria('span','',n),cria('b','',v));return d};
  const e=cria('div'),nomes=inst==='bass'?['E','A','D','G']:['E','A','D','G','B','E'],pinta=[];e.append(cria('h2','','Acerto por corda'));
  for(let c=nomes.length-1;c>=0;c--){const a=h.reduce((s,x)=>[s[0]+(x.c[c]?.[0]||0),s[1]+(x.c[c]?.[1]||0)],[0,0]),v=a[1]?a[0]/a[1]:null,l=cria('div','porcorda'),k=cria('canvas');l.append(cria('span','',nomes[c]),k,cria('span','',v===null?'sem nota':Math.round(v*100)+'%'));if(v===null)l.lastChild.style.cssText='font-size:14px;color:#8d8d8d;white-space:nowrap';pinta.push([k,v,c]);e.append(l)}
  const m=cria('div');m.append(cria('h2','','No total'),dado('Partidas',h.length),dado('Notas certas',mil(ok)+' de '+mil(tot)),dado('Precisão',Math.round(100*ok/tot)+'%'),dado('Maior sequência',Math.max(...h.map(x=>x.maior))+' notas'),dado('Tempo tocando',seg<3600?Math.round(seg/60)+' min':Math.floor(seg/3600)+' h '+Math.round(seg%3600/60)+' min'),dado('Seu ritmo',Math.abs(dt)<15?'No tempo':Math.abs(dt)+' ms '+(dt>0?'atrasado':'adiantado')));
  const u=cria('div');u.style.marginTop='6vh';u.append(cria('h2','','Últimas partidas'),...h.slice(-6).reverse().map(x=>dado(new Date(x.d).toLocaleDateString('pt-BR')+', '+(musicas.find(y=>y.pasta===x.m)?.nome||x.m),x.pct+'%, '+mil(x.pts))));
  const d=cria('div','duas');e.append(u);d.append(e,m);T.replaceChildren(cab,d);
  for(const [k,v,c] of pinta){const W=k.width=k.clientWidth,H=k.height=k.clientHeight,g=k.getContext('2d'),x1=W*(v||0);g.lineWidth=2;g.strokeStyle='#2c2c2c';g.beginPath();g.moveTo(x1,H/2);g.lineTo(W,H/2);g.stroke(); // a parte acertada vibra, o resto fica parado
    if(v){g.strokeStyle=COR[c];g.lineWidth=3;g.beginPath();for(let x=0;x<=x1;x+=2)g.lineTo(x,H/2+Math.sin(x/W*Math.PI*(5+c*4))*H*(.36-.035*c)*Math.sin(Math.PI/2*Math.min(1,(x1-x)/90)));g.stroke()}}}

addEventListener('keydown',e=>{
  if(e.target.matches?.('select,input'))return;
  if(e.code==='Escape'){if(!$('jogo').hidden){if(!$('fim').hidden)$('fim').hidden=true;else $('voltar').click()}else if(telaAtual!=='inicio')ir('inicio')}
  if(!$('inicio').hidden&&(e.code==='ArrowDown'||e.code==='ArrowUp')){e.preventDefault();$('menu').children[(sel+(e.code==='ArrowDown'?1:MENU.length-1))%MENU.length].focus()}});
$('opcoes').prepend(cabecalho('Opções'));$('lib').prepend(cabecalho('Tocar livre'));
$('voltar').onclick=()=>{pedido++;if(tocando)parar();$('jogo').append($('ajustes'));ir(origem)};
addEventListener('resize',()=>{if(['carreira','stats'].includes(telaAtual)&&$('jogo').hidden)ir(telaAtual)});
(SITE?entrar():Promise.resolve()).then(()=>ir('inicio'));cordas();
