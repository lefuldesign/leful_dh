# Responsividade e acessibilidade

Ensaio local em Chromium com Playwright. Após a hidratação, comparar scrollWidth e innerWidth, contar h1 e testar com axe-core nas regras wcag2a, wcag2aa, wcag21aa e wcag22aa.

| Amostra | Larguras CSS | Resultado |
|---|---|---|
| A, B e C em desenvolvimento | 1440, 768, 390, 320 | 12 respostas 200, um h1, sem transbordamento horizontal |
| Academy, Projetos, CADUX, Janelas, Serviços e Contato no Worker compilado | 1440, 768, 390, 320 | 24 respostas 200, um h1, sem transbordamento horizontal |

Em 1440 e 320, as 18 verificações finais retornaram zero violações nas regras selecionadas. No primeiro ensaio, a cascata prejudicava o contraste da ação da Academy e do selo de Contato. As regras locais foram ajustadas e a medição repetida.

Zoom nativo de 200% em janela de 1440 resultou em 720 px úteis e conteúdo de 720 nas oito vistas ensaiadas (todas acima exceto CADUX). Ensaio anterior ao ajuste final de contraste. Tab mostrou contorno sólido em Projetos nas três propostas e em Explorar os jogos na Academy. Com teclado, percorrer A → B → C → Serviços e acionar as duas chamadas e os cinco destinos da Academy com Enter. Os sete links internos chegaram a alvos únicos. O fluxo compilado também alcançou Serviços, Janelas e a primeira unidade.

O ensaio cobre as vistas iniciais e os caminhos descritos. Faltam leitor de tela real, aparelhos físicos, outros motores de navegador e validação humana dos estados autenticados. A automação não certifica conformidade integral.
