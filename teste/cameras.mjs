// Folha de contato das cameras de um lugar: cada camera parada e os quadros de algumas viagens. node teste/cameras.mjs lugar [musica]   (fotos em v_cam_*)
import fs from 'node:fs';
import { abre } from './navegador.mjs';
const { js, fecha, erros } = await abre({ limite: 100 }), k = +process.argv[2], i = +(process.argv[3] ?? 1);
const r = await js(`(async()=>{const c=document.createElement('canvas');Object.defineProperties(c,{clientWidth:{value:1894},clientHeight:{value:940}});const espera=ms=>new Promise(r=>setTimeout(r,ms)),B=Array.from({length:900},(_,i)=>[i*.5,i%4===0]);
 const t0=performance.now();Palco.monta(c,${k},${i},['String','Hero']);while(Palco.adianta(12))await espera(5);const abriu=Math.round(performance.now()-t0);
 const folha=(n,cols)=>{const v=document.createElement('canvas'),W=470,H=233;v.width=W*cols;v.height=H*Math.ceil(n/cols);const g=v.getContext('2d');let j=0;return{v,poe(txt){const x=j%cols*W,y=Math.floor(j/cols)*H;g.drawImage(c,x,y,W-4,H-4);g.fillStyle='#fff';g.font='bold 20px sans-serif';g.fillText(txt,x+8,y+24);j++}}};
 const vistos=new Set(),F=folha(8,3),V=folha(24,4);let t=0,nv=0,esperou=0,maior=0,quadros=0,soma=0;
 while((vistos.size<Palco.quantasCenas(${k})||nv<3)&&performance.now()-t0<72000){const x=Palco.noAr();if(x.prox&&x.viagem===null&&t>=x.ate-.3){const e0=performance.now();while(performance.now()-e0<30000){const y=Palco.noAr();if(y.prontas.includes(y.prox.n)&&(!y.prox.viagem||y.quadros===y.quantos))break;await espera(40)}esperou+=performance.now()-e0}
  t+=x.viagem!==null?1/12:Math.min(.25,Math.max(.01,x.ate-t));const a=performance.now();Palco.quadro({t,tocando:true,batidas:B,animo:t>150?'festa':'normal',gui:[],bai:[],bat:[]});const g=performance.now()-a;maior=Math.max(maior,g);soma+=g;quadros++;const y=Palco.noAr();
  if(y.viagem!==null){if(nv<3&&y.viagem%4===0&&y.viagem<32)V.poe('viagem '+(nv+1)+' q'+y.viagem);window.emV=1}else{if(window.emV){window.emV=0;nv++}if(!vistos.has(y.n)){vistos.add(y.n);F.poe('camera '+y.n+' t'+t.toFixed(0))}}}
 return{abriu,viagens:nv,cameras:[...vistos].join(),colar:'media '+(soma/quadros).toFixed(1)+' maior '+maior.toFixed(0)+' ms',esperou:Math.round(esperou),t,f:F.v.toDataURL('image/jpeg',.85),v:V.v.toDataURL('image/jpeg',.85)}})()`);
if (r?.f) for (const x of ['f', 'v']) { fs.writeFileSync(`${process.env.FOTOS ?? 'teste'}/v_cam_${k}_${x}.jpg`, Buffer.from(r[x].split(',')[1], 'base64')); delete r[x] }
console.log('lugar', k, JSON.stringify(r), 'erros', erros); await fecha(); process.exit();
