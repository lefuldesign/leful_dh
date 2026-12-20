# Acesso · lote A

/auth apresenta “Entrar na LeFul” e distingue cadastro educacional de vínculo contratado. Mantém Supabase Auth e signInWithPassword. Esqueci minha senha foca o e-mail, alterna o formulário e mantém a resposta genérica. O envio usa resetPasswordForEmail e /reset-password. Após a atualização, a chamada leva à conta comum. Administradores continuam acessando o painel pela conta.

/cadastro explica a diferença entre cadastro e matrícula. Preserva signUp, confirmação por e-mail e destino /minha-conta. Confirmar esse circuito em uma caixa de testes autorizada.

## Retorno

_authenticated/route.tsx mantém ssr desativado, consulta getUser e passa location.href a /auth quando necessário. A sessão existente e a entrada bem-sucedida usam getSafeRedirect de src/lib/auth.ts. Permanecem /minha-conta, /cliente, /perfil, /admin e seus destinos já enumerados (design-system, identidade-visual, servicos, projetos, academy, clientes e apresentacao). Outros caminhos, inclusive /conteudos-reservados, retornam à conta após login. Busca e fragmento são descartados pela função existente. Nenhum destino externo foi adicionado.

AuthProvider acompanha getUser e eventos do provedor, invalida o roteador e limpa o cache na ação explícita de saída. Não houve alteração de tokens, sessão ou provedores. Validar expiração, saída em outra aba e retorno após autenticação com contas de QA.
