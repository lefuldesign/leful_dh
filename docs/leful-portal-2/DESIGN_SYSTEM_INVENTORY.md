# LeFul Design System · base para evolução

## Fontes de verdade e divergências

| Fonte | Evidência | Decisão sugerida |
|---|---|---|
| src/components/admin/BrandFoundations.tsx e IdentityManual | Amostras de sinalização, papelaria e peças. /identidade-visual é pública. /admin/identidade-visual compartilha o manual | Confrontar com os originais aprovados. roadmap.md ainda indica medidas provisórias |
| src/legacy/pages/DesignSystem.jsx | /admin/design-system reúne linguagem de implementação, referências e composição | Manter área interna para especificações e exemplos testados. Não expor administração no manual público |
| src/styles.css | Tokens semânticos OKLCH de :root e .dark, além da família --lf-brand-*. Títulos Oswald e corpo Inter | Separar cor da marca, função e estado. A existência de .dark não confirma tema integral |
| src/legacy/Styles/global.css e a11y-overrides.css | --primary-color #EB5F2C, --text-muted #7F8C8D, --brand-blue #0B6FA4, foco #FFB020 | Catalogar precedência antes de mapear aliases. Cinza sobre branco resulta em 3,48 e exige alternativa para texto comum |
| BrandPages.css, BrandSystem.css, Admin.css | pageAppearance por família, .lf-brand-book e ambiente interno | Manter composição local com escala comum de ritmo e legibilidade |
| Componentes | Navbar, Footer, BrandImage, ContentError, CatalogDetail, ContentManager, CoursePages, TaskBoard e 46 arquivos em src/components/ui | Medir uso real antes de reduzir duplicações. btn e Button, cartões Bootstrap e Card, campos nativos e Input são padrões paralelos |
| Ícones e fontes | FlatIcons adapta aliases para Lucide. Dependências react-icons e react-bootstrap-icons. O layout solicita Inter, Oswald, Montserrat, Open Sans, Roboto e Source Sans Pro | Auditar o uso antes de reduzir famílias. Ícone sem texto requer nome e foco. Preservar leitura com fontes substitutas |

## Cores de referência

Razões calculadas por luminância relativa sRGB para cores sólidas, sem opacidade. Texto comum requer 4,5 e grande 3. Componentes significativos exigem contraste adequado com adjacências, em geral 3. Não arredondar para aprovar.

| Cor | Branco | #1E2229 | Interpretação |
|---|---:|---:|---|
| #1E2229 | 15,96 | 1,00 | Grafite proposto e fundo do jogo |
| #009FE3 | 2,97 | 5,37 | Azul proposto. Texto grafite sobre azul é viável |
| #F57C00 | 2,70 | 5,90 | Ação proposta. Evitar legenda branca |
| #019FDE | 2,99 | 5,33 | Azul sinal do manual. Não alcança 3 com branco |
| #EB5F2C | 3,38 | 4,72 | Laranja criação existente. Branco normal falha |
| #0B6FA4 | 5,49 | 2,91 | Azul ação existente para branco |
| #333333 | 12,63 | — | Grafite do manual |
| #12171B | 18,04 | — | Noite do manual |

A tríade sugerida não coincide integralmente com o manual. Conservar amostras da marca e validar pares por função com a direção. Exemplo de especificação futura — ação azul escuro com texto branco em tela clara, ação laranja com texto grafite em superfície escura. Verificar contornos, hover, foco, seleção, erro, desabilitado, links visitados e fundos fotográficos.

## Cascata e implantação

__root.tsx carrega styles.css, fontes, Bootstrap, global, a11y-overrides, Admin, BrandPages e BrandSystem. A camada de acessibilidade não é literalmente a última. O conflito de .collapse com Tailwind está documentado em AGENTS e compensado para navbar-collapse. Estilos de rota podem persistir. Conferir ida e volta entre .servicos-page, .lf-gc, conta e portal, além de estilos inline que limitam temas. As classes de apresentação não são autorização.

1. Inventariar valores em uso e aprovar cores, fontes, áreas de respiro e variações de assinatura. Manter palavras inteiras sem hifenização automática.
2. Definir contratos de título, corpo, largura de leitura, espaçamento, grid, botão, link, entrada, alerta, tabela, imagem e vazio. Registrar combinações de tema e matriz de estados no manual interno.
3. Pilotar em uma família após aprovação. Comparar menu, retorno, foco e mensagens a 320, 390, 768 e 1440 px, 200% e cores forçadas.
4. Migrar por consumo, sem troca global de Bootstrap ou Tailwind. Aposentar aliases só após comprovar ausência de uso e preservar exceções de identidade de produtos.
