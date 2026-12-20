import type { ContentRow } from "@/lib/content.functions";
import { catalogSlug } from "@/lib/catalog-navigation";

export const categories = {
  product: "Produtos próprios",
  case: "Projetos e cases",
  research: "Pesquisa e inovação",
  method: "Metodologias e ferramentas",
  learning: "Experiências educacionais",
} as const;
export type Category = keyof typeof categories;
export const ids = {
  cadux: "93c0b907-73f6-471b-acd2-3128413bbe99",
  coin: "1d5a74be-c354-4347-ad7f-4e44779a0a48",
  game: "46ee36dd-75d7-42e6-b021-adbd5d62374a",
  standard: "c13f7156-1e1c-4707-a31e-6ad4435e9f6b",
  book: "8ff0710f-17b9-4e97-b2e7-071b80dee6f6",
  story: "e5d6ca24-ac46-42bc-86de-546c07167c31",
  place: "ea8d544f-02f7-47b7-82f8-3446199b3602",
};
export type Sheet = {
  name: string;
  category: Category;
  summary: string;
  question: string;
  approach?: string;
  evidence?: string;
  credits?: string;
  contribution?: string;
  featured?: boolean;
  art?: "cards" | "waves" | "pages" | "grid";
  related?: string[];
  service?: [string, string];
  reading?: [string, string];
};
export type Project = Sheet & { id: string; url: string };

// Editorial overlay only. An ID must still be present in the public query.
// Never infer ownership, image rights or a client credit from the source category.
const sheets: Record<string, Sheet> = {
  [ids.cadux]: {
    service: [
      "Conhecer os workshops CADUX",
      "/servicos/workshops-corporativos-cadux--7f262b22-84ad-4350-9f67-3b1f8c55a3d1",
    ],
    name: "CADUX",
    category: "method",
    art: "cards",
    summary:
      "Um ecossistema de acessibilidade digital e experiência de uso que aproxima pesquisa, cartas e atividades de formação.",
    question:
      "Como transformar uma orientação de acessibilidade em uma decisão concreta de projeto?",
    approach:
      "As cartas CADUX ajudam a discutir barreiras durante uma tarefa. Considere um formulário. Como uma pessoa que navega por teclado percebe que errou um campo? A pergunta aproxima quem desenha a interface, quem desenvolve e quem testa.",
    evidence:
      "O acervo da LeFul Academy reúne o artigo “CADUX - Cartas de Acessibilidade Digital para Experiência de Uso” e um capítulo sobre a relação entre o CADUX e a ABNT NBR 17225:2025.",
    related: [ids.game, ids.standard],
    reading: ["Consultar publicações sobre CADUX", "/academy#publicacoes"],
  },
  [ids.coin]: {
    service: [
      "Conhecer a auditoria de acessibilidade",
      "/servicos/auditoria-de-conformidade-nbr-17225--f0972659-ed15-4ee3-9f9b-66785f9a6f95",
    ],
    name: "CoIn",
    category: "research",
    art: "waves",
    summary:
      "Uma investigação sobre o papel da análise automatizada na avaliação de páginas digitais.",
    question:
      "Quais sinais uma ferramenta consegue detectar e quais exigem observar a experiência de uma pessoa?",
    approach:
      "A proposta da plataforma é apoiar a inspeção da estrutura de páginas. Interpretar uma barreira exige considerar a tarefa e o contexto de uso.",
    related: [ids.cadux],
  },
  [ids.game]: {
    service: [
      "Conhecer os workshops CADUX",
      "/servicos/workshops-corporativos-cadux--7f262b22-84ad-4350-9f67-3b1f8c55a3d1",
    ],
    name: "Jornada da Acessibilidade",
    category: "learning",
    art: "grid",
    summary:
      "Uma dinâmica de equipe para discutir barreiras e comparar alternativas de design inclusivo.",
    question: "Como pessoas com funções diferentes chegam a uma decisão sobre acessibilidade?",
    approach:
      "A dinâmica propõe situações de projeto para discussão em grupo. A equipe pode comparar escolhas e explicitar os critérios que orientaram cada decisão.",
    related: [ids.cadux],
    reading: ["Consultar atividades da Academy", "/academy#workshops"],
  },
  [ids.standard]: {
    name: "Acessibilidade e normas técnicas",
    category: "research",
    summary: "A relação entre critérios da ABNT NBR 17225:2025 e decisões de experiência de uso.",
    question: "Como interpretar requisitos técnicos durante o desenho de uma interação?",
    evidence:
      "Na Academy, o capítulo “Integração da Norma ABNT NBR 17225:2025 e o CADUX: Caminhos para a Inclusão e Experiência de Uso” aborda essa relação.",
    related: [ids.cadux],
    reading: ["Localizar o capítulo na Academy", "/academy#publicacoes"],
  },
  [ids.book]: {
    name: "Janelas para o Futuro",
    category: "research",
    art: "pages",
    summary:
      "Um livro sobre acessibilidade digital e tecnologias para a inclusão, com desdobramentos na educação.",
    question: "Como a escolha de uma mídia interfere na participação de quem aprende?",
    evidence:
      "A Academy registra o livro “Janelas para o Futuro: Acessibilidade Digital e Tecnologias para a Inclusão”. O programa de curso com o mesmo nome é uma entrada separada.",
    reading: ["Consultar o programa do curso", "/academy/cursos/janelas-para-o-futuro"],
    related: [ids.story],
  },
  [ids.story]: {
    service: [
      "Explorar recursos educacionais",
      "/servicos/recursos-educacionais-web-agentica--f98fe06b-226f-4f0b-bf65-9393fa2d545e",
    ],
    name: "PlayStory",
    category: "learning",
    art: "waves",
    summary: "Um livro-jogo que explora caminhos de leitura a partir das escolhas de quem lê.",
    question: "Como criar uma narrativa interativa que acolha diferentes formas de leitura?",
    approach:
      "A proposta aproxima literatura infantojuvenil e desenho universal em histórias com caminhos alternativos.",
    related: [ids.book],
    reading: ["Explorar recursos da Academy", "/academy"],
  },
};
export const placePreview = import.meta.env.DEV && import.meta.env["VITE_PREVIEW_PLACE_BE"] === "1";
if (placePreview) {
  sheets[ids.place] = {
    name: "Place Be",
    category: "research",
    summary:
      "Uma investigação sobre a criação coletiva de lugares e a gestão do conhecimento em espaços públicos.",
    question: "Como levar as experiências de quem usa um lugar para as decisões sobre seu futuro?",
    approach:
      "O registro de PlaceBe aproxima placemaking e gestão do conhecimento. A proposta é reunir observações sobre o território e discutir como compartilhá-las em decisões coletivas.",
  };
}

export function projectsFrom(
  rows: Pick<ContentRow, "section" | "id" | "published" | "restricted" | "content">[],
) {
  const result = new Map<string, Project | null>();
  for (const row of rows) {
    if (row.section !== "projects" || row.published !== true || row.restricted !== false) continue;
    const content = row.content;
    if (
      !content ||
      typeof content !== "object" ||
      Array.isArray(content) ||
      typeof content["title"] !== "string"
    )
      continue;
    const sheet = sheets[row.id];
    // Keep existing public URLs reachable without promoting unreviewed records.
    result.set(
      row.id,
      sheet
        ? {
            ...sheet,
            id: row.id,
            url: "/projetos/" + catalogSlug({ title: content["title"], id: row.id }),
          }
        : null,
    );
  }
  return result;
}
export function reviewed(entries: ReturnType<typeof projectsFrom>) {
  return Array.from(entries.values()).filter((p): p is Project => p !== null);
}
