import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions } from "@/lib/content.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Sobre.jsx";

export const Route = createFileRoute("/sobre")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicContentOptions("sobre")),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    meta: [
      { title: "Sobre | LeFul" },
      { name: "description", content: "Uma casa de projetos que conecta Design, Tecnologia e Educação, com pesquisa aplicada e acessibilidade." },
      { property: "og:title", content: "Sobre | LeFul" },
      { property: "og:description", content: "Uma casa de projetos que conecta Design, Tecnologia e Educação, com pesquisa aplicada e acessibilidade." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  const { data } = useSuspenseQuery(publicContentOptions("sobre"));
  const content = data[0]?.content;
  const pageText = content && typeof content === "object" && !Array.isArray(content) ? content : {};
  return <Page pageText={pageText} />;
}
