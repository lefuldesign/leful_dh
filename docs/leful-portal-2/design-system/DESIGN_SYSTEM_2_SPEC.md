# Design System 2.0 · especificação do piloto

O sistema usa o escopo .p2 em src/components/portal2/portal.css. A folha entra depois de Bootstrap, estilos legados e manuais. A raiz de conteúdo segue usando pageAppearance. Evitar aplicar .p2 a páginas inteiras de outras famílias sem revisão. Não há alteração de temas globais nem da identidade cadastrada.

## Cor e assinatura

Referências em /identidade-visual, BrandFoundations.tsx, [inventário](../DESIGN_SYSTEM_INVENTORY.md) e manual compartilhado. Grafite do manual #333333, azul sinal #019FDE e laranja complementar #EB5F2C. O briefing sugere #1E2229 e #009FE3. Nesta composição o primeiro é tinta estrutural, o azul do manual é sinal e o laranja legado pontua títulos grandes e divisores. Nenhum desses papéis homologa nova paleta oficial.

| Papel | Valor do piloto | Aplicação |
|---|---|---|
| --paper, --panel | #FFFFFF, #EFF5F7 | leitura e separação de planos |
| --ink, --quiet | #1E2229, #485560 | títulos, ação principal e corpo |
| --link, --focus | #075D85, #004C79 | link sublinhado, hover e contorno com separação branca |
| --signal, --energy | #019FDE, #EB5F2C | traços e composição gráfica. Nunca texto pequeno sobre branco |
| --rule | #BCC8CF | divisão decorativa. Ações têm contorno próprio |
| --danger, --success, --warning | #9E2424, #15603C, #804200 | erro, sucesso e aviso acompanhados por texto |
| Painel escuro | #1E2229 | títulos brancos, corpo #D4DCE2 e foco #FFB020 |

A assinatura verbal acompanha o ícone local já distribuído em public/favicon.png. Uma leitura assíncrona do descritor leful-official-identity.png.asset.json promove o original quando decodificado. A caixa usa object-fit contain. A imagem tem alt vazio junto ao nome legível do link. Não houve edição, reconstrução ou geração de arquivos de marca. Conferir assinatura completa e direitos na origem antes de homologar.

## Composição e interação

- Inter com Segoe UI e Arial de reserva. H1 fluido de 2,25 a 4,95 rem no desktop, H2 de 2 a 3,4 rem, títulos de ficha de 1,23 a 1,7 rem. Apoio de 1,1 a 1,38 rem. Corpo de 1,09 rem com entrelinha de 1,55. Rótulos monoespaçados marcam a sequência. Sem hifenização automática.
- Unidade de 8 px com raiz padrão, largura máxima de 80 rem, margem de 1,25 a 6 rem e respiro vertical de 3 a 7 rem. Duas colunas para pergunta e resposta. Leitura de apoio limitada a 43 caracteres tipográficos e corpo a 62 ch. Até 53 rem, blocos empilhados na ordem do documento.
- Ação principal grafite, secundária vazada e links de contexto sublinhados. Alvo de ação de 46 px e menu de 44 px na configuração padrão. Botões operam estados e links mudam destino. Anel externo de 3 px. Transições de cor em 180 ms, suspensas com movimento reduzido.
- Ficha aberta com divisor, número, necessidade, título e link descritivo. Usar article para serviço e section para necessidade. Evitar cliques aninhados. Trilha de navegação rotulada e página atual identificada.
- Campos de texto e área de mensagem têm borda escura e foco comum no escopo do piloto. Manter label explícito, ajuda ligada por aria-describedby e erro por aria-invalid. Reservar role=status para progresso e role=alert para falha. Os campos de Contato e autenticação permanecem nos sistemas anteriores.
- Em imagens editoriais preservar proporção, créditos e alternativa informativa. Para pesquisa visual independente da marca, Structure usa SVG decorativo sem interação. A narrativa correspondente está em HTML.
