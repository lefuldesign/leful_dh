import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Projetos.jsx";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos | LeFul" },
      { name: "description", content: "Projetos — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Projetos | LeFul" },
      { property: "og:description", content: "Projetos — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjetosPage,
});

function ProjetosPage() {
  return <Page />;
}
