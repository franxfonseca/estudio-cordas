// Fotografa o painel Som das tres partes e confere abrir/fechar, migracao da escuta e fim do treino
import {spawn} from 'node:child_process';import fs from 'node:fs';
const porta=9431,W=process.cwd().replace(/\\/g,'/');
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless','--disable-gpu','--window-size=1400,800','--remote-debugging-port='+porta,`--user-data-dir=${W}/teste/p_${porta}`,'--mute-audio','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','http://localhost:7780'],{windowsHide:true});
const dorme=ms=>new Promise(r=>setTimeout(r,ms));let alvo;
for(let i=0;i<60&&!alvo;i++){await dorme(300);try{alvo=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(a=>a.type==='page'&&a.url.includes('7780'))}catch{}}
const ws=new WebSocket(alvo.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;
const cmd=(method,params={})=>new Promise(r=>{const n=++id,h=m=>{const d=JSON.parse(m.data);if(d.id===n){ws.removeEventListener('message',h);r(d.result)}};ws.addEventListener('message',h);ws.send(JSON.stringify({id:n,method,params}))});
const js=async x=>{const r=await cmd('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:x});return r.exceptionDetails?'ERRO '+JSON.stringify(r.exceptionDetails.exception?.description):r.result.value};
for(let i=0;i<40&&await js("location.pathname===\"/\"&&document.readyState===\"complete\"&&typeof abrir===\"function\"")!==true;i++)await dorme(200);

const fotografa=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/'+n+'.png',Buffer.from(p.data,'base64'))};
console.log(await js(`(async()=>{window.erros=[];onerror=e=>erros.push(e);onunhandledrejection=e=>erros.push(String(e.reason));localStorage.setItem('aj',275);lerAj();
const l=await(await fetch('/api/musicas')).json();await abrir(l[0],'guitar',true);await conectar();await new Promise(r=>setTimeout(r,500));
const o=[...$('sai').options].map(x=>x.text);const r=['saidas '+o.join(' / ')];
const troca=async i=>{$('sai').selectedIndex=i;$('sai').onchange();await new Promise(r=>setTimeout(r,500));return $('sai').selectedOptions[0].text+' aj '+$('aj').value+' sink '+(ac.sinkId?'ok':'padrao')};
r.push(await troca(1));$('aj').value=200;$('aj').oninput();r.push(await troca(0));r.push(await troca(1));r.push('msg '+$('msg').textContent);return r.join('\\n')+'\\n'+JSON.stringify(erros)})()`));
await js('location.reload()');await dorme(1500);
console.log('apos F5:',await js(`(async()=>{const l=await(await fetch('/api/musicas')).json();await abrir(l[0],'guitar',true);await new Promise(r=>setTimeout(r,500));return 'aj '+$('aj').value+' lista '+$('sai').selectedOptions[0].text+' sink '+(ac.sinkId?'ok':'padrao')})()`));
console.log('saida sumiu:',await js(`(async()=>{await usarSaida('naoexiste');return $('msg').textContent+' aj '+$('aj').value})()`));
await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
