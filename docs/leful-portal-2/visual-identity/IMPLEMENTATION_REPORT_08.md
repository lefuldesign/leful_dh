# Entrega 08 · Em avaliação criativa

Base lefuldesign/leful_dh, main 4fb97af após integração do PR #12. Branch feature/leful-portal-2-expressao-visual. Sem merge ou deploy.

- Home e EssenceHero entregam [A como padrão](HOMEPAGE_CONCEPTS_08.md). O acesso com ?composicao=b também preservou A. Seletor e alternância experimental removidos. A assinatura do cabeçalho segue independente.
- [Oito capturas finais e arquivo da rodada inicial](VISUAL_COMPARISON_08.md). A direção escolheu a referência de desenvolvimento. O aceite visual final e a liberação de produção seguem pendentes.
- expression/Graphics e concepts.css implementam a [biblioteca](GRAPHIC_ELEMENTS_LIBRARY_08.md). Services, Portfolio, Course e portal.css aplicam detalhes do [sistema 2.1](DESIGN_SYSTEM_2_1.md). BrandPages.css trata o destaque de Contato.
- Academy e academy.css implementam a [abertura educacional](ACADEMY_EXPERIENCE_08.md). Essas mudanças e os detalhes internos entram no build da branch.
- [Mapa para a Tarefa 09](CMS_PREPARATION_08.md) baseado no código. Nenhuma escrita no painel, alteração de banco, RLS, autenticação, permissões, bindings, Workspace, progresso ou jogos.

## Evidência técnica

npm test passou em 21 arquivos, 170 testes incluindo cinco em expression.test.tsx que cobrem SSR, separação entre arte e título, personalização da chamada, narrativa e âncoras. npx tsc --noEmit, ESLint dos TSX alterados e npm run build concluídos com sucesso. Wrangler com .output/server/wrangler.json para o compilado. Transporte local autorizado para leitura REST pública por proxy, sem alteração de infraestrutura. [Resultados de navegação, zoom e axe](RESPONSIVE_ACCESSIBILITY_08.md).

## Limites

Todos os bloqueios da Tarefa 07 continuam abertos, inclusive infraestrutura, validação com contas A/B, recurso oficial /__l5e com 404 e direitos de uso, conferência das 17 aulas e 27h28 de Janelas e tecnologias assistivas. A navegação até uma unidade não comprova acesso às aulas indisponíveis. A homologação local não atesta o ambiente publicado. A entrega depende de revisão criativa e técnica.
