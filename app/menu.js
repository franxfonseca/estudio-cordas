// Telas fora do jogo. Usa do index.html: $, cria, guarda, zigue, rotulo, mil, abrir, biblioteca, COR, SITE, RANK
let telaAtual='titulo',origem='carreira',musicas=[],infos={},inst=guarda('inst')||'guitar',pega={};
const lerJ=(k,v)=>{try{return JSON.parse(guarda(k))??v}catch{return v}};
const progresso=()=>lerJ('carreira',{guitar:{},bass:{}}), historia=()=>lerJ('hist',[]);
const nEst=p=>ESTRELAS.find(([m])=>p>=m)?.[1]||0;
const estrelas=n=>{const d=cria('div','est');d.append(cria('i','','★'.repeat(n)),'★'.repeat(5-n));d.setAttribute('role','img');d.setAttribute('aria-label',n+' de 5 estrelas');return d};
const passou=(i,m)=>(progresso()[i][m]?.pct??0)>=PASSA_PCT;
const feitas=(i,k)=>CARREIRA[k].musicas.filter(m=>m&&passou(i,m)).length;
const aberto=(i,k)=>k===0||aberto(i,k-1)&&feitas(i,k-1)===CARREIRA[k-1].musicas.length;
// Tocar livre mostra o que ja foi liberado em algum instrumento, e o que nao faz parte da carreira
// O encore do lugar abre depois das 4 primeiras, em qualquer ordem
const encore=(i,k)=>aberto(i,k)&&CARREIRA[k].musicas.slice(0,ENCORE).every(m=>m&&passou(i,m));
const podeTocar=(i,m)=>{const k=CARREIRA.findIndex(l=>l.musicas.includes(m));return k<0||(CARREIRA[k].musicas.indexOf(m)===ENCORE?encore(i,k):aberto(i,k))};
const liberada=m=>podeTocar('guitar',m.pasta)||podeTocar('bass',m.pasta);
const tem=(m,i)=>m.partes.some(p=>p.inst===i);

const MENU=[['carreira','Carreira'],['lib','Tocar livre'],['tplacar','Placar'],['stats','Estatísticas'],['opcoes','Opções'],['tsom','Teste de som']];
const corDaMusica=p=>{const k=CARREIRA.findIndex(l=>l.musicas.includes(p));return COR_LUGAR[k<0?[...p].reduce((s,c)=>s+c.charCodeAt(0),0)%6:k]};
const cabecalho=(nome,...extra)=>{const h=cria('header','cab');h.append(cria('h1','',nome),...extra);return h};
const folha=(tipo,...f)=>{const d=cria('div','folha '+tipo),m=cria('div','miolo');m.append(...f);d.append(cria('i','fundo'),m);return d};
const trocaInst=refaz=>[['guitar','Guitarra'],['bass','Baixo']].map(([i,n])=>{const b=cria('button',i===inst?'on':'',n);b.setAttribute('aria-pressed',i===inst);b.onclick=()=>{inst=i;guarda('inst',i);dedilha(i==='bass'?0:3);refaz()};return b});
const trocaDif=refaz=>{const d=cria('div','linha dif');d.append(...DIFS.map(([n,ms,vale],i)=>{const b=cria('button',i===$('tol').selectedIndex?'on':'',n);b.title='±'+ms+' ms, '+vale+' pontos por nota';b.setAttribute('aria-pressed',i===$('tol').selectedIndex);b.onclick=()=>{mudaDif(i);dedilha(i+2);refaz()};return b}));return d};

// ---------- sons do menu: corda dedilhada (Karplus-Strong) e acorde com distorcao, gerados na hora ----------
const TOQUES={};let saidaMenu;
function tocaMenu(nome,notas,seg,abafa,suja,vol){
  if(!ac||guarda('sm')==='0'||tocando)return;
  if(!TOQUES[nome]){const R=ac.sampleRate,n=Math.floor(R*seg),b=TOQUES[nome]=ac.createBuffer(1,n,R),o=b.getChannelData(0);
    for(const f of notas){const P=Math.round(R/f),l=new Float32Array(P).map(()=>Math.random()*2-1);for(let i=0;i<P*2;i++)l[i%P]=(l[i%P]+l[(i+1)%P])/2;for(let i=0;i<n;i++){const j=i%P,v=l[j];l[j]=abafa*(v+l[(j+1)%P])/2;o[i]+=v}}
    let m=0;for(let i=0;i<n;i++){if(suja)o[i]=Math.tanh(o[i]*suja);o[i]*=Math.min(1,(n-i)/(R*.12));m=Math.max(m,Math.abs(o[i]))}
    if(suja){let y=0;for(let i=0;i<n;i++){y+=(o[i]-y)*.32;o[i]=y}}for(let i=0;i<n;i++)o[i]/=m||1}
  if(!saidaMenu){saidaMenu=ac.createGain();saidaMenu.gain.value=.3;saidaMenu.connect(ac.destination)}
  const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=vol;s.buffer=TOQUES[nome];s.connect(g).connect(saidaMenu);s.start()}
const dedilha=n=>{const i=n%6;Cena.toca(i);tocaMenu('c'+i,[[82.4,110,146.8,196,246.9,329.6][i]],1.1,.992,0,.8)};
const acorde=()=>tocaMenu('ok',[82.4,123.5,164.8],1.2,.997,5,.75), abafado=()=>tocaMenu('nao',[82.4,123.5],.25,.9,4,.6);

// ---------- troca de tela: a folha sai, a camera anda pelo camarim e a proxima folha e colada ----------
const DICAS={titulo:[],inicio:[['↑ ↓','Escolher'],['Enter','Entrar']],carreira:[['← →','Lugar'],['↑ ↓','Música'],['D','Dificuldade'],['Enter','Tocar'],['Esc','Voltar']],lib:[['↑ ↓','Escolher'],['Enter','Confirmar'],['Esc','Voltar']],tplacar:[['↑ ↓','Escolher'],['Esc','Voltar']],stats:[['Esc','Voltar']],tsom:[['Esc','Voltar']],opcoes:[['Tab','Próxima'],['← →','Ajustar'],['Esc','Voltar']]};
let relogio=0;
function dicas(t){$('dicas').replaceChildren(...DICAS[t].map(([k,n])=>{const b=cria(n==='Voltar'?'button':'span');b.append(cria('kbd','',k),n);if(n==='Voltar')b.onclick=()=>volta();return b}))}
function volta(){abafado();ir('inicio')}
function anima(id,rapido){const x=$(id);x.classList.remove('entra','rapido');void x.offsetWidth;x.classList.add('entra');if(rapido)x.classList.add('rapido');clearTimeout(relogio);relogio=setTimeout(()=>x.classList.remove('entra','rapido'),2400)}
function mostra(t){
  for(const x of document.querySelectorAll('.tela')){
    if(x.id===t){x.hidden=false;x.classList.remove('sai')}
    else if(!x.hidden&&!x.classList.contains('sai')){x.classList.remove('entra','rapido');x.classList.add('sai');x.inert=true;setTimeout(()=>{x.classList.remove('sai');x.inert=false;if(telaAtual!==x.id)x.hidden=true},240)}}
  $(t).inert=false;$('jogo').hidden=true;$('cena').classList.remove('fora');$('dicas').hidden=false;dicas(t)}
async function carrega(){
  if(musicas.length)return true;const r=await fetch('/api/musicas');if(r.status===401)return false;
  musicas=await r.json();await Promise.all(musicas.map(async m=>{infos[m.pasta]=await fetch(url(m,'musica.json')).then(r=>r.ok?r.json():{}).catch(()=>({}))}));return true}
let assinatura='';
function cartazes(){const d=CARREIRA.map((l,k)=>({nome:l.nome,aberto:aberto(inst,k),linha:aberto(inst,k)?feitas(inst,k)+' DE '+l.musicas.length:l.musicas.length+' MÚSICAS'})),s=JSON.stringify(d);if(s!==assinatura){assinatura=s;Cena.lugares(d)}}
async function ir(t){
  const de=telaAtual;telaAtual=t;
  if(!await carrega()){telaAtual=t='lib'}
  if(telaAtual!==t||t==='titulo'&&!$('jogo').hidden)return;
  if(t==='opcoes'){$('chapa').append($('ajustes'));$('ajustes').hidden=false}
  if(t==='carreira'&&de!=='carreira'){const m=CARREIRA.findIndex(l=>l.musicas.includes(musica?.pasta));lugar=veioDoJogo&&m>=0?m:ultimoAberto()}
  cartazes();$(t).style.setProperty('--chega',(Cena.vai(t,t==='carreira'?lugar:undefined)||0)+'ms');Cena.liga(true);mostra(t);if(de!==t||veioDoJogo)anima(t);veioDoJogo=false;
  if(SITE&&t==='tplacar')await verPlacar().catch(()=>{});
  if(telaAtual!==t)return;
  await ({titulo(){},inicio:telaInicio,carreira:telaCarreira,lib:biblioteca,tplacar:telaPlacar,stats:telaStats,opcoes:telaOpcoes,tsom:telaTeste})[t]();
}
// Entrada da musica: seis cordas fecham a tela, aparece o nome, e abrem quando o audio carregou
const parado=matchMedia('(prefers-reduced-motion:reduce)'),espera=ms=>new Promise(r=>setTimeout(r,ms));
let veioDoJogo=false,fechando=0;
$('cortina').append(...COR.map((c,i)=>{const d=cria('i');d.style.cssText='--cor:'+c+';--n:'+i+';--l:'+(5-i*.6)+'px';return d}),cria('div'));
async function cortina(troca,titulo,sub,pronto){
  const n=++fechando,c=$('cortina');c.lastChild.replaceChildren(cria('b','',titulo||''),cria('span','',sub||''));c.className='fecha';await espera(parado.matches?0:430);if(n!==fechando)return;
  troca();const t=performance.now();if(pronto){await espera(450);while(!pronto()&&performance.now()-t<9000)await espera(60)}if(n!==fechando)return;
  c.className='abre';await espera(520);if(n===fechando)c.className=''}
function jogar(m,parte){
  if($('cortina').className==='fecha')return;
  origem=telaAtual==='lib'?'lib':'carreira';vel=1;treino=null;audio();ac.resume();acorde();$('play').disabled=true;
  const k=CARREIRA.findIndex(l=>l.musicas.includes(m.pasta));
  cortina(()=>{$('jogo').append($('ajustes'));for(const x of document.querySelectorAll('.tela'))x.classList.remove('entra','rapido','sai');abrir(m,parte,true)},
    m.nome,origem==='carreira'&&k>=0?(CARREIRA[k].musicas[ENCORE]===m.pasta?'Encore, ':'')+CARREIRA[k].nome:infos[m.pasta]?.artista||'',()=>!$('play').disabled)}

// ---------- menu ----------
let sel=0;
function telaInicio(){
  const h=historia(),k=ultimoAberto(),livres=musicas.filter(liberada).length,pct=h.length?Math.round(100*h.reduce((s,x)=>s+x.ok,0)/h.reduce((s,x)=>s+x.tot,0)):0;
  const diz=[CARREIRA[k].nome+', '+feitas(inst,k)+' de '+CARREIRA[k].musicas.length+' músicas',livres===1?'1 música liberada':livres+' músicas liberadas',SITE?'Quem pontuou mais':'Suas melhores partidas',h.length?(h.length===1?'1 partida, ':h.length+' partidas, ')+pct+'% das notas certas':'Nenhuma partida ainda','Som, imagem e tempo','Veja se o jogo te ouve'];
  $('menu').replaceChildren(...MENU.map(([t,n],i)=>{const b=cria('button','');b.style.setProperty('--cor',COR[i]);b.style.setProperty('--n',i);b.dataset.diz=diz[i];b.append(cria('b','',n));b.onclick=()=>{acorde();ir(t)};b.onpointerenter=()=>b.focus({preventScroll:true});b.onfocus=()=>marca(i);return b}));
  const s=sel;sel=-1;mudo=true;marca(s);$('menu').children[s].focus({preventScroll:true});mudo=false}
let mudo=false;
function marca(i){if(i===sel)return;sel=i;Cena.olha(MENU[i][0]);if(!mudo)dedilha(i);[...$('menu').children].forEach((b,j)=>b.classList.toggle('on',j===i));$('diz').textContent=$('menu').children[i].dataset.diz}

// ---------- carreira: um cartaz por lugar e o setlist colado do lado ----------
let lugar=0,novoLugar=-1,novoEncore=false;
const ultimoAberto=()=>Math.max(0,CARREIRA.findLastIndex((_,k)=>aberto(inst,k)));
function mudaLugar(k){k=Math.max(0,Math.min(CARREIRA.length-1,k));if(k===lugar)return;lugar=k;aberto(inst,k)?dedilha(k):abafado();Cena.vai('carreira',k);telaCarreira();anima('carreira',true)}
function telaCarreira(){
  const p=progresso()[inst],T=$('carreira'),k=lugar,l=CARREIRA[k],ok=aberto(inst,k),f=[];cartazes();
  const total=Object.keys(p).filter(m=>CARREIRA.some(l=>l.musicas.includes(m))).reduce((s,m)=>s+nEst(p[m].pct),0);
  const partesDe=m=>m.partes.filter(q=>q.inst===inst),parteDe=m=>partesDe(m).find(q=>q.id===guarda('parte:'+m.pasta))||partesDe(m)[0],toca=m=>jogar(m,parteDe(m).id);
  const aqui=l.musicas.map(x=>musicas.find(m=>m.pasta===x)),bis=encore(inst,k),da=aqui.filter((m,i)=>m&&tem(m,inst)&&(i!==ENCORE||bis));
  let atual=da.find(m=>m.pasta===pega[inst])||da.find(m=>!passou(inst,m.pasta))||da[0];
  if(!ok)f.push(cria('p','grande','Passe as '+ENCORE+' músicas e o encore '+CARREIRA[k-1].de+' '+CARREIRA[k-1].nome+' para tocar aqui.'));
  else{
    const ol=cria('div','setlist');
    aqui.forEach((m,i)=>{
      if(i===ENCORE&&!bis){const v=cria('div','faixa vaga bis');v.append(cria('span','','★'),cria('span','','Encore: passe as '+ENCORE+' primeiro'));ol.append(v);return}
      if(!m){const v=cria('div','faixa vaga');v.append(cria('span','',(i+1)+'.'),cria('span','','a escolher'));ol.append(v);return}
      const b=cria('button','faixa'+(m===atual?' on':'')),n=cria('span','',m.nome),r=p[m.pasta];b.append(cria('span','',i===ENCORE?'★':(i+1)+'.'),n,estrelas(r?nEst(r.pct):0));b.disabled=!tem(m,inst);if(i===ENCORE){b.classList.add('bis');n.append(cria('small','','Encore'));if(novoEncore)b.classList.add('novo')}
      b.onclick=e=>{if(m===atual&&e.detail===0)return toca(m);if(m!==atual){pega[inst]=m.pasta;dedilha(i);telaCarreira();$('carreira').querySelector('.faixa.on')?.focus()}};b.ondblclick=()=>toca(m);ol.append(b)});
    f.push(ol);
    if(atual){const r=p[atual.pasta],b=cria('button','cheio','Tocar'),pe=cria('div','pe'),t=cria('div');b.onclick=()=>toca(atual);
      t.append(cria('p','',infos[atual.pasta]?.artista||''),cria('p','',r?(r.pct>=PASSA_PCT?'Passou com ':'Melhor até agora: ')+r.pct+'%, '+mil(r.pts)+' pontos':'Acerte '+PASSA_PCT+'% das notas para passar'));
      if(partesDe(atual).length>1){const d=cria('div','linha');d.append(...partesDe(atual).map(q=>{const b=cria('button',q===parteDe(atual)?'on':'',q.faixa);b.onclick=()=>{guarda('parte:'+atual.pasta,q.id);dedilha(2);telaCarreira()};return b}));t.append(d)}
      t.append(trocaDif(telaCarreira));
      pe.append(t,b);f.push(pe)}
    else f.push(cria('p','','Nenhuma música '+(inst==='bass'?'de baixo':'de guitarra')+' aqui ainda.'))}
  const nav=cria('div','nav'),seta=(d,n)=>{const b=cria('button','',d<0?'‹':'›');b.setAttribute('aria-label',n);b.disabled=!CARREIRA[k+d];b.onclick=()=>mudaLugar(lugar+d);return b};
  nav.append(seta(-1,'Lugar anterior'),cria('span','',(k+1)+' de '+CARREIRA.length),seta(1,'Próximo lugar'));
  const fo=folha('papel',cabecalho(ok?'Setlist':'Trancado',...trocaInst(telaCarreira)),...f,cria('p','total',total+' de '+CARREIRA.reduce((s,l)=>s+l.musicas.length*5,0)+' estrelas na turnê'));fo.style.setProperty('--cor',COR_LUGAR[k]);
  T.replaceChildren(fo,nav);
  if(novoEncore){novoEncore=false;setTimeout(()=>{if(telaAtual==='carreira'&&$('jogo').hidden)acorde()},900)}
  if(novoLugar>=0){const n=novoLugar;novoLugar=-1;setTimeout(()=>{if(telaAtual==='carreira'&&$('jogo').hidden){mudaLugar(n);acorde()}},1700)}}
$('carreira').onclick=e=>{if(e.target===$('carreira')){const k=Cena.pega(e.clientX,e.clientY);if(k>=0)mudaLugar(k)}};
$('carreira').onpointermove=e=>{$('carreira').style.cursor=e.target===$('carreira')&&Cena.pega(e.clientX,e.clientY)>=0?'pointer':''};

// ---------- opcoes: os botoes do amplificador giram junto ----------
function telaOpcoes(){const v=i=>{const e=$(i);return e.options?e.selectedIndex/(e.length-1):(e.value-e.min)/(e.max-e.min)};Cena.gira(['vb','vr','aj','lat','tol'].map(v))}

// Fim da musica: guarda a partida e diz o que mudou na carreira. Devolve os elementos para a tela de resultado
function registrar(c){
  const inteira=!treino&&vel===1&&!pulou&&c.f.length===grupos.length,i=parte.inst,k=CARREIRA.findIndex(l=>l.musicas.includes(musica.pasta)),sai=[];
  if(inteira){
    const porCorda={};for(const x of grupos)for(const n of x.notas){const v=porCorda[n.c]??=[0,0];v[1]++;if(x.r==='ok')v[0]++}
    const h=historia();h.push({d:Date.now(),m:musica.pasta,p:parte.id,i,pts:c.pts,pct:c.pct,dif:difDaPartida(),maior:c.maior,ok:c.ok.length,tot:c.f.length,dt:Math.round(med(c.ok.filter(x=>!x.rapida).map(x=>x.dt))*1000),s:Math.round(dur),c:porCorda});guarda('hist',JSON.stringify(h.slice(-500)));sai.push(estrelas(nEst(c.pct)))}
  if(k<0||!podeTocar(i,musica.pasta))return sai;
  if(!inteira){if(origem==='carreira')sai.push(cria('p','','Não valeu para a carreira: toque do começo ao fim, sem pular.'));return sai}
  const p=progresso(),r=p[i][musica.pasta],antes=aberto(i,k+1<CARREIRA.length?k+1:k),bisAntes=encore(i,k),ultima=CARREIRA[k].musicas[ENCORE];
  // estrelas e pontos melhoram separados: uma partida pior nunca tira nada
  p[i][musica.pasta]={pct:Math.max(c.pct,r?.pct??0),pts:Math.max(c.pts,r?.pts??0)};guarda('carreira',JSON.stringify(p));
  sai.push(cria('p',c.pct>=PASSA_PCT?'passou carimbo':'passou',c.pct>=PASSA_PCT?'Passou!':'Faltaram '+(PASSA_PCT-c.pct)+'% para passar.'));
  if(ultima&&!bisAntes&&encore(i,k)){novoEncore=true;pega[i]=ultima;sai.push(cria('p','passou','O público quer mais: encore liberado!'))}
  if(k+1<CARREIRA.length&&!antes&&aberto(i,k+1)){novoLugar=k+1;sai.push(cria('p','passou',CARREIRA[k+1].nome+(CARREIRA[k+1].de==='da'?' liberada!':' liberado!')))};
  return sai}

// ---------- placar ----------
let pSel;
function telaPlacar(){
  const l=musicas.filter(liberada).flatMap(m=>m.partes.map(q=>({m,q,k:m.pasta+'/'+q.id})));if(!l.some(x=>x.k===pSel))pSel=(l.find(x=>x.q.inst===inst)||l[0])?.k;
  const T=$('tplacar'),x=l.find(x=>x.k===pSel),e=cria('div');e.id='escolha';
  const ms=[...new Set(l.map(x=>x.m))];if(ms.length>1){const s=cria('select');s.setAttribute('aria-label','Música');s.append(...ms.map(m=>new Option(m.nome,m.pasta)));s.value=x.m.pasta;s.onchange=()=>{pSel=l.find(y=>y.m.pasta===s.value).k;telaPlacar()};e.append(s)}
  if(x)e.append(...x.m.partes.map(q=>{const k=x.m.pasta+'/'+q.id,b=cria('button',k===pSel?'on':'',rotulo(x.m,q));b.onclick=()=>{pSel=k;dedilha(2);telaPlacar()};return b}));
  const o=!x?[]:SITE?ordem(pSel).map(([n,r])=>[n,r,n===eu,r.dia.split('-').reverse().join('/')]):historia().filter(h=>h.m===x.m.pasta&&h.p===x.q.id).sort((a,b)=>b.pts-a.pts).map(h=>['Você',h,false,new Date(h.d).toLocaleDateString('pt-BR')]);
  const v=Cena.vidro(),tv=folha('tv',cabecalho('Placar'),e,cria('h2','',x?x.m.nome+(SITE?', entre os convidados':', suas melhores partidas'):''),
    ...o.slice(0,10).map(([n,r,meu,dia],i)=>{const d=cria('div','pos'+(meu?' eu':''));d.append(cria('span','',i+1),cria('span','',(SITE?n:dia)+(DIFS[r.dif]?', '+DIFS[r.dif][0]:'')),estrelas(nEst(r.pct)),cria('span','',r.pct+'%'),cria('span','',mil(r.pts)));return d}),
    ...o.length?[]:[cria('p','vazio','Ninguém pontuou aqui ainda. Toque a música inteira para abrir o placar.')]);if(v)tv.style.cssText='left:'+v.x+'px;top:'+v.y+'px;width:'+v.w+'px;height:'+v.h+'px;font-size:'+v.h/27+'px';T.replaceChildren(tv)}

// ---------- estatisticas ----------
function telaStats(){
  const h=historia().filter(x=>x.i===inst),T=$('stats'),cab=cabecalho('Estatísticas',...trocaInst(telaStats));
  if(!h.length){T.replaceChildren(folha('papel',cab,cria('p','vazio','Toque uma música '+(inst==='bass'?'no baixo':'na guitarra')+' até o fim e os seus números aparecem aqui.')));return}
  const soma=f=>h.reduce((s,x)=>s+f(x),0),ok=soma(x=>x.ok),tot=soma(x=>x.tot),seg=soma(x=>x.s),dt=Math.round(soma(x=>x.dt)/h.length),dado=(n,v)=>{const d=cria('div','dado');d.append(cria('span','',n),cria('b','',v));return d};
  const e=cria('div'),nomes=inst==='bass'?['E','A','D','G']:['E','A','D','G','B','E'],pinta=[];e.append(cria('h2','','Acerto por corda'));
  for(let c=nomes.length-1;c>=0;c--){const a=h.reduce((s,x)=>[s[0]+(x.c[c]?.[0]||0),s[1]+(x.c[c]?.[1]||0)],[0,0]),v=a[1]?a[0]/a[1]:null,l=cria('div','porcorda'),k=cria('canvas');l.append(cria('span','',nomes[c]),k,cria('span','',v===null?'sem nota':Math.round(v*100)+'%'));if(v===null)l.lastChild.style.cssText='font-size:14px;white-space:nowrap';pinta.push([k,v,c]);e.append(l)}
  const m=cria('div');m.append(cria('h2','','No total'),dado('Partidas',h.length),dado('Notas certas',mil(ok)+' de '+mil(tot)),dado('Precisão',Math.round(100*ok/tot)+'%'),dado('Maior sequência',Math.max(...h.map(x=>x.maior))+' notas'),dado('Tempo tocando',seg<3600?Math.round(seg/60)+' min':Math.floor(seg/3600)+' h '+Math.round(seg%3600/60)+' min'),dado('Seu ritmo',Math.abs(dt)<15?'No tempo':Math.abs(dt)+' ms '+(dt>0?'atrasado':'adiantado')));
  const u=cria('div');u.style.marginTop='6vh';u.append(cria('h2','','Últimas partidas'),...h.slice(-4).reverse().map(x=>dado(new Date(x.d).toLocaleDateString('pt-BR')+', '+(musicas.find(y=>y.pasta===x.m)?.nome||x.m),x.pct+'%, '+mil(x.pts))));
  const d=cria('div','duas');e.append(u);d.append(e,m);T.replaceChildren(folha('papel larga',cab,d));
  for(const [k,v,c] of pinta){const W=k.width=k.clientWidth,H=k.height=k.clientHeight,g=k.getContext('2d'),x1=W*(v||0);g.lineWidth=2;g.strokeStyle='#b9ab8c';g.beginPath();g.moveTo(x1,H/2);g.lineTo(W,H/2);g.stroke(); // a parte acertada vibra, o resto fica parado
    if(v){g.strokeStyle=COR[c];g.lineWidth=3;g.beginPath();for(let x=0;x<=x1;x+=2)g.lineTo(x,H/2+Math.sin(x/W*Math.PI*(5+c*4))*H*(.36-.035*c)*Math.sin(Math.PI/2*Math.min(1,(x1-x)/90)));g.stroke()}}}

// ---------- teste de som: liga a entrada e acende cada corda solta que o jogo ouvir ----------
let voltaTeste=0;
const SOLTAS={guitar:[40,45,50,55,59,64],bass:[28,33,38,43]};
async function telaTeste(){
  const n=++voltaTeste,abertas=SOLTAS[inst],nomes=['E','A','D','G','B','E'],foi=abertas.map(()=>false),forca=abertas.map(()=>0);modo=inst;
  const aviso=cria('p',''),cv=cria('canvas'),cx=cria('div','cordas'),pe=cria('div','ouve'),nota=cria('b','',''),barra=cria('div'),nivel=cria('i'),liga=cria('button','cheio','Conectar');cx.append(cv);barra.append(nivel);pe.append(nota,barra);
  const vivo=()=>telaAtual==='tsom'&&$('jogo').hidden&&n===voltaTeste,ligado=()=>fluxo?.active;
  const diz=()=>{liga.hidden=!!ligado();cx.hidden=pe.hidden=!ligado();aviso.textContent=!ligado()?$('msg').textContent||'Ligue a pedaleira no USB e conecte.':foi.every(Boolean)?'Tudo funcionando! Pode tocar.':'Toque as cordas soltas, uma de cada vez.'};
  const conecta=async()=>{aviso.textContent='Procurando o instrumento';liga.hidden=true;if(!ligado())await conectar();if(vivo()){diz();entrada.textContent=ligado()?'Entrada: '+fluxo.getAudioTracks()[0].label+'. Para trocar, vá em Opções.':''}};
  const entrada=cria('p','total','');liga.onclick=conecta;
  $('tsom').replaceChildren(folha('papel',cabecalho('Teste de som',...trocaInst(telaTeste)),aviso,liga,cx,pe,entrada));cx.hidden=pe.hidden=true;
  await conecta();if(!vivo())return;
  let desde=0,soou=false,ultima=-1,lento=0,estava=ligado();
  const passo=()=>{if(!vivo())return;requestAnimationFrame(passo);if(ligado()!==estava){estava=ligado();diz()}if(!ligado()||!anT)return;
    anT.getFloatTimeDomainData(bt);let s=0;for(let i=3072;i<4096;i++)s+=bt[i]*bt[i];const r=Math.sqrt(s/1024),p=r>.0025?altura():null;
    nivel.style.width=Math.min(100,Math.max(0,(20*Math.log10(r+1e-6)+60)*1.8))+'%';nota.textContent=p?TOM[((Math.round(p)%12)+12)%12]:'';
    const c=p?abertas.findIndex(m=>Math.abs(m-p)<.6):-1;agoraMs=performance.now();if(c!==ultima){ultima=c;desde=agoraMs;soou=false}
    if(c>=0&&agoraMs-desde>70&&(!soou||r>lento*1.6)){soou=true;forca[c]=1;Cena.toca(c);if(!foi[c]){foi[c]=true;diz()}}lento+=(r-lento)*.15;
    const W=cv.width=cv.clientWidth,H=cv.height=cv.clientHeight,g=cv.getContext('2d'),L=abertas.length,t=performance.now()/1000;g.font=H*.1+'px Marcador';g.textBaseline='middle';g.lineCap='round';
    for(let i=0;i<L;i++){const y=H*(L-i-.5)/L,x0=H*.16,a=forca[i]*H*.05;forca[i]*=c===i?.99:.93;g.fillStyle='#1b1022';g.fillText(nomes[i],0,y);
      for(const [cor,e] of [['#1b1022',(7-i*.7)+5],[foi[i]?COR[i]:'#cdbf9d',7-i*.7]]){g.strokeStyle=cor;g.lineWidth=e*H/330;g.beginPath();for(let x=x0;x<=W-8;x+=4){const u=(x-x0)/(W-8-x0);g.lineTo(x,y+a*Math.sin(u*Math.PI)*Math.sin(u*Math.PI*(4+i))*Math.cos(t*(40+i*7)))}g.stroke()}}};
  passo()}

addEventListener('keydown',e=>{
  if(telaAtual==='titulo'&&$('jogo').hidden){if(!e.repeat&&!/^(Shift|Control|Alt|Meta|F\d)/.test(e.key||'')){e.preventDefault();comecar()}return}
  if(e.code==='Escape'){if(!$('jogo').hidden){if(!$('fim').hidden)$('fim').hidden=true;else $('voltar').click()}else if(telaAtual!=='inicio')volta();return}
  if(e.target.matches?.('select,input')||!$('jogo').hidden)return;
  if(telaAtual==='carreira'&&e.code==='KeyD'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey){const i=($('tol').selectedIndex+1)%DIFS.length;mudaDif(i);dedilha(i+2);telaCarreira();$('carreira').querySelector('.faixa.on')?.focus();return}
  if(telaAtual==='carreira'&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){e.preventDefault();mudaLugar(lugar+(e.code==='ArrowRight'?1:-1));return}
  if(e.code==='ArrowDown'||e.code==='ArrowUp'){ // anda pelos botoes da tela; na carreira, so pelas musicas
    const l=[...$(telaAtual).querySelectorAll({inicio:'#menu button',carreira:'.faixa:not(:disabled):not(.vaga),.cheio',opcoes:'x'}[telaAtual]||'button:not(:disabled)')];if(!l.length)return;e.preventDefault();
    const i=l.indexOf(document.activeElement),d=e.code==='ArrowDown'?1:-1;l[i<0?0:(i+d+l.length)%l.length].focus()}});
// O som so pode ligar depois de uma tecla ou clique; a tela de titulo cuida disso
function comecar(){if(telaAtual!=='titulo')return;audio();ac.resume();acorde();ir('inicio')}
$('titulo').onclick=comecar;
$('opcoes').append(folha('metal',cabecalho('Opções')));$('opcoes').querySelector('.miolo').id='chapa';$('opcoes').addEventListener('input',telaOpcoes);
$('sm').checked=guarda('sm')!=='0';$('sm').onchange=()=>{guarda('sm',$('sm').checked?'1':'0');dedilha(3)};
$('voltar').onclick=()=>{pedido++;if(tocando)parar();cortina(()=>{$('jogo').append($('ajustes'));veioDoJogo=true;ir(origem)})};
let redim;addEventListener('resize',()=>{clearTimeout(redim);redim=setTimeout(()=>{if(['tplacar','stats'].includes(telaAtual)&&$('jogo').hidden)ir(telaAtual)},150)});
document.title=$('titulo').querySelector('h1').textContent=NOME.join(' ');
Cena.comeca($('cena'),NOME).then(ok=>{document.body.classList.toggle('sem3d',!ok);$('cena').classList.add('pronta');assinatura='';cartazes()});
(SITE?entrar():Promise.resolve()).then(()=>{if(telaAtual==='titulo')ir('titulo')});
