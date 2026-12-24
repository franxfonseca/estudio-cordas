// Confere o site publicado: acesso sem convite, com convite, arquivos e placar. Nao imprime os codigos
import fs from 'node:fs';import {homedir} from 'node:os';
const B=process.argv[2]||'https://estudio-cordas.vercel.app',c=JSON.parse(fs.readFileSync(homedir()+'/.segredos/estudio-cordas-convites.json','utf8'));
const f=(p,o={},n)=>fetch(B+p,{...o,headers:{'content-type':'application/json',...(n?{cookie:'convite='+c[n]}:{})}});
const mp3='/musicas/do-i-wanna-know/bass.mp3?v=1';
console.log('pagina',(await f('/')).status);
for(const p of['/api/musicas',mp3,'/musicas/do-i-wanna-know/guitar.json','/api/placar'])console.log('sem convite',p,(await f(p)).status);
console.log('codigo errado',(await f('/api/entrar',{method:'POST',body:JSON.stringify({codigo:'x'.repeat(24)})})).status);
for(const p of['/package.json','/site/comum.mjs','/.env.local','/vercel.json','/musicas/..%2Fplacar.json/x.json'])console.log('vazamento',p,(await f(p)).status);
const e=await f('/api/entrar',{method:'POST',body:JSON.stringify({codigo:c.Enzo})});console.log('entrar',e.status,(await e.json()).nome,/HttpOnly; Secure/.test(e.headers.get('set-cookie')));
const l=await(await f('/api/musicas',{},'Enzo')).json();console.log('biblioteca',l.map(m=>m.nome+' '+m.partes.length));
for(const p of[mp3,'/musicas/do-i-wanna-know/guitar.json','/musicas/do-i-wanna-know/nada.json','/musicas/outra/bass.mp3']){const t=performance.now(),r=await f(p,{},'Enzo'),b=(await r.arrayBuffer()).byteLength;console.log('convidado',p,r.status,b,Math.round(performance.now()-t)+'ms',r.headers.get('cache-control'))}
if(process.argv[3]==='placar'){
 const m=(n,pts,x={})=>f('/api/placar',{method:'POST',body:JSON.stringify({pasta:'do-i-wanna-know',parte:'bass',pts,pct:90,maior:50,...x})},n);
 console.log('absurda',(await m('Enzo',99999999)).status,'parte errada',(await m('Enzo',5,{parte:'x'})).status);
 const r=await Promise.all([m('Enzo',3000),m('Francisco',2000)]);console.log('ao mesmo tempo',r.map(x=>x.status));await m('Enzo',1000);
 console.log(JSON.stringify(await(await f('/api/placar',{},'Francisco')).json()))}
