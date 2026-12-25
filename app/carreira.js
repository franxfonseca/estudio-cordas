// O nome do jogo, uma palavra por linha do logo. Para ver outro sem trocar aqui: /?nome=NO+PLASTIC
const NOME=(new URLSearchParams(location.search).get('nome')||'String Hero').split(/\s+/).filter(Boolean).slice(0,3);
// A carreira: 8 lugares. A ultima musica de cada um e o encore, que so abre depois de passar as outras, em qualquer ordem. Sao 5 por lugar, e 7 na gringa. Cada musica e a pasta em musicas/ (ou null enquanto nao foi escolhida)
const PASSA_PCT=70, ESTRELAS=[[95,5],[85,4],[70,3],[50,2],[1,1]];
const COR_LUGAR=['#3aa657','#d9434a','#dcbf2c','#3f82dd','#e88324','#9558d6','#22a6a0','#e2559a'];
const CARREIRA=[
  {nome:'Garagem',de:'da',musicas:['do-i-wanna-know',null,null,null,null]},
  {nome:'Bar da esquina',de:'do',musicas:[null,null,null,null,null]},
  {nome:'Festa da faculdade',de:'da',musicas:[null,null,null,null,null]},
  {nome:'Casa de show',de:'da',musicas:[null,null,null,null,null]},
  {nome:'Teatro',de:'do',musicas:[null,null,null,null,null]},
  {nome:'Arena',de:'da',musicas:[null,null,null,null,null]},
  {nome:'Festival',de:'do',musicas:[null,null,null,null,null]},
  {nome:'Turnê na gringa',de:'da',musicas:[null,null,null,null,null,null,null]},
];
