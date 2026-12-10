import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Projetos.jsx";

export const Route = createFileRoute("/projetos")({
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
  return <Page />;
}
