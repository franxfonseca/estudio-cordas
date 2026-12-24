// Fotografa o painel Som das tres partes e confere abrir/fechar, migracao da escuta e fim do treino
import {spawn} from 'node:child_process';import fs from 'node:fs';
const porta=9721,W=process.cwd().replace(/\\/g,'/');
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--window-size=1920,1080','--remote-debugging-port='+porta,`--user-data-dir=${W}/teste/p_${porta}`,'--mute-audio','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','http://localhost:7780'],{windowsHide:true});
const dorme=ms=>new Promise(r=>setTimeout(r,ms));let alvo;
for(let i=0;i<60&&!alvo;i++){await dorme(300);try{alvo=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(a=>a.type==='page'&&a.url.includes('7780'))}catch{}}
const ws=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;
const cmd=(method,params={})=>new Promise(r=>{const n=++id,h=m=>{const d=JSON.parse(m.data);if(d.id===n){ws.removeEventListener('message',h);r(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:n,method,params}))});
const js=async x=>{const r=await cmd('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:x});return r.exceptionDetails?'ERRO '+JSON.stringify(r.exceptionDetails.exception?.description):r.result.value};
for(let i=0;i<40&&await js("location.pathname===\"/\"&&document.readyState===\"complete\"&&typeof abrir===\"function\"")!==true;i++)await dorme(200);

const fotografa=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/'+n+'.png',Buffer.from(p.data,'base64'))};
const foto=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/v_'+n+'.png',Buffer.from(p.data,'base64'))};
// Fotografa menu, carreira, placar, estatisticas, opcoes e fim, vazias e com partidas simuladas
await js("window.er=[];onerror=e=>er.push(e);onunhandledrejection=e=>er.push(String(e.reason))");await dorme(900);await foto('t_menu');
for(const t of ['carreira','stats','tplacar','opcoes','lib']){await js(`ir('${t}')`);await dorme(500);await foto('t0_'+t)}
console.log('fim:',await js(`(async()=>{await ir('carreira');jogar(musicas[0],'guitar');for(let i=0;i<60&&$('play').disabled;i++)await new Promise(r=>setTimeout(r,100));ligarEntrada(ac.createGain());
 const roda=async(q,extra)=>{zerar(0,true);extra?.();grupos.forEach((x,i)=>{x.r=(i*7919%100)<q-(x.notas[0].c===2?25:0)?'ok':'x';x.dt=.02});resultado();return $('fim').innerText.replace(/\\n+/g,' | ')};
 const a=await roda(60),b=await roda(90,()=>{tolMax=200}),c=await roda(90,()=>{pulou=true}),d=await roda(88);return [a,b,c,d].join('\\n')+' carreira '+guarda('carreira')})()`));await dorme(400);await foto('t_fim');
await js("document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',bubbles:true}));document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',bubbles:true}))");await dorme(500);console.log('esc volta para',await js("telaAtual+' '+$('jogo').hidden"));await foto('t1_carreira');
for(const t of ['stats','tplacar']){await js(`ir('${t}')`);await dorme(500);await foto('t1_'+t)}
console.log('libera:',await js(`(()=>{const a=CARREIRA[0].musicas,s=[...a];a.length=1;const r=aberto('guitar',1)+' baixo '+aberto('bass',1);telaAtual='carreira';ir('carreira');window.volta=()=>a.push(...s.slice(1));return r})()`));await dorme(400);await foto('t2_carreira');await js('volta()');
await js("ir('inicio')");await dorme(300);await js("$('menu').children[2].focus()");await dorme(120);await foto('t1_menu');
await cmd('Emulation.setDeviceMetricsOverride',{width:1280,height:640,deviceScaleFactor:1,mobile:false});await dorme(300);await foto('t3_menu');await js("ir('opcoes')");await dorme(300);await foto('t3_opcoes');
await js("jogar(musicas[0],'bass')");await dorme(1500);await js("$('bajustes').click()");await dorme(200);console.log('ajustes no jogo:',await js("$('ajustes').parentNode.id+' '+$('ajustes').hidden"));
console.log('erros',await js("JSON.stringify(er)"));await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
