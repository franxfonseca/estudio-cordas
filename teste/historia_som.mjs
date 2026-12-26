// Confere o som gerado das cenas sem precisar ouvir: volume, pico, silencio e quanto custa fazer. node teste/historia_som.mjs
import { build } from 'esbuild'; import { abre } from './navegador.mjs'; import { fileURLToPath } from 'node:url';
const raiz = fileURLToPath(new URL('..', import.meta.url)), { js, fecha, erros } = await abre({ webgl: false, limite: 55 });
const r = await build({ entryPoints: [raiz + 'fonte/historia/som.mjs'], bundle: true, format: 'iife', globalName: 'S', write: false }); await js(r.outputFiles[0].text + ';window.S=S;0');
console.log(await js(`(async()=>{const oc=new OfflineAudioContext(2,48000*8,48000),s=new S.Som(oc),l=[],db=x=>(20*Math.log10(x||1e-9)).toFixed(1).padStart(6);
 for(const n of ['guitarra','baixo','canto','bateria','bar','noite','manha','zumbido','vira','pop','carimbo','latido','estouro','morre','chute','passo','range','tosse']){const t=performance.now(),b=s.buf(n),o=b.getChannelData(0),ms=performance.now()-t;let q=0,m=0,ruim=0,z=0,ant=0;for(const v of o){if(!Number.isFinite(v))ruim++;q+=v*v;m=Math.max(m,Math.abs(v));if(ant<0&&v>=0)z++;ant=v}
  l.push(n.padEnd(9)+' '+b.duration.toFixed(2)+'s media '+db(Math.sqrt(q/o.length))+' dB pico '+m.toFixed(2)+' estragadas '+ruim+' cruza '+Math.round(z/b.duration)+' Hz '+Math.round(ms)+' ms')}
 s.comeca({guitarra:.85,baixo:1,canto:.4,bateria:1});const out=await oc.startRendering(),o=out.getChannelData(0);let q=0,m=0;const seg=[];for(let i=0;i<o.length;i++){q+=o[i]*o[i];m=Math.max(m,Math.abs(o[i]));if((i+1)%48000===0){seg.push(db(Math.sqrt(q/48000)));q=0}}l.push('banda inteira, segundo a segundo: '+seg.join(' ')+' pico '+m.toFixed(2));return l.join('\\n')})()`));
console.log('erros', erros); await fecha(); process.exit(0);
