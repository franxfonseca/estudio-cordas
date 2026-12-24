// Toca a musica usando o proprio instrumento separado como se fosse a pedaleira. args: nome porta modo entrada inicio seg atraso [foto]
import {spawn} from 'node:child_process';import fs from 'node:fs';
const [,,nome,porta,modo,entrada,ini,seg,atraso,foto]=process.argv,W=process.cwd().replace(/\\/g,'/');
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--window-size=1400,800','--remote-debugging-port='+porta,`--user-data-dir=${W}/teste/p_${porta}`,'--mute-audio','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','http://localhost:7780'],{windowsHide:true});
const dorme=ms=>new Promise(r=>setTimeout(r,ms));let alvo;
for(let i=0;i<60&&!alvo;i++){await dorme(300);try{alvo=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(a=>a.type==='page'&&a.url.includes('7780'))}catch{}}
const ws=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;
const cmd=(method,params={})=>new Promise(r=>{const n=++id,h=m=>{const d=JSON.parse(m.data);if(d.id===n){ws.removeEventListener('message',h);r(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:n,method,params}))});
const js=async x=>{const r=await cmd('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:x});return r.exceptionDetails?'ERRO '+JSON.stringify(r.exceptionDetails.exception?.description):r.result.value};
for(let i=0;i<40&&await js("location.pathname===\"/\"&&document.readyState===\"complete\"&&typeof abrir===\"function\"")!==true;i++)await dorme(200);
await js(`(async()=>{const l=await(await fetch('/api/musicas')).json();await abrir(l[0],'guitar')})()`);
for(const [n,ms,d] of [['aperta',25,0],['zoom',80,0],['fogo',150,0],['fim',260,0],['errou',null,.2]]){
  const r=await js(`(()=>{const G=grupos.find(x=>x.t>30);performance.now=()=>1e6;zerar(0);${ms===null?'':`G.r='ok';G.fx=1e6-(${ms});`}base=G.t+${ms===null?d:ms/1000};return 'nota em '+G.t})()`);
  await dorme(300);const p=await cmd('Page.captureScreenshot',{clip:{x:0,y:200,width:900,height:420,scale:.6}});fs.writeFileSync('teste/fx_'+n+'.png',Buffer.from(p.data,'base64'));console.log(n,r)}
await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
