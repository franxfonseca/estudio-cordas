import {spawn} from 'node:child_process';import fs from 'node:fs';
const porta=({cheio:9722,movimento:9723}[process.argv[2]]||9721)+(+process.argv[4]||0),W=process.cwd().replace(/\\/g,'/');
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--enable-unsafe-swiftshader','--use-angle=swiftshader','--window-size=1920,1080','--remote-debugging-port='+porta,`--user-data-dir=${W}/teste/p_${porta}`,'--mute-audio','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','http://localhost:7780/'+(process.argv[2]==='nome'?'?nome='+process.argv[3]:'')],{windowsHide:true});
setTimeout(()=>{console.log('PASSOU DO TEMPO');e.kill();process.exit(1)},75000).unref();
const dorme=ms=>new Promise(r=>setTimeout(r,ms));let alvo;
for(let i=0;i<60&&!alvo;i++){await dorme(300);try{alvo=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(a=>a.type==='page'&&a.url.includes('7780'))}catch{}}
const ws=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;
const cmd=(method,params={})=>new Promise(r=>{const n=++id,h=m=>{const d=JSON.parse(m.data);if(d.id===n){ws.removeEventListener('message',h);r(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:n,method,params}))});
const js=async x=>{const r=await cmd('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:x});return r.exceptionDetails?'ERRO '+JSON.stringify(r.exceptionDetails.exception?.description):r.result.value};
for(let i=0;i<40&&await js("location.pathname===\"/\"&&document.readyState===\"complete\"&&typeof abrir===\"function\"&&typeof telaAtual===\"string\"")!==true;i++)await dorme(200);

const fotografa=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/'+n+'.png',Buffer.from(p.data,'base64'))};
const foto=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/v_'+n+'.png',Buffer.from(p.data,'base64'))};
// Percorre o jogo pelos menus, como o jogador. node teste/telas.mjs vazio | cheio | movimento
const caso=process.argv[2]||'vazio',tecla=c=>js(`(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{code:'${c}',key:'${c}',bubbles:true,cancelable:true}))`);
await js("window.er=[];onerror=e=>er.push(e);onunhandledrejection=e=>er.push(String(e.reason))");await js("(async()=>{for(let i=0;i<80&&!$('cena').classList.contains('pronta');i++)await new Promise(r=>setTimeout(r,100))})()");await dorme(1500);
console.log(caso,'3d:',await js("!document.body.classList.contains('sem3d')+' '+telaAtual"));
const PARTIDAS=`(()=>{const h=[],c=(a)=>Object.fromEntries([.95,.9,a,.82,.7,.6].map((v,i)=>[i,[Math.round(60*v),60]]));[[58,20200],[85,41100],[88,48400]].forEach(([pct,pts],i)=>h.push({d:Date.now()-i*864e5,m:'do-i-wanna-know',p:'guitar',i:'guitar',pts,pct,maior:15+i*20,ok:Math.round(349*pct/100),tot:349,dt:22,s:266,c:c(.5+i*.1)}));guarda('hist',JSON.stringify(h));guarda('carreira',JSON.stringify({guitar:{'do-i-wanna-know':{pct:88,pts:48400}},bass:{}}));guarda('pts:do-i-wanna-know:guitar',48400);guarda('rec:do-i-wanna-know:guitar',88)})()`;
if(caso==='nome'){await foto('nome_'+process.argv[3].replace(/\W/g,''));console.log('titulo:',await js('document.title'));console.log('fontes:',await js("[...document.fonts].map(f=>f.family+' '+f.status).join()+' | '+performance.getEntriesByType('resource').filter(r=>r.name.includes('woff')).map(r=>r.name.split('/').pop()+' '+Math.round(r.startTime)+'+'+Math.round(r.duration)+'ms '+r.responseStatus).join()"))} // outro nome no logo: nome NO+PLASTIC 60
if(caso==='encore'){ // 4 em qualquer ordem, depois a 5a, depois o proximo lugar. As outras musicas sao copias de mentira
  console.log(await js(`(async()=>{await carrega();const m0=musicas[0],D0=m0.pasta;for(const x of ['a','b','c','d']){musicas.push({...m0,pasta:x,nome:'Teste '+x.toUpperCase()});infos[x]=infos[D0]}
   const L=CARREIRA[0].musicas,st=()=>'encore '+encore('guitar',0)+' bar '+aberto('guitar',1)+' tocar livre '+musicas.filter(liberada).length,poe=(...m)=>guarda('carreira',JSON.stringify({guitar:Object.fromEntries(m.map(x=>[x,{pct:80,pts:1}])),bass:{}}));
   const joga=()=>{zerar(0,true);grupos.forEach((x,i)=>{x.r=i%10?'ok':'x';x.dt=.01});resultado();return $('fim').innerText.replace(/\\n+/g,' | ').slice(0,110)},s=[];
   L.splice(0,5,'a',D0,'b','c','d');s.push('nada: '+st());poe('a','c');s.push('2: '+st());poe('b','c','a');s.push('3: '+st());
   jogar(m0,'guitar');for(let i=0;i<100&&($('play').disabled||$('jogo').hidden);i++)await new Promise(r=>setTimeout(r,100));ligarEntrada(ac.createGain());
   poe('b','c');s.push('3a: '+joga());poe('b','c','a');s.push('4a: '+joga()+' >> '+st());
   window.volta5=()=>{$('fim').hidden=true;L.splice(0,5,'a','b','c','d',D0);poe('a','b','c','d');return joga()+' >> '+st()};return s.join('\\n')})()`));
  await foto('enc_fim');await js("$('voltar').click()");await dorme(4200);await foto('enc_aberto');console.log('escolhida:',await js("$('carreira').querySelector('.faixa.on').innerText"));
  await js("guarda('carreira','');telaCarreira()");await dorme(500);await foto('enc_fechado');console.log('5a:',await js('volta5()'))}
if(caso==='corda'){console.log(await js(`(async()=>{await carrega();await abrir(musicas[0],'guitar',true);vel=1;const g={fx:1000,viva:1000},f=(n,t,ms)=>forcaCorda(n,t,ms).toFixed(2),c={t:10,d:10.2,g},l={t:10,d:12,g};
   const curta=[0,60,90,120,150,180,300,500].map(x=>x+':'+f(c,10+x/1000,1000+x)),solta=[0,100,230,290,350].map(x=>x+':'+f(l,10+x/1000,1000+x)),fim=[1000,1880,1940,2000,2100].map(x=>{g.viva=1000+x;return x+':'+f(l,10+x/1000,1000+x)});
   return ['curta '+curta,'longa solta '+solta,'longa ate o fim '+fim].join('\\n')})()`));
  for(const ms of [50,130,165]){await js(`(()=>{const G=grupos.find(x=>x.t>30&&x.notas.every(n=>n.d-n.t<.3));performance.now=()=>1e6;zerar(0);G.r='ok';G.fx=G.viva=1e6-${ms};base=G.t+${ms}/1000})()`);await dorme(300);await foto('corda'+ms)}}
if(caso==='camarim'){ // cenario: fotos de cada camera e se o desenho fica parado. camarim titulo,inicio 90
  const quadroCena=async()=>{const p=await cmd('Page.captureScreenshot');return p.data};
  console.log('montagem',await js("Math.round(performance.getEntriesByName('monta')[0].duration)+' ms'"));for(const t of process.argv[3].split(',')){if(t!=='titulo')await js(`ir('${t}')`);await dorme(3400);await js("$('start').style.animation='none'");await dorme(200);await foto('cam_'+t);const a=await js('Cena.quadros()');await dorme(1200);console.log(t,'desenhos em 1,2 s parado:',await js('Cena.quadros()')-a)}
  if(process.argv[3]==='opcoes'){await js("for(const x of document.querySelectorAll('.tela,#dicas'))x.style.visibility='hidden';ir('stats')");await dorme(3000);await js("for(const x of document.querySelectorAll('.tela,#dicas'))x.style.visibility='hidden'");await foto('cam_limpo')}}
if(caso==='mira'){ // menu: para onde a camera aponta em cada opcao, e a ida ate o lugar. mira 0,1,2 210
  await tecla('Enter');await dorme(2500);for(const i of process.argv[3].split(',')){await js(`$('menu').children[${i}].focus()`);for(let k=0,a=-1;k<30;k++){await dorme(400);const b=await js('Cena.quadros()');if(a===b)break;a=b}await foto('mira'+i);console.log(i,await js("$('diz').textContent"))}
  await js("$('menu').children["+process.argv[3].split(',').at(-1)+"].click()");await dorme(500);await foto('mira_ida'+process.argv[3].at(-1));await dorme(3000);console.log('chegou',await js('telaAtual'))}
if(caso==='tsom'){ // teste de som com um tom em cada corda solta
  await tecla('Enter');await dorme(2500);await js("$('menu').children[5].focus()");await dorme(3500);await foto('tsom_menu');await js("$('menu').children[5].click()");await dorme(3500);
  console.log(await js("$('tsom').innerText.replace(/\\n+/g,' | ')"));
  for(const [i,cordas] of [['guitar',6],['bass',4]]){await js(`inst='${i}';telaTeste()`);await dorme(1200);
    await js("window.osc=ac.createOscillator();osc.type='sawtooth';window.vol=ac.createGain();vol.gain.value=.12;osc.connect(vol);osc.start();ligarEntrada(vol)");const l=[];
    for(let c=0;c<cordas;c++){await js(`osc.frequency.value=440*2**((SOLTAS[inst][${c}]-69)/12)`);await dorme(900);l.push(await js("$('tsom').querySelector('.ouve b').textContent"));if(c===2&&i==='guitar')await foto('tsom_meio')}
    console.log(i,l.join(' '),'|',await js("$('tsom').querySelector('.miolo p').textContent"));await foto('tsom_'+i)}
  await js("fluxo.getTracks().forEach(t=>t.stop())");await dorme(500);console.log('desligado:',await js("$('tsom').querySelector('.miolo p').textContent+' botao '+!$('tsom').querySelector('.cheio').hidden"));await js("ir('stats')");await dorme(3000);await foto('tsom_stats')}
if(caso==='quadro'){ // quadro negro: vazio, de longe, com partidas e a troca para baixo
  await tecla('Enter');await dorme(2500);await js("$('menu').children[3].focus()");await dorme(4500);await foto('quadro_longe');await js("ir('stats')");await dorme(4000);await foto('quadro_vazio');
  await js(PARTIDAS);await js("telaStats()");await dorme(1500);await foto('quadro_cheio');const r=await js("(()=>{const b=$('stats').querySelectorAll('.nogiz')[1].getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]})()");
  for(const type of ['mousePressed','mouseReleased'])await cmd('Input.dispatchMouseEvent',{type,x:r[0],y:r[1],button:'left',clickCount:1});await dorme(1200);console.log('clique no Baixo:',await js('inst'),'|',await js("$('stats').textContent"));await foto('quadro_baixo')}
if(caso==='nivel'){ // estrelas, niveis, Recomecar (botao e tecla R) e a passagem em qualquer nivel
  console.log('estrelas',await js("[0,1,49,50,69,70,84,85,94,95,100].map(p=>p+':'+nEst(p)).join()"));await foto('nivel_titulo');await tecla('Enter');await dorme(2200);await foto('nivel_inicio');
  await js("ir('carreira')");await dorme(2500);const n=[];for(let i=0;i<3;i++){n.push(await js("$('tol').value+' '+tol()+' '+$('carreira').querySelector('.dif .on').textContent"));await tecla('KeyD')}console.log('niveis',n.join(' | '),'volta em',await js("guarda('dif')"));await foto('nivel_carreira');
  await js("mudaDif(0);jogar(musicas[0],'guitar')");for(let i=0;i<60&&await js("$('play').disabled||$('jogo').hidden||!!$('cortina').className");i++)await dorme(150);
  await js('ligarEntrada(ac.createGain())');console.log('pontos',await js("[0,1,2].map(d=>{mudaDif(d);zerar(0,true);grupos.forEach(x=>x.r='ok');return conta().pts}).join()"));await js("mudaDif(0);zerar(0,true);$('pos').value=60;$('pos').oninput();grupos[0].r='ok'");console.log('pulou',await js("pulou+' '+base"));await foto('nivel_jogo');
  await js("$('recomeca').click()");await dorme(700);console.log('botao: ',await js("[pulou,tocando,agora()<2,grupos.filter(x=>x.r==='ok').length].join()"));
  await js("$('pos').value=90;$('pos').oninput()");await tecla('KeyR');await dorme(700);console.log('tecla R:',await js("[pulou,tocando,agora()<2,fontes.length].join()"));
  await js("mudaDif(2)");await dorme(200);await js("parar();grupos.forEach((x,i)=>{x.r=i%4?'ok':'x';x.dt=.01});base=dur;acabou()");await dorme(500);console.log('fim',await js("$('fim').innerText.replace(/\\n+/g,' | ')+' >> '+guarda('carreira')"));await foto('nivel_fim');
  await js("[...$('fim').querySelectorAll('button')].find(b=>b.textContent==='Tocar de novo').click()");await dorme(600);console.log('de novo',await js("[$('fim').hidden,tocando,agora()<2,conta().f.length].join()"));await js("parar();ir('opcoes')");await dorme(2500);await foto('nivel_opcoes');await js("ir('tplacar')");await dorme(2500);await foto('nivel_placar')}
if(caso==='lugares'){await js("for(const l of CARREIRA)l.musicas=[];ir('carreira')");await dorme(1500);for(const k of process.argv[3].split(',')){await js(`mudaLugar(${k})`);await dorme(2300);await foto('lugar'+k);console.log(k,await js("CARREIRA[lugar].nome+' de '+CARREIRA.length"))}} // cartazes abertos: lugares 0,2,7 10
if(caso==='vazio'){
  await foto('t0_titulo');await tecla('Enter');await dorme(2600);await foto('t0_inicio');console.log('foco:',await js("document.activeElement.textContent"));
  for(const t of process.argv[3]?.split(',')||['carreira','stats','tplacar','opcoes','lib']){await js(`ir('${t}')`);await dorme(2600);await foto('t0_'+t)}
  await js("ir('carreira')");await dorme(1500);await tecla('ArrowRight');await dorme(2200);await foto('t0_trancado');console.log('lugar',await js("lugar+' '+CARREIRA[lugar].nome"));}
if(caso==='cheio'){
  await js(PARTIDAS);await tecla('Enter');await dorme(2000);await tecla('ArrowDown');await tecla('ArrowDown');console.log('seta:',await js("document.activeElement.textContent"));
  for(const t of ['stats','tplacar','carreira']){await js(`ir('${t}')`);await dorme(2600);await foto('t1_'+t)}
  await js("localStorage.removeItem('carreira');localStorage.removeItem('hist');ir('inicio')");await dorme(600);await js("ir('carreira')");await dorme(600);
  console.log('fim:',await js(`(async()=>{jogar(musicas[0],'guitar');for(let i=0;i<100&&($('play').disabled||$('jogo').hidden);i++)await new Promise(r=>setTimeout(r,100));ligarEntrada(ac.createGain());
   const roda=async(q,extra)=>{zerar(0,true);extra?.();grupos.forEach((x,i)=>{x.r=(i*7919%100)<q-(x.notas[0].c===2?25:0)?'ok':'x';x.dt=.02});resultado();return $('fim').innerText.replace(/\\n+/g,' | ')};
   const a=await roda(60),b=await roda(90,()=>{tolMax=250}),c=await roda(90,()=>{pulou=true});guarda('carreira','');window.guardaL=CARREIRA[0].musicas.splice(1);const d=await roda(88);return [a,b,c,d].join('\\n')+' carreira '+guarda('carreira')})()`));await dorme(1200);await foto('t_fim');
  console.log('libera:',await js("aberto('guitar',1)+' baixo '+aberto('bass',1)"));
  await tecla('Escape');await tecla('Escape');await dorme(1600);await foto('t2_volta');await dorme(3200);console.log('esc volta para',await js("telaAtual+' '+$('jogo').hidden+' lugar '+lugar"));await foto('t2_liberado');await js("CARREIRA[0].musicas.push(...guardaL)");
  await js("jogar(musicas[0],'bass')");await dorme(4000);console.log('fps na pista:',await js("new Promise(r=>{let n=0,t=performance.now(),q=()=>{n++;performance.now()-t<2000?requestAnimationFrame(q):r(Math.round(n/2))};q()})"));await js("$('bajustes').click()");await dorme(300);console.log('ajustes no jogo:',await js("$('ajustes').parentNode.id+' '+$('ajustes').hidden+' cortina ['+$('cortina').className+']'"));await foto('t2_jogo');}
const so=/^\d+x\d+$/.test(process.argv[3]||'')&&process.argv[3].split('x').map(Number); // um tamanho por processo: movimento 1366x768 30
if(caso==='movimento'){ // congela as animacoes no meio para conferir as passagens
  await tecla('Enter');await dorme(2500);if(!so){await js("ir('carreira')");await dorme(350);await foto('m_1');await dorme(300);await foto('m_2');await dorme(2000);
  await js("$('cortina').className='fecha';$('cortina').lastChild.replaceChildren(cria('b','','Do I Wanna Know'),cria('span','','Garagem'));document.getAnimations().filter(a=>$('cortina').contains(a.effect.target)).forEach(a=>{a.pause();a.currentTime=190})");await dorme(300);await foto('m_3');
  await js("document.getAnimations().filter(a=>$('cortina').contains(a.effect.target)).forEach(a=>a.finish())");await dorme(300);await foto('m_4');await js("$('cortina').className=''");}
  // tamanho de outras telas
  for(const [w,h] of so?[so]:[[1920,1080],[1280,640],[1366,768]]){await cmd('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false});for(const t of ['tplacar','carreira','stats','opcoes']){await js(`ir('${t}')`);await dorme(2100);if(h===1080||t==='tplacar'||t==='stats'||h===640)await foto('m_'+h+t);const r=await js(`[...document.querySelectorAll('#${t} .miolo')].map(x=>x.scrollWidth>x.clientWidth+1?'LARGO':x.scrollHeight>x.clientHeight+1?'rola':'ok').join()`);console.log(w,h,t,t!=='stats'?r:await js("(()=>{const c=Cena.cantosQuadro();return c[0]>=0&&c[1]>=0&&c[2]<=innerWidth&&c[3]<=innerHeight?'quadro cabe '+c.map(Math.round):'QUADRO CORTADO '+c.map(Math.round)})()"))}}}
console.log('erros',await js("JSON.stringify(er)"));await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
