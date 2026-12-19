# Mesa de aprovação editorial

**Situação geral — aguardando decisão.** Os responsáveis indicados são papéis sugeridos. A direção deve designar as pessoas e registrar as decisões. A aprovação desta documentação não libera alterações no portal.

## Como interpretar as fontes

- **C · confirmado** — existe o conteúdo ou comportamento indicado. A confirmação se limita ao objeto observado.
- **D · declarado** — consta do material de origem. Exige documento ou demonstração para validar a alegação.
- **P · proposta** — nova redação, agrupamento ou exemplo. Toda minuta desta pasta é P, inclusive quando baseada em C.
- **R · reservado para revisão** — não usar publicamente até obter a evidência especificada.

**Base** — main 0b79bcc0d3723a7531aa19a07e9e28107105e27d com a [auditoria 00](../PORTAL_AUDIT_00.md). O [PR #6](https://github.com/lefuldesign/leful_dh/pull/6) estava aberto em 0672a7d ao iniciar. Foram consultados os [resultados de estabilização](https://github.com/lefuldesign/leful_dh/blob/0672a7d2cf9c483158846928103217768e0fb3c2/docs/leful-portal-2/STABILIZATION_REPORT_01.md) sem incorporar aquele código.

**Conferência pública da Tarefa 02** — leitura anônima via GET, com chave publicável e sem gravação. Em servicos, projetos e academy_itens foi aplicado published=true e, nas duas últimas, restricted=false. Compararam-se seções e títulos com o inventário. Em page_texts foram examinadas as seis entradas. Home, Sobre e Manifesto não trouxeram texto preenchido na leitura inicial, por isso adotaram-se também os padrões JSX. Nas demais, confrontaram-se chamadas de abertura. A leitura de courses publicada foi seguida das unidades e aulas vinculadas. Trata-se de um recorte mutável, sem auditoria de registros privados ou certificação de produção. Revalidar antes da implantação.

## Decisões por destino

| ID e fonte | Grau e destino | Decisão necessária | Revisor proposto |
|---|---|---|---|
| B1 · parecer 00 e briefing | C identidade, P redação · Home e Sobre | Aprovar mensagem, três pilares e públicos | Direção estratégica |
| E1 · matriz editorial | P · portal inteiro | Adotar guia, critérios de evidência e grafia dos nomes | Direção criativa e edição |
| H1 · Home.tsx | C origem, P abertura · / | Conferir destaques e limites dos fragmentos | Edição |
| H2 · Sobre.jsx | C origem, P processo · /sobre | Confirmar práticas de escuta e entrega | Direção e projetos |
| H3 · Manifesto.jsx e Politica.jsx | C princípios, P síntese · /manifesto | Preservar compromissos. Resolver título de privacidade em src/routes/politica.tsx diante do conteúdo de acessibilidade em /politica | Direção e responsável pela política |
| H4 · Servicos.jsx | C cadastro, P texto · /servicos | Confirmar prioridades S1–S9 | Comercial |
| H5 · Projetos.jsx | C títulos, P introdução · /projetos | Liberar somente fichas com evidência | Curadoria |
| H6 · Academy.jsx | C catálogo, P texto · /academy | Validar os dois destinos de leitura | Coordenação |
| S1–S3 · 23, 25, 27–30, 35, 37, 39–41 e páginas específicas | D escopos, P agrupamento · /servicos | Validar amostra, métodos, capacidade técnica e condições de pesquisa. R para promessas jurídicas | Técnica, comercial e jurídico |
| S4–S6 · páginas legadas | C páginas, P oferta · /servicos | Confirmar disponibilidade, responsável, diferenciação e ficha principal | Comercial e design |
| S7–S9 · 24, 26, 36, 38, 42 e páginas legadas | D modalidades, P agrupamento · /servicos | Autorizar produção, formação, mediação por IA e licenças separadamente | Educação e tecnologia |
| P1 e P6 · projetos 55 e 57 | C referência, R uso · projetos e Academy | Edição CADUX, titularidade, facilitação da Jornada da Acessibilidade | Autores e direção |
| P2 · rota própria e documentação 03E | C jogo, P destaque · Academy | Autorizar chamada educacional separada de qualquer piloto | Responsável pelo jogo |
| P3–P5 · 61, 56 e 60 | C registro, D produto · projetos | Grafia Place Be, versão, autoria e acesso de cada solução | Produto |
| P7 e P10 · 62 e arquivo | R cases · projetos | Obter autorização nominal, material e limites de exposição | Projetos e titulares |
| P8 e P9 · 58–59 e 75–81 | D vínculo e bibliografia · pesquisa | Confirmar crédito e fonte primária por obra | Pesquisa |
| A1 · nove itens públicos | C cadastro, P categorias · Academy | Aprovar classificação, nomenclatura e disponibilidade | Coordenação |
| A2–A3 · Janelas e unidades | C contagem, R oferta completa · curso e unidade | Compor carga, testar arquivos, atividade, matrícula e acesso | Coordenação e QA |
| A4–A5 · CursoGC e CursoAcessibilidade | C páginas, R certificação · programas | Confirmar módulos faltantes, docentes e condições | Coordenação e emissor |
| M1–M2 · identidade e serviços | R peças · Home e Serviços | Original, licença, legibilidade e resolução | Direção de arte |
| M3–M4 · produtos e cases | R peças · projetos | Versão, consentimento e documentação de cena | Produto e titulares |
| M5–M6 · Academy e Janelas | R peças · formação | Direitos de capa, alternativas e arquivos reais | Coordenação e editora |

## Registro de uma decisão

Copiar uma linha por item ou peça. Desdobrar grupos quando houver decisões diferentes. Não registrar autorizações pessoais neste repositório.

| ID | Revisão da minuta | Decisão | Escopo aprovado e ressalvas | Evidência em local autorizado | Papel responsável e data | Revalidar em |
|---|---|---|---|---|---|---|
| B1 | PR da Tarefa 02 | Pendente | Mensagem e pilares | A indicar | A designar | Antes de H1 |

Usar pendente, aprovado, devolver para revisão ou suspenso. Aprovar o título de um serviço não libera automaticamente prazo, preço, case ou mídia.
