import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Servicos.jsx";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços | LeFul" },
      { name: "description", content: "Serviços — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:title", content: "Serviços | LeFul" },
      { property: "og:description", content: "Serviços — LeFul: design, acessibilidade e gestão do conhecimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicosPage,
});

function ServicosPage() {
  return <Page />;
}
