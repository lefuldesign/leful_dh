# Portal 2.0 · Arquitetura da Informação e Design System 2.0

**Para revisão da direção.** Base main 88cc465f5f24fc795833cc1591b1635cad4ffdc2. PRs #6 e #7 confirmados como integrados antes da criação de feature/leful-portal-2-design-system. Entrega em branch, sem merge, deploy ou alteração do CMS.

## Guia de leitura

- [Especificação visual](DESIGN_SYSTEM_2_SPEC.md), [arquitetura](INFORMATION_ARCHITECTURE_03.md) e [componentes](COMPONENT_INVENTORY_03.md).
- [Home](HOME_REDESIGN_03.md), [Soluções e prévia S1](SERVICES_REDESIGN_03.md).
- [Comparações antes e depois](VISUAL_REGRESSION_03.md) e [acessibilidade](ACCESSIBILITY_REPORT_03.md).

## Mudanças

Em src/routes, __root.tsx liga a barra, rodapé e folha do piloto. index.tsx e servicos.tsx continuam usando loaders e novos componentes de apresentação. servicos_.$slug.tsx preserva a resolução por ID e usa resumo sem garantias para os tópicos mapeados. Em src/components/portal2 foram adicionados Chrome.tsx, Elements.tsx, Home.tsx, Structure.tsx, Services.tsx, topics.ts e portal.css. Em src/test foi adicionado portal2.test.tsx. A documentação registra oito textos e 14 capturas.

Mantidos os componentes antigos no repositório, as dependências, o carregamento de Bootstrap, Tailwind, os caminhos de navegação e a autorização vigente. Não houve alterações em banco, RLS, identidade de acesso, matrículas, progresso, jogos, regras de CADUX ou dados privados.

## Verificação

| Procedimento | Resultado |
|---|---|
| npm test | 132 testes em 15 arquivos, incluindo os 127 anteriores e cinco novos |
| npx tsc --noEmit | passou |
| ESLint dos 11 arquivos TypeScript e TSX modificados ou novos | passou |
| Prettier nos módulos e CSS | executado |
| npm run build | Vite e Nitro concluídos. Artefato Cloudflare em .output |
| Busca pelo texto de prévia nos JS e MJS compilados | marcador S1 ausente, confirmado também no DOM compilado |
| Navegação compilada | Menu → Soluções → auditoria → contato com assunto correto, sem envio |
| Responsividade e axe | três páginas em quatro larguras, resultados e limites em relatório próprio |

## Reprodução e decisões

Usar Node 24, variáveis autorizadas, dependências do projeto e os comandos de [prévia da Etapa 01](../BUILD_PREVIEW_REPORT_01.md). O ambiente exigiu saída via proxy. Em desenvolvimento foi usado NODE_USE_ENV_PROXY=1. Para o teste compilado foi usado o procedimento Wrangler existente, com porta local 4282 e leitura GET limitada ao Supabase. Não há novo adaptador no projeto. Isso não certifica conectividade do ambiente publicado.

Antes de integrar, revisar a redação dos resumos comerciais, o tratamento dos blocos antigos do CMS, o tom de laranja, a assinatura completa hospedada e as áreas privadas em QA. A direção deve decidir separadamente sobre a ficha S1. Não liberar a minuta por configuração de produção. Os testes não validam direitos de imagens ou autorização para cases.
