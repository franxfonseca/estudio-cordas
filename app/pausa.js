// Menu da musica: abre ao pausar, com o Rodie-boy perguntando. Afinador, som, ajustes e sair ficam so aqui
const noMenu=()=>!$('pausa').hidden;
let figura=null,figuras={},falaAte=0,trocaRosto=0;
function abrePausa(){
  if($('jogo').hidden||!D)return;painel();$('continua').textContent=jaTocou&&base>0?'Continuar':'Tocar';$('recomeca').hidden=!jaTocou;$('pausa').hidden=false;
  figura=null;chamaRodie();
  if($('afina').hidden)$('continua').focus({preventScroll:true})}
// cada opcao tem a sua pose e a sua fala: no afinador ele pega o instrumento da vez, nos ajustes puxa a silver tape. Desenhadas uma vez por tamanho de tela
function chamaRodie(){
  if(!noMenu())return;const qual=!$('afina').hidden?(modo==='bass'?'baixo':'guitarra'):$('pausa').classList.contains('dentro')&&!$('ajustes').hidden?'fita':'oi',e=innerHeight*.86/470;
  if(figuras.e!==e)figuras={e};if(figura&&figura===figuras[qual])return;
  const novo=!!figura;figura=figuras[qual]??=Historia.ajuda(e,qual);figura.balao.className='balao';const T=$('rodie');T.replaceChildren(...figura.quadros,figura.balao);T.parentElement.querySelector('.lido').textContent='Rodie-boy: '+figura.texto;
  if(novo&&!parado.matches)T.animate([{transform:'translateY(5vh) scale(1.04,.93)'},{transform:'translateY(-1.5vh) scale(.98,1.03)',offset:.55},{transform:'none'}],{duration:260,easing:'ease-out'});
  falaAte=performance.now()+1300;clearInterval(trocaRosto);rosto();trocaRosto=setInterval(rosto,130)}
// mexe a boca enquanto fala, e depois pisca de vez em quando
function rosto(){
  const a=performance.now(),i=parado.matches?0:a<falaAte?(Math.floor(a/130)%2?2:0):a%3600<150?1:0;figura.quadros.forEach((c,j)=>c.style.visibility=j===i?'':'hidden')}
function fechaPausa(){$('pausa').hidden=true;clearInterval(trocaRosto)}
// Continuar: com a musica comecada, volta com a contagem
function continua(){if($('play').disabled)return fechaPausa();alternar()}

botao('continua',continua);botao('pvolta',()=>{painel();$('continua').focus({preventScroll:true})});
botao('bmenu',()=>{if(tocando){alternar();if(treino)abrePausa()}else abrePausa()});
[...$('opc').children].forEach((b,i)=>{b.style.setProperty('--cor',COR[i%6]);b.style.setProperty('--n',i);b.onpointerenter=()=>{if(b!==document.activeElement){b.focus({preventScroll:true});dedilha(i)}}});
// Esc pausa e abre o menu, volta das opcoes de dentro, e depois continua a musica. Sair e so pelo menu, para ninguem perder a partida sem querer
addEventListener('keydown',e=>{
  if($('jogo').hidden||e.repeat||e.ctrlKey||e.metaKey||e.altKey||$('cortina').className||!$('afina').hidden||!$('fim').hidden)return;
  if(e.code==='Escape'){
    if(!noMenu()&&!tocando&&!jaTocou)return; // ainda nem comecou: sai direto
    e.stopImmediatePropagation();e.preventDefault();
    if(!noMenu())$('bmenu').onclick({currentTarget:$('bmenu')});else if($('pausa').classList.contains('dentro'))$('pvolta').click();else if(treino||!(base>0))fechaPausa();else continua()}
  else if(noMenu()&&/^Arrow(Up|Down)$/.test(e.code)&&!$('pausa').classList.contains('dentro')){
    e.preventDefault();e.stopImmediatePropagation();const l=[...$('opc').children].filter(b=>!b.hidden),i=l.indexOf(document.activeElement),n=(i+(e.code==='ArrowDown'?1:-1)+l.length)%l.length;l[i<0?0:n].focus({preventScroll:true});dedilha(n)}},true);
