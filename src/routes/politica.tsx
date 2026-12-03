import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Politica.jsx";

export const Route = createFileRoute("/politica")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade | LeFul" },
      { name: "description", content: "Política de Privacidade — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Política de Privacidade | LeFul" },
      { property: "og:description", content: "Política de Privacidade — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return <Page />;
}
