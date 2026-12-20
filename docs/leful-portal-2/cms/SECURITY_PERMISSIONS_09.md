# Segurança e permissões · homologação pendente

ContentManager utiliza getAdminContent, saveContent e deleteContent. O serviço exige requireSupabaseAuth e requireContentAdmin com RPC has_role para admin. O fluxo de cursos também verifica administrador. O cliente público lê por published e, quando aplicável, restricted falso. page_texts é público. O validador recusa reserva em serviços e textos, e publicação falsa para pageCopy. O serviço confere ID e página no UPDATE. Não enviar dados privados a esses registros.

A prévia é criada depois da leitura administrativa e usa apenas valores locais do formulário. iframe com scripts bloqueados, documento inerte e nenhuma rota de compartilhamento. Nenhuma chave privilegiada no editor. Campos novos usam React como texto, lista de valores ou destinos validados, sem interpretação de marcação.

A aplicação depende do servidor Storage e de políticas efetivas para listar, enviar e excluir. A busca adicional no painel exige a leitura administrativa dos conjuntos. Não é uma barreira de autorização. Não há diretório de migrações SQL disponível neste checkout para comprovar as políticas em execução. Não alteramos autenticação, buckets, permissões, banco ou credenciais.

## Matriz para QA segregado

1. Anônimo e conta comum devem falhar na leitura administrativa, criação, edição, publicação, exclusão e operações administrativas de Storage. Verificar a resposta do serviço e a ausência de efeito.
2. Administrador autorizado deve conseguir as operações em registros sintéticos. Verificar cache em outra sessão, acesso direto, retirada e retenção dos vínculos.
3. Duas contas de clientes distintas devem acessar apenas suas entregas. Validar expiração de URLs e ausência de referências privadas em resposta anônima.
4. Registrar ambiente, SHA, perfis sem identificação pessoal e resultados. Sem contas ou ambiente dedicados nesta execução. Permanecem os [impedimentos 07](../homologation/FINAL_READINESS_REPORT_07.md).
