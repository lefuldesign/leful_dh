import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions, groupContent } from "@/lib/content.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Projetos.jsx";

export const Route = createFileRoute("/projetos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicContentOptions("projetos")),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    meta: [
      { title: "Projetos | LeFul" },
      { name: "description", content: "Explore projetos e iniciativas da LeFul em design, tecnologia, acessibilidade e educação." },
      { property: "og:title", content: "Projetos | LeFul" },
      { property: "og:description", content: "Explore projetos e iniciativas da LeFul em design, tecnologia, acessibilidade e educação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjetosPage,
});

function ProjetosPage() {
  const { data } = useSuspenseQuery(publicContentOptions("projetos"));
  return <Page content={groupContent(data)} />;
}
