import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Servicos/TreinamentosPage.jsx";

export const Route = createFileRoute("/TreinamentosPage")({
  head: () => ({
    meta: [
      { title: "Treinamentos | LeFul" },
      { name: "description", content: "Treinamentos — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Treinamentos | LeFul" },
      { property: "og:description", content: "Treinamentos — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TreinamentosPageRoute,
});

function TreinamentosPageRoute() {
  return <Page />;
}
