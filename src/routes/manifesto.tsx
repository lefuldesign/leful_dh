import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Manifesto.jsx";

export const Route = createFileRoute("/manifesto")({
  head: () => ({
    meta: [
      { title: "Manifesto | LeFul" },
      { name: "description", content: "Manifesto — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Manifesto | LeFul" },
      { property: "og:description", content: "Manifesto — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ManifestoPage,
});

function ManifestoPage() {
  return <Page />;
}
