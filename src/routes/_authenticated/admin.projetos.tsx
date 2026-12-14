import { createFileRoute } from "@tanstack/react-router";
import ContentManager from "@/components/admin/ContentManager";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { adminContentOptions } from "@/lib/content.functions";
export const Route = createFileRoute("/_authenticated/admin/projetos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminContentOptions("projetos")),
  head: () => ({
    meta: [
      { title: "Gerenciar Projetos | Administração LeFul" },
      {
        name: "description",
        content: "Criação, edição e publicação de conteúdo de Projetos na LeFul.",
      },
      { property: "og:title", content: "Gerenciar Projetos | LeFul" },
      { property: "og:description", content: "Gerenciador administrativo de Projetos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  component: () => <ContentManager page="projetos" />,
});
