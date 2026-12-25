// Troca a saida de som: cada uma guarda o seu ajuste da tab, vale depois do F5 e volta ao padrao se sumir
import {abre,dorme} from './navegador.mjs';
const {js,fecha,erros}=await abre({webgl:false});
console.log(await js(`(async()=>{localStorage.setItem('aj',275);lerAj();
const l=await(await fetch('/api/musicas')).json();await abrir(l[0],'guitar',true);await conectar();await new Promise(r=>setTimeout(r,500));
const o=[...$('sai').options].map(x=>x.text);const r=['saidas '+o.join(' / ')];
const troca=async i=>{$('sai').selectedIndex=i;$('sai').onchange();await new Promise(r=>setTimeout(r,500));return $('sai').selectedOptions[0].text+' aj '+$('aj').value+' sink '+(ac.sinkId?'ok':'padrao')};
r.push(await troca(1));$('aj').value=200;$('aj').oninput();r.push(await troca(0));r.push(await troca(1));r.push('msg '+$('msg').textContent);return r.join('\\n')})()`));
await js('location.reload()');await dorme(1500);
console.log('apos F5:',await js(`(async()=>{const l=await(await fetch('/api/musicas')).json();await abrir(l[0],'guitar',true);await new Promise(r=>setTimeout(r,500));return 'aj '+$('aj').value+' lista '+$('sai').selectedOptions[0].text+' sink '+(ac.sinkId?'ok':'padrao')})()`));
console.log('saida sumiu:',await js(`(async()=>{await usarSaida('naoexiste');return $('msg').textContent+' aj '+$('aj').value})()`));
console.log('erros',JSON.stringify(erros));await fecha();process.exit();
