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
const prep=await js(`(async()=>{const l=await(await fetch('/api/musicas')).json();vel=${process.env.VEL||1};await abrir(l[0],'${modo}');
 if('${entrada}'==='mic'){await conectar();return $('ent').options.length+' entradas, msg='+$('msg').textContent}
 const b=await ac.decodeAudioData(await(await fetch(vel===1?'/musicas/'+l[0].pasta+'/${entrada}.mp3':'/api/som?pasta='+l[0].pasta+'&nome=${entrada}&v='+Math.round(vel*100))).arrayBuffer());
 window.no=ac.createGain();ligarEntrada(no);base=${ini};$('lat').value=0;$('tol').value=${process.env.TOL||250};$('aj').value=${process.env.AJ||0};await alternar();
 const s=ac.createBufferSource();s.buffer=b;s.connect(no);s.start(inicio+${atraso},base/vel);return 'ok'})()`);
await dorme(seg*1000);
if(foto){const p=await cmd('Page.captureScreenshot');fs.writeFileSync(`teste/${foto}.png`,Buffer.from(p.data,'base64'))}
console.log(nome.padEnd(34),prep,await js(`(()=>{const c=conta();const r=c.pct+'% ('+c.ok.length+'/'+c.f.length+') dt mediano '+Math.round(med(c.ok.map(x=>x.dt))*1000)+' ms';if(tocando)parar();resultado();return r+' | fim visivel: '+!$('fim').hidden})()`));
if(process.env.DIAG)console.log(await js("grupos.filter(x=>x.r).map((x,i,a)=>(x.r==='ok'?'':'X')+x.t.toFixed(2)+'['+x.notas.map(n=>n.n+(n.x?'m':'')).join(' ')+']q'+(x.q||0)+(x.antes?'a':'')+(x.at?'@'+Math.round((x.at-x.t)*1000):'')).join('  ')"));
await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
