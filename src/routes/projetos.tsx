import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions } from "@/lib/content.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portal2/portfolio/Portfolio";
import {
  categories,
  projectsFrom,
  reviewed,
  type Category,
} from "@/components/portal2/portfolio/catalog";
import css from "@/components/portal2/portfolio/portfolio.css?url";

export const Route = createFileRoute("/projetos")({
  validateSearch: (s: Record<string, unknown>): { categoria?: Category } =>
    typeof s["categoria"] === "string" && Object.hasOwn(categories, s["categoria"])
      ? { categoria: s["categoria"] as Category }
      : {},
  loader: ({ context }) => context.queryClient.ensureQueryData(publicContentOptions("projetos")),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    links: [{ rel: "stylesheet", href: css }],
    meta: [
      { title: "Portfólio | LeFul" },
      {
        name: "description",
        content:
          "Explore projetos e iniciativas da LeFul em design, tecnologia, acessibilidade e educação.",
      },
      { property: "og:title", content: "Portfólio | LeFul" },
      {
        property: "og:description",
        content:
          "Explore projetos e iniciativas da LeFul em design, tecnologia, acessibilidade e educação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjetosPage,
});

function ProjetosPage() {
  const { data } = useSuspenseQuery(publicContentOptions("projetos"));
  const { categoria } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <Portfolio
      projects={reviewed(projectsFrom(data))}
      active={categoria ?? "all"}
      select={(key) =>
        void navigate({
          search: key === "all" ? {} : { categoria: key },
          replace: true,
          resetScroll: false,
        })
      }
    />
  );
}
