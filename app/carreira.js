// O nome do jogo, uma palavra por linha do logo. Para ver outro sem trocar aqui: /?nome=NO+PLASTIC
const NOME=(new URLSearchParams(location.search).get('nome')||'String Hero').split(/\s+/).filter(Boolean).slice(0,3);
// A carreira: 8 lugares. A ultima musica de cada um e o encore, que so abre depois de passar as outras, em qualquer ordem. Sao 5 por lugar (4 na garagem e no bar, falta escolher duas) e 7 na gringa. Nunca duas da mesma banda no mesmo lugar. Cada musica e a pasta em musicas/
const PASSA_PCT=70, ESTRELAS=[[95,5],[85,4],[70,3],[50,2],[1,1]];
const COR_LUGAR=['#3aa657','#d9434a','#dcbf2c','#3f82dd','#e88324','#9558d6','#22a6a0','#e2559a'];
const CARREIRA=[
  {nome:'Garagem',de:'da',musicas:['do-i-wanna-know','hold-the-line','dosed','plush']},
  {nome:'Bar da esquina',de:'do',musicas:['dream-on','arabella','take-me-out','are-you-gonna-be-my-girl']},
  {nome:'Festa da faculdade',de:'da',musicas:['black-hole-sun','505','all-my-life','lonely-boy','californication']},
  {nome:'Casa de show',de:'da',musicas:['song-2','sugar-were-goin-down','crying-lightning','wet-sand','comfortably-numb']},
  {nome:'Teatro',de:'do',musicas:['the-kill','go-with-the-flow','by-the-way','unnatural-selection','paranoid']},
  {nome:'Arena',de:'da',musicas:['the-pretender','the-kids-arent-alright','r-u-mine','plug-in-baby','cant-stop']},
  {nome:'Festival',de:'do',musicas:['hate-to-say-i-told-you-so','ignorance','mardy-bum','stockholm-syndrome','dani-california']},
  {nome:'Turnê na gringa',de:'da',musicas:['even-flow','reptilia','around-the-world','little-sister','brianstorm','hysteria','whole-lotta-love']},
];
