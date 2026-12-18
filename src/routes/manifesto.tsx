import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions } from "@/lib/content.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Manifesto.jsx";

export const Route = createFileRoute("/manifesto")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicContentOptions("manifesto")),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    meta: [
      { title: "Manifesto | LeFul" },
      { name: "description", content: "Manifesto — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Manifesto | LeFul" },
      { property: "og:description", content: "Manifesto — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ManifestoPage,
});

function ManifestoPage() {
  const { data } = useSuspenseQuery(publicContentOptions("manifesto"));
  const content = data[0]?.content;
  const pageText = content && typeof content === "object" && !Array.isArray(content) ? content : {};
  return <Page pageText={pageText} />;
}
