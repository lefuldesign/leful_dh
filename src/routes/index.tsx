import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Home.jsx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Início | LeFul" },
      { name: "description", content: "Início — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Início | LeFul" },
      { property: "og:description", content: "Início — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return <Page />;
}
