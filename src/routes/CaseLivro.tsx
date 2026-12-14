import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Projetos/CaseLivro.jsx";

export const Route = createFileRoute("/CaseLivro")({
  head: () => ({
    meta: [
      { title: "Livro | LeFul" },
      { name: "description", content: "Livro — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Livro | LeFul" },
      { property: "og:description", content: "Livro — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseLivroRoute,
});

function CaseLivroRoute() {
  return <Page />;
}
