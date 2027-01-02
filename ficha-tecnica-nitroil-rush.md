# Street Pursuit — Ficha técnica completa

Jogo de corrida 3D no navegador, em um único arquivo `index.html` (~100 KB) mais o `intro.mp4`, usando Three.js r128 via CDN (com fallback). Veículos, texturas e sons do jogo são gerados por código.

## Objetivo

Você precisa derrotar os **20 rivais da Blacklist**, um de cada vez, do #20 ao #1. Um rival é derrotado quando você abre **70 metros** de vantagem sobre ele. Ao derrotar o primeiro (#20), a polícia entra na perseguição. Você perde se a barra **BUSTED** encher (viatura colada atrás de você por tempo demais) **ou se o rival abrir mais de 750 metros de vantagem** — nesse caso aparece a tela **VOCÊ PERDEU**, com opção de reiniciar a run (a partir de 600 m o HUD avisa que o rival está escapando). Você vence ao derrotar o #1.

## Biomas (5)

O cenário muda conforme você derrota rivais, com transição gradual de cor do chão e dos objetos ao longo de ~300 m:

| # | Bioma | Quando aparece | Visual |
|---|-------|----------------|--------|
| 1 | **Cidade** | Rivais #20 a #17 | Prédios altos com 4 texturas de fachada (janelas acesas, tijolo, concreto, neon), quadra alternada **prédio–loja–prédio**: lojas e **centros comerciais** (com estacionamento) ocupam os vãos **entre os prédios**, nunca na frente deles nem na calçada, com **logos sorteados a cada abertura do jogo** (nome, ícone, cores, fonte e selo — café, padaria, mercado, farmácia, livraria, cinema, moda, eletrônicos, restaurante etc.); **prédios com entrada de pedestres** (portas de vidro duplas, saguão iluminado, marquise, degraus e nome do edifício); **lojas de esquina e prédios com entrada ao longo das ruas transversais** fechando a vista lateral dos cruzamentos; **bancas de jornal**, **pessoas caminhando nas calçadas** e **pedestres entrando e saindo das portas de vidro dos prédios** (só neste bioma), postes de luz e **ruas transversais a cada 180 m** cruzando a pista, com faixas de pedestres, sinais de trânsito e tráfego cruzando nos dois sentidos |
| 2 | **Subúrbio** | Rivais #16 a #13 | Casas baixas coloridas, mais árvores, postes de luz |
| 3 | **Campo** | Rivais #12 a #9 | Sem prédios nem postes: muitas árvores, grama verde e **cercados de madeira dos dois lados da rodovia** |
| 4 | **Fazendas** | Rivais #8 a #5 | Celeiros vermelhos espaçados, árvores em tom oliva, chão seco amarelado, **cercados brancos dos dois lados da rodovia** (acompanhando o estreitamento) e **pista estreita de 2 faixas** (uma por sentido, com transição suave de largura) |
| 5 | **Deserto** | Rivais #4 a #1 | Formações rochosas, sem árvores nem postes, chão de areia, **cactos** espalhados, **postos de combustível Nitroil** de beira de estrada a cada ~950 m (alternando o lado, nunca dentro do túnel), **bolas de feno rolando pela pista** (sem colisão, é só passar por cima) e **túneis** de 220 m a cada 650 m, com portal de pedra, iluminação interna e escurecimento ao atravessar |

## Blacklisters (20 rivais)

Sem nomes próprios — são identificados pelo número, cada um com carro, pintura e adesivos próprios (faixas no capô/teto e decalques laterais/no teto em 5 estilos que se repetem: círculo com número, raio, setas, xadrez e ondas). A velocidade sobe a cada rival:

| Rival | Carro | Pintura (carroceria / detalhes) | Velocidade |
|-------|-------|--------------------------------|------------|
| #20 | Tuner | Marrom-ferrugem / branco | 151 km/h |
| #19 | Muscle | Preto / verde-azulado | 156 km/h |
| #18 | Sedã | Creme / vermelho | 160 km/h |
| #17 | Tuner | Azul / verde-limão | 165 km/h |
| #16 | Muscle | Vermelho-escuro / dourado | 169 km/h |
| #15 | Sedã | Prata / roxo | 174 km/h |
| #14 | Luxo | Verde-escuro / laranja | 178 km/h |
| #13 | Tuner | Roxo / ciano | 183 km/h |
| #12 | Sedã | Marrom / preto | 187 km/h |
| #11 | Muscle | Azul-petróleo / amarelo | 192 km/h |
| #10 | Luxo | Prata / vermelho | 196 km/h |
| #9 | Tuner | Verde-azulado / rosa | 201 km/h |
| #8 | Sedã | Amarelo / preto | 205 km/h |
| #7 | Muscle | Azul / branco | 210 km/h |
| #6 | Tuner | Laranja / azul | 214 km/h |
| #5 | Luxo | Verde / amarelo | 219 km/h |
| #4 | Muscle | Roxo / verde-limão | 223 km/h |
| #3 | Sedã | Preto / laranja | 228 km/h |
| #2 | Tuner | Vermelho / branco | 232 km/h |
| #1 | Luxo | Branco / dourado | 237 km/h |

Quando um rival entra no seu campo de visão (240 m), aparece o aviso "RIVAL À VISTA", um som de alerta e uma aura brilhante ao redor do carro dele. O HUD mostra a distância até o rival. Se o rival abrir mais de 750 m, você perde (tela VOCÊ PERDEU com REINICIAR RUN); o aviso de fuga começa aos 600 m.

## Modelos de veículos (10)

### Modelados em 3D a partir das fotos de referência (5)
- **Sedã** — 4,6 m; lanternas vermelhas/âmbar, friso cromado, placa, escapamento.
- **Ônibus** — 11 m; faixa de janelas com pilares, para-brisa e vidro traseiro, ar-condicionado no teto, bagageiros, grades do motor. Também aparece parado nos pontos de ônibus.
- **Tuner** — 4,5 m; teto preto e aerofólio grande.
- **Muscle** — 4,8 m; fastback, teto e painel traseiro pretos, lanternas segmentadas, ducktail, escape duplo.
- **Luxo** — 4,7 m; baixo em cunha, asa traseira, lanternas em Y, venezianas do motor, entradas laterais, escape quádruplo.

### Modelos simples de tráfego/polícia (5)
- **Hatch**, **Picape** (com caçamba), **Van**, **Caminhão baú** (6 rodas) e **Viatura policial** (preta e branca, com giroflex vermelho/azul piscante).

### Onde cada um aparece
- **Jogáveis (3):** Tuner, Muscle e Luxury (o modelo Luxo).
- **Rivais:** Luxo, Tuner, Sedã e Muscle, nas pinturas da tabela acima.
- **Tráfego (18 veículos simultâneos no máximo):** 7 sedãs, 2 ônibus, 2 luxo, 2 muscle, 1 hatch, 1 tuner, 1 picape, 1 van e 1 caminhão — com leve variação de escala. Andam de 79 a 137 km/h, desviam de quem está na frente, alguns ziguezagueiam na faixa e, na cidade, param nos sinais vermelhos formando filas. **Fora da cidade há menos ônibus circulando:** no máximo 1 por vez, e nem sempre (os ônibus parados nos pontos continuam em todos os biomas).
- **Obstáculos parados (7):** 4 ônibus em pontos de ônibus (com abrigo, banco, placa e passageiros esperando) e 3 veículos quebrados (sedã, picape e hatch) com pisca-alerta e triângulo de sinalização. **Carros quebrados não aparecem na cidade**, só do subúrbio em diante.
- **Tráfego transversal (só na cidade):** em cada cruzamento, até 2 carros cruzam a pista nos dois sentidos (1 no tráfego baixo), obedecendo ao sinal: param no vermelho/amarelo, formam fila e freiam se alguém estiver no caminho dentro do cruzamento. Bater num deles no cruzamento reduz sua velocidade e zera o combo. Os sinais têm ciclo de 16 s (verde/amarelo/vermelho alternando entre pista principal e transversal), dessincronizados entre cruzamentos. **O tráfego da pista principal também para no vermelho** (e no amarelo, se der tempo), formando filas nos cruzamentos nos dois sentidos — só você, o rival e a polícia furam o sinal.
- **Polícia:** até 2 viaturas.

### Cores
12 cores comuns sorteadas a cada reaparição no tráfego/obstáculos: branco, prata, cinza, preto, vermelho, marrom, amarelo, azul, verde, bege, vinho e laranja (branco, cinza e preto são mais frequentes). **Os carros do jogador têm aparência fixa:** Tuner branco com listras azuis nas laterais e no teto, Muscle preto com listras de corrida brancas do capô à traseira e Luxury todo vermelho.

## Carros jogáveis

| Carro | Velocidade máx. | Aceleração | Direção | Perfil |
|-------|----------------|------------|---------|--------|
| Tuner | 266 km/h | Média-alta | A mais ágil | Leve, curvas precisas |
| Muscle | 248 km/h | A mais forte | Pesada | Arrancada brutal |
| Luxury | 288 km/h | Suave | Média | Velocidade final alta |

Com nitro, todos chegam a 300 km/h. O nitro drena em ~3,6 s de uso contínuo e recarrega com quase-batidas (+2% a +10%), itens N₂O (+35%) e ao derrotar rivais (+30%).

## Carro preso

Se o seu carro ficar preso por mais de 4 segundos tentando acelerar (por exemplo, atrás de carros parados no sinal vermelho, ou por qualquer outro motivo), a posição dele é resetada para o meio da pista, já em movimento.

## Polícia e nível de busca

- Entra na perseguição ao derrotar o rival #20.
- Nível de busca (estrelas) sobe a cada 30 s de perseguição, até 5 estrelas.
- 1 viatura no início; a **segunda viatura** entra no nível 3 ("REFORÇOS!").
- As viaturas desviam do tráfego, perseguem sua posição lateral e teleportam de volta se ficarem a mais de 200 m ("UNIDADE PERDIDA!").
- A barra BUSTED enche quando uma viatura está a menos de 12 m atrás e esvazia quando você abre distância. A dificuldade altera velocidade da polícia e ritmo da barra.

## Pontuação

- Distância: 100 pontos por km.
- Quase-batida (passar raspando a mais de 126 km/h): 50 × combo, combo sobe até x8 e expira em 6 s sem quase-batida (bater zera o combo).
- Item coletado: +200. Rival derrotado: +1.000.
- Placar com os 5 melhores resultados salvo no navegador (pontos, posição na Blacklist e carro usado).

## Itens (5 ativos por vez, tipo sorteado)

- ⭐ **Estrela** — retarda a polícia por 6 s e empurra as viaturas 30 m para trás.
- **Pneu** — puxa o rival para metade da distância (só é consumido se o rival estiver na frente).
- **N₂O** — +35% de nitro.

## Pista e cenário

- Estrada infinita com curvas suaves, 4 faixas: as duas da esquerda são contramão (tráfego vindo de frente), as da direita vão no seu sentido. Linha amarela central, faixas tracejadas, calçadas, céu com gradiente, névoa e iluminação que seguem o jogador.
- 72 prédios/casas/celeiros/rochas, 60 árvores e 24 postes reciclados infinitamente.
- Faíscas nas batidas, tremida de câmera, flash vermelho, giro do carro ao bater, vinheta de sirene vermelha/azul conforme a proximidade da polícia e efeito de velocidade (campo de visão abre com a velocidade e o nitro).
- **Fumaça dos pneus nas curvas**: o carro do jogador e o blacklister soltam fumaça ao virar forte em velocidade, dando impressão de movimento brusco/drift.

## Clima automático por bioma

Sem opção no menu: o período do dia avança junto com o bioma, com transição suave de céu, névoa e iluminação ao trocar.

- **Cidade — Dia**: céu azul claro, névoa até 450 m, postes apagados.
- **Subúrbio — Tarde**: luz dourada, névoa até 430 m.
- **Campo — Entardecer**: céu laranja de pôr do sol, névoa até 400 m.
- **Fazendas — Noite**: céu escuro, névoa até 300 m, postes bem brilhantes, rua escurecida.
- **Deserto — Amanhecer**: céu roxo-alaranjado do nascer do sol, névoa até 380 m.

## Controles

- **Teclado:** ←/→ ou A/D dirigir · ↑/W acelerar · ↓/S ou Espaço frear · Shift ou N nitro · P/Esc pausar.
- **Toque:** botões ◀ ▶ à esquerda para dirigir e pedais grandes à direita — ACELERAR (104×146 px) no canto, FREIO (92×108 px) logo ao lado e NITRO acima do freio; multitouch de verdade (dirigir + acelerar/frear ao mesmo tempo), deslizar o dedo não solta o pedal e o freio corta o acelerador. Em **MECÂNICAS** dá para ligar a **aceleração automática** no celular (aí é só dirigir, frear e usar nitro).
- Pausa automática ao trocar de aba; menu com piloto automático e câmera orbital na escolha do carro.

## HUD

Pontos e recorde, combo, estrelas de busca, posição na Blacklist e distância do rival, distância percorrida, velocímetro, barras de nitro e BUSTED, radar com a distância da polícia, mensagens de evento e botão de pausa.

## Opções (salvas no navegador)

- **Gráficas:** qualidade (baixa/média/alta), distância de visão (curta/média/longa), clima (pôr do sol/noite/neblina), efeito de velocidade (ligado/desligado).
- **Mecânicas:** dificuldade (fácil/normal/difícil), sensibilidade da direção (suave/normal/sensível), densidade do tráfego (8/14/18 veículos), som (ligado/desligado), tela cheia no celular e aceleração automática no celular.
- O carro escolhido também fica salvo.

## Áudio

Tudo sintetizado, sem arquivos: som do motor que sobe de giro com a velocidade (com "trocas de marcha"), batida, e alerta de rival à vista.

## Introdução (lore do Nitroil)

- Vídeo de introdução de ~91 s exibido antes do menu: tela inicial com **ASSISTIR INTRODUÇÃO** / **PULAR PARA O MENU**, botão **PULAR ≫** durante o vídeo (Esc/Enter/Espaço também pulam) e **🎬 REVER INTRODUÇÃO** no menu.
- História de Ayrton: em 2088, meteoritos atingem uma plataforma no Atlântico e a reação com o petróleo gera o **Nitroil**, combustível de altíssima octanagem usado por corredores clandestinos. 6 artes em aquarela com legenda inferior, narração masculina grave em português e trilha cinematográfica original (pad sombrio + pulso grave + impacto no título).
- Arquivo `intro.mp4` (1280×720, ~7,6 MB) ao lado do `index.html`; versão completa 1920×1080 em `workspace/goals/desenvolvimento-do-street-pursuit/files/introducao-street-pursuit-narrada.mp4`. Cache do PWA inclui a intro para funcionar offline.

## Testes automatizados

`testes/teste-automatizado.js` roda o jogo num Chrome headless (CDP): abertura/intro, escolha de carro e cores fixas, opções, dirigir/frear, pausa, derrota aos 750 m, reiniciar run, polícia, carro preso, os 5 biomas com o cenário de cada um, túnel, vitória, prisão, simulação longa, pedais multitouch em viewport de celular e PWA — com captura de erros de console e prints em `testes/*.png`.

## Nitroil Rush (2027-01-02)

- O jogo foi renomeado de Street Pursuit para **Nitroil Rush** (título, menu, tela da intro e manifest). A lore agora se passa em **2038** e a intro abre com a Foto 0 (meteoritos sobre a cidade) com legenda inferior, sem a tela preta; narração pronuncia Nitroil como “Nitróiu”. SW local v16.
