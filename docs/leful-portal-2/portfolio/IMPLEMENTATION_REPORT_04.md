# Tarefa 04 · parecer para revisão

Base main 97960928f55719faa6104c62694770af52a24281. O próprio HEAD era o merge do PR #8, sem alterações posteriores na conferência. Branch feature/leful-portal-2-portfolio. Sem deploy ou integração automática.

## Decisão editorial

O catálogo consultado tem oito registros públicos. Seis receberam síntese temática. A narrativa Place Be é interna e a identidade de cliente permanece em revisão. Nenhum destaque de cliente ou produto próprio foi presumido. Em produção futura, novos registros sem curadoria também exibem aviso no endereço direto e não entram automaticamente na grade. Essa mudança, a dependência dos IDs do catálogo de origem e a substituição do antigo relato em /CasePlaceBe exigem revisão da direção.

- [Arquitetura](PORTFOLIO_ARCHITECTURE_04.md) · [Classificação de cada item](PROJECT_CLASSIFICATION_04.md)
- [Design](PORTFOLIO_DESIGN_04.md) · [Modelo de detalhe](PROJECT_DETAIL_TEMPLATE_04.md)
- [CADUX](CADUX_CASE_04.md) · [Place Be](PLACE_BE_CASE_04.md) · [Mídia e direitos](MEDIA_RIGHTS_REPORT_04.md)
- [Acessibilidade](ACCESSIBILITY_REPORT_04.md) · [Antes e depois](VISUAL_REGRESSION_04.md)

## Arquivos

Em src/routes, projetos.tsx passa a controlar o filtro, projetos_.$slug.tsx resolve por ID e CasePlaceBe.tsx usa o mesmo fluxo. Em src/components/portal2/portfolio, catalog.ts reúne curadoria e validação, loader.ts consulta conteúdo, ProjectPage.tsx reaproveita o cache e Portfolio.tsx oferece Portfolio, ProjectCard, Cover, ProjectDetail, trilha e aviso. portfolio.css delimita estilos, layers.svg é composição abstrata e portfolio.test.tsx cobre os novos comportamentos. A documentação contém dez relatórios e dezesseis imagens.

## Verificação

| Procedimento | Resultado |
|---|---|
| npm test | 140 testes em 16 arquivos, incluindo 132 anteriores e oito novos |
| TypeScript e ESLint | npx tsc --noEmit e lint dos oito arquivos TS/TSX passaram. Prettier nos módulos e na folha de estilo |
| npm run build | Vite e Nitro concluídos. Avisos de dependências e inputValidator legado. Busca no pacote compilado não encontrou a pergunta exclusiva da minuta |
| Chromium, axe e zoom | Doze combinações de página e largura sem violações apontadas pelas regras selecionadas. Zoom nativo e limitações no relatório específico |
| Fluxos | Teclado, filtro, retorno, recarga, título antigo com mesmo ID, detalhe inválido 404 e assunto CADUX no contato sem envio |
| Regressão | Home, Serviços, Academy, Jornada da Experiência, /CaseLivro e /CaseFotografiaEmpodera responderam 200. /admin/clientes exibiu acesso administrativo à sessão sem autenticação |
| Relações | Destinos de auditoria, workshops, recursos educacionais e programa Janelas responderam 200. Âncoras publicacoes e workshops encontradas na Academy |
| Separação de dados | Consultas públicas com published e restricted, exclusão adicional na apresentação e testes sintéticos com registro restrito, não publicado e campos que não devem aparecer |

Na primeira execução concorrente, um teste da Jornada excedeu o tempo e a nova asserção de publicação procurou o atributo no texto interno do link. A asserção passou a localizar o link pelo papel e nome. A suíte completa passou na repetição sem modificar jogos ou limites de tempo. O ensaio inicial de teclado também foi repetido respeitando o botão intermediário antes do cartão.

## Ambiente e limites

Desenvolvimento local com NODE_USE_ENV_PROXY=1. Compilado em 127.0.0.1:4292 com o [procedimento de leitura via Wrangler](../BUILD_PREVIEW_REPORT_01.md) da Etapa 01. Nenhum adaptador de produção adicionado. O build não valida a conectividade externa, o editor Lovable ou as permissões do ambiente publicado. Não foram examinados dados privados nem simulada sessão com privilégios. Sem alterações em banco, políticas, autenticação, dados de clientes, Academy, progresso, jogos ou identidade global.

## Próxima decisão

Validar fichas, direitos, papéis e endereços de serviços com responsáveis. Priorizar a documentação completa de um trabalho para o primeiro destaque. Validar a curadoria contra os IDs do ambiente de destino. Homologar o fluxo com tecnologias assistivas e conferir os metadados de origem antes de liberar Place Be ou imagens documentais. Avaliar em etapa futura como manter as aprovações no fluxo editorial sem depender de código.
