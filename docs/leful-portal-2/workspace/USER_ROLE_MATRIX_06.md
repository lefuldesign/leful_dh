# Perfil × área × funcionalidade × permissão observada × evidência × pendência

Levantamento anterior à implementação sobre 968fd6e. Evidência estática do código e das migrações versionadas. Ocultar um controle não concede nem revoga acesso.

| Perfil | Área | Funcionalidade | Permissão observada | Evidência | Pendência |
|---|---|---|---|---|---|
| Anônimo | /auth, /cadastro, /reset-password | Entrada, cadastro de estudante e recuperação | Públicas, troca de senha depende de sessão de recuperação | routes/auth, cadastro, reset-password | Confirmar e-mail em QA |
| Sessão | /minha-conta, /perfil | Dados próprios e atalhos acumulados | getUser, vínculo por user_id | _authenticated/route, auth-context, profile.functions, 0000 | Troca de conta |
| student ou outra conta elegível | Minha conta e Academy | Matrícula, unidades, progresso manual | Curso publicado, matrícula do titular | portal.functions, enrollCourse e markUnitDone, 0003 | Validar retomada |
| visitor, client, admin | /conteudos-reservados | Acervo reservado | can_view_restricted por papel | 0004–0005, content.functions | Revogação e cache |
| client | /cliente | Projetos, tarefas, datas e arquivos | Rota exige sessão. getMyAccount filtra client_id e project_id. Atalho usa papel client | portal.functions, cp_select, ct_select, cf_select | Isolamento A/B |
| Titular ou admin | TaskBoard | Adicionar, mover e aprovar | Políticas de tarefa, aprovação em done. Exclusão administrativa | 0003–0005, moveTask, approveTask, deleteTask | Reabertura e concorrência |
| Titular ou admin | Arquivos | Download temporário | Leitura autorizada antes de assinar. Envio e remoção administrativos | getClientFileUrl, registerClientFile, deleteClientFile | Expiração e acesso cruzado |
| instructor | Conta | Recursos comuns e cursos próprios | Papel previsto sem painel de turma verificado | users-validation, árvore de rotas | Definir escopo docente |
| admin | /admin/clientes | Contas, projetos, filtro e quadros | checkContentAdmin e requireContentAdmin | admin.tsx, listClients, createClientProject | QA interno |
| admin | /admin/projetos, /admin/mensagens | Portfólio editorial e mensagens institucionais | Guarda administrativa | admin.projetos, admin.mensagens | Não há chat por tarefa |

Outras rotas sob /admin incluem academy, apresentacao, cursos, design-system, epub, identidade-visual, institucional, midias, servicos e usuarios. Não há área própria para responsável de tarefa. Vínculos coexistem segundo 0001 e 0003. Rever [perfis](../USER_PROFILES_AUDIT.md) e [gestão](../PROJECT_MANAGEMENT_AUDIT.md) ao expandir o modelo.
