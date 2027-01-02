# Changelog

## v2.0.0
- Campanha Blacklist com checkpoint: cada rival derrotado salva o progresso; perder tenta de novo contra o mesmo rival, nascendo direto no bioma dele.
- Economia em CR: recompensa por rival derrotado e conversão dos pontos da corrida em CR ao terminar, ganhando ou perdendo.
- Frota de 11 tipos de veículo do jogador (Furgão, Minivan, Hatch, Picape, Perua, Sedã, SUV, Muscle, Conversível, Tuner e Luxury), cada um com modelo 3D, cor fixa, rodas próprias e barras de performance. Só o Furgão começa desbloqueado; os demais são comprados com CR na garagem.
- Oficina de upgrades: Motor, Turbo, Pneus e Tanque Nitroil, 5 níveis por carro.
- Rival escala de 42 até ~78 m/s no #1, exigindo carros melhores e upgrades no fim da campanha.
- Prestígio ao derrotar o #1: a Blacklist recomeça com rivais mais rápidos, mantendo carros e upgrades.
- Progressão salva no navegador (`sp_prog`), com opção de reiniciar a carreira na garagem.

## v1.7.0
- Batida em ônibus parado ou veículo quebrado zera a velocidade.
- Sub-passos só na simulação; cenário, túneis, efeitos e HUD uma vez por quadro.
- Batida em cruzamento penaliza uma vez por contato.
- Menos alocações no laço do tráfego.
- Resolução volta a subir quando o FPS se recupera.
- Three.js com cópia local de reserva (`three.min.js`), sem unpkg.
- Perder o foco da janela não pausa mais (esconder a aba ainda pausa).
- `sw.js` com rede primeiro e cache versionado.
- Removida variável sem uso.

## v1.6.0
- Novo menu principal: JOGAR, OPÇÕES GRÁFICAS e MECÂNICAS.
- Ao jogar, tela de escolha de carro com 3 tipos (Tuner, Muscle e Luxury), com estatísticas e prévia 3D giratória.
- Opções gráficas: qualidade, distância de visão, clima/hora e efeito de velocidade.
- Mecânicas: dificuldade, sensibilidade da direção e densidade do tráfego.
- Tráfego com larguras, posições na faixa e oscilações variadas (e nova van), para a linha amarela deixar de ser um caminho seguro.

## v1.5.2
- Corrigido: tráfego e rivais atravessavam ônibus parados e veículos quebrados (agora param atrás deles); tráfego não nasce mais dentro de obstáculos e obstáculos não se empilham.
- Corrigido: após bater em um obstáculo, o jogador é colocado na linha entre faixas e a polícia mantém a distância (sem BUSTED injusto).
- Celular: botões NITRO e FREIO na tela.
- Corrigido: teclas ficavam presas ao trocar de janela.
- Corrigido: avisos "map parameter is undefined" no console.
- Desempenho: HUD só atualiza quando o valor muda, cache de elementos, menos recompilação de materiais, resolução limitada em telas pequenas.
- Removido código morto.

## v1.5.1
- Corrigido: jogador ficava preso após bater em ônibus parado ou veículo quebrado (agora é reposicionado ao lado do obstáculo e a direção responde parado).

## v1.5.0
- Paradas de ônibus com ônibus parados e veículos quebrados na faixa do canto (batida zera a velocidade).
- Novas texturas para veículos e construções.

## v1.4.0
- Aviso sonoro e aura ao avistar o rival da vez.
- Rivais com modelos variados (esportivos, sedans, hatches, picapes).
- Polícia só entra após derrotar o primeiro rival; duas faixas da esquerda em mão contrária.

## v1.3.0
- 10 rivais na Blacklist com cores e adesivos únicos; cenário muda de forma gradual.
- Tráfego variado (ônibus, caminhões, sedans, picapes, hatches) sem sobreposição; rivais colidem com tráfego.

## v1.2.0
- Itens na pista (estrela, pneu, N₂O), zonas de cenário, impactos de colisão e radar da polícia.

## v1.1.0
- Placar com recorde salvo, rivais com modelos próprios, nitro por quase-batidas, limite de 300 km/h.

## v1.0.0
- Primeira versão: corrida 3D, polícia, tráfego e Blacklist.
