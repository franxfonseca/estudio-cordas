// Fotografa o painel Som das tres partes e confere abrir/fechar, migracao da escuta e fim do treino
import {spawn} from 'node:child_process';import fs from 'node:fs';
const porta=9461,W=process.cwd().replace(/\\/g,'/');
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--window-size=1920,1080','--remote-debugging-port='+porta,`--user-data-dir=${W}/teste/p_${porta}`,'--mute-audio','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','http://localhost:7780'],{windowsHide:true});
const dorme=ms=>new Promise(r=>setTimeout(r,ms));let alvo;
for(let i=0;i<60&&!alvo;i++){await dorme(300);try{alvo=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(a=>a.type==='page'&&a.url.includes('7780'))}catch{}}
const ws=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;
const cmd=(method,params={})=>new Promise(r=>{const n=++id,h=m=>{const d=JSON.parse(m.data);if(d.id===n){ws.removeEventListener('message',h);r(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:n,method,params}))});
const js=async x=>{const r=await cmd('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:x});return r.exceptionDetails?'ERRO '+JSON.stringify(r.exceptionDetails.exception?.description):r.result.value};
for(let i=0;i<40&&await js("location.pathname===\"/\"&&document.readyState===\"complete\"&&typeof abrir===\"function\"")!==true;i++)await dorme(200);

const fotografa=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/'+n+'.png',Buffer.from(p.data,'base64'))};
console.log(await js(`(async()=>{window.erros=[];onerror=e=>erros.push(e);${process.env.CENA?`{const o=Palco;window.Palco={...o,monta:(c,k,i,t)=>o.monta(c,${process.env.CENA},t)}}`:''}window.t0=performance.now();localStorage.removeItem('pts:do-i-wanna-know:guitar');const l=await(await fetch('/api/musicas')).json();await abrir(l.find(m=>m.pasta==='do-i-wanna-know'),'guitar',true);const aberto=performance.now()-t0;ligarEntrada(ac.createGain());
const m=[0,4,5,9,10,14,15,40].map(multi).join();
grupos.forEach((x,i)=>{x.r=i===7?'x':'ok';x.dt=0});const c=conta();
zerar(0,true);grupos.slice(0,6).forEach(x=>x.r='ok');placar();const a=$('placar').innerText.split('\\n')[0];grupos[6].r='x';placar();const b=$('placar').innerText.split('\\n')[0];
const mede=async()=>{zerar(0,true);base=60;await alternar();let q=[],u=performance.now();const t0=u;await new Promise(r=>{const f=()=>{const w=performance.now();q.push(w-u);u=w;w-t0<5000?requestAnimationFrame(f):r()};requestAnimationFrame(f)});parar();q.sort((a,b)=>a-b);return (q.length/5).toFixed(0)+' fps, 99% abaixo de '+q[Math.floor(q.length*.99)].toFixed(0)+' ms, pior '+q.at(-1).toFixed(0)};
const guardada=banda,semB=async()=>{banda=null;$('palco').hidden=true;const r=await mede();banda=guardada;$('palco').hidden=!banda;return r};const med=['sem banda: '+await semB(),'com banda: '+await mede(),'sem banda: '+await semB(),'com banda: '+await mede()].join(' | ');
grupos.forEach((x,i)=>{x.r=i%6?'ok':'x';x.dt=0});placar();resultado();
return 'abriu em '+Math.round(aberto)+' ms | multi '+m+' | apos 6: '+a+' apos erro: '+b+' | '+med+' | '+JSON.stringify(erros)})()`));
const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/v_1080.png',Buffer.from(p.data,'base64'));
await js("$('voltar').click()");await dorme(500);console.log(await js("$('lista').innerText.replace(/\\n+/g,' | ')"));
await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
