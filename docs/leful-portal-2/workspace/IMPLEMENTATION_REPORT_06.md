# Portal 2.0 · Perfis e LeFul Workspace

Branch feature/leful-portal-2-workspace criada da main 968fd6e41ab4700cb0dbbd82ad60c059e1272250 após confirmar o merge do PR #10. Aguardando revisão da direção. Sem merge ou deploy.

## Entregas e testes

| Lote | Mudanças em src | Evidência |
|---|---|---|
| A | routes/auth, cadastro, reset-password, _authenticated/minha-conta e componentes AccountLinks, WorkspaceHeading, WorkspacePending | [Acesso](AUTH_EXPERIENCE_06.md), [conta](MY_ACCOUNT_DESIGN_06.md), cinco testes de vínculos e progresso |
| B | routes/_authenticated/cliente e components/portal/TaskBoard | [Cliente](CLIENT_WORKSPACE_06.md), quatro testes de vazio, aceite, arquivos, movimentação e falha |
| C | routes/_authenticated/admin e admin.clientes, quadro compartilhado e workspace.css isolado | [Gestão](PROJECT_MANAGEMENT_REVIEW_06.md), [instrutor e administração](INSTRUCTOR_ADMIN_REVIEW_06.md), dois testes de filtro e controles |

[Perfis e evidências](USER_ROLE_MATRIX_06.md) · [Privacidade](PRIVACY_SECURITY_REPORT_06.md) · [Acessibilidade](ACCESSIBILITY_REPORT_06.md) · [20 capturas](VISUAL_REGRESSION_06.md) · [Próximas decisões](WORKSPACE_ROADMAP_06.md).

A nomenclatura é proposta para aprovação. Foram mantidos os caminhos e o modelo de vínculo. A entrada distingue acesso à Academy de projeto contratado. As contas podem acumular atalhos. Não foi identificada área docente dedicada. Nenhuma alteração de banco, RLS, sessão, provedor, matrícula, certificado, dados de cliente, portfólio, Home, Serviços, Academy ou jogos.

## Reprodução e alcance

- npm test passou em 18 arquivos, 160 testes, incluindo os 149 anteriores e 11 novos de src/test/workspace.test.tsx. Os testes privados substituem consultas e mutações em memória.
- npx tsc --noEmit, ESLint dos módulos modificados, Prettier e npm run build passaram. Worker local pela configuração Nitro gerada em .output/server/wrangler.json. Sem publicação.
- Em perfil Chromium limpo, abrir individualmente as 18 URLs da matriz e conferir o destino /auth com redirect. Todos os casos passaram. A recuperação foi verificada sem solicitar e-mail.
- A revisão de interface cobre o conjunto sintético descrito nos relatórios. Sem conta autorizada de QA, não foi validado o ciclo de login real, isolamento entre clientes ou alterações de dados. A revisão estática das políticas versionadas não confirma o estado remoto.

**Decisão solicitada** — revisar linguagem e navegação, autorizar homologação segregada com identidades de teste e decidir sobre as evoluções futuras. A aprovação visual não substitui o aceite de privacidade.
