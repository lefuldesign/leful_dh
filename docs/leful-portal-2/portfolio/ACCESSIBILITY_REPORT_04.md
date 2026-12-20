# Acessibilidade · verificação amostral

WCAG 2.2 AA e ABNT NBR 17225:2025 orientaram a inspeção. Chromium local com Playwright, redução de movimento solicitada e axe-core após carregamento. Regras selecionadas pelas tags wcag2a, wcag2aa, wcag21aa e wcag22aa. Os resultados mostram violações reportadas / excesso horizontal do documento em px. O índice foi medido também com o registro de prévia visível.

| Rota em desenvolvimento | 320 | 390 | 768 | 1440 |
|---|---|---|---|---|
| /projetos | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| CADUX por ID | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Place Be por ID, prévia | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

## Testes complementares

- **Zoom nativo** — perfil temporário do Chromium com preferência de zoom padrão 200% (nível log 2 na base 1,2). Janela de 1440 px. No índice, CADUX e /CasePlaceBe o navegador reportou devicePixelRatio 2 e largura interna e de documento de 720 px. Sem ampliação CSS. Verificação de reflow complementada pelas capturas móveis. A raiz já usa recorte horizontal, portanto a largura sozinha não descarta todo recorte.
- **Operação** — botões nativos com nome, aria-pressed, aria-controls e seleção marcada por sinal e contraste. Em 390 px, Espaço ativou as cinco categorias, incluindo as duas vazias. Partindo de Metodologias, Tab passa pela categoria educacional e chega ao link CADUX. Enter abriu a ficha. Voltar e duas recargas recuperaram a seleção e um item após hidratação. A contagem pode ficar transitória durante a nova leitura.
- **Leitura** — trilha rotulada, H1 da página, H2 de acervo e H3 dos cartões. Na ficha, H2 para os blocos preenchidos. O grupo de filtros precede os resultados. role=status anuncia contagem e categoria. A imagem decorativa é redundante ao texto e usa alternativa vazia. CADUX carregou o SVG e Place Be usou capa sem imagem. Falha do SVG testada na suíte.
- **Contraste** — paleta herdada da [verificação 03](../design-system/ACCESSIBILITY_REPORT_03.md). Tinta sobre branco 15,96:1, texto secundário 7,65:1, foco sobre branco 9,09:1. O filtro ativo inverte o par principal. Cor não identifica sozinha o estado. As superfícies azuis e laranjas dos desenhos não contêm instruções.
- **Movimento** — duração computada de transição do link igual a 0 s com redução solicitada. Não há rotação automática de conteúdo.

Sem leitor de tela real, dispositivo móvel físico, validação de todos os estados possíveis de rede ou teste com participantes. A inspeção não certifica conformidade integral. Revisar orientação por leitor de tela, foco após mudanças de rota e preferências de contraste em homologação.
