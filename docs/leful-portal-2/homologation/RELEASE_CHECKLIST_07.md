# Roteiro de publicação · não executar sem nova autorização

V build local e suíte. P homologação pública. R rede padrão local e assinatura visual. B isolamento e infraestrutura de destino. N publicação. Esta lista não concede autorização.

## Antes da janela

- [ ] Direção nomeia responsáveis de infraestrutura, segurança, QA, conteúdo, acessibilidade e operação. Registrar aprovação da revisão exata, horário e responsável pela reversão.
- [ ] Infraestrutura confirma domínio, projeto Lovable, Worker e ambientes de destino. Validar sincronização da main antes de qualquer merge. Não inferir destino pelo nome gerado do Worker.
- [ ] Registrar revisão estável anterior, artefato Nitro, versão do Worker, mapeamento de rotas, versões de bindings e ativos, política de cache e capacidade de restauração. Confirmar backup vigente do provedor. Sem migração de banco nesta entrega.
- [ ] Confirmar VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY no build. Conferir SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY no servidor. Validar SUPABASE_SERVICE_ROLE_KEY exclusivamente no servidor para serviços que já dependem dela. Não copiar valores em PR ou logs. Conferir origens de autenticação, retorno /reset-password e confirmação /minha-conta, buckets e notificação opcional resend-email.
- [ ] Testar o Worker em pré-produção sem o intermediário de laboratório. Conferir SSR, REST, certificados, marca, referências e arquivos privados isolados.
- [ ] Segurança assina [isolamento](CLIENT_ISOLATION_REPORT_07.md). QA aprova sessões, expiração e retornos. Conteúdo e direção validam direitos, cases, escopo e cursos. Acessibilidade verifica fluxos essenciais com tecnologia assistiva.
- [ ] Operações valida alertas de 5xx, latência, falha de leitura e autenticação, sem identificação pessoal. Confirmar contato de plantão, linha de base e acesso à versão anterior.

## Ordem após aprovação expressa

1. Conferir SHA e árvore, dependências travadas, suíte, lint, TypeScript, build e artefato aprovado. Não publicar a prévia local nem seu transporte de rede.
2. Preparar bindings e ativos no ambiente de destino. Promover a revisão pelo processo oficial, de forma gradual se houver suporte. Monitorar desde o primeiro acesso.
3. Executar os [percursos](REGRESSION_REPORT_07.md), incluindo URL direta, retorno, recarga, imagem oficial como PNG e 404. Testar contato apenas com solicitação de QA aprovada e confirmar persistência separadamente da notificação.
4. Usar contas autorizadas para login, logout, painel correto e separação A/B. Não usar clientes reais. Diante de divergência seguir o [rollback](ROLLBACK_PLAN_07.md).
5. Registrar resultado sem segredos na abertura, após 15 e 60 minutos e no dia seguinte. Direção encerra a janela somente após revisão de erros, latência e acesso.
