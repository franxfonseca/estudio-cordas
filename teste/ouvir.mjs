// Toca a musica usando o proprio instrumento separado como se fosse a pedaleira.
// node teste/ouvir.mjs musica parte som inicio segundos atraso [foto]   som = arquivo da pasta da musica (guitar, bass, sint_guitar) ou mic. TOL, AJ e DIAG no ambiente
import {abre,dorme} from './navegador.mjs';
const [,,pasta,parte,som,ini='0',seg='30',atraso='0',nome]=process.argv,{js,foto,fecha,erros}=await abre({webgl:false,limite:+seg+60});
const prep=await js(`(async()=>{await carrega();await abrir(musicas.find(m=>m.pasta==='${pasta}'),'${parte}',true);for(let i=0;i<600&&$('play').disabled;i++)await new Promise(r=>setTimeout(r,100));
 if('${som}'==='mic'){await conectar();return $('ent').options.length+' entradas, msg='+$('msg').textContent}
 const b=await ac.decodeAudioData(await(await fetch('/musicas/${pasta}/${som}.mp3')).arrayBuffer());
 window.no=ac.createGain();ligarEntrada(no);base=${ini};$('lat').value=0;$('tol').value=${process.env.TOL||250};$('aj').value=${process.env.AJ||0};await alternar();
 const s=ac.createBufferSource();s.buffer=b;s.connect(no);s.start(inicio+${atraso}+Math.max(0,-base),Math.max(0,base));return 'ok'})()`);
await dorme(seg*1000);if(nome)await foto(nome);
console.log(pasta,parte,prep,await js(`(()=>{const c=conta();const r=c.pct+'% ('+c.ok.length+'/'+c.f.length+') dt mediano '+Math.round(med(c.ok.map(x=>x.dt))*1000)+' ms';if(tocando)parar();resultado();return r+' | fim visivel: '+!$('fim').hidden})()`));
if(process.env.DIAG)console.log(await js("grupos.filter(x=>x.r).map(x=>(x.r==='ok'?'':'X')+x.t.toFixed(2)+'['+x.notas.map(n=>n.n+(n.x?'m':'')).join(' ')+']q'+(x.q||0)+(x.antes?'a':'')+(x.at?'@'+Math.round((x.at-x.t)*1000):'')).join('  ')"));
console.log('erros',JSON.stringify(erros));await fecha();process.exit();
