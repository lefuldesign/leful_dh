# Parecer para a direção · Portal LeFul 2.0

**Não apto para publicação integral.** A revisão de código pode prosseguir. Não liberar o Workspace com dados reais. Não foi produzido incidente comprovado de acesso cruzado. A evidência exigida para excluir esse risco ainda falta.

| Impacto | Estado | Evidência e ação para liberar |
|---|---|---|
| P0 · isolamento | B | Segurança deve executar [A/B](CLIENT_ISOLATION_REPORT_07.md) e validar revogação, sessão e downloads. Login real e escritas N |
| P0 · disponibilidade essencial | R local, B destino | [Worker padrão](INFRASTRUCTURE_REPORT_07.md) com 500 em conteúdo dinâmico. Validar SSR sem intermediário no destino. Não inferir queda de produção |
| P0 · retenção de cache privado | R inicial, V nos testes, P integrado | A limpeza de cache e a reação a eventos fora de ordem foram corrigidas. Repetir com sessões reais autorizadas |
| P1 · marca | R | Caminho oficial retorna 404 local e HTML no domínio institucional. Restaurar e conferir o PNG original |
| P1 · acessibilidade | V nas correções, P no conjunto | Erros do contato e 404 corrigidos. Revalidar com leitor de tela e áreas autenticadas |
| P1 · oferta integral de Janelas | B | Programa consultável. Disponibilizar materiais e justificar 27h28 antes de anunciar oferta plena |
| P2 · editorial | P | Reconciliar edição 2025/2026, confirmar autoria, direitos e condições das ofertas |
| P2 · operação | B | Validar observabilidade, reversão e a separação entre falha de leitura e vazio administrativo já registrada na etapa 06 |
| P3 · desenvolvimento | V | ESLint sinaliza Fast Refresh por exportações mistas. Sem erro de compilação |

**V** — 165 testes em 20 arquivos, TypeScript, build, lint sem erros, 18 rotas anônimas e oito retestes de contraste. **P** — navegação institucional, comercial e educacional em ambiente local com saída controlada. **N** — produção, rollback real, envio de contatos e atividades com participantes.

A direção pode avaliar uma liberação pública separada somente após comprovar isolamento operacional das áreas privadas, resolver a infraestrutura e a identidade, confirmar conteúdo e validar a revisão candidata. Esta branch não cria mecanismo de liberação parcial. Não houve merge, deploy, mudança de credenciais, banco, permissões, RLS ou motores.

Consultar [plano e legenda](INTEGRATED_QA_PLAN_07.md), [regressão](REGRESSION_REPORT_07.md), [checklist](RELEASE_CHECKLIST_07.md) e [reversão](ROLLBACK_PLAN_07.md).
