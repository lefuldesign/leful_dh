# Acesso e troca de sessão

Estados do [plano](INTEGRATED_QA_PLAN_07.md). **V** em navegador local anônimo. **P** para revisão do código e testes unitários. **B** para sessões de QA. **N** para chamadas autenticadas reais. **R** no cache inicial, corrigido nos cenários sintéticos.

## Matriz para ambiente segregado

| Perfil | Resultado a conferir por URL e serviço | Estado |
|---|---|---|
| Anônimo | Ajuda pública, sem painel, destino encaminhado à entrada | V nas rotas abaixo |
| Visitante autenticado | Perfil próprio e acervo reservado conforme papel visitor, sem administração | B |
| Estudante | Matrícula e progresso do titular. Não dar conclusão pela abertura | B |
| Instrutor | Vínculos próprios. Sem administração, turma ou dados de terceiros pelo papel isolado | B |
| Cliente A | Projetos A e recursos autorizados, sem B | B |
| Cliente B | Projetos B e recursos autorizados, sem A | B |
| Administrador | Painel e operações explicitamente permitidas. Revalidar após revogação | B |
| Múltiplos vínculos | Cursos e projetos próprios juntos. Retirar apenas um vínculo em QA e revalidar | B |

Aplicar a cada sessão autorizada uma sequência comum. Entrar a partir do destino solicitado, conferir retorno permitido por getSafeRedirect e fallback /minha-conta. Comparar atalhos e abertura direta, conteúdo da conta, projetos, tarefas, aprovações, arquivos, links temporários, cursos e progresso. Confirmar via operações de leitura e escrita com dados de QA. Sair, voltar, recarregar, inspecionar limpeza de cache e alternar titular inclusive em outra aba. Confirmar revogação. Registrar o papel, ação, decisão e resultado sem identificadores.

## Resultados

- As 18 entradas diretas em Chromium sem sessão redirecionaram para /auth preservando o caminho em redirect. Foram /minha-conta, /perfil, /cliente, /conteudos-reservados, /admin e os filhos academy, apresentacao, clientes, cursos, design-system, epub, identidade-visual, institucional, mensagens, midias, projetos, servicos e usuarios. O primeiro ensaio excedeu o tempo de espera durante pressão de memória. A repetição em perfil limpo completou 18/18. Não significa que todos os caminhos estejam na lista de retorno pós-login.
- Em /auth, Enter em recuperação focou o e-mail. /reset-password sem link válido mostrou nova solicitação. Sem envio ou criação de conta.
- Antes da correção, três de quatro testes de componentes falharam. A notificação SIGNED_OUT fora da ação explícita e a troca de identificador preservavam as chaves my-account e admin-clients. A resposta inicial de getUser podia sobrescrever evento posterior. Foi reproduzida retenção em memória com valores sintéticos. Não houve observação de dados de outro titular real.
- AuthProvider limpa o QueryClient na saída ou mudança de identidade, ignora resposta inicial obsoleta e mantém o cache em evento repetido do mesmo titular. O layout privado só monta o conteúdo se o contexto corresponder ao titular verificado pela guarda e remonta ao mudar de identidade. A verificação no serviço e as políticas existentes permanecem indispensáveis. Quatro testes unitários passaram. Rodar npx vitest run src/test/session-boundary.test.tsx.
- O novo bloqueio visual enquanto as identidades divergem exige teste de recuperação de sessão e de carregamento prolongado em QA. Ainda validar respostas em trânsito, cache do roteador, histórico, outras abas e revogação sem mudança de ID.

Consultar [matriz 06](../workspace/USER_ROLE_MATRIX_06.md) e [isolamento](CLIENT_ISOLATION_REPORT_07.md).
