// Folha de contato das cenas do palco. node teste/cenas.mjs lugar [animos] [cenas] [arquivo js]   ex: node teste/cenas.mjs 0 normal,festa 1,2
import {spawn} from 'node:child_process';import fs from 'node:fs';
const [,,k='0',an='normal',so='',js2='palco.js']=process.argv,porta=9800+(+k)*10+Math.floor(Math.random()*9),W=process.cwd().replace(/\\/g,'/');
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--window-size=1920,1080','--remote-debugging-port='+porta,`--user-data-dir=${W}/teste/p_${porta}`,`http://localhost:7780/cenas.html?folha=1`],{windowsHide:true});
setTimeout(()=>{console.log('PASSOU DO TEMPO');e.kill();process.exit(1)},75000).unref();
const dorme=ms=>new Promise(r=>setTimeout(r,ms));let alvo;for(let i=0;i<60&&!alvo;i++){await dorme(250);try{alvo=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(a=>a.type==='page'&&a.url.includes('7780'))}catch{}}
const ws=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;
const cmd=(method,params={})=>new Promise(r=>{const n=++id,h=m=>{const d=JSON.parse(m.data);if(d.id===n){ws.removeEventListener('message',h);r(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:n,method,params}))});
const js=async x=>{const r=await cmd('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:x});return r.exceptionDetails?'ERRO '+JSON.stringify(r.exceptionDetails.exception?.description):r.result.value};
for(let i=0;i<40&&await js("document.readyState==='complete'&&typeof folha==='function'")!==true;i++)await dorme(150);
await js(`(async()=>{for(const f of ['Pincel','Marcador','Mao'])await document.fonts.load('40px '+f);if('${js2}'!=='palco.js')await new Promise(r=>{const s=document.createElement('script');s.src='/${js2}';s.onload=r;document.body.append(s)})})()`);
const r=await js(`folha(${k},${JSON.stringify(an.split(','))}${so?`,[${so}]`:''})`);console.log(k,r);
if(Array.isArray(r)){const p=await cmd('Page.captureScreenshot',{captureBeyondViewport:true,clip:{x:0,y:0,width:1896,height:r[0],scale:1}});fs.writeFileSync(`teste/v_cenas${k}${so?'_'+so.replace(/,/g,''):''}.png`,Buffer.from(p.data,'base64'))}
await cmd('Browser.close').catch(()=>{});await dorme(300);e.kill();try{fs.rmSync(`teste/p_${porta}`,{recursive:true,force:true,maxRetries:3})}catch{}process.exit();
