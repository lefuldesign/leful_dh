import { createFileRoute } from "@tanstack/react-router";
import ContentManager from "@/components/admin/ContentManager";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { adminContentOptions } from "@/lib/content.functions";
export const Route = createFileRoute("/_authenticated/admin/academy")({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminContentOptions("academy")),
  head: () => ({
    meta: [
      { title: "Gerenciar Academy | Administração LeFul" },
      {
        name: "description",
        content: "Criação, edição e publicação de conteúdo de Academy na LeFul.",
      },
      { property: "og:title", content: "Gerenciar Academy | LeFul" },
      { property: "og:description", content: "Gerenciador administrativo de Academy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  component: () => <ContentManager page="academy" />,
});
