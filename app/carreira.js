// O nome do jogo, uma palavra por linha do logo. Para ver outro sem trocar aqui: /?nome=NO+PLASTIC
const NOME=(new URLSearchParams(location.search).get('nome')||'String Hero').split(/\s+/).filter(Boolean).slice(0,3);
// A carreira: 6 lugares com 5 musicas cada. As 4 primeiras em qualquer ordem; a 5a e o encore, que so abre depois das 4. Cada musica e a pasta em musicas/ (ou null enquanto nao foi escolhida)
const ENCORE=4, PASSA_PCT=70, ESTRELAS=[[95,5],[85,4],[70,3]];
const CARREIRA=[
  {nome:'Garagem',de:'da',musicas:['do-i-wanna-know',null,null,null,null]},
  {nome:'Bar da esquina',de:'do',musicas:[null,null,null,null,null]},
  {nome:'Casa de show',de:'da',musicas:[null,null,null,null,null]},
  {nome:'Teatro',de:'do',musicas:[null,null,null,null,null]},
  {nome:'Arena',de:'da',musicas:[null,null,null,null,null]},
  {nome:'Festival',de:'do',musicas:[null,null,null,null,null]},
];
