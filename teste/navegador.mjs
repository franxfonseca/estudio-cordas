// Abre o jogo num Edge sem janela e devolve os controles. Usado por todos os testes.
// historia: true deixa a cena da carreira tocar na primeira vez. FOTOS=pasta guarda as fotos em outro lugar; PORTA_APP=7790 testa outra copia do jogo: a pagina continua achando que e localhost:7780 (senao ela pensaria que e o site)
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
export const dorme = ms => new Promise(r => setTimeout(r, ms));
export async function abre({ url = '/', tam = '1920,1080', pronto = 'typeof telaAtual==="string"', limite = 75, webgl = true, historia = false, app = process.env.PORTA_APP } = {}) {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'string-hero-'));
  const e = spawn(EDGE, ['--headless', '--disable-gpu', ...webgl ? ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] : [], '--window-size=' + tam, '--remote-debugging-port=0', '--user-data-dir=' + perfil, '--no-first-run', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', ...app ? [`--host-resolver-rules=MAP localhost:7780 127.0.0.1:${app}`] : [], 'http://localhost:7780' + url], { windowsHide: true });
  let ws; const erros = [], esperando = new Map();
  const fecha = async () => { clearTimeout(alarme); await Promise.race([cmd('Browser.close').catch(() => {}), dorme(1500)]); await dorme(300); e.kill(); for (let i = 0; i < 6; i++) try { fs.rmSync(perfil, { recursive: true, force: true }); break } catch { await dorme(400) } };
  const alarme = setTimeout(async () => { console.log('PASSOU DO TEMPO'); await fecha(); process.exit(1) }, limite * 1000);
  let porta, alvo;
  for (let i = 0; i < 100 && !porta; i++) { await dorme(100); try { porta = fs.readFileSync(path.join(perfil, 'DevToolsActivePort'), 'utf8').split('\n')[0] } catch {} }
  for (let i = 0; i < 60 && !alvo; i++) { try { alvo = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(a => a.type === 'page' && a.url.includes('7780')) } catch {} if (!alvo) await dorme(100) }
  ws = new WebSocket(alvo.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0;
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { esperando.get(d.id)?.(d.result ?? { erro: d.error }); esperando.delete(d.id) } else if (d.method === 'Runtime.exceptionThrown') erros.push(d.params.exceptionDetails.exception?.description?.split('\n')[0] ?? d.params.exceptionDetails.text) };
  function cmd(method, params = {}) { return new Promise(r => { esperando.set(++id, r); ws.send(JSON.stringify({ id, method, params })) }) }
  const js = async x => { const r = await cmd('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: x }); return r.exceptionDetails ? 'ERRO ' + JSON.stringify(r.exceptionDetails.exception?.description) : r.result?.value };
  await cmd('Runtime.enable'); for (let i = 0; i < 100 && await js(`document.readyState==="complete"&&${pronto}`) !== true; i++) await dorme(100);
  if (!historia) await js("typeof guarda==='function'&&guarda('vistas',JSON.stringify([...typeof CENA_DE==='object'?CENA_DE:[],'fim']))"); // senao a carreira abre com a cena
  const foto = async (nome, extra) => { const p = Buffer.from((await cmd('Page.captureScreenshot', extra)).data, 'base64'); if (nome) fs.writeFileSync(`${process.env.FOTOS ?? 'teste'}/v_${nome}.png`, p); return p };
  const tecla = c => js(`(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{code:'${c}',key:'${c}',bubbles:true,cancelable:true}))`);
  return { cmd, js, foto, tecla, fecha, erros, porta }
}
// espera o camarim ficar desenhado
export const camarim = js => js("(async()=>{for(let i=0;i<100&&!$('cena').classList.contains('pronta');i++)await new Promise(r=>setTimeout(r,100))})()");
