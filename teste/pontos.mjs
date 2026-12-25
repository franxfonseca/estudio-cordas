// Tempo para abrir a musica, multiplicador, quadros por segundo com e sem a banda e o resultado. CENA=7,1 escolhe o lugar e a cena
import {abre} from './navegador.mjs';
const {js,foto,fecha,erros}=await abre({webgl:false});
console.log(await js(`(async()=>{${process.env.CENA?`{const o=Palco;window.Palco={...o,monta:(c,k,i,t)=>o.monta(c,${process.env.CENA},t)}}`:''}window.t0=performance.now();localStorage.removeItem('pts:do-i-wanna-know:guitar');const l=(await carrega(),musicas);await abrir(l.find(m=>m.pasta==='do-i-wanna-know'),'guitar',true);const aberto=performance.now()-t0;ligarEntrada(ac.createGain());
const m=[0,4,5,9,10,14,15,40].map(multi).join();
grupos.forEach((x,i)=>{x.r=i===7?'x':'ok';x.dt=0});const c=conta();
zerar(0,true);grupos.slice(0,6).forEach(x=>x.r='ok');placar();const a=$('placar').innerText.split('\\n')[0];grupos[6].r='x';placar();const b=$('placar').innerText.split('\\n')[0];
const mede=async()=>{zerar(0,true);base=60;await alternar();let q=[],u=performance.now();const t0=u;await new Promise(r=>{const f=()=>{const w=performance.now();q.push(w-u);u=w;w-t0<5000?requestAnimationFrame(f):r()};requestAnimationFrame(f)});parar();q.sort((a,b)=>a-b);return (q.length/5).toFixed(0)+' fps, 99% abaixo de '+q[Math.floor(q.length*.99)].toFixed(0)+' ms, pior '+q.at(-1).toFixed(0)};
const guardada=banda,semB=async()=>{banda=null;$('palco').hidden=true;const r=await mede();banda=guardada;$('palco').hidden=!banda;return r};const med=['sem banda: '+await semB(),'com banda: '+await mede(),'sem banda: '+await semB(),'com banda: '+await mede()].join(' | ');
grupos.forEach((x,i)=>{x.r=i%6?'ok':'x';x.dt=0});placar();resultado();
return 'abriu em '+Math.round(aberto)+' ms | multi '+m+' | apos 6: '+a+' apos erro: '+b+' | '+med})()`));
await foto('1080');console.log('erros',JSON.stringify(erros));await fecha();process.exit();
