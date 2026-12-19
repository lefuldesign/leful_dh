# Acessibilidade · Jornada 03B

## Operação

O controle Focar na arena usa botão nativo, nome estável e aria-pressed. Uma região de status anuncia a visualização e informa o atalho de saída. Com um diálogo aberto, o primeiro Escape fecha a consulta e mantém a arena. Fora de diálogos, Escape restaura a navegação e posiciona o foco no controle de modo. A saída por Portal restaura os componentes institucionais. O link LeFul leva à página institucional. A aplicação não depende de permissão de tela cheia.

A navegação com Tab, Enter, Espaço, setas e Escape foi exercitada do portal ao relatório com redução de movimento em Chromium. O roteiro confirmou o retorno após o manual e após sair do foco. Na mão, os botões de consulta preservam o título visível, o papel, o código e o custo. A seleção informa principal e apoios em texto e por estado pressionado, sem arraste. O painel dimensional, o radar ampliado, a lista dos seis territórios e a tabela do relatório complementam os gráficos.

## Inspeção e correções

- axe-core 4.14.1 no escopo .je-game, com tags wcag2a, wcag2aa, wcag21a, wcag21aa e wcag22aa. A primeira passagem encontrou divergência entre texto e nome acessível na consulta e dois controles parcialmente cobertos na Conquista. O nome agora deriva do conteúdo do botão. O alinhamento da etapa e o espaço reservado para a Conquista foram ajustados.
- A repetição terminou sem violações detectadas em 20 estados, do portal ao relatório, incluindo os dois modos, seleção, evento, detalhe, manual e radar. Houve resultados inconclusivos de contraste em SVG e fundos compostos.
- Conferência por luminância relativa sRGB em pares nominais. Botão de foco ativo #14191F sobre #60CFFF com razão 9,98 para 1. Contorno #FFB65C sobre #18212C com 9,36 para 1. Custo #F4F6F8 sobre #141F2C com 15,36 para 1. Apoio #A2E4FF sobre #172534 com 11,16 para 1. Texto territorial #F4F6F8 sobre #192C3D com 13,20 para 1. Essas medições não cobrem todos os pixels de gradientes.
- Zoom de 200% no Chromium com janela de 1440 × 900 resultou em 720 CSS px de largura, sem excesso horizontal da região em 12 verificações. O roteiro de reflow cobre as cinco larguras nos dois modos, preservação da intenção e das duas cartas, abertura do detalhe, Escape e retorno de foco. A 320 px as cartas ficam em uma coluna. Janelas baixas usam a barra em fluxo normal.

## Limites

Os resultados vêm de Chromium automatizado e inspeção das telas. Não houve testes de leitura por NVDA, VoiceOver ou outro leitor real, nem de Safari, Firefox ou toque em aparelhos físicos. A existência de uma região viva não comprova o anúncio em cada combinação de navegador e leitor. Validar especialmente os anúncios, a ordem entre áreas e a descoberta do controle em ampliação. Não se declara conformidade integral.
