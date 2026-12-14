// Conteúdo do curso Janelas para o Futuro, reaproveitado do projeto book-to-course-builder.

export interface CourseUnit {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  lessons: number;
    topics: string[];
  objectives: string[];
  resources: Resource[];
  activities: Activity[];
}

export interface Resource {
  id: string;
  type: 'video' | 'podcast' | 'ebook' | 'infographic' | 'quiz' | 'forum';
  title: string;
  description: string;
  duration: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  type: string;
  points: number;
  deadline: string;
}

export const courseInfo = {
  title: "Janelas para o Futuro",
  subtitle: "Acessibilidade Digital e Tecnologias para Inclusão",
  description: "Um curso completo sobre acessibilidade digital, mídias do conhecimento e tecnologias assistivas. Baseado no livro de Renan Binda e Vania Ulbricht do LaMiD/UFSC.",
  authors: ["Renan Binda", "Vania Ulbricht"],
  institution: "LaMiD - Laboratório de Mídia e Inclusão Digital | UFSC",
  totalHours: 40,
  totalUnits: 5,
  certificate: true,
  accessibility: [
    "Vídeos com legendas, audiodescrição e LIBRAS",
    "Textos em formato acessível (PDF, EPUB, HTML)",
    "Navegação por teclado garantida",
    "Alto contraste em todos os materiais"
  ]
};

export const courseUnits: CourseUnit[] = [
  {
    id: 1,
    slug: "inclusao-digital-seculo-xxi",
    title: "A Inclusão Digital no Século XXI",
    subtitle: "Fundamentos, marcos legais e o papel da tecnologia",
    description: "Explore a evolução histórica da acessibilidade digital, os principais marcos legais nacionais e internacionais, e como a tecnologia pode promover a inclusão de pessoas com deficiência.",
    duration: "8 horas",
    lessons: 12,
    topics: [
      "O mundo digital e suas fronteiras invisíveis",
      "Marcos legais e políticas públicas em acessibilidade digital",
      "A tecnologia na promoção da inclusão",
      "WCAG 2.2 e eMAG",
      "Lei Brasileira de Inclusão (LBI)",
      "Convenção da ONU sobre Direitos das Pessoas com Deficiência"
    ],
    objectives: [
      "Compreender o panorama atual da exclusão digital",
      "Identificar os principais marcos legais de acessibilidade",
      "Reconhecer o papel das tecnologias assistivas",
      "Analisar estatísticas sobre deficiência no Brasil e no mundo"
    ],
    resources: [
      { id: "1-1", type: "video", title: "Fronteiras Invisíveis do Digital", description: "Análise das barreiras digitais enfrentadas por pessoas com deficiência", duration: "45 min" },
      { id: "1-2", type: "podcast", title: "Legislação e Direitos", description: "Entrevista sobre marcos legais da acessibilidade", duration: "32 min" },
      { id: "1-3", type: "ebook", title: "Guia WCAG 2.2", description: "Diretrizes de acessibilidade para conteúdo web", duration: "60 min" },
      { id: "1-4", type: "infographic", title: "Linha do Tempo", description: "Evolução histórica da acessibilidade digital", duration: "15 min" }
    ],
    activities: [
      { id: "a1-1", title: "Análise de Site", description: "Avalie a acessibilidade de um site governamental", type: "Estudo de caso", points: 30, deadline: "10 dias" },
      { id: "a1-2", title: "Quiz Conceitual", description: "Teste sobre marcos legais e diretrizes", type: "Avaliação", points: 20, deadline: "7 dias" }
    ]
  },
  {
    id: 2,
    slug: "midias-conhecimento-acessibilidade",
    title: "Mídias do Conhecimento e Acessibilidade na Educação",
    subtitle: "Conceitos, potenciais e casos de experiência",
    description: "Descubra o conceito de Mídias do Conhecimento como Sistemas Inteligentes de Mediação e seu potencial transformador para a educação inclusiva.",
    duration: "10 horas",
    lessons: 15,
    topics: [
      "Conceituação de Mídias do Conhecimento",
      "Sistema Inteligente de Mediação (SIM)",
      "Potencial das mídias como mediadoras de inclusão",
      "Casos de experiência: Recursos digitais acessíveis",
      "Narrativas hipermidiáticas acessíveis",
      "Aplicativos gamificados para ensino"
    ],
    objectives: [
      "Definir Mídia do Conhecimento e seus componentes",
      "Compreender a tríade Sensação-Associação-Síntese",
      "Analisar casos reais de mídias inclusivas",
      "Identificar características de mídias acessíveis"
    ],
    resources: [
      { id: "2-1", type: "video", title: "O que são Mídias do Conhecimento?", description: "Conceituação e exemplos práticos", duration: "50 min" },
      { id: "2-2", type: "video", title: "Casos de Experiência", description: "Análise de projetos do LaMiD", duration: "40 min" },
      { id: "2-3", type: "ebook", title: "SIM - Sistema Inteligente de Mediação", description: "Fundamentos teóricos e aplicações", duration: "90 min" },
      { id: "2-4", type: "quiz", title: "Avaliação Formativa", description: "Teste seus conhecimentos sobre MCs", duration: "20 min" }
    ],
    activities: [
      { id: "a2-1", title: "Análise de Mídia", description: "Identifique elementos de acessibilidade em uma mídia educacional", type: "Análise crítica", points: 35, deadline: "14 dias" },
      { id: "a2-2", title: "Proposta de Melhoria", description: "Sugira melhorias de acessibilidade para uma mídia existente", type: "Projeto", points: 25, deadline: "10 dias" }
    ]
  },
  {
    id: 3,
    slug: "lamid-pesquisa-aplicada",
    title: "O LaMiD e sua Trajetória em Pesquisa Aplicada",
    subtitle: "Histórico, linhas de pesquisa e o MediaLab do Conhecimento",
    description: "Conheça o Laboratório de Mídia e Inclusão Digital da UFSC, suas linhas de pesquisa e o portfólio de práticas de inclusão digital desenvolvidas.",
    duration: "6 horas",
    lessons: 8,
    topics: [
      "Histórico e missão do LaMiD",
      "Linhas de pesquisa",
      "Práticas de Inclusão Digital e Acessibilidade",
      "MediaLab do Conhecimento",
      "Projetos desenvolvidos",
      "Parcerias e impacto social"
    ],
    objectives: [
      "Conhecer a trajetória do LaMiD",
      "Identificar as linhas de pesquisa em acessibilidade",
      "Analisar o portfólio de soluções desenvolvidas",
      "Compreender o modelo MediaLab"
    ],
    resources: [
      { id: "3-1", type: "video", title: "Conhecendo o LaMiD", description: "Tour virtual pelo laboratório", duration: "30 min" },
      { id: "3-2", type: "podcast", title: "Entrevista com Pesquisadores", description: "Histórias e desafios da pesquisa aplicada", duration: "45 min" },
      { id: "3-3", type: "infographic", title: "Portfólio de Projetos", description: "Visualização dos principais projetos", duration: "20 min" }
    ],
    activities: [
      { id: "a3-1", title: "Fórum de Discussão", description: "Debata sobre pesquisa aplicada e impacto social", type: "Discussão", points: 20, deadline: "Contínuo" },
      { id: "a3-2", title: "Análise de Projeto", description: "Estude um projeto do LaMiD em profundidade", type: "Estudo de caso", points: 30, deadline: "12 dias" }
    ]
  },
  {
    id: 4,
    slug: "engenharia-gestao-midia",
    title: "Engenharia e Gestão da Mídia do Conhecimento",
    subtitle: "Processos, repositórios e classificação de soluções",
    description: "Explore os processos de desenvolvimento e gestão de Mídias do Conhecimento, incluindo a espiral do conhecimento no contexto da acessibilidade.",
    duration: "8 horas",
    lessons: 10,
    topics: [
      "A espiral do conhecimento no contexto da acessibilidade",
      "Repositórios dinâmicos de soluções",
      "Classes de problemas para classificação",
      "Processos do LaMiD",
      "Integração pesquisa-desenvolvimento-gestão",
      "Metodologias de design inclusivo"
    ],
    objectives: [
      "Aplicar a espiral do conhecimento à acessibilidade",
      "Utilizar repositórios de soluções de acessibilidade",
      "Classificar problemas e soluções",
      "Implementar processos de gestão inclusiva"
    ],
    resources: [
      { id: "4-1", type: "video", title: "Espiral do Conhecimento", description: "Teoria aplicada à acessibilidade", duration: "55 min" },
      { id: "4-2", type: "ebook", title: "Guia de Processos", description: "Metodologia completa do LaMiD", duration: "70 min" },
      { id: "4-3", type: "video", title: "Repositórios em Ação", description: "Demonstração prática de uso", duration: "35 min" }
    ],
    activities: [
      { id: "a4-1", title: "Mapeamento de Solução", description: "Classifique uma solução usando o modelo proposto", type: "Aplicação prática", points: 35, deadline: "14 dias" },
      { id: "a4-2", title: "Quiz Avançado", description: "Avaliação sobre processos e metodologias", type: "Avaliação", points: 25, deadline: "7 dias" }
    ]
  },
  {
    id: 5,
    slug: "midias-conhecimento-janela-inclusao",
    title: "Mídias, Conhecimento e a Janela da Inclusão",
    subtitle: "IA generativa, sustentabilidade e o futuro da acessibilidade",
    description: "Reflita sobre o futuro da acessibilidade com IA generativa, políticas de sustentabilidade da inclusão e o compromisso com o conhecimento acessível.",
    duration: "8 horas",
    lessons: 10,
    topics: [
      "Acessibilidade como medida da inteligência da MC",
      "IA generativa e mediação automatizada",
      "Riscos e oportunidades das tecnologias emergentes",
      "Sustentabilidade da Inclusão",
      "Políticas e gestão da Mídia do Conhecimento",
      "O compromisso com o conhecimento acessível"
    ],
    objectives: [
      "Avaliar o papel da IA na acessibilidade",
      "Identificar riscos e oportunidades tecnológicas",
      "Propor políticas de sustentabilidade da inclusão",
      "Assumir compromisso com práticas acessíveis"
    ],
    resources: [
      { id: "5-1", type: "video", title: "IA e Acessibilidade", description: "Potenciais e desafios da IA generativa", duration: "60 min" },
      { id: "5-2", type: "podcast", title: "O Futuro da Inclusão", description: "Debate sobre tendências e projeções", duration: "40 min" },
      { id: "5-3", type: "ebook", title: "Manifesto da Acessibilidade", description: "Compromissos para um futuro inclusivo", duration: "45 min" }
    ],
    activities: [
      { id: "a5-1", title: "Projeto Final", description: "Desenvolva uma proposta de mídia acessível", type: "Projeto integrador", points: 50, deadline: "21 dias" },
      { id: "a5-2", title: "Reflexão Final", description: "Síntese das aprendizagens do curso", type: "Escrita reflexiva", points: 20, deadline: "7 dias" }
    ]
  }
];
