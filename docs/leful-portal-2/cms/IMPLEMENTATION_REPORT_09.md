# Tarefa 09 · parecer para revisão

Base main 1784f2b. Branch feature/leful-portal-2-cms. O critério de editar e rever conteúdo foi demonstrado em integração simulada. Aceite operacional depende de uma sessão administrativa autorizada em QA.

| Lote | Entrega | Limite |
|---|---|---|
| A | [54 campos da Home](INSTITUTIONAL_CONTENT_09.md), edição por seções, prévia isolada, publicação explícita, avisos de saída e atualização de consultas | Sobre, Manifesto e Contato seguem com editor anterior e sem prévia equivalente |
| B | [Serviços e portfólio](SERVICES_PORTFOLIO_09.md), categoria, detalhe, capa e controle de exposição | Fichas e permissões de divulgação pendentes |
| C | [Academy](ACADEMY_CONTENT_MANAGEMENT_09.md), cinco campos de abertura, prévia e conferência de aulas | Sem alterações pedagógicas ou gestão completa de vínculos |
| D | [Mídia](MEDIA_LIBRARY_09.md), localização de referências e confirmação em duas etapas | Sem índice transacional, gestão completa de direitos ou seleção visual integrada. Marca estática conferida em 09B.2 |

Para operar, seguir o [guia do editor](ADMIN_EDITOR_EXPERIENCE_09.md) e o [fluxo de publicação](EDITORIAL_WORKFLOW_09.md). Consultar [inventário](CONTENT_FIELD_INVENTORY_09.md), [arquitetura](CMS_ARCHITECTURE_09.md), [testes e capturas](TEST_REPORT_09.md), [permissões](SECURITY_PERMISSIONS_09.md) e [propostas separadas](DATA_MIGRATION_PROPOSALS_09.md).

O diff inclui normalização pelo Prettier de módulos existentes, especialmente CourseManager. Não houve merge, deploy ou gravação remota no Supabase. A liberação continua condicionada à homologação 07 e à aprovação da direção.

## Atualização 09B.2

A branch do PR #14 incorporou main ef88dce sobre o CMS 176dcb9 sem conflitos. Os dois históricos foram preservados. A substituição dos apontadores pela pasta public/brand veio da main. Nenhum arquivo da marca ou do favicon foi alterado pelo CMS. [Resultados da validação](TEST_REPORT_09.md).

A direção informou que o portal ainda funciona apenas em prévia. O próximo aceite exige confirmar a versão carregada no Lovable e autorização específica antes de alterar registros. page_texts publica imediatamente no backend conectado. Conferir recuperação e preservar o JSON anterior antes de qualquer ensaio de escrita. Usar dados sintéticos e validar o isolamento de usuários. Nenhum teste de escrita remota nesta rodada.
