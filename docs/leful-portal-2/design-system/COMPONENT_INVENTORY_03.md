# Inventário de componentes e responsabilidades

| Origem | Decisão e contrato |
|---|---|
| src/routes/__root.tsx | Mantém AuthProvider, QueryClientProvider, skip link, Outlet, Toaster, pageAppearance e carregamento Bootstrap. Liga Chrome e CSS do piloto |
| src/lib/legacy-router.tsx | Link e useLocation preservam navegação interna, fragmentos, URLs externas e estado de contato |
| src/lib/auth-context.tsx | user e signOut continuam decidindo acesso visual e saída. Autorização segue nas rotas |
| src/lib/catalog-navigation.ts | catalogSlug, findCatalogItem, serviceDestination, caseDestination e servicePages preservam identidade e caminhos |
| content.functions.ts e components/admin/ContentError.tsx | Queries, agrupamento, falha, tentativa de recuperação e ausência continuam existentes |
| src/components/ui | Há Button, Card, Breadcrumb, Input e Alert. Mantidos para consumidores existentes. Os links do piloto usam a semântica de navegação e o adaptador atual, sem importar outro tema ou duplicar campos |
| portal2/Chrome.tsx | Navbar, Footer e assinatura compartilhada. Substituem a montagem dos dois componentes legados sem apagar seus arquivos |
| portal2/Elements.tsx | Action para destinos, Trail para contexto, Row para linhas textuais e Contact para fechamento |
| portal2/Home.tsx e Structure.tsx | Textos com fragmentos editáveis e composição axonométrica decorativa. Não dependem de imagens de clientes |
| portal2/Services.tsx e topics.ts | Agrupamento de registros publicados, resumo, detalhe e minuta condicionada ao desenvolvimento |
| portal2/portal.css | Variáveis, regras comuns e variações editoriais e comerciais delimitadas |
| src/test/portal2.test.tsx | Testes de interação, dados, destino, mensagem e limites do piloto |

Os arquivos portal2 ficam em src/components. As páginas antigas continuam em src/legacy. CatalogDetail continua atendendo projetos. BrandImage permanece nas páginas legadas. A assinatura do novo cabeçalho trata separadamente o caso de imagem que falha antes da hidratação para conservar o nome e o ícone já distribuído.
