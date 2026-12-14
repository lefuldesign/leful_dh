# Auditoria do portal LeFul — 14 de dezembro de 2026

## Contagem

O portal contém **64 páginas de conteúdo e conta** com os registros publicados atuais, mais **1 tela de endereço não encontrado**. São 47 páginas fixas únicas, 5 unidades de Janelas para o Futuro, 8 detalhes de projetos e 4 detalhes de frentes de serviços. `/cursogc` é uma entrada alternativa para a mesma apresentação de Gestão do Conhecimento e não conta duas vezes. Os layouts técnicos também não são páginas.

Há 54 definições de rota (55 arquivos se incluído o layout raiz), número diferente da contagem de páginas. Novos projetos e frentes publicados pelo painel geram seus próprios detalhes automaticamente.

## Páginas fixas

- `/`
- `/Agendamento`
- `/BrandingPage`
- `/CaseFotografiaEmpodera`
- `/CaseLivro`
- `/CasePlaceBe`
- `/DesignCentradoHumano`
- `/DesignTransformador`
- `/EducacaoDesignPage`
- `/ExperienciasDigitais`
- `/GestaoConhecimentoPage`
- `/InscricaoGC`
- `/TreinamentosPage`
- `/academy`
- `/academy/artigowebagentica`
- `/academy/gestao-do-conhecimento`
- `/academy/janelas-para-o-futuro`
- `/admin`
- `/admin/academy`
- `/admin/apresentacao`
- `/admin/clientes`
- `/admin/design-system`
- `/admin/identidade-visual`
- `/admin/projetos`
- `/admin/servicos`
- `/agendamento-confirmado`
- `/auth`
- `/cadastro`
- `/cliente`
- `/contato`
- `/cursoacessibilidade`
- `/identidade-visual`
- `/manifesto`
- `/minha-conta`
- `/modulo1gc`
- `/modulo2gc`
- `/modulo3gc`
- `/modulo4gc`
- `/modulo5gc`
- `/perfil`
- `/politica`
- `/projetos`
- `/reset-password`
- `/servicos`
- `/sobre`
- `/unidade1curso`
- `/unidade2curso`

## Detalhes e percursos

- `/projetos/:titulo--id`: detalhes dos 8 registros publicados, sempre lidos do mesmo conteúdo editável da vitrine.
- `/servicos/:titulo--id`: escopo e entregáveis das 4 frentes publicadas, com solicitação de contato contextual.
- `/academy/janelas-para-o-futuro/:slug`: 5 unidades pedagógicas preservadas.
- As 7 páginas antigas de especialidades estão acessíveis no diretório da página Serviços.
- As 3 páginas antigas de cases continuam disponíveis na navegação dos detalhes de projetos.
- Módulos 6–9 de Gestão do Conhecimento e unidades 3–8 do curso antigo de acessibilidade mantêm suas ementas, sem botões para páginas que não existem.

## Polimento

- Ícones vetoriais flat de uma só família; emojis retirados das páginas renderizadas.
- Composições abertas nos detalhes, hierarquia editorial, contraste nos fundos escuros e foco de teclado.
- Estilos antigos de cursos, serviços, política e design editorial isolados para não alterar outras páginas após navegação.
- Imagens externas indisponíveis são sinalizadas em uma composição gráfica da marca, não apresentadas como fotografias reais.
- A inscrição GC não simula envio; encaminha ao cadastro real ou ao contato de formação.
- O endereço desconhecido apresenta uma tela 404 em vez de esconder o problema voltando ao início.

## Conteúdo e funcionalidades que dependem de material real

- Métricas, prêmios, clientes de exemplo e alegações institucionais herdadas foram preservados; precisam de comprovação ou correção editorial pelo proprietário.
- Vídeos e podcasts dos cursos, ilustrações específicas e recursos associados precisam dos arquivos/destinos reais. IDs de vídeos demonstrativos não são reprodutores ativos.
- Não há conteúdo completo fornecido para construir módulos 6–9 ou unidades 3–8, fóruns e quizzes funcionais. Não foram inventados.
- Gestão LMS completa, editor Word/EPUB, envio de arquivos e conteúdos privados para visitantes continuam fora deste polimento.
- O calendário e o envio externo de mensagens não foram exercitados com uma reserva ou envio real.

## Verificação desta etapa

As páginas fixas e os detalhes publicados foram visitados no navegador em 1280px e 390px; as 11 áreas privadas também foram verificadas com conta temporária. A apresentação abriu e voltou ao editor com Esc. Foram exercitados o filtro de projetos e o percurso serviço → detalhe → contato com o assunto preenchido. Os 34 testes automatizados passaram. Não se fez edição real do conteúdo do proprietário, reserva externa nem envio real de e-mail.

O endereço EPUB antigo respondeu 404. Os leitores sem arquivo foram substituídos por avisos de indisponibilidade; a leitura completa depende de um EPUB real fornecido pelo proprietário.
