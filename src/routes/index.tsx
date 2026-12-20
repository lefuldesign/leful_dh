import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions } from "@/lib/content.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/portal2/Home";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicContentOptions("home")),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    meta: [
      { title: "Início | LeFul" },
      {
        name: "description",
        content:
          "Início — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio.",
      },
      { property: "og:title", content: "Início | LeFul" },
      {
        property: "og:description",
        content:
          "Início — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { data } = useSuspenseQuery(publicContentOptions("home"));
  const content = data[0]?.content;
  const pageText = content && typeof content === "object" && !Array.isArray(content) ? content : {};
  return <Page pageText={pageText as Record<string, string>} />;
}
