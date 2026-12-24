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

const fotografa=async n=>{const p=await cmd('Page.captureScreenshot');fs.writeFileSync('teste/'+n+'.png',Buffer.from(p.data,'base64'))};
console.log('biblioteca:',await js("biblioteca().then(()=>$('lista').innerText.replace(/\\n+/g,' | '))"));
console.log('abrir:',await js("(async()=>{window.erros=[];onerror=e=>erros.push(e);const l=await(await fetch('/api/musicas')).json();await abrir(l[0],'guitar');return [...$('partes').children].map(b=>b.textContent+(b.className?'*':''))+' tom '+dur.toFixed(1)})()"));
console.log('troca guitarra:',await js("(async()=>{base=80;$('partes').children[2].click();await new Promise(r=>setTimeout(r,2500));return parte.id+' em '+base+', notas '+D.notas.length})()"));
console.log('treino:',await js("(async()=>{$('btreino').click();$('de').value=2;$('de').onchange();$('ate').value=2;$('vel').value=70;const t0=performance.now();ligarEntrada(ac.createGain());await treinar(D.secoes[2].t,D.secoes[2].t+4,.7);return 'carregou em '+((performance.now()-t0)/1000).toFixed(1)+'s, comeca em '+agora().toFixed(1)+' secao '+D.secoes[2].t+' vel '+vel+' dur '+dur.toFixed(1)})()"));
await dorme(9500);console.log('apos 9,5s:',await js("agora().toFixed(1)+' tocando '+tocando+' msg '+$('msg').textContent+' placar '+$('placar').innerText.replace(/\\n/g,' ')"));
await js("$('treino').hidden=false");await fotografa('ui_treino');
console.log('sair:',await js("(async()=>{await $('sair').onclick();return 'vel '+vel+' treino '+treino+' dur '+dur.toFixed(1)})()"));
console.log('recorde:',await js("(()=>{localStorage.removeItem('rec:'+musica.pasta+':'+parte.id);zerar(0,true);grupos.forEach((x,i)=>{x.r=i%4?'ok':'x';x.dt=0});resultado();const a=$('fim').innerText.replace(/\\n+/g,' ');$('voltar').click();return a})()"));
await dorme(600);await fotografa('ui_lib');console.log('na biblioteca:',await js("$('lista').innerText.replace(/\\n+/g,' | ')"));
await js("(async()=>{const l=await(await fetch('/api/musicas')).json();await abrir(l[0],'bass',true)})()");
for(const [n,ms,viva,aj] of [['pop',85,1,0],['consome1',420,1,0],['consome2',900,1,0],['soltou',420,0,0],['aj',null,0,200]]){
 await js(`(()=>{const G=grupos.find(x=>x.t>20&&x.fim-x.t>1.2);performance.now=()=>1e6;zerar(0,true);$('aj').value=${aj};${ms===null?'':`G.r='ok';G.fx=1e6-${ms};G.viva=${viva?'1e6':'0'};`}base=G.t+${ms===null?0:ms/1000}})()`);
 await dorme(250);const p=await cmd('Page.captureScreenshot',{clip:{x:0,y:200,width:1000,height:420,scale:.55}});fs.writeFileSync('teste/fx_'+n+'.png',Buffer.from(p.data,'base64'))}
console.log('erros:',await js("JSON.stringify(erros)"));
await cmd('Browser.close').catch(()=>{});await dorme(500);e.kill();process.exit();
