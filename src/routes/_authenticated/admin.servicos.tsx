import { createFileRoute } from "@tanstack/react-router";
import ContentManager from "@/components/admin/ContentManager";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { adminContentOptions } from "@/lib/content.functions";
export const Route = createFileRoute("/_authenticated/admin/servicos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminContentOptions("servicos")),
  head: () => ({
    meta: [
      { title: "Gerenciar Serviços | Administração LeFul" },
      {
        name: "description",
        content: "Criação, edição e publicação de conteúdo de Serviços na LeFul.",
      },
      { property: "og:title", content: "Gerenciar Serviços | LeFul" },
      { property: "og:description", content: "Gerenciador administrativo de Serviços." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  component: () => <ContentManager page="servicos" />,
});
