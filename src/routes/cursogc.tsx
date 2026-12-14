import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/CursoGC.jsx";

export const Route = createFileRoute("/cursogc")({
  head: () => ({
    meta: [
      { title: "Curso de Gestão do Conhecimento | LeFul" },
      { name: "description", content: "Curso de Gestão do Conhecimento — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Curso de Gestão do Conhecimento | LeFul" },
      { property: "og:description", content: "Curso de Gestão do Conhecimento — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CursoGCPage,
});

function CursoGCPage() {
  return <Page />;
}
