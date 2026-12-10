# Aprimoramento LeFul: Design, Tecnologia e Educação

## Objetivo
Comunicar a LeFul como uma casa de projetos, mantendo acessibilidade como princípio transversal. Cada página terá uma composição própria dentro do Design System, sem transformar todas em cópias da Home.

## Base desta etapa
- Remover hifenização automática e preservar palavras inteiras.
- Ampliar o Design System existente em `/admin/design-system` com composição por página e regras editoriais.
- Oferecer a Identidade Visual em `/identidade-visual`, com link no rodapé e no painel administrativo, nunca no menu principal. Reutilizar o manual também na área restrita, sem divulgar atalhos administrativos na versão pública.
- Usar a marca oficial enviada e identificar como provisórias as medidas de aplicação ainda não validadas.
- Refinar o cartão de login preservando seu fundo, a recuperação e o acesso existente. Não abrir cadastro de visitantes nesta etapa.
- Atualizar as introduções de Serviços, Projetos, Sobre e Academy e aplicar uma base visual por família. A reorganização profunda segue o planejamento abaixo.

## Ordem de evolução

### 1. Sobre: explicar a casa de projetos
1. Apresentar Design, Tecnologia e Educação como frentes conectadas.
2. Organizar a narrativa em quem somos, como trabalhamos e o que conecta as três frentes.
3. Aproveitar os conteúdos existentes sobre pesquisa e métodos, com subtítulos curtos e blocos de leitura de largura confortável.
4. Usar fotografias de marca como apoio, sem tratar ambientes conceituais como fotografias de um escritório real.
5. Revisar com o proprietário vínculos institucionais, autoria de normas e afirmações de impacto antes de destacá-los.

### 2. Serviços: tornar a escolha clara
1. Mapear as ofertas existentes: auditoria, workshops, design systems, experiência digital e tecnologias de aprendizagem.
2. Definir com o proprietário os nomes, escopos e entregáveis reais, sem criar novos serviços por conta própria.
3. Planejar uma abertura estável que explique as três frentes; o carrossel atual pode ficar como destaque secundário ou ser substituído após definição editorial.
4. Padronizar cada oferta em desafio, abordagem, entregáveis e próximo passo, com destaque laranja e hierarquia própria.
5. Relacionar ofertas aos projetos existentes quando houver correspondência real.
6. Revisar promessas jurídicas, métricas, certificações e prazos; não publicar garantias sem comprovação.
7. Preservar o contato atual; mudanças no envio de mensagens exigem uma etapa funcional específica.

### 3. Projetos: mostrar contexto e processo
1. Inventariar os cards existentes, links, categorias e materiais realmente disponíveis.
2. Manter os filtros existentes enquanto se define uma classificação editorial coerente.
3. Priorizar nos cards título, contexto, categoria e acesso ao projeto; imagens com proporção consistente.
4. Organizar cada case em contexto, desafio, abordagem, entregas e resultados documentados.
5. Não atribuir números, registros ou resultados de um projeto a todos os demais.
6. Preparar os rótulos público/privado somente junto da futura proteção de conteúdo, sem ocultar apenas um botão.

### 4. Academy: organizar educação e pesquisa
1. Inventariar cursos, publicações, artigos, livros e workshops existentes e verificar sua disponibilidade.
2. Organizar a página em categorias de conteúdo reais, com navegação clara e azul como cor de orientação.
3. Padronizar cards com tipo de conteúdo, resumo e acesso; informar autor e duração apenas quando confirmados.
4. Melhorar a leitura de artigos e livros com largura de coluna confortável e sumário quando necessário.
5. Validar links entre cursos, unidades e módulos antes de apresentar percursos completos.
6. Resolver separadamente os avisos e materiais ausentes do leitor EPUB; não substituir arquivos reais por exemplos.
7. Aplicar a futura regra de acesso privado no conteúdo e nos arquivos, não somente na página.

### 5. Demais páginas e subpáginas
- Serviços detalhados: usar a mesma estrutura de escopo e entregas, preservando especialidades.
- Cases: identidade visual do projeto com navegação e leitura consistentes, sem mudar fatos.
- Manifesto: explicar a integração dos três pilares e manter a acessibilidade como princípio.
- Contato e agendamento: reforçar clareza e orientação, sem alterar serviços de envio ou regras sem validação própria.
- Política: preservar informações legais; revisar apenas apresentação até haver conteúdo jurídico aprovado.
- Cursos e módulos: legibilidade, sumário e navegação; preservar materiais e atividades existentes.
- Administração e perfil: linguagem interna, recursos de marca e dados do usuário sem misturar com o portal de visitantes.

## Etapa futura: contas de visitantes
O acesso atual confirma uma sessão na área protegida; antes de permitir contas de visitantes, será necessário adicionar autorização administrativa específica.
1. Separar administrador e visitante, com regras verificadas no servidor e nas políticas de dados.
2. Administradores acessam o painel; visitantes nunca recebem esse acesso apenas por fazer login.
3. Definir quem cadastra visitantes e quem aprova acesso, quais materiais são privados e se a permissão é geral ou por conteúdo. Estas decisões aguardam o proprietário na etapa futura.
4. Guardar conteúdos privados em dados e arquivos protegidos; não colocá-los em texto público do site nem em URLs públicas de mídia.
5. Definir recuperação de senha e destino após login para cada perfil.
6. Testar visitantes sem sessão, visitantes autorizados, visitantes sem permissão e administradores. Só depois abrir criação de contas.

## Detalhes técnicos
- Preservar Bootstrap e o adaptador de navegação legado; não migrar as páginas para Tailwind nesta etapa.
- Escopar personalização em BrandPages.css por família e caminho, com grafismos reutilizáveis no Design System.
- Compartilhar o manual entre a página pública e a administração, omitindo links internos na versão pública.
- Manter autenticação e dados de perfil no Lovable Cloud; nenhuma alteração de esquema é necessária para o trabalho visual atual.
- As contas futuras exigirão revisão de autorização, políticas e armazenamento privado antes de qualquer cadastro.

## Critérios de validação
- Computador e celular: palavras sem hifenização, sem corte de títulos ou campos.
- Identidade acessível pelo rodapé; ausência no menu principal; versão pública sem links internos administrativos.
- Login e recuperação preservados; painel continua bloqueado sem sessão.
- Categorias, filtros, links e materiais existentes continuam utilizáveis.
- Redação nova identificada como proposta editorial, sem resultados comerciais inventados.
