# Auditoria visual e interação

## Evidência de tela

Chromium, navegação anônima, movimento reduzido, build de be91368 no Worker local. Cada par mostra a primeira janela em desktop 1440 × 900 e viewport móvel 390 × 844, sem edição ou geração. O segundo enquadramento foi obtido redimensionando a mesma página. Não equivale a telefone físico. Imagens de erro documentam o obstáculo encontrado, sem inferir a composição do conteúdo que não chegou. Sem credenciais, submissões ou fotografias de áreas privadas.

| Rota | Desktop | Smartphone simulado | Estado observado |
|---|---|---|---|
| /BrandingPage | [Desktop](screenshots/BrandingPage-desktop.jpg) | [Móvel](screenshots/BrandingPage-mobile.jpg) | Página · 200 |
| /CasePlaceBe | [Desktop](screenshots/CasePlaceBe-desktop.jpg) | [Móvel](screenshots/CasePlaceBe-mobile.jpg) | Página · 200 |
| /academy | [Desktop](screenshots/academy-desktop.jpg) | [Móvel](screenshots/academy-mobile.jpg) | Erro de conteúdo · 500 |
| /auth | [Desktop](screenshots/auth-desktop.jpg) | [Móvel](screenshots/auth-mobile.jpg) | Página · 200 |
| /cadastro | [Desktop](screenshots/cadastro-desktop.jpg) | [Móvel](screenshots/cadastro-mobile.jpg) | Página · 200 |
| /contato | [Desktop](screenshots/contato-desktop.jpg) | [Móvel](screenshots/contato-mobile.jpg) | Erro de conteúdo · 500 |
| /cursoacessibilidade | [Desktop](screenshots/cursoacessibilidade-desktop.jpg) | [Móvel](screenshots/cursoacessibilidade-mobile.jpg) | Página · 200 |
| /cursogc | [Desktop](screenshots/cursogc-desktop.jpg) | [Móvel](screenshots/cursogc-mobile.jpg) | Página · 200 |
| / | [Desktop](screenshots/home-desktop.jpg) | [Móvel](screenshots/home-mobile.jpg) | Erro de conteúdo · 500 |
| /identidade-visual | [Desktop](screenshots/identidade-visual-desktop.jpg) | [Móvel](screenshots/identidade-visual-mobile.jpg) | Página · 200 |
| /jornada-da-experiencia | [Desktop](screenshots/jornada-da-experiencia-desktop.jpg) | [Móvel](screenshots/jornada-da-experiencia-mobile.jpg) | Página · 200 |
| /modulo1gc | [Desktop](screenshots/modulo1gc-desktop.jpg) | [Móvel](screenshots/modulo1gc-mobile.jpg) | Página · 200 |
| /projetos | [Desktop](screenshots/projetos-desktop.jpg) | [Móvel](screenshots/projetos-mobile.jpg) | Erro de conteúdo · 500 |
| /servicos | [Desktop](screenshots/servicos-desktop.jpg) | [Móvel](screenshots/servicos-mobile.jpg) | Erro de conteúdo · 500 |
| /sobre | [Desktop](screenshots/sobre-desktop.jpg) | [Móvel](screenshots/sobre-mobile.jpg) | Erro de conteúdo · 500 |
| /unidade1curso | [Desktop](screenshots/unidade1curso-desktop.jpg) | [Móvel](screenshots/unidade1curso-mobile.jpg) | Página · 200 |

## Leitura por família

D indica observação em tela, C indica leitura de código. As ações são recomendações, sem mudanças nesta etapa.

| Família | Evidência e efeito provável | Intervenção proposta |
|---|---|---|
| Institucional | D · barra grafite, menu recolhido no celular e rodapé com atalhos. O símbolo aparece quebrado localmente. No erro público há orientação administrativa | Garantir assinatura legível sem imagem. Distinguir erro de conteúdo, vazio e acesso negado |
| Serviços | D · Branding usa abertura escura, título bicolor, dois filetes e ações azul/contorno empilhadas em 390 px. O título de caso foi sinalizado por contraste | Conservar ritmo e especificar hierarquia entre orçamento e evidências. Eliminar decoração redundante após teste |
| Produtos | C · projetos, métodos e oficinas usam títulos e cartões de diferentes tipos, sem destino dedicado para produto | Sinalizar natureza, disponibilidade e ação conforme o tipo, sem criar vitrine vazia |
| Portfólio | C · galeria de catálogo e detalhe por ID coexistem com páginas especiais. D · listagem em erro | Definir capa, papel da LeFul, período e acesso. Não inferir resultado só pela fotografia |
| Cases | D · PlaceBe apresenta título extenso e narrativa em seções. C · Livro tem CSS particular | Adotar resumo de problema, participação e evidência antes do relato longo. Validar tamanho de título no celular |
| Academy | C · mistura publicações, modelos, oficinas e cursos. D · lista bloqueada | Identificar ação de ler, aprender ou contratar antes das grades |
| Cursos | D · a abertura de acessibilidade mostra imagem indisponível. GC usa títulos em caixa alta e navegação local | Mostrar estado pedagógico e distinguir pré-inscrição de acesso imediato |
| Unidades | D · no módulo 1 o título ocupa várias linhas e o progresso antecede o conteúdo. Unidade 1 usa plano e atalhos próprios | Padronizar posição de voltar e continuar. Conferir foco nos destinos e largura de leitura |
| Jogos | D · fundo escuro próprio, título destacado, ferramentas compactas e CTA inicial. A assinatura Academy sugere vínculo | Preservar linguagem e autonomia. Explicitar contexto no ponto de entrada externo, sem alterar o jogo |
| Autenticação | D · cartão, marca e rótulos. Em 390 px, a identificação administrativa antecede os campos | Explicar quem pode entrar e manter recuperação e cadastro distinguíveis |
| Perfil | C · formulário de edição e validação, sob a família administrativa | Aproximar campos, instruções e feedback. Testar salvar, erro e foco |
| Minha conta | C · cartões condicionais e barras de progresso. Rótulo prioritário pode ocultar a percepção de papel duplo | Priorizar retomada por atividade e exibir vínculos cumulativos |
| Área do cliente | C · resumo, prazos e lista de projetos antes do quadro | Destacar aprovação pendente e versão da entrega além de percentuais |
| Administração | C · barra lateral, formulários, listas e tabelas densas, ações de gestão em linha | Testar cabeçalhos, rótulos, filtros, teclado, confirmações e retorno. Propor lista compacta para celular |
| Gestão de projetos | C · TaskBoard em colunas com progresso, notas e arquivos | Oferecer modo lista equivalente, estados por texto e destino de foco após mover ou aprovar |

## Verificações mensuráveis

Nas 58 navegações, não apareceu largura de documento superior a 390 CSS px no instante móvel. Isso inclui erros e redirecionamentos e não cobre menus expandidos nem tabelas autenticadas. Houve ao menos uma imagem concluída com largura natural zero por documento. A prévia sem os recursos hospedados e a falha comum do símbolo impedem extrapolar para produção. O primeiro conteúdo dos formulários foi inspecionado sem preencher dados.

Axe-core em Chromium a 390 px, regras WCAG A e AA até 2.2. Contagens de elementos sinalizados, não de pessoas nem de critérios distintos. Não somar como índice de acessibilidade.

| Rota | Contraste | Rótulo visível ausente do nome acessível | Revisão manual |
|---|---:|---:|---|
| /BrandingPage | 3 | 6 | #cases-heading e CTA de contato |
| /cursoacessibilidade | 4 | 3 | Detalhes e atributos ARIA |
| /unidade1curso | 9 | 8 | Plano de ensino e recursos |
| /CasePlaceBe | 0 | 2 | Ação primária |
| /auth, /identidade-visual | 0 | 0 | Contraste inconclusivo |
| /jornada-da-experiencia | 0 | 0 | Somente estado inicial |

Exemplo verificável em BrandingPage.jsx — “Falar com especialista” recebe aria-label “Fale com um especialista em branding”. Um comando por voz que reproduz a legenda pode falhar. Conservar o rótulo literal no nome acessível e usar descrição para detalhes. Há verificações de contraste inconclusivas em todas as páginas dessa amostra, exceto a Jornada. Repetir com recursos carregados, zoom, leitor real, temas, teclado e entrada por voz. Sem declaração de conformidade.
