import {spawn} from 'node:child_process';import fs from 'node:fs';
const porta=({cheio:9722,movimento:9723}[process.argv[2]]||9721)+(+process.argv[4]||0),W=process.cwd().replace(/\\/g,'/');
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--enable-unsafe-swiftshader','--use-angle=swiftshader','--window-size=1920,1080','--remote-debugging-port='+porta,`--user-data-dir=${W}/teste/p_${porta}`,'--mute-audio','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','http://localhost:7780/'+(process.argv[2]==='nome'?'?nome='+process.argv[3]:'')],{windowsHide:true});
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
   const a=await roda(60),b=await roda(90,()=>{tolMax=200}),c=await roda(90,()=>{pulou=true});window.guardaL=CARREIRA[0].musicas.splice(1);const d=await roda(88);return [a,b,c,d].join('\\n')+' carreira '+guarda('carreira')})()`));await dorme(1200);await foto('t_fim');
  console.log('libera:',await js("aberto('guitar',1)+' baixo '+aberto('bass',1)"));
  await tecla('Escape');await tecla('Escape');await dorme(1600);await foto('t2_volta');await dorme(3200);console.log('esc volta para',await js("telaAtual+' '+$('jogo').hidden+' lugar '+lugar"));await foto('t2_liberado');await js("CARREIRA[0].musicas.push(...guardaL)");
  await js("jogar(musicas[0],'bass')");await dorme(4000);console.log('fps na pista:',await js("new Promise(r=>{let n=0,t=performance.now(),q=()=>{n++;performance.now()-t<2000?requestAnimationFrame(q):r(Math.round(n/2))};q()})"));await js("$('bajustes').click()");await dorme(300);console.log('ajustes no jogo:',await js("$('ajustes').parentNode.id+' '+$('ajustes').hidden+' cortina ['+$('cortina').className+']'"));await foto('t2_jogo');}
const so=/^\d+x\d+$/.test(process.argv[3]||'')&&process.argv[3].split('x').map(Number); // um tamanho por processo: movimento 1366x768 30
if(caso==='movimento'){ // congela as animacoes no meio para conferir as passagens
  await tecla('Enter');await dorme(2500);if(!so){await js("ir('carreira')");await dorme(350);await foto('m_1');await dorme(300);await foto('m_2');await dorme(2000);
  await js("$('cortina').className='fecha';$('cortina').lastChild.replaceChildren(cria('b','','Do I Wanna Know'),cria('span','','Garagem'));document.getAnimations().filter(a=>$('cortina').contains(a.effect.target)).forEach(a=>{a.pause();a.currentTime=190})");await dorme(300);await foto('m_3');
  await js("document.getAnimations().filter(a=>$('cortina').contains(a.effect.target)).forEach(a=>a.finish())");await dorme(300);await foto('m_4');await js("$('cortina').className=''");}
  // tamanho de outras telas
  for(const [w,h] of so?[so]:[[1920,1080],[1280,640],[1366,768]]){await cmd('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false});for(const t of ['tplacar','carreira','stats','opcoes']){await js(`ir('${t}')`);await dorme(2100);if(h===1080||t==='tplacar'||h===640)await foto('m_'+h+t);const r=await js(`[...document.querySelectorAll('#${t} .miolo')].map(x=>x.scrollWidth>x.clientWidth+1?'LARGO':x.scrollHeight>x.clientHeight+1?'rola':'ok').join()`);console.log(w,h,t,r)}}}
console.log('erros',await js("JSON.stringify(er)"));await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
