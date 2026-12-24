import {spawn} from 'node:child_process';
const [,,W]=process.argv;
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--remote-debugging-port=9377',`--user-data-dir=${W}/teste/edge3`,'--mute-audio','--autoplay-policy=no-user-gesture-required',`file:///${W}/teste/ht/jogar.html`],{windowsHide:true});
const dorme=ms=>new Promise(r=>setTimeout(r,ms));let alvo;
for(let i=0;i<40&&!alvo;i++){await dorme(300);try{alvo=(await(await fetch('http://127.0.0.1:9377/json')).json()).find(a=>a.type==='page'&&a.url.startsWith('file:'))}catch{}}
const ws=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const cmd=(method,params={})=>new Promise(r=>{const n=++id;const h=m=>{const d=JSON.parse(m.data);if(d.id===n){ws.removeEventListener('message',h);r(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:n,method,params}))});
await dorme(500);
const r=await cmd('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{
const d=ms=>new Promise(r=>setTimeout(r,ms));await alternar();
const an=ac.createAnalyser();gb.connect(an);await d(3000);const v=new Float32Array(2048);an.getFloatTimeDomainData(v);
const t=agora();$('vb').value=0;volumes();const mudo=gb.gain.value;$('pos').value=30;$('pos').oninput();await d(1000);const t2=agora();
$('play').click();const p1=agora();await d(500);
return {t,sinal:Math.max(...v),mudo,depoisDeIrPara30:t2,pausou:agora()===p1&&!tocando,dur,fps:null}})()`});
console.log(JSON.stringify(r.result?.value??r));await cmd('Browser.close').catch(()=>{});e.kill();process.exit();
