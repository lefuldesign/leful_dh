# Privacidade e limites da homologação

## Evidências executadas

Chromium em perfil temporário, sem sessão, contra o Worker compilado local. Somente GET local permitido no ensaio anônimo. Abertura direta de /minha-conta, /cliente, /perfil, /conteudos-reservados, /admin e dos 13 filhos administrativos da [matriz](USER_ROLE_MATRIX_06.md). As 18 URLs terminaram em /auth com o caminho solicitado em redirect. Verificado o título de entrada no DOM. Esta observação não testa a autorização de uma chamada autenticada nem garante retorno a caminhos fora da lista segura.

O ensaio de apresentação usou componentes isolados em Vitest, com funções substituídas localmente e registros inventados de demonstração. O HTML foi examinado em navegador sem autenticação. Nenhum desvio de guarda foi introduzido na aplicação. Não foram usados clientes reais, contas privilegiadas, service role em testes, arquivos privados, envios de e-mail ou mutações remotas.

## Revisão estática

- O contexto de autenticação atualiza a sessão e a rota pai chama getUser. O middleware requireSupabaseAuth protege as funções. admin.tsx acrescenta checkContentAdmin. listClients verifica requireContentAdmin antes das consultas internas.
- getMyAccount relaciona papéis e matrículas ao usuário, restringe projetos por client_id e usa os IDs retornados para tarefas e arquivos. A interface mantém o recorte por projeto. O atalho por papel não é uma barreira de segurança.
- A autorização de tarefas e arquivos depende também de RLS. Examinar cp_select, ct_select, ct_insert, ct_update, ct_delete e cf_select nas migrações 0003–0005. A leitura de client_files usa o cliente da sessão antes de o serviço existente assinar por 300 segundos. Não embutir URL no HTML nem copiá-la para diagnósticos.
- A query my-account tem chave compartilhada. A saída explícita limpa cache. Validar troca de identidade, expiração, revogação e navegação entre abas antes do aceite. Políticas implantadas não foram inspecionadas remotamente.

## Condição para homologação

Em ambiente autorizado, preparar estudante, dois clientes com contratos distintos, instrutor, visitante autenticado e administrador. Verificar em sessões isoladas o acesso positivo a cada registro próprio. Com recursos sintéticos de QA, confirmar que a leitura direta e as operações autorizadas de teste não retornam nem modificam dados do outro titular, inclusive arquivos e progresso. Repetir após troca de conta, revogação e expiração do link. Registrar apenas resultado por cenário. Confirmar ausência de dados residuais no retorno do navegador. Interromper diante de exposição inesperada.

**Pendente** — separação A/B, acesso administrativo real, combinações de papéis, login bem-sucedido, fluxos de recuperação e revogação. Não aprovar uso com dados reais com base apenas nestes testes. Nenhuma política, serviço ou permissão mudou.
