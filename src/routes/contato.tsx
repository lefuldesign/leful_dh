import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Contato.jsx";

export const Route = createFileRoute("/contato")({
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
  return <Page />;
}
