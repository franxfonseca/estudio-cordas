// Folha de contato das cenas do palco. node teste/cenas.mjs lugar [animos] [cenas] [arquivo js]   ex: node teste/cenas.mjs 0 normal,festa 1,2
import {abre} from './navegador.mjs';
const [,,k='0',an='normal',so='',js2='palco.js']=process.argv,{js,foto,fecha}=await abre({url:'/cenas.html?folha=1'+(process.env.EXTRA||''),webgl:false,pronto:"typeof folha==='function'"});
await js(`(async()=>{for(const f of ['Pincel','Marcador','Mao'])await document.fonts.load('40px '+f);if('${js2}'!=='palco.js')await new Promise(r=>{const s=document.createElement('script');s.src='/${js2}';s.onload=r;document.body.append(s)})})()`);
const r=await js(`folha(${JSON.stringify(isNaN(k)?k:+k)},${JSON.stringify(an.split(','))}${so?`,[${so}]`:''})`);console.log(k,r);
if(Array.isArray(r))await foto(`cenas${k}${so?'_'+so.replace(/,/g,''):''}`,{captureBeyondViewport:true,clip:{x:0,y:0,width:1896,height:r[0],scale:1}});
await fecha();process.exit();
