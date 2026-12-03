import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Sobre.jsx";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre | LeFul" },
      { name: "description", content: "Sobre — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Sobre | LeFul" },
      { property: "og:description", content: "Sobre — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return <Page />;
}
