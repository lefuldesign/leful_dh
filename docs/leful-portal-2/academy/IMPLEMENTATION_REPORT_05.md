# Portal 2.0 · Tarefa 05

Base main 368f2653b1360822414c36665fb0b28751dac9d0 após o PR #9 integrado. Branch feature/leful-portal-2-academy. Trabalho para revisão da direção, sem merge ou deploy.

## Escopo

- [Arquitetura](ACADEMY_ARCHITECTURE_05.md), [classificação](CONTENT_CLASSIFICATION_05.md) e [design](ACADEMY_DESIGN_05.md) orientam os cinco caminhos em /academy.
- [Modelo de curso](COURSE_PAGE_TEMPLATE_05.md), [tempos de Janelas](JANELAS_PILOT_05.md) e [unidade piloto](LEARNING_UNIT_TEMPLATE_05.md) cobrem /academy/cursos/janelas-para-o-futuro e o segmento inclusao-digital-seculo-xxi.
- [Legados](LEGACY_COURSES_REVIEW_05.md) e [fontes e jogos](PUBLICATIONS_AND_GAMES_05.md) delimitam o que está funcional.
- [Acessibilidade](ACCESSIBILITY_REPORT_05.md) e [comparações](VISUAL_REGRESSION_05.md) registram a homologação parcial.

Em src/components/portal2/academy, Academy.tsx, Course.tsx, Shared.tsx, catalog.ts, academy.css e academy.test.tsx reúnem as vistas, Card, Access, políticas de apresentação e testes. As entradas academy.index, academy.cursos.$curso.index e academy.cursos.$curso.$unidade mantêm os loaders. CoursePages.tsx conserva LessonMedia e o quiz. CursoGC.jsx, CursoAcessibilidade.jsx e os metadados de academy.gestao-do-conhecimento receberam ajustes editoriais. Sem alterações de banco, autenticação, RLS, progresso, notas, emissão de documentos, Workspace, CADUX ou motores.

## Validação reproduzível

1. Executar npm test (149 de 149 em 17 arquivos, 140 anteriores e nove novos), npx tsc --noEmit e npm run build. Todos passaram. Vite sinaliza módulos Node externalizados na cadeia de sanitize-html. Nenhuma mídia real de aula disponível para validar esse caminho.
2. ESLint do projeto passou sobre TS/TSX alterados. A configuração exclui JSX. Verificação complementar dos dois JSX com parser JSX e regras no-dupe-keys, no-unreachable, no-duplicate-case e no-constant-condition passou. Não equivale a lint completo do legado.
3. Servir .output/server/wrangler.json em Wrangler local com bindings públicos autorizados. Neste ambiente a saída de rede do worker foi intermediada pelo proxy do Node, limitada a GET do REST do Supabase autorizado. Leituras públicas responderam 200. Não houve teste de publicação. A marca oficial retornou 404 local.
4. Abrir as três rotas nas quatro larguras registradas. As 12 respostas foram 200. Testar /academy/janelas-para-o-futuro e o mesmo caminho com o slug da primeira unidade. Ambos retornaram 301 para os caminhos equivalentes sob /academy/cursos. Curso inexistente retornou 404. Projetos Janelas e CADUX responderam 200. Capturas da prévia anteriores à extração final dos helpers e à última revisão de textos legados. Percurso de teclado revalidado no build final.
5. Sem sessão, /minha-conta encaminhou o navegador para /auth, com o título legado “Acesso administrativo”. Revisar essa linguagem em tarefa própria. Não foi fornecida conta de teste autorizada. Os testes de omissão de campos na interface não comprovam isolamento entre sessões nem substituem testes de RLS.

## Decisão solicitada

Aprovar ou devolver a proposta de interface. Antes de anunciar uma turma, validar as 27h28 sem alocação, as 17 aulas sem recursos, modalidades, acompanhamento, matrícula, conclusão e eventuais certificados. Reconciliar a edição do livro, confirmar autoria do capítulo e direitos de reprodução. Rever a identidade no ambiente de destino e concluir a avaliação assistiva e autenticada. Esta entrega não habilita pesquisa com participantes.
