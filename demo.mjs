// Monta "String Hero - demo.html": o jogo inteiro num arquivo so, com 3 musicas, tocando sozinho. Para mostrar sem servidor, internet nem guitarra.
// Uso (com o jogo aberto): node demo.mjs [musica ...]   So musicas do primeiro lugar aparecem liberadas. O arquivo leva audio: nao vai para o Git nem para a internet
import fs from 'node:fs';
const pede=process.argv.slice(2),QUAIS=pede.length?pede:['505','do-i-wanna-know','hold-the-line'],le=p=>fs.readFileSync(p),b64=p=>le(p).toString('base64');
const lista=(await(await fetch('http://localhost:7780/api/musicas')).json()).filter(m=>QUAIS.includes(m.pasta)).map(({v,...m})=>m);
const troca=(s,a,b)=>{if(!s.includes(a))throw Error('nao achei: '+a);return s.replace(a,()=>b)};
const css=['jogo','menu'].map(n=>le(`app/${n}.css`)+'').join('\n').replace(/url\(\/fontes\/(\w+\.woff2)\)/g,(_,f)=>`url(data:font/woff2;base64,${b64('app/fontes/'+f)})`);
const textos={},capas={},sons=[];
for(const {pasta} of lista){for(const f of fs.readdirSync('musicas/'+pasta))if(f.endsWith('.json'))textos[`/musicas/${pasta}/${f}`]=le(`musicas/${pasta}/${f}`)+'';capas[pasta]='data:image/jpeg;base64,'+b64(`capas/${pasta}.jpg`);
  for(const s of ['bass','guitar','resto'])sons.push(`<script type="text/plain" id="/musicas/${pasta}/${s}.mp3">${b64(`musicas/${pasta}/${s}.mp3`)}</script>`)}
textos['/api/musicas']=JSON.stringify(lista);
const antes=`const DEMO=${JSON.stringify({textos,capas}).replaceAll('<','\\u003c')};
// os arquivos estao aqui dentro; o audio vem no fim da pagina e pode ainda estar chegando
window.fetch=async u=>{u=decodeURIComponent(String(u)).split('?')[0];if(u in DEMO.textos)return new Response(DEMO.textos[u]);if(!u.endsWith('.mp3'))return new Response('',{status:404});
  let e;while(!(e=document.getElementById(u))&&document.readyState==='loading')await new Promise(r=>setTimeout(r,100));if(!e)return new Response('',{status:404});
  const s=atob(e.textContent),b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);return new Response(b)};`;
const depois=`// Toca sozinho: acerta quase tudo, erra de vez em quando para mostrar o tranco e o multiplicador caindo
escutar=function(){if(!ac)return;if(!anT)ligarEntrada(ac.createGain());if(!tocando)return;
  const t=agora()-(ac.outputLatency||0)-$('aj').value/1000,ms=performance.now();let novas=false;
  for(let i=desde(grupos,t-maisLonga-1);i<grupos.length&&grupos[i].t<=t;i++){const x=grupos[i];
    if(x.r==='ok'){if(x.fim>t)x.viva=ms;continue}if(x.r||!valendo(x))continue;novas=true;
    if(i%67===45){x.r='x';errou(x)}else{x.r='ok';x.fx=x.viva=ms;x.dt=((i*37%60)-30)/1000}}
  if(novas)placar()};
$('vb').value=1;volumes();$('lvolta').hidden=true;
$('ouvir').textContent='Demonstração: tocando sozinho';$('ouvir').onclick=null;$('ouvir').style.pointerEvents='none';`;
let html=le('app/index.html')+'';html=html.replace(/<link rel="stylesheet"[^>]*>/g,'');html=troca(html,'<title>String Hero</title>',`<title>String Hero</title><style>${css}</style>`);
let primeiro=true;
html=html.replace(/<script src="\/(\w+)\.js"><\/script>/g,(_,n)=>{let s=le(`app/${n}.js`)+'';
  if(n==='base')s=troca(s,"SITE=location.port!=='7780'",'SITE=false');
  if(n==='menu'){s=troca(s,"'/capas/'+encodeURIComponent(m.pasta)+'.jpg'",'DEMO.capas[m.pasta]');s=troca(s,"'falta o MP3'","'em breve'")}
  if(n==='palco')s+="\n;if(typeof document!=='undefined')window.PALCO_URL=URL.createObjectURL(new Blob([document.currentScript.textContent],{type:'text/javascript'}));"; // o ajudante que desenha as cameras e este mesmo texto
  const a=primeiro?antes+'\n':'';primeiro=false;return `<script>${a}${s}\n${n==='menu'?depois:''}</script>`});
html=troca(html,'</html>',sons.join('\n')+'\n</html>');
if(/(src|href)="\//.test(html.slice(0,html.indexOf('type="text/plain"'))))throw Error('sobrou arquivo de fora');
fs.writeFileSync('String Hero - demo.html',html);console.log(lista.map(m=>m.nome).join(', '),(html.length/1e6).toFixed(0)+' MB');
