// O nome do jogo, uma palavra por linha do logo. Para ver outro sem trocar aqui: /?nome=NO+PLASTIC
const NOME=(new URLSearchParams(location.search).get('nome')||'String Hero').split(/\s+/).filter(Boolean).slice(0,3);
// A carreira: 8 lugares. A ultima musica de cada um e o encore, que so abre depois de passar as outras, em qualquer ordem. Sao 5 por lugar, e 7 na gringa. Cada musica e a pasta em musicas/ (ou null enquanto nao foi escolhida)
const PASSA_PCT=70, ESTRELAS=[[95,5],[85,4],[70,3],[50,2],[1,1]];
const COR_LUGAR=['#3aa657','#d9434a','#dcbf2c','#3f82dd','#e88324','#9558d6','#22a6a0','#e2559a'];
const CARREIRA=[
  {nome:'Garagem',de:'da',musicas:['do-i-wanna-know','hold-the-line','505','smells-like-teen-spirit','smoke-on-the-water']},
  {nome:'Bar da esquina',de:'do',musicas:['alive','arabella','mardy-bum','take-me-out','another-brick-in-the-wall']},
  {nome:'Festa da faculdade',de:'da',musicas:['black-hole-sun','crying-lightning','lonely-boy',null,'dream-on']},
  {nome:'Casa de show',de:'da',musicas:['song-2','i-bet-you-look-good-on-the-dancefloor','all-my-life','go-with-the-flow','comfortably-numb']},
  {nome:'Teatro',de:'do',musicas:['last-nite','the-kids-arent-alright','r-u-mine',null,'paranoid']},
  {nome:'Arena',de:'da',musicas:['the-pretender','are-you-gonna-be-my-girl','wet-sand','plug-in-baby','cant-stop']},
  {nome:'Festival',de:'do',musicas:['hate-to-say-i-told-you-so','dani-california','even-flow','little-sister','killing-in-the-name']},
  {nome:'Turnê na gringa',de:'da',musicas:['by-the-way','reptilia','around-the-world','stockholm-syndrome','brianstorm','hysteria','whole-lotta-love']},
];
