# Roadmap de decisões e entregas

## Priorização proposta

Escala ordinal. A alto, M médio, B baixo. Experiência, comercial, operação, acessibilidade e segurança indicam impacto potencial. Segurança inclui privacidade. Não são medições de perda de receita ou vulnerabilidades confirmadas. P0 bloqueia validação ou divulgação do item, P1 compromete uma tarefa central e P2 melhora sustentabilidade. Esforço P pequeno, M médio, G grande. Confirmar estimativas com a equipe.

| Problema | Gravidade | Experiência | Comercial | Operação | Acessibilidade | Segurança | Esforço | Dependência e responsável sugerido |
|---|---|---|---|---|---|---|---|---|
| Prévia padrão sem entrada Nitro | P0 | A | M | A | M | B | P | Engenharia · decisão do PR 4 |
| 500 em conteúdo público local | P0 | A | A | A | A | M | M | Plataforma · rede e projeto autorizado |
| Alegações jurídicas e certificação pendentes | P0 | A | A | A | M | B | M | Direção editorial · fontes e validação |
| Piloto sem liberações | P0 para coleta | A | B | A | A | A | M | Direção de pesquisa · termo, tecnologias assistivas e autorizações |
| Interiores e isolamento sem ensaio por vínculo | P0 para ampliar acesso | A | A | A | M | A | M | Administração e QA · contas segregadas |
| Imagens indisponíveis na prévia | P1 | A | A | M | A | M | M | Marca · origem, CDN e direitos |
| Nome acessível e contraste de ações | P1 | A | A | M | A | B | M | Design e front-end · pares e rótulos |
| Entrada comunica exclusividade administrativa | P1 | A | A | A | M | M | P | Produto · fluxo aprovado por perfil |
| Ofertas e cases com taxonomias concorrentes | P1 | A | A | M | M | M | G | Comercial · revisão dos registros e consentimentos |
| Currículo sem material comprovado | P1 | A | A | A | A | M | G | Academy · autores e plano de produção |
| URLs paralelas e ausência com 200 | P1 | M | A | M | B | B | M | SEO · mapa de links e compatibilidade |
| Portfólio e execução confundidos | P1 | A | M | A | M | A | G | Operação · política de papéis e entregas |
| Cascata e padrões duplicados | P2 | M | M | A | A | B | G | Design System · inventário por família |
| Lint herdado encobre regressões | P2 | M | B | A | M | B | G | Engenharia · trilha independente por módulo |

## Sequência após aprovação

| Etapa | Entrega incremental | Critério para avançar |
|---|---|---|
| 01 · Confiabilidade | Rever PR 4 isoladamente. Validar Lovable, serviços externos e carga de recursos. Registrar linha de base navegável | Jornada preservada, sete páginas e LMS com resposta correta em ambiente autorizado, imagens essenciais verificadas e estado de erro testado |
| 02 · Verdade editorial | Conferir o catálogo vivo, promessas, direitos e destinos. Estabelecer donos por conteúdo | Cada oferta ativa tem escopo, evidência, titular, data de revisão e ação. Itens não comprovados ficam fora da pauta de publicação |
| 03 · Navegação e linguagem visual | Testar árvore por tarefa e aprovar família de cores e controles. Piloto de componentes em um fluxo comercial | Localizar uma solução e abrir contato com teclado e voz. Conferir zoom, foco e contraste sem regressão nas outras famílias |
| 04 · Soluções e portfólio | Validar uma cadeia completa serviço → case → contato e regras de conteúdo privado | Referências válidas nas duas direções, autoria autorizada e nenhuma cópia de arquivo privado |
| 05 · Conta e Academy | Clarificar acesso. Entregar uma trilha completa antes de listar as seguintes | Conta mista encontra curso e projeto. Matrícula e retomada verificadas. Estados de material ausente explícitos |
| 06 · Workspace | Experimentar um contrato, marco, entrega e aceite versionado em ambiente de QA | Duas organizações de teste isoladas, reabertura registrada e navegação sem arrastar |
| 07 · Escala | Expandir componentes e conteúdos por lote com inventário de mudanças | Testes de rotas, acessibilidade manual, desempenho e revisão de regressões por lote |

Iniciar em paralelo a manutenção de lint em branch própria, sem formatação global. Definir metas de desempenho após medir páginas saudáveis. Usar como indicadores futuros conclusão de tarefa, recuperação de erro, localização de conteúdo e tempo para revisar uma entrega. Não atribuir conversão, satisfação ou aprendizagem às mudanças sem estudo apropriado. A autorização de pesquisa da Jornada segue fluxo próprio.
