# String Hero (antes: Estúdio de Cordas)
Rocksmith caseiro. Abrir: `String Hero.bat` (http://localhost:7780).
O som do instrumento sai pelo amp (pelo PC atrasa); o PC toca só a banda e escuta pelo USB (Zoom G2Nu).

**Adicionar músicas (fila automática, sem IA e sem internet):** pôr os MP3 em `entrada\` (nome do arquivo com o nome da música) e abrir `Adicionar musicas.bat`. Uns 3 a 5 min por música. Ele separa os instrumentos, testa todas as versões em `tabs\<musica>\`, fica com a que mais bate com a gravação, põe no jogo, apaga os WAV e guarda o MP3 em `entrada\prontas`. Avisos ficam em `entrada\relatorio.json`. `musicas.json` = nomes e apelidos aceitos; `teste/fila.py` confere o alarme.

À mão (Python = `.venv\Scripts\python.exe`):
1. `separar.py musica.mp3 musicas\nome htdemucs_6s`
2. Opcional: `musicas\nome\secoes.json` com `[["Refrão", compasso], ...]` (sem ele usa as marcas da tab ou blocos de 8 compassos)
3. `importar.py musicas\nome tab.gp5 bass` e depois `guitar` (importa todas as guitarras)

- `alinhar.py`: encaixa a tab na gravação. `servidor.py`: servidor local. `app/index.html`: jogo e escuta.
- `musicas\nome\som.json`: sugestão de timbre por parte (botão Som); só informa, não mexe em nada.
- "Tab" ajusta imagem e pontuação juntas; "Escuta" soma um ajuste só na pontuação. Recordes e ajustes ficam no navegador.
- `musicas\nome\musica.json`: artista e onda da capa (o importador cria; dá para corrigir o artista à mão). `estilos/`: imagens dos 3 estilos propostos; o escolhido foi o Onda.
- Técnicas (vêm da tab, campo `l` da nota de chegada): `h` hammer, `p` pull-off, `s` slide sem palhetar, `S` slide palhetando.
- Pontos: 100 (Fácil), 150 (Médio) ou 200 (Difícil) por nota x multiplicador (5 seguidas sobem 1, até x4; erro zera a sequência). A dificuldade é a janela de acerto: Fácil ±250, Médio ±180, Difícil ±120 ms (`DIFS` no index.html). Recomeçar: botão ou tecla R.
- Escuta: nota solta por altura (aceita oitava trocada); acorde precisa de 60% das notas; palhetada rápida na mesma nota é mais tolerante.
- Testes: `teste/sintetico.py` gera instrumento limpo; `teste/ouvir.mjs` e `teste/interface.mjs` testam no Edge.
- Testes no Edge oculto sempre com `--disable-gpu`: a RX 7600 deste PC já deu tela azul com vários abertos.
- Áudio do jogo: `bass.mp3`, `guitar.mp3` e `resto.mp3` (128 kbps, uns 13 MB por música); o jogo soma os três.
- **Treino guardado sem uso.** Para voltar: `TREINO=true` em `app/index.html`, `TREINO = True` em `importar.py`, e gravar também `resto.wav` (hoje `tela.py` apaga depois de converter) para as versões lentas.

Site (Vercel, projeto `estudio-cordas`; músicas no Blob privado):
- Enviar músicas: `npx vercel env pull .env.local --yes` e `node --env-file=.env.local site/enviar.mjs [pasta]`
- Convites: `node site/convidar.mjs Nome` (ou `--tirar Nome`), depois `npx vercel deploy --prod`. Códigos em `~/.segredos/estudio-cordas-convites.json`.
- Editar sempre no PC (localhost:7780). O site só muda quando o Francisco pedir para publicar: `npx vercel deploy --prod`
- `app/carreira.js`: lugares, ordem das músicas e nota para passar. `app/menu.js` e `menu.css`: telas fora do jogo. `teste/telas.mjs vazio|cheio|movimento` percorre e fotografa todas.
- Camarim desenhado: `fonte/cena.mjs` (cena e tinta), `traco.mjs` (pincel), `cartazes.mjs` e `logo.mjs` viram `app/cena.js` com `npm run cena`; rodar depois de cada mudança. Fontes em `app/fontes` (licença aberta).
- Nome do jogo: `NOME` em `app/carreira.js`; para ver outro sem trocar, `/?nome=NO+PLASTIC`. Testes por partes: `telas.mjs vazio lib,stats 10`, `movimento 1366x768 20`, `nome NO+PLASTIC 30` (o último número separa as portas).
- Falta: adicionar música pela tela.
