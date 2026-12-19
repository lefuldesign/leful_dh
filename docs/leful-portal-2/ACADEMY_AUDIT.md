# Academy · diagnóstico curricular

## Catálogo de partida

Migração 0001, academy_itens. Estado inicial publicado. Revisar o registro vivo e a restrição antes de divulgar. Modelos e artigos não equivalem a matrícula.

| Linha | Grupo | Item | Tipo ou aplicação | Ano ou modalidade |
|---|---|---|---|---|
| 75 | publicacoes | Theoretical Model and Playful Practice: A Pathway to Digital Accessibility | Artigo em Periódico (Qualis A2) | 2025 |
| 76 | publicacoes | Janelas para o Futuro: Acessibilidade Digital e Tecnologias para a Inclusão | Livro Publicado | 2026 |
| 77 | publicacoes | Integração da Norma ABNT NBR 17225:2025 e o CADUX: Caminhos para a Inclusão e Experiência de Uso | Capítulo de Livro | 2025 |
| 78 | publicacoes | CADUX - Cartas de Acessibilidade Digital para Experiência de Uso | Artigo em Periódico (Qualis A3) | 2024 |
| 79 | modelos | Framework CADUX (5 Dimensões de UX) | Auditorias de experiência, discovery de produto e esteira de UI/UX corporativa. | — |
| 80 | modelos | Sistemas Inteligentes de Mediação (SIM) | Ambientes virtuais de aprendizagem acessíveis, governança para Web Agêntica e agentes de IA. | — |
| 81 | modelos | Design Science Research (DSR) | Validação empírica de protótipos, teses aplicadas e transferência de tecnologia UFSC. | — |
| 82 | workshops | Implementando a ABNT NBR 17225 com o Framework CADUX | Formação In-Company (4h ou 8h) | In-company |
| 83 | workshops | Simulador Gamificado 'Jornada da Acessibilidade' | Simulação Interativa (Serious Game) | Dinâmica em equipe |

## Janelas para o Futuro

A migração 0004_lms_media_messages_restricted.sql inicia um curso publicado. As tabelas courses → course_units → course_lessons definem o currículo. A lista abaixo usa as linhas de aula efetivamente inseridas. Os INSERT de aulas não fornecem arquivos nem questões. Uma ficha não demonstra que a aula foi produzida.

| Unidade e slug | Aulas cadastradas · duração | Produção pendente |
|---|---|---|
| A Inclusão Digital no Século XXI · inclusao-digital-seculo-xxi | video — Fronteiras Invisíveis do Digital (45 min) • podcast — Legislação e Direitos (32 min) • ebook — Guia WCAG 2.2 (60 min) • infographic — Linha do Tempo (15 min) | Validar roteiro e recurso acessível de cada aula |
| Mídias do Conhecimento e Acessibilidade na Educação · midias-conhecimento-acessibilidade | video — O que são Mídias do Conhecimento? (50 min) • video — Casos de Experiência (40 min) • ebook — SIM - Sistema Inteligente de Mediação (90 min) • quiz — Avaliação Formativa (20 min) | Validar roteiro e recurso acessível de cada aula • Elaborar questões e devolutivas |
| O LaMiD e sua Trajetória em Pesquisa Aplicada · lamid-pesquisa-aplicada | video — Conhecendo o LaMiD (30 min) • podcast — Entrevista com Pesquisadores (45 min) • infographic — Portfólio de Projetos (20 min) | Validar roteiro e recurso acessível de cada aula |
| Engenharia e Gestão da Mídia do Conhecimento · engenharia-gestao-midia | video — Espiral do Conhecimento (55 min) • ebook — Guia de Processos (70 min) • video — Repositórios em Ação (35 min) | Validar roteiro e recurso acessível de cada aula |
| Mídias, Conhecimento e a Janela da Inclusão · midias-conhecimento-janela-inclusao | video — IA e Acessibilidade (60 min) • podcast — O Futuro da Inclusão (40 min) • ebook — Manifesto da Acessibilidade (45 min) | Validar roteiro e recurso acessível de cada aula |

### Da descrição ao acesso

CoursePages.tsx oferece catálogo, abertura de unidade, mídias e Quiz com correção local. Pending distingue recurso ausente. Os cinco grupos acima totalizam 17 aulas iniciais, incluindo uma avaliação formativa. Verificar cada URL, mídia, licença e questão no editor. Acesso anônimo a aulas de cursos publicados está previsto nas políticas. Matrícula associa uma conta ao slug do curso para progresso. A chamada “Matricular-se gratuitamente” leva a /cadastro. A conta oferece a matrícula efetiva. Hipótese a testar — um usuário já cadastrado pode interpretar a criação de conta como segunda inscrição.

portal.functions.ts verifica publicação, titularidade e slugs válidos antes de gravar progress em enrollments. A conclusão declarada de uma unidade não demonstra domínio do conteúdo. A nota do quiz local não equivale a registro acadêmico. Não localizamos emissão verificável de certificado nessa cadeia.

## Trilhas estáticas e fila de produção

| Fonte e estado | Conteúdo | Próxima entrega proposta |
|---|---|---|
| CursoAcessibilidade.jsx · oito ementas, 101 h anunciadas | 1 Fundamentos, 2 Tipos de deficiência e interação | Conferir as duas páginas de unidade, objetivos, arquivos e equivalência com o programa. Testar pré-inscrição até confirmação em ambiente de QA |
| Mesmo curso · itens em breve | 3 Recursos de aprendizagem, 4 Normas, 5 Usabilidade | Escrever exemplos, exercício acessível e correção por objetivo. Revisar normas e datas |
| Mesmo curso · itens em breve | 6 Gestão do conhecimento, 7 Modelo de inclusão, 8 Projeto final | Produzir estudo de caso, prática orientada e rubrica de projeto. Confirmar carga e certificação antes de anunciar |
| CursoGC.jsx · dois endereços para a mesma página | 1 Introdução, 2 Valor em serviços públicos, 3 GC no setor público brasileiro | Conferir áudio, vídeo, reflexões e persistência. Modelo1GC.jsx usa estado de tela e guarda reflexões no navegador. Explicar privacidade em dispositivo compartilhado |
| /modulo4gc e /modulo5gc | 4 Infraestrutura e 5 Cultura organizacional | Homologar EPUB com sumário, retorno, controles por teclado e alternativa em HTML. A leitura completa continua pendente em roadmap.md |
| CursoGC.jsx · sem rotas equivalentes de 6 a 9 | 6 Liderança, 7 Métricas, 8 Inovação, 9 Caso prático | Escrever quatro unidades ou limitar oferta ao material validado. Substituir marcador provisório de docente após confirmação. Verificar certificado e comunidade |
| /InscricaoGC | Encaminhamento ao cadastro e à conta | Preservar curso de origem e confirmar que há turma ou oferta publicada correspondente |
| /academy/artigowebagentica e publicações | Artigo, referências e materiais complementares | Revisar autoria, datas, direitos e conexão com disciplinas. Testar links antigos |
| Jogos e ferramentas | CADUX, Jornada da Acessibilidade e Jornada da Experiência têm referências distintas | Registrar objetivo, pré-requisito e acesso por recurso. Manter a Jornada da Experiência independente, sem importar pontuação, avaliação ou matrícula |

## Arquitetura educacional proposta

Separar quatro estados de oferta — em preparação, aberta para leitura, disponível para matrícula e encerrada. Para cada programa, uma página canônica com propósito, objetivos observáveis, público, requisitos, acessibilidade, calendário e condições reais. A unidade contém objetivos, materiais, prática, devolutiva e próximo passo. A conta retoma a unidade pelo slug original. Conservar as duas rotas 301 de Janelas e revisar os mapas de equivalência antes de qualquer migração.

O catálogo de pesquisa referencia o curso por ID, sem duplicar currículo. Diferenciar oficina contratável, curso autoinstrucional e publicação de leitura livre. Só anunciar certificado quando houver emissor, requisitos, registro e verificação aprovados. Aceite futuro — um aluno novo e outro matriculado chegam à mesma unidade correta, conhecem o que falta e retomam sem perder progresso. Validar com contas descartáveis.
