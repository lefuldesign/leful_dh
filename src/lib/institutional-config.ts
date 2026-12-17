// Gerado a partir dos textos originais das páginas institucionais; os valores "default" preservam a redação original.
import type { ContentDefinition } from "./content-config";

export const institutionalPages = ["home", "sobre", "manifesto", "contato"] as const;
export type InstitutionalPage = (typeof institutionalPages)[number];
export const institutionalPaths: Record<InstitutionalPage, "/" | "/sobre" | "/manifesto" | "/contato"> = {"home":"/","sobre":"/sobre","manifesto":"/manifesto","contato":"/contato"};
export const institutionalConfig: Record<InstitutionalPage, ContentDefinition> = {
  "home": {
    "label": "Início",
    "description": "Chamadas de abertura, posicionamento, seções de apresentação e botões da página inicial. O card laranja da marca permanece fixo.",
    "sections": {
      "pageCopy": {
        "label": "Textos da página",
        "titleKey": "",
        "singleton": true,
        "fields": [
          {
            "key": "text_001",
            "label": "Título — A",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "A"
          },
          {
            "key": "text_002",
            "label": "Título — LeFul Design House",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "LeFul Design House"
          },
          {
            "key": "text_003",
            "label": "Título — é uma casa de projetos em",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "é uma casa de projetos em"
          },
          {
            "key": "text_004",
            "label": "Título — design, tecnologia e educação.",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "design, tecnologia e educação."
          },
          {
            "key": "text_005",
            "label": "Texto — Criamos",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "Criamos"
          },
          {
            "key": "text_006",
            "label": "Texto — produtos digitais, identidades e experiências",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "produtos digitais, identidades e experiências"
          },
          {
            "key": "text_007",
            "label": "Texto — , desenvolvemos",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": ", desenvolvemos"
          },
          {
            "key": "text_008",
            "label": "Texto — tecnologia com propósito",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "tecnologia com propósito"
          },
          {
            "key": "text_009",
            "label": "Texto — e transformamos",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "e transformamos"
          },
          {
            "key": "text_010",
            "label": "Texto — pesquisa em educação",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "pesquisa em educação"
          },
          {
            "key": "text_011",
            "label": "Texto — — com a acessibilidade e a inclusão presentes em cad…",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "— com a acessibilidade e a inclusão presentes em cada projeto."
          },
          {
            "key": "text_012",
            "label": "Destino do botão — Manifesto Metodológico",
            "kind": "link",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "/manifesto"
          },
          {
            "key": "text_013",
            "label": "Botão — Manifesto Metodológico",
            "kind": "text",
            "required": false,
            "group": "A LeFul Design House é uma casa de projetos em design, tecnologia e ed…",
            "default": "Manifesto Metodológico"
          },
          {
            "key": "text_014",
            "label": "Título — DESIGN & TECNOLOGIA SOB MEDIDA",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "DESIGN & TECNOLOGIA SOB MEDIDA"
          },
          {
            "key": "text_015",
            "label": "Texto — Do conceito ao código, projetamos",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "Do conceito ao código, projetamos"
          },
          {
            "key": "text_016",
            "label": "Texto — interfaces, sites, plataformas e design systems",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "interfaces, sites, plataformas e design systems"
          },
          {
            "key": "text_017",
            "label": "Texto — que unem estética, usabilidade e engenharia front-en…",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "que unem estética, usabilidade e engenharia front-end de qualidade."
          },
          {
            "key": "text_018",
            "label": "Texto — Cada entrega nasce acessível e em conformidade com a",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "Cada entrega nasce acessível e em conformidade com a"
          },
          {
            "key": "text_019",
            "label": "Texto — ABNT NBR 17225",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "ABNT NBR 17225"
          },
          {
            "key": "text_020",
            "label": "Texto — e as",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "e as"
          },
          {
            "key": "text_021",
            "label": "Texto — WCAG 2.2",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "WCAG 2.2"
          },
          {
            "key": "text_022",
            "label": "Texto — — porque um bom projeto funciona para todas as pesso…",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "— porque um bom projeto funciona para todas as pessoas."
          },
          {
            "key": "text_023",
            "label": "Destino do botão — Conheça Nossos Projetos",
            "kind": "link",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "/projetos"
          },
          {
            "key": "text_024",
            "label": "Botão — Conheça Nossos Projetos",
            "kind": "text",
            "required": false,
            "group": "DESIGN & TECNOLOGIA SOB MEDIDA",
            "default": "Conheça Nossos Projetos"
          },
          {
            "key": "text_025",
            "label": "Título — EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "EDUCAÇÃO, PESQUISA & INOVAÇÃO"
          },
          {
            "key": "text_026",
            "label": "Texto — Transformamos pesquisa em conhecimento aplicado: fra…",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "Transformamos pesquisa em conhecimento aplicado: frameworks próprios validados por"
          },
          {
            "key": "text_027",
            "label": "Texto — Design Science Research (PPGEGC/UFSC)",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "Design Science Research (PPGEGC/UFSC)"
          },
          {
            "key": "text_028",
            "label": "Texto — e registrados no INPI, como o método",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "e registrados no INPI, como o método"
          },
          {
            "key": "text_029",
            "label": "Texto — CADUX",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "CADUX"
          },
          {
            "key": "text_030",
            "label": "Texto — e o simulador interativo",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "e o simulador interativo"
          },
          {
            "key": "text_031",
            "label": "Texto — Jornada da Acessibilidade",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "Jornada da Acessibilidade"
          },
          {
            "key": "text_032",
            "label": "Texto — Pela",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "Pela"
          },
          {
            "key": "text_033",
            "label": "Texto — LeFul Academy",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "LeFul Academy"
          },
          {
            "key": "text_034",
            "label": "Texto — , oferecemos cursos, workshops e materiais educacion…",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": ", oferecemos cursos, workshops e materiais educacionais, e pesquisamos"
          },
          {
            "key": "text_035",
            "label": "Texto — Web Agêntica e Inteligência Artificial",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "Web Agêntica e Inteligência Artificial"
          },
          {
            "key": "text_036",
            "label": "Texto — para ambientes de aprendizagem e plataformas digitai…",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "para ambientes de aprendizagem e plataformas digitais."
          },
          {
            "key": "text_037",
            "label": "Destino do botão — LeFul Academy & Pesquisas",
            "kind": "link",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "/academy"
          },
          {
            "key": "text_038",
            "label": "Botão — LeFul Academy & Pesquisas",
            "kind": "text",
            "required": false,
            "group": "EDUCAÇÃO, PESQUISA & INOVAÇÃO",
            "default": "LeFul Academy & Pesquisas"
          },
          {
            "key": "text_039",
            "label": "Título — Design, tecnologia e educação: três frentes, um mesm…",
            "kind": "text",
            "required": false,
            "group": "Design, tecnologia e educação: três frentes, um mesmo compromisso com…",
            "default": "Design, tecnologia e educação: três frentes, um mesmo compromisso com a inclusão."
          },
          {
            "key": "text_040",
            "label": "Texto — Uma casa de projetos liderada por quem integrou o",
            "kind": "text",
            "required": false,
            "group": "Design, tecnologia e educação: três frentes, um mesmo compromisso com…",
            "default": "Uma casa de projetos liderada por quem integrou o"
          },
          {
            "key": "text_041",
            "label": "Texto — Comitê ABNT/CB-040",
            "kind": "text",
            "required": false,
            "group": "Design, tecnologia e educação: três frentes, um mesmo compromisso com…",
            "default": "Comitê ABNT/CB-040"
          },
          {
            "key": "text_042",
            "label": "Texto — e une prática de mercado à pesquisa acadêmica (",
            "kind": "text",
            "required": false,
            "group": "Design, tecnologia e educação: três frentes, um mesmo compromisso com…",
            "default": "e une prática de mercado à pesquisa acadêmica ("
          },
          {
            "key": "text_043",
            "label": "Texto — PPGEGC/UFSC",
            "kind": "text",
            "required": false,
            "group": "Design, tecnologia e educação: três frentes, um mesmo compromisso com…",
            "default": "PPGEGC/UFSC"
          },
          {
            "key": "text_044",
            "label": "Texto — Logotipo oficial da LeFul Design House",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Logotipo oficial da LeFul Design House"
          },
          {
            "key": "text_045",
            "label": "Título — Uma casa de projetos:",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Uma casa de projetos:"
          },
          {
            "key": "text_046",
            "label": "Título — do conceito à experiência",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "do conceito à experiência"
          },
          {
            "key": "text_047",
            "label": "Texto — Somos uma",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Somos uma"
          },
          {
            "key": "text_048",
            "label": "Texto — casa de projetos que integra Design, Tecnologia e Ed…",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "casa de projetos que integra Design, Tecnologia e Educação"
          },
          {
            "key": "text_049",
            "label": "Texto — . Atuamos em quatro frentes principais:",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": ". Atuamos em quatro frentes principais:"
          },
          {
            "key": "text_050",
            "label": "Texto — Design de Produtos & Identidade:",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Design de Produtos & Identidade:"
          },
          {
            "key": "text_051",
            "label": "Item — UX, interfaces, identidade visual e design systems i…",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "UX, interfaces, identidade visual e design systems inclusivos."
          },
          {
            "key": "text_052",
            "label": "Texto — Tecnologia & Desenvolvimento:",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Tecnologia & Desenvolvimento:"
          },
          {
            "key": "text_053",
            "label": "Item — Sites, plataformas e soluções com IA, construídos co…",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Sites, plataformas e soluções com IA, construídos com código acessível."
          },
          {
            "key": "text_054",
            "label": "Texto — Educação & Capacitação:",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Educação & Capacitação:"
          },
          {
            "key": "text_055",
            "label": "Item — Cursos, workshops CADUX e recursos educacionais digi…",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Cursos, workshops CADUX e recursos educacionais digitais."
          },
          {
            "key": "text_056",
            "label": "Texto — Acessibilidade & Conformidade:",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Acessibilidade & Conformidade:"
          },
          {
            "key": "text_057",
            "label": "Item — Auditorias e laudos ABNT NBR 17225 e LBI para produt…",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Auditorias e laudos ABNT NBR 17225 e LBI para produtos existentes."
          },
          {
            "key": "text_058",
            "label": "Destino do botão — Conheça Nossos Serviços",
            "kind": "link",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "/servicos"
          },
          {
            "key": "text_059",
            "label": "Botão — Conheça Nossos Serviços",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Conheça Nossos Serviços"
          },
          {
            "key": "text_060",
            "label": "Destino do botão — Nossa Política de Acessibilidade",
            "kind": "link",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "/politica"
          },
          {
            "key": "text_061",
            "label": "Botão — Nossa Política de Acessibilidade",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos: do conceito à experiência.",
            "default": "Nossa Política de Acessibilidade"
          },
          {
            "key": "text_062",
            "label": "Título — Vamos tirar o seu",
            "kind": "text",
            "required": false,
            "group": "Vamos tirar o seu próximo projeto do papel?",
            "default": "Vamos tirar o seu"
          },
          {
            "key": "text_063",
            "label": "Título — próximo projeto",
            "kind": "text",
            "required": false,
            "group": "Vamos tirar o seu próximo projeto do papel?",
            "default": "próximo projeto"
          },
          {
            "key": "text_064",
            "label": "Título — do papel?",
            "kind": "text",
            "required": false,
            "group": "Vamos tirar o seu próximo projeto do papel?",
            "default": "do papel?"
          },
          {
            "key": "text_065",
            "label": "Texto — Conte sua ideia: projetamos, desenvolvemos e capacit…",
            "kind": "textarea",
            "required": false,
            "group": "Vamos tirar o seu próximo projeto do papel?",
            "default": "Conte sua ideia: projetamos, desenvolvemos e capacitamos equipes para criar experiências digitais inclusivas e de alto impacto."
          },
          {
            "key": "text_066",
            "label": "Destino do botão — Iniciar um Projeto",
            "kind": "link",
            "required": false,
            "group": "Vamos tirar o seu próximo projeto do papel?",
            "default": "/contato"
          },
          {
            "key": "text_067",
            "label": "Botão — Iniciar um Projeto",
            "kind": "text",
            "required": false,
            "group": "Vamos tirar o seu próximo projeto do papel?",
            "default": "Iniciar um Projeto"
          },
          {
            "key": "text_068",
            "label": "Botão — Voltar ao topo",
            "kind": "text",
            "required": false,
            "group": "Vamos tirar o seu próximo projeto do papel?",
            "default": "Voltar ao topo"
          }
        ]
      }
    }
  },
  "sobre": {
    "label": "Sobre",
    "description": "Liderança, trajetória, frentes de atuação, etapas de trabalho e chamadas da página Sobre.",
    "sections": {
      "pageCopy": {
        "label": "Textos da página",
        "titleKey": "",
        "singleton": true,
        "fields": [
          {
            "key": "text_001",
            "label": "Texto — LeFul Design House · Design, Tecnologia e Educação",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "LeFul Design House · Design, Tecnologia e Educação"
          },
          {
            "key": "text_002",
            "label": "Título — Uma casa de projetos que conecta",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "Uma casa de projetos que conecta"
          },
          {
            "key": "text_003",
            "label": "Título — Design, Tecnologia",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "Design, Tecnologia"
          },
          {
            "key": "text_004",
            "label": "Título — e",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "e"
          },
          {
            "key": "text_005",
            "label": "Título — Educação",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "Educação"
          },
          {
            "key": "text_006",
            "label": "Texto — A",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "A"
          },
          {
            "key": "text_007",
            "label": "Texto — LeFul Design House",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "LeFul Design House"
          },
          {
            "key": "text_008",
            "label": "Texto — articula Design, Tecnologia e Educação em projetos d…",
            "kind": "textarea",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "articula Design, Tecnologia e Educação em projetos de pesquisa aplicada, acessibilidade digital, experiência inclusiva e aprendizagem. Conectamos ideias, métodos e pessoas para transformar conceitos em experiências."
          },
          {
            "key": "text_009",
            "label": "Destino do botão — Iniciar um Projeto",
            "kind": "link",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "/contato"
          },
          {
            "key": "text_010",
            "label": "Botão — Iniciar um Projeto",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "Iniciar um Projeto"
          },
          {
            "key": "text_011",
            "label": "Botão — Como trabalhamos",
            "kind": "text",
            "required": false,
            "group": "Uma casa de projetos que conecta Design, Tecnologia e Educação",
            "default": "Como trabalhamos"
          },
          {
            "key": "text_012",
            "label": "Título — Autoridade Técnica e",
            "kind": "text",
            "required": false,
            "group": "Autoridade Técnica e Liderança Científica",
            "default": "Autoridade Técnica e"
          },
          {
            "key": "text_013",
            "label": "Título — Liderança Científica",
            "kind": "text",
            "required": false,
            "group": "Autoridade Técnica e Liderança Científica",
            "default": "Liderança Científica"
          },
          {
            "key": "text_014",
            "label": "Texto — A vantagem competitiva da tríade: acadêmico, especia…",
            "kind": "text",
            "required": false,
            "group": "Autoridade Técnica e Liderança Científica",
            "default": "A vantagem competitiva da tríade: acadêmico, especialista e empreendedor"
          },
          {
            "key": "text_015",
            "label": "Botão — Perfil no LinkedIn",
            "kind": "text",
            "required": false,
            "group": "Autoridade Técnica e Liderança Científica",
            "default": "Perfil no LinkedIn"
          },
          {
            "key": "text_016",
            "label": "Título — Compromisso com a Excelência e a Inclusão Real",
            "kind": "text",
            "required": false,
            "group": "Autoridade Técnica e Liderança Científica",
            "default": "Compromisso com a Excelência e a Inclusão Real"
          },
          {
            "key": "text_017",
            "label": "Texto — Com histórico de docência no ensino superior e coori…",
            "kind": "textarea",
            "required": false,
            "group": "Autoridade Técnica e Liderança Científica",
            "default": "Com histórico de docência no ensino superior e coorientações no programa de pós-graduação da UFSC, o Dr. Renan estrutura a atuação da LeFul sob o preceito de que"
          },
          {
            "key": "text_018",
            "label": "Texto — a acessibilidade não é um favor, mas a própria medid…",
            "kind": "textarea",
            "required": false,
            "group": "Autoridade Técnica e Liderança Científica",
            "default": "a acessibilidade não é um favor, mas a própria medida de inteligência e usabilidade de uma interface digital"
          },
          {
            "key": "text_019",
            "label": "Título — Chancelas e Ativos Estratégicos:",
            "kind": "text",
            "required": false,
            "group": "Autoridade Técnica e Liderança Científica",
            "default": "Chancelas e Ativos Estratégicos:"
          },
          {
            "key": "text_020",
            "label": "Texto — Ilustração conceitual da marca LeFul.",
            "kind": "text",
            "required": false,
            "group": "Do conceito à experiência",
            "default": "Ilustração conceitual da marca LeFul."
          },
          {
            "key": "text_021",
            "label": "Texto — Como trabalhamos",
            "kind": "text",
            "required": false,
            "group": "Do conceito à experiência",
            "default": "Como trabalhamos"
          },
          {
            "key": "text_022",
            "label": "Título — Do conceito à experiência",
            "kind": "text",
            "required": false,
            "group": "Do conceito à experiência",
            "default": "Do conceito à experiência"
          },
          {
            "key": "text_023",
            "label": "Texto — Cada projeto passa pelas três frentes da casa. A pes…",
            "kind": "textarea",
            "required": false,
            "group": "Do conceito à experiência",
            "default": "Cada projeto passa pelas três frentes da casa. A pesquisa orienta o design, a tecnologia dá forma à solução e a educação garante que o aprendizado continue com quem vai usar e manter o resultado."
          },
          {
            "key": "text_024",
            "label": "Título — Trajetória Pautada em",
            "kind": "text",
            "required": false,
            "group": "Trajetória Pautada em Ciência e Propriedade Intelectual",
            "default": "Trajetória Pautada em"
          },
          {
            "key": "text_025",
            "label": "Título — Ciência e Propriedade Intelectual",
            "kind": "text",
            "required": false,
            "group": "Trajetória Pautada em Ciência e Propriedade Intelectual",
            "default": "Ciência e Propriedade Intelectual"
          },
          {
            "key": "text_026",
            "label": "Texto — A consolidação de um ecossistema metodológico regist…",
            "kind": "text",
            "required": false,
            "group": "Trajetória Pautada em Ciência e Propriedade Intelectual",
            "default": "A consolidação de um ecossistema metodológico registrado e validado"
          },
          {
            "key": "text_027",
            "label": "Título — Três frentes,",
            "kind": "text",
            "required": false,
            "group": "Três frentes, um princípio",
            "default": "Três frentes,"
          },
          {
            "key": "text_028",
            "label": "Título — um princípio",
            "kind": "text",
            "required": false,
            "group": "Três frentes, um princípio",
            "default": "um princípio"
          },
          {
            "key": "text_029",
            "label": "Texto — Design, Tecnologia e Educação conectados pela acessi…",
            "kind": "text",
            "required": false,
            "group": "Três frentes, um princípio",
            "default": "Design, Tecnologia e Educação conectados pela acessibilidade"
          },
          {
            "key": "text_030",
            "label": "Título — Por que Escolher a",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Por que Escolher a"
          },
          {
            "key": "text_031",
            "label": "Título — LeFul Design House",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "LeFul Design House"
          },
          {
            "key": "text_032",
            "label": "Texto — Pesquisa, normas técnicas e desenvolvimento na mesma…",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Pesquisa, normas técnicas e desenvolvimento na mesma casa de projetos"
          },
          {
            "key": "text_033",
            "label": "Título — Dentro da Comissão ABNT",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Dentro da Comissão ABNT"
          },
          {
            "key": "text_034",
            "label": "Texto — Você é orientado por quem participou da redação técn…",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Você é orientado por quem participou da redação técnica da"
          },
          {
            "key": "text_035",
            "label": "Texto — NBR 17225:2025",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "NBR 17225:2025"
          },
          {
            "key": "text_036",
            "label": "Texto — , garantindo interpretação autêntica dos 156 critéri…",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": ", garantindo interpretação autêntica dos 156 critérios e segurança contra autuações."
          },
          {
            "key": "text_037",
            "label": "Título — Metodologias Registradas",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Metodologias Registradas"
          },
          {
            "key": "text_038",
            "label": "Texto — Ferramentas proprietárias como o",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Ferramentas proprietárias como o"
          },
          {
            "key": "text_039",
            "label": "Texto — CADUX",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "CADUX"
          },
          {
            "key": "text_040",
            "label": "Texto — e o jogo",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "e o jogo"
          },
          {
            "key": "text_041",
            "label": "Texto — Jornada da Acessibilidade",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Jornada da Acessibilidade"
          },
          {
            "key": "text_042",
            "label": "Texto — , validadas cientificamente e registradas junto ao I…",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": ", validadas cientificamente e registradas junto ao INPI."
          },
          {
            "key": "text_043",
            "label": "Título — Entrega em Código Real",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Entrega em Código Real"
          },
          {
            "key": "text_044",
            "label": "Texto — Nossos laudos técnicos incluem trechos de código sem…",
            "kind": "textarea",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Nossos laudos técnicos incluem trechos de código semântico e WAI-ARIA prontos para os desenvolvedores aplicarem no Jira ou GitHub sem ambiguidades."
          },
          {
            "key": "text_045",
            "label": "Título — Ecossistema de Inovação e Articulação Institucional",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Ecossistema de Inovação e Articulação Institucional"
          },
          {
            "key": "text_046",
            "label": "Texto — PPGEGC / UFSC",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "PPGEGC / UFSC"
          },
          {
            "key": "text_047",
            "label": "Texto — LaMiD",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "LaMiD"
          },
          {
            "key": "text_048",
            "label": "Texto — ABNT Comitê CB-040",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "ABNT Comitê CB-040"
          },
          {
            "key": "text_049",
            "label": "Texto — SINOVA Inovação UFSC",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "SINOVA Inovação UFSC"
          },
          {
            "key": "text_050",
            "label": "Texto — Framework CADUX",
            "kind": "text",
            "required": false,
            "group": "Por que Escolher a LeFul Design House?",
            "default": "Framework CADUX"
          },
          {
            "key": "text_051",
            "label": "Título — Vamos criar o seu próximo projeto?",
            "kind": "text",
            "required": false,
            "group": "Vamos criar o seu próximo projeto?",
            "default": "Vamos criar o seu próximo projeto?"
          },
          {
            "key": "text_052",
            "label": "Texto — Converse com a LeFul sobre produtos digitais, tecnol…",
            "kind": "textarea",
            "required": false,
            "group": "Vamos criar o seu próximo projeto?",
            "default": "Converse com a LeFul sobre produtos digitais, tecnologia ou formação de equipes. Construímos juntos o escopo certo para o seu desafio."
          },
          {
            "key": "text_053",
            "label": "Destino do botão — Iniciar um Projeto",
            "kind": "link",
            "required": false,
            "group": "Vamos criar o seu próximo projeto?",
            "default": "/contato"
          },
          {
            "key": "text_054",
            "label": "Botão — Iniciar um Projeto",
            "kind": "text",
            "required": false,
            "group": "Vamos criar o seu próximo projeto?",
            "default": "Iniciar um Projeto"
          },
          {
            "key": "text_055",
            "label": "Destino do botão — Conheça Nossos Serviços",
            "kind": "link",
            "required": false,
            "group": "Vamos criar o seu próximo projeto?",
            "default": "/servicos"
          },
          {
            "key": "text_056",
            "label": "Botão — Conheça Nossos Serviços",
            "kind": "text",
            "required": false,
            "group": "Vamos criar o seu próximo projeto?",
            "default": "Conheça Nossos Serviços"
          },
          {
            "key": "lideranca_nome",
            "label": "Nome",
            "kind": "text",
            "required": false,
            "group": "Dados da liderança",
            "default": "Dr. Renan de Paula Binda"
          },
          {
            "key": "lideranca_cargo",
            "label": "Cargo",
            "kind": "text",
            "required": false,
            "group": "Dados da liderança",
            "default": "Fundador · Design, Tecnologia e Educação"
          },
          {
            "key": "lideranca_titulacao",
            "label": "Titulação",
            "kind": "text",
            "required": false,
            "group": "Dados da liderança",
            "default": "Doutor e Pós-Doutor em Engenharia e Gestão do Conhecimento (PPGEGC / UFSC)"
          },
          {
            "key": "lideranca_bio",
            "label": "Apresentação",
            "kind": "textarea",
            "required": false,
            "group": "Dados da liderança",
            "default": "Pesquisador do Laboratório de Mídia e Inclusão Digital (LaMiD/UFSC) e membro da Comissão de Estudo Especial de Acessibilidade da ABNT (CB-040), onde colaborou na elaboração da norma ABNT NBR 17225:2025. Com mais de 20 anos de experiência em projetos de tecnologia, lidera a LeFul unindo rigor científico, conformidade técnica e engenharia prescritiva em código para transformar a acessibilidade digital em vantagem competitiva."
          },
          {
            "key": "lideranca_foto",
            "label": "Foto",
            "kind": "https",
            "required": false,
            "group": "Dados da liderança",
            "default": "https://uycxgjzhawzvblaqlpdc.supabase.co/storage/v1/object/public/img/Perfil_Foto2.png"
          },
          {
            "key": "lideranca_chaves",
            "label": "Credenciais (uma por linha)",
            "kind": "lines",
            "required": false,
            "group": "Dados da liderança",
            "default": [
              "Comissão ABNT NBR 17225 (CB-040)",
              "Pesquisador LaMiD / PPGEGC / UFSC",
              "Criador do Framework CADUX (INPI)",
              "Autor do livro 'Janelas para o Futuro'",
              "Web Agêntica e Sistemas Inteligentes de Mediação"
            ]
          },
          {
            "key": "lideranca_linkedin",
            "label": "LinkedIn",
            "kind": "https",
            "required": false,
            "group": "Dados da liderança",
            "default": "https://www.linkedin.com/in/renan-p-binda"
          },
          {
            "key": "historia_1_ano",
            "label": "Marco 1 — Ano",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "2018"
          },
          {
            "key": "historia_1_evento",
            "label": "Marco 1 — Marco",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Origem Científica e Registro do Software CoIn"
          },
          {
            "key": "historia_1_descricao",
            "label": "Marco 1 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Desenvolvimento do primeiro artefato interativo para diretrizes de acessibilidade na educação, financiado pela CAPES e registrado no INPI sob n° BR512018051857-5 em parceria com a UFSC."
          },
          {
            "key": "historia_2_ano",
            "label": "Marco 2 — Ano",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "2019"
          },
          {
            "key": "historia_2_evento",
            "label": "Marco 2 — Marco",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Incubação e Conexão com o Ecossistema de SC"
          },
          {
            "key": "historia_2_descricao",
            "label": "Marco 2 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Ingresso no Cocreation Lab (Centro Sapiens) em Florianópolis, refinando os primeiros modelos de negócios orientados à economia criativa e mediação do conhecimento."
          },
          {
            "key": "historia_3_ano",
            "label": "Marco 3 — Ano",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "2023"
          },
          {
            "key": "historia_3_evento",
            "label": "Marco 3 — Marco",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Tese de Doutorado e Criação do Método CADUX"
          },
          {
            "key": "historia_3_descricao",
            "label": "Marco 3 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Defesa da tese de doutorado no PPGEGC/UFSC estabelecendo o modelo multidimensional de inclusão (5 dimensões) e registro da marca e do método CADUX no INPI (Reg. 934006750)."
          },
          {
            "key": "historia_4_ano",
            "label": "Marco 4 — Ano",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "2024"
          },
          {
            "key": "historia_4_evento",
            "label": "Marco 4 — Marco",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Atuação na ABNT e Simulador 'Jornada da Acessibilidade'"
          },
          {
            "key": "historia_4_descricao",
            "label": "Marco 4 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Participação na comissão CB-040 da ABNT para elaboração da NBR 17225:2025 e contemplado no Edital Fábrica de Jogos da SINOVA/UFSC com o jogo analógico 'Jornada da Acessibilidade'."
          },
          {
            "key": "historia_5_ano",
            "label": "Marco 5 — Ano",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "2025 - 2026"
          },
          {
            "key": "historia_5_evento",
            "label": "Marco 5 — Marco",
            "kind": "text",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Publicações e Web Agêntica"
          },
          {
            "key": "historia_5_descricao",
            "label": "Marco 5 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Marcos da trajetória",
            "default": "Publicação do livro 'Janelas para o Futuro' com prefácio de Reinaldo Ferraz (NIC.br), artigos em revista Qualis A e consolidação da plataforma CADUX para auditoria de acessibilidade voltada a agentes de IA."
          },
          {
            "key": "pilares_1_titulo",
            "label": "Frente 1 — Título",
            "kind": "text",
            "required": false,
            "group": "Frentes de atuação",
            "default": "Design"
          },
          {
            "key": "pilares_1_descricao",
            "label": "Frente 1 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Frentes de atuação",
            "default": "Experiência do usuário, identidade, interfaces e produtos digitais pensados desde o início para pessoas reais e diversas."
          },
          {
            "key": "pilares_2_titulo",
            "label": "Frente 2 — Título",
            "kind": "text",
            "required": false,
            "group": "Frentes de atuação",
            "default": "Tecnologia"
          },
          {
            "key": "pilares_2_descricao",
            "label": "Frente 2 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Frentes de atuação",
            "default": "Desenvolvimento front-end, arquitetura de interfaces, inteligência artificial e web agêntica, com código semântico e acessível."
          },
          {
            "key": "pilares_3_titulo",
            "label": "Frente 3 — Título",
            "kind": "text",
            "required": false,
            "group": "Frentes de atuação",
            "default": "Educação"
          },
          {
            "key": "pilares_3_descricao",
            "label": "Frente 3 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Frentes de atuação",
            "default": "Pesquisa aplicada, frameworks, cursos, livros e capacitação de equipes para que o conhecimento permaneça depois do projeto."
          },
          {
            "key": "pilares_4_titulo",
            "label": "Frente 4 — Título",
            "kind": "text",
            "required": false,
            "group": "Frentes de atuação",
            "default": "Acessibilidade como princípio"
          },
          {
            "key": "pilares_4_descricao",
            "label": "Frente 4 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Frentes de atuação",
            "default": "Não é um serviço isolado: atravessa cada frente, orientada pela ABNT NBR 17225:2025, pela LBI e pelas WCAG."
          },
          {
            "key": "etapas_1_numero",
            "label": "Etapa 1 — Número",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "01"
          },
          {
            "key": "etapas_1_titulo",
            "label": "Etapa 1 — Título",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "Escutar e investigar"
          },
          {
            "key": "etapas_1_descricao",
            "label": "Etapa 1 — Descrição",
            "kind": "textarea",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "Entendemos o contexto, as pessoas envolvidas e as barreiras existentes com métodos de pesquisa."
          },
          {
            "key": "etapas_2_numero",
            "label": "Etapa 2 — Número",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "02"
          },
          {
            "key": "etapas_2_titulo",
            "label": "Etapa 2 — Título",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "Conceber e prototipar"
          },
          {
            "key": "etapas_2_descricao",
            "label": "Etapa 2 — Descrição",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "Design e tecnologia trabalham juntos para transformar hipóteses em soluções testáveis."
          },
          {
            "key": "etapas_3_numero",
            "label": "Etapa 3 — Número",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "03"
          },
          {
            "key": "etapas_3_titulo",
            "label": "Etapa 3 — Título",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "Construir e validar"
          },
          {
            "key": "etapas_3_descricao",
            "label": "Etapa 3 — Descrição",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "Desenvolvemos, avaliamos com usuários e ajustamos com base em evidências."
          },
          {
            "key": "etapas_4_numero",
            "label": "Etapa 4 — Número",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "04"
          },
          {
            "key": "etapas_4_titulo",
            "label": "Etapa 4 — Título",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "Compartilhar conhecimento"
          },
          {
            "key": "etapas_4_descricao",
            "label": "Etapa 4 — Descrição",
            "kind": "text",
            "required": false,
            "group": "Etapas de trabalho",
            "default": "Documentamos e capacitamos as equipes, tornando cada projeto também um processo educativo."
          }
        ]
      }
    }
  },
  "manifesto": {
    "label": "Manifesto",
    "description": "Abertura, princípios e compromisso final do Manifesto Metodológico.",
    "sections": {
      "pageCopy": {
        "label": "Textos da página",
        "titleKey": "",
        "singleton": true,
        "fields": [
          {
            "key": "text_001",
            "label": "Título — Manifesto",
            "kind": "text",
            "required": false,
            "group": "Manifesto LeFul Design House",
            "default": "Manifesto"
          },
          {
            "key": "text_002",
            "label": "Título — LeFul Design House",
            "kind": "text",
            "required": false,
            "group": "Manifesto LeFul Design House",
            "default": "LeFul Design House"
          },
          {
            "key": "text_003",
            "label": "Texto — Princípios orientadores para a Engenharia da Mediaçã…",
            "kind": "textarea",
            "required": false,
            "group": "Manifesto LeFul Design House",
            "default": "Princípios orientadores para a Engenharia da Mediação, Design Inclusivo de Alto Impacto e Conformidade Normativa na Era Digital."
          },
          {
            "key": "text_004",
            "label": "Título — Sobre o",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "Sobre o"
          },
          {
            "key": "text_005",
            "label": "Título — Nosso Manifesto",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "Nosso Manifesto"
          },
          {
            "key": "text_006",
            "label": "Texto — Na",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "Na"
          },
          {
            "key": "text_007",
            "label": "Texto — LeFul Design House",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "LeFul Design House"
          },
          {
            "key": "text_008",
            "label": "Texto — , rejeitamos o design como mero artifício estético o…",
            "kind": "textarea",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": ", rejeitamos o design como mero artifício estético ou verniz de superfície. Compreendemos o design e a tecnologia como"
          },
          {
            "key": "text_009",
            "label": "Texto — sistemas mediadores de conhecimento",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "sistemas mediadores de conhecimento"
          },
          {
            "key": "text_010",
            "label": "Texto — fundamentais para a garantia de direitos, equidade e…",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "fundamentais para a garantia de direitos, equidade e autonomia humana."
          },
          {
            "key": "text_011",
            "label": "Texto — Este manifesto consolida nossa visão epistemológica,…",
            "kind": "textarea",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "Este manifesto consolida nossa visão epistemológica, ética e técnica, integrando a pesquisa acadêmica desenvolvida no"
          },
          {
            "key": "text_012",
            "label": "Texto — PPGEGC/UFSC",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "PPGEGC/UFSC"
          },
          {
            "key": "text_013",
            "label": "Texto — , a autoridade normativa da",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": ", a autoridade normativa da"
          },
          {
            "key": "text_014",
            "label": "Texto — ABNT NBR 17225:2025",
            "kind": "text",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "ABNT NBR 17225:2025"
          },
          {
            "key": "text_015",
            "label": "Texto — e a prática pragmática da engenharia de software par…",
            "kind": "textarea",
            "required": false,
            "group": "Sobre o Nosso Manifesto",
            "default": "e a prática pragmática da engenharia de software para construir ecossistemas digitais onde ninguém seja deixado para trás."
          },
          {
            "key": "text_016",
            "label": "Título — 1.",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "1."
          },
          {
            "key": "text_017",
            "label": "Título — Acessibilidade como Medida de Inteligência",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Acessibilidade como Medida de Inteligência"
          },
          {
            "key": "text_018",
            "label": "Texto — Acessibilidade não é somente conformidade técnica ou…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": "Acessibilidade não é somente conformidade técnica ou camada decorativa adicionada ao final do projeto. Em consonância com a teoria da"
          },
          {
            "key": "text_019",
            "label": "Texto — Mídia do Conhecimento",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Mídia do Conhecimento"
          },
          {
            "key": "text_020",
            "label": "Texto — , defendemos que a acessibilidade é a própria medida…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": ", defendemos que a acessibilidade é a própria medida de inteligência e maturidade de uma interface. Se um sistema digital carece de competência processual para transpor barreiras sensoriais, cognitivas ou motoras, ele falha em sua função mediadora e regride ao estágio de veículo estático e excludente."
          },
          {
            "key": "text_021",
            "label": "Título — 2.",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "2."
          },
          {
            "key": "text_022",
            "label": "Título — Engenharia da Mediação: Da Sensação à Síntese",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Engenharia da Mediação: Da Sensação à Síntese"
          },
          {
            "key": "text_023",
            "label": "Texto — Projetamos sistemas inteligentes fundamentados na tr…",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Projetamos sistemas inteligentes fundamentados na tríade processual da mediação:"
          },
          {
            "key": "text_024",
            "label": "Texto — Sensação",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Sensação"
          },
          {
            "key": "text_025",
            "label": "Texto — (a percepção ativa da barreira informacional ou rest…",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "(a percepção ativa da barreira informacional ou restrição do usuário),"
          },
          {
            "key": "text_026",
            "label": "Texto — Associação",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Associação"
          },
          {
            "key": "text_027",
            "label": "Texto — (o processamento semântico que correlaciona requisit…",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "(o processamento semântico que correlaciona requisitos normativos a regras computáveis) e"
          },
          {
            "key": "text_028",
            "label": "Texto — Síntese",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Síntese"
          },
          {
            "key": "text_029",
            "label": "Texto — (a entrega de interfaces multimodais fluidas, equiva…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": "(a entrega de interfaces multimodais fluidas, equivalentes textuais e navegação por teclado). A mediação tecnológica deve ser contínua, invisível e libertadora."
          },
          {
            "key": "text_030",
            "label": "Título — 3.",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "3."
          },
          {
            "key": "text_031",
            "label": "Título — Superação Radical do Capacitismo Digital",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Superação Radical do Capacitismo Digital"
          },
          {
            "key": "text_032",
            "label": "Texto — Rejeitamos a tirania estatística do \"usuário médio\",…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": "Rejeitamos a tirania estatística do \"usuário médio\", que projeta artefatos para corpos e mentes padronizados e rotula a deficiência como patologia individual. Adotamos o modelo social da deficiência (CIF/OMS e LBI): a incapacidade reside na inadequação do ambiente e na presença de barreiras criadas pelo próprio design. Nosso compromisso é com o co-design e a escuta ativa das pessoas usuárias, garantindo o princípio fundamental:"
          },
          {
            "key": "text_033",
            "label": "Texto — nada sobre nós, sem nós",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "nada sobre nós, sem nós"
          },
          {
            "key": "text_034",
            "label": "Título — 4.",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "4."
          },
          {
            "key": "text_035",
            "label": "Título — Rigor Técnico e Conformidade Normativa (NBR 17225)",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Rigor Técnico e Conformidade Normativa (NBR 17225)"
          },
          {
            "key": "text_036",
            "label": "Texto — A conformidade com a",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "A conformidade com a"
          },
          {
            "key": "text_037",
            "label": "Texto — ABNT NBR 17225:2025",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "ABNT NBR 17225:2025"
          },
          {
            "key": "text_038",
            "label": "Texto — e o",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "e o"
          },
          {
            "key": "text_039",
            "label": "Texto — Artigo 63 da Lei Brasileira de Inclusão (Lei nº 13.1…",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Artigo 63 da Lei Brasileira de Inclusão (Lei nº 13.146/2015)"
          },
          {
            "key": "text_040",
            "label": "Texto — é o piso ético inegociável da engenharia de software…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": "é o piso ético inegociável da engenharia de software. Operamos com o domínio direto da comissão que elaborou a norma brasileira (ABNT/CB-040), traduzindo seus 156 critérios técnicos e os princípios internacionais das WCAG 2.2 em código semântico executável e auditável."
          },
          {
            "key": "text_041",
            "label": "Título — 5.",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "5."
          },
          {
            "key": "text_042",
            "label": "Título — Abordagem Multidimensional: Método CADUX",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Abordagem Multidimensional: Método CADUX"
          },
          {
            "key": "text_043",
            "label": "Texto — Fundamentados em",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Fundamentados em"
          },
          {
            "key": "text_044",
            "label": "Texto — Design Science Research (DSR/UFSC)",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Design Science Research (DSR/UFSC)"
          },
          {
            "key": "text_045",
            "label": "Texto — , criamos o framework autoral",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": ", criamos o framework autoral"
          },
          {
            "key": "text_046",
            "label": "Texto — CADUX",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "CADUX"
          },
          {
            "key": "text_047",
            "label": "Texto — e o simulador gamificado",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "e o simulador gamificado"
          },
          {
            "key": "text_048",
            "label": "Texto — Jornada da Acessibilidade",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Jornada da Acessibilidade"
          },
          {
            "key": "text_049",
            "label": "Texto — para superar as avaliações lineares. Avaliamos a exp…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": "para superar as avaliações lineares. Avaliamos a experiência digital em cinco dimensões indissociáveis:"
          },
          {
            "key": "text_050",
            "label": "Texto — Acessibilidade",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Acessibilidade"
          },
          {
            "key": "text_051",
            "label": "Texto — (percepção e operação),",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "(percepção e operação),"
          },
          {
            "key": "text_052",
            "label": "Texto — Usabilidade",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Usabilidade"
          },
          {
            "key": "text_053",
            "label": "Texto — (clareza e eficiência),",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "(clareza e eficiência),"
          },
          {
            "key": "text_054",
            "label": "Texto — Funcionalidade",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Funcionalidade"
          },
          {
            "key": "text_055",
            "label": "Texto — (robustez e resposta),",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "(robustez e resposta),"
          },
          {
            "key": "text_056",
            "label": "Texto — Emoção",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Emoção"
          },
          {
            "key": "text_057",
            "label": "Texto — (redução de estresse e acolhimento) e",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "(redução de estresse e acolhimento) e"
          },
          {
            "key": "text_058",
            "label": "Texto — Valor",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Valor"
          },
          {
            "key": "text_059",
            "label": "Texto — (impacto social e retorno sustentável).",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "(impacto social e retorno sustentável)."
          },
          {
            "key": "text_060",
            "label": "Título — 6.",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "6."
          },
          {
            "key": "text_061",
            "label": "Título — Governança para a Web Agêntica e IA Inclusiva",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Governança para a Web Agêntica e IA Inclusiva"
          },
          {
            "key": "text_062",
            "label": "Texto — Com a emergência da Web 4.0 e dos agentes autônomos…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": "Com a emergência da Web 4.0 e dos agentes autônomos orientados a objetivos (Actionism), interfaces inacessíveis rompem a cadeia cognitiva dos próprios agentes de inteligência artificial. Desenvolvemos o projeto"
          },
          {
            "key": "text_063",
            "label": "Texto — CoIn",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "CoIn"
          },
          {
            "key": "text_064",
            "label": "Texto — e frameworks de",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "e frameworks de"
          },
          {
            "key": "text_065",
            "label": "Texto — Sistemas Inteligentes de Mediação (SIM)",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Sistemas Inteligentes de Mediação (SIM)"
          },
          {
            "key": "text_066",
            "label": "Texto — para garantir que a arquitetura da web futura seja l…",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "para garantir que a arquitetura da web futura seja legível por máquinas ("
          },
          {
            "key": "text_067",
            "label": "Texto — machine-actionable",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "machine-actionable"
          },
          {
            "key": "text_068",
            "label": "Texto — ), confiável, livre de alucinações técnicas e eticam…",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "), confiável, livre de alucinações técnicas e eticamente ancorada na diversidade."
          },
          {
            "key": "text_069",
            "label": "Título — 7.",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "7."
          },
          {
            "key": "text_070",
            "label": "Título — Gestão do Conhecimento e Autonomia das Equipes",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Gestão do Conhecimento e Autonomia das Equipes"
          },
          {
            "key": "text_071",
            "label": "Texto — Aplicamos a",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Aplicamos a"
          },
          {
            "key": "text_072",
            "label": "Texto — Espiral de Criação do Conhecimento (Nonaka & Takeuch…",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Espiral de Criação do Conhecimento (Nonaka & Takeuchi)"
          },
          {
            "key": "text_073",
            "label": "Texto — para converter o saber tácito das vivências de exclu…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": "para converter o saber tácito das vivências de exclusão em diretrizes explícitas de engenharia. Nossos workshops corporativos transferem competências para os times de Produto, Design e Desenvolvimento, consolidando a acessibilidade como ativo cultural perene e vantagem competitiva da organização."
          },
          {
            "key": "text_074",
            "label": "Título — 8.",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "8."
          },
          {
            "key": "text_075",
            "label": "Título — Engenharia Prescritiva: Solução Real em Código",
            "kind": "text",
            "required": false,
            "group": "Geral",
            "default": "Engenharia Prescritiva: Solução Real em Código"
          },
          {
            "key": "text_076",
            "label": "Texto — Busque laudos técnicos de conformidade que oferecem…",
            "kind": "textarea",
            "required": false,
            "group": "Geral",
            "default": "Busque laudos técnicos de conformidade que oferecem caminhos de remediação. A entrega da LeFul é prescritiva: auditamos o funil crítico, elaboramos matrizes de severidade e fornecemos o código em HTML5 semântico, atributos WAI-ARIA, hierarquia de foco e estilos CSS acessíveis. Transformamos conformidade técnica em performance, usabilidade aprimorada (Efeito Curb-Cut) e maximização da taxa de conversão."
          },
          {
            "key": "text_077",
            "label": "Título — O Nosso Compromisso com o",
            "kind": "text",
            "required": false,
            "group": "O Nosso Compromisso com o Conhecimento Acessível",
            "default": "O Nosso Compromisso com o"
          },
          {
            "key": "text_078",
            "label": "Título — Conhecimento Acessível",
            "kind": "text",
            "required": false,
            "group": "O Nosso Compromisso com o Conhecimento Acessível",
            "default": "Conhecimento Acessível"
          },
          {
            "key": "text_079",
            "label": "Texto — Este manifesto rege cada auditoria técnica, cada lin…",
            "kind": "textarea",
            "required": false,
            "group": "O Nosso Compromisso com o Conhecimento Acessível",
            "default": "Este manifesto rege cada auditoria técnica, cada linha de código prescrita e cada treinamento conduzido pela LeFul Design House. Unimos o rigor epistemológico da universidade à agilidade pragmática do mercado corporativo para garantir que o conhecimento e as tecnologias digitais sejam portas abertas para todas as pessoas."
          },
          {
            "key": "text_080",
            "label": "Texto — Dr. Renan de Paula Binda",
            "kind": "text",
            "required": false,
            "group": "O Nosso Compromisso com o Conhecimento Acessível",
            "default": "Dr. Renan de Paula Binda"
          },
          {
            "key": "text_081",
            "label": "Texto — Fundador e Consultor Especialista em Acessibilidade…",
            "kind": "text",
            "required": false,
            "group": "O Nosso Compromisso com o Conhecimento Acessível",
            "default": "Fundador e Consultor Especialista em Acessibilidade Digital e UX | Membro ABNT/CB-040"
          },
          {
            "key": "text_082",
            "label": "Botão — Voltar ao Topo",
            "kind": "text",
            "required": false,
            "group": "O Nosso Compromisso com o Conhecimento Acessível",
            "default": "Voltar ao Topo"
          }
        ]
      }
    }
  },
  "contato": {
    "label": "Contato",
    "description": "Abertura, orientações, aviso institucional e rótulos do formulário de contato.",
    "sections": {
      "pageCopy": {
        "label": "Textos da página",
        "titleKey": "",
        "singleton": true,
        "fields": [
          {
            "key": "text_001",
            "label": "Texto — Canal Oficial de Atendimento Técnico",
            "kind": "text",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "Canal Oficial de Atendimento Técnico"
          },
          {
            "key": "text_002",
            "label": "Título — Fale com Nossa",
            "kind": "text",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "Fale com Nossa"
          },
          {
            "key": "text_003",
            "label": "Título — Liderança Especializada",
            "kind": "text",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "Liderança Especializada"
          },
          {
            "key": "text_004",
            "label": "Texto — Consulte a nossa equipe de",
            "kind": "text",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "Consulte a nossa equipe de"
          },
          {
            "key": "text_005",
            "label": "Texto — especialistas",
            "kind": "text",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "especialistas"
          },
          {
            "key": "text_006",
            "label": "Texto — para auditorias periciais (ABNT NBR 17225:2025), tre…",
            "kind": "textarea",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "para auditorias periciais (ABNT NBR 17225:2025), treinamentos in-company (CADUX ®) e parcerias em Web Agêntica."
          },
          {
            "key": "text_007",
            "label": "Destino do botão — Agendar Reunião de 20 Minutos",
            "kind": "link",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "/agendamento"
          },
          {
            "key": "text_008",
            "label": "Botão — Agendar Reunião de 20 Minutos",
            "kind": "text",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "Agendar Reunião de 20 Minutos"
          },
          {
            "key": "text_009",
            "label": "Botão — Enviar Mensagem por Escrito",
            "kind": "text",
            "required": false,
            "group": "Fale com Nossa Liderança Especializada",
            "default": "Enviar Mensagem por Escrito"
          },
          {
            "key": "text_010",
            "label": "Texto — CONSULTORIA B2B & P&D",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "CONSULTORIA B2B & P&D"
          },
          {
            "key": "text_011",
            "label": "Título — LeFul Design House ®",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "LeFul Design House ®"
          },
          {
            "key": "text_012",
            "label": "Texto — Atendimento especializado para empresas de software,…",
            "kind": "textarea",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Atendimento especializado para empresas de software, departamentos jurídicos, EdTechs e polos de inovação."
          },
          {
            "key": "text_013",
            "label": "Texto — E-mail:",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "E-mail:"
          },
          {
            "key": "text_014",
            "label": "Botão — atendimento@leful.com.br",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "atendimento@leful.com.br"
          },
          {
            "key": "text_015",
            "label": "Texto — Telefone / WhatsApp:",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Telefone / WhatsApp:"
          },
          {
            "key": "text_016",
            "label": "Botão — (11) 91851-2332",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "(11) 91851-2332"
          },
          {
            "key": "text_017",
            "label": "Texto — LinkedIn:",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "LinkedIn:"
          },
          {
            "key": "text_018",
            "label": "Botão — linkedin.com/company/leful-designhouse",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "linkedin.com/company/leful-designhouse"
          },
          {
            "key": "text_019",
            "label": "Texto — Demandas Acadêmicas & Bancas:",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Demandas Acadêmicas & Bancas:"
          },
          {
            "key": "text_020",
            "label": "Texto — Alunos e pesquisadores devem utilizar exclusivamente…",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Alunos e pesquisadores devem utilizar exclusivamente o canal institucional:"
          },
          {
            "key": "text_021",
            "label": "Título — Formulário de Triagem Técnica",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Formulário de Triagem Técnica"
          },
          {
            "key": "text_022",
            "label": "Texto — Campos com asterisco (*) são de preenchimento compul…",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Campos com asterisco (*) são de preenchimento compulsório."
          },
          {
            "key": "text_023",
            "label": "Destino do botão — Reunião em Vídeo",
            "kind": "link",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "/agendamento"
          },
          {
            "key": "text_024",
            "label": "Botão — Reunião em Vídeo",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Reunião em Vídeo"
          },
          {
            "key": "text_025",
            "label": "Texto — Corrija os seguintes campos para prosseguir:",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Corrija os seguintes campos para prosseguir:"
          },
          {
            "key": "text_026",
            "label": "Título — Mensagem Encaminhada com Sucesso",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Mensagem Encaminhada com Sucesso"
          },
          {
            "key": "text_027",
            "label": "Texto — Seus dados foram validados e inseridos na esteira de…",
            "kind": "textarea",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Seus dados foram validados e inseridos na esteira de atendimento técnico. O retorno será emitido em até 24 horas úteis."
          },
          {
            "key": "text_028",
            "label": "Botão — Enviar Nova Mensagem",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Enviar Nova Mensagem"
          },
          {
            "key": "text_029",
            "label": "Rótulo — Nome Completo",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Nome Completo"
          },
          {
            "key": "text_030",
            "label": "Rótulo — E-mail Corporativo",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "E-mail Corporativo"
          },
          {
            "key": "text_031",
            "label": "Rótulo — Escopo do Projeto",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Escopo do Projeto"
          },
          {
            "key": "text_032",
            "label": "Opção — -- Selecione o serviço --",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "-- Selecione o serviço --"
          },
          {
            "key": "text_033",
            "label": "Opção — Auditoria Express NBR 17225:2025 & Laudo Pericial",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Auditoria Express NBR 17225:2025 & Laudo Pericial"
          },
          {
            "key": "text_034",
            "label": "Opção — Workshop In-Company CADUX ® (Treinamento)",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Workshop In-Company CADUX ® (Treinamento)"
          },
          {
            "key": "text_035",
            "label": "Opção — Consultoria para Design System Inclusivo",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Consultoria para Design System Inclusivo"
          },
          {
            "key": "text_036",
            "label": "Opção — Projetos de P&D em Web Agêntica e IA",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Projetos de P&D em Web Agêntica e IA"
          },
          {
            "key": "text_037",
            "label": "Opção — Adequação Regulatória (Art. 63 LBI / TAC)",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Adequação Regulatória (Art. 63 LBI / TAC)"
          },
          {
            "key": "text_038",
            "label": "Rótulo — Empresa / Instituição",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Empresa / Instituição"
          },
          {
            "key": "text_039",
            "label": "Rótulo — Telefone com DDD",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Telefone com DDD"
          },
          {
            "key": "text_040",
            "label": "Rótulo — Contexto da Demanda ou URL do Projeto *",
            "kind": "text",
            "required": false,
            "group": "LeFul Design House ®",
            "default": "Contexto da Demanda ou URL do Projeto *"
          }
        ]
      }
    }
  }
};
