# Plano do Estúdio de Cordas

Regra: uma etapa por vez. Só passa pra próxima depois que o Francisco testar. O plano muda conforme ele for intervindo, principalmente no visual.

## 1. Fechar a primeira música
- [ ] Francisco: testar o painel Som com a pedaleira real
- [x] Francisco: testar o baixo real
- [ ] Francisco: testar treino, recordes e troca de guitarra tocando
- [ ] Francisco: conferir se as seções estão no lugar certo
- [x] Claude: conferir as seções pela gravação (batem com as mudanças da banda)
- [x] Claude: medir o FxSound: ele atrasa o som uns 70 ms até a TV; o resto dos 275 ms ainda não tem causa confirmada
- [x] Claude: o jogo lembra a saída de som e guarda um ajuste da tab pra cada uma
- [ ] Francisco: tocar com a saída direta na TV, sem FxSound, e ver em quantos ms fica
- [ ] Claude: corrigir o que aparecer nesses testes

## 2. Visual (a etapa principal, no "high usage")
- [x] Estilo escolhido entre 3: **Onda** (preto, corda vibrando). A onda no fundo saiu: poluía a saída das notas
- [x] Faixa da música na vertical, à direita, enchendo de baixo pra cima
- [x] Corda acertada ondula: larga e alta na E grave, curta e rápida na E aguda
- [x] Cores das cordas: E verde, A vermelho, D amarelo, G azul, B laranja, E roxo
- [x] Duas visões aprovadas: "Braço" (a original, notas vindo do fundo) e "Tab deitada". A pista estilo Guitar Hero foi testada e recusada
- [x] Nota longa segurada fica mais vibrante, com pontas arredondadas
- [x] Pontos e multiplicador até x4 (sobe a cada 8 seguidas, volta ao início no erro)
- [x] Tolerância de tempo ajustável (padrão ±150 ms, pro erro aparecer perto da nota)
- [x] Hammer-on, pull-off e slide na tela (nota vazada = não palhete)
- [x] Braço e Tab deitada no estilo Onda
- [x] Acerto: zoom sem fogo, com a nota longa sendo consumida
- [x] Erro: tranco leve na tela, e a corda errada treme e fica cinza por um instante
- [x] Corda sem nota há 10 s fica cinza, e a cor volta quando a próxima nota dela aparece
- [x] Multiplicador: o branco fica mais intenso e brilhante a cada acerto, até o x4
- [x] Nota espera na corda durante a tolerância: acertou, some com o pop; errou, continua descendo
- [x] Onda da corda encurta conforme a casa sobe (base na casa 1, metade a cada 8 casas)
- [x] Biblioteca: capa, recordes e escolha do instrumento
- [x] Barras, painéis Som, Treino e Ajustes e tela de resultado no mesmo estilo
- [ ] Francisco: tocar e dizer o que muda no visual
- [ ] Conferir se roda liso a 60 quadros na TV e se a escuta continua acertando

## 3. Segunda música
- [ ] Francisco: escolher a música e baixar o MP3 e a tab de Guitar Pro
- [ ] Claude: importar pelo processo atual, marcar as seções e montar a sugestão de som
- [ ] Anotar o que ainda foi manual, porque isso define a etapa 4

## 4. Adicionar música pela tela (a decidir)
- [ ] Decidir juntos se vale a pena e como seria
- [ ] Se sim: escolher MP3 e tab na tela, ver o progresso e abrir a música pronta

## Fora do plano
- Baixar músicas do YouTube ou tabs do Songsterr automaticamente (os termos proíbem)
- Som do instrumento pelo PC (atrasa): continua saindo pelo amp

## Site na nuvem (decidido em 24/12/2026)
- Código no GitHub privado, site na Vercel, músicas e tabs no Vercel Blob privado (1 GB, ~75 músicas de 13 MB; o Cloudflare R2 foi descartado porque cobra se passar).
- Importar continua no PC; depois de enviar e conferir, a cópia local sai.
- Nada de infraestrutura do trabalho (Grifo) neste projeto.
- [x] Código no GitHub privado, sem músicas nem tabs
- [x] Conta da Vercel (Francisco)
- [x] Treino tirado para economizar; código guardado sem uso (`TREINO`)
- [x] Link de convite por pessoa, com nome (sem tela de login)
- [x] Placar coletivo: maior pontuação por música e por parte, entre os convidados
- [x] Primeira música enviada
- [ ] Francisco testar com a pedaleira no site
- [ ] Limpar a cópia local depois que ele aprovar o site (envio: `site/enviar.mjs`)

## Carreira (pedido em 24/12/2026)
- 42 músicas em 8 lugares (decidido em 25/12/2026) (26/12: Alive saiu, tab não encaixava; saiu também Another Brick in the Wall; ficaram 40, falta escolher duas): 5 por lugar e 7 no último, Turnê na gringa (6 + encore). Da mais fácil para a mais difícil. O lugar seguinte só libera depois de passar todas.
- Passar: música inteira, 70% das notas, do começo ao fim, em qualquer dificuldade (Fácil ±250, Médio ±180, Difícil ±120 ms). Estrelas: até 50% = 1, 50 = 2, 70 = 3, 85 = 4, 95 = 5. Pontos por nota: 100, 150 e 200. Quando voltar ao site: `api/placar.mjs` limita a 400 por nota e precisa subir para 800, e `RANK` (150 ms) sai. Baixo e guitarra são carreiras separadas. Errar muito não para a música.
- Lugares: Garagem, Bar da esquina, Casa de show, Teatro, Arena, Festival (`app/carreira.js`).
- [x] Menus em 3D no estilo PS2 (24/12/2026): camarim com câmera andando entre as telas, sons de corda, passagem de seis cordas até a música. A pista continua no visual Onda
- [x] Menus com cara de desenho (25/12/2026): cor chapada, contorno de nanquim, hachura, logo próprio; nome aprovado: String Hero
- [x] Camarim como desenho fixo (25/12/2026): traço não treme, câmera só viaja entre telas; caveiras pichadas, falante rasgado, guitarra gasta (`fonte/pichacao.mjs`)
- [x] Placar de líderes (25/12/2026): quadro negro a giz de cera (`fonte/quadro.mjs`); quem toca escreve o nome no fim da música. Três listas: pontos (soma da melhor de cada música), músicas passadas e lugares abertos. Guardado em `lideres` no navegador; ao voltar ao site, decidir como juntar com o placar coletivo
- [x] Cartaz trancado escuro, sem nome nem desenho (sem spoiler)
- [x] Conquistas (25/12/2026) no lugar das Estatísticas: 30, somando 1000 G (`app/conquistas.js` tem as regras, `fonte/patches.mjs` os desenhos). Case de turnê no cenário com os patches: contorno cinza até ganhar; a TV mostra o total de G. Guardadas em `conq` no navegador, uma coleção só por PC
- [x] Teste de som (25/12/2026): 6ª opção do menu; ouve a entrada e acende cada corda solta
- [x] Encore (25/12/2026): em cada lugar, 4 músicas em qualquer ordem e a 5ª só abre depois delas; o próximo lugar abre depois do encore
- [x] Carreira, Tocar livre, Placar, Conquistas, Opções e Teste de som (`app/menu.js`), só no PC; o site ainda não foi atualizado
- [ ] Lista de músicas (Francisco)
- [x] Carreira no jogo local, testada com a música atual
- [ ] Tabs, separação e conferência, um bloco por vez

## Musica pelo YouTube (25/12/2026: descartado, fica no MP3)
- Player oficial embutido funciona em localhost: relogio atualiza a cada 16 ms, variou menos de 2 ms em 25 s com o clipe de Do I Wanna Know.
- Perde: volume separado do instrumento, faixa de audio na lateral e alinhamento automatico da tab (ele le o arquivo de som).
- Regras: video visivel, minimo 200x200, nada por cima. Alguns donos bloqueiam o uso embutido (erros 101/150).
- Espaco nao e o problema: 13 MB por musica pronta (3 MP3), uns 550 MB nas 42. Os 423 MB de hoje sao WAV de trabalho.

## Fila de musicas (25/12/2026)
- 42 musicas escolhidas pelo Francisco; 40 com tab do gprotab em `tabs/` (fora do git). Sem tab la: Gold on the Ceiling e Figure It Out (duas vagas `null` em `app/carreira.js`).
- Ordem e encores ja montados em `app/carreira.js`. SURPRESA: nao contar ao Francisco.
- `preparar.py` faz tudo sozinho; na Do I Wanna Know o resultado ficou a 5 ms do aprovado. Proximo: MP3s e depois animacoes e layout da pista.

## Banda no palco (25/12/2026)
- Traco escolhido: **Nanquim** (Quadrinho apagado). 8 lugares com publico e **uma cena por musica**: 42 angulos (frente, lado, atras da bateria, do alto); na gringa, uma cidade em cada.
- `fonte/palco.mjs` (`monta(canvas, lugar, musica, titulo)`, poses e tempo), `fonte/plano.mjs` (camera e arte projetada em parede, chao e caixa), `fonte/lugares/*.mjs` (`desenha`, `gente`, `cams`), `fonte/gente.mjs` (publico), `fonte/nanquim.mjs` e `costas.mjs` (banda de frente e de costas). `npm run cena` gera `app/palco.js`.
- Ver as cenas sem tocar: `http://localhost:7780/cenas.html` (setas; 1, 2, 3 mudam o animo). Fotos: `node teste/cenas.mjs lugar animo cenas`. Fps na cena mais pesada: `CENA=7,1 node teste/pontos.mjs` (60 fps).
- Acordes: envoltorio na trilha e deteccao que exige cada nota (so a corda grave ou uma casa fora nao passa). `teste/acordes.py`.
- Modo Tab (25/12/2026, ideia dele): botao Tab (tecla T) mostra a tablatura escrita com cursor, em `app/tab.js`. So treino: **so passa musica pelo Braco**; Tab e Tab deitada nao contam para carreira, recorde nem placar.
- Afinacao (25/12/2026): ele so quer musica em afinacao padrao ou drop D. Sairam Man in the Box e No One Knows (guardadas em `fora/`), entraram Smells Like Teen Spirit e Brianstorm. Gold on the Ceiling e Figure It Out (sem tab) deram lugar a Californication e Unnatural Selection, escolhidas por ele. `preparar.py` recusa faixas em outra afinacao.
- Pista com a banda: fundo quase preto que esmaece nas bordas (ideia dele).
- Tocar livre (25/12/2026, ideia dele): lista vertical no papel com as musicas abertas e as **capas originais dos albuns** ao lado. Capas em `capas/` (so neste PC, fora do Git), baixadas por `baixar_capas.py` pelo campo `album` do `musicas.json`.

## Otimizacao (25/12/2026)
- [x] `index.html` dividido (base, jogo, escuta, pista); treino antigo removido (só na tag); scripts e testes sem uso removidos (ficam na tag `com-treino`)
- [x] Conferido contra a versao antiga: pista pixel a pixel, menus elemento a elemento, acertos e pontos quadro a quadro
- [x] F5: 1,6 s para 0,04 s de arquivos. Memoria de audio: de 520 para 230 MB depois de abrir varias musicas
- [ ] `alinhar.py`: com andamento variavel o tempo pode voltar para tras (notas fora de ordem em 10 musicas). O jogo ja ordena ao abrir; falta corrigir o encaixe e refazer essas musicas pelos MP3 separados
