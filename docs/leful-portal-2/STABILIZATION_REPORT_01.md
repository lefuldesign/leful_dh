# Etapa 01 · Estabilização do portal

**Homologação parcial.** As nove entradas são verificáveis com conteúdo real no Worker compilado com saída pelo proxy autorizado. Ainda falta homologar a saída padrão do Worker na rede de destino e resolver mídia externa. Não houve publicação em produção.

A main estava em be91368. Após autorização, o GitHub integrou #5 (82136f0, somente auditoria) em 0300cdc e #4 (b98c76c, prévia e revisão 03E) em 0b79bcc por merge com histórico. A branch feature/leful-portal-2-estabilizacao partiu desse último commit. Nenhuma duplicação do script de prévia.

## Alterações e decisão

- O componente compartilhado de falha deixa de sugerir acesso administrativo. Foca o título, anuncia a falha, informa a tentativa em andamento, evita repetir a ação em paralelo e permite voltar ao início. A ausência de conteúdo oferece saída própria. O texto neutro também aparece nas telas privadas que usam o componente. Permissões intactas.
- A página de emergência SSR oferece recuperação em português. A rota curinga agora lança notFound e conserva a apresentação de página ausente, inclusive quando uma imagem inexiste.
- Os 500 de dependência continuam visíveis. A mudança de transporte no ensaio isolou a causa ambiental. Não se introduziu proxy de aplicação, conteúdo artificial ou retorno 200 para falhas.
- Nenhuma edição de ofertas, arquivos de marca, regras de negócio, Jornada, CADUX, Academy, Workspace, tabelas ou políticas.

Antes da aprovação final, validar o acesso de saída no ambiente de homologação, conferir os dois repositórios de mídia com o responsável e testar as áreas autenticadas com contas autorizadas. Não inferir disponibilidade de produção a partir do ensaio.

[Rotas](ROUTE_HEALTH_REPORT_01.md) · [Dependências](CONTENT_DEPENDENCIES_REPORT_01.md) · [Prévia reproduzível](BUILD_PREVIEW_REPORT_01.md) · [Regressão](REGRESSION_REPORT_01.md)
