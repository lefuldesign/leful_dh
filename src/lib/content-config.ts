export type ContentPage = "servicos" | "projetos" | "academy";
export type ContentField = { key: string; label: string; kind: string; required: boolean };
export type ContentSection = { label: string; titleKey: string; fields: ContentField[] };
export type ContentDefinition = {
  label: string;
  description: string;
  sections: Record<string, ContentSection>;
};
export const contentConfig: Record<ContentPage, ContentDefinition> = {
  servicos: {
    label: "Serviços",
    description: "Apresente problemas, soluções, entregáveis e o próximo passo de contratação.",
    sections: {
      heroItems: {
        label: "Destaques do topo",
        titleKey: "title",
        fields: [
          {
            key: "title",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "description",
            label: "Descrição",
            kind: "textarea",
            required: false,
          },
          {
            key: "buttonText",
            label: "Texto do botão",
            kind: "text",
            required: false,
          },
          {
            key: "link",
            label: "Destino do botão",
            kind: "link",
            required: false,
          },
          {
            key: "bgClass",
            label: "Estilo do destaque",
            kind: "style",
            required: false,
          },
          {
            key: "image",
            label: "Imagem (HTTPS)",
            kind: "https",
            required: false,
          },
        ],
      },
      processos: {
        label: "Etapas do processo",
        titleKey: "titulo",
        fields: [
          {
            key: "titulo",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "descricao",
            label: "Descrição",
            kind: "textarea",
            required: false,
          },
          {
            key: "detalhes",
            label: "Detalhes da etapa",
            kind: "lines",
            required: false,
          },
        ],
      },
      cases: {
        label: "Cases relacionados",
        titleKey: "titulo",
        fields: [
          {
            key: "titulo",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "categoria",
            label: "categoria",
            kind: "text",
            required: false,
          },
          {
            key: "descricao",
            label: "Descrição",
            kind: "textarea",
            required: false,
          },
          {
            key: "imagem",
            label: "Imagem (HTTPS)",
            kind: "https",
            required: false,
          },
          {
            key: "metrica.valor",
            label: "Valor em destaque",
            kind: "text",
            required: false,
          },
          {
            key: "metrica.label",
            label: "Descrição do destaque",
            kind: "text",
            required: false,
          },
          {
            key: "link",
            label: "Destino do botão",
            kind: "link",
            required: false,
          },
        ],
      },
      depoimentos: {
        label: "Depoimentos",
        titleKey: "texto",
        fields: [
          {
            key: "texto",
            label: "Texto",
            kind: "textarea",
            required: true,
          },
          {
            key: "avaliacao",
            label: "Avaliação (1 a 5)",
            kind: "number",
            required: false,
          },
          {
            key: "autor.nome",
            label: "Nome do autor",
            kind: "text",
            required: false,
          },
          {
            key: "autor.cargo",
            label: "Cargo",
            kind: "text",
            required: false,
          },
          {
            key: "autor.empresa",
            label: "Instituição",
            kind: "text",
            required: false,
          },
          {
            key: "autor.foto",
            label: "Foto do autor (HTTPS)",
            kind: "https",
            required: false,
          },
        ],
      },
      areasAtuacaoData: {
        label: "Especialidades e serviços",
        titleKey: "titulo",
        fields: [
          {
            key: "titulo",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "icone",
            label: "Ícone",
            kind: "icon",
            required: false,
          },
          {
            key: "descricao",
            label: "Descrição",
            kind: "textarea",
            required: false,
          },
          {
            key: "entregaveis",
            label: "Entregáveis",
            kind: "lines",
            required: false,
          },
          {
            key: "metricas",
            label: "Diferenciais e métricas",
            kind: "lines",
            required: false,
          },
          {
            key: "cta.texto",
            label: "Texto do botão",
            kind: "text",
            required: false,
          },
          {
            key: "cta.link",
            label: "Destino do botão",
            kind: "link",
            required: false,
          },
        ],
      },
      solucoes: {
        label: "Soluções sob medida",
        titleKey: "titulo",
        fields: [
          {
            key: "titulo",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "icone",
            label: "Ícone",
            kind: "icon",
            required: false,
          },
          {
            key: "itens",
            label: "Conteúdo e entregáveis",
            kind: "lines",
            required: false,
          },
        ],
      },
    },
  },
  projetos: {
    label: "Projetos",
    description: "Apresente contexto, solução, entregáveis e evidências de cada projeto.",
    sections: {
      projects: {
        label: "Projetos",
        titleKey: "title",
        fields: [
          {
            key: "title",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "badge",
            label: "Selo",
            kind: "text",
            required: false,
          },
          {
            key: "tagColor",
            label: "Cor de destaque",
            kind: "color",
            required: false,
          },
          {
            key: "client",
            label: "Cliente ou instituição",
            kind: "text",
            required: false,
          },
          {
            key: "year",
            label: "Período",
            kind: "text",
            required: false,
          },
          {
            key: "category",
            label: "Categoria",
            kind: "text",
            required: false,
          },
          {
            key: "registroINPI",
            label: "Registro ou reconhecimento",
            kind: "text",
            required: false,
          },
          {
            key: "image",
            label: "Imagem (HTTPS)",
            kind: "https",
            required: false,
          },
          {
            key: "headline",
            label: "Chamada",
            kind: "text",
            required: false,
          },
          {
            key: "description",
            label: "Descrição",
            kind: "textarea",
            required: false,
          },
          {
            key: "deliverables",
            label: "Entregáveis",
            kind: "lines",
            required: false,
          },
          {
            key: "linkInterno",
            label: "Destino interno",
            kind: "link",
            required: false,
          },
          {
            key: "externalUrl",
            label: "Link externo (HTTPS)",
            kind: "https",
            required: false,
          },
        ],
      },
    },
  },
  academy: {
    label: "Academy",
    description: "Organize publicações, modelos e formações, com referências e objetivos claros.",
    sections: {
      publicacoes: {
        label: "Publicações e livros",
        titleKey: "titulo",
        fields: [
          {
            key: "tipo",
            label: "Tipo",
            kind: "text",
            required: false,
          },
          {
            key: "ano",
            label: "Ano",
            kind: "text",
            required: false,
          },
          {
            key: "titulo",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "veiculo",
            label: "Editora ou veículo",
            kind: "text",
            required: false,
          },
          {
            key: "descricao",
            label: "Descrição",
            kind: "textarea",
            required: false,
          },
          {
            key: "link",
            label: "Destino do botão",
            kind: "link",
            required: false,
          },
          {
            key: "destaque",
            label: "Destaque",
            kind: "text",
            required: false,
          },
          {
            key: "autores",
            label: "Autores",
            kind: "text",
            required: false,
          },
          {
            key: "arquivo_url",
            label: "Arquivo ou EPUB (HTTPS)",
            kind: "https",
            required: false,
          },
        ],
      },
      modelos: {
        label: "Modelos e frameworks",
        titleKey: "titulo",
        fields: [
          {
            key: "numero",
            label: "Número de exibição",
            kind: "text",
            required: false,
          },
          {
            key: "titulo",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "descricao",
            label: "Descrição",
            kind: "textarea",
            required: false,
          },
          {
            key: "aplicacao",
            label: "Aplicação",
            kind: "text",
            required: false,
          },
        ],
      },
      workshops: {
        label: "Cursos e workshops",
        titleKey: "titulo",
        fields: [
          {
            key: "titulo",
            label: "Título",
            kind: "text",
            required: true,
          },
          {
            key: "tipo",
            label: "Tipo",
            kind: "text",
            required: false,
          },
          {
            key: "descricao",
            label: "Descrição",
            kind: "textarea",
            required: false,
          },
          {
            key: "itens",
            label: "Conteúdo e entregáveis",
            kind: "lines",
            required: false,
          },
          {
            key: "cta.texto",
            label: "Texto do botão",
            kind: "text",
            required: false,
          },
          {
            key: "cta.link",
            label: "Destino do botão",
            kind: "link",
            required: false,
          },
          {
            key: "carga_horaria",
            label: "Carga horária",
            kind: "text",
            required: false,
          },
          {
            key: "modalidade",
            label: "Modalidade",
            kind: "text",
            required: false,
          },
        ],
      },
    },
  },
};
