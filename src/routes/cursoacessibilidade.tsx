import { createFileRoute } from "@tanstack/react-router";
import Page from "@/legacy/pages/Academy/CursoAcessibilidade.jsx";

export const Route = createFileRoute("/cursoacessibilidade")({
  head: () => ({
    meta: [
      { title: "Curso de Acessibilidade | LeFul" },
      { name: "description", content: "Curso de Acessibilidade — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:title", content: "Curso de Acessibilidade | LeFul" },
      { property: "og:description", content: "Curso de Acessibilidade — LeFul: Design, Tecnologia e Educação, com acessibilidade como princípio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CursoA11yPage,
});

function CursoA11yPage() {
  return <Page />;
}
