# Estúdio de Cordas
Rocksmith caseiro. Abrir: `Estudio de Cordas.bat` (http://localhost:7780).
O som do instrumento sai pelo amp (pelo PC atrasa); o PC toca só a banda e escuta pelo USB (Zoom G2Nu).

Adicionar música (Python = `.venv\Scripts\python.exe`):
1. `separar.py musica.mp3 musicas\nome htdemucs_6s`
2. Opcional: `musicas\nome\secoes.json` com `[["Refrão", compasso], ...]` (sem ele usa as marcas da tab ou blocos de 8 compassos)
3. `importar.py musicas\nome tab.gp5 bass` e depois `guitar` (importa todas as guitarras e gera os áudios de treino)

- `alinhar.py`: encaixa a tab na gravação. `servidor.py`: servidor local. `app/index.html`: jogo e escuta.
- `musicas\nome\som.json`: sugestão de timbre por parte (botão Som); só informa, não mexe em nada.
- "Tab" ajusta imagem e pontuação juntas; "Escuta" soma um ajuste só na pontuação. Recordes e ajustes ficam no navegador.
- `musicas\nome\musica.json`: artista e onda da capa (o importador cria; dá para corrigir o artista à mão). `estilos/`: imagens dos 3 estilos propostos; o escolhido foi o Onda.
- Técnicas (vêm da tab, campo `l` da nota de chegada): `h` hammer, `p` pull-off, `s` slide sem palhetar, `S` slide palhetando.
- Pontos: 100 por nota x multiplicador (5 seguidas sobem 1, até x4; erro zera a sequência). "Tolerância" é a janela de acerto.
- Escuta: nota solta por altura (aceita oitava trocada); acorde precisa de 60% das notas; palhetada rápida na mesma nota é mais tolerante.
- Testes: `teste/sintetico.py` gera instrumento limpo; `teste/ouvir.mjs` e `teste/interface.mjs` testam no Edge.
- Testes no Edge oculto sempre com `--disable-gpu`: a RX 7600 deste PC já deu tela azul com vários abertos.
- Falta: adicionar música pela tela.
