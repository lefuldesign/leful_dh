# Projetos e proposta LeFul Workspace

**Decisão central.** Um projeto contratado é privado por padrão. Um case público é uma peça editorial separada. A passagem entre esses mundos exige seleção de evidências, autorização e revisão.

| Contexto atual | Evidência no código | Limite |
|---|---|---|
| /projetos e /projetos/$slug | projetos, conteúdo publicado e detalhe de catálogo | Descrição e entregáveis narrados não são histórico operacional |
| /admin/projetos | ContentManager e adminContentOptions | Curadoria de portfólio e conteúdo reservado |
| /admin/clientes | Clientes, criação de projeto e TaskBoard via portal.functions | Operação aparece sob clientes, de descoberta difícil para quem procura projetos |
| /cliente | myAccountOptions, TaskBoard, totais e até três próximos prazos | Perspectiva do titular. Experiência real depende de sessão e dados de QA |

## Capacidades verificadas em 0003–0005, portal.functions.ts e TaskBoard.tsx

| Capacidade | Estado no código | Lacuna e proposta |
|---|---|---|
| Briefing e escopo | Título e descrição livres | Briefing com decisão, objetivos, limites, dependências e versão aceita |
| Etapas e tarefas | client_tasks com notas, posição, todo, doing e done | Uma coluna de estado não representa uma fase contratual. Agrupar por marco |
| Cronograma | due_date em projeto e tarefa | Datas de início, dependências e replanejamento com justificativa |
| Pessoas | Um client_id na ficha | Definir patrocinador, equipe e responsável por tarefa com permissões mínimas |
| Arquivos e entregas | client_files, link temporário e operações administrativas | Diferenciar arquivo auxiliar e entrega formal, manter versões, autor e classificação |
| Aprovação | approved_at e guarda de status done | Registrar versão avaliada, decisor, comentário, pedido de ajuste e reabertura |
| Comunicação | Notas na tarefa e canal institucional de contato | Mensagens gerais não equivalem a discussão privada por entrega |
| Histórico | Datas e estado atual | Linha de eventos com transições, sem reproduzir anexos em logs |
| Indicadores | Percentual por contagem de tarefas e próximos prazos | Separar concluído de aceito. Medir atrasos, bloqueios e tempo em revisão antes de estimar progresso de contrato |

## Arquitetura proposta

1. Conta → organização → contrato → projeto. A participação no projeto delimita o que cada pessoa vê. Manter um espaço de operação interna e uma vista de cliente.
2. Projeto → briefing versionado → marcos → tarefas. Cada marco explicita entrega esperada, responsável, prazo e critério de conclusão.
3. Entrega → versões → revisão → aceite ou ajuste. A decisão referencia exatamente o arquivo visto. Nova versão não herda aceite.
4. Painel do cliente prioriza decisões pendentes, prazos e entregas aceitas. Painel interno prioriza impedimentos e carga. Oferecer lista equivalente ao quadro para teclado e telas estreitas.
5. Encerramento → arquivo privado. Somente uma solicitação editorial autorizada pode originar um rascunho de case, com dados selecionados, sem copiar anexos automaticamente.

**Primeira entrega futura.** Clarificar os nomes Portfólio e Projetos de clientes e exibir decisões pendentes. Depois tratar marcos, versionamento e histórico. Adiar conversas em tempo real e indicadores complexos. Aceite com dois contratos de teste, uma pessoa em dois papéis, reabertura e revogação verificadas. Nenhuma dessas propostas foi implementada.
