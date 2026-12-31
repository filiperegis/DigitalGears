# DigitalGears

App educativo e interativo de engrenagens em 3D. Monte máquinas, coloque a
manivela e veja tudo girar.

> Ideia e design das peças e dos modos: **o jovem engenheiro de 9 anos.**

## Como rodar

```bash
npm install
npm run dev        # servidor de desenvolvimento
npm test           # testes do núcleo cinemático
npm run build      # build de produção
npm run preview    # serve o build (use para testar no tablet pela rede)
npm run deploy     # publica no GitHub Pages
```

## Como o movimento é calculado

Não há engine de física: a rotação vem de propagação de razão a partir da
manivela. Os dentes têm perfil evolvente, o das engrenagens reais, e um teste
garante que nenhum par se invade ao girar, mas quem move a máquina é o cálculo.

Cada eixo de rotação independente é um `Body`. O solver ([KinematicSolver.ts](src/model/KinematicSolver.ts))
faz uma busca em largura a partir da manivela e guarda em cada corpo:

```
angle = phase + ratio × driverAngle
omega = ratio × driverOmega
```

`ratio` é o produto dos fatores de transmissão no caminho até a manivela:

| Conexão | Sentido | Fator `f` |
|---|---|---|
| Engrenamento | **inverte** | `−(N_origem / N_destino)` |
| Compound (mesmo eixo) | igual | `+1` |
| Correia | igual | `+(r_origem / r_destino)` |
| Corrente | igual | `+(N_origem / N_destino)` |
| Cremalheira | vira linha reta | `+r_pinhão` (distância por radiano) |
| Cônica (90°) | muda de eixo | `±(N_origem / N_destino)` |

**Por que não integrar `angle += ω·dt` por corpo:** integrar acumula erro de
ponto flutuante diferente em cada engrenagem, e depois de alguns minutos os
dentes se atravessam na tela. Com a fórmula acima o ângulo é função exata de um
único número (`driverAngle`), então o encaixe é perpétuo. Há um teste de 10 000
passos que trava esse comportamento.

**Encaixe dos dentes.** Duas engrenagens encaixam quando a distância entre
centros é `r_p(A) + r_p(B)`, e quando a fase satisfaz, na linha dos centros:

```
N_A·(φ_A − θ) + N_B·(φ_B − θ − π) ≡ π   (mod 2π)
```

`phaseMeshes` ([assembly.ts](src/model/assembly.ts)) percorre o grafo a partir
da manivela e resolve essa condição em cada junção. Como as razões são exatas,
basta acertar a fase quando a montagem muda.

**Cremalheira.** O corpo dela é `linear`: desliza em vez de girar, e `angle` guarda a
distância andada. As fórmulas são as mesmas, e a posição na mesa também é função de
`driverAngle` (`home + eixo × angle`), então nada deriva.

O curso é finito. `crankRange` ([placement.ts](src/model/placement.ts)) descobre até
onde a manivela pode ir antes de os dentes acabarem ou de ela bater em outra peça.
No fim do curso a manivela para na mão, e o motor volta para o outro lado: é o vai
e vem. As guias ficam presas à mesa, de frente para o pinhão.

**Corrente.** O comprimento quase nunca dá um número inteiro de elos. A sobra é
dividida entre os dois trechos retos (`chainLayout`), e em cima das engrenagens todo
pino cai exatamente num vão.

**Travamento.** Se o solver alcança um corpo por dois caminhos com velocidades
inconsistentes — um laço com número ímpar de engrenamentos, por exemplo —, a
máquina está fisicamente impossível: zera o componente inteiro e avisa. É a
lição 7.

**Círculos fechados.** Uma engrenagem que fecha um círculo recebe a fase por dois
caminhos que em geral não concordam. O desencontro é dividido entre as junções e
some na folga dos dentes.

## O que cabe onde

As peças são corpos sólidos ([placement.ts](src/model/placement.ts)):

- duas engrenagens no mesmo andar ou engrenam na distância exata, ou não se tocam;
- toda peça tem uma haste até a mesa, que não atravessa roda nenhuma. Por isso só
  engrenagens de 24 dentes ou mais alcançam a roda de cima do eixo duplo 24▸8;
- a correia exige polias na mesma altura e caminho livre. Uma polia solta sobe
  sozinha até a altura da outra, e cada polia tem três sulcos;
- a corrente segue as mesmas regras, uma por roda, e ocupa o lugar dos dentes que
  abraça: ali não cabe outra engrenagem. Num eixo duplo, ela vai para a roda tocada
  ou, se não couber, para a outra;
- a cremalheira engrena com o pinhão só no trecho com dentes. Num andar alto, as
  guias têm postes até a mesa;
- a manivela tem inércia: solta girando, ela segue no embalo até o atrito parar.

Máquinas salvas antes dessas regras abrem como foram montadas. Um teste faz
jogadas ao acaso e confere as regras depois de cada uma.

## Estrutura

```
src/
  model/        LÓGICA PURA, sem Three.js — é o que os testes cobrem
    types.ts            Body, Connection, PlacedPart, Assembly
    meshing.ts          raios, distância de encaixe, fase, tangentes de correia
    KinematicSolver.ts  propagação de razão + detecção de travamento
    assembly.ts         peças, conexões, fase
    placement.ts        colisão, encaixe (snapping), correias, correntes e curso
  scene/        SceneManager (luz, loop, enquadramento), CameraRig, PartViews
    themes/             um arquivo por tema: a mesa e o que existe em volta
  parts/        geometria procedural das engrenagens, correias, catálogo, máquina salva
  sets/         as máquinas prontas, com pergunta e resposta
  input/        PointerController (gestos de toque e mouse)
  ui/           React: controles, paleta, painel de lição, paywall, diálogos
  modes/        FreeMode (salvar/abrir, rascunho automático) e LessonMode
  lessons/      as 8 lições declarativas + regras de sucesso
  services/     localStorage, compra, som
```

A fronteira que sustenta o resto: **`model/` não importa Three.js.** É por isso
que o solver — a parte onde um bug não aparece a olho nu — roda em teste sem
navegador.

## Temas

Oficina, Espaço, Castelo e Fundo do mar. Cada tema é uma função que devolve um
`Scenery` ([kit.ts](src/scene/themes/kit.ts)): a mesa, o cenário, a luz e o que se move.
O modelo não sabe que temas existem, então trocar de tema não mexe na máquina.

A Oficina é gerada por código. Os outros três usam fotos, guardadas em
[src/assets/temas](src/assets/temas). As do Espaço foram reduzidas e têm as bordas esmaecidas:

| Arquivo | Origem | Crédito |
|---|---|---|
| `plutao` (tampo) | PIA19952, sonda New Horizons | NASA/Johns Hopkins APL/Southwest Research Institute |
| `caronte` | PIA19968, sonda New Horizons | NASA/Johns Hopkins APL/Southwest Research Institute |
| `galaxia-barrada`, `galaxia-rodamoinho`, `galaxia-espiral` | Hubble: GSFC e002154, e001925 e NGC 4639 | NASA/ESA/STScI |
| `galaxia-sombrero` | PIA15226, Hubble | NASA/STScI/AURA |
| `nebulosa` | Carina, James Webb | NASA/ESA/CSA/STScI |

### Castelo

O vale existe: é Ricken, na Suíça. O castelo é geometria com fotos de pedra por cima
([castelo.ts](src/scene/themes/castelo.ts)); o vale é foto aérea sobre relevo medido
([vale.ts](src/scene/themes/vale.ts)); a água é um shader ([fosso.ts](src/scene/themes/fosso.ts)).

| Arquivos em `castelo/` | Origem | Licença |
|---|---|---|
| `terreno`, `relevo.bin`, `arvores.bin` | SWISSIMAGE, swissALTI3D, swissSURFACE3D e swissALTIRegio | © swisstopo, uso livre com citação da fonte |
| `muralha`, `patio` e seus relevos, `madeira`, `grama` | Poly Haven: sandstone_blocks_05, floor_tiles_02, weathered_planks, leafy_grass | CC0 |
| `ceu`, `reflexo` | Poly Haven: clarens_midday | CC0 |
| `arvore-pinheiro`, `arvore-folhosa` | Poly Haven: fir_tree_01 e jacaranda_tree, renderizadas em 96 vistas | CC0 |

A citação do swisstopo é obrigatória e aparece na tela de temas.

Como os dados do vale foram preparados, para quem precisar refazê-los:

- Centro em E 2720837, N 1235546 (LV95), 1 unidade = 4 m, girado para as sombras da foto
  caírem para o mesmo lado que as da cena. **Mudar a posição do sol em `SceneManager` desalinha as duas.**
- `terreno` e `relevo.bin` estão em coordenadas polares: a horizontal é o ângulo e a vertical é o
  raio em escala logarítmica, de 22 a 2500 unidades. `relevo.bin` tem 150 anéis × 384 setores em
  `int16`, em 1/40 de unidade.
- `arvores.bin` tem sete `int16` por árvore: x, y, z (1/50 de unidade), altura (1/100) e a cor da
  copa na foto. A posição e a altura são as das árvores de verdade; perto da muralha elas foram
  encurtadas para não tapar a mesa.
- Casas e asfalto foram trocados por prado e terra batida.

O tema soma 4,8 MB, que o PWA baixa na instalação. Enquanto as fotos carregam, o cenário
anterior continua na tela (`Scenery.ready`).

### Fundo do mar

A mesa é o teto de um templo romano afundado num recife ([mar.ts](src/scene/themes/mar.ts)). O
mosaico do tampo foi desenhado para o app, pedrinha por pedrinha.

| Arquivos em `mar/` | Origem | Licença |
|---|---|---|
| `recife.bin`: corais e estrela-do-mar | Smithsonian Open Access, exemplares escaneados: Pocillopora nobilis e grandis, Diploria labyrinthiformis, Goniastrea favulus, Pavona cactus, Acropora cervicornis, schmitti e diomedeae, Madrepora formosa, Turbinaria heronensis, Tubastraea tagusensis, Porites mayeri, Linckia laevigata | CC0 |
| `recife.bin`: pedras e busto | Poly Haven: boulder_01, namaqualand_boulder_03, rock_07, marble_bust_01 | CC0 |
| `visitantes-mar.bin` | Poly Haven: bronze_whale_statue, bronze_ray_statue | CC0 |
| `peixes.webp`, `peixes.bin` | iNaturalist, observações 331649034, 142447379, 235686517, 145082812, 235686283 e 100668787 | CC0 |
| `areia`, `marmore` e seus relevos, `crosta` | Poly Haven: aerial_beach_01, marble_rock_01, coral_ground_02 | CC0 |
| `mosaico` e seu relevo, `causticas`, `gorgonia` | gerados para o app | |

- **Luz** ([agua.ts](src/scene/themes/agua.ts)): a rede de luz das ondas, a sombra do cenário e o
  azul que apaga primeiro o vermelho ficam num trecho de GLSL que todos os materiais do mar usam.
  A sombra do que não se mexe é desenhada uma vez só, quando o tema abre.
- **Recife** ([recife.ts](src/scene/themes/recife.ts)): cada `.bin` começa com o tamanho de um índice
  em JSON, o índice e os dados. As malhas são juntadas em 14 fatias em volta da mesa, com uma versão
  leve para quando a câmera está longe.
- **Peixes** ([peixes.ts](src/scene/themes/peixes.ts)): a foto é a pele e `peixes.bin` guarda a
  espessura do corpo em cada ponto; o nado é feito no vertex shader.

O tema soma 3,3 MB.

### Visitantes

De vez em quando alguém passa. O motor é [visitantes.ts](src/scene/themes/visitantes.ts), igual para
os três temas:

| Tema | Quem | Nome para `surprise` |
|---|---|---|
| Espaço | cometa, Sputnik, astronauta | `cometa`, `sputnik`, `astronauta` |
| Fundo do mar | baleia-jubarte, arraia-manta, minissubmarino | `baleia`, `arraia`, `submarino` |
| Castelo | dragão, tropa romana | `dragao`, `legiao` |

A raridade é proposital: a espera é sorteada, de 3 a 30 minutos (11 em média), só conta com o tema
aberto na tela, e nada na interface anuncia a visita. O caminho de quem voa ou nada é traçado na hora,
dentro do que a câmera está mostrando e acima da peça mais alta.

A tropa ([legiao.ts](src/scene/themes/legiao.ts)) anda no chão: procura uma reta sem árvore, água nem
ladeira, que se veja da câmera atual e passe ao lado do castelo sem entrar nele. Se a mesa enche a
tela, não há reta que sirva e quem passa é o dragão ([dragao.ts](src/scene/themes/dragao.ts)).

Para não esperar, em dev: `__dg.workshop.scene.surprise('dragao')`. Devolve `false` se não há caminho.

## Máquinas prontas

Ficam em [sets.ts](src/sets/sets.ts), descritas por relações ("engrenada nesta, a 90°") e
não por coordenadas. Os testes montam cada uma, conferem que tudo cabe, se move e não
trava, e conferem os números que aparecem nas respostas.

Abrir uma delas guarda antes a máquina que estava na mesa, se ela ainda não estiver salva.

## Gestos

| Gesto | O que faz |
|---|---|
| Um dedo numa peça | arrasta a peça |
| Um dedo no punho amarelo | gira a manivela |
| Um dedo no resto da tela | gira e inclina a mesa |
| Dois dedos | arrasta, aproxima e gira a mesa, tudo junto |
| Toque sem arrastar | usa a ferramenta atual na peça |
| Botão Virar (com uma cremalheira selecionada) | gira 45°, em volta do pinhão se engrenada |
| Centralizar | enquadra a máquina; tocando de novo, a mesa inteira |

No mouse, a roda aproxima e o botão direito (ou shift) arrasta a mesa.

## Estado das fases do brief

| Fase | Situação |
|---|---|
| 1 — Núcleo | pronta |
| 2 — Peças completas | pronta (compound, cônica, cremalheira, polias (com engrenagem no eixo), correia, corrente, travamento) |
| 3 — Modo Lição | pronta (8 lições, progresso salvo, lição do dia por data) |
| 4 — Compra + polimento | pronta com **compra simulada** |
| 5 — Pagamento real | **não feita** (opcional no brief) |

## Sobre o pagamento

`MockEntitlement` ([EntitlementService.ts](src/services/EntitlementService.ts))
guarda a liberação numa flag do localStorage. Isso **não cobra ninguém** e
qualquer pessoa consegue ligar a flag pelo console do navegador. Serve para
desenvolver e testar o fluxo de tela inteiro.

Para cobrar de verdade, a verificação precisa acontecer no servidor: Stripe,
Mercado Pago ou PagSeguro na web, ou compra dentro do app se empacotar para as
lojas. A fronteira de integração está marcada em comentário no arquivo, e o
resto do app só depende da interface `EntitlementService`.

## Pendências conhecidas

- **Torres do castelo:** são só cenário. Uma cremalheira a 45° que saia da mesa bem pela
  quina atravessa a torre.
- **Peça cônica:** implementada no modelo, mas fora da paleta e das lições.
- **Inércia e sensibilidade do giro:** ajustadas em emulação de iPad Mini. Os
  números ficam no topo de [CameraRig.ts](src/scene/CameraRig.ts).
