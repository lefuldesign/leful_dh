import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Projetos/CasePlaceBe.jsx";

export const Route = createFileRoute("/CasePlaceBe")({
  head: () => ({
    meta: [
      { title: "Place Be | LeFul" },
      { name: "description", content: "Place Be — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Place Be | LeFul" },
      { property: "og:description", content: "Place Be — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CasePlaceBeRoute,
});

function CasePlaceBeRoute() {
  return <Page />;
}
