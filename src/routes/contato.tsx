import { useSuspenseQuery } from "@tanstack/react-query";
import { publicContentOptions } from "@/lib/content.functions";
import { ContentError, ContentNotFound } from "@/components/admin/ContentError";
import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Contato.jsx";

export const Route = createFileRoute("/contato")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicContentOptions("contato")),
  errorComponent: ContentError,
  notFoundComponent: ContentNotFound,
  head: () => ({
    meta: [
      { title: "Contato | LeFul" },
      { name: "description", content: "Contato — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Contato | LeFul" },
      { property: "og:description", content: "Contato — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  const { data } = useSuspenseQuery(publicContentOptions("contato"));
  const content = data[0]?.content;
  const pageText = content && typeof content === "object" && !Array.isArray(content) ? content : {};
  return <Page pageText={pageText} />;
}
