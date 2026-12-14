import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Servicos/DesignCentradoHumano.jsx";

export const Route = createFileRoute("/DesignCentradoHumano")({
  head: () => ({
    meta: [
      { title: "Design Centrado no Humano | LeFul" },
      { name: "description", content: "Design Centrado no Humano — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Design Centrado no Humano | LeFul" },
      { property: "og:description", content: "Design Centrado no Humano — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignCentradoHumanoRoute,
});

function DesignCentradoHumanoRoute() {
  return <Page />;
}
