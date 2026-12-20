# Preparação para a Tarefa 09 · Mapa editorial

Inventário estático da main 4fb97af. A leitura do código indica capacidade do painel. Não comprova configuração remota, permissões implantadas ou aprovação dos conteúdos. Nenhuma gravação, sessão privilegiada ou mudança de esquema.

| Superfície | Gestão e fonte atuais | Limites da edição e próxima verificação |
|---|---|---|
| Home, Sobre, Manifesto e Contato | /admin/institucional, institutional-config.ts, page_texts | Campos existentes são atualizados por página. Em portal2/Home.tsx os grupos 1–4 e 5–11 usam redação padrão até detectar personalização. Validar o grupo inteiro. Pilares, estrutura e parte dos rótulos são fixos. |
| Serviços e detalhes | /admin/servicos, ContentManager, servicos e textos da página | JSON por seção, ordenação e published. Conferir campo a campo quais títulos, descrições e destinos chegam à nova apresentação e quais vêm de componentes. |
| Portfólio e projetos | /admin/projetos, projetos, ContentManager | published e restricted distinguem a vitrine do acervo. portal2/portfolio/catalog.ts acrescenta curadoria por ID, relações, categorias e resumos. Nunca importar client_projects para a vitrine. |
| Produtos | Mesmo catálogo de projetos | Produtos são classificação editorial. Revisar CADUX, Janelas e Place Be com autorização individual. Manter a prévia de Place Be separada. Evitar duplicar registros. |
| Publicações, oficinas, modelos | /admin/academy, academy_itens | O agrupamento lê publicacoes, workshops e modelos. Em portal2/academy/Academy.tsx as fichas bibliográficas complementares dependem da URL. Títulos de seções, chamadas e links de jogos têm regras no código. |
| Cursos | /admin/cursos, CourseManager, courses | published controla a exibição. Disponibilidade, público e texto específico de Janelas ainda incluem decisões em Course.tsx e catalog.ts. Os dois programas legados usam páginas próprias. |
| Unidades e aulas | CourseManager, course_units, course_lessons | Relações por ID, position, objetivos, tópicos, atividades e materiais. Conservar slugs, links e progresso. Conferir recursos, legendas e carga antes da divulgação. |
| Imagens e documentos | /admin/midias, MediaField e src/lib/media.ts | Separar site-media, restricted-media e anexos de clientes. O manifesto da identidade, favicon e grafismos locais seguem outro ciclo. Registrar titularidade, licença, alternativa e validade. |
| Links e ações | content-config.ts, content-validation.ts, institutional-config.ts e componentes | A Home lê text_058 e text_023. Navegação global, relações de projeto, âncoras e parte das ações da Academy são locais. Verificar links externos, fragmentos e destinos legados. |

## Ciclo e autorização

- Conferir src/lib/content.server.ts e content.functions.ts. O carregamento público de serviços filtra published. Projetos e Academy também exigem restricted falso. Acervo reservado segue consulta separada. A interface administrativa não substitui o controle no servidor.
- Em course.server.ts e course.functions.ts, o curso publicado determina a árvore consultada. Antes de editar uma aula, verificar se ela ficará visível imediatamente. Não presumir revisão individual ou publicação programada.
- Rotas sob _authenticated/admin verificam checkContentAdmin. Operações administrativas exigem autenticação e controle de administração no serviço. Não inferir acesso de instrutor a partir do nome do papel. Conferir políticas implantadas com QA autorizado.
- Manter a consulta pública e a administrativa coerentes após edição. Para cada campo, documentar origem, prioridade entre padrão e personalização, prévia, cache, efeito da despublicação e recuperação.

## Ordem proposta para a próxima etapa

1. Criar inventário de campos realmente consumidos, incluindo campos antigos que ainda aparecem no editor. Priorizar título, apoio, ações e mídia principal. Indicar ao editor o que é fixo.
2. Em QA segregado, editar uma cópia de cada tipo, comparar prévia, publicação e recarga direta. Exercitar retirada e restauração sem tocar em registros reais.
3. Validar créditos, alternativas, vínculos de portfólio, referência bibliográfica e autorização comercial com os responsáveis. Impedir que publicação de programa implique turma aberta.
4. Decidir com a direção quais escolhas gráficas devem ser variantes aprovadas. Evitar campos livres de HTML, CSS ou SVG. Reutilizar o painel, validações e serviços atuais. Qualquer alteração estrutural ou de permissão requer avaliação separada.

Referências complementares em [aprovação editorial](../strategy/CONTENT_APPROVAL_MATRIX.md), [Home 03](../design-system/HOME_REDESIGN_03.md) e [isolamento](../homologation/CLIENT_ISOLATION_REPORT_07.md).
