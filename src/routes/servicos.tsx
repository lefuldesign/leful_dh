import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions, groupContent } from "@/lib/content.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/portal2/Services";

export const Route = createFileRoute("/servicos")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(publicContentOptions("servicos")),
      context.queryClient.ensureQueryData(publicContentOptions("projetos")),
    ]);
  },
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    meta: [
      { title: "Serviços | LeFul" },
      {
        name: "description",
        content:
          "Frentes de atuação da LeFul em Design, Tecnologia e Educação: experiências digitais, acessibilidade e formação.",
      },
      { property: "og:title", content: "Serviços | LeFul" },
      {
        property: "og:description",
        content:
          "Frentes de atuação da LeFul em Design, Tecnologia e Educação: experiências digitais, acessibilidade e formação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicosPage,
});

function ServicosPage() {
  const { data } = useSuspenseQuery(publicContentOptions("servicos"));
  const { data: projects } = useSuspenseQuery(publicContentOptions("projetos"));
  return <Page content={groupContent(data)} projectContent={groupContent(projects)} />;
}
