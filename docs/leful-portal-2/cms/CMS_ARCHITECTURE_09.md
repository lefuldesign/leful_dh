# CMS integrado · arquitetura

Base 1784f2b, merge do PR #13. A auditoria estática [por campo](CONTENT_FIELD_INVENTORY_09.md) foi registrada antes da implementação. A comparação inclui os relatórios 00–08 e o mapa CMS_PREPARATION_08. A configuração institucional gerada permanece intacta.

## Percurso de uma edição

1. A rota administrativa carrega adminContentOptions. getAdminContent exige sessão e consulta has_role. ContentManager copia o registro selecionado. O editor semântico recebe apenas o objeto pageCopy de Home ou Academy.
2. editorialValues resolve o texto. Uma chave semântica presente prevalece. Na Home, um fragmento antigo personalizado ativa a recomposição de seu grupo. Sem personalização vale a redação da Tarefa 08. Cada publicação materializa a versão semântica completa junto dos campos legados reconhecidos. Alterar fragmentos antigos depois disso não altera a precedência.
3. A prévia local monta Home ou Academy em um documento isolado com estilos da aplicação. A página não envia o rascunho por URL ou para outra conta. As imagens de serviços seguem o fluxo separado de MediaField.
4. Publicar mescla alterações ao registro original. saveContentSchema e validateContent validam no serviço. saveContent exige administrador e updatePageTexts restringe o UPDATE por página e ID. O JSON substitui o anterior. Campos desconhecidos ao esquema não são preservados. Evitar duas edições simultâneas.
5. refreshContent invalida admin-content e public-content para a página. A leitura pública usa cliente anônimo e filtros de publicação. Uma nova navegação consulta a fonte. Não há difusão em tempo real para abas de terceiros nem expurgo garantido de CDN.

O código pressupõe que as colunas JSON existentes aceitem as chaves adicionais. Conferir em QA antes de integrar. Nenhuma nova tabela, alteração remota ou cópia do painel.
