# LeFul · leitura histórica da composição

## Evidências anteriores à Tarefa 03

- Em afafdd0 e 39769e5, src/legacy/pages/Home.jsx usa #inicio em grafite e banners distintos por largura. A primeira revisão reserva nove colunas de doze para a mídia a partir de md. Os arquivos históricos banner_home.png (1011 × 506), banner_home_mob.png (582 × 492) e secao2.png (456 × 348) puderam ser inspecionados diretamente nos caminhos públicos indicados pelo código.
- O banner laranja contém filete superior, triângulo de contorno voltado à esquerda, círculo e tipografia branca. O texto ocupa a região direita no desktop e avança para o centro no celular. A sombra sob a base sugere um plano suspenso.
- O par de triângulos aparece no grafismo de seção. Um grande plano cinza aponta para cima. O azul invertido fica à direita, com ponto acima e base visual comum. Integrar o par ao topo é uma interpretação desta direção, não uma reprodução literal da primeira tela.
- Na revisão imediatamente anterior a 702f45f, Home.tsx contém HeroCard e ShapesArt. O primeiro reconstrói o banner em SVG de 880 × 470. A grade reserva sete colunas em md, oito em lg. O layout móvel empilha um cartão quadrado e a mensagem. ShapesArt leva os triângulos às seções seguintes.
- A Tarefa 03 traz fundo claro, mensagem à esquerda, duas ações e axonometria de três pavimentos à direita. O título vem primeiro também em tela estreita. Preserve-se a hierarquia, a navegação e o conteúdo editável. Oportunidade visual para a Tarefa 08 — retomar a escala da mancha gráfica e a tensão entre direções opostas.

| Registro | Desktop | Celular |
|---|---|---|
| Antes da Tarefa 03 | [1440](../design-system/screenshots/antes-home-1440.jpg) | [390](../design-system/screenshots/antes-home-390.jpg) |
| Base visual 2.0 documentada na Tarefa 03 | [1440](../design-system/screenshots/depois-home-1440.jpg) | [390](../design-system/screenshots/depois-home-390.jpg) |

A [auditoria 00](../VISUAL_AUDIT.md) registra limites por falhas de carregamento. As imagens acima foram produzidas na etapa 03. Não são novas capturas da main.

## Leitura das referências visíveis na conversa

| Referência indicada pela direção | Observação visual | Critério |
|---|---|---|
| image_90fabdee.webp | Relevo, luz suave e espaço claro | Profundidade por planos, sem sombra sobre texto |
| image_865afc99.webp | Escala arquitetônica, assinatura e linhas finas | Manter assinatura inteira e tratá-la como aplicação conceitual |
| image_a02dde4a.webp | Conexões convergentes e base mineral | Limitar circuitos aos momentos de conexão |
| image_c8f2aa85.webp | Grafite e planos metálicos | Reservar contraste claro/escuro para separar famílias |
| Marca_LeFul0.webp | Símbolo isolado com casa, triângulo e ponto | Respeitar proporção, margem e integridade. Conferir canal alfa no arquivo |

Observação das imagens na conversa não comprova tipo, transparência, resolução nativa ou autorização de produção. Nenhum mockup equivale à matriz vetorial. A ocorrência de um PNG legado e o ponteiro oficial indisponível seguem documentados no [relatório 07](../homologation/BRAND_ASSET_REPORT_07.md).
