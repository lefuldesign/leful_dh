# Auditoria anterior à alteração · 1784f2b

Leitura estática do contrato content-config e dos consumidores das rotas. A = leitura direta identificada, P = parcial ou condicional, F = redação pública fixa ou sem consumo identificado na superfície, N = efeito não confirmado. Todas as linhas de cada bloco herdam origem, painel e controle abaixo. Não implica comprovação remota.

O painel usa ContentManager e saveContent com sessão e has_role admin. pageCopy lê page_texts.content por page e publica imediatamente. Os outros blocos usam content JSON por ID, position e published em servicos, projetos ou academy_itens. Projetos e Academy também exigem restricted falso para leitura pública. Cache React Query admin-content e public-content por página com staleTime zero. Publicação não garante inclusão na curadoria.

F antes da revisão inclui pilares, atalhos e rótulos da Home, abertura, fontes por URL e jogos da Academy, classificação por títulos dos serviços e fichas do portfólio por ID. Ver mapa após a revisão em INSTITUTIONAL_CONTENT_09.md. Campos antigos não significam uma promessa de exibição.

## home · Home · /admin/institucional

| Bloco | Campo no painel | Chave | Leitura |
|---|---|---|---|
| pageCopy | Título — A | text_001 | P |
| pageCopy | Título — LeFul Design House | text_002 | P |
| pageCopy | Título — é uma casa de projetos em | text_003 | P |
| pageCopy | Título — design, tecnologia e educação. | text_004 | P |
| pageCopy | Texto — Criamos | text_005 | P |
| pageCopy | Texto — produtos digitais, identidades e experiências | text_006 | P |
| pageCopy | Texto — , desenvolvemos | text_007 | P |
| pageCopy | Texto — tecnologia com propósito | text_008 | P |
| pageCopy | Texto — e transformamos | text_009 | P |
| pageCopy | Texto — pesquisa em educação | text_010 | P |
| pageCopy | Texto — — com a acessibilidade e a inclusão presentes em cad… | text_011 | P |
| pageCopy | Destino do botão — Manifesto Metodológico | text_012 | P |
| pageCopy | Botão — Manifesto Metodológico | text_013 | P |
| pageCopy | Título — DESIGN & TECNOLOGIA SOB MEDIDA | text_014 | P |
| pageCopy | Texto — Do conceito ao código, projetamos | text_015 | P |
| pageCopy | Texto — interfaces, sites, plataformas e design systems | text_016 | P |
| pageCopy | Texto — que unem estética, usabilidade e engenharia front-en… | text_017 | P |
| pageCopy | Texto — Cada entrega nasce acessível e em conformidade com a | text_018 | P |
| pageCopy | Texto — ABNT NBR 17225 | text_019 | P |
| pageCopy | Texto — e as | text_020 | P |
| pageCopy | Texto — WCAG 2.2 | text_021 | P |
| pageCopy | Texto — — porque um bom projeto funciona para todas as pesso… | text_022 | P |
| pageCopy | Destino do botão — Conheça Nossos Projetos | text_023 | P |
| pageCopy | Botão — Conheça Nossos Projetos | text_024 | P |
| pageCopy | Título — EDUCAÇÃO, PESQUISA & INOVAÇÃO | text_025 | P |
| pageCopy | Texto — Transformamos pesquisa em conhecimento aplicado: fra… | text_026 | P |
| pageCopy | Texto — Design Science Research (PPGEGC/UFSC) | text_027 | P |
| pageCopy | Texto — e registrados no INPI, como o método | text_028 | P |
| pageCopy | Texto — CADUX | text_029 | P |
| pageCopy | Texto — e o simulador interativo | text_030 | P |
| pageCopy | Texto — Jornada da Acessibilidade | text_031 | P |
| pageCopy | Texto — Pela | text_032 | P |
| pageCopy | Texto — LeFul Academy | text_033 | P |
| pageCopy | Texto — , oferecemos cursos, workshops e materiais educacion… | text_034 | P |
| pageCopy | Texto — Web Agêntica e Inteligência Artificial | text_035 | P |
| pageCopy | Texto — para ambientes de aprendizagem e plataformas digitai… | text_036 | P |
| pageCopy | Destino do botão — LeFul Academy & Pesquisas | text_037 | P |
| pageCopy | Botão — LeFul Academy & Pesquisas | text_038 | P |
| pageCopy | Título — Design, tecnologia e educação: três frentes, um mesm… | text_039 | P |
| pageCopy | Texto — Uma casa de projetos liderada por quem integrou o | text_040 | P |
| pageCopy | Texto — Comitê ABNT/CB-040 | text_041 | P |
| pageCopy | Texto — e une prática de mercado à pesquisa acadêmica ( | text_042 | P |
| pageCopy | Texto — PPGEGC/UFSC | text_043 | P |
| pageCopy | Texto — Logotipo oficial da LeFul Design House | text_044 | F |
| pageCopy | Título — Uma casa de projetos: | text_045 | P |
| pageCopy | Título — do conceito à experiência | text_046 | P |
| pageCopy | Texto — Somos uma | text_047 | P |
| pageCopy | Texto — casa de projetos que integra Design, Tecnologia e Ed… | text_048 | P |
| pageCopy | Texto — . Atuamos em quatro frentes principais: | text_049 | P |
| pageCopy | Texto — Design de Produtos & Identidade: | text_050 | P |
| pageCopy | Item — UX, interfaces, identidade visual e design systems i… | text_051 | P |
| pageCopy | Texto — Tecnologia & Desenvolvimento: | text_052 | P |
| pageCopy | Item — Sites, plataformas e soluções com IA, construídos co… | text_053 | P |
| pageCopy | Texto — Educação & Capacitação: | text_054 | P |
| pageCopy | Item — Cursos, workshops CADUX e recursos educacionais digi… | text_055 | P |
| pageCopy | Texto — Acessibilidade & Conformidade: | text_056 | P |
| pageCopy | Item — Auditorias e laudos ABNT NBR 17225 e LBI para produt… | text_057 | P |
| pageCopy | Destino do botão — Conheça Nossos Serviços | text_058 | P |
| pageCopy | Botão — Conheça Nossos Serviços | text_059 | P |
| pageCopy | Destino do botão — Nossa Política de Acessibilidade | text_060 | P |
| pageCopy | Botão — Nossa Política de Acessibilidade | text_061 | P |
| pageCopy | Título — Vamos tirar o seu | text_062 | P |
| pageCopy | Título — próximo projeto | text_063 | P |
| pageCopy | Título — do papel? | text_064 | P |
| pageCopy | Texto — Conte sua ideia: projetamos, desenvolvemos e capacit… | text_065 | P |
| pageCopy | Destino do botão — Iniciar um Projeto | text_066 | P |
| pageCopy | Botão — Iniciar um Projeto | text_067 | P |
| pageCopy | Botão — Voltar ao topo | text_068 | F |

## sobre · Sobre.jsx · /admin/institucional

| Bloco | Campo no painel | Chave | Leitura |
|---|---|---|---|
| pageCopy | Texto — LeFul Design House · Design, Tecnologia e Educação | text_001 | A |
| pageCopy | Título — Uma casa de projetos que conecta | text_002 | A |
| pageCopy | Título — Design, Tecnologia | text_003 | A |
| pageCopy | Título — e | text_004 | A |
| pageCopy | Título — Educação | text_005 | A |
| pageCopy | Texto — A | text_006 | A |
| pageCopy | Texto — LeFul Design House | text_007 | A |
| pageCopy | Texto — articula Design, Tecnologia e Educação em projetos d… | text_008 | A |
| pageCopy | Destino do botão — Iniciar um Projeto | text_009 | A |
| pageCopy | Botão — Iniciar um Projeto | text_010 | A |
| pageCopy | Botão — Como trabalhamos | text_011 | A |
| pageCopy | Título — Autoridade Técnica e | text_012 | A |
| pageCopy | Título — Liderança Científica | text_013 | A |
| pageCopy | Texto — A vantagem competitiva da tríade: acadêmico, especia… | text_014 | A |
| pageCopy | Botão — Perfil no LinkedIn | text_015 | A |
| pageCopy | Título — Compromisso com a Excelência e a Inclusão Real | text_016 | A |
| pageCopy | Texto — Com histórico de docência no ensino superior e coori… | text_017 | A |
| pageCopy | Texto — a acessibilidade não é um favor, mas a própria medid… | text_018 | A |
| pageCopy | Título — Chancelas e Ativos Estratégicos: | text_019 | A |
| pageCopy | Texto — Ilustração conceitual da marca LeFul. | text_020 | A |
| pageCopy | Texto — Como trabalhamos | text_021 | A |
| pageCopy | Título — Do conceito à experiência | text_022 | A |
| pageCopy | Texto — Cada projeto passa pelas três frentes da casa. A pes… | text_023 | A |
| pageCopy | Título — Trajetória Pautada em | text_024 | A |
| pageCopy | Título — Ciência e Propriedade Intelectual | text_025 | A |
| pageCopy | Texto — A consolidação de um ecossistema metodológico regist… | text_026 | A |
| pageCopy | Título — Três frentes, | text_027 | A |
| pageCopy | Título — um princípio | text_028 | A |
| pageCopy | Texto — Design, Tecnologia e Educação conectados pela acessi… | text_029 | A |
| pageCopy | Título — Por que Escolher a | text_030 | A |
| pageCopy | Título — LeFul Design House | text_031 | A |
| pageCopy | Texto — Pesquisa, normas técnicas e desenvolvimento na mesma… | text_032 | A |
| pageCopy | Título — Dentro da Comissão ABNT | text_033 | A |
| pageCopy | Texto — Você é orientado por quem participou da redação técn… | text_034 | A |
| pageCopy | Texto — NBR 17225:2025 | text_035 | A |
| pageCopy | Texto — , garantindo interpretação autêntica dos 156 critéri… | text_036 | A |
| pageCopy | Título — Metodologias Registradas | text_037 | A |
| pageCopy | Texto — Ferramentas proprietárias como o | text_038 | A |
| pageCopy | Texto — CADUX | text_039 | A |
| pageCopy | Texto — e o jogo | text_040 | A |
| pageCopy | Texto — Jornada da Acessibilidade | text_041 | A |
| pageCopy | Texto — , validadas cientificamente e registradas junto ao I… | text_042 | A |
| pageCopy | Título — Entrega em Código Real | text_043 | A |
| pageCopy | Texto — Nossos laudos técnicos incluem trechos de código sem… | text_044 | A |
| pageCopy | Título — Ecossistema de Inovação e Articulação Institucional | text_045 | A |
| pageCopy | Texto — PPGEGC / UFSC | text_046 | A |
| pageCopy | Texto — LaMiD | text_047 | A |
| pageCopy | Texto — ABNT Comitê CB-040 | text_048 | A |
| pageCopy | Texto — SINOVA Inovação UFSC | text_049 | A |
| pageCopy | Texto — Framework CADUX | text_050 | A |
| pageCopy | Título — Vamos criar o seu próximo projeto? | text_051 | A |
| pageCopy | Texto — Converse com a LeFul sobre produtos digitais, tecnol… | text_052 | A |
| pageCopy | Destino do botão — Iniciar um Projeto | text_053 | A |
| pageCopy | Botão — Iniciar um Projeto | text_054 | A |
| pageCopy | Destino do botão — Conheça Nossos Serviços | text_055 | A |
| pageCopy | Botão — Conheça Nossos Serviços | text_056 | A |
| pageCopy | Nome | lideranca_nome | A |
| pageCopy | Cargo | lideranca_cargo | A |
| pageCopy | Titulação | lideranca_titulacao | A |
| pageCopy | Apresentação | lideranca_bio | A |
| pageCopy | Foto | lideranca_foto | A |
| pageCopy | Credenciais (uma por linha) | lideranca_chaves | A |
| pageCopy | LinkedIn | lideranca_linkedin | A |
| pageCopy | Marco 1 — Ano | historia_1_ano | A |
| pageCopy | Marco 1 — Marco | historia_1_evento | A |
| pageCopy | Marco 1 — Descrição | historia_1_descricao | A |
| pageCopy | Marco 2 — Ano | historia_2_ano | A |
| pageCopy | Marco 2 — Marco | historia_2_evento | A |
| pageCopy | Marco 2 — Descrição | historia_2_descricao | A |
| pageCopy | Marco 3 — Ano | historia_3_ano | A |
| pageCopy | Marco 3 — Marco | historia_3_evento | A |
| pageCopy | Marco 3 — Descrição | historia_3_descricao | A |
| pageCopy | Marco 4 — Ano | historia_4_ano | A |
| pageCopy | Marco 4 — Marco | historia_4_evento | A |
| pageCopy | Marco 4 — Descrição | historia_4_descricao | A |
| pageCopy | Marco 5 — Ano | historia_5_ano | A |
| pageCopy | Marco 5 — Marco | historia_5_evento | A |
| pageCopy | Marco 5 — Descrição | historia_5_descricao | A |
| pageCopy | Frente 1 — Título | pilares_1_titulo | A |
| pageCopy | Frente 1 — Descrição | pilares_1_descricao | A |
| pageCopy | Frente 2 — Título | pilares_2_titulo | A |
| pageCopy | Frente 2 — Descrição | pilares_2_descricao | A |
| pageCopy | Frente 3 — Título | pilares_3_titulo | A |
| pageCopy | Frente 3 — Descrição | pilares_3_descricao | A |
| pageCopy | Frente 4 — Título | pilares_4_titulo | A |
| pageCopy | Frente 4 — Descrição | pilares_4_descricao | A |
| pageCopy | Etapa 1 — Número | etapas_1_numero | A |
| pageCopy | Etapa 1 — Título | etapas_1_titulo | A |
| pageCopy | Etapa 1 — Descrição | etapas_1_descricao | A |
| pageCopy | Etapa 2 — Número | etapas_2_numero | A |
| pageCopy | Etapa 2 — Título | etapas_2_titulo | A |
| pageCopy | Etapa 2 — Descrição | etapas_2_descricao | A |
| pageCopy | Etapa 3 — Número | etapas_3_numero | A |
| pageCopy | Etapa 3 — Título | etapas_3_titulo | A |
| pageCopy | Etapa 3 — Descrição | etapas_3_descricao | A |
| pageCopy | Etapa 4 — Número | etapas_4_numero | A |
| pageCopy | Etapa 4 — Título | etapas_4_titulo | A |
| pageCopy | Etapa 4 — Descrição | etapas_4_descricao | A |

## manifesto · Manifesto.jsx · /admin/institucional

| Bloco | Campo no painel | Chave | Leitura |
|---|---|---|---|
| pageCopy | Título — Manifesto | text_001 | A |
| pageCopy | Título — LeFul Design House | text_002 | A |
| pageCopy | Texto — Princípios orientadores para a Engenharia da Mediaçã… | text_003 | A |
| pageCopy | Título — Sobre o | text_004 | A |
| pageCopy | Título — Nosso Manifesto | text_005 | A |
| pageCopy | Texto — Na | text_006 | A |
| pageCopy | Texto — LeFul Design House | text_007 | A |
| pageCopy | Texto — , rejeitamos o design como mero artifício estético o… | text_008 | A |
| pageCopy | Texto — sistemas mediadores de conhecimento | text_009 | A |
| pageCopy | Texto — fundamentais para a garantia de direitos, equidade e… | text_010 | A |
| pageCopy | Texto — Este manifesto consolida nossa visão epistemológica,… | text_011 | A |
| pageCopy | Texto — PPGEGC/UFSC | text_012 | A |
| pageCopy | Texto — , a autoridade normativa da | text_013 | A |
| pageCopy | Texto — ABNT NBR 17225:2025 | text_014 | A |
| pageCopy | Texto — e a prática pragmática da engenharia de software par… | text_015 | A |
| pageCopy | Título — 1. | text_016 | A |
| pageCopy | Título — Acessibilidade como Medida de Inteligência | text_017 | A |
| pageCopy | Texto — Acessibilidade não é somente conformidade técnica ou… | text_018 | A |
| pageCopy | Texto — Mídia do Conhecimento | text_019 | A |
| pageCopy | Texto — , defendemos que a acessibilidade é a própria medida… | text_020 | A |
| pageCopy | Título — 2. | text_021 | A |
| pageCopy | Título — Engenharia da Mediação: Da Sensação à Síntese | text_022 | A |
| pageCopy | Texto — Projetamos sistemas inteligentes fundamentados na tr… | text_023 | A |
| pageCopy | Texto — Sensação | text_024 | A |
| pageCopy | Texto — (a percepção ativa da barreira informacional ou rest… | text_025 | A |
| pageCopy | Texto — Associação | text_026 | A |
| pageCopy | Texto — (o processamento semântico que correlaciona requisit… | text_027 | A |
| pageCopy | Texto — Síntese | text_028 | A |
| pageCopy | Texto — (a entrega de interfaces multimodais fluidas, equiva… | text_029 | A |
| pageCopy | Título — 3. | text_030 | A |
| pageCopy | Título — Superação Radical do Capacitismo Digital | text_031 | A |
| pageCopy | Texto — Rejeitamos a tirania estatística do "usuário médio",… | text_032 | A |
| pageCopy | Texto — nada sobre nós, sem nós | text_033 | A |
| pageCopy | Título — 4. | text_034 | A |
| pageCopy | Título — Rigor Técnico e Conformidade Normativa (NBR 17225) | text_035 | A |
| pageCopy | Texto — A conformidade com a | text_036 | A |
| pageCopy | Texto — ABNT NBR 17225:2025 | text_037 | A |
| pageCopy | Texto — e o | text_038 | A |
| pageCopy | Texto — Artigo 63 da Lei Brasileira de Inclusão (Lei nº 13.1… | text_039 | A |
| pageCopy | Texto — é o piso ético inegociável da engenharia de software… | text_040 | A |
| pageCopy | Título — 5. | text_041 | A |
| pageCopy | Título — Abordagem Multidimensional: Método CADUX | text_042 | A |
| pageCopy | Texto — Fundamentados em | text_043 | A |
| pageCopy | Texto — Design Science Research (DSR/UFSC) | text_044 | A |
| pageCopy | Texto — , criamos o framework autoral | text_045 | A |
| pageCopy | Texto — CADUX | text_046 | A |
| pageCopy | Texto — e o simulador gamificado | text_047 | A |
| pageCopy | Texto — Jornada da Acessibilidade | text_048 | A |
| pageCopy | Texto — para superar as avaliações lineares. Avaliamos a exp… | text_049 | A |
| pageCopy | Texto — Acessibilidade | text_050 | A |
| pageCopy | Texto — (percepção e operação), | text_051 | A |
| pageCopy | Texto — Usabilidade | text_052 | A |
| pageCopy | Texto — (clareza e eficiência), | text_053 | A |
| pageCopy | Texto — Funcionalidade | text_054 | A |
| pageCopy | Texto — (robustez e resposta), | text_055 | A |
| pageCopy | Texto — Emoção | text_056 | A |
| pageCopy | Texto — (redução de estresse e acolhimento) e | text_057 | A |
| pageCopy | Texto — Valor | text_058 | A |
| pageCopy | Texto — (impacto social e retorno sustentável). | text_059 | A |
| pageCopy | Título — 6. | text_060 | A |
| pageCopy | Título — Governança para a Web Agêntica e IA Inclusiva | text_061 | A |
| pageCopy | Texto — Com a emergência da Web 4.0 e dos agentes autônomos… | text_062 | A |
| pageCopy | Texto — CoIn | text_063 | A |
| pageCopy | Texto — e frameworks de | text_064 | A |
| pageCopy | Texto — Sistemas Inteligentes de Mediação (SIM) | text_065 | A |
| pageCopy | Texto — para garantir que a arquitetura da web futura seja l… | text_066 | A |
| pageCopy | Texto — machine-actionable | text_067 | A |
| pageCopy | Texto — ), confiável, livre de alucinações técnicas e eticam… | text_068 | A |
| pageCopy | Título — 7. | text_069 | A |
| pageCopy | Título — Gestão do Conhecimento e Autonomia das Equipes | text_070 | A |
| pageCopy | Texto — Aplicamos a | text_071 | A |
| pageCopy | Texto — Espiral de Criação do Conhecimento (Nonaka & Takeuch… | text_072 | A |
| pageCopy | Texto — para converter o saber tácito das vivências de exclu… | text_073 | A |
| pageCopy | Título — 8. | text_074 | A |
| pageCopy | Título — Engenharia Prescritiva: Solução Real em Código | text_075 | A |
| pageCopy | Texto — Busque laudos técnicos de conformidade que oferecem… | text_076 | A |
| pageCopy | Título — O Nosso Compromisso com o | text_077 | A |
| pageCopy | Título — Conhecimento Acessível | text_078 | A |
| pageCopy | Texto — Este manifesto rege cada auditoria técnica, cada lin… | text_079 | A |
| pageCopy | Texto — Dr. Renan de Paula Binda | text_080 | A |
| pageCopy | Texto — Fundador e Consultor Especialista em Acessibilidade… | text_081 | A |
| pageCopy | Botão — Voltar ao Topo | text_082 | A |

## contato · Contato.jsx · /admin/institucional

| Bloco | Campo no painel | Chave | Leitura |
|---|---|---|---|
| pageCopy | Texto — Canal Oficial de Atendimento Técnico | text_001 | A |
| pageCopy | Título — Fale com Nossa | text_002 | A |
| pageCopy | Título — Liderança Especializada | text_003 | A |
| pageCopy | Texto — Consulte a nossa equipe de | text_004 | A |
| pageCopy | Texto — especialistas | text_005 | A |
| pageCopy | Texto — para auditorias periciais (ABNT NBR 17225:2025), tre… | text_006 | A |
| pageCopy | Destino do botão — Agendar Reunião de 20 Minutos | text_007 | A |
| pageCopy | Botão — Agendar Reunião de 20 Minutos | text_008 | A |
| pageCopy | Botão — Enviar Mensagem por Escrito | text_009 | A |
| pageCopy | Texto — CONSULTORIA B2B & P&D | text_010 | A |
| pageCopy | Título — LeFul Design House ® | text_011 | A |
| pageCopy | Texto — Atendimento especializado para empresas de software,… | text_012 | A |
| pageCopy | Texto — E-mail: | text_013 | A |
| pageCopy | Botão — atendimento@leful.com.br | text_014 | A |
| pageCopy | Texto — Telefone / WhatsApp: | text_015 | A |
| pageCopy | Botão — (11) 91851-2332 | text_016 | A |
| pageCopy | Texto — LinkedIn: | text_017 | A |
| pageCopy | Botão — linkedin.com/company/leful-designhouse | text_018 | A |
| pageCopy | Texto — Demandas Acadêmicas & Bancas: | text_019 | A |
| pageCopy | Texto — Alunos e pesquisadores devem utilizar exclusivamente… | text_020 | A |
| pageCopy | Título — Formulário de Triagem Técnica | text_021 | A |
| pageCopy | Texto — Campos com asterisco (*) são de preenchimento compul… | text_022 | A |
| pageCopy | Destino do botão — Reunião em Vídeo | text_023 | A |
| pageCopy | Botão — Reunião em Vídeo | text_024 | A |
| pageCopy | Texto — Corrija os seguintes campos para prosseguir: | text_025 | A |
| pageCopy | Título — Mensagem Encaminhada com Sucesso | text_026 | A |
| pageCopy | Texto — Seus dados foram validados e inseridos na esteira de… | text_027 | A |
| pageCopy | Botão — Enviar Nova Mensagem | text_028 | A |
| pageCopy | Rótulo — Nome Completo | text_029 | A |
| pageCopy | Rótulo — E-mail Corporativo | text_030 | A |
| pageCopy | Rótulo — Escopo do Projeto | text_031 | A |
| pageCopy | Opção — -- Selecione o serviço -- | text_032 | A |
| pageCopy | Opção — Auditoria Express NBR 17225:2025 & Laudo Pericial | text_033 | A |
| pageCopy | Opção — Workshop In-Company CADUX ® (Treinamento) | text_034 | A |
| pageCopy | Opção — Consultoria para Design System Inclusivo | text_035 | A |
| pageCopy | Opção — Projetos de P&D em Web Agêntica e IA | text_036 | A |
| pageCopy | Opção — Adequação Regulatória (Art. 63 LBI / TAC) | text_037 | A |
| pageCopy | Rótulo — Empresa / Instituição | text_038 | A |
| pageCopy | Rótulo — Telefone com DDD | text_039 | A |
| pageCopy | Rótulo — Contexto da Demanda ou URL do Projeto * | text_040 | A |

## servicos · Services · /admin/servicos

| Bloco | Campo no painel | Chave | Leitura |
|---|---|---|---|
| pageCopy | Texto — Consultoria Especializada | text_001 | F |
| pageCopy | Texto — Nossas Frentes de Atuação | text_002 | A |
| pageCopy | Título — Design, Tecnologia | text_003 | A |
| pageCopy | Texto — e Educação | text_004 | A |
| pageCopy | Introdução / descrição — Na LeFul Design House, conectamos criação, desenvolvimento e apre | text_005 | F |
| pageCopy | Título — Entregáveis Estratégicos: | text_006 | F |
| pageCopy | Texto — Expertise Específica | text_007 | F |
| pageCopy | Texto — Soluções | text_008 | F |
| pageCopy | Título — para Desafios Complexos | text_009 | F |
| pageCopy | Introdução / descrição — Pacotes sob medida para engenharia de software, jurídico e times  | text_010 | F |
| pageCopy | Texto — Metodologia Prescritiva | text_011 | F |
| pageCopy | Título — Como Conduzimos Nossas | text_012 | F |
| pageCopy | Texto — Consultorias | text_013 | F |
| pageCopy | Introdução / descrição — Estrutura baseada em Design Science Research e na Engenharia da M | text_014 | F |
| pageCopy | Título — Etapas Detalhadas: | text_015 | F |
| pageCopy | Texto — Validação Pragmática | text_016 | F |
| pageCopy | Título — Artefatos e | text_017 | F |
| pageCopy | Texto — Projetos de Referência | text_018 | F |
| pageCopy | Introdução / descrição — Soluções desenvolvidas e homologadas pela LeFul Design House | text_019 | F |
| pageCopy | Texto do botão — Conhecer Projeto | text_020 | F |
| pageCopy | Texto — Reconhecimento Técnico | text_021 | F |
| pageCopy | Título — Chancela de | text_022 | F |
| pageCopy | Texto — Especialistas | text_023 | F |
| pageCopy | Introdução / descrição — O que dizem as principais referências nacionais em acessibilidade | text_024 | F |
| pageCopy | Título — Pronto para Adequar seu Produto Digital à | text_025 | F |
| pageCopy | Texto — ABNT NBR 17225 | text_026 | F |
| pageCopy | Introdução / descrição — Converse diretamente com o Dr. Renan de Paula Binda e solicite um | text_027 | F |
| pageCopy | Destino — /contato | text_028 | A |
| pageCopy | Texto do botão — Solicitar Proposta de Auditoria | text_029 | F |
| pageCopy | Destino — /academy | text_030 | A |
| pageCopy | Texto do botão — Conhecer Metodologia CADUX ® | text_031 | F |
| heroItems | Título | title | P |
| heroItems | Descrição | description | N |
| heroItems | Texto do botão | buttonText | N |
| heroItems | Destino do botão | link | P |
| heroItems | Estilo do destaque | bgClass | N |
| heroItems | Imagem (HTTPS) | image | N |
| processos | Título | titulo | F |
| processos | Descrição | descricao | F |
| processos | Detalhes da etapa | detalhes | F |
| cases | Título | titulo | P |
| cases | categoria | categoria | N |
| cases | Descrição | descricao | P |
| cases | Imagem (HTTPS) | imagem | N |
| cases | Valor em destaque | metrica.valor | N |
| cases | Descrição do destaque | metrica.label | N |
| cases | Destino do botão | link | P |
| depoimentos | Texto | texto | F |
| depoimentos | Avaliação (1 a 5) | avaliacao | F |
| depoimentos | Nome do autor | autor.nome | F |
| depoimentos | Cargo | autor.cargo | F |
| depoimentos | Instituição | autor.empresa | F |
| depoimentos | Foto do autor (HTTPS) | autor.foto | F |
| areasAtuacaoData | Título | titulo | P |
| areasAtuacaoData | Ícone | icone | N |
| areasAtuacaoData | Descrição | descricao | P |
| areasAtuacaoData | Entregáveis | entregaveis | P |
| areasAtuacaoData | Diferenciais e métricas | metricas | N |
| areasAtuacaoData | Texto do botão | cta.texto | P |
| areasAtuacaoData | Destino do botão | cta.link | P |
| solucoes | Título | titulo | F |
| solucoes | Ícone | icone | F |
| solucoes | Conteúdo e entregáveis | itens | F |

## projetos · Portfolio e catalog · /admin/projetos

| Bloco | Campo no painel | Chave | Leitura |
|---|---|---|---|
| pageCopy | Texto — Projetos de Design, Tecnologia e Educação | text_001 | F |
| pageCopy | Título — Projetos que conectam | text_002 | F |
| pageCopy | Texto — ideias e experiências | text_003 | F |
| pageCopy | Introdução / descrição — Conheça projetos e iniciativas da | text_004 | F |
| pageCopy | Texto — LeFul Design House | text_005 | F |
| pageCopy | Introdução / descrição — em design, tecnologia, acessibilidade e educação. Explore os cont | text_006 | F |
| pageCopy | Introdução / descrição — Nenhum projeto publicado nesta categoria. | text_007 | F |
| pageCopy | Texto do botão — Acessar Aplicação | text_008 | F |
| pageCopy | Texto do botão — Ver Detalhes do Projeto | text_009 | F |
| pageCopy | Título — Garantia de Autenticidade e Rigor Metodológico | text_010 | F |
| pageCopy | Introdução / descrição — Metodologias e sistemas proprietários com registros concedidos ju | text_011 | F |
| pageCopy | Texto — CADUX ® (Reg. 934006750) | text_012 | F |
| pageCopy | Texto — CoIn ® (Reg. BR512018051857-5) | text_013 | F |
| pageCopy | Texto — Jornada da Acessibilidade (SINOVA) | text_014 | F |
| pageCopy | Texto — Comissão ABNT/CB-040 | text_015 | F |
| pageCopy | Título — Precisa Aplicar Nossos | text_016 | F |
| pageCopy | Texto — Frameworks | text_017 | F |
| pageCopy | Título — na sua Organização? | text_018 | F |
| pageCopy | Introdução / descrição — Formatamos auditorias periciais, consultorias para bibliotecas de | text_019 | F |
| pageCopy | Destino — /contato | text_020 | F |
| pageCopy | Texto do botão — Solicitar Diagnóstico | text_021 | F |
| pageCopy | Destino — /servicos | text_022 | F |
| pageCopy | Texto do botão — Conhecer Serviços | text_023 | F |
| projects | Título | title | P |
| projects | Selo | badge | N |
| projects | Cor de destaque | tagColor | N |
| projects | Cliente ou instituição | client | N |
| projects | Período | year | N |
| projects | Categoria | category | N |
| projects | Registro ou reconhecimento | registroINPI | N |
| projects | Imagem (HTTPS) | image | N |
| projects | Chamada | headline | N |
| projects | Descrição | description | N |
| projects | Entregáveis | deliverables | N |
| projects | Destino interno | linkInterno | N |
| projects | Link externo (HTTPS) | externalUrl | N |

## academy · Academy · /admin/academy

| Bloco | Campo no painel | Chave | Leitura |
|---|---|---|---|
| pageCopy | Texto — Pesquisa Aplicada & P&D em Acessibilidade | text_001 | F |
| pageCopy | Texto — LeFul | text_002 | F |
| pageCopy | Título — Academy | text_003 | F |
| pageCopy | Texto — Educação, pesquisa e conhecimento compartilhado | text_004 | F |
| pageCopy | Introdução / descrição — A LeFul Academy reúne pesquisa aplicada, publicações, cursos e wo | text_005 | F |
| pageCopy | Destino — #publicacoes | text_006 | F |
| pageCopy | Texto do botão — Publicações & Livros | text_007 | F |
| pageCopy | Destino — #workshops | text_008 | F |
| pageCopy | Texto do botão — Workshops CADUX | text_009 | F |
| pageCopy | Título — A Metodologia | text_010 | F |
| pageCopy | Texto — Design Science Research | text_011 | F |
| pageCopy | Introdução / descrição — Diferente de abordagens opinativas de agências, a LeFul Academy o | text_012 | F |
| pageCopy | Texto — Design Science Research (Dresch et al., 2015) | text_013 | F |
| pageCopy | Introdução / descrição — : Relevância, Rigor e Design. Projetamos e avaliamos artefatos pr | text_014 | F |
| pageCopy | Título — 1. Ciclo de Relevância (Contexto & Problema Real) | text_015 | F |
| pageCopy | Introdução / descrição — Mapeamento de barreiras atitudinais, sensoriais e comunicacionais | text_016 | F |
| pageCopy | Título — 2. Ciclo de Rigor (Bases Teóricas & Normas ABNT) | text_017 | F |
| pageCopy | Introdução / descrição — Fundamentação nos 156 critérios da ABNT NBR 17225:2025, padrões W | text_018 | F |
| pageCopy | Título — 3. Ciclo de Design (Construção & Validação Pragmática) | text_019 | F |
| pageCopy | Introdução / descrição — Projetação de artefatos funcionais (CADUX, CoIn e Jornada da Aces | text_020 | F |
| pageCopy | Título — Ciclo da Espiral do Conhecimento Inclusivo | text_021 | F |
| pageCopy | Introdução / descrição — Aplicação da matriz SECI (Nonaka & Takeuchi, 1995) para transform | text_022 | F |
| pageCopy | Texto — Socialização: | text_023 | F |
| pageCopy | Texto — Co-design e vivência direta com pessoas usuárias com deficiência. | text_024 | F |
| pageCopy | Texto — Externalização: | text_025 | F |
| pageCopy | Texto — Sistematização de heurísticas em modelos visuais e cartas conceit | text_026 | F |
| pageCopy | Texto — Combinação: | text_027 | F |
| pageCopy | Texto — Cruzamento das dimensões de UX com os requisitos da NBR 17225. | text_028 | F |
| pageCopy | Texto — Internalização: | text_029 | F |
| pageCopy | Texto — Adoção natural da acessibilidade nos Design Systems pelas equipes | text_030 | F |
| pageCopy | Texto — Propriedade Intelectual & Ciência | text_031 | F |
| pageCopy | Título — Frameworks e | text_032 | F |
| pageCopy | Texto — Modelos Conceituais | text_033 | F |
| pageCopy | Introdução / descrição — Artefatos metodológicos desenvolvidos em programas de doutorado e | text_034 | F |
| pageCopy | Texto — Metodologia Validada | text_035 | F |
| pageCopy | Texto — Aplicação Direta: | text_036 | F |
| pageCopy | Texto — Produção Intelectual Qualificada | text_037 | F |
| pageCopy | Título — Publicações Científicas & | text_038 | F |
| pageCopy | Texto — Livros | text_039 | F |
| pageCopy | Destino — https://orcid.org/0000-0003-3432-2668 | text_040 | F |
| pageCopy | Texto do botão — Currículo Lattes / ORCID | text_041 | F |
| pageCopy | Texto do botão — Acessar Documento Oficial | text_042 | F |
| pageCopy | Texto do botão — Abrir arquivo ou EPUB | text_043 | F |
| pageCopy | Texto — Transferência Tecnológica | text_044 | F |
| pageCopy | Título — Capacitação Corporativa & | text_045 | F |
| pageCopy | Texto — Workshops CADUX | text_046 | F |
| pageCopy | Introdução / descrição — Formações práticas desenhadas para nivelar times de Produto, UX e | text_047 | F |
| pageCopy | Texto — Parcerias de P&D & Extensão | text_048 | F |
| pageCopy | Título — Conecte sua Instituição ao Estado da Arte da Pesquisa | text_049 | F |
| pageCopy | Introdução / descrição — Colaboramos com universidades corporativas, centros de P&D, polos | text_050 | F |
| pageCopy | Destino — /contato | text_051 | F |
| pageCopy | Texto do botão — Propor Projeto Conjunto de P&D | text_052 | F |
| pageCopy | Destino — /sobre | text_053 | F |
| pageCopy | Texto do botão — Conhecer Liderança Técnica | text_054 | F |
| publicacoes | Tipo | tipo | N |
| publicacoes | Ano | ano | N |
| publicacoes | Título | titulo | P |
| publicacoes | Editora ou veículo | veiculo | N |
| publicacoes | Descrição | descricao | P |
| publicacoes | Destino do botão | link | P |
| publicacoes | Destaque | destaque | N |
| publicacoes | Autores | autores | N |
| publicacoes | Arquivo ou EPUB (HTTPS) | arquivo_url | N |
| modelos | Número de exibição | numero | N |
| modelos | Título | titulo | P |
| modelos | Descrição | descricao | P |
| modelos | Aplicação | aplicacao | N |
| workshops | Título | titulo | P |
| workshops | Tipo | tipo | N |
| workshops | Descrição | descricao | P |
| workshops | Conteúdo e entregáveis | itens | N |
| workshops | Texto do botão | cta.texto | P |
| workshops | Destino do botão | cta.link | P |
| workshops | Carga horária | carga_horaria | N |
| workshops | Modalidade | modalidade | N |

## Cursos e arquivos

CourseManager → course.functions → courses (slug, title, subtitle, description, authors, institution, hours, cover_url, accessibility, position, published), course_units (course_id, slug, title, subtitle, description, topics, duration, lesson_count, objectives, activities, position), course_lessons (unit_id, título, tipo, duração, texto, mídia e ordem). P em Course, Unit e catalog. Admin, publicação pela árvore do curso, consultas admin-courses e públicas. Não há equivalência demonstrada com matrícula ou certificado.

MediaField e admin.midias → site-media/uploads, endereço /api/public/media, assinatura por objeto. P para nome, formato, tamanho e endereço. N para dependências, licenças e cache do CDN. restricted-media e client-files são superfícies separadas. Políticas efetivamente implantadas não verificadas.
