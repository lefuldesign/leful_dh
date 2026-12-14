import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Servicos/EducacaoDesignPage.jsx";

export const Route = createFileRoute("/EducacaoDesignPage")({
  head: () => ({
    meta: [
      { title: "Educação em Design | LeFul" },
      { name: "description", content: "Educação em Design — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Educação em Design | LeFul" },
      { property: "og:description", content: "Educação em Design — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EducacaoDesignPageRoute,
});

function EducacaoDesignPageRoute() {
  return <Page />;
}
