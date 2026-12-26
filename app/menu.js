// Telas fora do jogo: menu, carreira, tocar livre, placar, opcoes e teste de som
let telaAtual='titulo',origem='carreira',musicas=[],infos={},inst=guarda('inst')||'guitar',pega={},verBib=0;
const lerJ=(k,v)=>{try{return JSON.parse(guarda(k))??v}catch{return v}};
const progresso=()=>lerJ('carreira',{guitar:{},bass:{}}), historia=()=>lerJ('hist',[]);
const nEst=p=>ESTRELAS.find(([m])=>p>=m)?.[1]||0;
const estrelas=n=>{const d=cria('div','est');d.append(cria('i','','★'.repeat(n)),'★'.repeat(5-n));d.setAttribute('role','img');d.setAttribute('aria-label',n+' de 5 estrelas');return d};
const passou=(i,m)=>(progresso()[i][m]?.pct??0)>=PASSA_PCT;
const feitas=(i,k)=>CARREIRA[k].musicas.filter(m=>m&&passou(i,m)).length;
const aberto=(i,k)=>k===0||aberto(i,k-1)&&feitas(i,k-1)===CARREIRA[k-1].musicas.length;
// Tocar livre mostra o que ja foi liberado em algum instrumento, e o que nao faz parte da carreira
// O encore e a ultima musica do lugar e abre depois das outras, em qualquer ordem
const bisDe=k=>CARREIRA[k].musicas.length-1;
const encore=(i,k)=>aberto(i,k)&&CARREIRA[k].musicas.slice(0,bisDe(k)).every(m=>m&&passou(i,m));
const podeTocar=(i,m)=>{const k=CARREIRA.findIndex(l=>l.musicas.includes(m));return k<0||(CARREIRA[k].musicas.indexOf(m)===bisDe(k)?encore(i,k):aberto(i,k))};
const liberada=m=>podeTocar('guitar',m.pasta)||podeTocar('bass',m.pasta);
const tem=(m,i)=>m.partes.some(p=>p.inst===i);

const MENU=[['carreira','Carreira',COR[0]],['lib','Tocar livre',COR[1]],['treino','Treino',COR_LUGAR[6]],['tplacar','Placar',COR[2]],['conq','Conquistas',COR[3]],['opcoes','Opções',COR[4]],['tsom','Teste de som',COR[5]]];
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
const dedilha=n=>{const i=n%6;tocaMenu('c'+i,[[82.4,110,146.8,196,246.9,329.6][i]],1.1,.992,0,.8)};
const acorde=()=>tocaMenu('ok',[82.4,123.5,164.8],1.2,.997,5,.75), abafado=()=>tocaMenu('nao',[82.4,123.5],.25,.9,4,.6);

// ---------- troca de tela: a folha sai, a camera anda pelo camarim e a proxima folha e colada ----------
const DICAS={titulo:[],inicio:[['↑ ↓','Escolher'],['Enter','Entrar']],carreira:[['← →','Lugar'],['↑ ↓','Música'],['D','Dificuldade'],['Enter','Tocar'],['Esc','Voltar']],lib:[['↑ ↓','Música'],['← →','Instrumento'],['D','Dificuldade'],['Enter','Tocar'],['Esc','Voltar']],treino:[['↑ ↓','Música'],['← →','Instrumento'],['Enter','Treinar'],['Esc','Voltar']],tplacar:[['Esc','Voltar']],conq:[['← ↑ ↓ →','Escolher'],['Esc','Voltar']],tsom:[['Esc','Voltar']],opcoes:[['Tab','Próxima'],['← →','Ajustar'],['Esc','Voltar']]};
let relogio=0;
function dicas(t){$('dicas').replaceChildren(...DICAS[t].map(([k,n])=>{const b=cria(n==='Voltar'?'button':'span');b.append(cria('kbd','',k),n);if(n==='Voltar')b.onclick=()=>volta();return b}))}
function volta(){abafado();ir('inicio')}
function anima(id,rapido){const x=$(id);x.classList.remove('entra','rapido');void x.offsetWidth;x.classList.add('entra');if(rapido)x.classList.add('rapido');clearTimeout(relogio);relogio=setTimeout(()=>x.classList.remove('entra','rapido'),2400)}
function mostra(t){
  for(const x of document.querySelectorAll('.tela')){
    if(x.id===t){x.hidden=false;x.classList.remove('sai')}
    else if(!x.hidden&&!x.classList.contains('sai')){x.classList.remove('entra','rapido');x.classList.add('sai');x.inert=true;setTimeout(()=>{x.classList.remove('sai');x.inert=false;if(telaAtual!==x.id)x.hidden=true},240)}}
  $(t).inert=false;$('jogo').hidden=true;$('cena').classList.remove('fora');$('dicas').hidden=false;dicas(t)}
// A lista de musicas; false = sem convite. No PC ela ja traz artista e onda de cada uma; no site, busca uma por uma
async function carrega(denovo){
  if(musicas.length&&!denovo)return true;const r=await fetch('/api/musicas');if(r.status===401)return false;const l=await r.json();
  await Promise.all(l.map(async m=>{infos[m.pasta]=m.info??infos[m.pasta]??await leJson(m,'musica')??{}}));musicas=l;return true}
let assinatura='';
function cartazes(){const d=CARREIRA.map((l,k)=>({nome:l.nome,aberto:aberto(inst,k),linha:aberto(inst,k)?feitas(inst,k)+' DE '+l.musicas.length:l.musicas.length+' MÚSICAS'})),s=JSON.stringify(d);if(s!==assinatura){assinatura=s;Cena.lugares(d)}escreve();mostraCase()}
async function ir(t){
  // cena ainda nao vista toca antes da carreira; depois de passar um encore, o cartaz do lugar novo ja aparece aberto
  if(t==='carreira'&&(telaAtual!=='carreira'||veioDoJogo)){const c=pendente();if(c)return historiaDe(c,()=>{if(novoLugar>=0){novoLugar=-1;veioDoJogo=false;telaAtual=''}ir('carreira')})}
  const de=telaAtual;telaAtual=t;
  if(!await carrega()){telaAtual=t='lib'}
  if(telaAtual!==t||t==='titulo'&&!$('jogo').hidden)return;
  if(t==='opcoes'){$('chapa').append($('ajustes'));$('ajustes').hidden=false}
  if(t==='carreira'&&de!=='carreira'){const m=CARREIRA.findIndex(l=>l.musicas.includes(musica?.pasta));lugar=veioDoJogo&&m>=0?m:ultimoAberto()}
  cartazes();$(t).style.setProperty('--chega',(Cena.vai(t,t==='carreira'?lugar:undefined)||0)+'ms');Cena.liga(true);mostra(t);if(de!==t||veioDoJogo)anima(t);veioDoJogo=false;
  if(telaAtual!==t)return;if(t!=='titulo')confere();
  await ({titulo(){},inicio:telaInicio,carreira:telaCarreira,lib:biblioteca,treino(){abreQuarto(+$('treino').style.getPropertyValue('--chega').slice(0,-2));return biblioteca()},tplacar:telaPlacar,conq:telaConquistas,opcoes:telaOpcoes,tsom:telaTeste})[t]();
}
// Historia da carreira: uma cena antes de cada lugar e o fim depois do ultimo encore. Quem desenha e toca e o historia.js
const CENA_DE=['abertura','bar','festa','casa','teatro','arena','festival','gringa'],vistas=()=>lerJ('vistas',[]);let cenaNoAr=null;
const pendente=()=>[...CENA_DE.filter((_,k)=>aberto(inst,k)),...passou(inst,CARREIRA.at(-1).musicas.at(-1))?['fim']:[]].find(c=>!vistas().includes(c));
function historiaDe(id,depois){
  if(cenaNoAr)return;audio();ac.resume();const T=$('historia'),l=CARREIRA[CENA_DE.indexOf(id)];
  const c=cenaNoAr=Historia.nova(id,T,ac,{nome:NOME,calmo:parado.matches,aoFalar:t=>T.querySelector('.lido').textContent=t,fim(){
    guarda('vistas',JSON.stringify([...new Set([...vistas(),id])]));cortina(()=>{T.hidden=true;c.mata();cenaNoAr=null;Cena.liga(true);depois()},l?l.nome:'Obrigado!',l?l===CARREIRA[0]?'Onde tudo começa':'':'Boa noite!')}});
  c.prepara().catch(e=>{console.warn('historia:',e);c.falhou=true});
  cortina(()=>{T.hidden=false;$('jogo').hidden=true;Cena.liga(false)},...Historia.placa(id),()=>{if(c.falhou){c.sai();return true}if(!c.pronta)return false;if(c.i<0)c.comeca();return true})}
addEventListener('keydown',e=>{if(!cenaNoAr||/^F\d/.test(e.key))return;e.stopImmediatePropagation();e.preventDefault();if(e.repeat||$('cortina').className==='fecha')return;if(e.code==='Escape')cenaNoAr.sai();else if(/^(Enter|NumpadEnter|Space|ArrowRight|ArrowDown)$/.test(e.code))cenaNoAr.avanca()},true);
$('historia').onclick=()=>cenaNoAr?.avanca();
// Entrada da musica: seis cordas fecham a tela, aparece o nome, e abrem quando o audio carregou
let veioDoJogo=false,fechando=0;
$('cortina').append(...COR.map((c,i)=>{const d=cria('i');d.style.cssText='--cor:'+c+';--n:'+i+';--l:'+(5-i*.6)+'px';return d}),cria('div'));
async function cortina(troca,titulo,sub,pronto){
  const n=++fechando,c=$('cortina');c.lastChild.replaceChildren(cria('b','',titulo||''),cria('span','',sub||''));c.className='fecha';await dorme(parado.matches?0:430);if(n!==fechando)return;
  troca();const t=performance.now();if(pronto){await dorme(450);while(!pronto()&&performance.now()-t<9000)await dorme(60)}if(n!==fechando)return;
  c.className='abre';await dorme(520);if(n===fechando)c.className=''}
function jogar(m,parte){
  if($('cortina').className==='fecha')return;
  origem=['lib','treino'].includes(telaAtual)?telaAtual:'carreira';treino=origem==='treino';audio();ac.resume();acorde();$('play').disabled=true;
  const k=CARREIRA.findIndex(l=>l.musicas.includes(m.pasta));
  cortina(()=>{$('jogo').append($('ajustes'));for(const x of document.querySelectorAll('.tela'))x.classList.remove('entra','rapido','sai');abrir(m,parte,true)},
    m.nome,origem==='carreira'&&k>=0?(CARREIRA[k].musicas[bisDe(k)]===m.pasta?'Encore, ':'')+CARREIRA[k].nome:infos[m.pasta]?.artista||'',()=>!$('play').disabled)}

// ---------- menu ----------
let sel=0;
function telaInicio(){
  const k=ultimoAberto(),lider=placares(inst)[0][1][0],livres=musicas.filter(liberada).length;
  const diz=[CARREIRA[k].nome+', '+feitas(inst,k)+' de '+CARREIRA[k].musicas.length+' músicas',livres===1?'1 música liberada':livres+' músicas liberadas','Só você, o quarto e a tablatura',lider?lider[0]+' lidera com '+lider[1]:'Ninguém assinou ainda',Object.keys(ganhas()).length+' de '+CONQ.length+', '+totalG()+' G','Som, imagem e tempo','Veja se o jogo te ouve'];
  $('menu').replaceChildren(...MENU.map(([t,n,cor],i)=>{const b=cria('button','');b.style.setProperty('--cor',cor);b.style.setProperty('--n',i);b.dataset.diz=diz[i];b.append(cria('b','',n));b.onclick=()=>{acorde();ir(t)};b.onpointerenter=()=>b.focus({preventScroll:true});b.onfocus=()=>marca(i);return b}));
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
  const aqui=l.musicas.map(x=>musicas.find(m=>m.pasta===x)),bis=encore(inst,k),da=aqui.filter((m,i)=>m&&tem(m,inst)&&(i!==bisDe(k)||bis));
  let atual=da.find(m=>m.pasta===pega[inst])||da.find(m=>!passou(inst,m.pasta))||da[0];
  if(!ok)f.push(cria('p','grande',aberto(inst,k-1)?'Passe as '+bisDe(k-1)+' músicas e o encore '+CARREIRA[k-1].de+' '+CARREIRA[k-1].nome+' para tocar aqui.':'Surpresa. Passe os lugares anteriores para descobrir.'));
  else{
    const ol=cria('div','setlist'+(l.musicas.length>5?' longa':''));
    aqui.forEach((m,i)=>{
      if(i===bisDe(k)&&!bis){const v=cria('div','faixa vaga bis');v.append(cria('span','','★'),cria('span','','Encore: passe as '+bisDe(k)+' primeiro'));ol.append(v);return}
      if(!m){const v=cria('div','faixa vaga');v.append(cria('span','',(i+1)+'.'),cria('span','',l.musicas[i]?'falta o MP3':'a escolher'));ol.append(v);return}
      const b=cria('button','faixa'+(m===atual?' on':'')),n=cria('span','',m.nome),r=p[m.pasta];b.append(cria('span','',i===bisDe(k)?'★':(i+1)+'.'),n,estrelas(r?nEst(r.pct):0));b.disabled=!tem(m,inst);if(i===bisDe(k)){b.classList.add('bis');n.append(cria('small','','Encore'));if(novoEncore)b.classList.add('novo')}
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
  for(const [c,n] of [[CENA_DE[k],'Rever a história'],...k===CARREIRA.length-1?[['fim','Rever o final']]:[]])if(vistas().includes(c)){const b=cria('button','rever',n);b.onclick=()=>{if($('cortina').className!=='fecha')historiaDe(c,()=>ir('carreira'))};nav.append(b)}
  const fo=folha('papel',cabecalho(ok?'Setlist':'Trancado',...trocaInst(telaCarreira)),...f,cria('p','total',total+' de '+CARREIRA.reduce((s,l)=>s+l.musicas.length*5,0)+' estrelas na turnê'));fo.style.setProperty('--cor',COR_LUGAR[k]);
  T.replaceChildren(fo,nav);
  if(novoEncore){novoEncore=false;setTimeout(()=>{if(telaAtual==='carreira'&&$('jogo').hidden)acorde()},900)}
  if(novoLugar>=0){const n=novoLugar;novoLugar=-1;setTimeout(()=>{if(telaAtual==='carreira'&&$('jogo').hidden){mudaLugar(n);acorde()}},1700)}}
$('carreira').onclick=e=>{if(e.target===$('carreira')){const k=Cena.pega(e.clientX,e.clientY);if(k>=0)mudaLugar(k)}};
$('carreira').onpointermove=e=>{$('carreira').style.cursor=e.target===$('carreira')&&Cena.pega(e.clientX,e.clientY)>=0?'pointer':''};

// ---------- tocar livre: as musicas abertas numa lista no papel, em ordem alfabetica, e a capa do disco ao lado ----------
let escolhida=guarda('musica'),mexeLivre=null; // mexeLivre(d): troca a parte da musica marcada; sem d, so refaz o rodape
const parteLivre=m=>m.partes.find(x=>x.id===guarda('parte:'+m.pasta))||m.partes[0];
// sem a imagem (site ou musica sem capa), o disco ganha a onda da propria musica
function capaDe(m,mini){
  const i=cria('img');i.alt=mini?'':'Capa do disco de '+m.nome;i.loading=mini?'lazy':'eager';i.src='/capas/'+encodeURIComponent(m.pasta)+'.jpg';
  i.onerror=()=>{const c=cria('canvas'),v=(infos[m.pasta]?.onda||[]).filter((_,i)=>i%4===0);c.width=c.height=mini?120:900;c.style.background=corDaMusica(m.pasta);if(v.length>1){const k=c.getContext('2d'),t=c.width;zigue(k,t,t,v,'#1b1022',t*.029);zigue(k,t,t,v,'#fff3d2',t*.012)}i.replaceWith(c)};return i}
// O Treino usa a mesma lista, sem capa grande, recorde nem dificuldade: la nada vale ponto
async function biblioteca(){
  const vb=++verBib,aula=telaAtual==='treino',L=$(aula?'aulas':'lista');
  if(!await carrega(true)){L.replaceChildren(cria('p','aviso','Este jogo é só para convidados. Abra pelo link de convite que você recebeu.'));return}
  const l=musicas.filter(liberada).sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR',{numeric:true}));if(SITE)await verPlacar().catch(()=>{});if(vb!==verBib)return;
  if(!l.length){L.replaceChildren(cria('p','aviso','Nenhuma música ainda.'));return}
  let m=l.find(x=>x.pasta===escolhida)||l[0];
  const capa=cria('div','capa'),lista=cria('div','setlist livre'),pe=cria('div','pe'),fo=folha('papel',cabecalho(aula?'Treino':'Tocar livre',cria('span','quantas',l.length===1?'1 música':l.length+' músicas')),lista,pe);
  const vai=x=>{const q=parteLivre(x);guarda('parte:'+x.pasta,q.id);jogar(x,q.id)};
  const rodape=()=>{const q=parteLivre(m),rec=guarda('rec:'+m.pasta+':'+q.id),pt=guarda('pts:'+m.pasta+':'+q.id),t=cria('div'),d=cria('div','linha'),b=cria('button','cheio',aula?'Treinar':'Tocar'),o=ordem(m.pasta+'/'+q.id);
    d.append(...m.partes.map((x,i)=>{const b=cria('button',x===q?'on':'',rotulo(m,x));b.setAttribute('aria-pressed',x===q);b.onclick=()=>{guarda('parte:'+m.pasta,x.id);dedilha(i+1);rodape();pe.querySelector('.linha .on')?.focus()};return b}));
    if(aula)t.append(d,cria('p','','Siga a tablatura, pause, volte e avance. Não vale ponto.'));else t.append(d,cria('p','',(rec?'Recorde: '+rec+'%':'Sem recorde')+(pt?', '+mil(+pt)+' pontos':'')+(o[0]?'. 1º '+o[0][0]+', '+mil(o[0][1].pts):'')),trocaDif(rodape));
    b.onclick=()=>vai(m);pe.replaceChildren(t,b);if(aula)noQuarto=q.inst};
  mexeLivre=d=>{if(d){const i=m.partes.indexOf(parteLivre(m)),n=m.partes[i+d];if(!n)return;guarda('parte:'+m.pasta,n.id);dedilha(i+d+1)}rodape()};
  const linhas=l.map((x,i)=>{const b=cria('button','faixa'),n=cria('span','nome',x.nome),r=Math.max(0,...x.partes.map(q=>+(guarda('rec:'+x.pasta+':'+q.id)||0)));
    n.append(cria('small','',infos[x.pasta]?.artista||''));b.append(capaDe(x,true),n,...aula?[]:[estrelas(nEst(r))]);b.style.setProperty('--cor',corDaMusica(x.pasta));
    b.onclick=e=>{if(x===m&&e.detail===0)return vai(x);marca(i)};b.onfocus=()=>marca(i);b.ondblclick=()=>vai(x);return b});
  const marca=(i,quieto)=>{if(!quieto&&l[i]===m)return;m=l[i];escolhida=m.pasta;guarda('musica',m.pasta);linhas.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-current',i===j)});capa.replaceChildren(capaDe(m));if(!quieto)dedilha(i);rodape();linhas[i].scrollIntoView({block:'nearest'})};
  lista.append(...linhas);L.replaceChildren(...aula?[fo]:[capa,fo]);marca(l.indexOf(m),true)}

// O quarto atras da lista: o cara toca sozinho, sem som, o instrumento da parte escolhida. So comeca a desenhar quando a camera chega na porta
let noQuarto='guitar',voltaQuarto=0;
const TREINA={batidas:Array.from({length:6000},(_,i)=>[i*.62,i%4===0]),notas:Array.from({length:12000},(_,i)=>({t:i*.31,f:[3,5,7,5,10,7,5,3,1,3][i%10]}))};
async function abreQuarto(espera){
  const n=++voltaQuarto,c=$('quarto'),vivo=()=>n===voltaQuarto&&telaAtual==='treino'&&$('jogo').hidden,arma=()=>Palco.monta(c,'quarto',5,NOME,noQuarto==='bass'?'baixo':'guitarra');
  c.classList.remove('pronto');await dorme(espera||0);if(!vivo())return;let tem=noQuarto,larg=innerWidth+'x'+innerHeight;arma();
  const passo=()=>{if(!vivo())return;requestAnimationFrame(passo);if(tem!==noQuarto||larg!==innerWidth+'x'+innerHeight){tem=noQuarto;larg=innerWidth+'x'+innerHeight;arma()}
    const falta=Palco.adianta(c.classList.contains('pronto')?4:14),t=performance.now()/1000%3600;Palco.quadro({t,tocando:!parado.matches,batidas:TREINA.batidas,gui:TREINA.notas,bai:TREINA.notas,animo:'normal'});if(!falta)c.classList.add('pronto')};
  passo()}

// ---------- opcoes: os botoes do amplificador giram junto ----------
function telaOpcoes(){const v=i=>{const e=$(i);return e.options?e.selectedIndex/(e.length-1):(e.value-e.min)/(e.max-e.min)};Cena.gira(['vb','vr','aj','lat','tol'].map(v))}

// Fim da musica: guarda a partida e diz o que mudou na carreira. Devolve os elementos para a tela de resultado
function registrar(c){
  const inteira=valePassar(c),i=parte.inst,k=CARREIRA.findIndex(l=>l.musicas.includes(musica.pasta)),sai=[];
  if(soTab)return [cria('p','','Treino na tab não conta. Para passar, toque no Braço.')];
  if(inteira){
    const porCorda={};for(const x of grupos)for(const n of x.notas){const v=porCorda[n.c]??=[0,0];v[1]++;if(x.r==='ok')v[0]++}
    const h=historia();h.push({d:Date.now(),m:musica.pasta,p:parte.id,i,pts:c.pts,pct:c.pct,dif:difDaPartida(),maior:c.maior,ok:c.ok.length,tot:c.f.length,dt:Math.round(med(c.ok.filter(x=>!x.rapida).map(x=>x.dt))*1000),s:Math.round(dur),c:porCorda});guarda('hist',JSON.stringify(h.slice(-500)));sai.push(estrelas(nEst(c.pct)))}
  if(k<0||!podeTocar(i,musica.pasta))return sai;
  if(!inteira){if(origem==='carreira')sai.push(cria('p','','Não valeu para a carreira: toque do começo ao fim, sem pular.'));return sai}
  const p=progresso(),r=p[i][musica.pasta],antes=aberto(i,k+1<CARREIRA.length?k+1:k),bisAntes=encore(i,k),ultima=CARREIRA[k].musicas[bisDe(k)];
  // estrelas e pontos melhoram separados: uma partida pior nunca tira nada
  p[i][musica.pasta]={pct:Math.max(c.pct,r?.pct??0),pts:Math.max(c.pts,r?.pts??0)};guarda('carreira',JSON.stringify(p));
  sai.push(cria('p',c.pct>=PASSA_PCT?'passou carimbo':'passou',c.pct>=PASSA_PCT?'Passou!':'Faltaram '+(PASSA_PCT-c.pct)+'% para passar.'));
  if(ultima&&!bisAntes&&encore(i,k)){novoEncore=true;pega[i]=ultima;sai.push(cria('p','passou','O público quer mais: encore liberado!'))}
  if(k+1<CARREIRA.length&&!antes&&aberto(i,k+1)){novoLugar=k+1;sai.push(cria('p','passou',CARREIRA[k+1].nome+(CARREIRA[k+1].de==='da'?' liberada!':' liberado!')))};
  return sai}

// ---------- placar de lideres: como nos fliperamas, quem toca escreve o nome no fim da musica ----------
// lideres = {guitar:{NOME:{musica:{pts,pct}}},bass:{}}: a melhor de cada um em cada musica
const lideres=()=>lerJ('lideres',{guitar:{},bass:{}}),limpa=n=>n.toLocaleUpperCase('pt-BR').replace(/\s+/g,' ').trim().slice(0,10);
function placares(i){
  const l=Object.entries(lideres()[i]).map(([n,j])=>{const v=Object.values(j);return {n,pts:v.reduce((s,x)=>s+x.pts,0),mus:v.filter(x=>x.pct>=PASSA_PCT).length,
    loc:1+CARREIRA.slice(0,-1).filter(l=>j[l.musicas.at(-1)]?.pct>=PASSA_PCT).length}}); // abre um lugar quem passa o encore do anterior
  return [['Maior pontuador','pts'],['Mais músicas','mus'],['Mais lugares','loc']].map(([t,c])=>[t,l.filter(x=>x[c]).sort((a,b)=>b[c]-a[c]||b.pts-a.pts).map(x=>[x.n,mil(x[c])])])}
// O campo do nome na tela de resultado. A partida entra na hora com o nome escrito; mudar o nome passa ela para o outro
function assinar(c){
  if(!valePassar(c))return null;
  const antes=JSON.stringify(lideres()),i=parte.inst,m=musica.pasta,l=cria('label','assina'),n=cria('input'),onde=cria('span');n.maxLength=10;n.value=guarda('nome')||'';n.placeholder='SEU NOME';n.spellcheck=false;n.autocomplete='off';
  const poe=()=>{const t=JSON.parse(antes),q=limpa(n.value);if(q){const j=t[i][q]??={},r=j[m];j[m]={pts:Math.max(c.pts,r?.pts??0),pct:Math.max(c.pct,r?.pct??0)};guarda('nome',q)}guarda('lideres',JSON.stringify(t));
    onde.textContent=q?placares(i)[0][1].findIndex(x=>x[0]===q)+1+'º lugar em pontos':'Escreva para entrar no placar'};
  n.oninput=poe;n.onkeydown=e=>{if(e.key!=='Escape')e.stopPropagation();if(e.key==='Enter'||e.key==='Escape'){n.value=limpa(n.value);n.blur()}};n.onblur=confere;poe();l.append('Nome no placar',n,onde);if(!n.value)setTimeout(()=>n.isConnected&&!$('fim').hidden&&n.focus(),60);return l}
let escrito='';
function escreve(){const l=placares(inst),d=l[0][1].length?{inst,listas:l.map(([t,x])=>[t,x.slice(0,6)])}:{inst,vazio:'Ninguém assinou ainda.\nToque uma música até o fim\ne escreva seu nome aqui.'},s=JSON.stringify(d);if(s!==escrito){escrito=s;Cena.escreveQuadro(d)}return d}
function telaPlacar(){
  const T=$('tplacar'),d=escreve(),linhas=d.vazio?[d.vazio]:d.listas.flatMap(([t,l])=>[t,...l.map((x,i)=>i+1+'. '+x.join(': '))]);
  if(document.body.classList.contains('sem3d')){T.replaceChildren(folha('papel larga',cabecalho('Placar de líderes',...trocaInst(telaPlacar)),...linhas.map(l=>cria('p','',l))));return}
  // no quadro: os botoes ja estao desenhados, aqui so a area de clique; o texto fica para leitor de tela
  const texto=cria('div','lido'),r=Cena.botoesQuadro(),bs=trocaInst(telaPlacar);texto.append(cria('h1','','Placar de líderes'),...linhas.map(l=>cria('p','',l)));
  ['guitar','bass'].forEach((i,n)=>{const [x,y,w,h]=r[i];bs[n].classList.add('nogiz');bs[n].style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`});T.replaceChildren(texto,...bs)}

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
    anT.getFloatTimeDomainData(bt);const agoraMs=performance.now(),r=rms(3072,4096),p=r>.0025?altura():null;
    nivel.style.width=barraSinal(r);nota.textContent=nomeNota(p);
    const c=p?abertas.findIndex(m=>Math.abs(m-p)<.6):-1;if(c!==ultima){ultima=c;desde=agoraMs;soou=false}
    if(c>=0&&agoraMs-desde>70&&(!soou||r>lento*1.6)){soou=true;forca[c]=1;if(!foi[c]){foi[c]=true;diz();if(foi.every(Boolean)){guarda('testou',1);confere()}}}lento+=(r-lento)*.15;
    const W=cv.width=cv.clientWidth,H=cv.height=cv.clientHeight,g=cv.getContext('2d'),L=abertas.length,t=performance.now()/1000;g.font=H*.1+'px Marcador';g.textBaseline='middle';g.lineCap='round';
    for(let i=0;i<L;i++){const y=H*(L-i-.5)/L,x0=H*.16,a=forca[i]*H*.05;forca[i]*=c===i?.99:.93;g.fillStyle='#1b1022';g.fillText(nomes[i],0,y);
      for(const [cor,e] of [['#1b1022',(7-i*.7)+5],[foi[i]?COR[i]:'#cdbf9d',7-i*.7]]){g.strokeStyle=cor;g.lineWidth=e*H/330;g.beginPath();for(let x=x0;x<=W-8;x+=4){const u=(x-x0)/(W-8-x0);g.lineTo(x,y+a*Math.sin(u*Math.PI)*Math.sin(u*Math.PI*(4+i))*Math.cos(t*(40+i*7)))}g.stroke()}}};
  passo()}

addEventListener('keydown',e=>{
  if(telaAtual==='titulo'&&$('jogo').hidden){if(!e.repeat&&!/^(Shift|Control|Alt|Meta|F\d)/.test(e.key||'')){e.preventDefault();comecar()}return}
  if(e.code==='Escape'){if(!$('jogo').hidden){if(!$('fim').hidden)$('fim').hidden=true;else $('voltar').click()}else if(telaAtual!=='inicio')volta();return}
  if(e.target.matches?.('select,input')||!$('jogo').hidden)return;
  const lado={ArrowLeft:-1,ArrowRight:1}[e.code],troca=telaAtual==='carreira'?d=>d?mudaLugar(lugar+d):(telaCarreira(),$('carreira').querySelector('.faixa.on')?.focus()):['lib','treino'].includes(telaAtual)?mexeLivre:null;
  if(troca&&telaAtual!=='treino'&&e.code==='KeyD'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey){const i=($('tol').selectedIndex+1)%DIFS.length;mudaDif(i);dedilha(i+2);troca();return}
  if(troca&&lado){e.preventDefault();troca(lado);return}
  if(telaAtual==='conq'&&/^Arrow/.test(e.code)){e.preventDefault();const n=qual+{ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[e.code];$('conq').querySelectorAll('.patch')[n]?.focus({preventScroll:true});return}
  if(e.code==='ArrowDown'||e.code==='ArrowUp'){ // anda pelos botoes da tela; na carreira, so pelas musicas
    const l=[...$(telaAtual).querySelectorAll({inicio:'#menu button',carreira:'.faixa:not(:disabled):not(.vaga),.cheio',lib:'.livre .faixa',treino:'.livre .faixa',opcoes:'x'}[telaAtual]||'button:not(:disabled)')];if(!l.length)return;e.preventDefault();
    const a=l.indexOf(document.activeElement),i=a<0&&/^(lib|treino)$/.test(telaAtual)?l.findIndex(b=>b.classList.contains('on')):a,d=e.code==='ArrowDown'?1:-1;l[i<0?0:(i+d+l.length)%l.length].focus()}});
// O som so pode ligar depois de uma tecla ou clique; a tela de titulo cuida disso
function comecar(){if(telaAtual!=='titulo')return;audio();ac.resume();acorde();ir('inicio')}
$('titulo').onclick=comecar;
$('opcoes').append(folha('metal',cabecalho('Opções')));$('opcoes').querySelector('.miolo').id='chapa';$('opcoes').addEventListener('input',telaOpcoes);
$('sm').checked=guarda('sm')!=='0';$('sm').onchange=()=>{guarda('sm',$('sm').checked?'1':'0');dedilha(3)};
$('voltar').onclick=()=>{pedido++;if(tocando)parar();cortina(()=>{$('jogo').append($('ajustes'));veioDoJogo=true;ir(origem)})};
let redim;addEventListener('resize',()=>{clearTimeout(redim);redim=setTimeout(()=>{if(['tplacar','conq'].includes(telaAtual)&&$('jogo').hidden)ir(telaAtual)},150)});
document.title=$('titulo').querySelector('h1').textContent=NOME.join(' ');
Cena.comeca($('cena'),NOME).then(ok=>{document.body.classList.toggle('sem3d',!ok);$('cena').classList.add('pronta');assinatura=escrito=caseFeito='';cartazes()});
(SITE?entrar():Promise.resolve()).then(()=>{if(telaAtual==='titulo')ir('titulo')});
