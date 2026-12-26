# String Hero (antes: Estúdio de Cordas)
Rocksmith caseiro. Abrir: `String Hero.bat` (http://localhost:7780).
O som do instrumento sai pelo amp (pelo PC atrasa); o PC toca só a banda e escuta pelo USB (Zoom G2Nu).

**Adicionar músicas (fila automática, sem IA e sem internet):** pôr os MP3 em `entrada\` (nome do arquivo com o nome da música) e abrir `Adicionar musicas.bat`. Uns 3 a 5 min por música. Ele separa os instrumentos, testa todas as versões em `tabs\<musica>\`, fica com a que mais bate com a gravação, põe no jogo, apaga os WAV e guarda o MP3 em `entrada\prontas`. Avisos ficam em `entrada\relatorio.json`. `musicas.json` = nomes e apelidos aceitos; `teste/fila.py` confere o alarme.

**Onde fica cada coisa** (`app/`, carregados nesta ordem; todos dividem os mesmos nomes globais)
- `base.js`: atalhos, cores, dificuldades (`DIFS`), arquivos das músicas e placar do site. `jogo.js`: abrir, tocar, botões e ajustes. `escuta.js`: ouvir, acertos, pontos e resultado. `pista.js`: desenho da pista. `tab.js`: Modo Tab.
- `carreira.js`, `conquistas.js`, `menu.js`: telas fora do jogo. `jogo.css` e `menu.css`. `cena.js`, `palco.js` e `historia.js` são gerados de `fonte/`.
- `alinhar.py`: encaixa a tab na gravação. `servidor.py`: servidor local (`--porta` e `--dados` abrem outra cópia para teste; escuta em IPv4 e IPv6, senão cada F5 demora 1,6 s).
- `musicas\nome\som.json`: sugestão de timbre por parte (botão Som); só informa, não mexe em nada.
- "Tab" ajusta imagem e pontuação juntas; "Escuta" soma um ajuste só na pontuação. Recordes e ajustes ficam no navegador.
- `musicas\nome\musica.json`: artista e onda da capa (a fila cria; dá para corrigir o artista à mão).
- **Retorno do instrumento** (Ajustes, "Ouvir instrumento"; desligado por padrão): para quem não tem amplificador. `retorno.py` leva o som da entrada para a saída sem passar pelo navegador; toca só com a página aberta. Só no PC. Teste em silêncio: `node teste/retorno.mjs`.
- Técnicas (vêm da tab, campo `l` da nota de chegada): `h` hammer, `p` pull-off, `s` slide sem palhetar, `S` slide palhetando.
- Pontos: 100 (Fácil), 150 (Médio) ou 200 (Difícil) por nota x multiplicador (8 seguidas sobem 1, até x4; erro zera a sequência). A dificuldade é a janela de acerto: Fácil ±250, Médio ±180, Difícil ±120 ms (`DIFS` em `base.js`). Recomeçar: botão ou tecla R.
- Escuta: nota solta por altura (aceita oitava trocada); acorde precisa de 60% das notas; palhetada rápida na mesma nota é mais tolerante.
- Testes: `teste/telas.mjs caso` percorre as telas; `ouvir.mjs` toca o jogo com o som separado; `pontos.mjs` mede quadros por segundo; `cenas.mjs` fotografa a banda. Todos usam `teste/navegador.mjs` (`PORTA_APP=7790` testa outra cópia).
- Testes no Edge oculto sempre com `--disable-gpu`: a RX 7600 deste PC já deu tela azul com vários abertos.
- Áudio do jogo: `bass.mp3`, `guitar.mp3` e `resto.mp3` (128 kbps, uns 13 MB por música); o jogo soma os três.
- **Câmeras do palco**: cada música começa na sua câmera e passa por todas as do lugar. `fonte/diretor.mjs` decide (corte ou viagem, sempre na cabeça do compasso); `fonte/cenario.mjs` desenha o lugar num Worker, que abre o próprio `app/palco.js`; `fonte/palco.mjs` só cola as imagens com a banda. `parada: true` numa câmera a tira das viagens. Testes: `teste/diretor.mjs` (regras, sem tela) e `teste/cameras.mjs lugar` (fotos).
- **Foco do braço** (`focar` em `app/pista.js`): a pista mostra 8 casas (`FOCO`) e desliza ou abre quando surge nota fora delas; o caminho inteiro é calculado ao abrir a música. `teste/foco.mjs` confere que nenhuma nota fica fora.
- **Abertura** (`app/abertura.js`): tocando do começo, o tempo do jogo parte de antes do zero. A câmera viaja pelo lugar com o cartão da música (capa, banda, álbum), o braço surge e a contagem cai nas batidas da tab até o som entrar. Recomeçar usa a versão curta; no Treino e na Tab fica só a contagem. `teste/abertura.mjs` confere a contagem de todas as músicas.
- **Galera** (`app/galera.js`): o medidor mostra o desempenho dos últimos ~10 s (verde a partir de 70, amarelo a partir de 45, vermelho abaixo), sem porcentagem na tela. Abaixo de 25 por 8 s e 12 notas, sem reagir, a galera vaia e a música acaba; nos primeiros 20 s ninguém vaia, nem no Treino, na Tab ou depois de pular um trecho. Passar continua sendo 70% no fim. `teste/galera.mjs` simula a regra em todas as músicas.
- **Afinador** (`app/afinador.js`, botão no alto da música ou tecla A): pausa, ouve pela mesma escuta do jogo e segue a afinação da música aberta (`D.cordas`). `teste/afinador.mjs pasta parte [LxA]` confere a precisão corda por corda.
- **História (tem spoiler, não contar ao Francisco)**: quadrinho animado antes dos lugares. `fonte/historia/motor.mjs` monta a página, os balões e a câmera; `som.mjs` gera todo o som; `banda.mjs`, `rodie.mjs` e `elenco.mjs` são os personagens; `coisas.mjs` são os objetos, efeitos e o `noLugar` (desenha qualquer lugar da carreira dentro de um quadro); uma cena por arquivo, registrada em `fonte/historia.mjs`. São nove: uma antes de cada lugar e uma depois do último encore. O menu decide quando toca (`CENA_DE` e `pendente` em `app/menu.js`): ao entrar na Carreira ou voltar de um encore, toca a mais antiga ainda não vista entre os lugares abertos. O que já foi visto fica em `vistas` no navegador, e o botão "Rever a história" aparece na Carreira. Enter avança, Esc pula. O primeiro quadro fica pronto em ~1,5 s e o resto é desenhado enquanto ele toca.
- Testes da história: `teste/historia.mjs [cena] [LxA] [passos] [momentos]` fotografa, `historia_fluxo.mjs` confere menu e teclas, `historia_troca.mjs atras|encore|fim` confere as trocas de lugar, `historia_som.mjs` mede o som, `historia_ritmo.mjs de ate cena` mede a fluidez. Os outros testes já marcam a cena como vista (`historia: true` em `abre` deixa tocar).
- **Treino** (menu): a mesma tablatura do Modo Tab (`tab.js`), no quarto, com setas e botões para andar por compasso ou linha. Nada ali vale ponto. A lista é a do Tocar livre (`biblioteca` em `menu.js`). Desenho: `fonte/lugares/quarto.mjs` (cenas 0 a 4 das músicas, 5 do menu) e `fonte/solo.mjs`. Teste: `node teste/telas.mjs treino`.
- **Demonstração para mostrar a alguém:** com o jogo aberto, `node demo.mjs` gera `String Hero - demo.html` (jogo inteiro num arquivo, 3 músicas, toca sozinho, sem internet). Leva áudio dentro: não vai para o Git nem para a internet.
- O treino antigo (trecho repetido e velocidade) saiu; só existe na tag `com-treino`.

Site (Vercel, projeto `estudio-cordas`; músicas no Blob privado):
- Enviar músicas: `npx vercel env pull .env.local --yes` e `node --env-file=.env.local site/enviar.mjs [pasta]`
- Convites: `node site/convidar.mjs Nome` (ou `--tirar Nome`), depois `npx vercel deploy --prod`. Códigos em `~/.segredos/estudio-cordas-convites.json`.
- Editar sempre no PC (localhost:7780). O site só muda quando o Francisco pedir para publicar: `npx vercel deploy --prod`
- `app/carreira.js`: lugares, ordem das músicas e nota para passar. `app/menu.js` e `menu.css`: telas fora do jogo. `teste/telas.mjs vazio|cheio|movimento` percorre e fotografa todas.
- Camarim desenhado: `fonte/cena.mjs` (cena e tinta), `traco.mjs` (pincel), `cartazes.mjs` e `logo.mjs` viram `app/cena.js` com `npm run cena`; rodar depois de cada mudança. Fontes em `app/fontes` (licença aberta).
- Nome do jogo: `NOME` em `app/carreira.js`; para ver outro sem trocar, `/?nome=NO+PLASTIC`. Testes por partes: `telas.mjs vazio lib,conq`, `movimento 1366x768`.
- Falta: adicionar música pela tela.
