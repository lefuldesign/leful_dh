import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Servicos/DesignTransformador.jsx";

export const Route = createFileRoute("/DesignTransformador")({
  head: () => ({
    meta: [
      { title: "Design Transformador | LeFul" },
      { name: "description", content: "Design Transformador — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Design Transformador | LeFul" },
      { property: "og:description", content: "Design Transformador — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignTransformadorRoute,
});

function DesignTransformadorRoute() {
  return <Page />;
}
