# Portfólio · como encontrar um trabalho

A entrada continua em /projetos. Cabeçalho e rodapé globais da Tarefa 03 permanecem intactos. A abertura explica o papel da pesquisa, do design e da tecnologia. O acervo apresenta cada trabalho uma vez. O fechamento conecta as competências a Soluções, Academy e ao jogo educacional independente. A conversa com a LeFul começa em /contato.

## Cinco categorias editoriais

| Filtro | Parâmetro categoria | Critério | Build normal |
|---|---|---|---|
| Produtos próprios | product | Titularidade, responsável e disponibilidade demonstrados | 0 |
| Projetos e cases | case | Trabalho documentado e divulgação autorizada pelos envolvidos | 0 |
| Pesquisa e inovação | research | Pergunta de pesquisa, publicação ou iniciativa exploratória | 3 |
| Metodologias e ferramentas | method | Instrumento para decidir ou avaliar | 1 |
| Experiências educacionais | learning | Aprendizagem por prática, leitura ou jogo | 2 |

Um filtro vazio tem mensagem própria. Não é erro de conexão. A categoria principal organiza a consulta. Os links permitem explorar relações sem duplicar o objeto. A prévia local acrescenta Place Be a pesquisa e inovação, de forma provisória.

A seleção se mantém na URL. Exemplo de acesso direto em /projetos?categoria=method. A mudança substitui a entrada de histórico atual sem voltar ao topo. O botão Voltar do navegador recupera o filtro após uma visita à ficha. Todos remove o parâmetro. Valores desconhecidos resultam no conjunto completo.

## Dados e autorização

1. O loader usa publicContentOptions("projetos"). A leitura pública em src/lib/content.server.ts já restringe published a true e restricted a false. Não se consultam arquivos de cliente nem registros reservados.
2. projectsFrom exige novamente os dois estados explícitos, seção projects e conteúdo com título. Um Map por ID evita duplicação. Uma ficha sem registro público nunca aparece por existir na curadoria.
3. catalog.ts define a síntese permitida e as relações por ID. Campos livres de clientes, métricas, URL de mídia e alegações de propriedade não são reproduzidos na interface ou nos metadados de detalhe. O CMS continua sendo a origem da publicação e do título da URL. As sínteses e a abertura são editoriais e precisam de revisão de código para mudar. Não há nova tabela.
4. Um ID ausente ou retirado produz notFound. Registro público sem ficha revisada conserva o endereço com “Ficha em revisão” e noindex. A apresentação ampliada de Place Be depende de configuração local. Essas decisões de exibição não substituem RLS nem tornam confidencial um registro já público no CMS.

O destaque exige decisão explícita por ficha. Nenhum trabalho recebeu esse privilégio. Quando liberado, o item aparece na faixa de destaque e sai da grade de Todos. Em um recorte por categoria volta a integrar os resultados. A autorização para destaque deve ser registrada antes de habilitar featured.

Ver [classificação](PROJECT_CLASSIFICATION_04.md) e [modelo](PROJECT_DETAIL_TEMPLATE_04.md).
