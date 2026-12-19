# Jornada da Experiência · LeFul Design House
## 1. Resumo executivo
Implementado e avaliado o motor individual da MIS-01. As duas personas podem vencer dentro do orçamento. Há divergências documentais para ratificação e bloqueio de escrita no GitHub. Arena fora desta entrega.

## 2. Diagnóstico da arquitetura
Portal React ^19.2.0, TanStack Start 1.168.61 e Router 1.170.42 com rotas por arquivo em src/routes. Query ^5.101.1 atende loaders e mutações. Componentes em src/components e páginas legadas JSX em src/legacy. Academy usa courses, course_units e course_lessons com slugs estáveis. Lovable Cloud e Supabase controlam perfis, autenticação, funções de servidor e RLS. Bootstrap e CSS de marca são globais. AGENTS.md preserva gerados, histórico, segredos, migrations e Drizzle. Mantidos os padrões de src/lib, TypeScript ^5.8.3 estrito ES2022, Zod ^4.6.7, Vitest 4.1.12 com jsdom, ESLint 9 e Vite/Nitro via configuração Lovable 2.28.0. Nenhuma dependência adicionada.

## 3. Controle de versão
lefuldesign/leful_dh, clone limpo da main 15aa0122cae1462685c7ee806e5ad099dfb20f48. Branch ausente na consulta inicial, criada localmente como feature/jornada-da-experiencia. Commit 6c30682 implementa o motor. O commit seguinte, “docs(jornada): registra auditoria, testes e balanceamento”, inclui este relatório. Push recusado com 403 para RenanBinda. A integração recusou criar a referência com ambas as contas. Main preservada, sem merge, PR, force push ou deploy.

## 4. Inventário de arquivos
Todos criados. D representa docs/jornada-da-experiencia e J representa src/lib/jornadaExperiencia.

|Caminho|Responsabilidade|Justificativa|
|---|---|---|
|D/{README,GDD,MANUAL,DESIGN_SYSTEM,GAME_ENGINE_SPEC,SCORING_RULES,ACCEPTANCE_TESTS,CODEX_INSTRUCTIONS}.md|Contrato original|Rastreabilidade|
|D/data/{dimensions,cards,personas,missions,situations,evidence,events,intentions,roles,achievements,affinity,synergies}.json|Universo original|Fonte única|
|J/catalog.ts|Esquemas e referências|Rejeitar dados inválidos|
|J/deck.ts|Sorteio e mão|Reprodução|
|J/scoring.ts|Rubricas e efeitos|Auditoria|
|J/engine.ts|Fases e economia|Atomicidade|
|J/index.ts|API, snapshot e relatório|Integração local|
|J/engine.test.ts|Vitest|Aceitação|
|J/simulation.ts e J/balance.ts|Políticas e agregação|Comparar estratégias|
|D/{IMPLEMENTATION_REPORT_01,TEST_REPORT_01,BALANCE_REPORT_01,TECHNICAL_DECISIONS,CHANGELOG}.md|Relatórios|Revisão e continuidade|

## 5. Arquitetura implementada
JSON → catalog → deck + scoring → engine → index → consumidor. simulation consome a API e balance agrega relatórios. Cada partida tem estado próprio. SITUATION → INVESTIGATION → STRATEGY → TWIST → CONSEQUENCE → CONQUEST → próximo território, revisita ou FINISHED. Passar permite ir diretamente à consequência. A expansão em equipes exigirá coordenação externa.

## 6. Mecânicas implementadas
|Módulo|Regra e teste em engine.test.ts|Situação|
|---|---|---|
|catalog|IDs, limites, relações, corrupção|Implementada|
|deck|xorshift32, Fisher-Yates, D6 orientativo, seis cartas|Implementada|
|engine|Fases, saldo, compras, trocas, descarte, confirmação única e passe sem RP|Implementada|
|engine|Duas evidências por visita, filtro de persona, seis habilidades de uso único, cinco eventos e adaptação|Implementada|
|scoring|PX, IQE, barreiras, sinergias, penalidades e mitigação em S04 e cenário sintético|Implementada com efeitos inacessíveis em S05|
|engine|Revisitas de 1 RP, melhor PX, conquistas por métricas e vitória nas duas personas|Implementada|
|index|Replay v1, snapshot inválido e relatório final|Implementada em memória e JSON|
|Interface|Armazenamento do navegador, reinício visual, acessibilidade e relatório visual|Pendente|

## 7. Dados do universo
Validados 5 dimensões, 15 cartas, 2 personas, 1 missão, 6 situações, 18 evidências, 5 eventos, 10 intenções, 6 papéis, 6 conquistas, 5 sinergias e matriz informativa de 10 × 5. Três barreiras. Nenhuma referência quebrada encontrada.

## 8. Pontuação e indicadores
PX = C + I + P + S + R. C vale 10 por evidência distinta até 20. I vale 20 se a intenção pertence à situação e à primeira carta efetiva na posição principal. P concede 15 pela principal efetiva em primaryCards e 5 por apoio efetivo até 25. S concede 5 por dimensão efetiva e 5 por par listado efetivo até 20. R concede 15 pela principal válida em primaryCards sem bloqueio de qualquer selecionada. Passe zero. Em S04, USA-04 e EMO-03 com INT-02 e duas evidências dão 20 + 20 + 20 + 15 + 15 = 90 PX e custam 3 RP em cartas. Em S05, USA-07 com INT-08 e uma evidência dá 65 PX.

IQE é a média exata de cinco indicadores limitados a 0–100. Exibir uma casa. Vitória exige seis territórios, IQE ≥ 75 e zero barreiras. Resolução exige I = 20 e resolver efetivo, com FUN-14 em B-06. Fase impede confirmação dupla. Cada par situação/carta produz efeito uma vez e só o melhor PX por território entra no total.

## 9. Demonstração de partida completa
Execute `bun src/lib/jornadaExperiencia/balance.ts` e consulte example nas duas linhas de barreiras. Semente 1, PAP-01, estratégia mantida em todas as rodadas. A coluna E mostra os sufixos das evidências de Marina e Rafael na ordem S01 a S06. INT e EVT usam os sufixos dos IDs. RP inclui investigação. E1 gratuita em S01 por habilidade e em S03 por evento.

|Território|E Marina/Rafael|D6|INT|Principal e apoios|EVT|RP gasto|PX|Δ ACE/USA/FUN/EMO/VAL|IQE|Resolve|Saldo|
|---|---|---|---|---|---|---|---|---|---|---|---|
|Descoberta|E1/E1|5|03|ACE-06, VAL-10, EMO-03|08|3|90|7/9/0/15/9|56|—|21|
|Acesso|E2/E3|2|01|ACE-01, ACE-06|30|5|70|19/10/0/4/0|62,6|B-02|16|
|Navegação|E1/E1|1|03|ACE-06, EMO-03|25|2|75|7/9/0/11/0|68|—|14|
|Utilização|E2/E3|3|08|USA-07, ACE-06, EMO-03|01|5|85|9/17/5/14/0|77|—|9|
|Desempenho|E2/E3|4|08|USA-07, EMO-03|03|4|75|2/10/5/12/0|82,8|B-05|5|
|Feedback|E2/E3|2|05|FUN-14, VAL-10|30|4|75|0/0/10/7/13|88,8|B-06|1|

Ambas terminam com 470 PX, IQE 88,8, 1 RP e nenhuma barreira aberta.

## 10. Resultados dos testes
Na linha de base passaram 57 testes em 8 arquivos. Depois passaram 78 em 9 arquivos, incluindo 21 novos. Sem reprovação ou teste ignorado na suíte final. TypeScript e build concluíram antes e depois. ESLint global falhou nas duas execuções com 2.384 erros e 10 avisos. ESLint isolado do motor passou. Cobertura não medida. Nenhuma regressão detectada pelas verificações executadas. A saída global do lint foi idêntica byte a byte. Ver TEST_REPORT_01.

## 11. Resultados das simulações
Foram 1.000 partidas, 100 sementes por combinação de persona e estratégia. A tabela vale separadamente para Marina e Rafael. Em conjunto ocorreram 200 vitórias, com médias de 347,91 PX, IQE 81,548 e consumo de 21,39 RP.

|Estratégia|Vitórias/100|PX médio|IQE médio|RP médio|B02/05/06 resolvidas|Revisitas|Passes|Visitas com bloqueio|
|---|---|---|---|---|---|---|---|---|
|aleatória|0|244,55|76,34|23,95|28/12/6|3|66|142|
|pertinência|0|430,00|83,80|24,00|100/100/0|0|100|0|
|economia|0|220,00|72,00|12,00|0/0/0|200|0|0|
|barreiras|100|470,00|88,80|23,00|100/100/100|0|0|0|
|multidimensional|0|375,00|86,80|24,00|100/0/0|0|100|0|

Só a política de barreiras venceu nesta amostra. A de pertinência esgotou o orçamento antes de Feedback. A multidimensional deixou duas barreiras abertas mesmo com IQE 86,8. O IQE aleatório variou de 63,8 a 88. Nas demais políticas o resultado foi constante porque a mão garante as opções pertinentes e o dado apenas orienta. Agentes conhecem os eventos fixos e usam PAP-01. Não há validação pedagógica ou evidência empírica. Frequências por carta e limites em BALANCE_REPORT_01.

## 12. Inconsistências metodológicas
|Impacto|Divergência e consequência|Tratamento proposto|
|---|---|---|
|Alto|Aceitação 1 espera 47. JSON e média exata produzem 48.|Aprovar correção do teste documental para 48.|
|Alto|Especificação cobra só efetivas. SCORING_RULES cobra também inadequadas e repetidas. Afeta saldo e revisitas.|Ratificar a rubrica específica aplicada. Bloqueadas continuam gratuitas.|
|Alto|EVT-03 fixo inviabiliza FUN-02 e FUN-03 e a dupla FUN-02/USA-07. Só USA-07 resolve B-05.|Avaliar variante de evento em estudo separado.|
|Médio|A rubrica S concede 5 por dimensão efetiva mesmo sem intenção coerente. O pedido veda bônus por mera diversidade.|Confirmar pertinência contextual, ausência de bloqueio e de repetição como filtro suficiente. Nenhum bônus por diversidade bruta.|
|Médio|O manual menciona passar por falta de RP sem definir um limiar. A especificação prevê passe zero.|Confirmar passe voluntário em estratégia ou após evento, sem reembolso.|
|Médio|Manual limita revisitas a dois territórios, sem definir se precisam ser distintos.|Confirmar até duas visitas extras inclusive ao mesmo território.|
|Baixo|A especificação usa INQUIRY e o pedido INVESTIGATION. O handoff prevê rota posterior.|Manter INVESTIGATION e adiar rota conforme o pedido.|
|Baixo|Não há falas de persona aprovadas.|Usar explicações factuais rotuladas como simulação, sem inventar declarações.|

## 13. Decisões técnicas
O contrato define os pesos, os custos e a vitória. O motor usa reducer puro, exceções sem mutação, estado por instância e replay canônico. O desconto ocorre ao confirmar. Reconsultar evidência conhecida não custa RP. Ações de prévia ocorrem antes da reviravolta. Essas interpretações estão detalhadas em TECHNICAL_DECISIONS. As propostas da seção 12 aguardam aprovação. Nenhum original alterado.

## 14. Riscos e pendências
Crítico — nenhum impedimento para concluir a missão. Alto — o 403 impede colaboração remota, requer permissão de escrita na branch. Médio — estratégias conhecem os eventos, testar com pessoas antes de inferir dificuldade. Baixo — snapshots reordenados podem ser recusados, conservar a forma serializada. Riscos metodológicos na seção 12.

## 15. Preparação para a próxima tarefa
Consumir start(Setup), reduce(State, Action), eligible, iqe, meetsGoal, serialize, restore e report pelo index. Tipos centrais incluem State, Round, Plan, Result, Phase, Action e GameReport. Comandos disponíveis são roll, investigate, strategy, plan, twist, swap, ability, confirm, pass, read, advance, revisit e finish. Ações inválidas lançam erro. Preservar o estado anterior e anunciar a mensagem. Não há emissor externo. Observar round.event, histórico, ledger e conquistas nas transições da seção 5. Renderizar apenas evidências reveladas. Restaurar no cliente e oferecer reinício se restore retornar null. O relatório reúne visitas, decisões, riscos, saldos, indicadores, resultado e recomendações. Testar foco, teclado, anúncio de consequência, contraste, zoom e alternativa ao arraste.

## 16. Parecer técnico final
**Apta com ressalvas.** Há caminho vencedor reproduzível para ambas as personas e 78 testes aprovados. A direção deve ratificar as divergências antes da arena. Nenhuma consequência simulada comprova acessibilidade real.
