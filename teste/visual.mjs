// Fotografa o painel Som das tres partes e confere abrir/fechar, migracao da escuta e fim do treino
import {spawn} from 'node:child_process';import fs from 'node:fs';
const porta=9431,W=process.cwd().replace(/\\/g,'/');
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--window-size=1920,1080','--remote-debugging-port='+porta,`--user-data-dir=${W}/teste/p_${porta}`,'--mute-audio','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','http://localhost:7780'],{windowsHide:true});
const dorme=ms=>new Promise(r=>setTimeout(r,ms));let alvo;
for(let i=0;i<60&&!alvo;i++){await dorme(300);try{alvo=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(a=>a.type==='page'&&a.url.includes('7780'))}catch{}}
const ws=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;
const cmd=(method,params={})=>new Promise(r=>{const n=++id,h=m=>{const d=JSON.parse(m.data);if(d.id===n){ws.removeEventListener('message',h);r(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:n,method,params}))});
const js=async x=>{const r=await cmd('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:x});return r.exceptionDetails?'ERRO '+JSON.stringify(r.exceptionDetails.exception?.description):r.result.value};
for(let i=0;i<40&&await js("location.pathname===\"/\"&&document.readyState===\"complete\"&&typeof abrir===\"function\"")!==true;i++)await dorme(200);

const fotografa=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/'+n+'.png',Buffer.from(p.data,'base64'))};
const foto=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/v_'+n+'.png',Buffer.from(p.data,'base64'))};
for(const [n,parte,visao,tt,prep] of (process.env.CASOS?JSON.parse(process.env.CASOS):[['braco','guitar','braco',20.5,''],['presa','guitar','braco',0,'long'],['tab','guitar','tab',0,'long'],['baixo','bass','braco',0,'long']])){
 const r=await js(`(async()=>{window.erros??=[];onerror=e=>erros.push(e);const l=await(await fetch('/api/musicas')).json();await abrir(l[0],'${parte}',true);$('aj').value=0;$('visao').value='${visao}';anT=null;$('placar').hidden=false;performance.now=()=>1e6;
 let T=${tt};if('${prep}'){const G=grupos.find(x=>x.t>20&&x.fim-x.t>1.2);T=G.t+.45;grupos.forEach(x=>{if(x.t<G.t)x.r=x.t<12?'x':'ok'});G.r='ok';G.fx=1e6-430;G.viva='${prep}'==='long'?1e6:0;placar()}base=T;return erros.join()+' '+$('placar').innerText.replace(/\\n+/g,' | ')})()`);
 await dorme(350);await foto(n);console.log(n,r)}
await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
