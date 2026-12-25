// Retorno do instrumento, sempre com volume zero: liga, muda o volume, desliga, erro de aparelho e fecha a pagina. node teste/retorno.mjs "nome da entrada no Windows"
import {execSync} from 'node:child_process';import {abre,camarim,dorme} from './navegador.mjs';
const entrada=process.argv[2]||'Microfone (4- USB Audio CODEC )',{js,foto,tecla,fecha,erros}=await abre();
const abertos=()=>+execSync(`powershell -NoProfile -Command "@(Get-CimInstance Win32_Process | ? { $_.Name -like 'python*' -and $_.CommandLine -like '*retorno.py*' }).Count"`,{windowsHide:true}).toString();
await camarim(js);const ve=()=>js("[$('volta').checked,$('lvvolta').hidden,$('voltav').textContent,guarda('volta'),$('msg').textContent].join(' | ')");
console.log('desligado de fabrica:',await ve(),'processos',abertos());
await js(`window.entradaAtual=()=>${JSON.stringify(entrada)};guarda('vvolta',0);$('vvolta').value=0`);await tecla('Enter');await dorme(1500);await js("ir('opcoes')");await dorme(2500);await foto('volta_off');
await js("$('volta').click()");await dorme(3000);console.log('ligado:',await ve(),'processos',abertos());await foto('volta_on');
await js("$('vvolta').value=0;$('vvolta').oninput()");await dorme(700);console.log('mudou volume:',await ve());
await js("usarSaida('').then(()=>{ligaVolta()})");await dorme(2500);console.log('trocou a saida:',await ve(),'processos',abertos());
await js("$('volta').click()");await dorme(1500);console.log('desligou:',await ve(),'processos',abertos());
await js("window.entradaAtual=()=>'nao existe';$('volta').click()");await dorme(3000);console.log('aparelho errado:',await ve(),'processos',abertos());
await js(`window.entradaAtual=()=>${JSON.stringify(entrada)};$('msg').textContent='';jogar(musicas.find(m=>m.pasta==='505'),'guitar').then(()=>0)`);await dorme(6000);await js("painel('ajustes');$('volta').click()");await dorme(2500);console.log('no jogo:',await ve(),'processos',abertos());await foto('volta_jogo');
await fecha();await dorme(1800);console.log('fechou a pagina: processos',abertos(),'erros',JSON.stringify(erros));process.exit();
