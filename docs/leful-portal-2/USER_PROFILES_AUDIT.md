# Identidade, vínculos e acesso

**Evidência estática.** src/routes/_authenticated/route.tsx desativa SSR do grupo, verifica supabase.auth.getUser e encaminha a /auth com destino de retorno. admin.tsx também chama checkContentAdmin. src/integrations/supabase/auth-middleware.ts autentica funções protegidas. A guarda da tela não substitui verificação no servidor e RLS. O esquema lido é o versionado. Não houve consulta a contas, alteração de políticas ou simulação de um usuário privilegiado.

**Observação.** As 18 URLs privadas concretas consultadas sem sessão terminaram em /auth. O retorno de HTTP 200 nessa situação corresponde à tela de entrada. Nenhum painel interno foi fotografado ou homologado.

| Vínculo | Entrada e possibilidades observadas no código | Limite a validar |
|---|---|---|
| Público | Navegação institucional, materiais publicados, cadastro e jogo local | Não confundir com visitor |
| Conta com sessão | /minha-conta organiza destinos. /perfil usa profile.functions e profiles por titular | Confirmar retorno após login e recuperação de senha |
| student | /cadastro usa Supabase Auth. A matrícula exige login e curso publicado. O fluxo lê as matrículas da conta | Não inferir atribuição automática do papel pelo rótulo do formulário. O código de matrícula não exige exclusivamente student |
| visitor | Convidado. A função can_view_restricted inclui visitor | A autorização reservada é por conjunto de papéis, não uma lista individual de projetos |
| client | Cadastro administrativo, atalho para /cliente, tarefas, entregáveis e acesso reservado | O layout exige sessão. A consulta associa projetos ao client_id do titular. Verificar vazio para quem não tem vínculo |
| instructor | Previsto em app_role e roleHelp | Gestão de turmas aparece como reservada. Não foi localizada área docente dedicada |
| admin | Gestão de conteúdo, pessoas, cursos, arquivos, mensagens, clientes, manuais e apresentações | Testar separação entre administração, autoria e revisão antes de delegar funções |
| Colaborador | Nenhum papel genérico correspondente no enum examinado | Definir responsabilidades antes de criar um vínculo. Não conceder admin por conveniência |

## Uma pessoa, vários contextos

UNIQUE(user_id,role) em 0001 e rolesSchema em users-validation.ts permitem múltiplos papéis por conta. A migração 0003 acrescenta client. Minha conta prioriza a etiqueta administrativa, depois cliente e visitante, e oferece atalhos de forma cumulativa. A matrícula é outro vínculo, com unicidade por usuário e curso. Uma pessoa pode estudar e ser cliente. A interface deve deixar claras ambas as atividades e manter a identidade única. Atribuição e revogação efetiva não foram exercitadas.

## Fronteiras de dados

- 0000 limita o perfil ao próprio usuário nas operações descritas. Revisar edição e avatar em QA.
- 0003 relaciona projetos, tarefas e matrículas. 0004 distingue registros públicos e reservados, anexos de cliente, mensagens e LMS. A reserva de um item não equivale a sigilo contratual. Usar client_files para entregas particulares.
- 0005 protege restricted-media e condiciona a aprovação à tarefa concluída. O manipulador público assina apenas objetos de site-media. Confirmar visibilidade, expiração e revogação em ambiente controlado.
- admin.usuarios.tsx inclui gestão de papéis, contas e senhas. Propor revisão de ação sensível, confirmação acessível e trilha de auditoria sem expor segredos. Nenhum teste destrutivo integra esta análise.

## Aceite proposto

Com contas institucionais de teste autorizadas, verificar entrada, saída e retorno por perfil. Conferir titular de dois cursos e um contrato, cliente sem projeto, convidado sem matrícula e colaborador sem administração. Validar que cada contexto mostra apenas seus dados e que a troca de identidade remove dados da sessão anterior. Registrar resultados sem informações pessoais. Não considerar esta revisão uma certificação de segurança.
