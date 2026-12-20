# Responsividade e acessibilidade

## Refinamento para aceite

Chromium e Playwright no Worker local compilado. Home e Academy retornaram HTTP 200 com um h1 e largura do documento igual à janela em 320, 390, 768 e 1440 px. As [oito capturas finais](VISUAL_COMPARISON_08.md) mostram a primeira janela após hidratação. Não houve seletor ou link de composição.

Na primeira inspeção visual a descrição da Home herdava a cor de parágrafo padrão. O axe não apontou a falha. A regra específica agora garante #e3ebee sobre #1e2229. Conferimos a cor computada nas quatro larguras. A Academy usa branco. No build corrigido, axe-core retornou zero violações nas duas páginas em 320 e 1440 com os grupos wcag2a, wcag2aa, wcag21aa e wcag22aa.

Zoom nativo a 200% em janela de 1440 px resultou em 720 px úteis e 720 de conteúdo nas duas páginas. A navegação da Academy excedeu 20 segundos numa tentativa concorrente. A repetição isolada passou. Tab da primeira ação à segunda mostrou contorno sólido em Projetos e Explorar os jogos. Enter abriu Serviços, os sete atalhos internos da Academy, Janelas e a primeira unidade. Acesso público apenas.

Projetos, CADUX, Janelas, Serviços e Contato retornaram 200 nas quatro larguras com um h1 e sem rolagem horizontal antes do ajuste de cor restrito à Home. O axe sinalizou target-size na navegação de Janelas em 1440 e 320 na primeira varredura.
Na repetição isolada com espera de 4,5 s no build final, Janelas passou nas quatro larguras e o axe não reproduziu o alerta nos dois extremos. Manter a navegação durante o carregamento em observação. Sem validação em aparelhos físicos ou com leitores de tela reais.

## Histórico da rodada anterior · 7730e12

Ensaio local em Chromium com Playwright. Após a hidratação, comparar scrollWidth e innerWidth, contar h1 e testar com axe-core nas regras wcag2a, wcag2aa, wcag21aa e wcag22aa.

| Amostra | Larguras CSS | Resultado |
|---|---|---|
| A, B e C em desenvolvimento | 1440, 768, 390, 320 | 12 respostas 200, um h1, sem transbordamento horizontal |
| Academy, Projetos, CADUX, Janelas, Serviços e Contato no Worker compilado | 1440, 768, 390, 320 | 24 respostas 200, um h1, sem transbordamento horizontal |

Em 1440 e 320, as 18 verificações finais retornaram zero violações nas regras selecionadas. No primeiro ensaio, a cascata prejudicava o contraste da ação da Academy e do selo de Contato. As regras locais foram ajustadas e a medição repetida.

Zoom nativo de 200% em janela de 1440 resultou em 720 px úteis e conteúdo de 720 nas oito vistas ensaiadas (todas acima exceto CADUX). Ensaio anterior ao ajuste final de contraste. Tab mostrou contorno sólido em Projetos nas três propostas e em Explorar os jogos na Academy. Com teclado, percorrer A → B → C → Serviços e acionar as duas chamadas e os cinco destinos da Academy com Enter. Os sete links internos chegaram a alvos únicos. O fluxo compilado também alcançou Serviços, Janelas e a primeira unidade.

O ensaio cobre as vistas iniciais e os caminhos descritos. Faltam leitor de tela real, aparelhos físicos, outros motores de navegador e validação humana dos estados autenticados. A automação não certifica conformidade integral.
