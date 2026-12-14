import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Projetos/CaseFotografiaEmpodera.jsx";

export const Route = createFileRoute("/CaseFotografiaEmpodera")({
  head: () => ({
    meta: [
      { title: "Fotografia que Empodera | LeFul" },
      { name: "description", content: "Fotografia que Empodera — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Fotografia que Empodera | LeFul" },
      { property: "og:description", content: "Fotografia que Empodera — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseFotografiaEmpoderaRoute,
});

function CaseFotografiaEmpoderaRoute() {
  return <Page />;
}
